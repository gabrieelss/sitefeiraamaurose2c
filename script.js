document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Controle do Tamanho da Fonte ---
  let currentFontSize = 18; // Tamanho inicial em px
  const minFontSize = 14;
  const maxFontSize = 26;

  const btnIncrease = document.getElementById('btn-increase');
  const btnDecrease = document.getElementById('btn-decrease');

  btnIncrease.addEventListener('click', () => {
    if (currentFontSize < maxFontSize) {
      currentFontSize += 2;
      document.body.style.fontSize = `${currentFontSize}px`;
    }
  });

  btnDecrease.addEventListener('click', () => {
    if (currentFontSize > minFontSize) {
      currentFontSize -= 2;
      document.body.style.fontSize = `${currentFontSize}px`;
    }
  });

  // --- 2. Controle de Alto Contraste ---
  const btnContrast = document.getElementById('btn-contrast');

  btnContrast.addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
  });

  // --- 3. Leitura em Voz Alta (Web Speech API) ---
  const btnSpeak = document.getElementById('btn-speak');
  const btnStopSpeak = document.getElementById('btn-stop-speak');

  if ('speechSynthesis' in window) {
    const synth = window.speechSynthesis;

    btnSpeak.addEventListener('click', () => {
      // Interrompe qualquer leitura em andamento
      synth.cancel();

      // Pega todo o texto da área principal
      const textToRead = document.getElementById('main-content').innerText;
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.lang = 'pt-BR';
      utterance.rate = 1.0;

      utterance.onstart = () => {
        btnSpeak.style.display = 'none';
        btnStopSpeak.style.display = 'inline-block';
      };

      utterance.onend = () => {
        btnSpeak.style.display = 'inline-block';
        btnStopSpeak.style.display = 'none';
      };

      synth.speak(utterance);
    });

    btnStopSpeak.addEventListener('click', () => {
      synth.cancel();
      btnSpeak.style.display = 'inline-block';
      btnStopSpeak.style.display = 'none';
    });
  } else {
    btnSpeak.style.display = 'none';
    console.warn('Este navegador não suporta leitura de voz por Web Speech API.');
  }
});