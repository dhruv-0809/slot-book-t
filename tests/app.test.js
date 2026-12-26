import {test, before, after} from "node:test";
import assert from "node:assert/strict"
import { once } from "node:events";

import app from "../src/app.js";

let server;
let baseUrl;

before(async () => {
    server = app.listen(0,"127.0.0.1");
    await once(server, "listening");
    const port = server.address().port;
    baseUrl = `http://127.0.0.1:${port}`;
});

after(async () => {
    server.close();
});

test("GET / returns a welcome message", async () => {
    const response = await fetch(`${baseUrl}/`);
    assert.equal(response.status, 200);
    const data = await response.json();
    assert.equal(data.message, "Hello, World!");
});

test("GET /health returns sever health", async () => {
    const response = await fetch(`${baseUrl}/health`);
    assert.equal(response.status, 200);
    const data = await response.json();
    assert.equal(data.status, "ok");
    assert.equal(data.service, "az-booking");
});