import { site } from "@/conteudo/site";
import { MesaNoite } from "./cenas/MesaNoite";

export function Abertura() {
  return (
    <section id="inicio" className="heroi">
      <div className="w">
        <h1>{site.nome}</h1>
        <p>
          Desenvolvedor full stack com foco em backend, em Natal. Trabalho na Montenegro, na plataforma que o grupo está
          criando para escritórios de contabilidade.
        </p>
        <div className="botoes">
          <a className="btn principal" href={site.github}>
            GitHub
          </a>
          <a className="btn" href={site.linkedin}>
            LinkedIn
          </a>
        </div>
      </div>
      <MesaNoite />
    </section>
  );
}
