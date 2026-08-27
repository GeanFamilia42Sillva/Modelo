import { useState } from "react";
import Button from "./Button";
import "./Forms.css";

function Forms() {
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [email, setEmail] = useState("");
  const [idade, setIdade] = useState("");
  const [telefone, setTelefone] = useState("");
  const [pais, setPais] = useState("");
  const [bio, setBio] = useState("");
  const [funcao, setFuncao] = useState("");
  const [senha, setSenha] = useState("");
  const [termos, setTermos] = useState(false);

  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    setErro("");
    setSucesso("");

    // Validação do nome
    if (nome.trim() === "") {
      setErro("O nome é obrigatório.");
      return;
    }

    // Validação do email
    if (email.trim() === "") {
      setErro("O email é obrigatório.");
      return;
    }

    // Validação da senha
    if (senha.length < 6) {
      setErro("A senha deve possuir no mínimo 6 caracteres.");
      return;
    }

    // Validação dos termos
    if (!termos) {
      setErro("Você precisa aceitar os termos.");
      return;
    }

    // Se chegou aqui, o formulário é válido
    setSucesso("Cadastro realizado com sucesso!");

    // Limpar formulário
    setNome("");
    setSobrenome("");
    setEmail("");
    setIdade("");
    setTelefone("");
    setPais("");
    setBio("");
    setFuncao("");
    setSenha("");
    setTermos(false);
  }

  return (
    <forms className="formulario" onSubmit={handleSubmit}>
      <h1>Cadastro</h1>

      {erro && <p className="erro">{erro}</p>}
      {sucesso && <p className="sucesso">{sucesso}</p>}

      <label>Nome</label>
      <input
        type="text"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Digite seu nome"
      />

      <label>Sobrenome</label>
      <input
        type="text"
        value={sobrenome}
        onChange={(e) => setSobrenome(e.target.value)}
        placeholder="Digite seu sobrenome"
      />

      <label>Email</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Digite seu email"
      />

      <label>Idade</label>
      <input
        type="number"
        value={idade}
        onChange={(e) => setIdade(e.target.value)}
        placeholder="Digite sua idade"
      />

      <label>Telefone</label>
      <input
        type="tel"
        value={telefone}
        onChange={(e) => setTelefone(e.target.value)}
        placeholder="Digite seu telefone"
      />

      <label>País</label>
      <input
        type="text"
        value={pais}
        onChange={(e) => setPais(e.target.value)}
        placeholder="Digite seu país"
      />

      <label>Bio</label>
      <textarea
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        placeholder="Conte um pouco sobre você"
      />

      <label>Função no sistema</label>
      <select
        value={funcao}
        onChange={(e) => setFuncao(e.target.value)}
      >
        <option value="">Selecione uma função</option>
        <option value="Administrador">Administrador</option>
        <option value="Usuário">Usuário</option>
        <option value="Editor">Editor</option>
      </select>

      <label>Senha</label>
      <input
        type="password"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        placeholder="Digite sua senha"
      />

      <div className="termos">
        <input
          type="checkbox"
          checked={termos}
          onChange={(e) => setTermos(e.target.checked)}
        />

        <span>Aceito os termos de uso</span>
      </div>

      <Button
        onClick={handleSubmit}
        disabled={!termos}
      >
        Cadastrar
      </Button>
    </forms>
  );
}

export default Forms;