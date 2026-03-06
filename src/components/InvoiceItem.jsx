import React, { useState } from "react";
import InvoiceItemRow from "./InvoiceItemRow";

const InvoiceItem = ({ items = [], setItems }) => {
  const [newItem, setNewItem] = useState({
    name: "",
    quantity: "",
    price: "",
  });

  /* ADD FORM INPUT CHANGE */
  const handleChange = (e) => {
    setNewItem({ ...newItem, [e.target.name]: e.target.value });
  };

  /* ADD ITEM */
 const handleAddItem = () => {
  if (!newItem.name || !newItem.quantity || !newItem.price) return;

  setItems([
    ...items,
    {
      id: Date.now(),
      name: newItem.name,
      description: "",
      quantity: Number(newItem.quantity), // ✅ convert to number
      price: Number(newItem.price),       // ✅ unit price only
    },
  ]);

  setNewItem({ name: "", quantity: "", price: "" });
};

  /* EDIT ITEM (INLINE EDIT) */
  const handleItemEdit = (e, id) => {
    const { name, value } = e.target;

    setItems(
      items.map((item) =>
        item.id === id ? { ...item, [name]: value } : item
      )
    );
  };

  /* DELETE ITEM */
  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="mt-8 w-full">
      <table className="w-full text-left border-collapse">
  <thead>
    <tr className="border-b font-semibold text-gray-700">
      <th className="pb-2">Item</th>
      <th className="pb-2 text-center">Qty</th>
      <th className="pb-2 text-right">Total</th>
      <th className="pb-2 text-center">Action</th>
    </tr>
  </thead>

  <tbody>
    {items.length === 0 ? (
      <tr>
        <td colSpan={4} className="text-center py-4 text-gray-500">
          No items added
        </td>
      </tr>
    ) : (
      items.map((item) => (
        <InvoiceItemRow
          key={item.id}
          item={item}
          currency="₹"
          onItemEdit={handleItemEdit}
          onDelEvent={deleteItem}
        />
      ))
    )}
  </tbody>
</table>

      {/* ADD ITEM FORM */}
      <div className="flex gap-2 mt-4">
        <input
          name="name"
          value={newItem.name}
          onChange={handleChange}
          placeholder="Item"
          className="border px-2 py-1 rounded w-full"
        />
        <input
          name="quantity"
          type="number"
          value={newItem.quantity}
          onChange={handleChange}
          placeholder="Qty"
          className="border px-2 py-1 rounded w-24"
        />
        <input
          name="price"
          type="number"
          value={newItem.price}
          onChange={handleChange}
          placeholder="Price"
          className="border px-2 py-1 rounded w-32"
        />

        <button
          onClick={handleAddItem}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default InvoiceItem;