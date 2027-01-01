// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

using System.Net;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.Hosting;
using RpgFree.Host.Client;

namespace RpgFree.IntegrationTests;

public sealed class WebClientTests : IDisposable
{
    private readonly WebApplicationFactory<Program> _factory = new();
    private readonly HttpClient _client;

    public WebClientTests()
    {
        var fixture = new EmbeddedClientFiles(typeof(WebClientTests).Assembly, DateTimeOffset.UnixEpoch);

        _client = _factory
            .WithWebHostBuilder(builder => builder
                .UseEnvironment("Production")
                .ConfigureTestServices(services => services.AddKeyedSingleton<IFileProvider>("client", fixture)))
            .CreateClient();
    }

    [Theory]
    [InlineData("/")]
    [InlineData("/index.html")]
    [InlineData("/worlds")]
    [InlineData("/worlds/42/pages")]
    [InlineData("/apiary")]
    public async Task Client_routes_return_the_index_page(string url)
    {
        var response = await _client.GetAsync(url, TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("text/html", response.Content.Headers.ContentType?.MediaType);
        Assert.True(response.Headers.CacheControl?.NoCache);
        Assert.Contains("fixture client", await response.Content.ReadAsStringAsync(TestContext.Current.CancellationToken));
    }

    [Fact]
    public async Task Embedded_asset_is_served_with_its_content_type()
    {
        var response = await _client.GetAsync("/assets/app.js", TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("text/javascript", response.Content.Headers.ContentType?.MediaType);
        Assert.Contains("fixtureClient", await response.Content.ReadAsStringAsync(TestContext.Current.CancellationToken));
    }

    [Fact]
    public async Task File_without_extension_is_served_instead_of_the_index_page()
    {
        var response = await _client.GetAsync("/licenses/LICENSE", TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("text/plain", response.Content.Headers.ContentType?.MediaType);
        Assert.Contains("fixture license notice", await response.Content.ReadAsStringAsync(TestContext.Current.CancellationToken));
    }

    [Theory]
    [InlineData("/api")]
    [InlineData("/api/does-not-exist")]
    [InlineData("/API/does-not-exist")]
    [InlineData("/openapi")]
    [InlineData("/openapi/v1.json")]
    [InlineData("/assets/missing.js")]
    public async Task Server_prefixes_and_missing_files_stay_not_found(string url)
    {
        var response = await _client.GetAsync(url, TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
        Assert.Equal("application/problem+json", response.Content.Headers.ContentType?.MediaType);
    }

    [Theory]
    [InlineData("/api/health")]
    [InlineData("/worlds")]
    public async Task Unsupported_method_is_not_answered_with_the_index_page(string url)
    {
        var response = await _client.PostAsync(url, content: null, TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.MethodNotAllowed, response.StatusCode);
        Assert.Equal("application/problem+json", response.Content.Headers.ContentType?.MediaType);
    }

    [Fact]
    public void Content_root_is_the_executable_directory()
    {
        var environment = _factory.Services.GetRequiredService<IHostEnvironment>();

        Assert.Equal(
            Path.TrimEndingDirectorySeparator(AppContext.BaseDirectory),
            Path.TrimEndingDirectorySeparator(environment.ContentRootPath));
    }

    public void Dispose()
    {
        _client.Dispose();
        _factory.Dispose();
    }
}
