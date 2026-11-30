"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;
const link =
  "rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white no-underline";
const field =
  "mb-2 block w-full max-w-sm rounded border border-neutral-300 px-3 py-1.5";

export default function WorkingWithRemoteObjects() {
  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10",
    completed: false,
    score: 0,
  });
  const [module, setModule] = useState({
    id: "M101",
    name: "Web Development Basics",
    description: "Introduction to HTML, CSS, and JavaScript",
    course: "CS5610",
  });
  return (
    <div id="wd-working-with-objects">
      <h3>Working With Objects</h3>

      <h4>Retrieving Objects</h4>
      <a id="wd-retrieve-assignments" className={link} href={ASSIGNMENT_API_URL}>
        Get Assignment
      </a>

      <h4 className="mt-3">Retrieving Properties</h4>
      <a
        id="wd-retrieve-assignment-title"
        className={link}
        href={`${ASSIGNMENT_API_URL}/title`}
      >
        Get Title
      </a>

      <h4 className="mt-3">Modifying Properties</h4>
      <input
        id="wd-assignment-title"
        className={field}
        value={assignment.title}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
      />
      <a
        id="wd-update-assignment-title"
        className={link}
        href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}
      >
        Update Title
      </a>
      <input
        id="wd-assignment-score"
        type="number"
        className={`${field} mt-2`}
        value={assignment.score}
        onChange={(e) =>
          setAssignment({ ...assignment, score: parseInt(e.target.value) || 0 })
        }
      />
      <a
        id="wd-update-assignment-score"
        className={link}
        href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}
      >
        Update Score
      </a>
      <label className="mt-2 flex items-center gap-2">
        <input
          id="wd-assignment-completed"
          type="checkbox"
          checked={assignment.completed}
          onChange={(e) =>
            setAssignment({ ...assignment, completed: e.target.checked })
          }
        />
        Completed
      </label>
      <a
        id="wd-update-assignment-completed"
        className={link}
        href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}
      >
        Update Completed
      </a>

      <h4 className="mt-3">Module (On Your Own)</h4>
      <a id="wd-retrieve-module" className={link} href={MODULE_API_URL}>
        Get Module
      </a>{" "}
      <a id="wd-retrieve-module-name" className={link} href={`${MODULE_API_URL}/name`}>
        Get Module Name
      </a>
      <input
        id="wd-module-name"
        className={`${field} mt-2`}
        value={module.name}
        onChange={(e) => setModule({ ...module, name: e.target.value })}
      />
      <a
        id="wd-update-module-name"
        className={link}
        href={`${MODULE_API_URL}/name/${module.name}`}
      >
        Update Module Name
      </a>
      <input
        id="wd-module-description"
        className={`${field} mt-2`}
        value={module.description}
        onChange={(e) => setModule({ ...module, description: e.target.value })}
      />
      <a
        id="wd-update-module-description"
        className={link}
        href={`${MODULE_API_URL}/description/${module.description}`}
      >
        Update Module Description
      </a>
      <hr className="mt-3" />
    </div>
  );
}
