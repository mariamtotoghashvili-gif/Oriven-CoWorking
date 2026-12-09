import initialDb from "../../db.json";

const BASE_URL = "http://localhost:3001";
const STORAGE_KEY = "oriven_coworking_db";

function getLocalDb() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialDb));
  return JSON.parse(JSON.stringify(initialDb));
}

function saveLocalDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function localRequest(endpoint, options = {}) {
  const method = options.method || "GET";
  const [collection, id] = endpoint.split("/").filter(Boolean);
  const db = getLocalDb();

  if (method === "GET") {
    if (id) {
      return (db[collection] || []).find((item) => String(item.id) === String(id));
    }
    return db[collection] || [];
  }

  if (method === "POST") {
    const payload = JSON.parse(options.body || "{}");
    const newItem = {
      id: String(Date.now()),
      ...payload,
    };
    db[collection] = [...(db[collection] || []), newItem];
    saveLocalDb(db);
    return newItem;
  }

  if (method === "DELETE") {
    db[collection] = (db[collection] || []).filter((item) => String(item.id) !== String(id));
    saveLocalDb(db);
    return {};
  }
}

async function request(endpoint, options = {}) {
  if (import.meta.env.DEV) {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
        ...options,
      });
      if (response.ok) return response.json();
    } catch {
      // თუ json-server გამორთულია, ავტომატურად გადავა ლოკალურ ბაზაზე
    }
  }

  return localRequest(endpoint, options);
}

export const apiClient = {
  get: (endpoint) => request(endpoint),
  post: (endpoint, data) =>
    request(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  delete: (endpoint) =>
    request(endpoint, {
      method: "DELETE",
    }),
};