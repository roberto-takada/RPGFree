// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using RpgFree.Host.Health;

namespace RpgFree.IntegrationTests;

public sealed class HealthEndpointTests : IDisposable
{
    private readonly WebApplicationFactory<Program> _factory = new();

    [Fact]
    public async Task Health_returns_ok_without_authentication()
    {
        using var client = CreateClient("Production");

        var response = await client.GetFromJsonAsync<HealthResponse>(
            "/api/health", TestContext.Current.CancellationToken);

        Assert.Equal(new HealthResponse("healthy"), response);
    }

    [Fact]
    public async Task OpenApi_document_describes_the_health_endpoint_in_development()
    {
        using var client = CreateClient("Development");

        var json = await client.GetStringAsync("/openapi/v1.json", TestContext.Current.CancellationToken);

        using var document = JsonDocument.Parse(json);
        var operation = document.RootElement.GetProperty("paths").GetProperty("/api/health").GetProperty("get");
        Assert.Equal("GetHealth", operation.GetProperty("operationId").GetString());
    }

    [Fact]
    public async Task OpenApi_document_is_not_served_in_production()
    {
        using var client = CreateClient("Production");

        var response = await client.GetAsync("/openapi/v1.json", TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]
    public async Task Unknown_route_returns_problem_details()
    {
        using var client = CreateClient("Production");

        var response = await client.GetAsync("/api/does-not-exist", TestContext.Current.CancellationToken);

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
        Assert.Equal("application/problem+json", response.Content.Headers.ContentType?.MediaType);
    }

    public void Dispose() => _factory.Dispose();

    private HttpClient CreateClient(string environment) =>
        _factory.WithWebHostBuilder(builder => builder.UseEnvironment(environment)).CreateClient();
}
