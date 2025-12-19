import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db } from '../../services/firebaseConfig'; // Importamos o DB também
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore'; // Funções para salvar no banco
import logo from "../../assets/logo.png"; 

import '../Login/Login.css'; 
import '../Home/home.css'; 

export default function Cadastro() {
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState(''); // Novo estado
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const navigate = useNavigate();

  // Função para formatar o telefone (XX) XXXXX-XXXX
  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, ""); // Remove tudo que não é número
    if (value.length > 11) value = value.slice(0, 11); // Limita tamanho

    // Máscara visual
    if (value.length > 2) value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    if (value.length > 7) value = `${value.slice(0, 9)}-${value.slice(9)}`;
    
    setTelefone(value);
  };

  const handleCadastro = async (e) => {
    e.preventDefault();

    if (senha !== confirmarSenha) {
      alert("As senhas não coincidem!");
      return;
    }

    if (senha.length < 6) {
      alert("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }

    try {
      // 1. Cria a conta de Autenticação (Email/Senha)
      const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
      const user = userCredential.user;

      // 2. Salva os dados extras (Telefone) no Firestore
      // Criamos um documento na coleção "usuarios" com o mesmo ID da autenticação
      await setDoc(doc(db, "usuarios", user.uid), {
        email: email,
        telefone: telefone,
        uid: user.uid
      });
      
      alert("Conta criada com sucesso! Bem-vinda ao Lamigas.");
      navigate('/'); 

    } catch (error) {
      console.error(error);
      if (error.code === 'auth/email-already-in-use') {
        alert("Este e-mail já está cadastrado.");
      } else {
        alert("Erro ao cadastrar: " + error.message);
      }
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
          <li><Link to="/login" className="btn-login">Entrar</Link></li>
        </ul>
      </nav>

      {/* --- FORMULÁRIO --- */}
      <div className="login-container">
        <div className="login-card">
          <h2>Crie sua conta</h2>
          
          <form onSubmit={handleCadastro}>
            
            {/* Campo E-mail */}
            <div className="form-group">
              <label>E-mail</label>
              <input 
                type="email" 
                required 
                placeholder="ex: seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)} 
              />
            </div>

            {/*Campo Telefone */}
            <div className="form-group">
              <label>WhatsApp / Telefone</label>
              <input 
                type="text" 
                required 
                placeholder="(00) 00000-0000"
                value={telefone}
                onChange={handlePhoneChange} 
              />
            </div>

            {/* Campo Senha */}
            <div className="form-group">
              <label>Senha</label>
              <input 
                type="password" 
                required 
                placeholder="Mínimo 6 caracteres"
                value={senha}
                onChange={(e) => setSenha(e.target.value)} 
              />
            </div>

            {/* Campo Confirmar Senha */}
            <div className="form-group">
              <label>Confirmar Senha</label>
              <input 
                type="password" 
                required 
                placeholder="Digite a senha novamente"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)} 
              />
            </div>

            <div className="cadastro-link">
              <span>Já tem uma conta? <Link to="/login"><strong>Faça Login</strong></Link></span>
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="btn-back" 
                onClick={() => navigate('/')}
              >
                Voltar
              </button>

              <button type="submit" className="btn-submit">
                Cadastrar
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