import { useEffect, useState } from "react";
import { 
  fetchIssuance, 
  issueEquipment, 
  fetchStudents, 
  fetchEquipments, 
  returnEquipment, 
  undoReturn 
} from "../API/api";

// ✅ Reusable Confirmation Modal
function ConfirmModal({ open, title, message, onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-700 mb-4">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded bg-purple-600 text-white hover:bg-purple-700"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

function IssuanceView() {
  const [records, setRecords] = useState([]);
  const [students, setStudents] = useState([]);
  const [equipments, setEquipments] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [equipmentId, setEquipmentId] = useState("");

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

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
    setStudentId(""); 
    setEquipmentId("");
  };

  const openModal = (action, id) => {
    setModalAction(action);
    setSelectedId(id);
    setModalOpen(true);
  };

  const confirmAction = async () => {
    if (modalAction === "return") {
      await returnEquipment(selectedId);
    } else if (modalAction === "undo") {
      await undoReturn(selectedId);
    }
    setModalOpen(false);
    setSelectedId(null);
    setModalAction(null);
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
                {r.status === "issued" ? (
                  <button
                    className="bg-green-500 text-white px-2 py-1 rounded"
                    onClick={() => openModal("return", r.issuance_id)}
                  >
                    Return
                  </button>
                ) : (
                  <button
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                    onClick={() => openModal("undo", r.issuance_id)}
                  >
                    Undo
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ Confirmation Modal */}
      <ConfirmModal
        open={modalOpen}
        title={modalAction === "return" ? "Confirm Return" : "Undo Return"}
        message={
          modalAction === "return"
            ? "Are you sure you want to return this equipment?"
            : "Are you sure you want to undo this return?"
        }
        onConfirm={confirmAction}
        onCancel={() => setModalOpen(false)}
      />
    </div>
  );
}

export default IssuanceView;
