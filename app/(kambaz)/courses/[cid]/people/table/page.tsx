"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { FaPlus, FaUserCircle } from "react-icons/fa";
import { emptyUser, type User } from "../../../../account/AccountContext";
import * as client from "../../../client";

export default function PeopleTable() {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const [enrolled, setEnrolled] = useState<User[]>([]);
  const [person, setPerson] = useState<User>(emptyUser);

  const loadUsers = useCallback(async () => {
    setEnrolled(await client.findUsersForCourse(courseId));
  }, [courseId]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const addPerson = async () => {
    if (person.firstName.trim() === "" && person.lastName.trim() === "") return;
    const created = await client.createUser(person);
    await client.enrollUserInCourse(created._id, courseId);
    setPerson(emptyUser);
    await loadUsers();
  };

  return (
    <div id="wd-people-table" className="overflow-x-auto">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input
          id="wd-person-first-name"
          placeholder="First Name"
          value={person.firstName}
          onChange={(e) => setPerson({ ...person, firstName: e.target.value })}
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        />
        <input
          id="wd-person-last-name"
          placeholder="Last Name"
          value={person.lastName}
          onChange={(e) => setPerson({ ...person, lastName: e.target.value })}
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        />
        <input
          id="wd-person-login-id"
          placeholder="Login ID"
          value={person.loginId}
          onChange={(e) => setPerson({ ...person, loginId: e.target.value })}
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        />
        <input
          id="wd-person-section"
          placeholder="Section"
          value={person.section}
          onChange={(e) => setPerson({ ...person, section: e.target.value })}
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        />
        <select
          id="wd-person-role"
          value={person.role}
          onChange={(e) => setPerson({ ...person, role: e.target.value })}
          className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
        >
          <option value="STUDENT">Student</option>
          <option value="TA">TA</option>
          <option value="FACULTY">Faculty</option>
        </select>
        <button
          type="button"
          id="wd-add-people-click"
          onClick={addPerson}
          className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
        >
          <FaPlus /> People
        </button>
      </div>
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Login ID</th>
            <th className="p-2">Section</th>
            <th className="p-2">Role</th>
            <th className="p-2">Last Activity</th>
            <th className="p-2">Total Activity</th>
          </tr>
        </thead>
        <tbody>
          {enrolled.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="wd-full-name p-2 text-nowrap">
                <FaUserCircle className="me-2 inline align-middle text-3xl text-neutral-500" />
                <span className="wd-first-name">{user.firstName}</span>{" "}
                <span className="wd-last-name">{user.lastName}</span>
              </td>
              <td className="wd-login-id p-2">{user.loginId}</td>
              <td className="wd-section p-2">{user.section}</td>
              <td className="wd-role p-2">{user.role}</td>
              <td className="wd-last-activity p-2">{user.lastActivity}</td>
              <td className="wd-total-activity p-2">{user.totalActivity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
