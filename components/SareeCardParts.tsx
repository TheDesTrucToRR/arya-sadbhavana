export function Placeholder({ label }: { label: string }) {
  return (
    <div className="placeholder-fabric flex h-full w-full items-center justify-center p-4 text-center">
      <span className="font-display text-lg italic text-brand/60">{label}</span>
    </div>
  );
}
