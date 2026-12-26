"use client";

import { useState } from "react";

/** Os trabalhos escondidos já vêm no HTML; o botão só mostra e esconde. */
export function VerMais({ children }: { children: React.ReactNode }) {
  const [aberto, setAberto] = useState(false);

  return (
    <>
      <div className="obras" id="mais" hidden={!aberto}>
        {children}
      </div>
      <button
        type="button"
        className="btn ver"
        aria-expanded={aberto}
        aria-controls="mais"
        onClick={() => setAberto(!aberto)}
      >
        {aberto ? "Mostrar menos" : "Ver mais quatro trabalhos"}
      </button>
    </>
  );
}
