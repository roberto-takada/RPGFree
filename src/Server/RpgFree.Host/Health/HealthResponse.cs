// SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
// SPDX-License-Identifier: GPL-3.0-or-later

namespace RpgFree.Host.Health;

/// <summary>Liveness of the server. Carries no version or environment data on purpose.</summary>
public sealed record HealthResponse(string Status);
