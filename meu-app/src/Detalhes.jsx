import { useParams } from "react-router-dom";
import filmes from "../data/filmes";

function Detalhes() {
  const { id } = useParams();

  const filme = filmes.find((f) => f.id === Number(id));

  if (!filme) {
    return <h2>Filme não encontrado</h2>;
  }

  return (
    <div>
      <h1>{filme.titulo}</h1>
      <p>{filme.descricao}</p>
    </div>
  );
}

export default Detalhes;