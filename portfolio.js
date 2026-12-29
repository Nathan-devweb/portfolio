// Mes projets : pour en ajouter un, copie un bloc { ... }.
// image : remplace par ta capture. code : colle le lien GitHub de tes sources.
const projets = [
  { titre: 'Gestion du pont à péage HKB', periode: '2025 — 2026', categories: 'web data', image: 'images/peage.svg', code: '',
    description: 'Application web en duo pour gérer les recettes, les employés et les guichets.',
    outils: ['PHP', 'SQL', 'JavaScript', 'HTML / CSS'] },
  { titre: 'Site e-commerce statique', periode: '2025 — 2026', categories: 'web', image: 'images/boutique.svg', code: '',
    description: 'Site vitrine de vente d’ordinateurs, réalisé en duo.',
    outils: ['HTML', 'CSS'] },
  { titre: 'Spendly — dépenses et trésorerie', periode: 'V1.0 terminée', categories: 'app data', image: 'images/spendly.svg', code: '',
    description: 'Application Windows : entrées, sorties, recherche, filtre par période, totaux et installateur.',
    outils: ['VB.NET', 'Access', 'Inno Setup'] },
  { titre: 'Gestionnaire de budget personnel', periode: 'En cours', categories: 'web', image: 'images/budget.svg', code: '',
    description: 'Suivi d’un budget en FCFA, avec sauvegarde dans le navigateur.',
    outils: ['HTML', 'CSS', 'JavaScript', 'localStorage'] },
  { titre: 'To-Do list par jour', periode: 'En cours', categories: 'web', image: 'images/todo.svg', code: '',
    description: 'Tâches à faire et terminées pour chaque jour de la semaine.',
    outils: ['JavaScript', 'DOM', 'localStorage'] },
  { titre: 'Jeu Memory', periode: 'En cours', categories: 'web', image: 'images/memory.svg', code: '',
    description: 'Jeu de paires de cartes.',
    outils: ['HTML', 'CSS', 'JavaScript'] },
  { titre: 'Saisie de dépenses vers Excel', periode: 'Projet personnel', categories: 'app', image: 'images/excel.svg', code: '',
    description: 'Interface pour saisir plus facilement des opérations dans un fichier Excel.',
    outils: ['Python', 'Tkinter', 'Excel'] },
  { titre: 'Agents IA de trading', periode: 'Expérimental', categories: 'app', image: 'images/trading.svg', code: '',
    description: 'Agents en Python testant des stratégies de trading sur un compte de démonstration.',
    outils: ['Python', 'IA', 'JSON'] },
];

// L'ordre compte : on crée les cartes avant de les animer et de les filtrer.
document.documentElement.classList.add('js');
afficherProjets();
initializePhoto();
initializeScrollReveal();
initializeProjectFilters();
initializeMobileNavigation();
initializeEmailCopy();
initializeCurrentYear();

// Crée une carte pour chaque projet du tableau.
function afficherProjets() {
  const liste = document.getElementById('projectList');

  projets.forEach((projet) => {
    const carte = document.createElement('article');
    carte.classList.add('project');
    carte.dataset.categories = projet.categories;

    // Condition courte : image si elle existe, sinon un cadre vide.
    const visuel = projet.image
      ? `<img class="project-image" src="${projet.image}" alt="Illustration : ${projet.titre}">`
      : '<div class="project-image">Capture à ajouter</div>';

    // map transforme chaque outil en <span>, join colle le tout.
    const puces = projet.outils.map((outil) => `<span class="chip">${outil}</span>`).join('');

    // Le lien n'apparaît que si "code" est rempli.
    const lien = projet.code
      ? `<a class="project-link" href="${projet.code}" target="_blank" rel="noreferrer">Voir le code</a>`
      : '';

    // innerHTML : sûr ici, car le texte vient de MOI, jamais d'un visiteur.
    carte.innerHTML = `
      ${visuel}
      <div class="project-top">
        <span class="project-type">${projet.periode}</span>
      </div>
      <h3>${projet.titre}</h3>
      <p>${projet.description}</p>
      <div class="chips">${puces}</div>
      ${lien}
    `;

    liste.appendChild(carte);
  });
}

// Si la photo est introuvable, on la cache pour montrer "Ta photo ici".
function initializePhoto() {
  const photo = document.getElementById('photoProfil');

  photo.addEventListener('error', () => {
    photo.hidden = true;
  });

  // Cas où l'erreur est arrivée avant l'exécution du script.
  if (photo.complete && photo.naturalWidth === 0) {
    photo.hidden = true;
  }
}

// Configure l’apparition progressive des éléments au défilement.
function initializeScrollReveal() {
  const revealItems = document.querySelectorAll(
    '.section-head, .fact, .card, .skill-card, .project, .row, .profile-card, .contact',
  );

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealItems.forEach((item, index) => {
      item.classList.add('scroll-in');
      item.style.transitionDelay = `${(index % 4) * 65}ms`;
      revealObserver.observe(item);
    });
  }
}

// Relie les filtres de projets à l’affichage et au compteur de résultats.
function initializeProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter');
  const projects = document.querySelectorAll('.project');
  const filterStatus = document.getElementById('filterStatus');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });

      projects.forEach((project) => {
        const matches =
          selected === 'all' || project.dataset.categories.split(' ').includes(selected);

        project.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      filterStatus.textContent = `${visibleCount} projet${visibleCount > 1 ? 's' : ''} affiché${visibleCount > 1 ? 's' : ''}.`;
    });
  });
}

// Configure l’ouverture du menu mobile et sa fermeture après navigation.
function initializeMobileNavigation() {
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  // Une seule fonction pour ouvrir ou fermer : plus de répétition.
  function changerMenu(ouvert) {
    mainNav.classList.toggle('open', ouvert);
    menuToggle.setAttribute('aria-expanded', String(ouvert));
    menuToggle.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
  }

  menuToggle.addEventListener('click', () => {
    changerMenu(!mainNav.classList.contains('open'));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => changerMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') changerMenu(false);
  });
}

// Configure le bouton de copie et son message de confirmation.
function initializeEmailCopy() {
  document.getElementById('copyEmail').addEventListener('click', async () => {
    const status = document.getElementById('copyStatus');

    try {
      await navigator.clipboard.writeText('krayvannathan@gmail.com');
      status.textContent = 'Adresse copiée.';
    } catch {
      status.textContent = 'Sélectionnez l’adresse affichée pour la copier.';
    }
  });
}

// Affiche l’année courante dans le pied de page.
function initializeCurrentYear() {
  document.getElementById('year').textContent = new Date().getFullYear();
}
