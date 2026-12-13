import { useEffect, useState } from "react";

type Hello = { message: string; time: string; env: string };

export default function App() {
  const [data, setData] = useState<Hello | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Relative URL on purpose: works with the Vite proxy (dev) and Nginx (prod).
    fetch("http://localhost:3000/api/message")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(setData)
      .catch((e: Error) => setError(e.message));
  }, []);

  return (
    <main style={{ fontFamily: "system-ui", padding: 32 }}>
      <h1>Hosting Demo</h1>
      {error && <p style={{ color: "crimson" }}>API error: {error}</p>}
      {!data && !error && <p>Loading…</p>}
      {data && (
        <ul>
          <li>Message: {data.message}</li>
          <li>Server time: {data.time}</li>
          <li>Backend env: {data.env}</li>
        </ul>
      )}
    </main>
  );
}
