import { useEffect, useState } from "react";
import { fetchEquipments, addEquipment } from "../API/api";

function EquipmentsView() {
  const [equipments, setEquipments] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    fetchEquipments().then(setEquipments);
  }, []);

  const handleAdd = async () => {
    if (!name || !quantity) return alert("Name and Quantity required");
    await addEquipment({ name, description, quantity });
    setEquipments(await fetchEquipments());
    setName(""); setDescription(""); setQuantity("");
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-3">Equipments</h2>

      <div className="flex gap-2 mb-4">
        <input className="border p-1" placeholder="Name"
          value={name} onChange={e => setName(e.target.value)} />
        <input className="border p-1" placeholder="Description"
          value={description} onChange={e => setDescription(e.target.value)} />
        <input className="border p-1 w-20" placeholder="Qty"
          value={quantity} onChange={e => setQuantity(e.target.value)} />
        <button className="bg-green-500 text-white px-3" onClick={handleAdd}>
          Add
        </button>
      </div>

      <table className="border-collapse border w-full">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Description</th>
            <th className="border p-2">Quantity</th>
          </tr>
        </thead>
        <tbody>
          {equipments.map(e => (
            <tr key={e.equipment_id}>
              <td className="border p-2">{e.name}</td>
              <td className="border p-2">{e.description}</td>
              <td className="border p-2">{e.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default EquipmentsView;
