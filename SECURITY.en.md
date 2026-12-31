[Português (Brasil)](SECURITY.md)

# Security Policy

> **Draft.** The final version ships with milestone M8 (P-15).

## Supported versions

RPGFree is under development and **has no public release yet**. After the first release, only the latest version will receive fixes.

## Reporting a vulnerability

**Do not open a public issue.** Use GitHub's **private reporting**: **Security** tab → **Report a vulnerability**.

If possible, include: the problem and its impact, steps to reproduce, the version or commit, the operating system and browser, and a proof of concept **without real third-party data**.

## What to expect

This project is maintained by volunteers. As a **good-faith goal**, not a guarantee: acknowledgement within 7 days and an initial assessment within 30 days. We ask for **coordinated disclosure**.

## Highest severity for this project

- A Player or Spectator accessing **GM notes** or unreleased content, including through real-time events.
- Broken authentication, sessions or account recovery.
- Code execution through a plugin or a backup file.
- Exposure of passwords, recovery codes, logs or server files.

**Out of scope:** attacks requiring physical access to the server, social engineering, missing HTTPS in local mode (documented) and automated scanner reports without demonstrated impact.
