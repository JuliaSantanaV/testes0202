function Exercicio3() {
  function mostrarInsumo() {
    // simulacao de entrega API
    let insumo = {
      Nome: "Adubo Orgânico",
      Foto: "https://placecats.com/300/200",
      Estoque: "150 sacos",
    };

    // buscar o elemento
    let titulo = document.getElementById("nome-insumo");
    let imagem = document.getElementById("foto-insumo");

    // aplicar os dados do JSON no elemento
    titulo.innerText = insumo.Nome;
    imagem.src = insumo.Foto;
  }

  return (
    <div
      style={{ padding: "20px", border: "2px solid #ccc", marginTop: "10px" }}
    >
      <h2>Resultado do Estoque</h2>

      <button onClick={mostrarInsumo}>Detalhes Insumo</button>
      <h3 id="nome-insumo" style={{ marginTop: "10px" }}></h3>
      <img id="foto-insumo" alt="Insumo" style={{ marginTop: "10px" }} />
    </div>
  );
}

export default Exercicio3;
