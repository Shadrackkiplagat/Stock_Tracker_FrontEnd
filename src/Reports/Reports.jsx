import { useEffect, useState } from "react";
import { fetchIssuance } from "../API/api";
import jsPDF from "jspdf";
import "jspdf-autotable";

function ReportsView() {
  const [records, setRecords] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchIssuance().then(setRecords);
  }, []);

  const isOverdue = (record) => {
    if (record.status !== "issued") return false;
    const issueDate = new Date(record.issue_date);
    const now = new Date();
    const diffDays = Math.floor((now - issueDate) / (1000 * 60 * 60 * 24));
    return diffDays > 14;
  };

  // Apply filter
  const filteredRecords = records.filter((r) => {
    if (filter === "all") return true;
    if (filter === "issued") return r.status === "issued" && !isOverdue(r);
    if (filter === "returned") return r.status === "returned";
    if (filter === "overdue") return isOverdue(r);
    return true;
  });

  const totalIssued = records.filter(r => r.status === "issued").length;
  const totalReturned = records.filter(r => r.status === "returned").length;

  // ---------------- PDF Export ----------------
  const downloadPDF = () => {
    const doc = new jsPDF();

    // Title
    doc.setFontSize(18);
    doc.text("Equipment Issuance Report", 14, 20);

    // Summary
    doc.setFontSize(12);
    doc.text(`Filter: ${filter.toUpperCase()}`, 14, 28);
    doc.text(`Total Issued: ${totalIssued}`, 14, 36);
    doc.text(`Total Returned: ${totalReturned}`, 14, 44);
    doc.text(`Total Records: ${filteredRecords.length}`, 14, 52);

    // Table
    const tableData = filteredRecords.map(r => [
      r.student_name,
      r.equipment_name,
      r.issue_date,
      r.return_date || "Not returned",
      isOverdue(r) ? "Overdue" : r.status
    ]);

    doc.autoTable({
      head: [["Student", "Equipment", "Issue Date", "Return Date", "Status"]],
      body: tableData,
      startY: 60,
      theme: "grid",
      styles: { fontSize: 10 },
      headStyles: { fillColor: [0, 102, 204] }, // blue header
      didParseCell: (data) => {
        if (data.section === "body" && data.column.index === 4) {
          if (data.cell.raw === "Overdue") {
            data.cell.styles.textColor = [200, 0, 0];
            data.cell.styles.fontStyle = "bold";
          }
        }
      }
    });

    doc.save(`equipment_report_${filter}.pdf`);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-3 text-center">Reports</h2>

      {/* Filter + Button */}
      <div className="mb-4 flex flex-col sm:flex-row justify-center items-center gap-3">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">All Records</option>
          <option value="issued">Currently Issued</option>
          <option value="returned">Returned</option>
          <option value="overdue">Overdue</option>
        </select>
        <button
          onClick={downloadPDF}
          className="bg-blue-600 text-white px-4 py-2 rounded shadow"
        >
          Download PDF
        </button>
      </div>

      {/* Report Table */}
      <table className="border-collapse border w-full text-sm sm:text-base">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Student</th>
            <th className="border p-2">Equipment</th>
            <th className="border p-2">Issue Date</th>
            <th className="border p-2">Return Date</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredRecords.map(r => {
            const overdue = isOverdue(r);
            return (
              <tr
                key={r.issuance_id}
                className={overdue ? "bg-red-100 text-red-700 font-semibold" : ""}
              >
                <td className="border p-2">{r.student_name}</td>
                <td className="border p-2">{r.equipment_name}</td>
                <td className="border p-2">{r.issue_date}</td>
                <td className="border p-2">{r.return_date || "Not returned"}</td>
                <td className="border p-2">{overdue ? "Overdue" : r.status}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ReportsView;
