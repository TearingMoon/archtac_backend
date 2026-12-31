// Integration check for the local Compose database and development API.
import assert from "node:assert/strict";
import pgPromise from "pg-promise";
import { hash } from "bcrypt";

const uri = new URL(process.env.DATABASE_URI);
assert.equal(uri.hostname, "127.0.0.1");
assert.equal(uri.pathname, "/archtac");
const db = pgPromise()(uri.href);
const root =
  process.argv[2] === "proxy"
    ? "http://127.0.0.1:4212/api"
    : "http://127.0.0.1:3000";
const name = "test-" + crypto.randomUUID();
const password = crypto.randomUUID();
const admin = name + "-admin";
async function request(method, path, status, token, body) {
  const res = await fetch(root + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    body: JSON.stringify(body),
  });
  assert.equal(
    res.status,
    status,
    method + " " + path + " returned " + res.status,
  );
  console.log(method, path, res.status);
  if (status !== 204) return res.json();
}
try {
  await db.none(
    "INSERT INTO users(username,email,password,role) VALUES($1,$2,$3,'admin')",
    [admin, admin + "@example.com", await hash(password, 10)],
  );
  const login = async (username) =>
    (await request("POST", "/auth/login", 200, null, { username, password }))
      .token;
  const manager = await login(admin);
  const users = await request("GET", "/users", 200, manager);
  const self = users.find((u) => u.username === admin);
  await request("DELETE", "/users/" + self.id, 400, manager);
  await request("PATCH", "/users/" + self.id, 400, manager, {
    role: "visitor",
  });
  const user = await request("POST", "/users", 201, manager, {
    username: name,
    email: name + "@example.com",
    password,
    role: "visitor",
  });
  const token = await login(name);
  await request("GET", "/users", 403, token);
  await request("DELETE", "/users/" + self.id, 403, token);
  const draft = {
    name,
    coordinates: { x: -4, y: 40 },
    type: "Infantería",
    status: 0,
    color: "#a9c7d6",
    affiliation: "hostile",
  };
  await request("POST", "/troops", 401, null, draft);
  await request("POST", "/troops", 400, token, {
    ...draft,
    affiliation: "invalid",
  });
  const unit = await request("POST", "/troops", 201, token, draft);
  assert.equal(unit.affiliation, "hostile");
  const path = "/troops/" + unit.id;
  await request("PUT", path, 200, token, { ...draft, affiliation: "friendly" });
  assert.equal(
    (await request("GET", path, 200, token)).affiliation,
    "friendly",
  );
  for (const affiliation of ["neutral", "unknown"]) {
    await request("PUT", path, 200, token, { ...draft, affiliation });
    assert.equal(
      (await request("GET", path, 200, token)).affiliation,
      affiliation,
    );
  }
  await request("DELETE", path, 204, token);
  const history = await request("GET", "/troops/events", 200, token);
  assert.equal(
    history.filter((e) => e.unit === name && e.operator === name).length,
    5,
  );
  assert.ok(
    history.some(
      (e) => e.unit === name && e.detail === "Neutral → Desconocida",
    ),
  );
  await request("PATCH", "/users/" + user.id, 200, manager, { role: "admin" });
  const promoted = await login(name);
  await request("GET", "/users", 200, promoted);
  await request("PATCH", "/users/" + user.id, 200, manager, {
    role: "visitor",
  });
  await request("GET", "/users", 401, promoted);
  await request("DELETE", "/users/" + user.id, 204, manager);
  await request("GET", "/troops", 401, token);
} finally {
  await db.none(
    "DELETE FROM events WHERE unit=$1; DELETE FROM troops WHERE name=$1; DELETE FROM users WHERE username IN ($1,$2)",
    [name, admin],
  );
  await db.$pool.end();
}
