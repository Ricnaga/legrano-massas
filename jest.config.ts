import type { Config } from 'jest';
import nextJest from 'next/jest.js';
import { readFileSync } from 'node:fs';

import { pathsToModuleNameMapper } from 'ts-jest';

const { compilerOptions } = JSON.parse(
  readFileSync(new URL('./tsconfig.json', import.meta.url), 'utf8'),
) as { compilerOptions: { paths: Record<string, string[]> } };

const createJestConfig = nextJest({
  dir: './',
});

const CSS_TRANSFORM_KEY = '\\.css\\.ts$';
const NEXT_CSS_MOCK_KEY = '^.+\\.(css|sass|scss)$';

const withVanillaExtractTransforms = (resolvedConfig: Config): Config => {
  const { transform = {}, moduleNameMapper = {} } = resolvedConfig;
  const cssTransform = transform[CSS_TRANSFORM_KEY];

  // O next/jest mapeia qualquer import `.css` para um style mock antes de
  // resolver o arquivo `.css.ts` do vanilla-extract. Removemos esse mapper
  // (o projeto não tem CSS puro) e colocamos o transform do vanilla-extract
  // antes do SWC.
  const projectModuleNameMapper = { ...moduleNameMapper };
  delete projectModuleNameMapper[NEXT_CSS_MOCK_KEY];

  const otherTransforms = { ...transform };
  delete otherTransforms[CSS_TRANSFORM_KEY];

  return {
    ...resolvedConfig,
    moduleNameMapper: projectModuleNameMapper,
    transform: cssTransform
      ? {
          [CSS_TRANSFORM_KEY]: cssTransform,
          ...otherTransforms,
        }
      : transform,
  };
};

const config: Config = {
  clearMocks: true,
  collectCoverageFrom: [
    '<rootDir>/app/(screen)/layout.[jt]sx',
    '<rootDir>/app/(screen)/**/*.[jt]s?(x)',
    '!<rootDir>/app/(screen)/**/*.css.[jt]s',
    '<rootDir>/app/shared/components/index.[jt]s?(x)',
    '<rootDir>/app/shared/components/**/*.[jt]s?(x)',
    '!<rootDir>/app/shared/components/**/*.css.[jt]s',
    '<rootDir>/app/shared/components/**/_components/**/*.[jt]s?(x)',
    '!<rootDir>/app/shared/components/**/_components/**/*.css.[jt]s',
  ],
  collectCoverage: true,
  coverageDirectory: '.coverage',
  coverageProvider: 'v8',
  coverageReporters: ['lcov', 'json', 'text', 'text-summary'],
  moduleNameMapper: pathsToModuleNameMapper(compilerOptions.paths, {
    prefix: '<rootDir>/',
  }),
  roots: ['<rootDir>/app'],
  setupFilesAfterEnv: ['<rootDir>/app/application/test/jest.setup.ts'],
  testEnvironment: 'jsdom',
  testPathIgnorePatterns: ['/node_modules/'],
  transform: {
    '\\.(jpg|jpeg|png)$': '<rootDir>/app/application/test/transform/index.js',
    '\\.css\\.ts$': '@vanilla-extract/jest-transform',
  },
};

const getJestConfig = async (): Promise<Config> => {
  const resolvedConfig = await createJestConfig(config)();

  return withVanillaExtractTransforms(resolvedConfig);
};

export default getJestConfig;
