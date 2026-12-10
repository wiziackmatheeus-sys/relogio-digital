const relogio = document.getElementById("relogio");
const data = document.getElementById("data");
const saudacao = document.getElementById("saudacao");

// coloca um zero na frente de números menores que 10 (ex: 7 -> "07")
function doisDigitos(numero) {
  return String(numero).padStart(2, "0");
}

function atualizar() {
  const agora = new Date();
  const horas = agora.getHours();

  relogio.textContent =
    `${doisDigitos(horas)}:${doisDigitos(agora.getMinutes())}:${doisDigitos(agora.getSeconds())}`;

  data.textContent = agora.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  if (horas < 12) saudacao.textContent = "Bom dia! ☀️";
  else if (horas < 18) saudacao.textContent = "Boa tarde! 🌤️";
  else saudacao.textContent = "Boa noite! 🌙";
}

atualizar();
setInterval(atualizar, 1000); // roda a função a cada 1 segundo
