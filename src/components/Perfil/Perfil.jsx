import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { auth, db } from '../../services/firebaseConfig';
import { onAuthStateChanged, updateProfile } from 'firebase/auth';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import logo from "../../assets/logo.png";
import '../Login/Login.css'; // Reaproveitando estilos
import '../Home/home.css';   // Reaproveitando estilos

export default function Perfil() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState(false); // Controla se está no modo edição

  // Estados dos campos
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  // 1. Carregar dados do usuário ao abrir a página
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        
        // Buscar dados extras no Firestore (Telefone, etc)
        const docRef = doc(db, "usuarios", currentUser.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setNome(data.nome || currentUser.displayName || '');
          setEmail(data.email || currentUser.email || '');
          setTelefone(data.telefone || '');
        }
      } else {
        // Se não tiver logado, manda pro login ou home (opcional)
        window.location.href = "/login";
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // 2. Máscara de telefone
  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);
    if (value.length > 2) value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    if (value.length > 7) value = `${value.slice(0, 9)}-${value.slice(9)}`;
    setTelefone(value);
  };

  // 3. Salvar alterações
  const handleSalvar = async (e) => {
    e.preventDefault();
    try {
      // Atualiza no Firestore
      const docRef = doc(db, "usuarios", user.uid);
      await updateDoc(docRef, {
        nome: nome,
        telefone: telefone
      });

      // Atualiza no Auth (Para o nome na navbar mudar sem precisar relogar)
      await updateProfile(user, {
        displayName: nome
      });

      alert("Dados atualizados com sucesso!");
      setEditando(false); // Sai do modo edição
      
    } catch (error) {
      console.error("Erro ao atualizar:", error);
      alert("Erro ao salvar alterações.");
    }
  };

  if (loading) {
    return <div className="loading-screen">Carregando perfil...</div>;
  }

  return (
    <div className="login-page">
      {/* NAVBAR SIMPLES PARA VOLTAR */}
      <nav className="navbar">
        <Link to="/" className="logo-container">
           <img src={logo} alt="Logo" className="logo-img" />
        </Link>
        <div className="nav-actions">
           <Link to="/" className="btn-back-nav">Voltar para Home</Link>
        </div>
      </nav>

      <div className="login-container">
        <div className="login-card" style={{maxWidth: '600px'}}>
          
          <div className="perfil-header">
            <h2>Meu Perfil</h2>
            <p>Gerencie suas informações pessoais</p>
          </div>

          <form onSubmit={handleSalvar}>
            
            {/* --- NOME --- */}
            <div className="form-group">
              <label>Nome Completo</label>
              {editando ? (
                <input 
                  type="text" 
                  value={nome} 
                  onChange={(e) => setNome(e.target.value)}
                  className="input-editavel"
                />
              ) : (
                <div className="dado-visualizacao">{nome}</div>
              )}
            </div>

            {/* --- EMAIL (Geralmente não deixamos editar fácil) --- */}
            <div className="form-group">
              <label>E-mail</label>
              <div className="dado-visualizacao bloqueado" title="O e-mail não pode ser alterado por aqui">
                {email} 🔒
              </div>
            </div>

            {/* --- TELEFONE --- */}
            <div className="form-group">
              <label>WhatsApp / Telefone</label>
              {editando ? (
                <input 
                  type="text" 
                  value={telefone} 
                  onChange={handlePhoneChange}
                  className="input-editavel"
                />
              ) : (
                <div className="dado-visualizacao">{telefone || "Não informado"}</div>
              )}
            </div>

            {/* --- BOTÕES DE AÇÃO --- */}
            <div className="form-actions" style={{marginTop: '30px'}}>
              {editando ? (
                <>
                  <button 
                    type="button" 
                    className="btn-back" 
                    onClick={() => setEditando(false)}
                  >
                    Cancelar
                  </button>
                  <button type="submit" className="btn-submit">
                    Salvar Alterações
                  </button>
                </>
              ) : (
                <button 
                  type="button" 
                  className="btn-editar" 
                  onClick={() => setEditando(true)}
                >
                  ✏️ Editar Dados
                </button>
              )}
            </div>

          </form>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-bottom">
          <p>&copy; 2025 Lamigas Brechó.</p>
        </div>
      </footer>
    </div>
  );
}