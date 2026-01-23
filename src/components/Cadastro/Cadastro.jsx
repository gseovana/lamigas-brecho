// Geovana Silva de Oliveira - 2022.2.8019
// Laura Andrade Pires - 2022.2.8116

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db } from '../../services/firebaseConfig';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import logo from "../../assets/logo.png"; 

import '../Login/Login.css'; 
import '../Home/home.css'; 

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const navigate = useNavigate();

  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);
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
      const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
      const user = userCredential.user;

      await updateProfile(user, {
        displayName: nome
      });

      await setDoc(doc(db, "usuarios", user.uid), {
        nome: nome,
        email: email,
        telefone: telefone,
        uid: user.uid
      });
      
      alert(`Conta criada com sucesso! Bem-vinda, ${nome}.`);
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

      <div className="login-container">
        <div className="login-card" style={{maxWidth: '500px'}}> 
          <h2>Crie sua conta</h2>
          
          <form onSubmit={handleCadastro}>
            
            {/* 1. NOME */}
            <div className="form-group">
              <label>Nome Completo</label>
              <input 
                type="text" 
                required 
                placeholder="Como você quer ser chamado(a)?"
                value={nome}
                onChange={(e) => setNome(e.target.value)} 
              />
            </div>

            {/* 2. EMAIL + TELEFONE */}
            <div className="form-row">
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

              <div className="form-group">
                <label>WhatsApp</label>
                <input 
                  type="text" 
                  required 
                  placeholder="(00) 00000-0000"
                  value={telefone}
                  onChange={handlePhoneChange} 
                />
              </div>
            </div>

            {/* 3. SENHAS */}
            <div className="form-row">
              <div className="form-group">
                <label>Senha</label>
                <input 
                  type="password" 
                  required 
                  placeholder="Mínimo 6 dígitos"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label>Confirmar Senha</label>
                <input 
                  type="password" 
                  required 
                  placeholder="Repita a senha"
                  value={confirmarSenha}
                  onChange={(e) => setConfirmarSenha(e.target.value)} 
                />
              </div>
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