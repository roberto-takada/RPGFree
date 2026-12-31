// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

using System.Xml.Linq;

namespace RpgFree.UnitTests;

/// <summary>
/// Guards the layer boundaries at the project file level, which also catches references that
/// no code uses yet and therefore do not show up in the compiled assembly.
/// </summary>
public sealed class LayerDependencyTests
{
    [Theory]
    [InlineData("Domain", "")]
    [InlineData("Application", "Domain")]
    [InlineData("Infrastructure", "Application")]
    [InlineData("Realtime", "Application")]
    [InlineData("Plugins", "Application")]
    [InlineData("Cli", "Application")]
    public void Layer_references_only_the_allowed_projects(string layer, string allowed)
    {
        var references = LoadProject(layer)
            .Descendants("ProjectReference")
            .Select(e => Path.GetFileNameWithoutExtension(e.Attribute("Include")!.Value))
            .Order(StringComparer.Ordinal);

        var expected = allowed
            .Split(',', StringSplitOptions.RemoveEmptyEntries)
            .Select(name => $"RpgFree.{name}");

        Assert.Equal(expected, references);
    }

    [Fact]
    public void Domain_has_no_package_or_framework_dependencies()
    {
        var project = LoadProject("Domain");

        Assert.Equal("Microsoft.NET.Sdk", project.Root!.Attribute("Sdk")!.Value);
        Assert.Empty(project.Descendants("PackageReference"));
        Assert.Empty(project.Descendants("FrameworkReference"));
    }

    private static XDocument LoadProject(string layer)
    {
        var directory = new DirectoryInfo(AppContext.BaseDirectory);
        while (directory is not null && !File.Exists(Path.Combine(directory.FullName, "RpgFree.slnx")))
        {
            directory = directory.Parent;
        }

        Assert.NotNull(directory);

        var name = $"RpgFree.{layer}";
        return XDocument.Load(Path.Combine(directory.FullName, "src", "Server", name, $"{name}.csproj"));
    }
}
