import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 py-12 text-center">
      <p className="text-5xl font-bold text-ink">404</p>
      <p className="mt-4 max-w-md text-[15px] text-mid">
        Tato stránka neexistuje. Vraťte se na hlavní stránku Ubytování u Holoubka.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center justify-center rounded-[6px] bg-accent px-6 py-3 text-[15px] font-semibold whitespace-nowrap text-white no-underline hover:bg-accent-lt"
      >
        Zpět na úvod
      </Link>
    </div>
  );
}
