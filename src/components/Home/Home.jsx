import React from "react";
import { Link } from "react-router-dom"; 
import logo from "../../assets/logo.png"; 
import "../../styles.css"; 
import "./home.css";      

export default function Home() {

  return (
    <div>
      
      {/* --- NAVBAR --- */}
      <nav className="navbar">
        <Link to="/" className="logo-container">
           <img src={logo} alt="Logo Lamigas Brechó" className="logo-img" />
        </Link>
        <ul className="nav-links">
          <li><a href="#inicio">Início</a></li>
          <li><a href="#sobre">Sobre</a></li>
          <li><a href="#contato">Contato</a></li>
          <li><Link to="/login" className="btn-login">Login</Link></li>
        </ul>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="inicio" className="hero">
        <div className="hero-content">
          <h1>Moda Circular & Consciente</h1>
          <p>O melhor brechó universitário de João Monlevade.</p>
                    
        </div>
      </section>

      {/* --- SEÇÃO SOBRE & CARDS --- */}
      <section id="sobre" className="section-sobre">
        
        {/* Texto Introdutório */}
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

        {/* --- CARDS DE BENEFÍCIOS --- */}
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

        {/* --- BOTÃO DE AÇÃO (CTA) --- */}
        <div style={{marginTop: '60px'}}>
           <Link to="/login" className="btn-join">
             Junte-se a nós
           </Link>
        </div>

      </section>

      {/* --- FOOTER --- */}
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
          <div className="footer-section">
            <h3>Local</h3>
            <p>ICEA - UFOP</p>
            <p>Sala E204</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Lamigas Brechó. Feito com amor.</p>
        </div>
      </footer>
      
    </div>
  );
}