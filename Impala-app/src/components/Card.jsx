export default function Card({ title, action, children }) {
  return (
    <section className="space-y-4 rounded-2xl border border-lime-200 bg-lime-50 p-5">
      {(title || action) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}