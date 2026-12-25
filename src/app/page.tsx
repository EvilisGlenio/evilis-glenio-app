import { Abertura } from "@/componentes/Abertura";
import { Processo } from "@/componentes/Processo";
import { Rodape } from "@/componentes/Rodape";
import { Sobre } from "@/componentes/Sobre";
import { Tecnologias } from "@/componentes/Tecnologias";
import { Topo } from "@/componentes/Topo";
import { Trabalhos } from "@/componentes/Trabalhos";
import { Trajetoria } from "@/componentes/Trajetoria";
import { site } from "@/conteudo/site";

const pessoa = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.nome,
  url: site.url,
  jobTitle: "Desenvolvedor full stack",
  worksFor: { "@type": "Organization", name: "Montenegro" },
  sameAs: [site.github, site.linkedin],
};

export default function Pagina() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pessoa) }} />
      <span id="cima" />
      <Topo />
      <main>
        <Abertura />
        <Sobre />
        <Trabalhos />
        <Processo />
        <Tecnologias />
        <Trajetoria />
      </main>
      <Rodape />
    </>
  );
}
