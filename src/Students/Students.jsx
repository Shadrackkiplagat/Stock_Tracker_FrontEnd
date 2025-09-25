import { useEffect, useState } from "react";
import { fetchStudents, addStudent } from "../API/api";

function StudentsView() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [course, setCourse] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    fetchStudents().then(setStudents);
  }, []);

  const handleAdd = async () => {
    if (!name || !regNo) return alert("Name and Reg No required");
    await addStudent({ name, reg_no: regNo, course, year_of_study: year });
    setStudents(await fetchStudents());
    setName(""); setRegNo(""); setCourse(""); setYear("");
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-3 text-center ">Students</h2>

    <div className="flex flex-col sm:flex-row gap-2 mb-4 justify-center items-center w-full">
  <input
    className="border p-2 w-full sm:w-auto"
    placeholder="Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
  />
  <input
    className="border p-2 w-full sm:w-auto"
    placeholder="Reg No"
    value={regNo}
    onChange={(e) => setRegNo(e.target.value)}
  />
  <input
    className="border p-2 w-full sm:w-auto"
    placeholder="Course"
    value={course}
    onChange={(e) => setCourse(e.target.value)}
  />
  <input
    className="border p-2 w-full sm:w-20"
    placeholder="Year"
    value={year}
    onChange={(e) => setYear(e.target.value)}
  />
  <button
    className="bg-blue-500 text-white px-4 py-2 rounded w-full sm:w-auto"
    onClick={handleAdd}
  >
    Add
  </button>
</div>


      <table className="border-collapse border w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Reg No</th>
            <th className="border p-2">Course</th>
            <th className="border p-2">Year</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.student_id}>
              <td className="border p-2 ">{s.name}</td>
              <td className="border p-2">{s.reg_no}</td>
              <td className="border p-2">{s.course}</td>
              <td className="border p-2">{s.year_of_study}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default StudentsView;
