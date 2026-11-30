"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  emptyAssignment,
  useAssignmentsStore,
  type Assignment,
} from "../../../../store/assignmentsStore";
import * as client from "../../../client";

export default function AssignmentEditor() {
  const { cid, aid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const assignmentId = typeof aid === "string" ? aid : "";
  const router = useRouter();
  const addAssignment = useAssignmentsStore((state) => state.addAssignment);
  const updateAssignment = useAssignmentsStore((state) => state.updateAssignment);
  const isNew = assignmentId === "new";
  const [assignment, setAssignment] = useState<Assignment>({
    ...emptyAssignment,
    course: courseId,
  });

  useEffect(() => {
    if (isNew) return;
    const load = async () => {
      const found = await client.findAssignmentById(assignmentId);
      if (found) setAssignment(found);
    };
    load();
  }, [isNew, assignmentId]);

  const save = async () => {
    if (isNew) {
      const created = await client.createAssignmentForCourse(
        courseId,
        assignment,
      );
      addAssignment(created);
    } else {
      const saved = await client.updateAssignment(assignment);
      updateAssignment(saved);
    }
    router.push(`/courses/${courseId}/assignments`);
  };

  return (
    <div id="wd-assignments-editor" className="max-w-3xl">
      <div className="mb-4">
        <label htmlFor="wd-name" className="mb-1 block text-sm font-medium">
          Assignment Name
        </label>
        <input
          id="wd-name"
          value={assignment.title}
          onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
          className="w-full rounded border border-neutral-300 bg-white p-2 text-sm"
        />
      </div>
      <p className="mb-4 text-sm text-neutral-600">Assignment id: {assignmentId}</p>
      <div className="mb-4">
        <label htmlFor="wd-description" className="mb-1 block text-sm font-medium">
          Description
        </label>
        <textarea
          id="wd-description"
          rows={5}
          value={assignment.description}
          onChange={(e) =>
            setAssignment({ ...assignment, description: e.target.value })
          }
          className="w-full rounded border border-neutral-300 bg-white p-2 text-sm"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="wd-points" className="mb-1 block text-sm font-medium">
          Points
        </label>
        <input
          id="wd-points"
          type="number"
          value={assignment.points}
          onChange={(e) =>
            setAssignment({ ...assignment, points: Number(e.target.value) || 0 })
          }
          className="w-full rounded border border-neutral-300 bg-white p-2 text-sm"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="wd-group" className="mb-1 block text-sm font-medium">
          Assignment Group
        </label>
        <select
          id="wd-group"
          className="w-full rounded border border-neutral-300 bg-white p-2 text-sm"
        >
          <option value="ASSIGNMENTS">ASSIGNMENTS</option>
          <option value="QUIZZES">QUIZZES</option>
          <option value="EXAMS">EXAMS</option>
          <option value="PROJECT">PROJECT</option>
        </select>
      </div>
      <div className="mb-4">
        <label htmlFor="wd-display-grade-as" className="mb-1 block text-sm font-medium">
          Display Grade as
        </label>
        <select
          id="wd-display-grade-as"
          className="w-full rounded border border-neutral-300 bg-white p-2 text-sm"
        >
          <option value="PERCENTAGE">Percentage</option>
          <option value="POINTS">Points</option>
        </select>
      </div>
      <div className="mb-4">
        <label htmlFor="wd-submission-type" className="mb-1 block text-sm font-medium">
          Submission Type
        </label>
        <select
          id="wd-submission-type"
          className="w-full rounded border border-neutral-300 bg-white p-2 text-sm"
        >
          <option value="ONLINE">Online</option>
          <option value="ON_PAPER">On Paper</option>
        </select>
        <div className="mt-3 rounded border border-neutral-300 p-3">
          <span className="mb-1 block text-sm font-medium">Online Entry Options</span>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="wd-text-entry" />
            <label htmlFor="wd-text-entry" className="text-sm">Text Entry</label>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <input type="checkbox" id="wd-website-url" />
            <label htmlFor="wd-website-url" className="text-sm">Website URL</label>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <input type="checkbox" id="wd-media-recordings" />
            <label htmlFor="wd-media-recordings" className="text-sm">Media Recordings</label>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <input type="checkbox" id="wd-student-annotation" />
            <label htmlFor="wd-student-annotation" className="text-sm">Student Annotation</label>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <input type="checkbox" id="wd-file-upload" />
            <label htmlFor="wd-file-upload" className="text-sm">File Uploads</label>
          </div>
        </div>
      </div>
      <div className="mb-4 rounded border border-neutral-300 p-3">
        <div className="mb-4">
          <label htmlFor="wd-assign-to" className="mb-1 block text-sm font-medium">
            Assign to
          </label>
          <input
            id="wd-assign-to"
            className="w-full rounded border border-neutral-300 bg-white p-2 text-sm"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="wd-due-date" className="mb-1 block text-sm font-medium">
            Due
          </label>
          <input
            type="date"
            id="wd-due-date"
            value={assignment.due}
            onChange={(e) => setAssignment({ ...assignment, due: e.target.value })}
            className="w-full rounded border border-neutral-300 bg-white p-2 text-sm"
          />
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex-1">
            <label htmlFor="wd-available-from" className="mb-1 block text-sm font-medium">
              Available from
            </label>
            <input
              type="date"
              id="wd-available-from"
              value={assignment.available}
              onChange={(e) =>
                setAssignment({ ...assignment, available: e.target.value })
              }
              className="w-full rounded border border-neutral-300 bg-white p-2 text-sm"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="wd-available-until" className="mb-1 block text-sm font-medium">
              Until
            </label>
            <input
              type="date"
              id="wd-available-until"
              value={assignment.until ?? ""}
              onChange={(e) =>
                setAssignment({ ...assignment, until: e.target.value })
              }
              className="w-full rounded border border-neutral-300 bg-white p-2 text-sm"
            />
          </div>
        </div>
      </div>
      <div className="mb-4">
        <label htmlFor="wd-ai-editor-notes" className="mb-1 block text-sm font-medium">
          Sample notes
        </label>
        <textarea
          id="wd-ai-editor-notes"
          rows={5}
          className="w-full rounded border border-neutral-300 bg-white p-2 text-sm"
        />
      </div>
      <div className="flex justify-end gap-2 border-t border-neutral-300 pt-4">
        <Link
          href={`/courses/${courseId}/assignments`}
          id="wd-cancel"
          className="rounded border border-neutral-300 bg-white px-4 py-2 text-sm no-underline"
        >
          Cancel
        </Link>
        <button
          type="button"
          onClick={save}
          id="wd-save"
          className="rounded bg-red-600 px-4 py-2 text-sm font-medium text-white"
        >
          Save
        </button>
      </div>
    </div>
  );
}
