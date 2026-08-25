document.addEventListener("DOMContentLoaded", () => {
  let fontPercent = 100;

  const btnIncrease = document.getElementById("btn-increase-font");
  const btnDecrease = document.getElementById("btn-decrease-font");
  const btnContrast = document.getElementById("btn-contrast");
  const btnSpeech = document.getElementById("btn-speech");

  // 1. Controle de tamanho de fonte
  btnIncrease.addEventListener("click", () => {
    if (fontPercent < 140) {
      fontPercent += 10;
      document.documentElement.style.setProperty("--font-size", `${fontPercent}%`);
    }
  });

  btnDecrease.addEventListener("click", () => {
    if (fontPercent > 80) {
      fontPercent -= 10;
      document.documentElement.style.setProperty("--font-size", `${fontPercent}%`);
    }
  });

  // 2. Modo Alto Contraste
  btnContrast.addEventListener("click", () => {
    document.body.classList.toggle("high-contrast");
  });

  // 3. Leitura em Voz Alta (Web Speech API)
  let speaking = false;

  btnSpeech.addEventListener("click", () => {
    if (!('speechSynthesis' in window)) {
      alert("Seu navegador não oferece suporte à síntese de voz.");
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      speaking = false;
      btnSpeech.innerText = "🔊 Leitura em Voz Alta";
    } else {
      const text = document.querySelector(".main-content").innerText;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "pt-BR";

      utterance.onend = () => {
        speaking = false;
        btnSpeech.innerText = "🔊 Leitura em Voz Alta";
      };

      window.speechSynthesis.speak(utterance);
      speaking = true;
      btnSpeech.innerText = "⏹️ Parar Leitura";
    }
  });
});