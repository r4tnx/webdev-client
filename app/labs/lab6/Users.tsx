"use client";

import { useEffect, useState } from "react";
import * as client from "../../(kambaz)/account/client";

type User = {
  _id: string;
  username: string;
  firstName: string;
  lastName: string;
  role: string;
};

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");

  const fetchUsers = async () => {
    setUsers(await client.findAllUsers());
  };
  useEffect(() => {
    fetchUsers();
  }, []);

  const filterByRole = async (next: string) => {
    setRole(next);
    setName("");
    setUsers(next ? await client.findUsersByRole(next) : await client.findAllUsers());
  };

  const filterByName = async (next: string) => {
    setName(next);
    setRole("");
    setUsers(
      next ? await client.findUsersByPartialName(next) : await client.findAllUsers(),
    );
  };

  return (
    <div id="wd-lab6-users">
      <h3>Users</h3>
      <input
        id="wd-lab6-filter-name"
        placeholder="Search people"
        value={name}
        onChange={(e) => filterByName(e.target.value)}
        className="me-2 mb-2 rounded border border-neutral-300 px-3 py-1.5"
      />
      <select
        id="wd-lab6-filter-role"
        value={role}
        onChange={(e) => filterByRole(e.target.value)}
        className="mb-2 rounded border border-neutral-300 bg-white px-3 py-1.5"
      >
        <option value="">All Roles</option>
        <option value="STUDENT">Students</option>
        <option value="TA">Assistants</option>
        <option value="FACULTY">Faculty</option>
        <option value="ADMIN">Administrators</option>
      </select>
      <table className="w-full max-w-2xl border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Username</th>
            <th className="p-2">Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="p-2">
                {user.firstName} {user.lastName}
              </td>
              <td className="p-2">{user.username}</td>
              <td className="p-2">{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <hr />
    </div>
  );
}
