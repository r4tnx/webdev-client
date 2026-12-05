"use client";

import { useCallback, useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../account/client";

type EditableUser = {
  _id: string;
  firstName: string;
  lastName: string;
  username: string;
  role: string;
  email?: string;
  loginId?: string;
  section?: string;
};

export default function PeopleDetails({
  uid,
  onClose,
}: {
  uid: string | null;
  onClose: () => void;
}) {
  const [user, setUser] = useState<EditableUser | null>(null);
  const [editing, setEditing] = useState(false);

  const fetchUser = useCallback(async () => {
    if (!uid) return;
    setUser(await client.findUserById(uid));
  }, [uid]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const save = async () => {
    if (!user) return;
    await client.updateUser(user);
    setEditing(false);
    onClose();
  };

  const remove = async () => {
    if (!user) return;
    await client.deleteUser(user._id);
    onClose();
  };

  if (!uid || !user) return null;
  return (
    <div
      id="wd-people-details"
      className="mb-3 max-w-sm rounded border border-neutral-300 bg-white p-4"
    >
      <button
        type="button"
        onClick={onClose}
        className="float-end text-xl"
        aria-label="Close"
        id="wd-close-details"
      >
        <IoCloseSharp />
      </button>
      <div className="text-center">
        <FaUserCircle className="mx-auto text-7xl text-neutral-500" />
      </div>
      {editing ? (
        <>
          <input
            id="wd-edit-first-name"
            className="mb-2 w-full rounded border border-neutral-300 px-2 py-1"
            value={user.firstName}
            onChange={(e) => setUser({ ...user, firstName: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
            }}
          />
          <input
            id="wd-edit-last-name"
            className="mb-2 w-full rounded border border-neutral-300 px-2 py-1"
            value={user.lastName}
            onChange={(e) => setUser({ ...user, lastName: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
            }}
          />
        </>
      ) : (
        <h3
          id="wd-name"
          className="cursor-pointer text-center"
          onClick={() => setEditing(true)}
        >
          {user.firstName} {user.lastName}
        </h3>
      )}
      <p className="text-sm">
        <b>Roles:</b> <span className="wd-roles">{user.role}</span>
      </p>
      <p className="text-sm">
        <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
      </p>
      <p className="text-sm">
        <b>Section:</b> <span className="wd-section">{user.section}</span>
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={save}
          id="wd-save-user"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        >
          Save
        </button>
        <button
          type="button"
          onClick={remove}
          id="wd-delete-user"
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
