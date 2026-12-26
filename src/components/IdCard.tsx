
import type { Student } from "../types";

function IdCard({ student }: { student: Student }) {
  const initials = student.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <div className="rounded-xl bg-white p-5 shadow-lg border">
      <div className="bg-blue-900 text-white p-3 rounded-lg text-center">
        Batch 2026 - React Beginners
      </div>

      <div className="mt-4 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-900">
          {initials}
        </div>

        <h2 className="mt-3 text-xl font-bold">
          {student.name}
        </h2>

        <p>Roll Number: {student.rollNumber}</p>
        <p>Valid Till: {student.validTill}</p>

        {student.id === "s1" && (
          <span className="mt-3 inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-700">
            Class Rep
          </span>
        )}
      </div>
    </div>
  );
}

export default IdCard;
