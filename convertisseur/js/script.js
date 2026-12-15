// Crée une unité "linéaire" : on la convertit vers/depuis l'unité de base
function lineaire(facteur) {
  return {
    versBase: function (v) { return v * facteur; },
    depuisBase: function (v) { return v / facteur; }
  };
}

// Catégories et unités (l'unité de base est le mètre, le gramme, le °C)
const CATEGORIES = {
  longueur: {
    nom: "Longueur",
    unites: {
      km: { nom: "Kilomètre (km)", ...lineaire(1000) },
      m: { nom: "Mètre (m)", ...lineaire(1) },
      cm: { nom: "Centimètre (cm)", ...lineaire(0.01) },
      mm: { nom: "Millimètre (mm)", ...lineaire(0.001) },
      mi: { nom: "Mile (mi)", ...lineaire(1609.344) }
    }
  },
  masse: {
    nom: "Masse",
    unites: {
      kg: { nom: "Kilogramme (kg)", ...lineaire(1000) },
      g: { nom: "Gramme (g)", ...lineaire(1) },
      mg: { nom: "Milligramme (mg)", ...lineaire(0.001) },
      lb: { nom: "Livre (lb)", ...lineaire(453.592) }
    }
  },
  temperature: {
    nom: "Température",
    unites: {
      c: {
        nom: "Celsius (°C)",
        versBase: function (v) { return v; },
        depuisBase: function (v) { return v; }
      },
      f: {
        nom: "Fahrenheit (°F)",
        versBase: function (v) { return (v - 32) * 5 / 9; },
        depuisBase: function (v) { return v * 9 / 5 + 32; }
      },
      k: {
        nom: "Kelvin (K)",
        versBase: function (v) { return v - 273.15; },
        depuisBase: function (v) { return v + 273.15; }
      }
    }
  }
};

// Éléments de la page
const elCategorie = document.getElementById("categorie");
const elValeur = document.getElementById("valeur");
const elDepart = document.getElementById("depart");
const elArrivee = document.getElementById("arrivee");
const elErreur = document.getElementById("erreur");
const elResultat = document.getElementById("resultat");
const boutonInverser = document.getElementById("btn-inverser");
const formulaire = document.getElementById("formulaire");

// Remplit la liste des catégories
function remplirCategories() {
  for (const cle in CATEGORIES) {
    const option = document.createElement("option");
    option.value = cle;
    option.textContent = CATEGORIES[cle].nom;
    elCategorie.appendChild(option);
  }
}

// Remplit les deux listes d'unités selon la catégorie choisie
function remplirUnites() {
  const unites = CATEGORIES[elCategorie.value].unites;
  elDepart.innerHTML = "";
  elArrivee.innerHTML = "";

  for (const cle in unites) {
    elDepart.appendChild(new Option(unites[cle].nom, cle));
    elArrivee.appendChild(new Option(unites[cle].nom, cle));
  }

  // Par défaut, l'unité d'arrivée est la 2e de la liste
  elArrivee.selectedIndex = 1;
}

// Effectue la conversion et affiche le résultat
function convertir() {
  const texte = elValeur.value.trim().replace(",", ".");

  elErreur.textContent = "";
  elResultat.textContent = "";

  if (texte === "") {
    elErreur.textContent = "Veuillez saisir une valeur.";
    return;
  }

  const valeur = Number(texte);
  if (!isFinite(valeur)) {
    elErreur.textContent = "La valeur doit être un nombre.";
    return;
  }

  const unites = CATEGORIES[elCategorie.value].unites;
  const uniteDepart = unites[elDepart.value];
  const uniteArrivee = unites[elArrivee.value];

  const enBase = uniteDepart.versBase(valeur);
  const resultat = uniteArrivee.depuisBase(enBase);

  // Arrondi à 4 décimales et format lisible
  const resultatLisible = resultat.toLocaleString("fr-FR", {
    maximumFractionDigits: 4
  });

  elResultat.textContent = valeur.toLocaleString("fr-FR") + " " + uniteDepart.nom +
    " = " + resultatLisible + " " + uniteArrivee.nom;
}

// Échange l'unité de départ et l'unité d'arrivée
function inverser() {
  const temp = elDepart.value;
  elDepart.value = elArrivee.value;
  elArrivee.value = temp;
  convertir();
}

// Événements (pas de onclick dans le HTML)
elCategorie.addEventListener("change", function () {
  remplirUnites();
  convertir();
});
elValeur.addEventListener("input", convertir);
elDepart.addEventListener("change", convertir);
elArrivee.addEventListener("change", convertir);
boutonInverser.addEventListener("click", inverser);
formulaire.addEventListener("submit", function (e) {
  e.preventDefault();
});

// Démarrage
remplirCategories();
remplirUnites();