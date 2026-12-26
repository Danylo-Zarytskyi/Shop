export default function Footer() {
  return (
    <footer className="bg-slate-900 py-6 text-slate-300">
      <div className="mx-auto max-w-6xl px-6">
        Розетка вдома, {new Date().getFullYear()}
      </div>
    </footer>
  );
}
