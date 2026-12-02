const WHATSAPP = "5584996331397";
const form = document.getElementById("form");

document.querySelectorAll("[data-v]").forEach(a =>
  a.addEventListener("click", () => { form.vinho.value = a.dataset.v; })
);

form.addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(form);
  const msg = `Olá! Quero encomendar ${d.get("qtd")} garrafa(s) de Vinho ${d.get("vinho")} do projeto Amigos.\nNome: ${d.get("nome")}\nObs: ${d.get("obs") || "-"}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
});

document.getElementById("spons").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá! Tenho interesse em patrocinar o projeto Vinho Amigos.")}`;
