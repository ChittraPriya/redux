import { BiTrash } from "react-icons/bi";
import EditableForm from "./EditableForm";

function InvoiceItemRow({ item, onItemEdit, onDelEvent, currency }) {
  return (
    <tr className="border-b hover:bg-gray-50 transition">

      {/* Item */}
      <td className="px-2 py-2 w-[260px]">
        <EditableForm
          onItemEdit={(e) => onItemEdit(e, item.id)}
          cellData={{
            type: "text",
            name: "name",
            placeholder: "Item name",
            value: item.name,
          }}
        />
      </td>

      {/* Quantity */}
      <td className="px-2 py-2 w-[90px] text-center">
        <EditableForm
          onItemEdit={(e) => onItemEdit(e, item.id)}
          cellData={{
            type: "number",
            name: "quantity",
            value: item.quantity,
            min: 1,
            textAlign: "center",
          }}
        />
      </td>

      {/* Total (display only) */}
      <td className="px-2 py-2 w-[140px] text-right font-semibold">
        {currency} {(item.quantity * item.price).toFixed(2)}
      </td>

      {/* Action */}
      <td className="px-2 py-2 w-[80px] text-center">
        <button
          onClick={() => onDelEvent(item.id)}
          className="
            w-9 h-9
            flex items-center justify-center
            rounded-full
            text-red-600
            hover:bg-red-100
            transition
          "
          aria-label="Delete item"
        >
          <BiTrash size={18} />
        </button>
      </td>

    </tr>
  );
}

export default InvoiceItemRow;