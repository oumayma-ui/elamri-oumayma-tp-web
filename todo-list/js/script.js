// Clé utilisée pour sauvegarder dans le localStorage
const CLE_STOCKAGE = "taches-todo";

// Liste des tâches : chaque tâche = { id, texte, terminee }
let taches = [];

// Filtre actuel : "toutes", "actives" ou "terminees"
let filtreActuel = "toutes";

// Éléments de la page
const formulaire = document.getElementById("formulaire");
const champ = document.getElementById("nouvelle-tache");
const elErreur = document.getElementById("erreur");
const elListe = document.getElementById("liste-taches");
const elCompteur = document.getElementById("compteur");
const boutonsFiltre = document.querySelectorAll(".btn-filtre");

// Charge les tâches sauvegardées
function charger() {
  const donnees = localStorage.getItem(CLE_STOCKAGE);
  if (donnees) {
    taches = JSON.parse(donnees);
  }
}

// Sauvegarde les tâches
function sauvegarder() {
  localStorage.setItem(CLE_STOCKAGE, JSON.stringify(taches));
}

// Ajoute une tâche (refuse les tâches vides)
function ajouter(texte) {
  const propre = texte.trim();

  if (propre === "") {
    elErreur.textContent = "Veuillez écrire une tâche.";
    return;
  }

  elErreur.textContent = "";
  taches.push({ id: Date.now(), texte: propre, terminee: false });
  sauvegarder();
  afficher();
}

// Marque une tâche comme terminée ou non
function basculer(id) {
  const tache = taches.find(function (t) { return t.id === id; });
  tache.terminee = !tache.terminee;
  sauvegarder();
  afficher();
}

// Supprime une tâche
function supprimer(id) {
  taches = taches.filter(function (t) { return t.id !== id; });
  sauvegarder();
  afficher();
}

// Garde seulement les tâches selon le filtre
function tachesVisibles() {
  if (filtreActuel === "actives") {
    return taches.filter(function (t) { return !t.terminee; });
  }
  if (filtreActuel === "terminees") {
    return taches.filter(function (t) { return t.terminee; });
  }
  return taches;
}

// Affiche la liste et le compteur
function afficher() {
  elListe.innerHTML = "";

  tachesVisibles().forEach(function (tache) {
    const li = document.createElement("li");
    li.className = "tache" + (tache.terminee ? " terminee" : "");

    const caseACocher = document.createElement("input");
    caseACocher.type = "checkbox";
    caseACocher.id = "tache-" + tache.id;
    caseACocher.checked = tache.terminee;
    caseACocher.addEventListener("change", function () {
      basculer(tache.id);
    });

    const label = document.createElement("label");
    label.htmlFor = caseACocher.id;
    label.textContent = tache.texte;

    const boutonSuppr = document.createElement("button");
    boutonSuppr.type = "button";
    boutonSuppr.className = "btn-supprimer";
    boutonSuppr.textContent = "Supprimer";
    boutonSuppr.setAttribute("aria-label", "Supprimer la tâche " + tache.texte);
    boutonSuppr.addEventListener("click", function () {
      supprimer(tache.id);
    });

    li.appendChild(caseACocher);
    li.appendChild(label);
    li.appendChild(boutonSuppr);
    elListe.appendChild(li);
  });

  // Nombre de tâches restantes
  const restantes = taches.filter(function (t) { return !t.terminee; }).length;
  elCompteur.textContent = restantes + (restantes > 1 ? " tâches restantes" : " tâche restante");
}

// Événements (pas de onclick dans le HTML)
formulaire.addEventListener("submit", function (e) {
  e.preventDefault();
  ajouter(champ.value);
  champ.value = "";
  champ.focus();
});

boutonsFiltre.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    filtreActuel = bouton.dataset.filtre;
    boutonsFiltre.forEach(function (b) { b.classList.remove("actif"); });
    bouton.classList.add("actif");
    afficher();
  });
});

// Démarrage
charger();
afficher();