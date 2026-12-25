import { formacao, trabalho, type Passo } from "@/conteudo/trajetoria";

function Lista({ titulo, passos }: { titulo: string; passos: Passo[] }) {
  return (
    <div>
      <h3>{titulo}</h3>
      {passos.map((p) => (
        <div key={p.nome} className="passo">
          <p className="mono">{p.periodo}</p>
          <div>
            <p className="onde">{p.nome}</p>
            <p>{p.texto}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Trajetoria() {
  return (
    <section id="trajetoria" className="w sec">
      <h2>Trajetória</h2>
      <div className="dois">
        <Lista titulo="Trabalho" passos={trabalho} />
        <Lista titulo="Formação" passos={formacao} />
      </div>
    </section>
  );
}
