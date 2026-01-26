function atualizarRelogio() {
  const horas = new Date().getHours().toString().padStart(2, "0");
  const minuto = new Date().getMinutes().toString().padStart(2, "0");
  const segundo = new Date().getSeconds().toString().padStart(2, "0");

  const dataHora = new Date().toLocaleDateString("pt-BR");

  document.getElementById("data").textContent = dataHora;
  document.getElementById("horas").innerHTML = horas;
  document.getElementById("minutos").innerHTML = minuto;
  document.getElementById("segundos").innerHTML = segundo;
}

setInterval(atualizarRelogio, 1000);
atualizarRelogio();

const alternar = document.getElementById("alternar");

alternar.addEventListener("click", function () {
  const escuroAtivo = document.body.classList.toggle("escuro");
});
