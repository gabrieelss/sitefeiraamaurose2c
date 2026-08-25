document.addEventListener("DOMContentLoaded", () => {
  let currentFontSize = 100; // Tamanho em porcentagem (%)

  // Elementos
  const btnIncreaseFont = document.getElementById("btn-increase-font");
  const btnDecreaseFont = document.getElementById("btn-decrease-font");
  const btnContrast = document.getElementById("btn-contrast");
  const btnReadAloud = document.getElementById("btn-read-aloud");

  // 1. AUMENTAR E DIMINUIR FONTE
  btnIncreaseFont.addEventListener("click", () => {
    if (currentFontSize < 150) {
      currentFontSize += 10;
      document.body.style.fontSize = `${currentFontSize}%`;
    }
  });

  btnDecreaseFont.addEventListener("click", () => {
    if (currentFontSize > 80) {
      currentFontSize -= 10;
      document.body.style.fontSize = `${currentFontSize}%`;
    }
  });

  // 2. ALTERNAR ALTO CONTRASTE
  btnContrast.addEventListener("click", () => {
    document.body.classList.toggle("high-contrast");
  });

  // 3. LEITURA EM VOZ ALTA (Web Speech API)
  let isReading = false;
  const synth = window.speechSynthesis;

  btnReadAloud.addEventListener("click", () => {
    if (!('speechSynthesis' in window)) {
      alert("Desculpe, seu navegador não suporta leitura em voz alta.");
      return;
    }

    if (synth.speaking || isReading) {
      synth.cancel(); // Para a leitura se já estiver lendo
      isReading = false;
      btnReadAloud.innerText = "🔊 Leitura em Voz Alta";
      return;
    }

    // Pega o conteúdo da tag <main>
    const readableText = document.querySelector(".readable-content").innerText;
    const utterance = new SpeechSynthesisUtterance(readableText);
    utterance.lang = "pt-BR";

    utterance.onend = () => {
      isReading = false;
      btnReadAloud.innerText = "🔊 Leitura em Voz Alta";
    };

    synth.speak(utterance);
    isReading = true;
    btnReadAloud.innerText = "⏹️ Parar Leitura";
  });
});