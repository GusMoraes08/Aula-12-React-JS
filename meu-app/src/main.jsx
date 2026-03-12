import { BrowserRouter, Routes, } from 'react-router-dom';
import Home from './Home.jsx';
import Sobre from './Sobre.jsx';
import Usuario from './Usuario.jsx';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Filmes from './Filmes.jsx';
import NotFound from './NotFound.jsx';
import SobreFilme from './SobreFilme.jsx';
import Detalhes from './Detalhes.jsx';
import HomeFilme from './HomeFilme.jsx';

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    <App />
    <Filmes />
    <NotFound />
    <Detalhes />
    <SobreFilme />
    <HomeFilme />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/sobre' element={<Sobre />} />
        <Route path='/usuario' element={<Usuario />} />
      </Routes>
    </BrowserRouter>
)