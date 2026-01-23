import React from 'react';
import './Footer.css'; // Importa o estilo isolado

export default function Footer() {
  return (
    <footer id="contato" className="footer">
      <div className="footer-content">
        
        {/* Seção 1 */}
        <div className="footer-section">
          <h3>Lamigas Brechó</h3>
          <p>
            Projeto acadêmico de IHC.<br />
            UFOP - João Monlevade.
          </p>
        </div>

        {/* Seção 2 */}
        <div className="footer-section">
          <h3>Contato</h3>
          <p>Instagram: @lamigasbrecho</p>
          <p>Email: contato@lamigas.com</p>
        </div>

        {/* Seção 3 (Adicionei o Local de volta para ficar completo, opcional) */}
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
  );
}