
export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf8f6] text-[#41443f]">
      <header className="flex items-center justify-between border-b border-[#eee9e5] bg-white px-6 py-5 md:px-12">
        <div>
          <h1 className="text-2xl font-bold tracking-[0.18em] text-[#718477]">
            MEDVIA
          </h1>
          <p className="text-[10px] tracking-widest text-[#a18e8c]">
            SEU CAMINHO. SUA EVOLUÇÃO.
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3e6e5] font-semibold text-[#9c7777]">
          S
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-10 md:px-10">
        <section className="mb-9">
          <p className="mb-2 text-sm text-[#9a918b]">
            QUARTA-FEIRA, SEJA BEM-VINDA!
          </p>
          <h2 className="text-3xl font-semibold text-[#56695c]">
            Olá, estudante! 🌷
          </h2>
          <p className="mt-2 text-[#88827c]">
            Um passo de cada vez. Sua evolução começa hoje.
          </p>
        </section>

        <section className="mb-8 rounded-3xl bg-[#e8eee8] p-7 md:p-10">
          <p className="mb-3 text-sm font-medium tracking-wider text-[#718477]">
            SEU ESPAÇO DE ORGANIZAÇÃO
          </p>
          <h3 className="max-w-xl text-2xl font-semibold text-[#526557] md:text-3xl">
            Uma rotina mais leve, estudos mais inteligentes.
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-6 text-[#718477]">
            Organize suas disciplinas, acompanhe suas metas e construa
            sua jornada na Medicina com mais clareza.
          </p>
          <div className="mt-6 inline-block rounded-full bg-[#718477] px-6 py-3 text-sm font-medium text-white">
            Minha jornada começa aqui
          </div>
        </section>

        <section className="mb-8">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-[#56695c]">
              Meu dia
            </h3>
            <span className="text-sm text-[#a18e8c]">Visão geral</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "📚", title: "Estudos", detail: "Organize suas disciplinas" },
              { icon: "🗓️", title: "Agenda", detail: "Seus compromissos" },
              { icon: "🎯", title: "Metas", detail: "Acompanhe seus objetivos" },
              { icon: "📈", title: "Evolução", detail: "Veja seu progresso" }
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#eee9e5] bg-white p-6 shadow-sm"
              >
                <span className="text-2xl">{item.icon}</span>
                <h4 className="mt-4 font-semibold text-[#65796a]">
                  {item.title}
                </h4>
                <p className="mt-1 text-sm text-[#99918b]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[#eee9e5] bg-white p-7">
          <p className="text-sm font-medium text-[#a18e8c]">
            UM LEMBRETE PARA VOCÊ
          </p>
          <p className="mt-3 text-lg italic text-[#718477]">
            "Grandes conquistas são construídas por pequenos passos
            realizados todos os dias."
          </p>
        </section>

        <footer className="py-10 text-center text-xs tracking-wider text-[#aaa19b]">
          MEDVIA · SUA JORNADA NA MEDICINA
        </footer>
      </div>
    </main>
  );
}
