// ---------- Menu hamburger ----------
const boutonMenu = document.getElementById("btn-menu");
const navigation = document.getElementById("navigation");

// Ouvre ou ferme le menu
function basculerMenu() {
  const ouvert = navigation.classList.toggle("ouvert");
  boutonMenu.setAttribute("aria-expanded", ouvert);
  boutonMenu.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
  boutonMenu.textContent = ouvert ? "✕" : "☰";
}

// Ferme le menu (utilisé après un clic sur un lien)
function fermerMenu() {
  navigation.classList.remove("ouvert");
  boutonMenu.setAttribute("aria-expanded", "false");
  boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
  boutonMenu.textContent = "☰";
}

boutonMenu.addEventListener("click", basculerMenu);

// Quand on clique sur un lien du menu, on le referme
navigation.querySelectorAll("a").forEach(function (lien) {
  lien.addEventListener("click", fermerMenu);
});

// ---------- Formulaire de réservation ----------
const formulaire = document.getElementById("formulaire-reservation");
const champNom = document.getElementById("nom");
const champDate = document.getElementById("date");
const champPersonnes = document.getElementById("personnes");
const erreurNom = document.getElementById("erreur-nom");
const erreurDate = document.getElementById("erreur-date");
const erreurPersonnes = document.getElementById("erreur-personnes");
const messageSucces = document.getElementById("message-succes");

// Empêche de choisir une date passée
const aujourdhui = new Date();
const dateMin = aujourdhui.getFullYear() + "-" +
  String(aujourdhui.getMonth() + 1).padStart(2, "0") + "-" +
  String(aujourdhui.getDate()).padStart(2, "0");
champDate.min = dateMin;

// Vérifie le nom : au moins 3 caractères
function verifierNom() {
  if (champNom.value.trim().length < 3) {
    erreurNom.textContent = "Le nom doit contenir au moins 3 caractères.";
    return false;
  }
  erreurNom.textContent = "";
  return true;
}

// Vérifie la date : obligatoire et pas dans le passé
function verifierDate() {
  if (champDate.value === "") {
    erreurDate.textContent = "Veuillez choisir une date.";
    return false;
  }
  if (champDate.value < dateMin) {
    erreurDate.textContent = "La date ne peut pas être dans le passé.";
    return false;
  }
  erreurDate.textContent = "";
  return true;
}

// Vérifie le nombre de personnes : entier entre 1 et 20
function verifierPersonnes() {
  const nombre = Number(champPersonnes.value);
  if (champPersonnes.value === "" || !Number.isInteger(nombre) || nombre < 1 || nombre > 20) {
    erreurPersonnes.textContent = "Entrez un nombre de personnes entre 1 et 20.";
    return false;
  }
  erreurPersonnes.textContent = "";
  return true;
}

// À l'envoi du formulaire
formulaire.addEventListener("submit", function (e) {
  e.preventDefault();
  messageSucces.textContent = "";

  // On exécute les 3 vérifications pour afficher toutes les erreurs
  const nomValide = verifierNom();
  const dateValide = verifierDate();
  const personnesValide = verifierPersonnes();

  if (nomValide && dateValide && personnesValide) {
    messageSucces.textContent = "Merci " + champNom.value.trim() +
      " ! Votre table pour " + champPersonnes.value + " personne(s) est réservée le " +
      champDate.value + ".";
    formulaire.reset();
  }
});