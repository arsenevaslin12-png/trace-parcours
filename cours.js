'use strict';
// Parcours Trace : IA, outils no-code, code concret, business et opsec défensif.
// Même structure et tirages aléatoires que Trace IA.
function parcours(seed) {
  let n = seed >>> 0;
  const rand = (min, max) => { n = (Math.imul(n, 1664525) + 1013904223) >>> 0; return min + Math.floor(n / 4294967296 * (max - min + 1)); };
  const chapitres = [];
  function lecon(titre, but, fiche, exemple, rappel, cases) {
    const group = chapitres.length;
    chapitres.push({
      titre, but, fiche, exemple, rappel,
      cases: cases.map(([q, a, why, box, strict = false], i) => ({
        id: 8 * group + i,
        q,
        answers: String(a).split('|'),
        why,
        box,
        strict,
        numeric: typeof a === 'number'
      }))
    });
  }

  // 1. IA utile & prompts pro
  const a = rand(2, 6), b = rand(2, 5), c = rand(2, 4), d = rand(4, 8);
  lecon('Piloter une IA comme un pro', 'Passer de ChatGPT pour les devoirs à des consignes fiables pour de vrais projets.',
    'Un bon prompt contient quatre éléments : la tâche (verbe clair), le contexte (situation et public), les contraintes (ce qui est interdit ou limité) et le format de sortie (tableau, JSON, 3 lignes). Plus la consigne est précise, moins le modèle invente.',
    '« À partir de ces notes, résume l’offre en 3 lignes pour un artisan. Écris “absent” si le prix manque. »',
    'Repère le verbe de tâche, la contrainte de longueur et la règle en cas d’information manquante.', [
      ['Recopie le verbe qui indique la tâche dans cette consigne.', 'résume', '« Résume » dit exactement quoi faire.', 'Résume ce devis en cinq mots.'],
      ['Quel format de sortie est exigé ?', 'tableau|un tableau', 'Le format permet de contrôler la réponse immédiatement.', 'Compare ces 3 outils dans un tableau à deux colonnes.'],
      ['Le document ne donne aucun tarif. Quel mot exact faut-il répondre ?', 'absent', 'Une règle explicite évite que l’IA invente un prix.', 'Donne le tarif en euros. S’il manque, écris « absent ».'],
      ['Quel élément manque à « Fais-moi un super site » ? Réponds en un mot : contexte ou style.', 'contexte', 'Sans contexte (pour qui, quel objectif, quel contenu), l’IA devine tout.'],
      ['Une réponse fait ' + (a + b) + ' lignes. Combien faut-il en retirer pour en garder ' + a + ' ?', b, 'On vérifie une contrainte de longueur par un calcul simple.'],
      ['Combien de mots au maximum cette sortie peut-elle contenir ?', c * d, 'On multiplie le nombre de titres par la limite de mots par titre.', 'Écris ' + c + ' accroches de ' + d + ' mots maximum chacune.'],
      ['Quel champ obligatoire manque à ce JSON ? Recopie son nom.', 'prix', 'Une API rejette une réponse si un champ requis manque.', 'Champs requis → offre, prix\nSortie → {"offre":"Vitrine"}'],
      ['On exige un seul mot en minuscules. Réécris proprement cette réponse.', 'valide', 'On retire la phrase autour, la ponctuation et les majuscules.', 'Le test est VALIDE !', true]
    ]);

  // 2. Contexte, hallucinations & fiabilité
  const n1 = rand(4, 9), n2 = rand(2, 6), n3 = rand(2, 5);
  lecon('Fiabiliser un agent IA', 'Éviter les inventions et garder une mémoire propre quand tu construis un agent.',
    'Un modèle de langage prédit la suite la plus probable morceau par morceau (tokens). Il ne vérifie pas automatiquement la vérité. Sa fenêtre de contexte a une taille limitée : quand une discussion devient trop longue, il oublie des consignes. Une affirmation doit toujours être prouvée par une source.',
    'Client → « Vous êtes ouverts le dimanche ? »\nSans fiche d’horaires fournie, l’agent risque d’inventer « Oui, de 9 h à 18 h ».',
    'Ton assuré ≠ preuve. Sépare toujours un fait sourcé d’une invention.', [
      ['Comment appelle-t-on une information inventée mais dite avec assurance ?', 'hallucination|une hallucination', 'Le modèle écrit ce qui sonne plausible, pas forcément ce qui est vrai.'],
      ['Comment appelle-t-on les petits morceaux de texte lus par le modèle ?', 'tokens|token|jetons|jeton', 'Chaque mot ou bout de mot occupe des tokens dans le contexte.'],
      ['Quel mot complète « fenêtre de … » pour la mémoire active du modèle ?', 'contexte', 'La fenêtre de contexte contient les consignes, l’historique et les fichiers lus.'],
      ['Combien de tokens restent pour la réponse ?', n2 * 100, 'On soustrait les tokens déjà utilisés de la limite totale.', 'Limite → ' + ((n1 + n2) * 100) + ' tokens\nConsigne → ' + n1 * 100 + ' tokens'],
      ['Quelle est la taille totale de cet échange en tokens ?', 10 * (n1 + n2 + n3), 'L’historique, la question et la réponse s’additionnent.', 'Historique → ' + 10 * n1 + '\nQuestion → ' + 10 * n3 + '\nRéponse → ' + 10 * n2],
      ['La source dit « Fermé le lundi ». L’IA écrit « Ouvert le lundi ». C’est vrai ou faux ?', 'faux', 'Elle contredit directement le document de référence.'],
      ['Un prospect te cite une étude introuvable générée par IA. Premier geste : croire ou vérifier ?', 'vérifier', 'Deux IA peuvent inventer la même fausse source. Seule la source réelle compte.'],
      ['Tu changes complètement de projet. Vaut-il mieux continuer ou ouvrir un nouveau chat ? (continuer / nouveau)', 'nouveau', 'Un contexte neuf évite de mélanger les anciennes consignes.']
    ]);

  // 3. No-Code, workflows & API
  const req = rand(10, 40), err = rand(2, 7);
  lecon('No-Code, API & JSON', 'Construire des automatisations utiles sans avoir besoin de tout coder à la main.',
    'Un agent no-code (n8n, Make, Zapier) relie trois briques : un déclencheur (formulaire, mail, webhook, horaire), une logique (filtre, IA, calcul) et une action (envoyer un brouillon, créer une fiche client). Les outils communiquent par API en s’échangeant du JSON (paires clé / valeur).',
    'Formulaire rempli → webhook reçu → IA trie l’urgence → fiche créée dans Notion.',
    'Identifie le déclencheur, lis les clés JSON exactement, et teste chaque brique séparément.', [
      ['Comment appelle-t-on l’événement qui lance un workflow ?', 'déclencheur|trigger|un déclencheur|le déclencheur', 'Sans déclencheur, l’automatisation reste en attente.'],
      ['Quel format texte léger (clé / valeur) utilisent la plupart des API ?', 'json', 'Savoir lire du JSON débloque quasiment tous les outils no-code.'],
      ['Quelle valeur correspond à la clé "statut" ?', 'urgent', 'On lit simplement la valeur placée après les deux-points.', '{"client":"Atelier","statut":"urgent"}'],
      ['Combien de requêtes ont réussi ?', req - err, 'On retire les erreurs du nombre total de requêtes envoyées.', 'Total → ' + req + ' requêtes\nErreurs → ' + err],
      ['Un webhook envoie des données automatiquement quand un client remplit un formulaire. Est-ce un déclencheur ? (oui / non)', 'oui', 'Le webhook déclenche le scénario en temps réel.'],
      ['Quel mot désigne l’interface qui permet à deux applis de dialoguer ?', 'api|une api', 'Une API expose des routes précises pour lire ou envoyer des données.'],
      ['Pour tester un nouveau workflow client, vaut-il mieux utiliser des données réelles ou factices ?', 'factices|fictives|test', 'On teste toujours sur de fausses données avant d’exposer des clients réels.'],
      ['En JSON, quel caractère entoure les noms de clés comme "nom" ?', 'guillemets|guillemet|"', 'Le JSON exige des guillemets doubles autour des clés.']
    ]);

  // 4. Gagner avant de dépenser
  const prix = rand(3, 8) * 100, cout = rand(15, 60), nbClients = rand(2, 5);
  const heures = rand(4, 10);
  lecon('Gagner avant de dépenser', 'Construire une offre d’agent IA rentable avec 0 € de frais fixes au départ.',
    'Ne paie jamais des abonnements chers avant d’avoir un client qui paie. Construis une petite démo avec des outils gratuits qui résout un vrai problème coûteux en temps. Ta marge réelle est ce que tu encaisses moins tous tes coûts (outils, frais, temps passé).',
    'Faible : « Je vends des workflows n8n. »\nFort : « Je réponds et trie vos demandes clients en 2 minutes. »',
    'Marge = prix vendu − coûts. Taux horaire = marge ÷ heures passées.', [
      ['Quelle est ta marge nette sur cette vente en euros ?', prix - cout, 'On retire les coûts réels du prix facturé.', 'Prix vendu → ' + prix + ' €\nCoûts outils → ' + cout + ' €'],
      ['Combien gagnes-tu au total sur ce mois ?', nbClients * prix, 'On multiplie le nombre de clients par le prix de l’offre.', nbClients + ' clients\nOffre → ' + prix + ' €'],
      ['Quel est ton revenu brut par heure de travail (arrondi si besoin) ?', Math.floor(prix / heures), 'On divise le prix par le nombre d’heures passées.', 'Prix → ' + prix + ' €\nTemps passé → ' + heures + ' h'],
      ['Tu as 0 client. Faut-il prendre des abonnements payants ou utiliser le gratuit pour la démo ? (payants / gratuit)', 'gratuit', 'Valide d’abord qu’un client paie avant d’ouvrir le portefeuille.'],
      ['Un client achète surtout un outil technique ou un résultat concret ? Réponds en un mot.', 'résultat|un résultat|gain', 'Un commerçant achète du temps gagné ou des ventes en plus, pas de la technique.'],
      ['Si une mission te coûte 200 € d’outils et se vend 180 €, est-elle rentable ? (oui / non)', 'non', 'Vendre moins cher que tes coûts te fait perdre de l’argent à chaque client.'],
      ['Pour prouver que ton agent marche, quel livrable court montre sa valeur immédiatement ?', 'démo|une démo|prototype', 'Une démo simple de 60 secondes convainc mieux qu’un long discours.'],
      ['Quel mot désigne une personne ou entreprise susceptible d’acheter ton service ?', 'prospect|un prospect|lead', 'Un prospect devient client une fois l’offre acceptée et payée.']
    ]);

  // 5. Prix, périmètre & prospection sérieuse
  const base = rand(3, 6) * 100, opt = rand(1, 3) * 50, langs = rand(2, 4);
  lecon('Cadrer une offre & vendre', 'Éviter de bosser à perte et transformer un premier contact en client clair.',
    'Une offre sérieuse précise toujours quatre choses : ce qui est inclus, ce qui est en option, le délai de livraison et le prix fixe. Si un client ajoute des fonctionnalités en cours de route, tu les chiffres en option au lieu de les offrir.',
    'Socle site vitrine : ' + base + ' € · Option réservation : +' + opt + ' € · Délai : 7 jours.',
    'Calcule toujours le total = socle + options avant d’annoncer le prix.', [
      ['Quel est le prix total de cette offre avec l’option ?', base + opt, 'On additionne le socle et l’option demandée.', 'Socle → ' + base + ' €\nOption réservation → ' + opt + ' €'],
      ['Combien coûte l’option langues au total ?', langs * 60, 'On multiplie le nombre de langues supplémentaires par 60 €.', langs + ' langues × 60 €'],
      ['Un prospect demande un espace client non prévu au devis initial. Tu le fais gratuitement ou en option ?', 'option|en option', 'Cadrer le périmètre protège ton temps et crédibilise ton prix.'],
      ['Quel mot désigne le document écrit qui détaille le prix et ce qui est inclus ?', 'devis|un devis', 'Un devis clair évite les malentendus avant de commencer.'],
      ['Un client ne répond pas à ton message de suivi. Tu envoies 10 messages d’affilée ou une relance sobre ? (spam / relance)', 'relance|une relance', 'Une relance courte et respectueuse garde une image pro.'],
      ['Vaut-il mieux un prix fixe par livrable ou un prix flou « on verra » ? (fixe / flou)', 'fixe', 'Un prix clair rassure le client et évite les négociations pénibles.'],
      ['Quelle preuve rapide rassure un prospect avant de payer : une étude de cas ou une promesse vague ?', 'étude|cas|preuve', 'Des faits vérifiables valent mieux que des slogans.'],
      ['Combien de lignes vaut-il mieux viser pour un premier message de prospection efficace ? (nombre)', 5, 'Court, personnalisé, orienté résultat : 3 à 5 lignes max.']
    ]);

  // 6. Opsec & OSINT défensif
  const mdp = rand(12, 20);
  lecon('Opsec & OSINT défensif', 'Se protéger avant de vendre, vérifier un interlocuteur et éviter les fuites.',
    'L’opsec (sécurité opérationnelle) consiste à limiter ce qu’on expose : un mot de passe unique par compte dans un gestionnaire, 2FA activée par appli, séparation perso/pro. L’OSINT légal consiste à vérifier des infos publiques (site, mentions légales, avis) avant de travailler avec quelqu’un. Ne publie jamais de clé API ni de donnée privée.',
    'Offre reçue → vérifier le site officiel, les mentions légales et ne jamais avancer d’argent.',
    'Zéro réutilisation de mot de passe, zéro secret dans un dépôt ou une capture.', [
      ['Comment appelle-t-on la double authentification (sigle en 3 caractères) ?', '2fa|mfa|a2f', 'Même si un mot de passe fuit, la 2FA bloque l’accès.'],
      ['Quelle méthode est plus sûre pour la 2FA : appli d’authentification ou SMS ?', 'appli|application', 'Un code SMS peut être intercepté plus facilement qu’une appli dédiée.'],
      ['Une « mission » demande de payer des frais ou d’installer un .exe inconnu. Vraie opportunité ou arnaque ?', 'arnaque|une arnaque', 'Un vrai client paie pour ton travail, il ne te demande jamais d’avancer d’argent.'],
      ['Quel fichier Git empêche d’envoyer par erreur un .env contenant des clés ?', '.gitignore|gitignore', 'Ajoute toujours les fichiers de secrets dans .gitignore avant git add.'],
      ['Faut-il utiliser le même mot de passe pour Gmail et pour tes tests clients ? (oui / non)', 'non', 'Si un service fuit, tous tes autres comptes seraient exposés.'],
      ['Avant d’envoyer une capture d’écran d’une démo, quelle info sensible dois-tu masquer : la couleur ou les clés API ?', 'clés|clés api|api|clé', 'Une clé API exposée peut être utilisée et facturée en quelques minutes.'],
      ['Un mot de passe fort stocké dans un gestionnaire doit avoir au moins combien de caractères ici ?', mdp, 'Plus il est long et aléatoire, plus il résiste aux attaques.', 'Consigne → minimum ' + mdp + ' caractères uniques.'],
      ['Quel terme désigne la recherche d’infos à partir de sources publiques légales ?', 'osint', 'Open Source Intelligence : vérifier une entreprise, un domaine ou une source publique.']
    ]);

  return chapitres;
}
