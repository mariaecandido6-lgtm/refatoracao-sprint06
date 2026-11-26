// [MVC] Controller: recebe req/res, valida entradas e define respostas HTTP.
import { lerMensagens, criarMensagem, buscarMensagem, contarMensagens } from "../models/mensagemModel.js";

// Validação e envio (Sprint 05).
export const enviarMensagem = (req, res) => {
  const { usuario, texto } = req.body ?? {};
  if (typeof usuario !== "string" || !usuario.trim() ||
      typeof texto !== "string" || !texto.trim()) {
    return res.status(400).json({ erro: "Informe usuário e mensagem." });
  }
  if (usuario.trim().length > 40 || texto.trim().length > 500) {
    return res.status(400).json({ erro: "Nome ou mensagem muito longos." });
  }
  // Solicita ao Model a criação; o Controller cuida da resposta HTTP.
  const tarefa = criarMensagem(usuario, texto);
  tarefa.then(nova => res.status(201).json(nova)).catch(erro => {
    console.error(erro);
    res.status(500).json({ erro: "Não foi possível salvar a mensagem." });
  });
};
