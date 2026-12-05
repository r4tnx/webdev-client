"use client";

import { useState } from "react";
import * as client from "./client";

export default function Connection() {
  const [status, setStatus] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState<string | null>(null);

  const readStatus = async () => {
    setError(null);
    try {
      setStatus(await client.fetchStatus());
    } catch {
      setStatus(null);
      setError("Could not reach the server. Is Express running on port 4000?");
    }
  };

  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        The server reads <code>DATABASE_CONNECTION_STRING</code>. This checks
        the server&apos;s database connection status.
      </p>
      <button
        type="button"
        onClick={readStatus}
        id="wd-read-connection-status"
        className="mb-2 rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
      >
        Read connection status
      </button>
      {error && (
        <p className="rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>
      )}
      {status ? (
        <pre id="wd-connection-status">{JSON.stringify(status, null, 2)}</pre>
      ) : (
        !error && <p>Click to read the connection status.</p>
      )}
      <hr />
    </div>
  );
}
