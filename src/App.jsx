import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Home from "./components/Home/Home";
import Login from "./components/Login/Login";
import Cadastro from './components/Cadastro/Cadastro'; 
import Perfil from './components/Perfil/Perfil';
import CadastroPeca from './components/CadastroPeca/CadastroPeca';
import './styles.css'

  function App() {
    return (
      <>
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/desapegar" element={<CadastroPeca />} />
        </Routes>
      </BrowserRouter> </> ); 
  }
    export default App;
