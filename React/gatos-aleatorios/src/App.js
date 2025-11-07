import { useState } from "react";

function App() {
  const [gato, setGato] = useState("");

  async function novoGato() {
    const r = await fetch("https://api.thecatapi.com/v1/images/search");
    const d = await r.json();
    setGato(d[0].url);
  }

  return (
    <div style={{ textAlign: "center", padding: 30 }}>
      <h1> Gatos </h1>
      <button onClick={novoGato}>Mostrar outro gato </button>
      {gato && (
        <div>
          <img src={gato} alt="Gato aleatório" width="300" style={{ marginTop: 20, borderRadius: 10 }} />
        </div>
      )}
    </div>
  );
}

export default App;