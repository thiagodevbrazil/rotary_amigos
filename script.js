const WHATSAPP = "5584996331397";
const form = document.getElementById("form");

document.querySelectorAll("[data-v]").forEach(a => {
  const m = `Olá! Quero 1 garrafa do Vinho ${a.dataset.v} do projeto Amigos (R$ 60,00). Como faço para pagar e receber?`;
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
  a.target = "_blank";
  a.rel = "noopener";
});

document.getElementById("copiar").addEventListener("click", e => {
  navigator.clipboard.writeText("08.239.387/0001-45").then(() => { e.target.textContent = "Chave copiada!"; });
});

form.addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(form);
  const msg = `Olá! Quero encomendar ${d.get("qtd")} garrafa(s) de Vinho ${d.get("vinho")} do projeto Amigos.\nNome: ${d.get("nome")}\nObs: ${d.get("obs") || "-"}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
});

document.getElementById("spons").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá! Tenho interesse em patrocinar o projeto Vinho Amigos.")}`;
