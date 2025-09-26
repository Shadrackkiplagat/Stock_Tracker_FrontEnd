const BASE_URL = "http://localhost/StockTracker/backend";

// ----------------- STUDENTS -----------------
export async function fetchStudents() {
  const res = await fetch(`${BASE_URL}/students.php`);
  return res.json();
}

export async function addStudent(student) {
  const res = await fetch(`${BASE_URL}/students.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
  return res.json();
}

// ----------------- EQUIPMENTS -----------------
export async function fetchEquipments() {
  const res = await fetch(`${BASE_URL}/equipments.php`);
  return res.json();
}

export async function addEquipment(equipment) {
  const res = await fetch(`${BASE_URL}/equipments.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(equipment)
  });
  return res.json();
}

// ----------------- ISSUANCE -----------------
export async function fetchIssuance() {
  const res = await fetch(`${BASE_URL}/issuance.php`);
  return res.json();
}

export async function issueEquipment(record) {
  const res = await fetch(`${BASE_URL}/issuance.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(record)
  });
  return res.json();
}

export async function returnEquipment(issuanceId) {
  const res = await fetch(`${BASE_URL}/issuance.php`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ issuance_id: issuanceId })
  });
  return res.json();
}

export async function undoReturn(issuanceId) {
  const res = await fetch(`${BASE_URL}/issuance.php`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ issuance_id: issuanceId })
  });
  return res.json();
}
