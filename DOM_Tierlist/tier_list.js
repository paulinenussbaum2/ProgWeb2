import { getNode, getNodes, forEach, on, delegateOn, swapNodes } from './dom.js';

// 1. On prépare nos raccourcis
const tmplItem = getNode('article.item', getNode('#item-template').content).cloneNode(true);
const form = getNode('#add-item-form'); // Correction : ajout du #
const inputName = getNode('#item-name');
const tierS = getNode('#tier-s');
const TIERS = ['S', 'A', 'B', 'C', 'D'];

// 2. On écoute la validation du formulaire
on('#add-item-form', 'submit', (formNode, event) => {

    // a) On empêche le rechargement de la page
    event.preventDefault();

    // b) On récupère le texte tapé
    const nomSaisi = inputName.value;

    // c) On fabrique une NOUVELLE carte
    const nouvelleCarte = tmplItem.cloneNode(true);

    // d) On modifie le texte de cette nouvelle carte
    const paragrapheNom = getNode('.item-name', nouvelleCarte);
    paragrapheNom.textContent = nomSaisi;

    // e) On ajoute notre nouvelle carte à la fin du Tier S
    tierS.appendChild(nouvelleCarte);

    // f) On vide le champ de texte
    inputName.value = '';
});

// --- 3. ACTIONS SUR LES CARTES (Délégation d'événements) ---

// On place le radar sur '#tiers'
// On cible uniquement les clics sur les enfants : 'button[data-action]'
delegateOn('#tiers', 'button[data-action]', 'click', (boutonClique, event) => {

    // a) On lit l'attribut data-action du bouton cliqué pour savoir quoi faire
    // (Ça vaudra "delete", "up", "down", etc.)
    const action = boutonClique.getAttribute('data-action');

    // b) TRÈS IMPORTANT : Le bouton cliqué est tout petit (c'est juste la poubelle).
    // Si on le supprime, on ne supprime que le bouton ! 
    // On doit donc remonter pour trouver la carte entière (<article class="item">).
    // .closest() remonte dans le HTML jusqu'à trouver le parent qui a la classe ".item".
    const carte = boutonClique.closest('.item');

    // c) On vérifie si le bouton cliqué est bien celui de suppression
    if (action === 'delete') {

        // La fonction confirm() affiche une boîte de dialogue native du navigateur.
        // Elle met l'exécution en pause et attend.
        // Si tu cliques sur "OK", elle renvoie la valeur 'true' (vrai).
        // Si tu cliques sur "Annuler", elle renvoie 'false' (faux).
        const utilisateurConfirme = confirm("Veux-tu vraiment supprimer cet élément ?");

        // Si c'est vrai (donc OK)
        if (utilisateurConfirme === true) {
            // .remove() est la commande de base pour effacer un élément HTML de la page
            carte.remove();
        }
        // Pas besoin de "else" : si c'est faux, le code s'arrête là et la carte reste intacte.
    }
    else if (action === 'up' || action === 'down') {

        // 1. Trouver dans quelle section (Tier) on se trouve actuellement
        const sectionActuelle = carte.closest('.tier');

        // 2. Lire la lettre de cette section (S, A, B, C ou D)
        // .dataset.tier est le raccourci JavaScript pour lire l'attribut HTML "data-tier"
        const categorieActuelle = sectionActuelle.dataset.tier;

        // 3. Trouver à quelle position (index) se trouve cette lettre dans notre liste TIERS
        // Ex: si on est en 'A', indexOf('A') nous donnera le chiffre 1
        const indexActuel = TIERS.indexOf(categorieActuelle);

        // 4. Calculer l'index d'arrivée
        let nouvelIndex;
        if (action === 'up') {
            nouvelIndex = indexActuel - 1; // On recule vers le 0 (vers le S)
        } else {
            nouvelIndex = indexActuel + 1; // On avance (vers le D)
        }

        // 5. Vérifier si le mouvement est possible
        // (pas plus petit que 0 pour le S, pas plus grand que 4 pour le D)
        if (nouvelIndex >= 0 && nouvelIndex < TIERS.length) {

            // 6. Récupérer la lettre de la catégorie d'arrivée
            const nouvelleCategorie = TIERS[nouvelIndex];

            // 7. Trouver le conteneur de destination exact sur la page web.
            // On utilise les accents graves ` (backticks) pour injecter notre variable dans le texte
            const selecteur = `section[data-tier="${nouvelleCategorie}"] .items`;
            const conteneurDestination = getNode(selecteur);

            // 8. Déplacer la carte !
            conteneurDestination.appendChild(carte);
        }
    }
    // --- NOUVEAU : Actions CHANGER L'ORDRE (Previous / Next) ---
    else if (action === 'previous' || action === 'next') {

        // 1. On prépare une boîte vide pour stocker le voisin avec qui on va faire l'échange
        let voisin = null;

        // 2. On regarde de quel côté on veut aller
        if (action === 'previous') {
            // On veut monter dans l'ordre, donc on cible la carte juste au-dessus.
            voisin = carte.previousElementSibling;
        } else if (action === 'next') {
            // On veut descendre dans l'ordre, donc on cible la carte juste en-dessous.
            voisin = carte.nextElementSibling;
        }

        // 3. On vérifie que le voisin existe !
        // Si la carte est déjà tout en haut, previousElementSibling donne "null" (rien).
        // Si elle est tout en bas, nextElementSibling donne "null".
        if (voisin !== null) {

            // 4. L'échange magique ! 
            // On utilise la fonction swapNodes créée par ton professeur dans dom.js
            swapNodes(carte, voisin);
        }
    }


});

