import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Home from "./components/Home/Home";
import Login from "./components/Login/Login";
import Cadastro from './components/Cadastro/Cadastro'; 
import './styles.css'

  function App() {
    return (
      <>
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        </Routes>
      </BrowserRouter> </> ); 
  }
    export default App;
