export default function Home() {
  const products = [
    { id: 1, name: "Skin Phoenix", price: 9.99, img: "https://picsum.photos/400?1" },
    { id: 2, name: "Skin Nebula", price: 5.49, img: "https://picsum.photos/400?2" },
    { id: 3, name: "Skin Vortex", price: 19.99, img: "https://picsum.photos/400?3" }
  ];

  return (
    <main style={{ padding: 40 }}>
      <h1 style={{ fontSize: 32, marginBottom: 20 }}>Skins Market</h1>
      <div style={{ display: 'grid', gap: 20, gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
        {products.map(p => (
          <div key={p.id} style={{ background: '#1a1a1a', padding: 20, borderRadius: 8 }}>
            <img src={p.img} style={{ width: '100%', borderRadius: 8 }} />
            <h3 style={{ marginTop: 10 }}>{p.name}</h3>
            <p>R$ {p.price.toFixed(2)}</p>
            <button style={{ marginTop: 10, padding: '8px 14px', background: '#6366f1', border: 'none', borderRadius: 6 }}>
              Comprar
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
