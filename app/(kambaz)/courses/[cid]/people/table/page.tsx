"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import PeopleTable from "../Table";
import type { User } from "../../../../account/users/page";
import * as client from "../../../client";

export default function PeopleTablePage() {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = useCallback(async () => {
    setUsers(await client.findUsersForCourse(courseId));
  }, [courseId]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return <PeopleTable users={users} fetchUsers={() => void fetchUsers()} />;
}
