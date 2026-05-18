// ============================================================
// src/logic/moteurSongo.js
// MOTEUR DE JEU SONGO — Toutes les règles du jeu traditionnel.
//
// Le code est segmenté fonction par fonction pour que
// même un débutant puisse expliquer chaque étape.
// ============================================================


// ──────────────────────────────────────────
// FONCTION UTILITAIRE : Identifier les camps
// ──────────────────────────────────────────
// Retourne les bornes (min et max) du camp du joueur et de l'adversaire.
// Joueur 1 → Trous 0 à 6  |  Joueur 2 → Trous 7 à 13
function getCamps(joueur) {
  if (joueur === 1) {
    return {
      monCampMin: 0,   monCampMax: 6,
      advCampMin: 7,   advCampMax: 13,
    };
  }
  return {
    monCampMin: 7,   monCampMax: 13,
    advCampMin: 0,   advCampMax: 6,
  };
}


// ──────────────────────────────────────────
// FONCTION UTILITAIRE : Compter les graines dans un camp
// ──────────────────────────────────────────
// Additionne toutes les graines entre les index min et max (inclus).
function compterGrainesDansCamp(plateau, min, max) {
  let total = 0;
  for (let i = min; i <= max; i++) {
    total += plateau[i];
  }
  return total;
}


// ──────────────────────────────────────────
// ÉTAPE 1 : Vérifier l'obligation de nourrir
// ──────────────────────────────────────────
// Si l'adversaire a 0 graines, le joueur DOIT jouer un trou
// qui envoie au moins une graine chez l'adversaire.
// Retourne true si le coup est autorisé, false sinon.
function verifierObligationDeNourrir(plateau, indexDepart, joueur) {
  const { advCampMin, advCampMax } = getCamps(joueur);
  const grainesAdversaire = compterGrainesDansCamp(plateau, advCampMin, advCampMax);

  // Si l'adversaire a encore des graines, pas de contrainte
  if (grainesAdversaire > 0) return true;

  // L'adversaire est à sec → on vérifie que le coup le nourrit
  const grainesEnMain = plateau[indexDepart];
  const distance = joueur === 1
    ? (7 - indexDepart)    // Distance du trou vers le camp du joueur 2
    : (14 - indexDepart);  // Distance du trou vers le camp du joueur 1

  return grainesEnMain >= distance;
}


// ──────────────────────────────────────────
// ÉTAPE 2 : Distribuer les graines (la Semaille)
// ──────────────────────────────────────────
// On prend toutes les graines du trou de départ et on les
// distribue une par une dans le sens inverse des aiguilles
// d'une montre. On saute toujours le trou de départ.
// Retourne le plateau modifié et l'index de la dernière graine posée.
function distribuerGraines(plateau, indexDepart) {
  let nouveauPlateau = [...plateau];
  let grainesEnMain = nouveauPlateau[indexDepart];

  // On vide le trou de départ
  nouveauPlateau[indexDepart] = 0;
  let indexActuel = indexDepart;

  // On distribue graine par graine
  while (grainesEnMain > 0) {
    indexActuel = (indexActuel + 1) % 14;  // Avancer d'un trou (circulaire)
    if (indexActuel === indexDepart) continue; // Sauter le trou de départ
    nouveauPlateau[indexActuel] += 1;
    grainesEnMain -= 1;
  }

  return {
    plateau: nouveauPlateau,
    dernierIndex: indexActuel,
  };
}


// ──────────────────────────────────────────
// ÉTAPE 3 : Tenter la capture (la Rafale)
// ──────────────────────────────────────────
// En partant de la dernière graine posée, on remonte en arrière.
// On capture les trous adverses qui contiennent 2, 3 ou 4 graines.
// On s'arrête dès qu'un trou ne respecte pas la condition.
// Retourne le plateau après capture et le nombre de graines capturées.
function tenterCapture(plateau, dernierIndex, joueur) {
  const { advCampMin, advCampMax } = getCamps(joueur);
  let plateauApresCapture = [...plateau];
  let grainesCapturees = 0;
  let indexVerif = dernierIndex;

  while (
    indexVerif >= advCampMin &&
    indexVerif <= advCampMax &&
    (plateauApresCapture[indexVerif] >= 2 && plateauApresCapture[indexVerif] <= 4)
  ) {
    grainesCapturees += plateauApresCapture[indexVerif];
    plateauApresCapture[indexVerif] = 0;
    indexVerif -= 1;
    if (indexVerif < 0) indexVerif = 13; // Bouclage circulaire
  }

  return { plateauApresCapture, grainesCapturees };
}


// ──────────────────────────────────────────
// ÉTAPE 4 : Vérifier l'interdiction d'affamer
// ──────────────────────────────────────────
// Si la capture vide TOTALEMENT le camp adverse, elle est annulée.
// Les graines restent sur le plateau, rien n'est marqué.
// Retourne true si la capture est légale, false si elle affame.
function captureEstLegale(plateauApresCapture, grainesAdvAvant, joueur) {
  const { advCampMin, advCampMax } = getCamps(joueur);
  const grainesAdvApres = compterGrainesDansCamp(plateauApresCapture, advCampMin, advCampMax);

  // Si l'adversaire avait des graines AVANT et n'en a plus APRÈS → illégal
  if (grainesAdvApres === 0 && grainesAdvAvant > 0) return false;
  return true;
}


// ──────────────────────────────────────────
// ÉTAPE 5 : Vérifier la fin de partie par famine
// ──────────────────────────────────────────
// Si le joueur suivant n'a plus de graines et que le joueur
// actuel ne peut pas le nourrir, la partie se termine.
// Le joueur actuel ramasse toutes les graines de son camp.
function verifierFinParFamine(plateau, scores, joueur) {
  const { monCampMin, monCampMax, advCampMin, advCampMax } = getCamps(joueur);
  const prochainJoueur = joueur === 1 ? 2 : 1;

  // Le prochain joueur a-t-il des graines ?
  const prochainCampMin = prochainJoueur === 1 ? 0 : 7;
  const prochainCampMax = prochainJoueur === 1 ? 6 : 13;
  const grainesProchain = compterGrainesDansCamp(plateau, prochainCampMin, prochainCampMax);

  if (grainesProchain > 0) return { plateau, scores, partieFinie: false };

  // Le prochain est à sec → le joueur actuel peut-il le nourrir ?
  let peutNourrir = false;
  for (let i = monCampMin; i <= monCampMax; i++) {
    const distance = joueur === 1 ? (7 - i) : (14 - i);
    if (plateau[i] >= distance) {
      peutNourrir = true;
      break;
    }
  }

  if (peutNourrir) return { plateau, scores, partieFinie: false };

  // Impossible de nourrir → FIN DE PARTIE
  // Le joueur ramasse toutes les graines de son camp
  let nouveauPlateau = [...plateau];
  let nouveauxScores = [...scores];
  for (let i = monCampMin; i <= monCampMax; i++) {
    nouveauxScores[joueur - 1] += nouveauPlateau[i];
    nouveauPlateau[i] = 0;
  }

  return { plateau: nouveauPlateau, scores: nouveauxScores, partieFinie: true };
}


// ============================================================
// FONCTION PRINCIPALE : Jouer un coup complet
// ============================================================
// Orchestre les 5 étapes dans l'ordre.
// C'est la seule fonction exportée — elle appelle toutes les autres.
export const jouerCoupSongo = (plateauActuel, scoresActuels, indexDepart, joueurCourant) => {
  let plateau = [...plateauActuel];
  let scores = [...scoresActuels];
  const { advCampMin, advCampMax } = getCamps(joueurCourant);

  // ── ÉTAPE 1 : Obligation de nourrir ──
  if (!verifierObligationDeNourrir(plateau, indexDepart, joueurCourant)) {
    return { invalide: true };
  }

  // ── ÉTAPE 2 : Distribution (Semaille) ──
  const distribution = distribuerGraines(plateau, indexDepart);
  plateau = distribution.plateau;

  // ── ÉTAPE 3 : Tentative de capture (Rafale) ──
  const grainesAdvAvant = compterGrainesDansCamp(plateau, advCampMin, advCampMax);
  const capture = tenterCapture(plateau, distribution.dernierIndex, joueurCourant);

  // ── ÉTAPE 4 : Validation de la capture ──
  if (capture.grainesCapturees > 0 && captureEstLegale(capture.plateauApresCapture, grainesAdvAvant, joueurCourant)) {
    plateau = capture.plateauApresCapture;
    scores[joueurCourant - 1] += capture.grainesCapturees;
  }
  // Sinon : la capture est annulée, le plateau reste tel quel après distribution

  // ── ÉTAPE 5 : Vérification de fin par famine ──
  const finPartie = verifierFinParFamine(plateau, scores, joueurCourant);

  return {
    plateau: finPartie.plateau,
    scores: finPartie.scores,
    prochainTour: joueurCourant === 1 ? 2 : 1,
    invalide: false,
  };
};