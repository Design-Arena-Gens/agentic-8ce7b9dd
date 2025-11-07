import Image from "next/image";

const steps = [
  {
    title: "Reset diário da postura",
    description:
      "Sequências curtas, guiadas em vídeo, para soltar a tensão acumulada em ombros, lombar e quadris em menos de 10 minutos."
  },
  {
    title: "Fortalecimento inteligente",
    description:
      "Exercícios progressivos que trabalham o centro do corpo e a musculatura estabilizadora profunda, deixando sua coluna firme e protegida."
  },
  {
    title: "Rotina antirrecidiva",
    description:
      "Checklist semanal, lembretes e ajustes ergonômicos para manter os resultados e impedir que a dor volte."
  }
] as const;

const benefits = [
  "Recupere liberdade de movimento em 21 dias",
  "Diminua drasticamente a rigidez matinal",
  "Ganhe energia para treinar e trabalhar focada",
  "Durma melhor com a coluna relaxada",
  "Sinta-se confiante para realizar tarefas do dia a dia"
] as const;

const bonuses = [
  {
    title: "Mapa de alongamentos de bolso",
    details:
      "Sequências rápidas para aliviar tensão em diferentes momentos do dia, com PDFs e vídeos acessíveis no celular."
  },
  {
    title: "Guia de ergonomia sem exageros",
    details:
      "Pequenas mudanças no home office e nas tarefas domésticas que previnem picos de dor sem precisar comprar equipamentos caros."
  },
  {
    title: "Aula extra de respiração analgésica",
    details:
      "Técnicas de respiração consciente para modular a dor e acalmar o sistema nervoso em minutos."
  }
] as const;

const faqs = [
  {
    question: "Preciso ter experiência com yoga ou pilates?",
    answer:
      "Não. As aulas foram desenhadas para iniciantes, com variações para diferentes níveis. Você só precisa de um colchonete ou superfície confortável."
  },
  {
    question: "Quanto tempo preciso por dia?",
    answer:
      "As práticas principais duram de 8 a 18 minutos. Você pode escolher entre as versões express e completa conforme o tempo disponível."
  },
  {
    question: "E se eu já tenho hérnia de disco ou dor crônica?",
    answer:
      "O método reforça a musculatura estabilizadora sem movimentos de impacto. Sempre recomendamos liberação médica, mas a maioria dos alunos crônicos relatou alívio significativo."
  },
  {
    question: "Por quanto tempo terei acesso?",
    answer:
      "Você mantém acesso por 12 meses para repetir as aulas, rever o conteúdo e usar as rotinas de manutenção sempre que precisar."
  }
] as const;

export default function Page() {
  return (
    <main>
      <header className="section" style={{ paddingBottom: "3rem" }}>
        <div className="container" style={{ display: "grid", gap: "2.5rem" }}>
          <div className="badge">Nova edição 2024</div>
          <div
            style={{
              display: "grid",
              gap: "1.5rem",
              maxWidth: "780px"
            }}
          >
            <h1
              style={{
                fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
                lineHeight: 1.1
              }}
            >
              Desafio Costas Sem Dor: recupere leveza e mobilidade em 21 dias de
              treinos guiados
            </h1>
            <p
              style={{
                fontSize: "1.15rem",
                lineHeight: 1.6,
                color: "#475569"
              }}
            >
              Elimine a rigidez, fortaleça a sua coluna e conquiste dias mais
              produtivos com aulas curtas, suporte diário e metodologia testada
              em mais de 12 mil alunas.
            </p>
            <div className="pill-group">
              <span className="pill">Vagas limitadas</span>
              <span className="pill">Aulas 100% online</span>
              <span className="pill">Suporte da professora Júlia Samor</span>
            </div>
          </div>
          <a className="cta-button" href="#inscricao">
            Quero entrar no desafio agora
          </a>
          <div
            style={{
              display: "grid",
              gap: "1.25rem",
              background: "white",
              borderRadius: "1.5rem",
              padding: "1.5rem",
              boxShadow: "0 12px 25px rgba(15, 23, 42, 0.08)"
            }}
          >
            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <Image
                src="https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=800&auto=format&fit=crop"
                alt="Mulher praticando alongamento para coluna"
                width={110}
                height={110}
                style={{
                  objectFit: "cover",
                  borderRadius: "1rem"
                }}
                priority
              />
              <p style={{ color: "#475569", lineHeight: 1.5 }}>
                “Voltei a carregar meu filho no colo sem medo de travar a
                lombar. A sensação de acordar sem dor não tem preço.” —{" "}
                <strong>Aline F., aluna desde 2023</strong>
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container grid grid-3">
          {benefits.map((benefit) => (
            <div key={benefit} className="card" style={{ gap: "0.75rem" }}>
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "rgba(255, 138, 61, 0.16)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem"
                }}
              >
                ✨
              </div>
              <p style={{ fontWeight: 600, color: "#0f172a" }}>{benefit}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="section"
        style={{
          background: "white"
        }}
      >
        <div className="container grid" style={{ gap: "3rem" }}>
          <div className="grid grid-2" style={{ alignItems: "center" }}>
            <div className="card">
              <h2 style={{ fontSize: "2rem", lineHeight: 1.2 }}>
                Um método pensado para mulheres reais, com agenda cheia e dor
                que insiste em voltar
              </h2>
              <p style={{ color: "#475569", lineHeight: 1.6 }}>
                Você não precisa viver à base de anti-inflamatórios ou conviver
                com a trava na lombar. O Desafio Costas Sem Dor combina yoga
                terapêutica, pilates clínico e fortalecimento funcional em aulas
                progressivas que cabem na sua rotina.
              </p>
              <p style={{ color: "#475569", lineHeight: 1.6 }}>
                A cada semana você desbloqueia uma nova fase, aumenta a
                consciência corporal e aprende exatamente o que fazer quando a
                dor aparece. Tudo com acompanhamento da equipe e espaço para
                tirar dúvidas diariamente.
              </p>
            </div>
            <div
              style={{
                position: "relative",
                width: "100%",
                borderRadius: "1.75rem",
                overflow: "hidden",
                boxShadow: "0 25px 40px rgba(15, 23, 42, 0.12)",
                minHeight: "320px",
                maxHeight: "460px"
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1629380109608-59e57a8355ab?q=80&w=1200&auto=format&fit=crop"
                alt="Professora conduzindo aula online de fortalecimento da coluna"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
          <div>
            <h3
              style={{
                fontSize: "1.4rem",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#be6b00",
                marginBottom: "1.5rem"
              }}
            >
              Como o desafio acontece
            </h3>
            <div className="grid grid-3">
              {steps.map((step, index) => (
                <div key={step.title} className="card">
                  <span
                    style={{
                      fontSize: "1.2rem",
                      fontWeight: 700,
                      color: "#ff8a3d"
                    }}
                  >
                    Dia {index * 7 + 1} - {index * 7 + 7}
                  </span>
                  <h3>{step.title}</h3>
                  <p style={{ color: "#475569", lineHeight: 1.55 }}>
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{
          paddingTop: "3.5rem"
        }}
      >
        <div className="container grid grid-2" style={{ gap: "3rem" }}>
          <div className="card" style={{ gap: "1.25rem" }}>
            <h2 style={{ fontSize: "2rem", lineHeight: 1.2 }}>
              Resultados comprovados por quem já passou pela jornada
            </h2>
            <p style={{ color: "#475569", lineHeight: 1.6 }}>
              Mais de 87% das alunas relatam redução significativa da dor na
              coluna em menos de 4 semanas, mesmo após anos convivendo com
              desconforto.
            </p>
            <div className="grid" style={{ gap: "1.5rem" }}>
              <blockquote className="testimonial">
                <p style={{ color: "#1e293b", lineHeight: 1.55 }}>
                  “Eu terminava o dia exausta e inchada de dor. Hoje tenho
                  disposição para caminhar, pedalar e até voltar a dançar.”
                </p>
                <strong style={{ color: "#334155" }}>
                  Patrícia R. — Analista de sistemas
                </strong>
              </blockquote>
              <blockquote className="testimonial">
                <p style={{ color: "#1e293b", lineHeight: 1.55 }}>
                  “Travei a lombar três vezes em 2022. Depois do desafio, não
                  precisei mais correr para a fisioterapia. Aprendi a cuidar de
                  mim todo dia.”
                </p>
                <strong style={{ color: "#334155" }}>
                  Mônica S. — Empreendedora
                </strong>
              </blockquote>
            </div>
          </div>
          <div
            className="card"
            style={{
              background:
                "radial-gradient(circle at top, rgba(255,138,61,0.15), transparent 70%)",
              gap: "1.2rem"
            }}
          >
            <h3 style={{ fontSize: "1.25rem", color: "#be6b00" }}>
              Suporte que te mantém consistente:
            </h3>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "grid",
                gap: "0.9rem",
                color: "#475569",
                lineHeight: 1.6
              }}
            >
              <li>• Aplicativo com notificações e calendário das aulas</li>
              <li>• Lives semanais com tira-dúvidas e ajustes posturais</li>
              <li>• Canal exclusivo no Telegram para motivação diária</li>
              <li>• Equipe disponível para adaptar exercícios em casos específicos</li>
            </ul>
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{
          background: "#0f172a",
          color: "white"
        }}
      >
        <div className="container grid grid-2" style={{ gap: "3rem" }}>
          <div style={{ display: "grid", gap: "1.25rem" }}>
            <h2 style={{ fontSize: "2rem", lineHeight: 1.2 }}>
              Garanta sua vaga e receba todos os bônus de lançamento
            </h2>
            <p style={{ color: "rgba(241,245,249,0.85)", lineHeight: 1.6 }}>
              Inscreva-se hoje e leve um pacote completo de suporte para manter
              suas costas saudáveis o ano inteiro.
            </p>
            <div className="grid" style={{ gap: "1rem" }}>
              {bonuses.map((bonus) => (
                <div
                  key={bonus.title}
                  style={{
                    padding: "1.25rem",
                    borderRadius: "1rem",
                    background: "rgba(15, 23, 42, 0.55)",
                    border: "1px solid rgba(148, 163, 184, 0.25)",
                    display: "grid",
                    gap: "0.5rem"
                  }}
                >
                  <strong style={{ color: "#fbbf24" }}>{bonus.title}</strong>
                  <span style={{ color: "rgba(241,245,249,0.85)", lineHeight: 1.6 }}>
                    {bonus.details}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div
            className="card"
            id="inscricao"
            style={{
              background: "white",
              color: "#0f172a",
              gap: "1.25rem"
            }}
          >
            <span
              style={{
                fontWeight: 600,
                color: "#be6b00"
              }}
            >
              Apenas 200 vagas nesta turma
            </span>
            <h3 style={{ fontSize: "1.8rem", lineHeight: 1.2 }}>
              Inscrição Desafio Costas Sem Dor
            </h3>
            <div>
              <span
                style={{
                  fontSize: "1rem",
                  textDecoration: "line-through",
                  color: "rgba(148,163,184,0.9)"
                }}
              >
                R$ 497
              </span>
              <p
                style={{
                  fontSize: "2.5rem",
                  fontWeight: 700,
                  margin: 0
                }}
              >
                R$ 297
              </p>
              <span style={{ color: "#475569" }}>
                ou 12x de R$ 29,69 no cartão
              </span>
            </div>
            <a className="cta-button" href="https://pay.hotmart.com">
              Quero garantir minha vaga
            </a>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "grid",
                gap: "0.75rem",
                color: "#475569"
              }}
            >
              <li>✓ 21 aulas em vídeo com progressão planejada</li>
              <li>✓ Plano emergencial para crises de dor</li>
              <li>✓ Suporte pelo Telegram por 30 dias</li>
              <li>✓ Acesso aos bônus exclusivos do lançamento</li>
              <li>✓ Garantia incondicional de 7 dias</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ gap: "3rem" }}>
          <div className="card" style={{ gap: "1.25rem" }}>
            <span className="badge" style={{ alignSelf: "flex-start" }}>
              Quem conduz o desafio
            </span>
            <h2 style={{ fontSize: "2rem", lineHeight: 1.2 }}>
              Júlia Samor — educadora física, especialista em coluna saudável
            </h2>
            <p style={{ color: "#475569", lineHeight: 1.6 }}>
              Mais de 12 anos transformando a relação de mulheres com o próprio
              corpo através do movimento consciente. Júlia reúne formação em
              yoga terapêutico, pilates clínico e biomecânica aplicada para
              entregar aulas objetivas, acolhedoras e com resultados reais.
            </p>
            <p style={{ color: "#475569", lineHeight: 1.6 }}>
              Nos últimos dois anos, sua metodologia ajudou mais de 12 mil
              alunas a abandonar o ciclo de dor, inatividade e recaída, sem
              depender de remédios ou procedimentos invasivos.
            </p>
            <div className="pill-group">
              <span className="pill">+1500 avaliações 5 estrelas</span>
              <span className="pill">Presente em 14 países</span>
              <span className="pill">Programas feitos para mulheres reais</span>
            </div>
          </div>
          <div
            style={{
              position: "relative",
              width: "100%",
              borderRadius: "1.75rem",
              overflow: "hidden",
              boxShadow: "0 25px 40px rgba(15, 23, 42, 0.12)",
              minHeight: "340px",
              maxHeight: "520px"
            }}
          >
            <Image
              src="https://images.unsplash.com/photo-1540420828642-fca2c5c18d03?q=80&w=1200&auto=format&fit=crop"
              alt="Júlia Samor sorrindo durante uma aula"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "white" }}>
        <div className="container grid" style={{ gap: "2.5rem" }}>
          <div style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "2.2rem", lineHeight: 1.2 }}>
              Perguntas frequentes
            </h2>
            <p style={{ color: "#475569", lineHeight: 1.6 }}>
              Todas as respostas para você entrar no Desafio Costas Sem Dor com
              segurança e clareza.
            </p>
          </div>
          <div className="grid" style={{ gap: "1.5rem" }}>
            {faqs.map((faq) => (
              <details
                key={faq.question}
                style={{
                  background: "#f8fafc",
                  borderRadius: "1rem",
                  padding: "1.5rem",
                  border: "1px solid rgba(148, 163, 184, 0.35)"
                }}
              >
                <summary
                  style={{
                    fontWeight: 600,
                    fontSize: "1.05rem",
                    cursor: "pointer"
                  }}
                >
                  {faq.question}
                </summary>
                <p style={{ color: "#475569", lineHeight: 1.6, marginTop: "1rem" }}>
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container" style={{ display: "grid", gap: "1rem" }}>
          <strong>Desafio Costas Sem Dor</strong>
          <span>
            Programa online desenvolvido por Yoga Fitness • Todos os direitos
            reservados
          </span>
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            <a href="https://yogafitness.com.br/politica-de-privacidade">
              Política de privacidade
            </a>
            <a href="https://yogafitness.com.br/termos-de-uso">Termos de uso</a>
            <a href="mailto:contato@yogafitness.com.br">Contato</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
