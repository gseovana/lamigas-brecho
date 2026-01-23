import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from '../../services/firebaseConfig';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import logo from "../../assets/logo.png";
import "../../styles.css";
import "../Home/home.css"; // Usa o mesmo CSS da Home

// --- ÍCONES SVG ---
const IconCarrinho = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
);
const IconUsuario = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
);
const IconPlus = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [menuAberto, setMenuAberto] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    setMenuAberto(false);
    navigate('/'); // Manda pra home se sair
  };

  const getNomeUsuario = () => {
    if (user.displayName) return user.displayName;
    if (user.email) return user.email.split('@')[0];
    return "Amiga";
  };

  return (
    // Mantendo o clique fora para fechar o menu
    <div onClick={() => setMenuAberto(false)}>
      <nav className="navbar" onClick={(e) => e.stopPropagation()}>
        <Link to="/" className="logo-container">
           <img src={logo} alt="Logo Lamigas" className="logo-img" />
        </Link>
        
        <div className="nav-actions">
          {user ? (
            // === LOGADO ===
            <>
              {/* PERFIL */}
              <div className="user-menu-container">
                <button className="user-btn" onClick={() => setMenuAberto(!menuAberto)}>
                  <div className="user-avatar"><IconUsuario /></div>
                  <span className="user-name">Olá, {getNomeUsuario()}</span>
                </button>

                {menuAberto && (
                  <div className="dropdown-menu">
                    <div className="dropdown-header">Minha Conta</div>
                    <Link to="/perfil" className="dropdown-item">Meu Perfil</Link>
                    <Link to="/compras" className="dropdown-item">Minhas Compras</Link>
                    <Link to="/vendas" className="dropdown-item">Meus Itens à Venda</Link>
                    <div className="dropdown-divider"></div>
                    <button onClick={handleLogout} className="dropdown-item btn-logout">Sair</button>
                  </div>
                )}
              </div>

              {/* DESAPEGAR */}
              <Link to="/desapegar" className="link-desapegar">
                <IconPlus /> Desapegar
              </Link>

              {/* CARRINHO */}
              <Link to="/carrinho" className="link-carrinho" title="Carrinho">
                <IconCarrinho /> 
                <span>Carrinho</span>
              </Link>
            </>
          ) : (
            // === VISITANTE ===
            <ul className="nav-links">
              <li><Link to="/">Início</Link></li>
              <li><Link to="/">Sobre</Link></li>
              <li><Link to="/login" className="btn-login">Entrar</Link></li>
            </ul>
          )}
        </div>
      </nav>
      
      {/* Espaço para compensar a navbar fixa */}
      <div style={{height: '80px'}}></div>
    </div>
  );
}