type StatCardProps = {
  value: string;
  label: string;
};

/** Headline number + supporting label, used in trust strips. */
export function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="flex flex-col">
      <span className="text-3xl font-bold tracking-tight text-brand-700 sm:text-4xl">
        {value}
      </span>
      <span className="mt-1 text-sm font-medium text-slate-600">{label}</span>
    </div>
  );
}
