import { Link } from "react-router-dom";
import filmes from "../data/filmes";

function HomeFilme() {
  return (
    <div>
      <h1>Lista de Filmes</h1>

      {filmes.map((filme) => (
        <div key={filme.id}>
          <h3>{filme.titulo}</h3>
          <Link to={`/filme/${filme.id}`}>Ver detalhes</Link>
        </div>
      ))}
    </div>
  );
}

export default HomeFilme;