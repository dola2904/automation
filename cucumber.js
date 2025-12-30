const common = {
    require: [
            "src/tests/steps/*.ts",
            "src/tests/hooks/*.ts"
            ],
    formatOptions :{
        "snippetInterface": "async-await"
    },
    format: [
        "json:reports/cucumber_report.json",
        "html:reports/cucumber_report.html",
        "summary",
        "progress-bar",
    ],
    requireModule: ["ts-node/register"],
    dryRun: false
};

module.exports = {
    default: {
        ...common,
        paths: ["src/tests/features/*.feature"],
    },
    customProfile: {
        ...common,
        paths: ["src/tests/features/*.feature"],
    },
};