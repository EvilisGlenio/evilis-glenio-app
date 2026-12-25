import Image from "next/image";
import { codigoAberto, emDestaque, outros, type Trabalho } from "@/conteudo/trabalhos";
import { VerMais } from "./VerMais";

function Cartao({ nome, Cena, sistema, minhaParte, tecnologias }: Trabalho) {
  return (
    <article className="obra">
      <Cena />
      <div className="txt">
        <h3>{nome}</h3>
        <p className="faz">{sistema}</p>
        <p>{minhaParte}</p>
        <p className="mono">{tecnologias}</p>
      </div>
    </article>
  );
}

function ProjetoAberto({ projeto }: { projeto: (typeof codigoAberto)[number] }) {
  return (
    <article className="obra aberta">
      <div className="txt">
        <h3>{projeto.nome}</h3>
        <p className="faz">{projeto.sistema}</p>
        <p>{projeto.minhaParte}</p>
        <p className="mono">{projeto.tecnologias}</p>
        <div className="botoes">
          {projeto.links.map((link, i) => (
            <a key={link.href} className={i === 0 ? "btn principal" : "btn"} href={link.href}>
              {link.texto}
            </a>
          ))}
        </div>
      </div>
      <figure>
        <Image
          src={projeto.capa}
          width={1600}
          height={800}
          sizes="(max-width: 960px) 92vw, 580px"
          alt={projeto.descricaoDaCapa}
        />
        <figcaption>{projeto.legenda}</figcaption>
      </figure>
    </article>
  );
}

export function Trabalhos() {
  return (
    <section id="trabalhos" className="w sec">
      <h2>Trabalhos</h2>
      <p className="intro">
        O código destes trabalhos é privado. Conto o que cada sistema faz e qual foi a minha parte.
      </p>
      <div className="obras">
        {emDestaque.map((t) => (
          <Cartao key={t.nome} {...t} />
        ))}
      </div>
      <VerMais>
        {outros.map((t) => (
          <Cartao key={t.nome} {...t} />
        ))}
      </VerMais>

      <h3 className="subtitulo">E estes dois têm código aberto</h3>
      {codigoAberto.map((p) => (
        <ProjetoAberto key={p.nome} projeto={p} />
      ))}
    </section>
  );
}
