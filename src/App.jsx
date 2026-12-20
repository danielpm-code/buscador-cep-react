import { useState } from "react";

export default function App() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState(null);
  const [erro, setErro] = useState("");
  const [buscando, setBuscando] = useState(false);

  async function buscar(evento) {
    evento.preventDefault();
    const numeros = cep.replace(/\D/g, "");

    if (numeros.length !== 8) {
      setErro("Digite um CEP com 8 números.");
      setEndereco(null);
      return;
    }

    setBuscando(true);
    setErro("");

    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${numeros}/json/`);
      const dados = await resposta.json();

      if (dados.erro) {
        setErro("CEP não encontrado.");
        setEndereco(null);
      } else {
        setEndereco(dados);
      }
    } catch {
      setErro("Não foi possível buscar o CEP. Tente de novo.");
      setEndereco(null);
    } finally {
      setBuscando(false);
    }
  }

  return (
    <main className="container">
      <h1>Buscador de CEP</h1>
      <p>Digite um CEP para ver o endereço correspondente.</p>

      <form onSubmit={buscar}>
        <input
          value={cep}
          onChange={(e) => setCep(e.target.value)}
          placeholder="Ex.: 21735-320"
          maxLength={9}
        />
        <button type="submit" disabled={buscando}>
          {buscando ? "Buscando..." : "Buscar"}
        </button>
      </form>

      {erro && <p className="erro">{erro}</p>}

      {endereco && (
        <div className="resultado">
          <p><strong>Rua:</strong> {endereco.logradouro || "-"}</p>
          <p><strong>Bairro:</strong> {endereco.bairro || "-"}</p>
          <p><strong>Cidade:</strong> {endereco.localidade} - {endereco.uf}</p>
          <p><strong>CEP:</strong> {endereco.cep}</p>
        </div>
      )}
    </main>
  );
}
