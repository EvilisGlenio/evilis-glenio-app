const fios = [
  { x: 36, atraso: "" },
  { x: 50, atraso: " f2" },
  { x: 64, atraso: " f3" },
];

/** O café em cima da pilha de livros. */
export function Caneca() {
  return (
    <svg className="caneca" viewBox="0 -12 120 122" aria-hidden="true">
      {fios.map(({ x, atraso }) => (
        <path
          key={x}
          className={`vapor${atraso}`}
          d={`M${x} 44C${x - 9} 34 ${x + 9} 25 ${x} 15S${x + 5} 3 ${x} -4`}
          fill="none"
          stroke="#E6E3DD"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      ))}
      <path d="M82 64h8a13 13 0 0 1 0 28h-10" fill="none" stroke="#C4C1BA" strokeWidth="8" />
      <path d="M14 54h72v34a22 22 0 0 1-22 22H36a22 22 0 0 1-22-22z" fill="#E6E3DD" />
      <ellipse cx="50" cy="54" rx="36" ry="7" fill="#F6F3ED" />
      <ellipse cx="50" cy="55" rx="30" ry="4.6" fill="#3A2A24" />
    </svg>
  );
}
