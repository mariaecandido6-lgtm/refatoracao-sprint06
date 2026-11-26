const resposta = await fetch('/mensagens', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ usuario: nome.value, texto: texto.value })
});

await atualizarMensagens();
setInterval(atualizarMensagens, 3000);
  