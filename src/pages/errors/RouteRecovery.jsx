export default function RouteRecovery() {
  const english = /^\/en(?:\/|$)/.test(window.location.pathname);
  const language = english ? "en" : "fr";

  return (
    <main
      lang={language}
      aria-labelledby="recovery-heading"
      className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-6 py-16 text-[#132d26]"
    >
      <section className="w-full max-w-xl rounded-2xl border border-[#dce2de] bg-white p-6 sm:p-10">
        <p className="mb-8 text-sm font-semibold tracking-widest text-[#215642]">
          KONTEXT AI
        </p>

        <div
          aria-hidden="true"
          className="mb-5 h-0.5 w-10 bg-[#b88736]"
        />

        <h1
          id="recovery-heading"
          className="text-3xl font-medium tracking-tight sm:text-4xl"
        >
          {english
            ? "We couldn't load this page."
            : "Cette page n’a pas pu être chargée."}
        </h1>

        <p className="mt-5 leading-7 text-[#505d58]">
          {english
            ? "An update or a connection issue may have interrupted the loading of this page."
            : "Une mise à jour ou un problème de connexion peut avoir interrompu le chargement de cette page."}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="min-h-12 cursor-pointer rounded-xl bg-[#215642] px-6 py-3 font-medium text-white hover:bg-[#183b31] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#215642]"
          >
            {english ? "Try again" : "Réessayer"}
          </button>

          <a
            href={english ? "/en" : "/fr"}
            className="min-h-12 rounded-xl border border-[#215642] px-6 py-3 text-center font-medium text-[#215642] hover:bg-[#f1f5f3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#215642]"
          >
            {english ? "Back to home" : "Retour à l’accueil"}
          </a>
        </div>
      </section>
    </main>
  );
}
