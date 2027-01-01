// SPDX-License-Identifier: GPL-3.0-or-later
export {}; // a module, so `mocks` and `run` stay local to this file

const mocks = vi.hoisted(() => ({ spawnSync: vi.fn(), existsSync: vi.fn() }));
vi.mock('node:child_process', () => ({ spawnSync: mocks.spawnSync }));
vi.mock('node:fs', () => ({ existsSync: mocks.existsSync }));

/** The script runs on import and always ends in `process.exit`, turned into an error here. */
async function run(args: string[]) {
  process.argv = ['node', 'generate-api.mjs', ...args];
  vi.resetModules();
  await import('../../../src/Client/scripts/generate-api.mjs');
}

describe('API type generation script (ADR-012)', () => {
  const argv = process.argv;
  const error = vi.fn();

  beforeEach(() => {
    mocks.existsSync.mockReturnValue(true);
    mocks.spawnSync.mockReturnValue({ status: 0 });
    vi.stubEnv('OPENAPI_INPUT', '');
    vi.spyOn(console, 'error').mockImplementation(error);
    vi.spyOn(process, 'exit').mockImplementation((code) => {
      throw new Error(`exit ${code}`);
    });
  });
  afterEach(() => {
    process.argv = argv;
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    vi.clearAllMocks();
  });

  it('runs the generator with the given input and output', async () => {
    await expect(run(['api.json', 'out.d.ts'])).rejects.toThrow('exit 0');
    expect(mocks.spawnSync.mock.calls[0]?.[1]).toEqual([
      expect.stringMatching(/openapi-typescript/),
      'api.json',
      '--output',
      'out.d.ts',
    ]);
  });

  it('asks for an input', async () => {
    await expect(run([])).rejects.toThrow('exit 1');
    expect(mocks.spawnSync).not.toHaveBeenCalled();
  });

  it('explains how to install the generator', async () => {
    mocks.existsSync.mockReturnValue(false);
    await expect(run(['api.json'])).rejects.toThrow('exit 1');
    expect(error).toHaveBeenCalledWith(expect.stringContaining('npm ci --prefix tools/openapi'));
  });
});
