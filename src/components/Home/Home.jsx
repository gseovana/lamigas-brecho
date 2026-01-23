import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import "../../styles.css";
import "./home.css";

// Imports do Firebase
import { auth, db } from '../../services/firebaseConfig';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, getDocs } from 'firebase/firestore';

// --- ÍCONES SVG (Para não precisar de bibliotecas externas) ---
const IconCarrinho = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1"></circle>
    <circle cx="20" cy="21" r="1"></circle>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
  </svg>
);

const IconUsuario = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const IconPlus = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

export default function Home() {
  const [user, setUser] = useState(null);
  const [produtos, setProdutos] = useState([]);
  const [menuAberto, setMenuAberto] = useState(false);

  // 1. Monitorar se o usuário está logado
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        fetchProdutos(); // Se logou, busca as roupas
      }
    });
    return () => unsubscribe();
  }, []);

  // 2. Função para buscar produtos no Firestore
  const fetchProdutos = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "produtos"));
      const listaProdutos = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProdutos(listaProdutos);
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
    }
  };

  // 3. Função de Sair (Logout)
  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    setProdutos([]);
    setMenuAberto(false);
  };

  // Função auxiliar para pegar o nome do usuário
  const getNomeUsuario = () => {
    if (user.displayName) return user.displayName;
    if (user.email) return user.email.split('@')[0];
    return "Amiga";
  };

  return (
    <div onClick={() => setMenuAberto(false)}>
      
      {/* --- NAVBAR --- */}
      {/* O CSS 'justify-content: flex-start' vai alinhar tudo à esquerda */}
      <nav className="navbar" onClick={(e) => e.stopPropagation()}>
        <Link to="/" className="logo-container">
           <img src={logo} alt="Logo Lamigas" className="logo-img" />
        </Link>
        
        <div className="nav-actions">
          {user ? (
            // === VERSÃO LOGADO (Ordem: Perfil -> Desapegar -> Carrinho) ===
            <>
              {/* 1. MENU PERFIL (Com dropdown) */}
              <div className="user-menu-container">
                <button className="user-btn" onClick={() => setMenuAberto(!menuAberto)}>
                  <div className="user-avatar">
                    <IconUsuario />
                  </div>
                  <span className="user-name">Olá, {getNomeUsuario()}</span>
                </button>

                {menuAberto && (
                  <div className="dropdown-menu">
                    <div className="dropdown-header">Minha Conta</div>
                    <Link to="/perfil" className="dropdown-item">Meu Perfil</Link>
                    <Link to="/compras" className="dropdown-item">Minhas Compras</Link>
                    <Link to="/vendas" className="dropdown-item">Meus Itens à Venda</Link>
                    <div className="dropdown-divider"></div>
                    <button onClick={handleLogout} className="dropdown-item btn-logout">
                      Sair
                    </button>
                  </div>
                )}
              </div>

              {/* 2. BOTÃO DESAPEGAR */}
              <Link to="/desapegar" className="link-desapegar">
                <IconPlus /> Desapegar
              </Link>

              {/* 3. BOTÃO CARRINHO */}
              <Link to="/carrinho" className="link-carrinho" title="Carrinho">
                <IconCarrinho />
                <span>Carrinho</span>
              </Link>
            </>
          ) : (
            // === VERSÃO VISITANTE ===
            /* 'marginLeft: auto' empurra esses links para a direita, mantendo o padrão */
            <ul className="nav-links" style={{marginLeft: 'auto'}}>
              <li><a href="#inicio">Início</a></li>
              <li><a href="#sobre">Sobre</a></li>
              <li><Link to="/login" className="btn-login">Entrar</Link></li>
            </ul>
          )}
        </div>
      </nav>

      {/* --- CONTEÚDO PRINCIPAL --- */}
      
      {user ? (
        // ======================================================
        // SE TIVER LOGADO: MOSTRA O FEED DE ROUPAS
        // ======================================================
        <div className="feed-container">
          <div className="feed-header">
            <h1>Novidades para você</h1>
            <p>Confira as últimas peças adicionadas.</p>
          </div>

          <div className="produtos-grid">
            {produtos.length === 0 ? (
              <p className="loading-text">Nenhuma peça encontrada ainda. Que tal ser a primeira a desapegar?</p>
            ) : (
              produtos.map((peca) => (
                <div key={peca.id} className="produto-card">
                  <div className="produto-img-placeholder">
                     <span>📷</span>
                  </div>
                  
                  <div className="produto-info">
                    <h3>{peca.nome}</h3>
                    <p className="tamanho">Tam: {peca.tamanho}</p>
                    <p className="preco">R$ {parseFloat(peca.preco).toFixed(2)}</p>
                    <button className="btn-comprar">Ver Detalhes</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      ) : (
        
        // ======================================================
        // SE NÃO TIVER LOGADO: MOSTRA A APRESENTAÇÃO ORIGINAL
        // ======================================================
        <>
          {/* HERO SECTION */}
          <section id="inicio" className="hero">
            <div className="hero-content">
              <h1>Moda Circular & Consciente</h1>
              <p>O melhor brechó universitário de João Monlevade.</p>
            </div>
          </section>

          {/* SEÇÃO SOBRE & CARDS */}
          <section id="sobre" className="section-sobre">
            <div className="about-content">
              <h2>Por que um Brechó no ICEA?</h2>
              <p>
                O <strong>Lamigas Brechó</strong> é um projeto acadêmico da disciplina de IHC, 
                mas com um propósito muito real: transformar a forma como consumimos moda dentro da universidade.
              </p>
              <p>
                Acreditamos que roupa parada é dinheiro perdido e história esquecida. 
                Aqui, conectamos quem quer desapegar com quem quer renovar o estilo.
              </p>
            </div>

            <div className="benefits-grid">
              <div className="benefit-card">
                <span className="icon">💰</span>
                <h3>Economia Real</h3>
                <p>Vista-se bem sem estourar o orçamento. Peças de qualidade com preços que cabem no bolso do estudante.</p>
              </div>

              <div className="benefit-card">
                <span className="icon">🌿</span>
                <h3>Sustentabilidade</h3>
                <p>A indústria da moda é uma das mais poluentes. Comprando aqui, você aumenta a vida útil das roupas e reduz o desperdício.</p>
              </div>

              <div className="benefit-card">
                <span className="icon">🤝</span>
                <h3>Comunidade</h3>
                <p>De alunos para alunos. Fortaleça a rede do ICEA, faça trocas e conheça gente nova com o mesmo estilo que você.</p>
              </div>
            </div>

            <div style={{marginTop: '60px'}}>
               <Link to="/login" className="btn-join">
                 Junte-se a nós
               </Link>
            </div>
          </section>
        </>
      )}

      {/* FOOTER (Fica sempre visível) */}
      <footer id="contato" className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Lamigas Brechó</h3>
            <p>Projeto acadêmico de IHC.<br />UFOP - João Monlevade.</p>
          </div>
          <div className="footer-section">
            <h3>Contato</h3>
            <p>Instagram: @lamigasbrecho</p>
            <p>Email: contato@lamigas.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Lamigas Brechó. Feito com amor.</p>
        </div>
      </footer>
      
    </div>
  );
}