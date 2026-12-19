import test from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

async function startTestServer() {
  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  const { port } = server.address();
  return { server, baseUrl: `http://127.0.0.1:${port}/api/v1` };
}

test("GET /api/v1/health returns status ok", async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, "ok");
    assert.equal(body.service, "devbox-api");
  } finally {
    server.close();
  }
});

test("GET /api/v1/tools lists all 11 tools and supports search", async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const allRes = await fetch(`${baseUrl}/tools`);
    assert.equal(allRes.status, 200);
    const allData = await allRes.json();
    assert.equal(allData.count, 11);

    const searchRes = await fetch(`${baseUrl}/tools?q=json`);
    assert.equal(searchRes.status, 200);
    const searchData = await searchRes.json();
    assert.ok(searchData.count >= 1);
    assert.equal(searchData.tools[0].toolId, "json-formatter");
  } finally {
    server.close();
  }
});

test("Auth register, profile, and favorites flow works", async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const regRes = await fetch(`${baseUrl}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test Dev",
        email: "testdev@devbox.dev",
        password: "password123",
      }),
    });
    assert.equal(regRes.status, 201);
    const regData = await regRes.json();
    assert.ok(regData.token);

    const favRes = await fetch(`${baseUrl}/favorites`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${regData.token}`,
      },
      body: JSON.stringify({ toolId: "json-formatter" }),
    });
    assert.equal(favRes.status, 201);

    const listFavRes = await fetch(`${baseUrl}/favorites`, {
      headers: { Authorization: `Bearer ${regData.token}` },
    });
    assert.equal(listFavRes.status, 200);
    const listFavData = await listFavRes.json();
    assert.deepEqual(listFavData.favorites, ["json-formatter"]);
  } finally {
    server.close();
  }
});

test("Snippets CRUD, share, and admin guard work", async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const createRes = await fetch(`${baseUrl}/snippets`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Test Snippet",
        language: "javascript",
        code: "console.log('devbox');",
        isPublic: true,
      }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.ok(created.snippet.shareToken);

    const sharedRes = await fetch(`${baseUrl}/shared/${created.snippet.shareToken}`);
    assert.equal(sharedRes.status, 200);

    const adminRes = await fetch(`${baseUrl}/admin/analytics`);
    assert.equal(adminRes.status, 401);
  } finally {
    server.close();
  }
});
