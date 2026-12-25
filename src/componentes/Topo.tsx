import { site } from "@/conteudo/site";

export function Topo() {
  return (
    <header className="topo">
      <div className="w">
        <a className="serif nome" href="#cima">
          {site.nome}
        </a>
        <nav className="menu" aria-label="Principal">
          <a href="#trabalhos">Trabalhos</a>
          <a href="#processo">Processo</a>
          <a href="#trajetoria">Trajetória</a>
          {site.email ? (
            <a className="mail" href={`mailto:${site.email}`} aria-label={`Mandar e-mail para ${site.email}`}>
              <span className="longo">{site.email}</span>
              <span className="curto">E-mail</span>
            </a>
          ) : (
            <a className="mail" href="#contato">
              Contato
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
