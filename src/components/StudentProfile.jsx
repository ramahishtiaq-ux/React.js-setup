import { useState } from "react";

function StudentProfile() {
  const [studentName, setStudentName] = useState("Ramah");

  const updateStudent = () => setStudentName("Ishtiaq");

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold">Student Profile</h2>

      <h3 className="my-4">Current Student: {studentName}</h3>

      <button
        onClick={updateStudent}
        className="bg-blue-500 text-white p-2 rounded"
      >
        Update Student
      </button>
    </div>
  );
}

export default StudentProfile;