export default function Projects() {
  return (
    <section className="section" id="projetos" aria-labelledby="projects-title">
      <div className="section-heading">
        <div>
          <h2 id="projects-title">
            Ideias que podem
            <br />
            ganhar forma.
          </h2>
        </div>
        <p className="section-description">
          Conheça o Fluxo ERP e o Projeto Rumo, ambos em desenvolvimento, e
          explore ideias de soluções para o seu negócio.
        </p>
      </div>
      <article className="product product-fluxo">
        <div>
          <span className="status">Em desenvolvimento</span>
          <h3>
            Fluxo ERP<span className="accent">.</span>
          </h3>
          <p>
            O Fluxo ERP terá quatro módulos integrados para a gestão
            empresarial: Financeiro, Fiscal, Folha de Pagamento e Contábil.
          </p>
          <p className="muted">
            O módulo financeiro já inclui contas a pagar e a receber,
            movimentações financeiras, controle por centro de custo e
            acompanhamento do fluxo de caixa. Os módulos Fiscal, Folha de
            Pagamento e Contábil estão em desenvolvimento.
          </p>
          <a className="text-link" href="#contato">
            Conversar sobre o Fluxo ERP
          </a>
        </div>
        <div className="product-mark">
          <img
            src="/images/fluxo-logo-texto-descricao.png"
            alt="Fluxo — Mais controle para o que importa"
            width="1550"
            height="510"
            loading="lazy"
          />
        </div>
      </article>
      <article className="product">
        <div>
          <span className="status">Em desenvolvimento</span>
          <h3>
            Projeto Rumo<span className="accent">.</span>
          </h3>
          <p>
            O Rumo será um gerenciador de finanças pessoais para organizar
            contas e carteiras, registrar receitas e despesas por categoria e
            acompanhar saldos e resumos financeiros.
          </p>
        </div>
        <div className="product-mark">
          <img
            src="/images/rumo-app-color-full-new.png"
            alt="Rumo — Finanças Pessoais"
            width="1351"
            height="353"
            loading="lazy"
          />
        </div>
      </article>
      <p className="ideas-label">
        Outras soluções que podemos desenvolver para seu negócio
      </p>
      <div className="ideas-grid">
        <article>
          <h3>Painel de indicadores</h3>
          <p>
            Reunir dados de diferentes fontes para acompanhar metas e entender
            desvios da operação.
          </p>
        </article>
        <article>
          <h3>Integração de dados e resultados</h3>
          <p>
            Conectar sistemas, consolidar resultados e automatizar a troca de
            informações para reduzir tarefas manuais e controles dispersos.
          </p>
        </article>
        <article>
          <h3>Gestão de leads</h3>
          <p>
            Organizar contatos e oportunidades, acompanhar as etapas do funil
            comercial e facilitar o acompanhamento de cada negociação.
          </p>
        </article>
        <article>
          <h3>Sistema para sua operação</h3>
          <p>
            Construir uma aplicação para organizar demandas, acompanhar
            atividades e reduzir controles dispersos.
          </p>
        </article>
      </div>
    </section>
  );
}
