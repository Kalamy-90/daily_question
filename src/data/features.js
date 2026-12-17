import {
  Settings, Bell, Languages, Users, Edit3, CheckSquare, MessageCircle,
  Eye, BarChart2, RotateCcw, UserCheck, PlayCircle, FileText,
} from 'lucide-react';

export const icons = {
  config: Settings, mentions: Bell, language: Languages, team: Users,
  questions: Edit3, qcm: CheckSquare, answers: MessageCircle, live: Eye,
  ranking: BarChart2, scores: RotateCcw, moderation: UserCheck, test: PlayCircle, logs: FileText,
};

export const newTopics = ['qcm', 'live', 'scores'];

const fr = {
  config: {
    title: 'Configuration',
    summary: 'Configurez un salon, les horaires et bien plus encore.',
    intro: 'Dans Discord, lancez /config sur votre serveur. Dans le menu, choisissez le salon des questions. Ce seul réglage suffit pour démarrer avec les questions fournies par le bot.',
    details: [
      ['Salon des questions', 'Sélectionnez le salon où les membres joueront. Vérifiez que Daily Question peut y lire et envoyer des messages. Pour déplacer le quiz, revenez dans /config et changez de salon.'],
      ['Horaires et fréquence', 'Réglez le fuseau horaire et l’intervalle en heures, jours, semaines ou mois. Vous pouvez choisir le jour de la semaine ou du mois et prévoir plusieurs créneaux par jour, chacun avec son heure de publication et de résultats.'],
      ['Pause et reprise', 'Suspendez l’envoi automatique pendant une absence. Revenez dans /config pour reprendre les publications.'],
      ['Rôle à mentionner', 'Choisissez le rôle à prévenir à chaque publication.'],
      ['Réponses et mode strict', 'Choisissez le formulaire privé ou les messages publics. Avec le formulaire, le mode strict supprime les messages des joueurs pendant la question et les invite à utiliser le bouton.'],
      ['Résultats et confidentialité', 'Décidez si le récapitulatif doit montrer les réponses des participants et leurs temps de réaction. La bonne réponse et les gagnants sont annoncés à la fin.'],
      ['Barème des points', 'Par défaut, les trois premiers à répondre juste gagnent respectivement 5, 3 et 1 point. En mode fixe, vous décidez combien vaut une bonne réponse. Tous ceux qui répondent juste gagnent ce nombre de points, même après la troisième place.'],
      ['Récompenses', 'Pour chacune des trois premières places, choisissez un message ou un rôle Discord. Vous pouvez retirer les rôles automatiquement à l’annonce des résultats suivants, même en mode points fixes.'],
      ['Classement et podium', 'Activez ou désactivez le classement. Pour attribuer les rôles du podium général, corriger des points ou masquer les membres partis, ouvrez /gestion_classement.'],
      ['Accès des animateurs', 'Ajoutez ou retirez les personnes et les rôles autorisés à gérer le bot. Les animateurs peuvent gérer le quiz sans disposer des droits d’administration du serveur.'],
      ['Journal d’activité', 'Sélectionnez un salon de logs pour retrouver les modifications des réglages et les décisions de modération.'],
    ],
  },
  mentions: {
    title: 'Rôle à mentionner',
    summary: 'Choisissez un rôle à mentionner pour prévenir les joueurs à chaque nouvelle question.',
  },
  language: {
    title: 'Langue et aide',
    summary: 'Choisissez la langue du bot et des questions intégrées avec /langue. Ouvrez l’aide avec /aide.',
  },
  team: {
    title: 'Accès des animateurs',
    summary: 'Confiez le quiz à un membre ou à un rôle sans lui donner les droits d’administration du serveur.',
  },
  questions: {
    title: 'Questions personnalisées',
    summary: 'Créez vos propres questions et diffusez-les dans l’ordre ou au hasard.',
    intro: 'Daily Question inclut des questions de culture générale, d’histoire et de sciences. Vous pouvez commencer avec cette sélection ou créer vos propres questions avec /questions_perso.',
    details: [
      ['Créer et modifier', 'Préparez plusieurs questions texte ou QCM, puis enregistrez-les ensemble. Vous pouvez ensuite les modifier ou les supprimer.'],
      ['Réponses acceptées', 'Pour une question texte, séparez les variantes par des points-virgules. Le bot ignore les majuscules et les accents et reconnaît certains pluriels. Pour un QCM, saisissez un choix par ligne et indiquez la bonne réponse.'],
      ['Ordre de passage', 'Choisissez l’ordre séquentiel pour suivre un thème ou l’ordre aléatoire pour varier les sujets.'],
      ['Cycle', 'Consultez les questions déjà posées et celles qui restent. Réinitialisez le cycle pour rejouer votre sélection. Quand elle est épuisée, le bot peut reprendre les questions de la base générale.'],
    ],
  },
  qcm: {
    title: 'Choix multiples',
    summary: 'Proposez de 2 à 25 choix. Les joueurs peuvent changer de réponse jusqu’à la clôture du quiz.',
  },
  answers: {
    title: 'Modes de réponse',
    summary: 'Formulaire privé ou message public, les deux modes permettent de modifier sa réponse. Le bot retient l’heure du dernier envoi.',
  },
  live: {
    title: 'Réponses en direct',
    summary: 'Avec /voir_reponses, les administrateurs voient en privé les réponses et le temps de chaque joueur.',
  },
  ranking: {
    title: 'Classement et récompenses',
    summary: 'Suivez le classement par points et personnalisez les récompenses des trois premiers de chaque quiz.',
  },
  scores: {
    title: 'Gestion du classement',
    summary: 'Ajustez les scores, masquez les membres partis ou lancez une nouvelle saison.',
    intro: 'Utilisez /gestion_classement pour gérer les scores et le podium. Pour choisir entre les points fixes et le barème 5, 3 et 1, ouvrez /config.',
    details: [
      ['Correction des scores', 'Ajoutez ou retirez des points à un joueur, ou fixez directement son total. Vous pouvez préciser le motif. Le score ne descend jamais sous zéro.'],
      ['Rôles du podium', 'Choisissez un rôle pour chacune des trois premières places du classement général. Le bot réattribue ces rôles selon les scores après chaque quiz.'],
      ['Membres partis', 'Activez le masquage automatique pour que les joueurs qui ont quitté le serveur ne figurent plus dans le classement affiché.'],
      ['Nouvelle saison', 'La réinitialisation remet les scores à zéro. Vérifiez la demande de confirmation avant de valider. Pour rejouer vos questions en conservant les points, réinitialisez plutôt leur cycle via /questions_perso.'],
    ],
  },
  moderation: {
    title: 'Modération',
    summary: 'Invalidez une réponse avec ⚠️ ou excluez un joueur du quiz pour une durée limitée ou définitive.',
    intro: 'Les administrateurs peuvent intervenir sur une seule réponse ou limiter la participation d’un membre au jeu.',
    details: [
      ['Réponse invalide', 'En mode public, réagissez avec ⚠️ au message du joueur. Le bot supprime ce message, annule la réponse et empêche le joueur de répondre à nouveau à cette question.'],
      ['Exclusion du jeu', 'Avec /ban, indiquez le joueur et, si vous le souhaitez, le motif et la durée en jours. Sans durée, l’exclusion du quiz est permanente.'],
      ['Suivi et retour', 'Consultez les motifs et les dates de fin avec /listban. Utilisez /unban pour réintégrer un joueur.'],
    ],
  },
  test: {
    title: 'Question de test',
    summary: 'Lancez un test chronométré avec /test_question sans interrompre le quiz ni attribuer de points.',
  },
  logs: {
    title: 'Journal et alertes',
    summary: 'Suivez les actions des administrateurs et repérez les problèmes de salon ou de permissions.',
  },
};

const en = {
  config: {
    title: 'Configuration',
    summary: 'Set the quiz channel, schedule and more.',
    intro: 'Run /config on your Discord server. Choose a question channel from the menu. That is all you need to start with the built-in questions.',
    details: [
      ['Question channel', 'Select the channel where members will play. Check that Daily Question can read and send messages there. To move the quiz, return to /config and choose a different channel.'],
      ['Schedule and frequency', 'Set the time zone and the interval in hours, days, weeks or months. Pick a weekday or day of the month and schedule multiple time slots per day, each with its own question and results times.'],
      ['Pause and resume', 'Pause scheduled posts while you are away. Return to /config to resume them.'],
      ['Role to mention', 'Select the role to notify with each post.'],
      ['Answers and strict mode', 'Choose a private form or public messages. With strict mode enabled for private forms, the bot removes player messages while a question is open and directs players to the answer button.'],
      ['Results and privacy', 'Decide whether to show player answers and reaction times in the recap. The bot announces the correct answer and the winners when the question closes.'],
      ['Scoring', 'By default, the first three players to answer correctly earn 5, 3 and 1 point respectively. In fixed mode, you set the value of a correct answer. Everyone who gets it right earns that amount, even after third place.'],
      ['Rewards', 'Choose a message or Discord role for each of the top three places. You can have roles removed automatically when the next results are announced. These rewards also work with fixed points.'],
      ['Leaderboard and podium', 'Turn the leaderboard on or off. Use /manage_leaderboard to assign overall podium roles, adjust points or hide former members.'],
      ['Quiz hosts', 'Add or remove the people and roles allowed to manage the bot. Quiz hosts can manage the game without server admin permissions.'],
      ['Activity log', 'Select a log channel to track configuration changes and moderation actions.'],
    ],
  },
  mentions: {
    title: 'Role mentions',
    summary: 'Choose a role to mention when the bot posts a new question.',
  },
  language: {
    title: 'Language and help',
    summary: 'Set the language of the bot and built-in questions with /language. Open the help menu with /help.',
  },
  team: {
    title: 'Quiz hosts',
    summary: 'Let a member or role manage the quiz without giving them server admin permissions.',
  },
  questions: {
    title: 'Custom questions',
    summary: 'Write your own questions and publish them in order or at random.',
    intro: 'The bot includes general knowledge, history and science questions. Use the built-in selection or create your own with /custom_questions.',
    details: [
      ['Create and edit', 'Prepare several text or multiple-choice questions and save them together. You can edit or delete them later.'],
      ['Accepted answers', 'For text questions, separate alternatives with semicolons. The bot ignores case and accents and recognizes common plurals. For multiple choice, enter one option per line and specify the correct answer.'],
      ['Order', 'Choose sequential order for a series or random order for variety.'],
      ['Cycle', 'Track questions already asked and those remaining. Reset the cycle to play your selection again. When you run out, the bot can switch back to the built-in collection.'],
    ],
  },
  qcm: {
    title: 'Multiple choice',
    summary: 'Offer 2 to 25 choices. Players can change their selection until the question closes.',
  },
  answers: {
    title: 'Answer modes',
    summary: 'Players can edit a private form submission or a public answer. The last edit sets their response time.',
  },
  live: {
    title: 'Live answers',
    summary: 'Admins can use /view_responses to check answers and response times privately while the quiz runs.',
  },
  ranking: {
    title: 'Leaderboard and rewards',
    summary: 'Track scores on the leaderboard and customize rewards for the top three players in each quiz.',
  },
  scores: {
    title: 'Leaderboard settings',
    summary: 'Edit scores, hide former members or start a new season.',
    intro: 'Use /manage_leaderboard to manage scores and podium roles. To switch between fixed points and the 5, 3 and 1 point system, open /config.',
    details: [
      ['Score corrections', 'Add or subtract points, or set a player’s total directly. You can include a reason. Scores cannot fall below zero.'],
      ['Podium roles', 'Assign a role to each of the top three places on the overall leaderboard. The bot updates these roles after each quiz based on total scores.'],
      ['Former members', 'Enable automatic hiding to keep people who have left the server off the visible leaderboard.'],
      ['New season', 'Resetting the leaderboard returns scores to zero. Review the confirmation before proceeding. To replay questions while keeping scores, reset the question cycle with /custom_questions instead.'],
    ],
  },
  moderation: {
    title: 'Moderation',
    summary: 'React with ⚠️ to reject an answer or ban a player from the quiz temporarily or permanently.',
    intro: 'Admins can act on one answer or restrict a member’s participation in the game.',
    details: [
      ['Invalid answer', 'In public mode, react to a player’s message with ⚠️. The bot deletes the message, cancels the answer and prevents the player from answering that question again.'],
      ['Quiz ban', 'Use /ban to exclude a player from the quiz. You can specify a reason and a duration in days. Leaving the duration blank makes the ban permanent.'],
      ['Review and restore', 'Use /banlist to review reasons and end dates. Run /unban to let a player take part again.'],
    ],
  },
  test: {
    title: 'Test question',
    summary: 'Use /test_question for a timed test without awarding points or interrupting the quiz. You can cancel it at any time.',
  },
  logs: {
    title: 'Logs and alerts',
    summary: 'Review admin actions and spot missing channels or permissions.',
  },
};

export const topics = { fr, en };
