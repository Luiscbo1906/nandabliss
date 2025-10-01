import React, { useState } from 'react';
import produtosJson from './produtos.json';

const WHATSAPP_NUMBER = "5531994301204";

export default function App() {
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('Todas');

  const categorias = ['Todas', ...Array.from(new Set(produtosJson.map(p => p.categoria)))];
  const filtrar = produtosJson.filter(p => {
    const porBusca = p.nome.toLowerCase().includes(busca.toLowerCase());
    const porCat = categoria === 'Todas' ? true : p.categoria === categoria;
    return porBusca && porCat;
  });

  const abrirWhatsApp = (produto) => {
    const mensagem = encodeURIComponent(`Olá! Tenho interesse no produto *${produto.nome}*. Pode me dar mais informações?`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${mensagem}`, '_blank');
  };

  return (
    <div style={{ padding:20 }}>
      <header style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
        <h1 style={{ color:'#047857' }}>NandaBliss</h1>
        <button onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Gostaria de saber mais sobre seus produtos.')}`, '_blank')} style={{ background:'#16a34a', color:'white', border:'none', padding:'10px 16px', borderRadius:8 }}>📲 Fale no WhatsApp</button>
      </header>

      <div style={{ marginBottom:16 }}>
        <input placeholder="Buscar produtos..." value={busca} onChange={(e)=>setBusca(e.target.value)} style={{ width:'60%', padding:8, borderRadius:8, border:'1px solid #e5e7eb' }} />
        <select value={categoria} onChange={(e)=>setCategoria(e.target.value)} style={{ marginLeft:12, padding:8, borderRadius:8 }}>
          {categorias.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <main style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(240px, 1fr))', gap:16 }}>
        {filtrar.map(prod => (
          <div key={prod.id} style={{ background:'white', padding:12, borderRadius:12, boxShadow:'0 4px 14px rgba(0,0,0,0.06)'}}>
            <h2 style={{ fontSize:16, margin:'6px 0' }}>{prod.nome}</h2>
            <div style={{ color:'#16a34a', fontWeight:700, marginBottom:8 }}>{prod.preco}</div>
            {prod.preco_promocional && <div style={{ color:'#f97316', fontWeight:700, marginBottom:8 }}>Promo: {prod.preco_promocional}</div>}
            <small style={{ display:'block', marginBottom:8, color:'#6b7280' }}>{prod.categoria}</small>
            <button onClick={()=>abrirWhatsApp(prod)} style={{ width:'100%', padding:10, background:'#25D366', color:'white', border:'none', borderRadius:8 }}>📲 Pedir pelo WhatsApp</button>
          </div>
        ))}
      </main>

      <footer style={{ marginTop:24, textAlign:'center', color:'#6b7280' }}>
        <small>Catálogo completo da NandaBliss.</small>
      </footer>
    </div>
  );
}
