document.documentElement.classList.add("js");
const C = window.CONFIG;
const brl = n => n.toLocaleString("pt-BR", {style: "currency", currency: "BRL"});

/* ---------- Links configuráveis (config.js) ---------- */
document.querySelectorAll("[data-link]").forEach(a => { a.href = C[a.dataset.link]; });
document.getElementById("chave").textContent = C.pixChave;
document.getElementById("favorecido").textContent = "Favorecido: " + C.pixFavorecido;
document.querySelectorAll(".price").forEach(p => p.textContent = brl(C.preco));

function ehGrupo(d) { return /chat\.whatsapp\.com/i.test(d); }

/* Monta o link de acordo com o "destino" do config.js */
function montarLink(destino, msg) {
  destino = String(destino).trim();
  if (/^https?:\/\//i.test(destino)) {
    if (ehGrupo(destino)) return destino;                       // grupo: sem texto pronto
    if (/wa\.me|api\.whatsapp\.com/i.test(destino))
      return destino + (destino.includes("?") ? "&" : "?") + "text=" + encodeURIComponent(msg);
    return destino;                                             // outro link qualquer
  }
  return `https://wa.me/${destino.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
}

/* Abre o destino; em grupo, copia a mensagem para a pessoa colar */
function enviar(destino, msg) {
  const link = montarLink(destino, msg);
  if (ehGrupo(destino)) {
    const aviso = () => alert("Sua mensagem foi copiada. Ao abrir o grupo, toque e segure no campo de texto e escolha COLAR.");
    if (navigator.clipboard) navigator.clipboard.writeText(msg).then(aviso, aviso); else aviso();
  }
  window.open(link, "_blank", "noopener");
}

const PIX = `Vou pagar via Pix (chave CNPJ ${C.pixChave}) e já envio o comprovante aqui.\nGostaria de saber como posso receber.`;

/* Botões "Quero este" */
document.querySelectorAll("[data-v]").forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  enviar(C.destino, `Olá! Quero 1 garrafa do Vinho ${a.dataset.v} do projeto Amigos (${brl(C.preco)}).\n${PIX}`);
}));

/* Patrocínio */
document.getElementById("spons").addEventListener("click", e => {
  e.preventDefault();
  enviar(C.destinoPatrocinio || C.destino, "Olá! Tenho interesse em patrocinar o projeto Vinho Amigos.");
});

/* Copiar chave Pix */
document.getElementById("copiar").addEventListener("click", e => {
  const b = e.currentTarget;
  navigator.clipboard.writeText(C.pixChave).then(() => { b.textContent = "Chave copiada!"; setTimeout(() => b.textContent = "Copiar chave Pix", 3000); });
});

/* Formulário com vários vinhos */
const form = document.getElementById("form");
const qs = [...document.querySelectorAll(".q")];
const itens = () => qs.map(q => ({n: q.dataset.n, q: parseInt(q.value) || 0})).filter(i => i.q > 0);
const atualizar = () => {
  const t = itens().reduce((s, i) => s + i.q, 0);
  document.getElementById("total").textContent = `Total: ${brl(t * C.preco)} (${t} garrafa${t === 1 ? "" : "s"})`;
};
qs.forEach(q => q.addEventListener("input", atualizar));
form.addEventListener("submit", e => {
  e.preventDefault();
  const it = itens();
  if (!it.length) { alert("Escolha ao menos 1 garrafa."); return; }
  const t = it.reduce((s, i) => s + i.q, 0);
  const lista = it.map(i => `- ${i.q}x Vinho ${i.n}`).join("\n");
  enviar(C.destino, `Olá! Quero encomendar do projeto Amigos:\n${lista}\nTotal: ${brl(t * C.preco)}\n${PIX}\nNome: ${form.nome.value}\nObs: ${form.obs.value || "-"}`);
});

/* Menu no celular */
const burger = document.getElementById("burger"), menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const aberto = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", aberto);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false");
}));

/* Aparecer ao rolar */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
}), {threshold: .12}) : null;
document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));

/* Neve leve */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const snow = document.querySelector(".snow");
  for (let i = 0; i < 22; i++) {
    const f = document.createElement("i");
    f.textContent = "❄";
    f.style.left = Math.random() * 100 + "%";
    f.style.fontSize = 10 + Math.random() * 14 + "px";
    f.style.animationDuration = 9 + Math.random() * 12 + "s";
    f.style.animationDelay = -Math.random() * 20 + "s";
    snow.appendChild(f);
  }
}
