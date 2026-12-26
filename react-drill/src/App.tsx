
import type { Student } from "./types";
import IdCard from "./components/IdCard";

const students: Student[] = [
  {
    id: "s1",
    name: "Aisha Khan",
    rollNumber: "101",
    validTill: "2027",
  },
  {
    id: "s2",
    name: "Rohit Verma",
    rollNumber: "102",
    validTill: "2027",
  },
  {
    id: "s3",
    name: "Sara Ali",
    rollNumber: "103",
    validTill: "2027",
  },
  {
    id: "s4",
    name: "Dev Patel",
    rollNumber: "104",
    validTill: "2027",
  },
  {
    id: "s5",
    name: "Meera Nair",
    rollNumber: "105",
    validTill: "2027",
  },
  {
    id: "s6",
    name: "Arjun Shah",
    rollNumber: "106",
    validTill: "2027",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <h1 className="mb-6 text-center text-3xl font-bold">
        Student ID Card Gallery
      </h1>

      <p className="mb-6 text-center text-lg">
        {students.length} students enrolled
      </p>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {students.map((student) => (
          <IdCard key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
}

export default App;
