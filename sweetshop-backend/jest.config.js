module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/?(*.)+(spec|test).[jt]s?(x)'],
  clearMocks: true,

  setupFilesAfterEnv: ["<rootDir>/src/test-utils/jest.teardown.ts"],
};
