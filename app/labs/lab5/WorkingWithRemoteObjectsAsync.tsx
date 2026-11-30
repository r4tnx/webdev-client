"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

const field =
  "mb-2 block w-full max-w-sm rounded border border-neutral-300 px-3 py-1.5";

export default function WorkingWithRemoteObjectsAsync() {
  const [assignment, setAssignment] = useState<any>({});

  const fetchAssignment = async () => {
    setAssignment(await client.fetchAssignment());
  };
  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title));
  };
  useEffect(() => {
    fetchAssignment();
  }, []);

  return (
    <div id="wd-working-with-objects-async">
      <h3>Working with Objects Asynchronously</h3>
      <h4>Assignment</h4>
      <input
        id="wd-async-assignment-title"
        className={field}
        value={assignment.title ?? ""}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
      />
      <input
        id="wd-async-assignment-score"
        type="number"
        className={field}
        value={assignment.score ?? 0}
        onChange={(e) =>
          setAssignment({ ...assignment, score: parseInt(e.target.value) || 0 })
        }
      />
      <label className="mb-2 flex items-center gap-2">
        <input
          id="wd-async-assignment-completed"
          type="checkbox"
          checked={assignment.completed ?? false}
          onChange={(e) =>
            setAssignment({ ...assignment, completed: e.target.checked })
          }
        />
        Completed
      </label>
      <button
        type="button"
        onClick={updateTitle}
        id="wd-async-update-title"
        className="mb-2 rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
      >
        Update Title
      </button>
      <pre>{JSON.stringify(assignment, null, 2)}</pre>
      <hr />
    </div>
  );
}
