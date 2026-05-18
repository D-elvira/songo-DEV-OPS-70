// ============================================================
// src/logic/iaSongo.js
// IA DU SONGO — Intelligence Artificielle "Gourmande"
//
// Stratégie : Pour chaque trou jouable, on simule le coup
// et on évalue le résultat. L'IA choisit le coup qui :
//   1. Capture le plus de graines (priorité)
//   2. En cas d'égalité, distribue le plus de graines
//      chez l'adversaire (pour limiter les options)
// ============================================================

import { jouerCoupSongo } from './moteurSongo';


// ──────────────────────────────────────────
// Trouver les trous jouables pour un joueur
// ──────────────────────────────────────────
// Le joueur 2 (IA) contrôle les trous 7 à 13.
// Un trou est jouable s'il contient au moins 1 graine.
function getTrousJouables(plateau, joueur) {
  const min = joueur === 1 ? 0 : 7;
  const max = joueur === 1 ? 6 : 13;
  const jouables = [];

  for (let i = min; i <= max; i++) {
    if (plateau[i] > 0) jouables.push(i);
  }
  return jouables;
}


// ──────────────────────────────────────────
// Évaluer un coup : combien de graines on gagne ?
// ──────────────────────────────────────────
// Simule le coup avec le vrai moteur et retourne
// le nombre de graines capturées, ou -1 si invalide.
function evaluerCoup(plateau, scores, index, joueur) {
  const resultat = jouerCoupSongo(plateau, scores, index, joueur);

  if (resultat.invalide) return { score: -1, resultat: null };

  // Le gain = différence de score avant/après pour ce joueur
  const gain = resultat.scores[joueur - 1] - scores[joueur - 1];

  return { score: gain, resultat };
}


// ──────────────────────────────────────────
// FONCTION PRINCIPALE : Choisir le meilleur coup
// ──────────────────────────────────────────
// Parcourt tous les trous jouables, simule chaque coup,
// et retourne l'index du meilleur trou à jouer.
// Retourne -1 si aucun coup n'est possible.
export function choisirCoupIA(plateau, scores, joueur) {
  const trousJouables = getTrousJouables(plateau, joueur);

  if (trousJouables.length === 0) return -1;

  let meilleurIndex = trousJouables[0];
  let meilleurScore = -1;

  for (const index of trousJouables) {
    const evaluation = evaluerCoup(plateau, scores, index, joueur);

    // Coup invalide (ne nourrit pas l'adversaire) → on skip
    if (evaluation.score < 0) continue;

    // On préfère le coup qui capture le plus
    if (evaluation.score > meilleurScore) {
      meilleurScore = evaluation.score;
      meilleurIndex = index;
    }

    // En cas d'égalité de capture, on préfère le trou
    // avec le plus de graines (distribue plus largement)
    if (evaluation.score === meilleurScore && plateau[index] > plateau[meilleurIndex]) {
      meilleurIndex = index;
    }
  }

  return meilleurIndex;
}
