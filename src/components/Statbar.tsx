const Statbar = ({
  label,
  value,
  max = 120,
}: {
  label: string;
  value: number;
  max?: number;
}) => (
  <div className="flex items-center gap-3">
    <span className="text-xs font-bold text-gray-500 w-16 text-right">
      {label}
    </span>
    <span className="text-xs font-bold text-gray-800 w-6">{value}</span>
    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
      <div
        className="h-full bg-red-400 rounded-full transition-all duration-700"
        style={{ width: `${(value / max) * 100}%` }}
      />
    </div>
  </div>
);

export default Statbar;
