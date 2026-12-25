// Picture background + the white card with the logo. Used by /login and /signup.
export default function AuthShell({ children }) {
  return (
    <main
      className="relative flex min-h-screen items-center justify-center bg-[var(--ink)] bg-cover bg-center px-4 py-10"
      // Background picture: public/swamibhag_project.png
      style={{ backgroundImage: "url('/swamibhag_project.png')" }}
    >
      <div className="absolute inset-0 bg-[var(--ink)]/75" aria-hidden="true" />

      <div className="relative w-full max-w-xl overflow-hidden rounded-lg bg-[var(--conch)] text-[var(--ink)] shadow-2xl">
        <div className="bg-[var(--ink)] px-6 py-5 text-center text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ISKCON_Logo.png" alt="ইসকন" className="mx-auto h-14 w-14 object-contain" />
          <h1 className="font-display mt-2 text-xl font-bold sm:text-2xl">ইসকন বাংলাদেশ কেন্দ্রীয় অপারেশনাল সিস্টেম (ISKCON-OS)</h1>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </main>
  );
}
