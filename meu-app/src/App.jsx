import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import About from './components/Blog';
import NotFound from './NotFound.jsx';
import Filmes from './Filmes.jsx';
import SobreFilme from './SobreFilme.jsx';
import Detalhes from './Detalhes.jsx';
import HomeFilme from './HomeFilme.jsx';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/blog/:id" element={<Blog />} />
                <Route path="/about" element={<About />} />
                <Route path="/filmes" element={<Filmes />} />
                <Route path="*" element={<NotFound />} />
                <Route path="/sobre" element={<SobreFilme />} />
                <Route path="/filmes/:id" element={<Detalhes />} />
                <Route path="/homefilme" element={<HomeFilme />} />
            </Routes>
        </Router>
    );
}
export default App;