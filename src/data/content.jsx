export const commandsData = {
  fr: {
    players: [
      ['/aide', 'Consulter les commandes et comprendre comment fonctionne le bot.', 'language'],
      ['/classement', 'Voir le top 10, votre rang et vos points.', 'ranking'],
      ['/soutenir', 'Découvrir comment soutenir le bot.'],
    ],
    admins: [
      ['/config', 'Configurer le salon, les horaires, le rôle à mentionner, le barème et bien plus encore.', 'config'],
      ['/test_question <delai>', 'Tester le quiz sans attribuer de points. Indiquez la durée en secondes.', 'test'],
      ['/voir_reponses', 'Consulter en privé les réponses et les temps de réponse.', 'live'],
      ['/questions_perso', 'Gérer vos questions et leur cycle.', 'questions'],
      ['/gestion_classement', 'Ajuster les scores, attribuer les rôles du podium ou remettre les points à zéro.', 'scores'],
      ['/ban · /unban · /listban', 'Exclure un joueur, le réintégrer ou voir les exclusions.', 'moderation'],
      ['/langue', 'Choisir le français ou l’anglais.', 'language'],
    ],
  },
  en: {
    players: [
      ['/help', 'Browse the commands and learn how the bot works.', 'language'],
      ['/leaderboard', 'See the top ten, your rank and your score.', 'ranking'],
      ['/support', 'Find out how to support the bot.'],
    ],
    admins: [
      ['/config', 'Set the quiz channel, schedule, role mentions, scoring and more.', 'config'],
      ['/test_question <delay>', 'Run an unscored test. Set the duration in seconds.', 'test'],
      ['/view_responses', 'Privately review answers and response times.', 'live'],
      ['/custom_questions', 'Manage your questions and their cycle.', 'questions'],
      ['/manage_leaderboard', 'Edit scores, assign podium roles or reset the leaderboard.', 'scores'],
      ['/ban · /unban · /banlist', 'Ban or unban a player, or view the ban list.', 'moderation'],
      ['/language', 'Choose English or French.', 'language'],
    ],
  },
};

export const steps = {
  fr: [
    ['Invitez le bot', 'Cliquez sur « Ajouter à Discord » et choisissez votre serveur.'],
    ['Choisissez le salon', 'Dans /config, sélectionnez le salon des questions. Le bot se charge du reste.'],
    ['Personnalisez le quiz', 'Si vous le souhaitez, ajustez les horaires, le rôle à mentionner, les réponses, les récompenses et bien plus encore.'],
  ],
  en: [
    ['Invite the bot', 'Click “Add to Discord” and choose your server.'],
    ['Choose a channel', 'Select your question channel in /config. The bot takes it from there.'],
    ['Customize your quiz', 'If you like, adjust the schedule, role mentions, answer mode, rewards and much more.'],
  ],
};

export const faqData = {
  fr: [
    ['Daily Question est-il gratuit ?', 'Oui, toutes les fonctionnalités du bot sont gratuites.'],
    ['Quelles permissions faut-il accorder ?', [
      'Voir les salons et lire l’historique des messages.',
      'Envoyer des messages dans les salons et les fils.',
      'Intégrer des liens et joindre des fichiers.',
      'Mentionner @everyone, @here et tous les rôles.',
      'Gérer les messages, les rôles et les webhooks.',
    ]],
    ['Puis-je utiliser mes propres questions ?', 'Oui. Avec /questions_perso, ajoutez vos questions et choisissez un ordre fixe ou aléatoire.'],
    ['Où obtenir de l’aide ?', 'Rejoindre le serveur de support', true],
  ],
  en: [
    ['Is Daily Question free?', 'Yes, all bot features are free.'],
    ['Which permissions does the bot need?', [
      'View channels and read message history.',
      'Send messages in channels and threads.',
      'Embed links and attach files.',
      'Mention @everyone, @here and all roles.',
      'Manage messages, roles and webhooks.',
    ]],
    ['Can I add my own questions?', 'Yes. Use /custom_questions to add questions and choose a fixed or random order.'],
    ['Where can I get help?', 'Join the support server', true],
  ],
};
