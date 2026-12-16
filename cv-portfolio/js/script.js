// ---------- Mode sombre / clair ----------
const boutonTheme = document.getElementById("btn-theme");
const CLE_THEME = "theme-cv";

// Applique le thème choisi et met à jour le bouton
function appliquerTheme(sombre) {
  document.body.classList.toggle("sombre", sombre);
  boutonTheme.textContent = sombre ? "☀️" : "🌙";
  boutonTheme.setAttribute(
    "aria-label",
    sombre ? "Activer le mode clair" : "Activer le mode sombre"
  );
}

// Recharge le thème sauvegardé (si le navigateur le permet)
try {
  appliquerTheme(localStorage.getItem(CLE_THEME) === "sombre");
} catch (erreur) {
  appliquerTheme(false);
}

boutonTheme.addEventListener("click", function () {
  const sombre = !document.body.classList.contains("sombre");
  appliquerTheme(sombre);
  try {
    localStorage.setItem(CLE_THEME, sombre ? "sombre" : "clair");
  } catch (erreur) {
    // Stockage indisponible : on ignore, le thème marche quand même
  }
});

// ---------- Bouton retour en haut ----------
const boutonHaut = document.getElementById("btn-haut");

// Le bouton apparaît quand on a défilé de plus de 300 px
window.addEventListener("scroll", function () {
  boutonHaut.classList.toggle("visible", window.scrollY > 300);
});

boutonHaut.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- Compétences animées ----------
const niveaux = document.querySelectorAll(".niveau");

// Remplit la barre selon la valeur de data-niveau
function remplirBarre(barre) {
  barre.style.width = barre.dataset.niveau + "%";
}

// Les barres se remplissent quand la section devient visible
const observateur = new IntersectionObserver(function (entrees) {
  entrees.forEach(function (entree) {
    if (entree.isIntersecting) {
      remplirBarre(entree.target);
      observateur.unobserve(entree.target);
    }
  });
}, { threshold: 0.5 });

niveaux.forEach(function (barre) {
  observateur.observe(barre);
});

// ---------- Formulaire de contact ----------
const formulaire = document.getElementById("formulaire-contact");
const champNom = document.getElementById("nom");
const champEmail = document.getElementById("email");
const champMessage = document.getElementById("message");
const erreurNom = document.getElementById("erreur-nom");
const erreurEmail = document.getElementById("erreur-email");
const erreurMessage = document.getElementById("erreur-message");
const messageSucces = document.getElementById("message-succes");

// Nom : au moins 3 caractères
function verifierNom() {
  if (champNom.value.trim().length < 3) {
    erreurNom.textContent = "Le nom doit contenir au moins 3 caractères.";
    return false;
  }
  erreurNom.textContent = "";
  return true;
}

// Email : format simple nom@domaine.ext
function verifierEmail() {
  const modele = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!modele.test(champEmail.value.trim())) {
    erreurEmail.textContent = "Entrez une adresse email valide.";
    return false;
  }
  erreurEmail.textContent = "";
  return true;
}

// Message : au moins 10 caractères
function verifierMessage() {
  if (champMessage.value.trim().length < 10) {
    erreurMessage.textContent = "Le message doit contenir au moins 10 caractères.";
    return false;
  }
  erreurMessage.textContent = "";
  return true;
}

formulaire.addEventListener("submit", function (e) {
  e.preventDefault();
  messageSucces.textContent = "";

  // On exécute les 3 vérifications pour afficher toutes les erreurs
  const nomValide = verifierNom();
  const emailValide = verifierEmail();
  const messageValide = verifierMessage();

  if (nomValide && emailValide && messageValide) {
    messageSucces.textContent = "Merci " + champNom.value.trim() +
      ", votre message a bien été envoyé.";
    formulaire.reset();
  }
});