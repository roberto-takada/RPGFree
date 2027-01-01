// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

using Microsoft.Extensions.FileProviders;

namespace RpgFree.Host.Client;

/// <summary>Serves the web client, with the SPA fallback that leaves the server routes alone.</summary>
internal static class ClientHosting
{
    private const string ServiceKey = "client";

    // Deep links only: no file names, and nothing under the server prefixes, which keep answering
    // 404 and 405 as problem details.
    private const string DeepLinkPattern = "{*path:nonfile:regex(^(?!(api|openapi)(/|$)))}";

    public static IServiceCollection AddWebClient(this IServiceCollection services) =>
        services.AddKeyedSingleton<IFileProvider>(
            ServiceKey,
            (_, _) => new EmbeddedClientFiles(typeof(ClientHosting).Assembly, BuildTime()));

    public static WebApplication UseWebClient(this WebApplication app)
    {
        var options = new StaticFileOptions
        {
            FileProvider = app.Services.GetRequiredKeyedService<IFileProvider>(ServiceKey),
            // index.html keeps its name between releases, so browsers must always revalidate.
            // License notices have no extension; only files listed in the manifest can be reached.
            ServeUnknownFileTypes = true,
            DefaultContentType = "text/plain; charset=utf-8",
            OnPrepareResponse = context => context.Context.Response.Headers.CacheControl = "no-cache",
        };

        // Static files run before routing: otherwise the fallback would match names without an
        // extension and answer them with the index page.
        app.UseStaticFiles(options);
        app.UseRouting();

        // The deep link pattern does not match the root, which has no route value to constrain.
        app.MapFallbackToFile("/", "index.html", options);
        app.MapFallbackToFile(DeepLinkPattern, "index.html", options);

        return app;
    }

    // Feeds Last-Modified and ETag. A single-file executable has no assembly on disk, so the
    // executable itself is the fallback.
    private static DateTimeOffset BuildTime()
    {
        var assembly = Path.Combine(AppContext.BaseDirectory, $"{typeof(ClientHosting).Assembly.GetName().Name}.dll");
        var path = File.Exists(assembly) ? assembly : Environment.ProcessPath;

        return path is null ? DateTimeOffset.UnixEpoch : File.GetLastWriteTimeUtc(path);
    }
}
