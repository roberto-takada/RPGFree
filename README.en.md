[Português (Brasil)](README.md)

# RPGFree

A **free**, **open source** (GNU GPL v3 or later), **self-hosted** and **plugin-extensible** ecosystem to **create RPG worlds, run campaigns and play online**. Rules-system agnostic.

> **Status:** **code in active development** (milestone M0, Foundations). All twelve ADRs are accepted.

## What it is

A complete flow for the Game Master, from idea to table:

**World (A)** → publish → **Campaign (B)** → scheduled session → **Table (C)**

- **A: World builder:** characters, locations, items, bestiary, calendar, timeline and family trees, connected by typed links (`type:shortname`), with real-time collaborative editing.
- **B: Campaign manager:** publishes a world as a campaign, with players and **partial visibility** controlled by the Game Master (*GM notes* never reach players).
- **C: RPG table:** chat, dice rolls, battle map with tokens, handouts and character sheets, focused on **performance**.

## Principles

- **Simple for non-technical users:** per-user installation, setup wizard and safe defaults.
- **Your data is yours:** local data, no telemetry, portable backups.
- **Accessible and private:** WCAG 2.2 AA and LGPD since the MVP.
- **Community plugins:** rule systems as data packages, with the D&D SRD 5.1 (CC BY 4.0) as the reference plugin, in a separate repository.

## Technology

C# / .NET 10 on the server (single executable, SQLite), Angular + TypeScript on the client, SignalR and Yjs for real time, PixiJS for the map. Details in the [ADRs](Documentation/adr/README.md).

## Documentation

Start at the [documentation index](Documentation/README.md) (currently in Brazilian Portuguese; English translation pending).

## Contributing

See the [contributing guide](CONTRIBUTING.en.md), the [code of conduct](CODE_OF_CONDUCT.en.md) and the [security policy](SECURITY.en.md).

## License

The core is licensed under **GNU GPL v3 or later** ([LICENSE](LICENSE)). Plugins have their own licenses, declared in their manifests. Legal review of licenses and trademark is planned before the first public release.
