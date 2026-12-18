const STATUS = {
  active: { label: "Active", cls: "bg-lime-300 text-black" },
  due_soon: { label: "Due soon", cls: "border-[1.5px] border-black bg-white text-black" },
  inactive: { label: "Inactive", cls: "bg-black text-white" },
};

export default function Pill({ status }) {
  const { label, cls } = STATUS[status] ?? STATUS.active;
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-[13px] font-semibold ${cls}`}>
      {label}
    </span>
  );
}
