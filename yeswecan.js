/* Seleccions */
const app = document.querySelector('.app');
const estatText = document.getElementById('estatText');
const img = document.getElementById('imatgeEstat');
const favicon = document.getElementById('favicon');
const botoList = document.querySelectorAll('.m-btn');

/* Definim informació de cada estat */
const ESTATS = {
  neutre: {
    text: "Avui em sento neutre ",
    img: "img/neutre.jpg",
    favicon: "https://cdn-icons-png.flaticon.com/512/4319/4319100.png", // icona neutra
    class: "neutre"
  },
  felic: {
    text: "Avui em sento feliç 😄",
    img: "img/happy.jpg",
    favicon: "https://cdn-icons-png.flaticon.com/512/742/742751.png",
    class: "felic"
  },
  trist: {
    text: "Avui em sento trist 😢",
    img: "img/sad.jpg",
    favicon: "https://cdn-icons-png.flaticon.com/512/742/742774.png",
    class: "trist"
  },
  enfadat: {
    text: "Avui em sento enfadat 😡",
    img: "img/angry.jpg",
    favicon: "https://cdn-icons-png.flaticon.com/512/742/742795.png",
    class: "enfadat"
  },
  relaxat: {
    text: "Avui em sento relaxat 😌",
    img: "img/chill.jpg",
    favicon: "https://cdn-icons-png.flaticon.com/512/742/742773.png",
    class: "relaxat"
  }
};

/* Funció per aplicar un estat (transicions suaus incloses) */
function aplicaEstat(clau) {
  const info = ESTATS[clau] || ESTATS['neutre'];

  // 1) anim image fade: fem fade-out -> canvia src -> fade-in
  img.style.opacity = 0;
  img.style.transform = "scale(0.98) rotate(-0.6deg)";
  setTimeout(() => {
    img.src = info.img;
    img.style.opacity = 1;
    img.style.transform = "scale(1) rotate(0deg)";
  }, 260);

  // 2) canvia text
  estatText.textContent = info.text;

  // 3) canvia classe de l'app (treu totes i posa la nova)
  app.classList.remove('neutre','felic','trist','enfadat','relaxat');
  app.classList.add(info.class);

  // 4) canvia favicon
  if (favicon) {
    favicon.href = info.favicon;
  }

  // 5) guarda a localStorage
  try {
    localStorage.setItem('estatActual', clau);
  } catch(e) {
    // si no es pot guardar, no passa res
    console.warn('No s’ha pogut guardar localStorage', e);
  }
}

/* Assignem esdeveniments als botons */
botoList.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const estat = btn.dataset.estat;
    aplicaEstat(estat);
    // efecte ràpid al botó (micro-interacció)
    btn.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(0.96)' },
      { transform: 'scale(1.02)' },
      { transform: 'scale(1)' }
    ], { duration: 320, easing: 'ease-out' });
  });
});

/* Al carregar la pàgina: restaura estat guardat */
window.addEventListener('load', () => {
  const guardat = localStorage.getItem('estatActual') || 'neutre';
  aplicaEstat(guardat);
});

function aplicaEstat(clau) {
    const info = ESTATS[clau] || ESTATS['neutre'];

    // Canvia imatge amb transició
    img.style.opacity = 0;
    setTimeout(() => {
        img.src = info.img;
        img.style.opacity = 1;
    }, 260);

    // Canvia text
    estatText.textContent = info.text;

    // Canvia classe de l'app → tot CSS global canvia
    app.className = 'app ' + info.class;

    // Canvia favicon
    if(favicon) favicon.href = info.favicon;

    // Guarda estat
    localStorage.setItem('estatActual', clau);
}
