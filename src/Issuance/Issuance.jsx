import { useEffect, useState } from "react";
import { fetchIssuance, issueEquipment, fetchStudents, fetchEquipments, returnEquipment } from "../API/api";

function IssuanceView() {
  const [records, setRecords] = useState([]);
  const [students, setStudents] = useState([]);
  const [equipments, setEquipments] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [equipmentId, setEquipmentId] = useState("");

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = async () => {
    setRecords(await fetchIssuance());
    setStudents(await fetchStudents());
    setEquipments(await fetchEquipments());
  };

  const handleIssue = async () => {
    if (!studentId || !equipmentId) return alert("Select student and equipment");
    await issueEquipment({ student_id: studentId, equipment_id: equipmentId });
    refreshData();
    setStudentId(""); setEquipmentId("");
  };

  const handleReturn = async (id) => {
    await returnEquipment(id);
    refreshData();
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-3 text-center">Issue Equipment</h2>

      {/* Issue Form */}
      <div className="flex flex-col sm:flex-row gap-2 mb-4 justify-center items-center w-full">
        <select className="border p-2 w-full sm:w-auto" value={studentId} onChange={e => setStudentId(e.target.value)}>
          <option value="">Select Student</option>
          {students.map(s => (
            <option key={s.student_id} value={s.student_id}>{s.name} ({s.reg_no})</option>
          ))}
        </select>
        <select className="border p-2 w-full sm:w-auto" value={equipmentId} onChange={e => setEquipmentId(e.target.value)}>
          <option value="">Select Equipment</option>
          {equipments.map(e => (
            <option key={e.equipment_id} value={e.equipment_id}>{e.name}</option>
          ))}
        </select>
        <button className="bg-purple-500 text-white px-4 py-2 rounded w-full sm:w-auto" onClick={handleIssue}>
          Issue
        </button>
      </div>

      {/* Issued Records */}
      <h3 className="text-lg font-semibold mt-6 mb-2">Issued Records</h3>
      <table className="border-collapse border w-full text-sm sm:text-base">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Student</th>
            <th className="border p-2">Equipment</th>
            <th className="border p-2">Issue Date</th>
            <th className="border p-2">Return Date</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {records.map(r => (
            <tr key={r.issuance_id}>
              <td className="border p-2">{r.student_name}</td>
              <td className="border p-2">{r.equipment_name}</td>
              <td className="border p-2">{r.issue_date}</td>
              <td className="border p-2">{r.return_date || "Not returned"}</td>
              <td className="border p-2">{r.status}</td>
              <td className="border p-2 text-center">
                {r.status === "issued" && (
                  <button
                    className="bg-green-500 text-white px-2 py-1 rounded"
                    onClick={() => handleReturn(r.issuance_id)}
                  >
                    Return
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default IssuanceView;
