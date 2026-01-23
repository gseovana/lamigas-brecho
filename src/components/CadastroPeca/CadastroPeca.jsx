import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db, auth } from '../../services/firebaseConfig'; 
import { collection, addDoc } from 'firebase/firestore'; 
import { onAuthStateChanged } from 'firebase/auth';
import Navbar from '../Navbar/Navbar';
import '../Login/Login.css'; 
import Footer from '../Footer/Footer';

export default function CadastroPeca() {
  const [nomePeca, setNomePeca] = useState('');
  const [tamanho, setTamanho] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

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
      await addDoc(collection(db, "produtos"), {
        nome: nomePeca,
        tamanho: tamanho,
        preco: parseFloat(preco.replace(',', '.')),
        descricao: descricao,
        uidUsuario: auth.currentUser.uid,
        nomeVendedora: auth.currentUser.displayName || "Desapego",
        dataCriacao: new Date()
      });

      alert("Peça publicada com sucesso! 🎉");
      navigate('/'); 

    } catch (error) {
      console.error("Erro ao cadastrar:", error);
      alert("Erro ao salvar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      
      {/* AQUI ESTÁ A MÁGICA: NAVBAR COMPLETA */}
      <Navbar />

      <div className="login-container">
        <div className="login-card" style={{ maxWidth: '500px' }}>
          <h2>Desapegar de uma Peça</h2>
          <p style={{textAlign:'center', marginBottom: '25px', color:'#666'}}>
            Preencha os detalhes com carinho!
          </p>
          
          <form onSubmit={handleCadastrar}>
            
            <div className="form-group">
              <label>O que você vai desapegar?</label>
              <input 
                type="text" 
                required 
                placeholder="Ex: Jaqueta Jeans Vintage"
                value={nomePeca}
                onChange={(e) => setNomePeca(e.target.value)} 
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Tamanho</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Ex: M, 38..."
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
                  step="0.01"
                  value={preco}
                  onChange={(e) => setPreco(e.target.value)} 
                />
              </div>
            </div>

            <div className="form-group">
              <label>Descrição</label>
              <textarea 
                required 
                placeholder="Detalhes da peça..."
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                rows="4"
                style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ccc'}}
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
            
            {/* Botão Cancelar discreto embaixo */}
            <button 
              type="button" 
              onClick={() => navigate('/')} 
              style={{
                width:'100%', 
                marginTop: '10px', 
                background:'none', 
                border:'none', 
                color:'#999', 
                cursor:'pointer'
              }}
            >
              Cancelar
            </button>

          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}