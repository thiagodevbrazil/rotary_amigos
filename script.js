const WHATSAPP = "5584996331397";
const form = document.getElementById("form");

document.getElementById("copiar").addEventListener("click", e => {
  navigator.clipboard.writeText("08.239.387/0001-45").then(() => { e.target.textContent = "Chave copiada!"; });
});

const PRECO = 60;
const qs = [...document.querySelectorAll(".q")];
const brl = n => n.toLocaleString("pt-BR", {style: "currency", currency: "BRL"});
const itens = () => qs.map(q => ({n: q.dataset.n, q: parseInt(q.value) || 0})).filter(i => i.q > 0);
const atualizar = () => {
  const t = itens().reduce((s, i) => s + i.q, 0);
  document.getElementById("total").textContent = `Total: ${brl(t * PRECO)} (${t} garrafa${t === 1 ? "" : "s"})`;
};
qs.forEach(q => q.addEventListener("input", atualizar));

form.addEventListener("submit", e => {
  e.preventDefault();
  const it = itens();
  if (!it.length) { alert("Escolha ao menos 1 garrafa."); return; }
  const t = it.reduce((s, i) => s + i.q, 0);
  const lista = it.map(i => `- ${i.q}x Vinho ${i.n}`).join("\n");
  const msg = `Olá! Quero encomendar do projeto Amigos:\n${lista}\nTotal: ${brl(t * PRECO)}\nVou pagar via Pix (chave CNPJ 08.239.387/0001-45) e já envio o comprovante aqui.\nGostaria de saber como posso receber.\nNome: ${form.nome.value}\nObs: ${form.obs.value || "-"}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
});

document.getElementById("spons").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá! Tenho interesse em patrocinar o projeto Vinho Amigos.")}`;

const burger = document.getElementById("burger"), menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const aberto = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", aberto);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
}));
