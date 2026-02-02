import React from "react";

function Exercicio2() {
  function processardados() {
    // simulacao de JSON
    let fatura = {
      cliente: "João Silva",
      valor: 250.75,
      vencimento: "2024-07-15",
    };

    let display = document.getElementById("detalhes-fatura");
    display.innerHTML =
      "Cliente:" +
      fatura.cliente +
      "<br>" +
      "Valor: R$" +
      fatura.valor +
      "<br>" +
      "Vencimento: " +
      fatura.vencimento;
  }
  return (
    <div style={{ padding: "20px", border: "1px solid #ccc" }}>
      <h2>Processamento de Fatura</h2>
      <h2>Resultado Financeiro</h2>

      <div
        id="detalhes-fatura"
        style={{ margintop: "10px", fontWeight: "bold" }}
      >
        <button onClick={processardados}>Processar Dados</button>
      </div>
    </div>
  );
}

export default Exercicio2;
