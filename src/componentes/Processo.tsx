import { etapas, regrasDoRepositorio } from "@/conteudo/processo";
import { Caminho } from "./cenas/Caminho";

export function Processo() {
  return (
    <section id="processo">
      <div className="w">
        <div className="dois">
          <h2>Como uma mudança entra no código</h2>
          <p>
            Trabalho com agentes de IA, mas com regra. Este é o caminho de cada mudança no Apollo, e ele está escrito no
            próprio repositório.
          </p>
        </div>
        <Caminho />
        <ol className="etapas">
          {etapas.map((e) => (
            <li key={e.nome}>
              <h3>{e.nome}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ol>
        <a className="btn" href={regrasDoRepositorio}>
          Ver as regras no repositório
        </a>
      </div>
    </section>
  );
}
