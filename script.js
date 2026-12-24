"use strict";

// Le mot defer dans le HTML permet de lire
// la page avant d'exécuter ce script.


/* ==========================================
   1. ANNÉE AUTOMATIQUE DU COPYRIGHT
   ========================================== */

// Récupérer l'emplacement de l'année dans le HTML.
const annee = document.getElementById("annee");

// Afficher automatiquement l'année en cours.
annee.textContent = new Date().getFullYear();


/* ==========================================
   2. MENU HAMBURGER SUR MOBILE ET TABLETTE
   ========================================== */

// Récupérer le bouton et le menu dans le HTML.
const boutonMenu = document.getElementById("bouton-menu");

const navigation = document.getElementById("navigation");

// Garde la même limite que dans style.css.
// 56rem correspond généralement à 896 pixels.
const petitEcran = window.matchMedia("(max-width: 56rem)");


// MODIFIE ICI pour changer le libellé
// lu quand le menu est fermé.
const texteOuvrir = "Ouvrir le menu";

// MODIFIE ICI pour changer le libellé
// lu quand le menu est ouvert.
const texteFermer = "Fermer le menu";


// Fonction qui ouvre ou ferme le menu.
function reglerMenu(ouvert) {

  // Le CSS utilise aria-expanded pour
  // afficher ou masquer les liens.

  boutonMenu.setAttribute(
    "aria-expanded",
    String(ouvert)
  );

  // Adapter le texte pour les lecteurs d'écran.

  boutonMenu.setAttribute(
    "aria-label",
    ouvert ? texteFermer : texteOuvrir
  );

}


// Adapter le menu à la taille de l'écran.
function adapterMenu() {

  // Sur ordinateur, les liens restent visibles
  // sans bouton hamburger.

  boutonMenu.hidden = !petitEcran.matches;

  // Fermer le menu mobile par défaut.
  reglerMenu(false);

}


// Vérifier la taille de l'écran au chargement.
adapterMenu();

// Réagir si la taille de l'écran change.
petitEcran.addEventListener("change", adapterMenu);


// Un clic ouvre le menu.
// Le clic suivant le ferme.

boutonMenu.addEventListener("click", () => {

  const ouvert =
    boutonMenu.getAttribute("aria-expanded") === "true";

  reglerMenu(!ouvert);

});


// Fermer automatiquement le menu
// lorsqu'un visiteur clique sur un lien.

navigation.addEventListener("click", (evenement) => {

  if (evenement.target.closest("a")) {

    reglerMenu(false);

  }

});


// Fermer le menu quand le visiteur
// clique ou déplace le focus ailleurs.

function fermerSiExterieur(evenement) {

  const cible = evenement.target;

  if (
    !navigation.contains(cible) &&
    !boutonMenu.contains(cible)
  ) {

    reglerMenu(false);

  }

}


// Détecter les clics en dehors du menu.
document.addEventListener(
  "click",
  fermerSiExterieur
);


// Détecter les déplacements au clavier.
document.addEventListener(
  "focusin",
  fermerSiExterieur
);


// Fermer le menu avec la touche Échap.
document.addEventListener("keydown", (evenement) => {

  const ouvert =
    boutonMenu.getAttribute("aria-expanded") === "true";

  if (evenement.key === "Escape" && ouvert) {

    reglerMenu(false);

    // Ramener le clavier au bouton du menu.
    boutonMenu.focus();

  }

});


/* ==========================================
   3. APPARITION PROGRESSIVE DES SECTIONS
   ========================================== */

// IntersectionObserver permet de détecter
// lorsqu'une section entre dans l'écran.

// Si le navigateur ne possède pas cette fonction,
// les sections restent normalement visibles.

if ("IntersectionObserver" in window) {

  // Créer un observateur.
  const observateur = new IntersectionObserver(

    (entrees) => {

      // Examiner chaque section détectée.
      for (const entree of entrees) {

        // Vérifier si la section est visible.
        if (entree.isIntersecting) {

          // Ajouter la classe qui active
          // l'animation définie dans le CSS.

          entree.target.classList.add("visible");

          // Arrêter d'observer cette section.
          // L'animation ne sera jouée qu'une fois.

          observateur.unobserve(entree.target);

        }

      }

    }

  );


  // Récupérer toutes les sections qui possèdent
  // la classe apparition dans le HTML.

  document.querySelectorAll(".apparition")
    .forEach((section) => {

      // Observer chaque section.
      observateur.observe(section);

    });

}


/* ==========================================
   4. BOUTON DE RETOUR EN HAUT
   ========================================== */

// Récupérer le bouton dans le HTML.
const retourHaut = document.getElementById("retour-haut");


// MODIFIE ICI pour changer la distance de
// défilement en pixels avant son apparition.
const seuilRetour = 400;


// Fonction qui affiche ou masque le bouton.
function actualiserRetour() {

  // Si le visiteur a parcouru moins de 400 pixels,
  // le bouton reste caché.

  retourHaut.hidden = window.scrollY < seuilRetour;

}


// Vérifier la position initiale du visiteur.
actualiserRetour();


// Vérifier la position pendant le défilement.
window.addEventListener(

  "scroll",

  actualiserRetour,

  { passive: true }

);


// Revenir en haut lorsque le visiteur
// clique sur le bouton.

retourHaut.addEventListener("click", () => {

  // Ramener la navigation au clavier vers le logo.

  document.querySelector(".marque").focus({

    preventScroll: true

  });

  // Le CSS gère le défilement doux selon
  // les préférences du visiteur.

  window.scrollTo({

    top: 0

  });

});