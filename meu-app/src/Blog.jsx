import { Link} from "react-router-dom";

function Blog() {
    return (
        <div>
            <h1>Blog</h1>
            <p>Bem-vindo ao meu blog! Aqui você encontrará artigos sobre diversos assuntos relacionados à tecnologia, programação e desenvolvimento web. Fique à vontade para explorar os conteúdos e compartilhar suas opiniões nos comentários.</p>
            <p>Confira nossos últimos artigos:</p>
            <ul>
                <li><Link to="/blog/1">Como aprender React em 2024</Link></li>
                <li><Link to="/blog/2">Dicas para melhorar suas habilidades de programação</Link></li>
                <li><Link to="/blog/3">As melhores práticas para desenvolvimento web</Link></li>
            </ul>
        </div>
    );
}
export default Blog;