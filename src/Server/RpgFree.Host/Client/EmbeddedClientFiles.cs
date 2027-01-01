// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

using System.Reflection;
using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.Primitives;

namespace RpgFree.Host.Client;

/// <summary>
/// Read-only file provider over the web client embedded in an assembly, so the release stays a
/// single executable (ADR-001). Only names listed in the manifest can be served.
/// </summary>
public sealed class EmbeddedClientFiles : IFileProvider
{
    private const string Prefix = "client/";

    private readonly Dictionary<string, IFileInfo> _files;

    public EmbeddedClientFiles(Assembly assembly, DateTimeOffset lastModified)
    {
        // MSBuild keeps the OS separator in the logical name, so Windows builds use backslashes.
        _files = assembly.GetManifestResourceNames()
            .Select(resource => (Resource: resource, Path: resource.Replace('\\', '/')))
            .Where(entry => entry.Path.StartsWith(Prefix, StringComparison.Ordinal))
            .ToDictionary(
                entry => entry.Path[Prefix.Length..],
                IFileInfo (entry) => new ResourceFile(assembly, entry.Resource, Path.GetFileName(entry.Path), lastModified),
                StringComparer.Ordinal);
    }

    public IFileInfo GetFileInfo(string subpath) =>
        _files.TryGetValue(subpath.TrimStart('/'), out var file) ? file : new NotFoundFileInfo(subpath);

    public IDirectoryContents GetDirectoryContents(string subpath) => NotFoundDirectoryContents.Singleton;

    public IChangeToken Watch(string filter) => NullChangeToken.Singleton;

    private sealed class ResourceFile(Assembly assembly, string resource, string name, DateTimeOffset lastModified)
        : IFileInfo
    {
        public bool Exists => true;

        public bool IsDirectory => false;

        public string Name => name;

        public string? PhysicalPath => null;

        public DateTimeOffset LastModified => lastModified;

        public long Length
        {
            get
            {
                using var stream = CreateReadStream();
                return stream.Length;
            }
        }

        public Stream CreateReadStream() => assembly.GetManifestResourceStream(resource)!;
    }
}
