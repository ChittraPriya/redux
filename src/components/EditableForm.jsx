export default function EditableForm(props) {
  const { cellData, onItemEdit } = props;

  return (
    <div className="flex items-center my-1 w-full">

      {/* Leading icon / text */}
      {cellData.leading && (
        <span className="mr-2 flex items-center justify-center w-5 h-5
          border-2 border-gray-500 rounded-full text-xs font-bold text-gray-600">
          {cellData.leading}
        </span>
      )}

      {/* Input */}
      <input
        type={cellData.type}
        placeholder={cellData.placeholder}
        min={cellData.min}
        max={cellData.max}
        step={cellData.step}
        id={cellData.id}
        name={cellData.name}
        value={cellData.value}
        onChange={onItemEdit}
        required
        className={`
          w-full px-2 py-1 border border-gray-300 rounded-md
          focus:outline-none focus:ring-2 focus:ring-blue-500
          ${cellData.textAlign === "right" && "text-right"}
          ${cellData.textAlign === "center" && "text-center"}
          ${cellData.textAlign === "left" && "text-left"}
        `}
      />
    </div>
  );
}