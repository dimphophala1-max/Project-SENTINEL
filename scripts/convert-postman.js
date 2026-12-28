
const fs = require("fs");
const path = require("path");
const YAML = require("yaml");

const collectionDir = path.join(
    __dirname,
    "..",
    "postman",
    "collections",
    "Juice Shop API tests"
);

const outputDir = path.join(__dirname, "..", "postman");

function readYaml(filePath) {
    return YAML.parse(fs.readFileSync(filePath, "utf8"));
}

function getOrder(item) {
    return Number(item.order ?? 0);
}

function convertScripts(scripts, listen) {
    if (!scripts || scripts.length === 0) return [];

    return [{
        listen,
        script: {
            type: "text/javascript",
            exec: scripts.flatMap(script =>
                script.code.split(/\r?\n/)
            )
        }
    }];
}

function convertRequest(filePath) {
    const request = readYaml(filePath);

    const fileName = path.basename(filePath)
        .replace(".request.yaml", "");

    let url = request.url || "";

    // Restore the previously tested unauthenticated basket endpoint.
    if (fileName === "Get Basket - No Authentication" && !url) {
        url = "{{baseUrl}}/rest/basket/{{basketId}}";
    }

    if (!url) {
        throw new Error(`Missing URL in request: ${fileName}`);
    }

    const converted = {
        name: fileName,
        request: {
            method: request.method || "GET",
            header: [],
            url
        }
    };

    if (request.auth?.type === "bearer") {
        converted.request.auth = {
            type: "bearer",
            bearer: [{
                key: "token",
                value: request.auth.credentials.token,
                type: "string"
            }]
        };
    }

    if (request.body?.type === "json") {
        converted.request.body = {
            mode: "raw",
            raw: request.body.content,
            options: {
                raw: {
                    language: "json"
                }
            }
        };
    }


    converted.event = convertScripts(
        request.scripts,
        "test"
    );

    return {
        order: getOrder(request),
        item: converted
    };
}

function convertFolder(folderPath) {
    const definitionPath = path.join(
        folderPath,
        ".resources",
        "definition.yaml"
    );

    const definition = fs.existsSync(definitionPath)
        ? readYaml(definitionPath)
        : {};

    const files = fs.readdirSync(folderPath)
        .filter(file => file.endsWith(".request.yaml"))
        .map(file => convertRequest(path.join(folderPath, file)))
        .sort((a, b) => a.order - b.order);

    return {
        order: getOrder(definition),
        item: {
            name: path.basename(folderPath),
            item: files.map(entry => entry.item)
        }
    };
}

const definitionPath = path.join(
    collectionDir,
    ".resources",
    "definition.yaml"
);

const collectionDefinition = readYaml(definitionPath);

const folders = fs.readdirSync(collectionDir, {
    withFileTypes: true
})
    .filter(entry => entry.isDirectory() && entry.name !== ".resources")
    .map(entry => convertFolder(path.join(collectionDir, entry.name)))
    .sort((a, b) => a.order - b.order);

const collection = {
    info: {
        name: "Project SENTINEL - Juice Shop API Tests",
        schema: "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
    },
    item: folders.map(entry => entry.item),
    event: convertScripts(
        collectionDefinition.scripts,
        "prerequest"
    )
};

const outputPath = path.join(
    outputDir,
    "Project-SENTINEL-API.postman_collection.json"
);

fs.writeFileSync(
    outputPath,
    JSON.stringify(collection, null, 2),
    "utf8"
);

console.log("Postman collection converted successfully.");
console.log(`Output: ${outputPath}`);
console.log(`Folders: ${folders.length}`);
console.log(
    `Requests: ${folders.reduce((total, folder) => total + folder.item.item.length, 0)}`
);
