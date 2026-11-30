"use client";

import { ReactNode, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaAlignJustify } from "react-icons/fa6";
import CourseNavigation from "./Navigation";
import Breadcrumb from "./Breadcrumb";
import { useCoursesStore } from "../../store/coursesStore";
import { useEnrollmentsStore } from "../../store/enrollmentsStore";
import * as client from "../client";
import { useAccountContext } from "../../account/AccountContext";

export default function CoursesLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const course = courses.find((c) => c._id === courseId);
  const [showCourseNav, setShowCourseNav] = useState(true);
  const { currentUser } = useAccountContext();
  const enrollments = useEnrollmentsStore((state) => state.enrollments);
  const setEnrollments = useEnrollmentsStore((state) => state.setEnrollments);
  const [enrollmentsLoaded, setEnrollmentsLoaded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loadCourses = async () => {
      try {
        setCourses(await client.fetchAllCourses());
      } catch {
        setCourses([]);
      }
    };
    loadCourses();
  }, [setCourses]);

  useEffect(() => {
    const load = async () => {
      try {
        setEnrollments(await client.findMyEnrollments());
      } catch {
        setEnrollments([]);
      } finally {
        setEnrollmentsLoaded(true);
      }
    };
    load();
  }, [setEnrollments, currentUser]);
  const enrolled =
    !currentUser ||
    enrollments.some(
      (e) => e.user === currentUser._id && e.course === courseId,
    );

  useEffect(() => {
    if (enrollmentsLoaded && !enrolled) {
      router.push("/dashboard");
    }
  }, [enrollmentsLoaded, enrolled, router]);

  return (
    <div id="wd-courses">
      <h2 className="text-2xl font-semibold text-red-600">
        <FaAlignJustify
          className="me-4 mb-1 inline cursor-pointer text-xl"
          onClick={() => setShowCourseNav(!showCourseNav)}
          title="Toggle course navigation"
        />
        <Breadcrumb course={course} />
        <span className="ms-2 text-base font-normal text-neutral-500">
          ({course?._id})
        </span>
      </h2>
      <hr className="my-3" />
      <div className="flex gap-4">
        {showCourseNav ? (
          <div className="hidden w-[140px] shrink-0 md:block">
            <CourseNavigation cid={courseId} />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
