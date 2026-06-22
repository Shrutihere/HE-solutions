// jest.config.js
module.exports = {
    preset: 'jest-preset-angular',
    setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
    transform: {
        '^.+\\.(ts|html)$': [
            'jest-preset-angular',
            {
                tsconfig: '<rootDir>/tsconfig.spec.json',
                stringifyContentPathRegex: '\\.html$',
                esbuild: true,
            },
        ],
    },
    testMatch: ['**/+(*.)+(spec).+(ts)'],
    moduleFileExtensions: ['ts', 'html', 'js', 'json']
};
