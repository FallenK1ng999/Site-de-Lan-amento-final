const diasEl = document.getElementById("dias");
const horasEl = document.getElementById("horas");
const minutosEl = document.getElementById("minutos");
const segundosEl = document.getElementById("segundos");

const dataFutura = new Date();
dataFutura.setDate(dataFutura.getDate() + 40); // 15 dias a partir de agora

function atualizarContador() {
  const agora = new Date();
  const diff = dataFutura - agora;

  if (diff <= 0) return;

  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);
  const segundos = Math.floor((diff / 1000) % 60);

  diasEl.textContent = dias.toString().padStart(2, "0");
  horasEl.textContent = horas.toString().padStart(2, "0");
  minutosEl.textContent = minutos.toString().padStart(2, "0");
  segundosEl.textContent = segundos.toString().padStart(2, "0");
}

setInterval(atualizarContador, 1000);
atualizarContador();
