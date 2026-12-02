// Troque pelo número real do WhatsApp (DDI+DDD+número)
const WHATSAPP = "5584996331397";

document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const msg = `Olá! Quero reservar ${d.get("qtd")} garrafa(s) do Vinho Amigos.\nNome: ${d.get("nome")}\nWhatsApp: ${d.get("tel")}\nObs: ${d.get("obs") || "-"}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
});
