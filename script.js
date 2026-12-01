const envelope = document.getElementById("envelope");
const letter = document.getElementById("invitationLetter");
const hint = document.getElementById("tapHint");
const closeLetter = document.getElementById("closeLetter");
const shareButton = document.getElementById("shareButton");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

function openInvitation() {
  if (envelope.classList.contains("is-open")) return;
  envelope.classList.add("is-open");
  envelope.setAttribute("aria-expanded", "true");
  envelope.setAttribute("aria-label", "Convite aberto");
  hint.textContent = "Uma carta para você";
  window.setTimeout(() => {
    letter.classList.add("visible");
    letter.setAttribute("aria-hidden", "false");
    letter.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 520);
}

function resetInvitation() {
  letter.classList.remove("visible");
  letter.setAttribute("aria-hidden", "true");
  envelope.classList.remove("is-open");
  envelope.setAttribute("aria-expanded", "false");
  envelope.setAttribute("aria-label", "Abrir o convite de formatura");
  hint.textContent = "Toque para abrir a carta";
  document.getElementById("convite").scrollIntoView({ behavior: "smooth", block: "start" });
}

envelope.addEventListener("click", openInvitation);
closeLetter.addEventListener("click", resetInvitation);

shareButton.addEventListener("click", async () => {
  const shareText = "Você está convidado para celebrar a formatura de Rafaela — Técnico em Informática, 2026! Missa: 17/12/2026 às 19h, Igreja Nossa Senhora do Perpétuo Socorro. Colação de grau: 19/12/2026 às 18h, Escola Estadual Guimarães Rosa.";
  const shareData = {
    title: "Convite de Formatura • Rafaela 2026",
    text: shareText,
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(`${shareText}\n\n${window.location.href}`);
      shareButton.innerHTML = "Link copiado! <span>✓</span>";
      window.setTimeout(() => shareButton.innerHTML = 'Compartilhar convite <span>↗</span>', 2600);
    } else {
      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n\n${window.location.href}`)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n\n${window.location.href}`)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  }
});

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  });
});
