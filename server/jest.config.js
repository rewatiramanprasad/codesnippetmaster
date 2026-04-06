export default {
  testEnvironment: "node",
  transform: {},
  moduleNameMapper: {
    "^(\\.\\./)*generated/prisma/client$": "<rootDir>/tests/__mocks__/prismaClient.js"
  }
};