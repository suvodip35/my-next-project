"use client";

import { useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";

export default function Page() {
  const { data: session, status } = useSession();
  const [name, setName] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function fetchUsers() {
    setLoading(true);
    try {
      const res = await fetch("/api/users");
      const data = await res.json();
      setUsers(data);
    } finally {
      setLoading(false);
    }
  }

  async function addUser(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return;
    await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    });
    setName("");
    fetchUsers();
  }

  return (
    <main>
      <h1>Next.js (App Router) + MongoDB Atlas + NextAuth</h1>

      <div style={{ marginBottom: 16 }}>
        {status === "loading" ? (
          <p>Checking session…</p>
        ) : session ? (
          <div>
            <p>Signed in as <strong>{session.user?.email || session.user?.name}</strong></p>
            <button onClick={() => signOut()}>Sign out</button>
          </div>
        ) : (
          <div>
            <p>Not signed in</p>
            <button onClick={() => signIn("github")}>Sign in with GitHub</button>
          </div>
        )}
      </div>

      <section style={{ marginTop: 24 }}>
        <h2>Users (demo collection)</h2>
        <div style={{ marginBottom: 12 }}>
          <form onSubmit={addUser}>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="New user name"
              style={{ padding: 8, marginRight: 8 }}
            />
            <button type="submit">Add user</button>
            <button type="button" onClick={fetchUsers} style={{ marginLeft: 8 }}>
              Refresh
            </button>
          </form>
        </div>

        {loading ? (
          <p>Loading…</p>
        ) : users.length === 0 ? (
          <p>No users yet (Click "Refresh")</p>
        ) : (
          <ul>
            {users.map((u) => (
              <li key={u._id}>
                {u.name} <small style={{ color: "#666" }}>{u._id}</small>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}