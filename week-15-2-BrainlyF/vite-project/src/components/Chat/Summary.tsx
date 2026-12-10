interface Props {
  summary: string[];
}

export function Summary({ summary }: Props) {
  if (summary.length === 0) return null;

  return (
    <div className="bg-red-50 rounded-xl p-3 mb-3">
      <h4 className="font-semibold text-red-700 text-xs mb-2">
        Retrieved Notes
      </h4>

      <ul className="list-disc pl-4 space-y-1">
        {summary.map((item, index) => (
          <li key={index} className="text-xs text-gray-700">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}