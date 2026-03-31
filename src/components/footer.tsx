export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-olive-800/20">
      <div className="max-w-xl mx-auto flex flex-col items-center gap-2 text-center">
        <p className="text-sm font-medium text-olive-300 tracking-[-0.01em]">
          Fitbot
        </p>
        <p className="text-xs text-olive-600 font-light">
          &copy; {new Date().getFullYear()} Fitbot. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
