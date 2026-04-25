export default function Home() {
  const projects = [
    {
      title: "Projeto Placeholder 01",
      description:
        "Landing page moderna com foco em conversao, performance e acessibilidade.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: "#",
    },
    {
      title: "Projeto Placeholder 02",
      description:
        "Dashboard responsivo com componentes reutilizaveis e visual clean.",
      tech: ["React", "Tailwind CSS", "Charts"],
      link: "#",
    },
    {
      title: "Projeto Placeholder 03",
      description:
        "Aplicacao full-stack com autenticacao e integracao com API externa.",
      tech: ["Next.js", "Node.js", "PostgreSQL"],
      link: "#",
    },
  ];

  return (
    <div className="bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-6 py-12 sm:px-10">
        <section className="space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            Portfolio
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Seu Nome - Desenvolvedor Front-end
          </h1>
          <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-300">
            Eu crio interfaces rapidas, responsivas e com foco em experiencia do
            usuario.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#projetos"
              className="rounded-lg bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              Ver projetos
            </a>
            <a
              href="#contato"
              className="rounded-lg border border-zinc-300 px-5 py-3 text-sm font-semibold transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
            >
              Entrar em contato
            </a>
          </div>
        </section>

        <section id="sobre" className="space-y-3">
          <h2 className="text-2xl font-semibold">Sobre mim</h2>
          <p className="max-w-3xl text-zinc-600 dark:text-zinc-300">
            Placeholder: escreva aqui um resumo com sua experiencia, nicho de
            atuacao e os tipos de projetos que voce gosta de desenvolver.
          </p>
        </section>

        <section id="projetos" className="space-y-6">
          <h2 className="text-2xl font-semibold">Projetos em destaque</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={`${project.title}-${item}`}
                      className="rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium dark:bg-zinc-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="mt-4 inline-block text-sm font-semibold text-zinc-900 hover:underline dark:text-zinc-100"
                >
                  Ver detalhes
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="contato" className="space-y-4">
          <h2 className="text-2xl font-semibold">Contato</h2>
          <p className="max-w-2xl text-zinc-600 dark:text-zinc-300">
            Placeholder: substitua com seu email, LinkedIn e GitHub.
          </p>
          <div className="flex flex-wrap gap-3 text-sm font-medium">
            <a
              href="mailto:voce@email.com"
              className="rounded-lg border border-zinc-300 px-4 py-2 transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
            >
              voce@email.com
            </a>
            <a
              href="#"
              className="rounded-lg border border-zinc-300 px-4 py-2 transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="rounded-lg border border-zinc-300 px-4 py-2 transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
            >
              GitHub
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
