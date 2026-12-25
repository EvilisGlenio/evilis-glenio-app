import type { CSSProperties } from "react";
import { livros } from "@/conteudo/tecnologias";
import { Caneca } from "./cenas/Caneca";

export function Tecnologias() {
  return (
    <section id="tecnologias" className="w sec">
      <h2>O que uso, e onde</h2>
      <div className="pilha">
        <Caneca />
        <dl>
          {livros.map((l) => {
            const medidas = { "--w": `${l.largura}%`, "--x": `${l.recuo}%`, "--h": `${l.altura}px` };
            const style = { ...medidas, background: l.cor, color: l.texto } as CSSProperties;
            return (
              <div key={l.nome} className="livro" style={style}>
                <dt>{l.nome}</dt>
                <dd>{l.onde}</dd>
              </div>
            );
          })}
        </dl>
        <div className="mesa" />
      </div>
    </section>
  );
}
