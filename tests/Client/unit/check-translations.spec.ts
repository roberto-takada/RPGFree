// SPDX-License-Identifier: GPL-3.0-or-later
export {}; // a module, so `mocks` and `run` stay local to this file

const mocks = vi.hoisted(() => ({ spawnSync: vi.fn(), readFileSync: vi.fn() }));
vi.mock('node:child_process', () => ({ spawnSync: mocks.spawnSync }));
vi.mock('node:fs', () => ({ readFileSync: mocks.readFileSync }));

type Messages = Record<string, string>;

/** The script runs on import; `process.exit` is turned into an error to stop it. */
async function run(source: Messages, target: Messages, status = 0) {
  mocks.spawnSync.mockReturnValue({ status });
  mocks.readFileSync.mockImplementation((url: URL) =>
    JSON.stringify({ translations: url.pathname.includes('pt-BR') ? target : source }),
  );
  vi.resetModules();
  await import('../../../src/Client/scripts/check-translations.mjs');
}

describe('translation check (RNF-15)', () => {
  const error = vi.fn();
  const log = vi.fn();

  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(error);
    vi.spyOn(console, 'log').mockImplementation(log);
    vi.spyOn(process, 'exit').mockImplementation((code) => {
      throw new Error(`exit ${code}`);
    });
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.clearAllMocks();
  });

  it('accepts matching messages', async () => {
    await run({ a: 'Hi {$name}' }, { a: 'Olá {$name}' });
    expect(log).toHaveBeenCalledWith('Translations OK: 1 messages.');
  });

  it('reports missing, unused and mismatched messages', async () => {
    await expect(run({ a: 'A', b: '{$x}' }, { b: 'B', c: 'C' })).rejects.toThrow('exit 1');
    expect(error).toHaveBeenCalledWith(
      'missing translation: a\nunused translation: c\nplaceholder mismatch: b',
    );
  });

  it('stops when the extraction fails', async () => {
    await expect(run({}, {}, 2)).rejects.toThrow('exit 2');
  });
});
