// Les trois coups possibles
const COUPS = ["pierre", "feuille", "ciseaux"];

// Chaque coup bat un autre coup
const BAT = {
  pierre: "ciseaux",
  feuille: "pierre",
  ciseaux: "feuille"
};

// Scores
let scoreJoueur = 0;
let scoreOrdi = 0;

// Éléments de la page
const boutonsChoix = document.querySelectorAll(".btn-choix");
const elScoreJoueur = document.getElementById("score-joueur");
const elScoreOrdi = document.getElementById("score-ordi");
const elMessage = document.getElementById("message");
const elDetail = document.getElementById("detail");
const boutonReset = document.getElementById("btn-reset");

// L'ordinateur choisit au hasard
function choixOrdinateur() {
  const index = Math.floor(Math.random() * COUPS.length);
  return COUPS[index];
}

// Détermine le résultat d'une manche
function jouerManche(choixJoueur) {
  const choixOrdi = choixOrdinateur();
  let resultat;

  if (choixJoueur === choixOrdi) {
    resultat = "egalite";
  } else if (BAT[choixJoueur] === choixOrdi) {
    resultat = "gagne";
    scoreJoueur++;
  } else {
    resultat = "perdu";
    scoreOrdi++;
  }

  afficherResultat(resultat, choixJoueur, choixOrdi);
}

// Met à jour l'affichage
function afficherResultat(resultat, choixJoueur, choixOrdi) {
  const textes = {
    gagne: "Gagné ! 🎉",
    perdu: "Perdu ! 😢",
    egalite: "Égalité !"
  };

  elMessage.textContent = textes[resultat];
  elMessage.className = resultat;
  elDetail.textContent = "Tu as joué " + choixJoueur + ", l'ordinateur a joué " + choixOrdi + ".";
  elScoreJoueur.textContent = scoreJoueur;
  elScoreOrdi.textContent = scoreOrdi;
}

// Remet tout à zéro
function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  elScoreJoueur.textContent = 0;
  elScoreOrdi.textContent = 0;
  elMessage.textContent = "À toi de jouer !";
  elMessage.className = "";
  elDetail.textContent = "";
}

// Événements (pas de onclick dans le HTML)
boutonsChoix.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    jouerManche(bouton.dataset.choix);
  });
});

boutonReset.addEventListener("click", reinitialiser);