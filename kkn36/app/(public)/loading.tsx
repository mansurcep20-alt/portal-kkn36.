export default function Loading() {
  return (
    <div className="wrap animate-pulse py-16" role="status" aria-label="Memuat halaman">
      <div className="h-10 w-2/3 bg-mist" />
      <div className="mt-10 grid gap-6 sm:grid-cols-3">{[1, 2, 3].map((i) => <div key={i} className="h-64 bg-mist" />)}</div>
    </div>
  );
}
