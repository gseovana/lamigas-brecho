import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../services/firebaseConfig'; 
import { signInWithEmailAndPassword } from 'firebase/auth'; 
import logo from "../../assets/logo.png"; 

import './Login.css'; 
import '../Home/home.css'; 

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, senha);
      alert("Login realizado com sucesso! Bem-vinda.");
      navigate('/'); 
    } catch (error) {
      console.error(error);
      alert("Erro ao entrar. Verifique e-mail e senha.");
    }
  };

  return (
    <div className="login-page">
      
      {/* --- NAVBAR --- */}
      <nav className="navbar" style={{zIndex: 9999}}>
        <Link to="/" className="logo-container">
           <img src={logo} alt="Logo Lamigas Brechó" className="logo-img" />
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Início</Link></li>
          <li><Link to="/">Sobre</Link></li>
          <li><Link to="/cadastro" className="btn-login">Criar Conta</Link></li>
        </ul>
      </nav>

      {/* --- CARD DE LOGIN --- */}
      <div className="login-container">
        <div className="login-card">
          <h2>Bem-vindo de volta!</h2>
          
          <form onSubmit={handleLogin}>
            
            <div className="form-group">
              <label>E-mail</label>
              <input 
                type="email" 
                required 
                placeholder="Insira seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label>Senha</label>
              <input 
                type="password" 
                required 
                placeholder="Insira sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)} 
              />
            </div>

            {/* Link "Não tem conta?" */}
            <div className="cadastro-link">
              <span>Não tem conta? <Link to="/cadastro"><strong>Cadastre-se</strong></Link></span>
            </div>

            {/* Botões Lado a Lado (Voltar e Entrar) */}
            <div className="form-actions">
              
              {/* Botão VOLTAR (Esquerda) */}
              <button 
                type="button" 
                className="btn-back" 
                onClick={() => navigate('/')}
              >
                Voltar
              </button>

              {/* Botão ENTRAR (Direita) */}
              <button type="submit" className="btn-submit">
                Entrar
              </button>

            </div>

          </form>
        </div>
      </div>

      {/* --- FOOTER --- */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Lamigas Brechó</h3>
            <p>Ressignificando a moda com<br />preço justo e muito estilo.</p>
          </div>
          <div className="footer-section">
            <h3>Fale Conosco</h3>
            <p>Instagram: @lamigasbrecho</p>
          </div>
          <div className="footer-section">
            <h3>Onde Estamos</h3>
            <p>ICEA - UFOP • Sala E204</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Lamigas Brechó.</p>
        </div>
      </footer>

    </div>
  );
}