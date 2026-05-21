type SkillBarProps = {
  label: string;
  value: number;
  color: string;
};

export function SkillBar({ label, value, color }: SkillBarProps) {
  return (
    <div className="space-y-1">
      <div className="flex items-end justify-between gap-3 font-marker text-lg leading-none">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-6 rounded-[5px] border-[3px] border-black bg-white p-0.5">
        <div
          className={`h-full rounded-[3px] ${color}`}
          style={{ width: `${Math.max(4, Math.min(value, 100))}%` }}
        />
      </div>
    </div>
  );
}
