import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

test("LearnRoot project structure exists", () => {
    assert.ok(fs.existsSync(path.join(root, "src")));
    assert.ok(fs.existsSync(path.join(root, "package.json")));
});

test("LearnRoot has lesson API", () => {
    const file = path.join(root, "src", "app", "api", "lesson", "route.ts");
    assert.ok(fs.existsSync(file), "Lesson API route should exist");
});

test("LearnRoot has question API", () => {
    const file = path.join(root, "src", "app", "api", "question", "route.ts");
    assert.ok(fs.existsSync(file), "Question API route should exist");
});

test("LearnRoot has remediation API", () => {
    const file = path.join(root, "src", "app", "api", "remediation", "route.ts");
    assert.ok(fs.existsSync(file), "Remediation API route should exist");
});

test("LearnRoot has Gemini integration", () => {
    const file = path.join(root, "src", "lib", "gemini.ts");
    assert.ok(fs.existsSync(file), "Gemini integration should exist");
});

test("Question API uses subject and topic", () => {
    const file = path.join(
        root,
        "src",
        "app",
        "api",
        "question",
        "route.ts"
    );

    const source = fs.readFileSync(file, "utf8");

    assert.match(source, /subject/);
    assert.match(source, /topic/);
});

test("Lesson API uses subject and topic", () => {
    const file = path.join(
        root,
        "src",
        "app",
        "api",
        "lesson",
        "route.ts"
    );

    const source = fs.readFileSync(file, "utf8");

    assert.match(source, /subject/);
    assert.match(source, /topic/);
});

test("Gemini integration contains question generation", () => {
    const file = path.join(root, "src", "lib", "gemini.ts");

    const source = fs.readFileSync(file, "utf8");

    assert.match(source, /generateQuestionWithGemini/);
});

test("Gemini API key is not hardcoded in source", () => {
    const geminiFile = path.join(root, "src", "lib", "gemini.ts");

    const source = fs.readFileSync(geminiFile, "utf8");

    assert.doesNotMatch(
        source,
        /AIza[0-9A-Za-z_-]{20,}/,
        "A real Gemini API key must never be hardcoded"
    );
});