// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

using Microsoft.AspNetCore.Http.HttpResults;

namespace RpgFree.Host.Health;

internal static class HealthEndpoints
{
    public static IEndpointRouteBuilder MapHealthEndpoints(this IEndpointRouteBuilder endpoints)
    {
        var group = endpoints.MapGroup("/api/health").WithTags("Health");

        group.MapGet("/", GetHealth)
            .WithName("GetHealth")
            .WithSummary("Reports that the server process is up and accepting requests.")
            .AllowAnonymous();

        return endpoints;
    }

    private static Ok<HealthResponse> GetHealth() => TypedResults.Ok(new HealthResponse("healthy"));
}
