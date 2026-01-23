import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { db, auth } from '../../services/firebaseConfig'; 
import { collection, addDoc } from 'firebase/firestore'; 
import { onAuthStateChanged } from 'firebase/auth';
import logo from "../../assets/logo.png";
import '../Login/Login.css'; // Reaproveitando o CSS bonito do Login
import '../Home/home.css';

export default function CadastroPeca() {
  const [nomePeca, setNomePeca] = useState('');
  const [tamanho, setTamanho] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  // Verificar se usuário está logado ao entrar na tela
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        alert("Você precisa estar logada para desapegar!");
        navigate('/login');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleCadastrar = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // --- O CÓDIGO QUE A PROFESSORA QUER (addDoc) ---
      // Cria um documento novo na coleção "produtos"
      await addDoc(collection(db, "produtos"), {
        nome: nomePeca,
        tamanho: tamanho,
        preco: parseFloat(preco.replace(',', '.')), // Garante que salva como número (ex: 45.50)
        descricao: descricao,
        uidUsuario: auth.currentUser.uid, // Salva o ID da dona da peça
        nomeVendedora: auth.currentUser.displayName || "Desapego", // Salva o nome para mostrar depois
        dataCriacao: new Date()
      });

      alert("Peça publicada com sucesso! 🎉");
      navigate('/'); // Volta para a Home para ver a peça lá

    } catch (error) {
      console.error("Erro ao cadastrar:", error);
      alert("Erro ao salvar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      
      {/* Navbar Simples */}
      <nav className="navbar" style={{ justifyContent: 'space-between' }}>
        <Link to="/" className="logo-container">
           <img src={logo} alt="Logo" className="logo-img" />
        </Link>
        <div className="nav-actions">
           <Link to="/" className="btn-back-nav">Cancelar</Link>
        </div>
      </nav>

      <div className="login-container">
        <div className="login-card" style={{ maxWidth: '500px' }}>
          <h2>Desapegar de uma Peça</h2>
          <p style={{textAlign:'center', marginBottom: '25px', color:'#666', fontSize: '0.9rem'}}>
            Preencha os detalhes com carinho para vender mais rápido!
          </p>
          
          <form onSubmit={handleCadastrar}>
            
            {/* Nome da Peça */}
            <div className="form-group">
              <label>O que você vai desapegar?</label>
              <input 
                type="text" 
                required 
                placeholder="Ex: Jaqueta Jeans Vintage, Vestido Florido..."
                value={nomePeca}
                onChange={(e) => setNomePeca(e.target.value)} 
              />
            </div>

            {/* Linha Dupla: Tamanho + Preço */}
            <div className="form-row">
              <div className="form-group">
                <label>Tamanho</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Ex: M, 38, G..."
                  value={tamanho}
                  onChange={(e) => setTamanho(e.target.value)} 
                />
              </div>

              <div className="form-group">
                <label>Valor (R$)</label>
                <input 
                  type="number" 
                  required 
                  placeholder="Ex: 45.00"
                  step="0.01" // Permite centavos
                  value={preco}
                  onChange={(e) => setPreco(e.target.value)} 
                />
              </div>
            </div>

            {/* Descrição */}
            <div className="form-group">
              <label>Descrição e Detalhes</label>
              <textarea 
                required 
                placeholder="Conte sobre o estado da peça, marca, tecido..."
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                rows="4"
                style={{
                  width: '100%', 
                  padding: '12px', 
                  borderRadius: '8px', 
                  border: '1px solid #ccc',
                  fontFamily: 'Inter, sans-serif',
                  resize: 'none'
                }}
              />
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn-submit" 
                style={{width: '100%'}}
                disabled={loading}
              >
                {loading ? "Publicando..." : "Publicar Peça ✨"}
              </button>
            </div>

          </form>
        </div>
      </div>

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