import { site } from "@/conteudo/site";
import { NascerDoSol } from "./cenas/NascerDoSol";

export function Rodape() {
  return (
    <footer id="contato">
      <div className="w fala">
        <h2>Para falar comigo</h2>
        <p>{site.email ? "Me escreva por e-mail ou me chame no LinkedIn." : "Me chame no LinkedIn."}</p>
        <div className="botoes">
          {site.email && (
            <a className="btn principal" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          )}
          <a className={site.email ? "btn" : "btn principal"} href={site.linkedin}>
            LinkedIn
          </a>
          <a className="btn" href={site.github}>
            GitHub
          </a>
        </div>
      </div>
      <NascerDoSol />
      <div className="fim">
        <div className="w">
          <span>{site.nome}, em Natal, Rio Grande do Norte</span>
          <a href="#cima">Voltar ao início</a>
        </div>
      </div>
    </footer>
  );
}
