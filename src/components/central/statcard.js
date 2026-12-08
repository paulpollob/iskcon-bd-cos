export default function StatCard({ label, value, note, Icon, color }) {
  return (
    <div className="flex flex-col justify-between rounded-xl p-5 text-white" style={{ background: color }}>
      <Icon size={26} aria-hidden="true" className="opacity-90" />
      <div className="mt-6">
        <p className="text-sm opacity-90">{label}</p>
        <p className="font-display text-3xl font-bold leading-tight">{value}</p>
        {note && <p className="mt-1 text-xs opacity-85">{note}</p>}
      </div>
    </div>
  );
}
