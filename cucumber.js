module.exports = {
  default: {
    requireModule: ["ts-node/register"],
    require: [
      "src/utils/world.ts", 
      "src/hooks/**/*.ts",
      "src/steps/**/*.ts",
    ],
    format: ["progress", "json:reports/cucumber-report.json"],
    paths: ["features/**/*.feature"],
    publishQuiet: true,
  },
};
