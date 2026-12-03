const { loadEnv } = require("@medusajs/framework/utils");
if (process.env.PII_ENCRYPTION_KEY) delete process.env.PII_ENCRYPTION_KEY;
loadEnv("test", process.cwd());

const { PATCHES } = require("@mercurjs/core/patches/manifest");
process.env.MERCUR_DISABLED_PATCHES = PATCHES.map((p) => p.file).join(",");

function cjsHtmlparser2() {
  const fs = require("fs");
  const path = require("path");
  const store = path.join(__dirname, "../../node_modules/.bun");
  const dir = fs.readdirSync(store).find((d) => /^htmlparser2@[1-9]\./.test(d));
  if (!dir) {
    throw new Error("jest.config.js: no CJS htmlparser2 (<10) in node_modules/.bun");
  }
  return path.join(store, dir, "node_modules/htmlparser2");
}

module.exports = {
  transform: {
    "@medusajs/core-flows/dist/.+\\.js$": "@mercurjs/core/patches/jest-transformer",
    "^.+\\.[jt]s$": [
      "@swc/jest",
      {
        jsc: {
          parser: { syntax: "typescript", decorators: true },
        },
        module: { type: "commonjs" },
      },
    ],
  },
  transformIgnorePatterns: [
    "/node_modules/(?!(\\.bun/[^/]+/node_modules/)?@medusajs/core-flows/)",
  ],
  moduleNameMapper: {
    "^htmlparser2$": cjsHtmlparser2(),
  },
  testEnvironment: "node",
  testTimeout: 300 * 1000,
  moduleFileExtensions: ["js", "ts", "json"],
  modulePathIgnorePatterns: ["dist/", "<rootDir>/.medusa/"],
  setupFiles: ["./integration-tests/setup.js"],
  globalSetup: "./integration-tests/global-setup.js",
};

if (process.env.TEST_TYPE === "integration:http") {
  module.exports.testMatch = ["**/integration-tests/http/*.spec.[jt]s"];
} else if (process.env.TEST_TYPE === "integration:modules") {
  module.exports.testMatch = ["**/src/modules/*/__tests__/**/*.[jt]s"];
} else if (process.env.TEST_TYPE === "unit") {
  module.exports.testMatch = ["**/src/**/__tests__/**/*.unit.spec.[jt]s"];
}
