// Troque pelo número real da empresa (código do país + DDD + número, só dígitos)
const WHATSAPP = "5511900000000";

// Menu do celular
const btn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");

if (btn && menu) {
  btn.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    btn.setAttribute("aria-expanded", aberto);
  });
}

// Formulário de orçamento (só existe na página orcamento.html)
const form = document.getElementById("form-orcamento");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);

    let texto =
      "Olá! Quero um orçamento de kits da Raízes do Futuro.\n" +
      "Empresa: " + d.get("empresa") + "\n" +
      "Contato: " + d.get("contato") + "\n" +
      "E-mail: " + d.get("email") + "\n" +
      "Quantidade: " + d.get("qtd") + " kits";

    if (d.get("msg")) {
      texto += "\nMensagem: " + d.get("msg");
    }

    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto), "_blank");
    document.getElementById("retorno").textContent = "Abrimos o WhatsApp com a sua mensagem. É só enviar.";
  });
}
