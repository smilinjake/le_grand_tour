export default {
  level: "A2",
  units: [
    {
      id: "a2u1",
      title: "En route pour Lyon !",
      titleEn: "On the way to Lyon!",
      topic: "Train travel, tickets & timetables",
      place: "Gare de Lyon, Paris",
      icon: "🚄",
      scene: "Your Paris days are over: you're at the Gare de Lyon, ready to head south. Camille has to finish a work project, so she'll join you later; for now she's seeing you off. Léa, her chef friend, is waiting for you in Lyon. First you need a ticket, a seat and the right platform.",
      goals: ["Buy a train ticket and ask about times and platforms", "Talk about your plans with the futur proche (aller + infinitive)", "Use the irregular verb prendre"],
      vocab: [
        { fr: "le billet", en: "ticket", g: "m", ex: "Je vais acheter un billet pour Lyon.", exEn: "I'm going to buy a ticket to Lyon." },
        { fr: "l'aller simple", en: "one-way ticket; single", g: "m", ex: "L'aller simple coûte soixante euros.", exEn: "The one-way ticket costs sixty euros." },
        { fr: "l'aller-retour", en: "return ticket; round trip", g: "m", ex: "Tu prends un aller-retour ?", exEn: "Are you getting a return ticket?" },
        { fr: "le quai", en: "platform", g: "m", ex: "Camille attend sur le quai.", exEn: "Camille is waiting on the platform." },
        { fr: "la voie", en: "track; platform number", g: "f", ex: "Le TGV part de la voie B.", exEn: "The TGV leaves from track B." },
        { fr: "la place", en: "seat; square", g: "f", ex: "Je voudrais une place côté fenêtre.", exEn: "I'd like a window seat." },
        { fr: "la voiture", en: "carriage (on a train); car", g: "f", ex: "Ma place est dans la voiture 12.", exEn: "My seat is in carriage 12." },
        { fr: "le départ", en: "departure", g: "m", ex: "Le départ est à 10 h 04.", exEn: "Departure is at 10:04." },
        { fr: "l'arrivée", en: "arrival", g: "f", ex: "L'arrivée à Lyon est à midi.", exEn: "Arrival in Lyon is at noon." },
        { fr: "l'horaire", en: "timetable; schedule; time", g: "m", ex: "Je vais regarder les horaires des trains.", exEn: "I'm going to look at the train times." },
        { fr: "le retard", en: "delay", g: "m", ex: "Le train a dix minutes de retard.", exEn: "The train is ten minutes late." },
        { fr: "à l'heure", en: "on time", ex: "Le TGV est à l'heure.", exEn: "The TGV is on time." },
        { fr: "partir", en: "to leave; to depart", ex: "Le train part dans cinq minutes.", exEn: "The train leaves in five minutes." },
        { fr: "monter", en: "to get on; to go up", ex: "Je monte dans le train.", exEn: "I'm getting on the train." },
        { fr: "descendre", en: "to get off; to go down", ex: "Vous descendez à Lyon Part-Dieu ?", exEn: "Are you getting off at Lyon Part-Dieu?" },
        { fr: "réserver", en: "to book; to reserve", ex: "Nous allons réserver deux places.", exEn: "We're going to book two seats." },
        { fr: "la valise", en: "suitcase", g: "f", ex: "Ma valise est très lourde !", exEn: "My suitcase is very heavy!" },
        { fr: "le guichet", en: "ticket office; counter", g: "m", ex: "Le guichet est à côté de l'entrée.", exEn: "The ticket office is next to the entrance." },
        { fr: "le voyageur", en: "traveller; passenger (f: la voyageuse)", g: "m", ex: "Les voyageurs montent dans le train.", exEn: "The passengers are getting on the train." },
        { fr: "le contrôleur", en: "ticket inspector (f: la contrôleuse)", g: "m", ex: "Le contrôleur vérifie les billets.", exEn: "The ticket inspector checks the tickets." }
      ],
      phrases: [
        { fr: "Un aller simple pour Lyon, s'il vous plaît.", en: "A one-way ticket to Lyon, please." },
        { fr: "De quelle voie part le train ?", en: "Which track does the train leave from?" },
        { fr: "À quelle heure arrive le train ?", en: "What time does the train arrive?" },
        { fr: "C'est un train direct ?", en: "Is it a direct train?" },
        { fr: "Une place côté fenêtre, s'il vous plaît.", en: "A window seat, please." },
        { fr: "Le train a du retard.", en: "The train is delayed." },
        { fr: "Excusez-moi, c'est libre ?", en: "Excuse me, is this seat free?" },
        { fr: "Je vais prendre le TGV de 10 heures.", en: "I'm going to take the 10 o'clock TGV." },
        { fr: "Bon voyage !", en: "Have a good trip!" }
      ],
      grammar: [
        {
          title: "Le futur proche",
          titleEn: "The near future (going to…)",
          explain: "To say what you are <b>going to</b> do, use the present of <b>aller</b> + an infinitive: <i>Je vais partir.</i><br>It's the everyday way to talk about plans and the near future.<br>In the negative, <b>ne … pas</b> goes around <i>aller</i>: <i>Je <b>ne</b> vais <b>pas</b> partir.</i>",
          table: [["je", "vais partir", "I'm going to leave"], ["tu", "vas partir", "you're going to leave"], ["il / elle / on", "va partir", "he / she / one is going to leave"], ["nous", "allons partir", "we're going to leave"], ["vous", "allez partir", "you're going to leave"], ["ils / elles", "vont partir", "they're going to leave"]],
          examples: [
            { fr: "Demain, je vais prendre le TGV.", en: "Tomorrow I'm going to take the TGV." },
            { fr: "Nous allons arriver à midi.", en: "We're going to arrive at noon." },
            { fr: "Il ne va pas pleuvoir.", en: "It isn't going to rain." }
          ],
          drills: [
            { q: "Demain, je ___ prendre le TGV pour Lyon.", a: "vais", options: ["vais", "va", "allons"], en: "Tomorrow I'm going to take the TGV to Lyon." },
            { q: "Nous ___ arriver à Lyon à midi.", a: "allons", options: ["allons", "allez", "vont"], en: "We're going to arrive in Lyon at noon." },
            { q: "Le train ___ partir dans dix minutes.", a: "va", options: ["va", "vas", "vont"], en: "The train is going to leave in ten minutes." },
            { q: "Tu ___ réserver une place ?", a: "vas", options: ["vas", "va", "vais"], en: "Are you going to book a seat?" },
            { q: "Vous ___ descendre à Lyon Part-Dieu ?", a: "allez", options: ["allez", "allons", "vont"], en: "Are you going to get off at Lyon Part-Dieu?" },
            { q: "Ils ___ visiter le Vieux Lyon ce week-end.", a: "vont", options: ["vont", "va", "allons"], en: "They're going to visit Vieux Lyon this weekend." },
            { q: "Je ne vais pas ___ la voiture.", a: "prendre", options: ["prendre", "prends", "prend"], en: "I'm not going to take the car." },
            { q: "Ce soir, on va ___ au restaurant.", a: "manger", options: ["manger", "mange", "manges"], en: "Tonight we're going to eat at the restaurant." },
            { q: "Le contrôleur ___ vérifier les billets.", a: "va", options: ["va", "vont", "vais"], en: "The ticket inspector is going to check the tickets." },
            { q: "Camille ne ___ pas venir à Lyon.", a: "va", options: ["va", "vas", "vais"], en: "Camille isn't going to come to Lyon." }
          ]
        },
        {
          title: "Le verbe prendre",
          titleEn: "The verb 'prendre' (to take)",
          explain: "<b>Prendre</b> means <i>to take</i>: a train, a seat, but also food and drink (<i>je prends un café</i>).<br>It's irregular: watch the plural forms <i>prenons, prenez</i> (one <b>n</b>) and <i>prennent</i> (double <b>nn</b>).<br><b>Apprendre</b> (to learn) and <b>comprendre</b> (to understand) follow the same pattern.",
          table: [["je", "prends", "I take"], ["tu", "prends", "you take"], ["il / elle / on", "prend", "he / she / one takes"], ["nous", "prenons", "we take"], ["vous", "prenez", "you take"], ["ils / elles", "prennent", "they take"]],
          examples: [
            { fr: "Je prends le train de 10 heures.", en: "I'm taking the 10 o'clock train." },
            { fr: "Ils prennent un café au wagon-bar.", en: "They're having a coffee in the buffet car." },
            { fr: "Vous comprenez l'anglais ?", en: "Do you understand English?" }
          ],
          drills: [
            { q: "Je ___ le train de 8 heures.", a: "prends", options: ["prends", "prend", "prenons"], en: "I'm taking the 8 o'clock train." },
            { q: "Tu ___ un café au wagon-bar ?", a: "prends", options: ["prends", "prenez", "prennent"], en: "Are you having a coffee in the buffet car?" },
            { q: "Hugo ___ toujours le métro.", a: "prend", options: ["prend", "prends", "prennent"], en: "Hugo always takes the metro." },
            { q: "Nous ___ un aller-retour.", a: "prenons", options: ["prenons", "prenez", "prennent"], en: "We're getting a return ticket." },
            { q: "Vous ___ la carte bancaire ?", a: "prenez", options: ["prenez", "prenons", "prend"], en: "Do you take bank cards?" },
            { q: "Les voyageurs ___ leurs valises.", a: "prennent", options: ["prennent", "prend", "prenez"], en: "The passengers take their suitcases." },
            { q: "Je ne ___ pas l'avion, c'est trop cher.", a: "prends", options: ["prends", "prenons", "prennent"], en: "I'm not taking the plane, it's too expensive." },
            { q: "Tu ___ vite le français !", a: "apprends", options: ["apprends", "apprend", "apprenez"], en: "You're learning French quickly!" },
            { q: "Pardon, je ne ___ pas.", a: "comprends", options: ["comprends", "comprend", "comprenons"], en: "Sorry, I don't understand." },
            { q: "Ils ___ le TGV pour Lyon.", a: "prennent", options: ["prennent", "prend", "prenons"], en: "They're taking the TGV to Lyon." }
          ]
        }
      ],
      dialogue: {
        title: "Au guichet",
        setting: "At the Gare de Lyon, Camille waits beside you while you buy your ticket at the counter.",
        lines: [
          { who: "L'employé", fr: "Bonjour ! Vous allez où ?", en: "Hello! Where are you going?" },
          { who: "you", fr: "Bonjour ! Un billet pour Lyon, s'il vous plaît.", en: "Hello! A ticket to Lyon, please.", wrong: ["Bonjour ! Un café, s'il vous plaît.", "Bonjour ! Je vais bien, merci."] },
          { who: "L'employé", fr: "Un aller simple ou un aller-retour ?", en: "One-way or return?" },
          { who: "you", fr: "Un aller simple. Je vais rester une semaine à Lyon.", en: "One-way. I'm going to stay in Lyon for a week.", wrong: ["Un aller simple. Je vais rester à Lyon hier.", "Une valise, s'il vous plaît."] },
          { who: "L'employé", fr: "Pour aujourd'hui ?", en: "For today?" },
          { who: "you", fr: "Oui, je voudrais prendre le train de 10 heures.", en: "Yes, I'd like to take the 10 o'clock train.", wrong: ["Oui, j'ai vingt-huit ans.", "Non, je ne prends pas le train."] },
          { who: "L'employé", fr: "Il y a un TGV direct à 10 h 04. Il arrive à Lyon Part-Dieu à midi.", en: "There's a direct TGV at 10:04. It arrives at Lyon Part-Dieu at noon." },
          { who: "you", fr: "Parfait ! C'est combien ?", en: "Perfect! How much is it?", wrong: ["Parfait ! Il fait beau aujourd'hui.", "Parfait ! Je vais prendre un dessert."] },
          { who: "L'employé", fr: "Soixante-cinq euros. Côté fenêtre ou côté couloir ?", en: "Sixty-five euros. Window or aisle?" },
          { who: "you", fr: "Côté fenêtre, s'il vous plaît.", en: "Window, please.", wrong: ["Côté cuisine, s'il vous plaît.", "Non, je ne vais pas partir."] },
          { who: "L'employé", fr: "Voilà votre billet : voiture 12, place 45. La voie est affichée vingt minutes avant le départ.", en: "Here's your ticket: carriage 12, seat 45. The track is shown twenty minutes before departure." },
          { who: "you", fr: "Merci beaucoup ! Bonne journée !", en: "Thank you very much! Have a nice day!", wrong: ["Bonne nuit, à demain matin !", "Pardon, je ne comprends pas le métro."] },
          { who: "Camille", fr: "Alors, on va prendre un café avant le départ ?", en: "So, are we going to grab a coffee before you leave?" },
          { who: "you", fr: "Oui ! J'ai vingt minutes, et après, je vais chercher la voie.", en: "Yes! I've got twenty minutes, and then I'm going to look for the track.", wrong: ["Oui ! Et après, je vais partir hier.", "Non, je vais prendre l'avion pour Lyon."] }
        ],
        questions: [
          { q: "Quel billet est-ce que tu achètes ?", qEn: "Which ticket do you buy?", options: ["Un aller-retour", "Un aller simple", "Un billet de métro"], a: 1 },
          { q: "À quelle heure part le TGV ?", qEn: "What time does the TGV leave?", options: ["À midi", "À 9 h 45", "À 10 h 04"], a: 2 },
          { q: "Combien coûte le billet ?", qEn: "How much does the ticket cost?", options: ["Soixante-cinq euros", "Soixante-quinze euros", "Quarante-cinq euros"], a: 0 },
          { q: "Quelle est ta place ?", qEn: "What is your seat?", options: ["Voiture 45, place 12", "Voiture 12, place 45", "Voiture 4, place 15"], a: 1 }
        ]
      },
      reading: {
        title: "Un message de Léa",
        text: "Salut ! C'est Léa, l'amie de Camille. Tu prends le TGV de 10 heures demain, c'est ça ? Super ! Le train arrive à Lyon Part-Dieu à midi. Je vais être sur le quai, à côté de la voiture 12. Ensuite, nous allons prendre le métro jusqu'à mon appartement. Tu vas poser ta valise et nous allons manger ensemble. L'après-midi, je vais travailler, alors tu vas visiter la ville tout seul... ou toute seule ! Le soir, je ne travaille pas : nous allons dîner dans mon bouchon préféré ! S'il y a du retard, pas de problème : je vais regarder les horaires sur mon téléphone. N'oublie pas ton billet : dans le TGV, le contrôleur vérifie toujours les billets. À demain et bon voyage ! Léa",
        en: "Hi! It's Léa, Camille's friend. You're taking the 10 o'clock TGV tomorrow, right? Great! The train arrives at Lyon Part-Dieu at noon. I'm going to be on the platform, next to carriage 12. Then we're going to take the metro to my flat. You're going to drop off your suitcase and we're going to eat together. In the afternoon I'm going to work, so you're going to visit the city on your own! In the evening I'm not working: we're going to have dinner at my favourite bouchon! If there's a delay, no problem: I'm going to check the times on my phone. Don't forget your ticket: on the TGV, the inspector always checks tickets. See you tomorrow and have a good trip! Léa",
        glossary: {
          "c'est ça": "that's right",
          "sur le quai": "on the platform",
          "à côté de": "next to",
          "ensuite": "then; next",
          "jusqu'à": "as far as; to",
          "poser": "to put down",
          "ensemble": "together",
          "tout seul": "on your own (m)",
          "toute seule": "on your own (f)",
          "bouchon": "traditional Lyon restaurant",
          "du retard": "a delay",
          "les horaires": "the times; the timetable",
          "n'oublie pas": "don't forget",
          "vérifie": "checks (vérifier)",
          "bon voyage": "have a good trip"
        },
        questions: [
          { q: "Où est-ce que Léa va être à midi ?", qEn: "Where is Léa going to be at noon?", options: ["Au restaurant", "Sur le quai", "Dans le métro"], a: 1 },
          { q: "Comment est-ce qu'ils vont aller à l'appartement ?", qEn: "How are they going to get to the flat?", options: ["En taxi", "À pied", "En métro"], a: 2 },
          { q: "Qu'est-ce que Léa va faire l'après-midi ?", qEn: "What is Léa going to do in the afternoon?", options: ["Travailler", "Visiter la ville", "Prendre le TGV"], a: 0 },
          { q: "Qui vérifie les billets dans le TGV ?", qEn: "Who checks the tickets on the TGV?", options: ["Léa", "Camille", "Le contrôleur"], a: 2 }
        ]
      },
      postcard: {
        title: "Gare de Lyon",
        fact: "Like several Paris terminals, the Gare de Lyon is named after where its trains go, not where it stands. In 1981 the very first TGV high-speed line opened between Paris and Lyon, and today the trip takes about two hours.",
        factFr: "Aujourd'hui, le TGV va de Paris à Lyon en deux heures environ."
      }
    },
    {
      id: "a2u2",
      title: "Un bouchon lyonnais",
      titleEn: "A Lyon bistro",
      topic: "Restaurants, French cuisine & ordering a meal",
      place: "Rue Mercière, Lyon",
      icon: "🍽️",
      scene: "You've arrived in Lyon, often called the capital of French gastronomy. Tonight Léa takes you to her favourite bouchon, a cosy traditional bistro. You order like a local, and afterwards you learn to tell the story of your meal.",
      goals: ["Read a French menu and order a three-course meal", "Ask for recommendations and talk about food", "Say what you did with the passé composé and avoir"],
      vocab: [
        { fr: "la carte", en: "menu (full list of dishes)", g: "f", ex: "Le serveur apporte la carte.", exEn: "The waiter brings the menu." },
        { fr: "le menu", en: "set menu; fixed-price menu", g: "m", ex: "Le menu à 25 euros est très bon.", exEn: "The 25-euro set menu is very good." },
        { fr: "l'entrée", en: "starter", g: "f", ex: "En entrée, j'ai pris une salade.", exEn: "As a starter, I had a salad." },
        { fr: "le plat principal", en: "main course", g: "m", ex: "Comme plat principal, je voudrais le poulet.", exEn: "For the main course, I'd like the chicken." },
        { fr: "le dessert", en: "dessert", g: "m", ex: "Tu as gardé de la place pour le dessert ?", exEn: "Have you saved room for dessert?" },
        { fr: "commander", en: "to order", ex: "Nous avons commandé deux menus.", exEn: "We ordered two set menus." },
        { fr: "goûter", en: "to taste; to try (food)", ex: "Tu as goûté la quenelle ?", exEn: "Have you tried the quenelle?" },
        { fr: "délicieux", en: "delicious (f: délicieuse)", ex: "Le gratin est délicieux !", exEn: "The gratin is delicious!" },
        { fr: "la réservation", en: "booking; reservation", g: "f", ex: "J'ai une réservation au nom de Martin.", exEn: "I have a booking under the name Martin." },
        { fr: "la spécialité", en: "speciality", g: "f", ex: "Quelle est la spécialité de la maison ?", exEn: "What is the house speciality?" },
        { fr: "le bouchon", en: "traditional Lyon bistro; cork", g: "m", ex: "Léa adore les bouchons du quartier.", exEn: "Léa loves the bistros in the area." },
        { fr: "le chef", en: "chef; head cook (f: la cheffe)", g: "m", ex: "Le chef a préparé un plat spécial.", exEn: "The chef has prepared a special dish." },
        { fr: "végétarien", en: "vegetarian (f: végétarienne)", ex: "Vous avez un plat végétarien ?", exEn: "Do you have a vegetarian dish?" },
        { fr: "saignant", en: "rare (meat) (f: saignante)", ex: "Le steak, saignant ou à point ?", exEn: "The steak, rare or medium?" },
        { fr: "bien cuit", en: "well done (f: bien cuite)", ex: "Je voudrais ma viande bien cuite.", exEn: "I'd like my meat well done." },
        { fr: "le pourboire", en: "tip", g: "m", ex: "Nous avons laissé un pourboire.", exEn: "We left a tip." },
        { fr: "la quenelle", en: "quenelle (Lyon fish or meat dumpling)", g: "f", ex: "La quenelle de brochet est une spécialité lyonnaise.", exEn: "Pike quenelle is a Lyon speciality." },
        { fr: "la salade lyonnaise", en: "Lyon salad (with bacon and egg)", g: "f", ex: "La salade lyonnaise, c'est avec des lardons et un œuf.", exEn: "Lyon salad comes with bacon bits and an egg." },
        { fr: "la tarte aux pralines", en: "pink praline tart", g: "f", ex: "J'ai mangé une tarte aux pralines. Elle est rose !", exEn: "I ate a praline tart. It's pink!" },
        { fr: "le pot", en: "jug of wine (46 cl, in Lyon); pot", g: "m", ex: "Un pot de beaujolais, s'il vous plaît.", exEn: "A jug of Beaujolais, please." }
      ],
      phrases: [
        { fr: "Une table pour deux, s'il vous plaît.", en: "A table for two, please." },
        { fr: "Qu'est-ce que vous recommandez ?", en: "What do you recommend?" },
        { fr: "Quel est le plat du jour ?", en: "What's today's special?" },
        { fr: "Pour moi, le menu à 25 euros.", en: "The 25-euro set menu for me." },
        { fr: "Je vais prendre la même chose.", en: "I'll have the same thing." },
        { fr: "C'est délicieux !", en: "It's delicious!" },
        { fr: "J'ai très bien mangé, merci.", en: "I've had a lovely meal, thank you." },
        { fr: "L'addition, s'il vous plaît.", en: "The bill, please." },
        { fr: "Le service est compris ?", en: "Is service included?" }
      ],
      grammar: [
        {
          title: "Le passé composé avec avoir",
          titleEn: "The perfect tense with 'avoir'",
          explain: "The <b>passé composé</b> tells what happened: <i>I ate, I have eaten</i>. Most verbs form it with the present of <b>avoir</b> + a past participle.<br>Regular participles: <b>-er → -é</b> (manger → mangé), <b>-ir → -i</b> (choisir → choisi), <b>-re → -u</b> (attendre → attendu).",
          table: [["j'", "ai mangé", "I ate / have eaten"], ["tu", "as mangé", "you ate"], ["il / elle / on", "a mangé", "he / she / one ate"], ["nous", "avons mangé", "we ate"], ["vous", "avez mangé", "you ate"], ["ils / elles", "ont mangé", "they ate"]],
          examples: [
            { fr: "Hier, j'ai mangé dans un bouchon.", en: "Yesterday I ate in a bouchon." },
            { fr: "Nous avons choisi le menu.", en: "We chose the set menu." },
            { fr: "Léa a attendu le serveur.", en: "Léa waited for the waiter." }
          ],
          drills: [
            { q: "Hier soir, nous ___ mangé dans un bouchon.", a: "avons", options: ["avons", "avez", "ont"], en: "Last night we ate in a bouchon." },
            { q: "Tu ___ goûté la quenelle ?", a: "as", options: ["as", "a", "es"], en: "Did you try the quenelle?" },
            { q: "Léa ___ cuisiné pour nous.", a: "a", options: ["a", "as", "est"], en: "Léa cooked for us." },
            { q: "Vous ___ réservé une table ?", a: "avez", options: ["avez", "avons", "êtes"], en: "Have you booked a table?" },
            { q: "Les touristes ___ commandé du vin.", a: "ont", options: ["ont", "sont", "a"], en: "The tourists ordered some wine." },
            { q: "J'ai ___ la tarte aux pralines.", a: "adoré", options: ["adoré", "adorer", "adore"], en: "I loved the praline tart." },
            { q: "Nous avons ___ le menu à 25 euros.", a: "choisi", options: ["choisi", "choisé", "choisir"], en: "We chose the 25-euro set menu." },
            { q: "Tu as ___ ton dessert ?", a: "fini", options: ["fini", "finé", "finir"], en: "Have you finished your dessert?" },
            { q: "Elle a ___ le serveur pendant vingt minutes.", a: "attendu", options: ["attendu", "attendé", "attendre"], en: "She waited for the waiter for twenty minutes." },
            { q: "Le serveur a ___ à toutes nos questions.", a: "répondu", options: ["répondu", "répondé", "répondi"], en: "The waiter answered all our questions." }
          ]
        },
        {
          title: "Participes irréguliers et négation",
          titleEn: "Irregular participles and the negative",
          explain: "Some very common verbs have irregular past participles that you simply need to learn: <b>prendre → pris</b>, <b>boire → bu</b>, <b>faire → fait</b>, <b>voir → vu</b>, <b>mettre → mis</b>, <b>avoir → eu</b>, <b>être → été</b>.<br>In the negative, <b>ne … pas</b> goes around <i>avoir</i>: <i>Je <b>n'</b>ai <b>pas</b> mangé.</i>",
          table: [["prendre", "pris", "taken"], ["boire", "bu", "drunk"], ["faire", "fait", "done; made"], ["voir", "vu", "seen"], ["mettre", "mis", "put"], ["avoir", "eu", "had"], ["être", "été", "been"]],
          examples: [
            { fr: "Nous avons pris le plat du jour.", en: "We had the dish of the day." },
            { fr: "Tu as vu la carte ?", en: "Have you seen the menu?" },
            { fr: "Je n'ai pas bu de vin.", en: "I didn't drink any wine." }
          ],
          drills: [
            { q: "J'ai ___ un pot de beaujolais.", a: "bu", options: ["bu", "bois", "buvé"], en: "I drank a jug of Beaujolais." },
            { q: "Nous avons ___ le menu du jour.", a: "pris", options: ["pris", "prendu", "prenons"], en: "We had the set menu of the day." },
            { q: "Tu as ___ la basilique de Fourvière ?", a: "vu", options: ["vu", "voyé", "vois"], en: "Have you seen the Fourvière basilica?" },
            { q: "Léa a ___ une tarte aux pralines.", a: "fait", options: ["fait", "faisé", "faire"], en: "Léa made a praline tart." },
            { q: "Vous avez ___ le pourboire sur la table ?", a: "mis", options: ["mis", "metté", "mettez"], en: "Did you put the tip on the table?" },
            { q: "Le repas a ___ délicieux !", a: "été", options: ["été", "eu", "est"], en: "The meal was delicious!" },
            { q: "J'ai ___ de la chance : il reste une table !", a: "eu", options: ["eu", "été", "avu"], en: "I was lucky: there's one table left!" },
            { q: "Nous ___ goûté le saucisson.", a: "n'avons pas", options: ["n'avons pas", "avons ne pas", "ne pas avons"], en: "We didn't taste the sausage." },
            { q: "Elle ___ commandé de dessert.", a: "n'a pas", options: ["n'a pas", "a ne pas", "ne a pas"], en: "She didn't order a dessert." },
            { q: "Ils n'ont pas ___ le vin.", a: "aimé", options: ["aimé", "aimer", "aiment"], en: "They didn't like the wine." }
          ]
        }
      ],
      dialogue: {
        title: "Au bouchon",
        setting: "Léa takes you to a small, busy bouchon on the rue Mercière, and a waiter comes to your table.",
        lines: [
          { who: "Léa", fr: "Voilà, c'est mon bouchon préféré ! Tu as faim ?", en: "Here we are, this is my favourite bouchon! Are you hungry?" },
          { who: "you", fr: "Oui, très faim ! J'ai mangé un sandwich dans le train, c'est tout.", en: "Yes, very hungry! I ate a sandwich on the train, that's all.", wrong: ["Oui, j'ai mangé demain.", "Non, je n'ai pas vu de train."] },
          { who: "Le serveur", fr: "Bonsoir ! Voici la carte. Vous avez choisi ?", en: "Good evening! Here's the menu. Have you decided?" },
          { who: "you", fr: "Pas encore. Qu'est-ce que vous recommandez ?", en: "Not yet. What do you recommend?", wrong: ["Oui, nous avons fini, merci.", "L'addition, s'il vous plaît."] },
          { who: "Le serveur", fr: "La quenelle de brochet : c'est la spécialité de la maison.", en: "The pike quenelle: it's the house speciality." },
          { who: "Léa", fr: "Moi, je prends le menu : salade lyonnaise et andouillette !", en: "I'll have the set menu: Lyon salad and andouillette!" },
          { who: "you", fr: "Pour moi, une salade lyonnaise et la quenelle, s'il vous plaît.", en: "For me, a Lyon salad and the quenelle, please.", wrong: ["Pour moi, j'ai pris le TGV de 10 heures.", "Pour moi, un aller simple pour Lyon."] },
          { who: "Le serveur", fr: "Très bien. Et comme boisson ?", en: "Very good. And to drink?" },
          { who: "Léa", fr: "Un pot de beaujolais, s'il vous plaît.", en: "A jug of Beaujolais, please." },
          { who: "Léa", fr: "Alors, tu as aimé la quenelle ?", en: "So, did you like the quenelle?" },
          { who: "you", fr: "Oui, j'ai adoré ! C'est délicieux.", en: "Yes, I loved it! It's delicious.", wrong: ["Oui, j'ai aimé pas.", "Non, je n'ai pas réservé de table."] },
          { who: "Léa", fr: "Tu as déjà goûté la tarte aux pralines ? Elle est rose et très sucrée !", en: "Have you ever tried praline tart? It's pink and very sweet!" },
          { who: "you", fr: "Non, jamais ! On commande une tarte pour deux ?", en: "No, never! Shall we order one tart for the two of us?", wrong: ["Non, j'ai goûté pas la tarte.", "Oui, j'ai bu la tarte hier."] },
          { who: "Le serveur", fr: "Une tarte aux pralines et deux cuillères ? C'est parti !", en: "One praline tart and two spoons? Coming right up!" }
        ],
        questions: [
          { q: "Qu'est-ce que tu as mangé dans le train ?", qEn: "What did you eat on the train?", options: ["Une quenelle", "Un sandwich", "Une salade"], a: 1 },
          { q: "Quelle est la spécialité de la maison ?", qEn: "What is the house speciality?", options: ["La salade lyonnaise", "La tarte aux pralines", "La quenelle de brochet"], a: 2 },
          { q: "Qu'est-ce que Léa commande comme boisson ?", qEn: "What does Léa order to drink?", options: ["Un pot de beaujolais", "Une bière", "De l'eau"], a: 0 },
          { q: "De quelle couleur est la tarte aux pralines ?", qEn: "What colour is the praline tart?", options: ["Verte", "Blanche", "Rose"], a: 2 }
        ]
      },
      reading: {
        title: "Mon journal : un dîner à Lyon",
        text: "Mardi soir. Ce soir, Léa a réservé une table dans un bouchon, rue Mercière. Avant le dîner, nous avons marché le long de la Saône et nous avons parlé de Paris et de Camille. Au restaurant, le serveur a apporté la carte, mais Léa n'a pas regardé : elle a choisi le menu tout de suite ! En entrée, nous avons mangé une salade lyonnaise, avec des lardons et un œuf. Ensuite, j'ai goûté la quenelle de brochet, la spécialité de la maison. J'ai adoré ! Léa a pris une andouillette, un plat très lyonnais... mais moi, je n'ai pas goûté ! Nous avons bu un pot de beaujolais. Pour le dessert, nous avons partagé une tarte aux pralines, rose et délicieuse. À la fin, Léa a payé l'addition et j'ai laissé le pourboire. Quelle soirée !",
        en: "Tuesday evening. Tonight Léa booked a table in a bouchon on the rue Mercière. Before dinner we walked along the Saône and talked about Paris and Camille. At the restaurant the waiter brought the menu, but Léa didn't look at it: she chose the set menu straight away! As a starter we ate a Lyon salad, with bacon bits and an egg. Then I tried the pike quenelle, the house speciality. I loved it! Léa had an andouillette, a very Lyonnais dish... but I didn't taste it! We drank a jug of Beaujolais. For dessert we shared a praline tart, pink and delicious. At the end Léa paid the bill and I left the tip. What an evening!",
        glossary: {
          "a réservé": "booked (réserver)",
          "avant le dîner": "before dinner",
          "le long de": "along",
          "a apporté": "brought (apporter)",
          "tout de suite": "straight away",
          "des lardons": "bacon bits",
          "un œuf": "an egg",
          "brochet": "pike (fish)",
          "andouillette": "andouillette (tripe sausage)",
          "je n'ai pas goûté": "I didn't taste (it)",
          "nous avons bu": "we drank (boire)",
          "nous avons partagé": "we shared",
          "à la fin": "at the end",
          "a payé": "paid (payer)",
          "j'ai laissé": "I left",
          "quelle soirée": "what an evening"
        },
        questions: [
          { q: "Qui a réservé la table ?", qEn: "Who booked the table?", options: ["Le serveur", "Léa", "Camille"], a: 1 },
          { q: "Qu'est-ce que Léa a pris comme plat principal ?", qEn: "What did Léa have as a main course?", options: ["Une andouillette", "Une quenelle de brochet", "Une salade lyonnaise"], a: 0 },
          { q: "Où est-ce qu'ils ont marché avant le dîner ?", qEn: "Where did they walk before dinner?", options: ["Dans le métro", "Sur le quai de la gare", "Le long de la Saône"], a: 2 },
          { q: "Qui a laissé le pourboire ?", qEn: "Who left the tip?", options: ["Léa", "Toi", "Le chef"], a: 1 }
        ]
      },
      postcard: {
        title: "Les mères lyonnaises",
        fact: "Lyon is often called the capital of French gastronomy, and much of that reputation was built by the 'mères lyonnaises', women cooks who ran celebrated restaurants. In 1933 one of them, Eugénie Brazier, became the first chef ever to hold three Michelin stars at two restaurants at the same time.",
        factFr: "En 1933, la cheffe lyonnaise Eugénie Brazier a obtenu six étoiles Michelin."
      }
    },
    {
      id: "a2u3",
      title: "Le Vieux Lyon",
      titleEn: "Old Lyon",
      topic: "Telling what you did; the weekend",
      place: "Vieux Lyon & Fourvière",
      icon: "⛪",
      scene: "It's Monday morning in Lyon. You spent Saturday exploring the Renaissance streets of the Vieux Lyon and the hill of Fourvière while Léa was working. Now, over coffee, she wants to hear all about your weekend.",
      goals: ["Talk about your weekend and what you did", "Use the passé composé with être for movement and change", "Make the past participle agree with the subject"],
      vocab: [
        { fr: "hier", en: "yesterday", ex: "Hier, Hugo est allé au musée.", exEn: "Yesterday Hugo went to the museum." },
        { fr: "dernier", en: "last (f: dernière)", ex: "Samedi dernier, nous sommes sortis.", exEn: "Last Saturday we went out." },
        { fr: "d'abord", en: "first; first of all", ex: "D'abord, nous sommes montés à Fourvière.", exEn: "First we went up to Fourvière." },
        { fr: "sortir", en: "to go out", ex: "Vous êtes sortis samedi soir ?", exEn: "Did you go out on Saturday night?" },
        { fr: "rentrer", en: "to go home; to come back", ex: "Elles sont rentrées à minuit.", exEn: "They got home at midnight." },
        { fr: "rester", en: "to stay", ex: "Hugo est resté à l'hôtel.", exEn: "Hugo stayed at the hotel." },
        { fr: "tomber", en: "to fall", ex: "Attention, tu vas tomber !", exEn: "Careful, you're going to fall!" },
        { fr: "naître", en: "to be born", ex: "Les frères Lumière sont nés à Besançon.", exEn: "The Lumière brothers were born in Besançon." },
        { fr: "se promener", en: "to go for a walk; to stroll", ex: "Léa s'est promenée sur les quais.", exEn: "Léa went for a walk along the riverbanks." },
        { fr: "le quartier", en: "district; neighbourhood", g: "m", ex: "Le Vieux Lyon est un quartier très ancien.", exEn: "Vieux Lyon is a very old district." },
        { fr: "la vue", en: "view", g: "f", ex: "La vue sur Lyon est magnifique.", exEn: "The view over Lyon is magnificent." },
        { fr: "la colline", en: "hill", g: "f", ex: "La basilique est sur la colline de Fourvière.", exEn: "The basilica is on Fourvière hill." },
        { fr: "le pont", en: "bridge", g: "m", ex: "Nous avons traversé le pont à pied.", exEn: "We crossed the bridge on foot." },
        { fr: "le fleuve", en: "river (flowing into the sea)", g: "m", ex: "Le Rhône est un grand fleuve.", exEn: "The Rhône is a big river." },
        { fr: "la visite guidée", en: "guided tour", g: "f", ex: "La visite guidée commence à 14 heures.", exEn: "The guided tour starts at 2 p.m." },
        { fr: "le guide", en: "guide (person or book)", g: "m", ex: "Le guide a montré les traboules aux touristes.", exEn: "The guide showed the tourists the traboules." },
        { fr: "le funiculaire", en: "funicular (railway)", g: "m", ex: "Nous avons pris le funiculaire.", exEn: "We took the funicular." },
        { fr: "la basilique", en: "basilica", g: "f", ex: "La basilique de Fourvière domine la ville.", exEn: "The Fourvière basilica towers over the city." },
        { fr: "la traboule", en: "covered passageway (in Lyon)", g: "f", ex: "La longue traboule va de la rue Saint-Jean à la rue du Bœuf.", exEn: "The long traboule goes from rue Saint-Jean to rue du Bœuf." },
        { fr: "la cour", en: "courtyard", g: "f", ex: "Il y a une jolie cour derrière la porte.", exEn: "There's a pretty courtyard behind the door." }
      ],
      phrases: [
        { fr: "Tu as passé un bon week-end ?", en: "Did you have a good weekend?" },
        { fr: "Qu'est-ce que tu as fait samedi ?", en: "What did you do on Saturday?" },
        { fr: "J'ai passé un super week-end.", en: "I had a great weekend." },
        { fr: "On est allés dans le Vieux Lyon.", en: "We went to Vieux Lyon." },
        { fr: "Ça s'est bien passé ?", en: "Did it go well?" },
        { fr: "On s'est bien amusés !", en: "We had a great time!" },
        { fr: "À quelle heure est-ce que vous êtes rentrés ?", en: "What time did you get home?" },
        { fr: "Quelle vue !", en: "What a view!" }
      ],
      grammar: [
        {
          title: "Le passé composé avec être",
          titleEn: "The perfect tense with 'être'",
          explain: "A small group of verbs, mostly about <b>movement</b> or <b>change of state</b>, use <b>être</b> instead of <i>avoir</i> in the passé composé. Remember them with <b>DR MRS VANDERTRAMP</b>: <i>devenir, revenir, monter, rester, sortir, venir, aller, naître, descendre, entrer, rentrer, tomber, retourner, arriver, mourir, partir</i>.<br>All reflexive verbs (<i>se lever, se promener</i>…) use <b>être</b> too.",
          table: [["je", "suis allé(e)", "I went"], ["tu", "es allé(e)", "you went"], ["il", "est allé", "he went"], ["elle", "est allée", "she went"], ["nous", "sommes allé(e)s", "we went"], ["vous", "êtes allé(e)(s)", "you went"], ["ils", "sont allés", "they went"], ["elles", "sont allées", "they went (f)"]],
          examples: [
            { fr: "Nous sommes montés à Fourvière.", en: "We went up to Fourvière." },
            { fr: "Hugo est arrivé samedi.", en: "Hugo arrived on Saturday." },
            { fr: "Léa s'est levée à six heures.", en: "Léa got up at six o'clock." }
          ],
          drills: [
            { q: "Hier, nous ___ allés dans le Vieux Lyon.", a: "sommes", options: ["sommes", "avons", "êtes"], en: "Yesterday we went to Vieux Lyon." },
            { q: "Tu ___ monté à Fourvière en funiculaire ?", a: "es", options: ["es", "as", "est"], en: "Did you go up to Fourvière by funicular?" },
            { q: "Léa ___ partie au travail à huit heures.", a: "est", options: ["est", "a", "es"], en: "Léa left for work at eight o'clock." },
            { q: "Vous ___ restés à l'hôtel ?", a: "êtes", options: ["êtes", "avez", "sont"], en: "Did you stay at the hotel?" },
            { q: "Les touristes ___ entrés dans une traboule.", a: "sont", options: ["sont", "ont", "est"], en: "The tourists went into a traboule." },
            { q: "Nous ___ visité la basilique.", a: "avons", options: ["avons", "sommes", "avez"], en: "We visited the basilica." },
            { q: "Hugo ___ arrivé de Paris samedi.", a: "est", options: ["est", "a", "ont"], en: "Hugo arrived from Paris on Saturday." },
            { q: "Ils ___ mangé dans un bouchon.", a: "ont", options: ["ont", "sont", "est"], en: "They ate in a bouchon." },
            { q: "Mon père ___ né à Lyon.", a: "est", options: ["est", "a", "sont"], en: "My father was born in Lyon." },
            { q: "Elles ___ descendues à pied.", a: "sont", options: ["sont", "ont", "est"], en: "They walked down." }
          ]
        },
        {
          title: "L'accord du participe passé",
          titleEn: "Past participle agreement with 'être'",
          explain: "With <b>être</b>, the past participle agrees with the subject, like an adjective: add <b>-e</b> for feminine, <b>-s</b> for plural, <b>-es</b> for feminine plural.<br><i>Hugo est allé · Léa est allée · Ils sont allés · Elles sont allées</i>.<br>A mixed group takes the masculine plural. With <i>avoir</i>, the participle does not agree with the subject.",
          table: [["Hugo est", "parti", "m"], ["Léa est", "partie", "f"], ["Hugo et Karim sont", "partis", "m pl"], ["Léa et Camille sont", "parties", "f pl"]],
          examples: [
            { fr: "Camille est rentrée tard.", en: "Camille got home late." },
            { fr: "Hugo et Léa sont sortis.", en: "Hugo and Léa went out." },
            { fr: "Elles se sont promenées sur les quais.", en: "They went for a walk along the river." }
          ],
          drills: [
            { q: "Camille est ___ à la gare.", a: "allée", options: ["allée", "allé", "allés"], en: "Camille went to the station." },
            { q: "Hugo et Karim sont ___ au match.", a: "allés", options: ["allés", "allé", "allées"], en: "Hugo and Karim went to the match." },
            { q: "Léa et sa sœur sont ___ très tard.", a: "rentrées", options: ["rentrées", "rentrés", "rentrée"], en: "Léa and her sister got home very late." },
            { q: "Madame Morel est ___ dans l'escalier.", a: "tombée", options: ["tombée", "tombé", "tombées"], en: "Madame Morel fell on the stairs." },
            { q: "Hugo et moi, nous nous sommes ___ sur les quais.", a: "promenés", options: ["promenés", "promené", "promenées"], en: "Hugo and I went for a walk along the river." },
            { q: "Elle s'est ___ à sept heures.", a: "levée", options: ["levée", "levé", "levés"], en: "She got up at seven o'clock." },
            { q: "Samedi soir, les filles sont ___ en ville.", a: "sorties", options: ["sorties", "sortis", "sortie"], en: "On Saturday night the girls went out in town." },
            { q: "Ils se sont ___ tard dimanche.", a: "couchés", options: ["couchés", "couché", "couchées"], en: "They went to bed late on Sunday." },
            { q: "Léa s'___ promenée dans le parc.", a: "est", options: ["est", "a", "es"], en: "Léa went for a walk in the park." },
            { q: "Mes grands-parents sont ___ à Lyon.", a: "nés", options: ["nés", "né", "nées"], en: "My grandparents were born in Lyon." }
          ]
        }
      ],
      dialogue: {
        title: "Ton samedi",
        setting: "On Monday morning, Léa makes coffee in her kitchen and asks about your Saturday.",
        lines: [
          { who: "Léa", fr: "Salut ! Alors, qu'est-ce que tu as fait samedi ?", en: "Hi! So, what did you do on Saturday?" },
          { who: "you", fr: "Je suis allé(e) dans le Vieux Lyon.", en: "I went to Vieux Lyon.", wrong: ["Je vais aller dans le Vieux Lyon.", "J'ai allé dans le Vieux Lyon."] },
          { who: "Léa", fr: "Super ! Tu as pris le funiculaire pour Fourvière ?", en: "Great! Did you take the funicular up to Fourvière?" },
          { who: "you", fr: "Oui, je suis monté(e) en funiculaire. Quelle vue !", en: "Yes, I went up by funicular. What a view!", wrong: ["Oui, j'ai monté en funiculaire.", "Non, je suis né(e) à Fourvière."] },
          { who: "Léa", fr: "Et après ?", en: "And afterwards?" },
          { who: "you", fr: "Après, je suis descendu(e) à pied par les jardins.", en: "Afterwards I walked down through the gardens.", wrong: ["Après, je vais descendre hier.", "Après, j'ai descendu à pied."] },
          { who: "Léa", fr: "Et les traboules ? Tu as trouvé les traboules ?", en: "And the traboules? Did you find the traboules?" },
          { who: "you", fr: "Oui, j'ai fait une visite guidée avec un guide très sympa.", en: "Yes, I did a guided tour with a really nice guide.", wrong: ["Oui, je suis fait une visite guidée.", "Non, je suis resté(e) à Paris."] },
          { who: "Léa", fr: "Et le soir ? Qu'est-ce que tu as fait ?", en: "And in the evening? What did you do?" },
          { who: "you", fr: "Je suis rentré(e) vers sept heures, et je ne suis pas sorti(e).", en: "I came back around seven, and I didn't go out.", wrong: ["J'ai rentré vers sept heures.", "Je vais sortir hier soir."] },
          { who: "Léa", fr: "Ah bon ? Pourquoi ?", en: "Really? Why?" },
          { who: "you", fr: "Il a plu toute la soirée ! Je suis resté(e) ici avec un bon livre.", en: "It rained all evening! I stayed here with a good book.", wrong: ["Parce que j'ai resté ici avec un livre.", "Parce que je suis né(e) à Lyon."] },
          { who: "Léa", fr: "Dommage ! Dimanche prochain, on va aller au parc de la Tête d'Or ensemble.", en: "Shame! Next Sunday we're going to go to the Parc de la Tête d'Or together." }
        ],
        questions: [
          { q: "Qu'est-ce que tu as pris pour monter à Fourvière ?", qEn: "What did you take to go up to Fourvière?", options: ["Le métro", "Le funiculaire", "Un taxi"], a: 1 },
          { q: "Avec qui est-ce que tu as visité les traboules ?", qEn: "Who did you visit the traboules with?", options: ["Avec un guide", "Avec Léa", "Avec Hugo"], a: 0 },
          { q: "Quel temps a-t-il fait samedi soir ?", qEn: "What was the weather like on Saturday evening?", options: ["Il a fait très chaud", "Il a neigé", "Il a plu"], a: 2 },
          { q: "Où est-ce que Léa propose d'aller dimanche prochain ?", qEn: "Where does Léa suggest going next Sunday?", options: ["Au musée", "Au parc de la Tête d'Or", "À la gare"], a: 1 }
        ]
      },
      reading: {
        title: "Le blog de Sophie : un samedi à Lyon",
        text: "Samedi dernier, je suis arrivée à Lyon à neuf heures. D'abord, je suis montée à Fourvière en funiculaire. De la basilique, la vue sur la ville est magnifique ! Ensuite, je suis descendue à pied par les jardins et je suis entrée dans le Vieux Lyon. Là, avec un guide, mon amie Clara et moi, nous sommes entrées dans les traboules : on pousse une porte, on traverse une cour... et on arrive dans une autre rue ! À midi, nous avons mangé dans un bouchon. L'après-midi, nous nous sommes promenées sur les quais de Saône. Le soir, nous sommes sorties dans un bar avec vue sur le Rhône, et nous sommes rentrées à l'hôtel très tard. Mon conseil : restez deux jours !",
        en: "Last Saturday I arrived in Lyon at nine o'clock. First I went up to Fourvière by funicular. From the basilica, the view over the city is magnificent! Then I walked down through the gardens and went into Vieux Lyon. There, with a guide, my friend Clara and I went into the traboules: you push a door, you cross a courtyard... and you come out in another street! At noon we ate in a bouchon. In the afternoon we strolled along the banks of the Saône. In the evening we went out to a bar with a view of the Rhône, and we got back to the hotel very late. My advice: stay two days!",
        glossary: {
          "je suis arrivée": "I arrived (f)",
          "je suis montée": "I went up (f)",
          "de la basilique": "from the basilica",
          "je suis descendue": "I went down (f)",
          "à pied": "on foot",
          "par les jardins": "through the gardens",
          "nous sommes entrées": "we went in (f pl)",
          "on pousse une porte": "you push a door",
          "on traverse": "you cross",
          "une autre rue": "another street",
          "nous nous sommes promenées": "we strolled (f pl)",
          "les quais": "the riverbanks; the quays",
          "nous sommes sorties": "we went out (f pl)",
          "très tard": "very late",
          "mon conseil": "my advice",
          "restez": "stay (imperative)"
        },
        questions: [
          { q: "Comment est-ce que Sophie est montée à Fourvière ?", qEn: "How did Sophie get up to Fourvière?", options: ["À pied", "En funiculaire", "En bus"], a: 1 },
          { q: "Qu'est-ce qu'on traverse dans une traboule ?", qEn: "What do you go through in a traboule?", options: ["Une cour", "Un pont", "Un parc"], a: 0 },
          { q: "Où est-ce qu'elles ont mangé à midi ?", qEn: "Where did they eat at noon?", options: ["À l'hôtel", "Sur les quais", "Dans un bouchon"], a: 2 },
          { q: "Quel est le conseil de Sophie ?", qEn: "What is Sophie's advice?", options: ["Prendre le métro", "Rester deux jours", "Visiter le Rhône en bateau"], a: 1 }
        ]
      },
      postcard: {
        title: "Le Vieux Lyon",
        fact: "Vieux Lyon is one of the largest Renaissance districts in Europe, and in 1964 it became the first area in France to be protected as a 'secteur sauvegardé'. Its traboules are passageways that cut through buildings and courtyards from one street to the next; the best known, the 'longue traboule', links rue Saint-Jean and rue du Bœuf.",
        factFr: "En 1998, le site historique de Lyon est entré au patrimoine mondial de l'UNESCO."
      }
    },
    {
      id: "a2u4",
      title: "Annecy et les Alpes",
      titleEn: "Annecy and the Alps",
      topic: "Nature, sport, hobbies & childhood memories",
      place: "Lac d'Annecy",
      icon: "🏔️",
      scene: "Camille joins you for a weekend in Annecy, where she and Hugo spent their childhood summers with their grandfather. The lake is turquoise, the mountains are all around, and every corner brings back a memory. Time to talk about how things used to be.",
      goals: ["Talk about nature, sports and hobbies", "Describe how things were and what you used to do", "Form and use the imparfait"],
      vocab: [
        { fr: "la montagne", en: "mountain; the mountains", g: "f", ex: "Nous allons à la montagne en été.", exEn: "We go to the mountains in summer." },
        { fr: "le lac", en: "lake", g: "m", ex: "L'eau du lac est très claire.", exEn: "The lake water is very clear." },
        { fr: "la randonnée", en: "hike; hiking", g: "f", ex: "Nous faisions une randonnée tous les dimanches.", exEn: "We used to go hiking every Sunday." },
        { fr: "le sentier", en: "path; trail", g: "m", ex: "Le sentier monte jusqu'au sommet.", exEn: "The path goes up to the summit." },
        { fr: "le sommet", en: "summit; top", g: "m", ex: "Du sommet, on voit tout le lac.", exEn: "From the summit you can see the whole lake." },
        { fr: "la forêt", en: "forest", g: "f", ex: "Les enfants jouaient dans la forêt.", exEn: "The children used to play in the forest." },
        { fr: "la rivière", en: "river", g: "f", ex: "Une petite rivière traverse la vieille ville.", exEn: "A small river runs through the old town." },
        { fr: "le paysage", en: "landscape; scenery", g: "m", ex: "Quel paysage magnifique !", exEn: "What magnificent scenery!" },
        { fr: "le loisir", en: "hobby; leisure activity", g: "m", ex: "Mon loisir préféré, c'est la photo.", exEn: "My favourite hobby is photography." },
        { fr: "le ski", en: "skiing; ski", g: "m", ex: "L'hiver, je faisais du ski avec mon père.", exEn: "In winter I used to go skiing with my father." },
        { fr: "le parapente", en: "paragliding; paraglider", g: "m", ex: "Faire du parapente au-dessus du lac, c'est magique !", exEn: "Paragliding over the lake is magical!" },
        { fr: "l'enfance", en: "childhood", g: "f", ex: "Camille a passé son enfance à Paris.", exEn: "Camille spent her childhood in Paris." },
        { fr: "le souvenir", en: "memory; souvenir", g: "m", ex: "J'ai de bons souvenirs de mes vacances.", exEn: "I have good memories of my holidays." },
        { fr: "le chalet", en: "chalet; mountain cabin", g: "m", ex: "Mes grands-parents avaient un chalet.", exEn: "My grandparents had a chalet." },
        { fr: "d'habitude", en: "usually", ex: "D'habitude, nous partions à huit heures.", exEn: "We usually left at eight o'clock." },
        { fr: "autrefois", en: "in the past; formerly", ex: "Autrefois, il n'y avait pas de touristes ici.", exEn: "In the past, there were no tourists here." },
        { fr: "tous les étés", en: "every summer", ex: "Tous les étés, nous venions à Annecy.", exEn: "Every summer we used to come to Annecy." },
        { fr: "grimper", en: "to climb", ex: "Hugo grimpait partout quand il était petit.", exEn: "Hugo used to climb everywhere when he was little." },
        { fr: "se baigner", en: "to go swimming; to bathe", ex: "On se baignait dans le lac.", exEn: "We used to swim in the lake." },
        { fr: "pêcher", en: "to fish", ex: "Mon grand-père pêchait le matin.", exEn: "My grandfather used to fish in the mornings." }
      ],
      phrases: [
        { fr: "Quand j'étais enfant, j'allais à la mer.", en: "When I was a child, I used to go to the seaside." },
        { fr: "Qu'est-ce que tu faisais pendant les vacances ?", en: "What did you use to do during the holidays?" },
        { fr: "C'était génial !", en: "It was great!" },
        { fr: "Il faisait beau tous les jours.", en: "The weather was nice every day." },
        { fr: "Il y avait beaucoup de monde.", en: "There were lots of people." },
        { fr: "On faisait du ski tous les hivers.", en: "We used to go skiing every winter." },
        { fr: "Tu fais du sport ?", en: "Do you do any sport?" },
        { fr: "J'adore être dans la nature.", en: "I love being out in nature." },
        { fr: "Quel paysage !", en: "What scenery!" }
      ],
      grammar: [
        {
          title: "L'imparfait : la formation",
          titleEn: "The imperfect: how to form it",
          explain: "To form the <b>imparfait</b>, take the <i>nous</i> form of the present, remove <b>-ons</b>, and add the endings <b>-ais, -ais, -ait, -ions, -iez, -aient</b>: <i>nous faisons → je faisais</i>.<br>The only irregular stem is <b>être → ét-</b>: <i>j'étais, c'était</i>.<br>Verbs in <i>-ger</i> keep an <b>e</b> before <i>a</i> (<i>je mangeais</i>), and verbs in <i>-cer</i> take a <b>ç</b> before <i>a</i> (<i>je commençais</i>).",
          table: [["je", "faisais", "I was doing / used to do"], ["tu", "faisais", "you were doing"], ["il / elle / on", "faisait", "he / she / one was doing"], ["nous", "faisions", "we were doing"], ["vous", "faisiez", "you were doing"], ["ils / elles", "faisaient", "they were doing"]],
          examples: [
            { fr: "Nous habitions près du lac.", en: "We used to live near the lake." },
            { fr: "C'était magnifique !", en: "It was magnificent!" },
            { fr: "Hugo mangeait beaucoup de glaces.", en: "Hugo used to eat lots of ice creams." }
          ],
          drills: [
            { q: "Quand j'étais enfant, j'___ au ski tous les hivers.", a: "allais", options: ["allais", "allait", "allions"], en: "When I was a child, I went skiing every winter." },
            { q: "Nous ___ au bord du lac.", a: "habitions", options: ["habitions", "habitons", "habitiez"], en: "We used to live by the lake." },
            { q: "Camille ___ du vélo avec son père.", a: "faisait", options: ["faisait", "faisais", "fait"], en: "Camille used to cycle with her father." },
            { q: "Vous ___ souvent à la montagne ?", a: "alliez", options: ["alliez", "allez", "allaient"], en: "Did you often go to the mountains?" },
            { q: "Mes grands-parents ___ un chalet.", a: "avaient", options: ["avaient", "avait", "ont"], en: "My grandparents had a chalet." },
            { q: "Tu te ___ dans le lac ?", a: "baignais", options: ["baignais", "baignait", "baignes"], en: "Did you use to swim in the lake?" },
            { q: "C'___ magnifique !", a: "était", options: ["était", "étais", "est"], en: "It was magnificent!" },
            { q: "Hugo ___ toujours des crêpes.", a: "mangeait", options: ["mangeait", "mangait", "mangeais"], en: "Hugo was always eating crêpes." },
            { q: "Nous ___ la randonnée à sept heures.", a: "commencions", options: ["commencions", "commençions", "commençons"], en: "We used to start the hike at seven o'clock." },
            { q: "Les enfants ___ dans la forêt.", a: "jouaient", options: ["jouaient", "jouait", "jouent"], en: "The children used to play in the forest." }
          ]
        },
        {
          title: "L'imparfait : quand l'utiliser ?",
          titleEn: "The imperfect: when to use it",
          explain: "Use the <b>imparfait</b> for <b>habits</b> in the past (<i>used to</i>): <i>Tous les étés, nous allions à Annecy.</i><br>Use it for <b>descriptions</b> and background: weather, feelings, how things were: <i>Il faisait beau, le lac était calme.</i><br>Key words: <i>d'habitude, souvent, tous les jours, autrefois, quand j'étais enfant</i>. For a single, finished event, keep the <b>passé composé</b>.",
          examples: [
            { fr: "Quand j'étais enfant, je passais l'été à la montagne.", en: "When I was a child, I used to spend the summer in the mountains." },
            { fr: "Il faisait chaud et il y avait beaucoup de monde.", en: "It was hot and there were lots of people." },
            { fr: "D'habitude, mon grand-père pêchait le matin.", en: "My grandfather usually fished in the morning." }
          ],
          drills: [
            { q: "Quand elle était petite, Camille ___ à Annecy tous les étés.", a: "venait", options: ["venait", "est venue", "vient"], en: "When she was little, Camille came to Annecy every summer." },
            { q: "Autrefois, il n'y ___ pas de touristes ici.", a: "avait", options: ["avait", "a eu", "a"], en: "In the past, there were no tourists here." },
            { q: "Quand il était jeune, Papi ___ très tôt pour pêcher.", a: "partait", options: ["partait", "est parti", "part"], en: "When he was young, Grandpa used to leave very early to go fishing." },
            { q: "Le jour de la randonnée, il ___ froid et il neigeait.", a: "faisait", options: ["faisait", "a fait", "fait"], en: "On the day of the hike, it was cold and it was snowing." },
            { q: "Quand elle était jeune, ma grand-mère ___ très bien.", a: "skiait", options: ["skiait", "a skié", "skie"], en: "When she was young, my grandmother skied very well." },
            { q: "Quand Hugo était petit, il ___ dans le lac tous les étés.", a: "se baignait", options: ["se baignait", "s'est baigné", "se baigne"], en: "When Hugo was little, he swam in the lake every summer." },
            { q: "Quand tu ___ petit, tu aimais la neige ?", a: "étais", options: ["étais", "as été", "es"], en: "When you were little, did you like snow?" },
            { q: "Avant, mon père ___ au travail à vélo.", a: "allait", options: ["allait", "est allé", "va"], en: "My father used to cycle to work." },
            { q: "Le chalet ___ petit, mais il avait une belle vue.", a: "était", options: ["était", "a été", "est"], en: "The chalet was small, but it had a lovely view." },
            { q: "Quand nous étions enfants, nous ___ chez nos grands-parents le dimanche.", a: "déjeunions", options: ["déjeunions", "avons déjeuné", "déjeunons"], en: "When we were children, we had lunch at our grandparents' on Sundays." }
          ]
        }
      ],
      dialogue: {
        title: "Au bord du lac",
        setting: "After a morning hike, you sit with Camille on the grass beside Lake Annecy.",
        lines: [
          { who: "Camille", fr: "Regarde le paysage ! Quand j'étais petite, je venais ici tous les étés.", en: "Look at the scenery! When I was little, I came here every summer." },
          { who: "you", fr: "C'est vrai ? Avec qui est-ce que tu venais ?", en: "Really? Who did you come with?", wrong: ["C'est vrai ? Tu vas venir hier ?", "C'est vrai ? Quand j'étais enfant, je vais au lac."] },
          { who: "Camille", fr: "Avec Hugo. Nos grands-parents avaient un chalet près du lac.", en: "With Hugo. Our grandparents had a chalet near the lake." },
          { who: "you", fr: "Et qu'est-ce que vous faisiez pendant les vacances ?", en: "And what did you do during the holidays?", wrong: ["Et qu'est-ce que vous allez faire hier ?", "Et où est la gare, s'il vous plaît ?"] },
          { who: "Camille", fr: "On se baignait, on pêchait avec Papi, on faisait des randonnées...", en: "We swam, we went fishing with Grandpa, we went hiking..." },
          { who: "Camille", fr: "Et Hugo tombait toujours dans la rivière !", en: "And Hugo was always falling into the river!" },
          { who: "you", fr: "C'est drôle ! Moi, quand j'étais enfant, j'allais à la mer.", en: "That's funny! When I was a child, I used to go to the seaside.", wrong: ["C'est drôle ! Moi, quand je suis enfant, j'allais à la mer.", "C'est drôle ! Je vais tomber dans la rivière hier."] },
          { who: "Camille", fr: "Ah oui ? Et tu faisais du sport ?", en: "Oh yes? And did you do any sport?" },
          { who: "you", fr: "Oui, je jouais au foot tous les samedis.", en: "Yes, I played football every Saturday.", wrong: ["Oui, je vais jouer au foot samedi dernier.", "Non, je mangeais une quenelle."] },
          { who: "Camille", fr: "Comme Hugo ! Bon, demain, on va faire du parapente !", en: "Just like Hugo! Right, tomorrow we're going paragliding!" },
          { who: "you", fr: "Du parapente ? Euh... j'ai un peu peur !", en: "Paragliding? Um... I'm a bit scared!", wrong: ["Non merci, je n'ai pas soif.", "Oui, je faisais du parapente demain."] },
          { who: "Camille", fr: "Ne t'inquiète pas ! Le moniteur est très bon, et la vue est incroyable.", en: "Don't worry! The instructor is very good, and the view is incredible." },
          { who: "you", fr: "D'accord ! On va voler au-dessus du lac !", en: "OK! We're going to fly over the lake!", wrong: ["D'accord ! On volait au-dessus du lac demain !", "D'accord ! Je vais pêcher dans le train."] }
        ],
        questions: [
          { q: "Qui avait un chalet près du lac ?", qEn: "Who had a chalet near the lake?", options: ["Les parents de Karim", "Les grands-parents de Camille", "Léa"], a: 1 },
          { q: "Qu'est-ce que Hugo faisait toujours ?", qEn: "What was Hugo always doing?", options: ["Il tombait dans la rivière", "Il dormait au chalet", "Il faisait du ski"], a: 0 },
          { q: "Quel sport est-ce que tu pratiquais ?", qEn: "Which sport did you play?", options: ["Le ski", "Le tennis", "Le foot"], a: 2 },
          { q: "Qu'est-ce que vous allez faire demain ?", qEn: "What are you going to do tomorrow?", options: ["Une randonnée", "Du parapente", "Du ski"], a: 1 }
        ]
      },
      reading: {
        title: "Les souvenirs de Papi",
        text: "Je m'appelle Paul Laurent et j'ai quatre-vingts ans. Je suis né à Annecy. Quand j'étais petit, la ville était calme et il n'y avait pas beaucoup de touristes. Mon père était pêcheur. Tous les matins, il partait très tôt sur le lac avec son bateau, et le soir, nous mangions son poisson. L'été, mes copains et moi, nous nous baignions dans le lac et nous grimpions dans la montagne. L'hiver, il faisait très froid et il neigeait souvent. Le dimanche, nous faisions du ski près du chalet de mon oncle. Plus tard, Camille et Hugo venaient chez moi pendant les vacances. Camille dessinait les montagnes et Hugo tombait toujours dans la rivière ! Aujourd'hui, Annecy a beaucoup changé, mais le lac est toujours aussi beau.",
        en: "My name is Paul Laurent and I'm eighty years old. I was born in Annecy. When I was little, the town was quiet and there weren't many tourists. My father was a fisherman. Every morning he left very early on the lake in his boat, and in the evening we ate his fish. In summer, my friends and I swam in the lake and climbed in the mountains. In winter it was very cold and it often snowed. On Sundays we went skiing near my uncle's chalet. Later, Camille and Hugo used to come and stay with me during the holidays. Camille drew the mountains and Hugo was always falling into the river! Today Annecy has changed a lot, but the lake is still just as beautiful.",
        glossary: {
          "je suis né": "I was born",
          "quand j'étais petit": "when I was little",
          "il n'y avait pas": "there weren't",
          "pêcheur": "fisherman",
          "il partait": "he used to leave",
          "très tôt": "very early",
          "bateau": "boat",
          "mes copains": "my friends; my pals",
          "nous nous baignions": "we used to swim",
          "nous grimpions": "we used to climb",
          "il neigeait": "it snowed; it used to snow",
          "oncle": "uncle",
          "plus tard": "later",
          "dessinait": "used to draw",
          "a beaucoup changé": "has changed a lot",
          "toujours aussi beau": "still just as beautiful"
        },
        questions: [
          { q: "Quel était le métier du père de Paul ?", qEn: "What was Paul's father's job?", options: ["Moniteur de ski", "Pêcheur", "Cuisinier"], a: 1 },
          { q: "Qu'est-ce que Paul faisait l'été ?", qEn: "What did Paul do in summer?", options: ["Il faisait du ski", "Il travaillait à Lyon", "Il se baignait dans le lac"], a: 2 },
          { q: "Qu'est-ce que Camille faisait pendant les vacances ?", qEn: "What did Camille do during the holidays?", options: ["Elle dessinait les montagnes", "Elle pêchait avec son père", "Elle tombait dans la rivière"], a: 0 },
          { q: "Comment est le lac aujourd'hui ?", qEn: "What is the lake like today?", options: ["Plus petit", "Très pollué", "Toujours aussi beau"], a: 2 }
        ]
      },
      postcard: {
        title: "Le lac d'Annecy",
        fact: "Lake Annecy is often described as the cleanest lake in Europe. By the 1950s it was starting to suffer from pollution, so the towns around it joined forces to build a sewer network running right round the shore, a pioneering project in France at the time.",
        factFr: "Dans les années 1950, le lac commençait à être pollué ; aujourd'hui, son eau est très propre."
      }
    },
    {
      id: "a2u5",
      title: "Marseille, le Vieux-Port",
      titleEn: "Marseille, the Old Port",
      topic: "Shopping, clothes & markets",
      place: "Vieux-Port, Marseille",
      icon: "🛍️",
      scene: "You've reached the Mediterranean! Karim, your waiter friend from Montmartre, is home in Marseille for the summer and welcomes you into his family. His sister Yasmine offers to take you shopping before a day at the beach.",
      goals: ["Shop for clothes and ask about sizes, prices and discounts", "Compare things and say which is the best", "Point things out with ce, cet, cette and ces"],
      vocab: [
        { fr: "la taille", en: "size (clothes); height", g: "f", ex: "Vous faites quelle taille ?", exEn: "What size are you?" },
        { fr: "la pointure", en: "shoe size", g: "f", ex: "Quelle est votre pointure ?", exEn: "What's your shoe size?" },
        { fr: "essayer", en: "to try on; to try", ex: "Je voudrais essayer ce pantalon.", exEn: "I'd like to try on these trousers." },
        { fr: "la cabine d'essayage", en: "fitting room", g: "f", ex: "La cabine d'essayage est au fond.", exEn: "The fitting room is at the back." },
        { fr: "la boutique", en: "shop; boutique", g: "f", ex: "Cette boutique vend des vêtements de plage.", exEn: "This shop sells beachwear." },
        { fr: "les soldes", en: "sales", g: "m", ex: "Les soldes commencent mercredi.", exEn: "The sales start on Wednesday." },
        { fr: "la réduction", en: "discount; reduction", g: "f", ex: "Il y a une réduction de vingt pour cent.", exEn: "There's a twenty percent discount." },
        { fr: "bon marché", en: "cheap; inexpensive", ex: "Ces sandales sont bon marché.", exEn: "These sandals are cheap." },
        { fr: "à la mode", en: "fashionable; trendy", ex: "Cette couleur est très à la mode.", exEn: "This colour is very fashionable." },
        { fr: "large", en: "loose; wide (not 'large')", ex: "Le pantalon est trop large.", exEn: "The trousers are too loose." },
        { fr: "serré", en: "tight (f: serrée)", ex: "Ce jean est un peu serré.", exEn: "These jeans are a bit tight." },
        { fr: "en espèces", en: "in cash", ex: "Au marché, on paie souvent en espèces.", exEn: "At the market, people often pay in cash." },
        { fr: "échanger", en: "to exchange", ex: "J'ai échangé le maillot contre une taille plus grande.", exEn: "I exchanged the swimsuit for a bigger size." },
        { fr: "le marchand", en: "stallholder; shopkeeper (f: la marchande)", g: "m", ex: "Le marchand de savon est très sympa.", exEn: "The soap seller is very friendly." },
        { fr: "le savon", en: "soap", g: "m", ex: "Le savon de Marseille est célèbre.", exEn: "Marseille soap is famous." },
        { fr: "le cadeau", en: "present; gift", g: "m", ex: "C'est un cadeau pour ma mère.", exEn: "It's a present for my mother." },
        { fr: "le maillot de bain", en: "swimsuit; swimming trunks", g: "m", ex: "J'ai oublié mon maillot de bain !", exEn: "I've forgotten my swimsuit!" },
        { fr: "les lunettes de soleil", en: "sunglasses", g: "f", ex: "Ces lunettes de soleil sont super !", exEn: "These sunglasses are great!" },
        { fr: "la casquette", en: "cap (baseball cap)", g: "f", ex: "Il fait chaud : mets ta casquette !", exEn: "It's hot: put your cap on!" },
        { fr: "le panier", en: "basket", g: "m", ex: "Ma mère va au marché avec son panier.", exEn: "My mother goes to the market with her basket." }
      ],
      phrases: [
        { fr: "Je cherche un maillot de bain.", en: "I'm looking for a swimsuit." },
        { fr: "Vous avez une taille plus grande ?", en: "Do you have a bigger size?" },
        { fr: "Je fais du M.", en: "I'm a medium." },
        { fr: "Où sont les cabines d'essayage ?", en: "Where are the fitting rooms?" },
        { fr: "C'est en solde ?", en: "Is it on sale?" },
        { fr: "Il est trop serré.", en: "It's too tight." },
        { fr: "Vous acceptez la carte ?", en: "Do you take cards?" },
        { fr: "C'est moins cher au marché.", en: "It's cheaper at the market." },
        { fr: "Je vais réfléchir.", en: "I'll think about it." }
      ],
      grammar: [
        {
          title: "Comparer : plus, moins, aussi",
          titleEn: "Comparatives and superlatives",
          explain: "To compare, use <b>plus</b> (more), <b>moins</b> (less) or <b>aussi</b> (as) + adjective + <b>que</b>: <i>Marseille est plus grande que Lyon.</i><br>For the superlative, add the article: <b>le / la / les plus</b> or <b>moins</b> + adjective, and use <b>de</b> for 'in': <i>le marché le plus animé de la ville</i>.<br>Irregular: <b>bon → meilleur → le meilleur</b>, and <b>bien → mieux</b>.",
          table: [["plus … que", "more … than"], ["moins … que", "less … than"], ["aussi … que", "as … as"], ["le / la / les plus …", "the most …"], ["meilleur(e)(s)", "better"], ["mieux", "better (adverb)"]],
          examples: [
            { fr: "Le marché est moins cher que la boutique.", en: "The market is cheaper than the shop." },
            { fr: "C'est la plus belle plage de Marseille !", en: "It's the most beautiful beach in Marseille!" },
            { fr: "Yasmine danse mieux que Karim.", en: "Yasmine dances better than Karim." }
          ],
          drills: [
            { q: "Marseille est ___ grande que Lyon.", a: "plus", options: ["plus", "moins", "aussi"], en: "Marseille is bigger than Lyon." },
            { q: "La casquette coûte 10 euros et le chapeau 25 euros : la casquette est ___ chère.", a: "moins", options: ["moins", "plus", "aussi"], en: "The cap costs 10 euros and the hat 25 euros: the cap is cheaper." },
            { q: "Ce maillot est aussi joli ___ l'autre.", a: "que", options: ["que", "comme", "de"], en: "This swimsuit is as nice as the other one." },
            { q: "Pour Karim, la bouillabaisse est ___ que la quenelle !", a: "meilleure", options: ["meilleure", "plus bonne", "mieux"], en: "For Karim, bouillabaisse is better than quenelle!" },
            { q: "Karim cuisine ___ que moi.", a: "mieux", options: ["mieux", "meilleur", "plus bien"], en: "Karim cooks better than me." },
            { q: "Noailles est le marché le ___ animé de la ville.", a: "plus", options: ["plus", "que", "aussi"], en: "Noailles is the liveliest market in the city." },
            { q: "C'est la ___ boutique de la rue !", a: "meilleure", options: ["meilleure", "meilleur", "mieux"], en: "It's the best shop in the street!" },
            { q: "C'est la robe ___ chère de la boutique : quinze euros !", a: "la moins", options: ["la moins", "moins", "le moins"], en: "It's the cheapest dress in the shop: fifteen euros!" },
            { q: "Le Vieux-Port est l'endroit le plus animé ___ Marseille.", a: "de", options: ["de", "que", "dans"], en: "The Old Port is the liveliest place in Marseille." },
            { q: "Hugo est ___ drôle de la famille.", a: "le plus", options: ["le plus", "plus", "le mieux"], en: "Hugo is the funniest in the family." }
          ]
        },
        {
          title: "Ce, cet, cette, ces",
          titleEn: "Demonstratives (this / that / these)",
          explain: "Demonstratives point at things: <i>this, that, these, those</i>. They agree with the noun: <b>ce</b> + masculine (<i>ce maillot</i>), <b>cet</b> + masculine starting with a vowel or silent h (<i>cet article, cet hôtel</i>), <b>cette</b> + feminine (<i>cette casquette</i>), <b>ces</b> + plural (<i>ces lunettes</i>).<br>Add <b>-ci</b> (here) or <b>-là</b> (there) to contrast: <i>ce pull-ci ou ce pull-là ?</i>",
          table: [["ce", "maillot", "m"], ["cet", "article; hôtel", "m + vowel or silent h"], ["cette", "casquette", "f"], ["ces", "lunettes", "pl"]],
          examples: [
            { fr: "Combien coûte cette casquette ?", en: "How much is this cap?" },
            { fr: "Cet été, je vais à la plage tous les jours.", en: "This summer I'm going to the beach every day." },
            { fr: "Tu préfères ce maillot-ci ou ce maillot-là ?", en: "Do you prefer this swimsuit or that one?" }
          ],
          drills: [
            { q: "___ casquette est trop petite.", a: "Cette", options: ["Cette", "Ce", "Cet"], en: "This cap is too small." },
            { q: "Je voudrais essayer ___ maillot de bain.", a: "ce", options: ["ce", "cet", "cette"], en: "I'd like to try on this swimsuit." },
            { q: "Combien coûtent ___ lunettes ?", a: "ces", options: ["ces", "cette", "ce"], en: "How much are these glasses?" },
            { q: "___ homme est le marchand de savon.", a: "Cet", options: ["Cet", "Ce", "Cette"], en: "This man is the soap seller." },
            { q: "Tu aimes ___ boutique ?", a: "cette", options: ["cette", "ce", "ces"], en: "Do you like this shop?" },
            { q: "___ article est en solde ?", a: "Cet", options: ["Cet", "Ce", "Cette"], en: "Is this item on sale?" },
            { q: "Je préfère ___ sandales-là.", a: "ces", options: ["ces", "cette", "ce"], en: "I prefer those sandals." },
            { q: "___ hôtel est près du Vieux-Port.", a: "Cet", options: ["Cet", "Ce", "Cette"], en: "This hotel is near the Old Port." },
            { q: "___ savon sent la lavande.", a: "Ce", options: ["Ce", "Cet", "Cette"], en: "This soap smells of lavender." },
            { q: "___ année, les soldes commencent en janvier.", a: "Cette", options: ["Cette", "Cet", "Ce"], en: "This year the sales start in January." }
          ]
        }
      ],
      dialogue: {
        title: "Dans une boutique",
        setting: "Yasmine, Karim's sister, takes you to a small clothes shop near the Vieux-Port.",
        lines: [
          { who: "La vendeuse", fr: "Bonjour ! Vous cherchez quelque chose ?", en: "Hello! Are you looking for something?" },
          { who: "you", fr: "Oui, je cherche un maillot de bain pour la plage.", en: "Yes, I'm looking for a swimsuit for the beach.", wrong: ["Oui, je cherche la gare Saint-Charles.", "Non, je cherche cet maillot."] },
          { who: "La vendeuse", fr: "Quelle taille faites-vous ?", en: "What size are you?" },
          { who: "you", fr: "Je fais du M, je crois.", en: "I'm a medium, I think.", wrong: ["Je fais de la randonnée.", "Je fais la cuisine ce soir."] },
          { who: "La vendeuse", fr: "Voilà. Ce maillot bleu est très à la mode cette année.", en: "Here you are. This blue swimsuit is very fashionable this year." },
          { who: "you", fr: "Il est joli ! Où est la cabine d'essayage ?", en: "It's nice! Where's the fitting room?", wrong: ["Il est joli ! Où est cet cabine ?", "Il est joli ! Je vais prendre le TGV."] },
          { who: "La vendeuse", fr: "Au fond, à droite.", en: "At the back, on the right." },
          { who: "Yasmine", fr: "Alors ? Il est bien ?", en: "So? Is it OK?" },
          { who: "you", fr: "Il est un peu serré. Vous avez une taille plus grande ?", en: "It's a bit tight. Do you have a bigger size?", wrong: ["Il est un peu serré. Vous avez une taille plus petite ?", "Il est trop large. Vous avez une taille plus grande ?"] },
          { who: "La vendeuse", fr: "Oui, voilà le L. Et ce modèle est en solde : moins vingt pour cent !", en: "Yes, here's the large. And this model is on sale: twenty percent off!" },
          { who: "you", fr: "Parfait ! Et ces lunettes de soleil, elles coûtent combien ?", en: "Perfect! And these sunglasses, how much are they?", wrong: ["Parfait ! Et cette lunettes de soleil, elle coûte combien ?", "Parfait ! Et ces lunettes de soleil, elles sont en retard ?"] },
          { who: "La vendeuse", fr: "Trente euros. Ce sont les moins chères de la boutique.", en: "Thirty euros. They're the cheapest in the shop." },
          { who: "Yasmine", fr: "Achète le maillot ici, mais pas les lunettes : au marché de Noailles, elles sont moins chères !", en: "Buy the swimsuit here, but not the sunglasses: at the Noailles market they're cheaper!" },
          { who: "you", fr: "Bonne idée ! Je prends juste le maillot, alors.", en: "Good idea! I'll just take the swimsuit, then.", wrong: ["Bonne idée ! Je prends le marché, alors.", "Non merci, je n'ai pas de maillot."] }
        ],
        questions: [
          { q: "Qu'est-ce que tu cherches ?", qEn: "What are you looking for?", options: ["Une casquette", "Un maillot de bain", "Des chaussures"], a: 1 },
          { q: "Quel est le problème avec le premier maillot ?", qEn: "What's the problem with the first swimsuit?", options: ["Il est trop cher", "Il est trop large", "Il est un peu serré"], a: 2 },
          { q: "Quelle est la réduction sur le maillot ?", qEn: "What's the discount on the swimsuit?", options: ["Moins vingt pour cent", "Moins dix pour cent", "Moins cinquante pour cent"], a: 0 },
          { q: "Selon Yasmine, où est-ce que les lunettes sont moins chères ?", qEn: "According to Yasmine, where are the sunglasses cheaper?", options: ["Au Vieux-Port", "À Lyon", "Au marché de Noailles"], a: 2 }
        ]
      },
      reading: {
        title: "Mon Marseille, par Karim",
        text: "Bienvenue à Marseille ! Je m'appelle Karim et voici ma ville. Marseille est la plus vieille ville de France : des marins grecs ont fondé Massalia il y a plus de 2 600 ans. Elle est plus grande que Lyon et, à mon avis, elle est aussi plus belle ! Quand je suis à Marseille, le samedi matin, j'aime aller au Vieux-Port avec ma mère. Sur le quai, les pêcheurs vendent le poisson du matin : c'est le poisson le plus frais de la ville. Ensuite, nous allons au marché de Noailles. Ce marché est plus petit que le marché de la Bastille, à Paris, mais il est plus animé et moins cher. On trouve des épices, des fruits et des tissus de toutes les couleurs. Ma mère achète toujours son savon chez le même marchand : pour elle, c'est le meilleur savon du monde !",
        en: "Welcome to Marseille! My name is Karim and this is my city. Marseille is the oldest city in France: Greek sailors founded Massalia more than 2,600 years ago. It's bigger than Lyon and, in my opinion, it's more beautiful too! When I'm in Marseille, on Saturday mornings I like going to the Old Port with my mother. On the quay, the fishermen sell the morning's catch: it's the freshest fish in the city. Then we go to the Noailles market. This market is smaller than the Bastille market in Paris, but it's livelier and cheaper. You find spices, fruit and fabrics of every colour. My mother always buys her soap from the same stallholder: for her, it's the best soap in the world!",
        glossary: {
          "la plus vieille": "the oldest",
          "des marins grecs": "Greek sailors",
          "ont fondé": "founded (fonder)",
          "il y a plus de 2 600 ans": "more than 2,600 years ago",
          "à mon avis": "in my opinion",
          "aussi plus belle": "more beautiful too",
          "les pêcheurs": "the fishermen",
          "vendent": "sell (vendre)",
          "le plus frais": "the freshest",
          "plus petit que": "smaller than",
          "plus animé": "livelier",
          "moins cher": "cheaper",
          "des épices": "spices",
          "des tissus": "fabrics",
          "de toutes les couleurs": "of every colour",
          "le même marchand": "the same stallholder",
          "le meilleur": "the best"
        },
        questions: [
          { q: "Qui a fondé Marseille ?", qEn: "Who founded Marseille?", options: ["Les Romains", "Des marins grecs", "Des pêcheurs italiens"], a: 1 },
          { q: "Avec qui Karim va-t-il au Vieux-Port ?", qEn: "Who does Karim go to the Old Port with?", options: ["Avec Léa", "Avec sa sœur", "Avec sa mère"], a: 2 },
          { q: "Comment est le marché de Noailles ?", qEn: "What is the Noailles market like?", options: ["Plus animé et moins cher", "Plus grand et plus cher", "Plus calme que la Bastille"], a: 0 },
          { q: "Où est le poisson le plus frais de la ville ?", qEn: "Where is the freshest fish in the city?", options: ["Au marché de Noailles", "Sur le quai du Vieux-Port", "Dans les boutiques"], a: 1 }
        ]
      },
      postcard: {
        title: "Le Vieux-Port",
        fact: "Marseille was founded around 600 BC by Greek sailors from Phocaea, who called it Massalia, which makes it France's oldest city. Every morning, fishermen still sell their catch straight from their boats on the quayside of the Vieux-Port.",
        factFr: "Marseille est la plus vieille ville de France."
      }
    },
    {
      id: "a2u6",
      title: "Chez le médecin",
      titleEn: "At the doctor's",
      topic: "Body, health & the pharmacy",
      place: "Marseille",
      icon: "🩺",
      scene: "Yesterday you went hiking in the Calanques with Karim: too much sun, and a nasty slip on the rocks. This morning your ankle hurts, so Karim gets you an appointment with his family doctor, Dr Roux. After that, it's off to the pharmacy.",
      goals: ["Name parts of the body and say where it hurts", "Describe simple symptoms to a doctor or pharmacist", "Replace nouns with the object pronouns le, la, l' and les"],
      vocab: [
        { fr: "le médecin", en: "doctor", g: "m", ex: "Je vais chez le médecin à dix heures.", exEn: "I'm going to the doctor's at ten." },
        { fr: "malade", en: "ill; sick", ex: "Hugo est malade aujourd'hui.", exEn: "Hugo is ill today." },
        { fr: "la tête", en: "head", g: "f", ex: "J'ai mal à la tête.", exEn: "I have a headache." },
        { fr: "le ventre", en: "stomach; belly", g: "m", ex: "Il a mal au ventre après le repas.", exEn: "He has a stomach ache after the meal." },
        { fr: "la gorge", en: "throat", g: "f", ex: "Tu as mal à la gorge ?", exEn: "Do you have a sore throat?" },
        { fr: "le dos", en: "back", g: "m", ex: "J'ai mal au dos après le voyage.", exEn: "My back hurts after the journey." },
        { fr: "le bras", en: "arm", g: "m", ex: "Hugo s'est cassé le bras au foot.", exEn: "Hugo broke his arm playing football." },
        { fr: "la jambe", en: "leg", g: "f", ex: "J'ai mal aux jambes après la randonnée.", exEn: "My legs hurt after the hike." },
        { fr: "le pied", en: "foot", g: "m", ex: "On va au port à pied.", exEn: "We're walking to the port." },
        { fr: "la cheville", en: "ankle", g: "f", ex: "Karim a mal à la cheville.", exEn: "Karim's ankle hurts." },
        { fr: "la dent", en: "tooth", g: "f", ex: "J'ai mal aux dents.", exEn: "I have toothache." },
        { fr: "l'oreille", en: "ear", g: "f", ex: "L'enfant a mal à l'oreille.", exEn: "The child has earache." },
        { fr: "la fièvre", en: "fever; temperature", g: "f", ex: "Vous avez de la fièvre ?", exEn: "Do you have a temperature?" },
        { fr: "le rhume", en: "cold (illness)", g: "m", ex: "J'ai un rhume.", exEn: "I have a cold." },
        { fr: "tousser", en: "to cough", ex: "Il tousse beaucoup la nuit.", exEn: "He coughs a lot at night." },
        { fr: "le coup de soleil", en: "sunburn", g: "m", ex: "Attention aux coups de soleil !", exEn: "Watch out for sunburn!" },
        { fr: "se reposer", en: "to rest", ex: "Reposez-vous pendant trois jours.", exEn: "Rest for three days." },
        { fr: "la pharmacie", en: "pharmacy; chemist's", g: "f", ex: "La pharmacie est ouverte le dimanche ?", exEn: "Is the pharmacy open on Sundays?" },
        { fr: "le médicament", en: "medicine; medication", g: "m", ex: "Je prends ce médicament le matin.", exEn: "I take this medicine in the morning." },
        { fr: "l'ordonnance", en: "prescription", g: "f", ex: "Voici votre ordonnance.", exEn: "Here is your prescription." }
      ],
      phrases: [
        { fr: "Je voudrais prendre rendez-vous.", en: "I'd like to make an appointment." },
        { fr: "Qu'est-ce qui ne va pas ?", en: "What's wrong?" },
        { fr: "J'ai mal ici.", en: "It hurts here." },
        { fr: "Je ne me sens pas bien.", en: "I don't feel well." },
        { fr: "J'ai de la fièvre.", en: "I have a temperature." },
        { fr: "Je suis allergique à la pénicilline.", en: "I'm allergic to penicillin." },
        { fr: "C'est grave ?", en: "Is it serious?" },
        { fr: "Combien de fois par jour ?", en: "How many times a day?" },
        { fr: "Bon rétablissement !", en: "Get well soon!" }
      ],
      grammar: [
        {
          title: "Avoir mal à...",
          titleEn: "Saying where it hurts",
          explain: "To say something hurts, use <b>avoir mal à</b> + the body part. Remember the contractions: <b>à + le = au</b>, <b>à + les = aux</b>; <i>à la</i> and <i>à l'</i> don't change.<br><i>J'ai mal <b>au</b> dos, <b>à la</b> tête, <b>à l'</b>oreille, <b>aux</b> dents.</i><br>To ask where: <i>Où est-ce que vous avez mal ?</i>",
          table: [["au", "ventre, dos, bras, pied", "m"], ["à la", "tête, gorge, jambe, cheville", "f"], ["à l'", "oreille", "before a vowel"], ["aux", "dents, pieds, jambes", "pl"]],
          examples: [
            { fr: "J'ai mal à la gorge.", en: "I have a sore throat." },
            { fr: "Karim a mal au bras.", en: "Karim's arm hurts." },
            { fr: "Les enfants ont mal aux dents.", en: "The children have toothache." }
          ],
          drills: [
            { q: "J'ai mal ___ tête.", a: "à la", options: ["à la", "au", "aux"], en: "I have a headache." },
            { q: "Hugo a mal ___ ventre.", a: "au", options: ["au", "à la", "à le"], en: "Hugo has a stomach ache." },
            { q: "Tu as mal ___ dents ?", a: "aux", options: ["aux", "au", "à les"], en: "Do you have toothache?" },
            { q: "Elle a mal à ___.", a: "l'oreille", options: ["l'oreille", "la oreille", "le oreille"], en: "She has earache." },
            { q: "Nous avons mal ___ pieds après la randonnée.", a: "aux", options: ["aux", "au", "à l'"], en: "Our feet hurt after the hike." },
            { q: "J'ai mal ___ dos.", a: "au", options: ["au", "à la", "aux"], en: "My back hurts." },
            { q: "Vous avez mal ___ gorge ?", a: "à la", options: ["à la", "au", "à l'"], en: "Do you have a sore throat?" },
            { q: "Karim ___ mal à la cheville.", a: "a", options: ["a", "est", "as"], en: "Karim's ankle hurts." },
            { q: "Les enfants ___ mal au ventre.", a: "ont", options: ["ont", "sont", "a"], en: "The children have stomach aches." },
            { q: "Où est-ce que vous avez ___ ?", a: "mal", options: ["mal", "malade", "mauvais"], en: "Where does it hurt?" }
          ]
        },
        {
          title: "Les pronoms le, la, l', les",
          titleEn: "Direct object pronouns",
          explain: "To avoid repeating a noun, replace it with <b>le</b> (m), <b>la</b> (f), <b>l'</b> (before a vowel) or <b>les</b> (plural): <i>Le médicament ? Je <b>le</b> prends le soir.</i><br>The pronoun goes <b>before the verb</b>: <i>Je ne <b>la</b> trouve pas.</i> With <i>aller</i> + infinitive, it goes before the infinitive: <i>Je vais <b>les</b> acheter.</i><br>In the passé composé it goes before <i>avoir</i>, and the participle agrees with it: <i>La crème ? Je <b>l'</b>ai achetée.</i>",
          table: [["le", "him; it (m)"], ["la", "her; it (f)"], ["l'", "him; her; it (before a vowel)"], ["les", "them"]],
          examples: [
            { fr: "L'ordonnance ? Le pharmacien la lit.", en: "The prescription? The pharmacist reads it." },
            { fr: "Les comprimés, vous les prenez le soir.", en: "The tablets: you take them in the evening." },
            { fr: "Le médecin ? Je vais le voir demain.", en: "The doctor? I'm going to see him tomorrow." }
          ],
          drills: [
            { q: "Le médicament ? Je ___ prends le matin.", a: "le", options: ["le", "la", "les"], en: "The medicine? I take it in the morning." },
            { q: "La crème solaire ? Tu ___ mets avant la plage.", a: "la", options: ["la", "le", "les"], en: "The sun cream? You put it on before the beach." },
            { q: "Les comprimés ? Vous ___ prenez avec de l'eau.", a: "les", options: ["les", "le", "leur"], en: "The tablets? You take them with water." },
            { q: "L'ordonnance ? Le pharmacien ___ prépare.", a: "la", options: ["la", "le", "les"], en: "The prescription? The pharmacist prepares it." },
            { q: "La pharmacie ? Je vais ___ chercher sur mon téléphone.", a: "la", options: ["la", "le", "les"], en: "The pharmacy? I'm going to look for it on my phone." },
            { q: "Karim ? Je ___ vois ce soir.", a: "le", options: ["le", "la", "lui"], en: "Karim? I'm seeing him tonight." },
            { q: "Camille et Hugo ? Je ___ retrouve au Vieux-Port.", a: "les", options: ["les", "leur", "la"], en: "Camille and Hugo? I'm meeting them at the Old Port." },
            { q: "Ce médicament ? Non, je ___ prends pas.", a: "ne le", options: ["ne le", "le ne", "ne pas le"], en: "This medicine? No, I don't take it." },
            { q: "La crème ? Je ___ achetée hier.", a: "l'ai", options: ["l'ai", "ai la", "la ai"], en: "The cream? I bought it yesterday." },
            { q: "Le rendez-vous ? Je vais ___ prendre pour lundi.", a: "le", options: ["le", "la", "les"], en: "The appointment? I'm going to make it for Monday." }
          ]
        }
      ],
      dialogue: {
        title: "Chez le docteur Roux",
        setting: "Karim waits outside while you sit down in Dr Roux's consulting room.",
        lines: [
          { who: "Docteur Roux", fr: "Bonjour ! Asseyez-vous. Qu'est-ce qui ne va pas ?", en: "Hello! Have a seat. What's wrong?" },
          { who: "you", fr: "Bonjour, docteur. J'ai mal à la cheville.", en: "Hello, doctor. My ankle hurts.", wrong: ["Bonjour, docteur. J'ai mal au cheville.", "Bonjour, docteur. Je suis mal à la cheville."] },
          { who: "Docteur Roux", fr: "Depuis quand ?", en: "Since when?" },
          { who: "you", fr: "Depuis hier. J'ai glissé sur un rocher dans les Calanques.", en: "Since yesterday. I slipped on a rock in the Calanques.", wrong: ["Depuis demain. Je vais glisser dans les Calanques.", "Depuis hier. J'ai mal à la randonnée."] },
          { who: "Docteur Roux", fr: "Je vais regarder... Et ici, vous avez mal ?", en: "Let me have a look... And here, does it hurt?" },
          { who: "you", fr: "Oui, un peu. Et j'ai aussi mal au dos.", en: "Yes, a little. And my back hurts too.", wrong: ["Oui, j'ai mal à l'ici.", "Non, je n'ai pas de cheville."] },
          { who: "Docteur Roux", fr: "Ce n'est pas grave. Vous avez de la fièvre ?", en: "It's not serious. Do you have a temperature?" },
          { who: "you", fr: "Non, mais j'ai un gros coup de soleil !", en: "No, but I have a bad sunburn!", wrong: ["Oui, j'ai mal à la fièvre.", "Non, je n'ai pas de dos."] },
          { who: "Docteur Roux", fr: "Voici une ordonnance : une crème pour la cheville et des comprimés pour le dos.", en: "Here's a prescription: a cream for your ankle and tablets for your back." },
          { who: "you", fr: "Merci. Et les comprimés, je les prends quand ?", en: "Thank you. And the tablets, when do I take them?", wrong: ["Merci. Et les comprimés, je le prends quand ?", "Merci. Et les comprimés, je leur prends quand ?"] },
          { who: "Docteur Roux", fr: "Vous les prenez matin et soir, pendant cinq jours. Et reposez-vous : pas de randonnée cette semaine !", en: "You take them morning and evening for five days. And rest: no hiking this week!" },
          { who: "you", fr: "D'accord. Je vais me reposer chez Karim.", en: "OK. I'm going to rest at Karim's.", wrong: ["D'accord. Demain, je vais faire une grande randonnée.", "D'accord. Je vais les reposer chez Karim."] },
          { who: "Docteur Roux", fr: "Très bien. Et pour le coup de soleil, achetez de l'après-soleil à la pharmacie !", en: "Very good. And for the sunburn, buy some after-sun at the pharmacy!" },
          { who: "you", fr: "Merci, docteur. Au revoir !", en: "Thank you, doctor. Goodbye!", wrong: ["Bon rétablissement, docteur !", "Bon appétit, docteur !"] }
        ],
        questions: [
          { q: "Où est-ce que tu as mal ?", qEn: "Where does it hurt?", options: ["À la tête et au ventre", "À la cheville et au dos", "Aux dents et à la gorge"], a: 1 },
          { q: "Où est-ce que tu as glissé ?", qEn: "Where did you slip?", options: ["Dans les Calanques", "Au Vieux-Port", "Au marché"], a: 0 },
          { q: "Quand est-ce qu'on prend les comprimés ?", qEn: "When do you take the tablets?", options: ["Trois fois par jour", "Le soir seulement", "Matin et soir"], a: 2 },
          { q: "Qu'est-ce que le médecin conseille pour le coup de soleil ?", qEn: "What does the doctor recommend for the sunburn?", options: ["Des comprimés", "De l'après-soleil", "Une randonnée"], a: 1 }
        ]
      },
      reading: {
        title: "Message pour Camille",
        text: "Salut Camille ! Petit problème à Marseille... Hier, Karim et moi, nous avons fait une randonnée dans les Calanques. Le paysage était magnifique, mais il faisait très chaud et j'ai oublié ma crème solaire. Résultat : j'ai un énorme coup de soleil ! Et puis, sur le chemin du retour, j'ai glissé sur un rocher. Ce matin, j'avais très mal à la cheville, alors Karim a appelé son médecin, le docteur Roux. Ensuite, nous sommes allés à la pharmacie. La pharmacienne a regardé l'ordonnance et elle l'a préparée tout de suite. J'ai une crème pour la cheville : je la mets deux fois par jour. J'ai aussi des comprimés pour le dos : je les prends matin et soir. Pas de sport cette semaine ! Alors aujourd'hui, je reste sur la terrasse de Karim, avec un livre et une glace. Bisous !",
        en: "Hi Camille! A little problem in Marseille... Yesterday Karim and I went hiking in the Calanques. The scenery was magnificent, but it was very hot and I forgot my sun cream. The result: I have a huge sunburn! And then, on the way back, I slipped on a rock. This morning my ankle hurt a lot, so Karim called his doctor, Dr Roux. Then we went to the pharmacy. The pharmacist looked at the prescription and prepared it straight away. I have a cream for my ankle: I put it on twice a day. I also have tablets for my back: I take them morning and evening. No sport this week! So today I'm staying on Karim's terrace with a book and an ice cream. Love!",
        glossary: {
          "petit problème": "small problem",
          "j'ai oublié": "I forgot",
          "résultat": "result; the upshot",
          "énorme": "huge",
          "sur le chemin du retour": "on the way back",
          "j'ai glissé": "I slipped",
          "un rocher": "a rock",
          "j'avais très mal": "it hurt a lot",
          "a appelé": "called (appeler)",
          "la pharmacienne": "the pharmacist (f)",
          "l'a préparée": "prepared it",
          "je la mets": "I put it on",
          "je les prends": "I take them",
          "la terrasse": "the terrace",
          "une glace": "an ice cream"
        },
        questions: [
          { q: "Pourquoi est-ce que tu as un coup de soleil ?", qEn: "Why do you have sunburn?", options: ["Tu as oublié ta crème solaire", "Tu as nagé toute la journée", "Tu n'as pas pris de casquette"], a: 0 },
          { q: "Qu'est-ce qui s'est passé sur le chemin du retour ?", qEn: "What happened on the way back?", options: ["Tu as perdu ton téléphone", "Tu as glissé sur un rocher", "Karim a eu mal au ventre"], a: 1 },
          { q: "Qui a préparé l'ordonnance ?", qEn: "Who prepared the prescription?", options: ["Le docteur Roux", "Karim", "La pharmacienne"], a: 2 },
          { q: "Quand est-ce que tu mets la crème ?", qEn: "When do you put the cream on?", options: ["Deux fois par jour", "Une fois par semaine", "Avec le repas"], a: 0 }
        ]
      },
      postcard: {
        title: "La croix verte",
        fact: "In France, pharmacies are easy to spot thanks to their green cross, often lit up in neon. Only qualified pharmacists are allowed to own a pharmacy, and in every area a 'pharmacie de garde' takes its turn to stay open at night and on Sundays.",
        factFr: "En France, une croix verte indique une pharmacie."
      }
    },
    {
      id: "a2u7",
      title: "Le festival d'Avignon",
      titleEn: "The Avignon Festival",
      topic: "Invitations, plans & theatre",
      place: "Avignon",
      icon: "🎭",
      scene: "It's July and Avignon has turned into one huge stage: actors in costume fill the streets, handing out flyers for their shows. Hugo has come down from Paris for the festival, and he has big plans for your evening.",
      goals: ["Invite someone, and accept or decline politely", "Say what you can, want or have to do", "Use lui and leur to avoid repeating people"],
      vocab: [
        { fr: "le spectacle", en: "show; performance", g: "m", ex: "Le spectacle commence à 21 heures.", exEn: "The show starts at 9 p.m." },
        { fr: "la pièce", en: "play; room; coin", g: "f", ex: "C'est une pièce de Molière.", exEn: "It's a play by Molière." },
        { fr: "la séance", en: "showing; session", g: "f", ex: "Il y a une séance à 18 heures.", exEn: "There's a showing at 6 p.m." },
        { fr: "le comédien", en: "actor (f: la comédienne)", g: "m", ex: "Les comédiens jouent dans la rue.", exEn: "The actors perform in the street." },
        { fr: "la scène", en: "stage; scene", g: "f", ex: "La comédienne entre en scène.", exEn: "The actress comes on stage." },
        { fr: "le public", en: "audience; public", g: "m", ex: "Le public applaudit.", exEn: "The audience applauds." },
        { fr: "le programme", en: "programme; schedule", g: "m", ex: "Tu as regardé le programme du festival ?", exEn: "Have you looked at the festival programme?" },
        { fr: "la comédie", en: "comedy", g: "f", ex: "Je préfère les comédies aux tragédies.", exEn: "I prefer comedies to tragedies." },
        { fr: "l'entracte", en: "interval; intermission", g: "m", ex: "Pendant l'entracte, on va boire un verre.", exEn: "During the interval we're going to have a drink." },
        { fr: "le tract", en: "flyer; leaflet", g: "m", ex: "Une comédienne m'a donné un tract.", exEn: "An actress gave me a flyer." },
        { fr: "inviter", en: "to invite; to treat", ex: "Je t'invite au théâtre ce soir !", exEn: "I'm taking you to the theatre tonight, my treat!" },
        { fr: "l'invitation", en: "invitation", g: "f", ex: "Merci pour l'invitation !", exEn: "Thanks for the invitation!" },
        { fr: "accepter", en: "to accept", ex: "J'accepte avec plaisir.", exEn: "I accept with pleasure." },
        { fr: "refuser", en: "to refuse; to turn down", ex: "Il ne peut pas refuser une invitation.", exEn: "He can't turn down an invitation." },
        { fr: "libre", en: "free; available", ex: "Tu es libre samedi soir ?", exEn: "Are you free on Saturday evening?" },
        { fr: "occupé", en: "busy (f: occupée)", ex: "Désolé, je suis occupé ce soir.", exEn: "Sorry, I'm busy tonight." },
        { fr: "complet", en: "sold out; full (f: complète)", ex: "Le spectacle est complet.", exEn: "The show is sold out." },
        { fr: "avoir envie de", en: "to feel like; to fancy", ex: "J'ai envie de voir une comédie.", exEn: "I feel like seeing a comedy." },
        { fr: "applaudir", en: "to applaud; to clap", ex: "Tout le monde a applaudi.", exEn: "Everyone clapped." },
        { fr: "le rendez-vous", en: "meeting; date; appointment", g: "m", ex: "On a rendez-vous à huit heures devant le théâtre.", exEn: "We're meeting at eight in front of the theatre." }
      ],
      phrases: [
        { fr: "Tu veux venir avec moi ?", en: "Do you want to come with me?" },
        { fr: "Ça te dit d'aller au théâtre ?", en: "Do you fancy going to the theatre?" },
        { fr: "Avec plaisir !", en: "With pleasure!" },
        { fr: "Je veux bien.", en: "I'd like that; yes, please." },
        { fr: "Dommage, je ne peux pas : je dois travailler.", en: "Shame, I can't: I have to work." },
        { fr: "Une autre fois, peut-être ?", en: "Another time, maybe?" },
        { fr: "On se retrouve où ?", en: "Where shall we meet?" },
        { fr: "Rendez-vous à 20 heures devant le théâtre.", en: "Let's meet at 8 p.m. in front of the theatre." },
        { fr: "C'est complet ?", en: "Is it sold out?" }
      ],
      grammar: [
        {
          title: "Pouvoir, vouloir, devoir",
          titleEn: "Can, want, must",
          explain: "These three key verbs are followed by an <b>infinitive</b>: <i>Je <b>peux</b> venir</i> (I can come), <i>Je <b>veux</b> venir</i> (I want to come), <i>Je <b>dois</b> partir</i> (I must leave).<br>All three are irregular, so learn them together. Note the polite <i>je voudrais</i> (I'd like) and <i>je veux bien</i> (I'd be glad to).",
          table: [["je", "peux / veux / dois"], ["tu", "peux / veux / dois"], ["il / elle / on", "peut / veut / doit"], ["nous", "pouvons / voulons / devons"], ["vous", "pouvez / voulez / devez"], ["ils / elles", "peuvent / veulent / doivent"]],
          examples: [
            { fr: "Tu veux venir au théâtre ?", en: "Do you want to come to the theatre?" },
            { fr: "Désolé, je ne peux pas : je dois travailler.", en: "Sorry, I can't: I have to work." },
            { fr: "Nous devons réserver avant midi.", en: "We have to book before noon." }
          ],
          drills: [
            { q: "Tu ___ venir au théâtre ce soir ?", a: "veux", options: ["veux", "veut", "voulez"], en: "Do you want to come to the theatre tonight?" },
            { q: "Désolé, je ne ___ pas : je travaille.", a: "peux", options: ["peux", "peut", "pouvons"], en: "Sorry, I can't: I'm working." },
            { q: "Nous ___ acheter les billets avant midi.", a: "devons", options: ["devons", "devez", "doivent"], en: "We have to buy the tickets before noon." },
            { q: "Les comédiens ___ répéter tous les jours.", a: "doivent", options: ["doivent", "doit", "devons"], en: "The actors have to rehearse every day." },
            { q: "Vous ___ choisir votre place.", a: "pouvez", options: ["pouvez", "pouvons", "peuvent"], en: "You can choose your seat." },
            { q: "Hugo ___ voir une comédie, pas une tragédie.", a: "veut", options: ["veut", "veux", "veulent"], en: "Hugo wants to see a comedy, not a tragedy." },
            { q: "On ___ réserver : le spectacle est presque complet !", a: "doit", options: ["doit", "dois", "devons"], en: "We have to book: the show is almost sold out!" },
            { q: "Mes amis ___ venir avec nous.", a: "veulent", options: ["veulent", "veut", "voulons"], en: "My friends want to come with us." },
            { q: "Est-ce qu'elles ___ dîner avant la séance ?", a: "peuvent", options: ["peuvent", "peut", "pouvons"], en: "Can they have dinner before the showing?" },
            { q: "Je ne peux pas ___ ce soir.", a: "sortir", options: ["sortir", "sors", "sorti"], en: "I can't go out tonight." }
          ]
        },
        {
          title: "Les pronoms lui et leur",
          titleEn: "Indirect object pronouns",
          explain: "Many verbs take <b>à + person</b>: <i>parler à, téléphoner à, donner à, écrire à, répondre à, offrir à</i>. Replace <i>à + one person</i> with <b>lui</b> (to him / to her) and <i>à + several people</i> with <b>leur</b> (to them).<br>Like <i>le, la, les</i>, they go <b>before the verb</b>: <i>Je <b>lui</b> téléphone. Je vais <b>leur</b> écrire.</i><br>Careful: the pronoun <i>leur</i> never takes an <b>s</b>.",
          table: [["à Hugo / à Léa", "lui", "to him / to her"], ["à mes amis", "leur", "to them"], ["à moi / à toi", "me / te", "to me / to you"], ["à nous / à vous", "nous / vous", "to us / to you"]],
          examples: [
            { fr: "Tu parles à Léa ? Oui, je lui parle ce soir.", en: "Are you talking to Léa? Yes, I'm talking to her tonight." },
            { fr: "Nous leur avons dit bravo.", en: "We said well done to them." },
            { fr: "Je vais lui offrir des fleurs.", en: "I'm going to give her some flowers." }
          ],
          drills: [
            { q: "Tu parles à Hugo ? Oui, je ___ parle ce soir.", a: "lui", options: ["lui", "le", "leur"], en: "Are you talking to Hugo? Yes, I'm talking to him tonight." },
            { q: "Tu écris à tes parents ? Oui, je ___ écris une carte.", a: "leur", options: ["leur", "les", "lui"], en: "Are you writing to your parents? Yes, I'm writing them a card." },
            { q: "Karim donne un tract à Léa ? Oui, il ___ donne un tract.", a: "lui", options: ["lui", "la", "leur"], en: "Is Karim giving Léa a flyer? Yes, he's giving her a flyer." },
            { q: "Le comédien répond aux spectateurs ? Oui, il ___ répond.", a: "leur", options: ["leur", "leurs", "les"], en: "Does the actor answer the audience members? Yes, he answers them." },
            { q: "Tu téléphones à Camille ? Non, je ne ___ téléphone pas.", a: "lui", options: ["lui", "la", "le"], en: "Are you phoning Camille? No, I'm not phoning her." },
            { q: "On offre des fleurs aux comédiennes ? Oui, on ___ offre des fleurs.", a: "leur", options: ["leur", "les", "lui"], en: "Shall we give the actresses flowers? Yes, let's give them flowers." },
            { q: "Tu vas parler au directeur ? Oui, je vais ___ parler demain.", a: "lui", options: ["lui", "le", "leur"], en: "Are you going to talk to the director? Yes, I'm going to talk to him tomorrow." },
            { q: "Tu as écrit à Léa ? Oui, je ___ ai écrit hier.", a: "lui", options: ["lui", "l'", "la"], en: "Did you write to Léa? Yes, I wrote to her yesterday." },
            { q: "Tu dis bonjour à Madame Morel ? Oui, je ___ dis bonjour.", a: "lui", options: ["lui", "la", "leur"], en: "Do you say hello to Madame Morel? Yes, I say hello to her." },
            { q: "Ils montrent le programme à leurs amis ? Oui, ils ___ montrent le programme.", a: "leur", options: ["leur", "les", "lui"], en: "Are they showing their friends the programme? Yes, they're showing them the programme." }
          ]
        }
      ],
      dialogue: {
        title: "Une soirée au festival",
        setting: "On the Place de l'Horloge, Hugo waves a flyer that an actor has just given him.",
        lines: [
          { who: "Hugo", fr: "Regarde ce tract ! C'est une comédie, ce soir, dans un petit théâtre. Tu veux venir ?", en: "Look at this flyer! It's a comedy, tonight, in a small theatre. Do you want to come?" },
          { who: "you", fr: "Oui, je veux bien ! C'est à quelle heure ?", en: "Yes, I'd love to! What time is it?", wrong: ["Oui, je dois bien ! C'est à quelle heure ?", "Non merci, je veux venir."] },
          { who: "Hugo", fr: "À 21 heures. Mais on doit acheter les billets avant : c'est presque complet !", en: "At 9 p.m. But we have to buy the tickets beforehand: it's almost sold out!" },
          { who: "you", fr: "D'accord. On peut les acheter en ligne ?", en: "OK. Can we buy them online?", wrong: ["D'accord. On peut leur acheter en ligne ?", "D'accord. On doit être en retard ?"] },
          { who: "Hugo", fr: "Oui, je regarde sur mon téléphone... Il reste des places au premier rang !", en: "Yes, I'm checking on my phone... There are still seats in the front row!" },
          { who: "Hugo", fr: "Et Karim ? On lui propose de venir ?", en: "And Karim? Shall we ask him to come?" },
          { who: "you", fr: "Bonne idée ! Je lui envoie un message.", en: "Good idea! I'll send him a message.", wrong: ["Bonne idée ! Je l'envoie un message.", "Bonne idée ! Je leur envoie un message, à Karim."] },
          { who: "Hugo", fr: "Et Léa ? Elle est à Avignon cette semaine aussi.", en: "And Léa? She's in Avignon this week too." },
          { who: "you", fr: "Je vais lui téléphoner, mais elle doit travailler ce soir, je crois.", en: "I'll phone her, but I think she has to work tonight.", wrong: ["Je vais la téléphoner, mais elle doit travailler.", "Je ne veux pas lui parler, elle est trop drôle."] },
          { who: "Hugo", fr: "Alors ? Karim a répondu ?", en: "So? Has Karim replied?" },
          { who: "you", fr: "Oui ! Il veut venir. Il arrive de Marseille en train à 20 heures.", en: "Yes! He wants to come. He's arriving from Marseille by train at 8 p.m.", wrong: ["Oui ! Il peut venir hier soir.", "Non, il ne veut pas. Il arrive à 20 heures !"] },
          { who: "Hugo", fr: "Parfait ! J'achète trois places. Rendez-vous à 20 h 30 devant le théâtre !", en: "Perfect! I'll buy three seats. Let's meet at 8:30 in front of the theatre!" },
          { who: "you", fr: "Super ! Et après le spectacle, on peut aller boire un verre ?", en: "Great! And after the show, can we go for a drink?", wrong: ["Super ! Et pendant le spectacle, on doit téléphoner à Karim ?", "Super ! Et après le spectacle, on peut leur boire un verre ?"] },
          { who: "Hugo", fr: "Bien sûr ! Pendant le festival, la ville ne dort jamais !", en: "Of course! During the festival, the city never sleeps!" }
        ],
        questions: [
          { q: "Quel genre de spectacle Hugo propose-t-il ?", qEn: "What kind of show does Hugo suggest?", options: ["Une tragédie", "Un concert", "Une comédie"], a: 2 },
          { q: "Pourquoi est-ce qu'il faut acheter les billets avant ?", qEn: "Why do they need to buy the tickets in advance?", options: ["C'est presque complet", "C'est moins cher", "Le théâtre est loin"], a: 0 },
          { q: "Pourquoi est-ce que Léa ne peut probablement pas venir ?", qEn: "Why probably can't Léa come?", options: ["Elle est à Lyon", "Elle doit travailler", "Elle a mal à la tête"], a: 1 },
          { q: "À quelle heure est le rendez-vous devant le théâtre ?", qEn: "What time is the meeting in front of the theatre?", options: ["À 20 heures", "À 21 heures", "À 20 h 30"], a: 2 }
        ]
      },
      reading: {
        title: "Le blog de Hugo : mon premier festival",
        text: "Chaque année, en juillet, Avignon devient la capitale du théâtre. Le festival existe depuis 1947. Il y a le « In », avec les grands spectacles dans la cour du palais des Papes, et le « Off », avec plus de mille spectacles dans des petits théâtres. Hier, dans la rue, des comédiens en costume jouaient des scènes et distribuaient des tracts. Une comédienne m'a parlé de sa pièce pendant dix minutes, alors je lui ai promis de venir ! Le soir, nous avons vu son spectacle avec Karim : une comédie très drôle. Le public a beaucoup applaudi. Après la pièce, nous avons parlé aux comédiens et nous leur avons dit bravo. Mon conseil : si vous voulez venir l'année prochaine, vous devez réserver tôt, parce que les hôtels sont vite complets !",
        en: "Every year in July, Avignon becomes the capital of theatre. The festival has existed since 1947. There's the 'In', with the big shows in the courtyard of the Palais des Papes, and the 'Off', with more than a thousand shows in small theatres. Yesterday, in the street, actors in costume were acting out scenes and handing out flyers. One actress talked to me about her play for ten minutes, so I promised her I'd come! In the evening we saw her show with Karim: a very funny comedy. The audience clapped a lot. After the play we talked to the actors and told them 'bravo'. My advice: if you want to come next year, you have to book early, because the hotels fill up fast!",
        glossary: {
          "chaque année": "every year",
          "devient": "becomes (devenir)",
          "existe depuis": "has existed since",
          "plus de mille": "more than a thousand",
          "en costume": "in costume",
          "jouaient": "were acting out",
          "distribuaient": "were handing out",
          "m'a parlé": "talked to me",
          "je lui ai promis": "I promised her",
          "très drôle": "very funny",
          "a beaucoup applaudi": "clapped a lot",
          "nous leur avons dit": "we said to them",
          "mon conseil": "my advice",
          "l'année prochaine": "next year",
          "tôt": "early",
          "vite complets": "full quickly"
        },
        questions: [
          { q: "Depuis quand le festival existe-t-il ?", qEn: "Since when has the festival existed?", options: ["1966", "1947", "1990"], a: 1 },
          { q: "Où sont les grands spectacles du « In » ?", qEn: "Where are the big shows of the 'In'?", options: ["Dans des petits théâtres", "Dans la rue", "Dans la cour du palais des Papes"], a: 2 },
          { q: "Qu'est-ce que Hugo a promis à la comédienne ?", qEn: "What did Hugo promise the actress?", options: ["De venir voir sa pièce", "De lui acheter des fleurs", "De jouer dans sa pièce"], a: 0 },
          { q: "Pourquoi faut-il réserver tôt ?", qEn: "Why do you need to book early?", options: ["Les billets sont gratuits", "Les hôtels sont vite complets", "Le festival est en hiver"], a: 1 }
        ]
      },
      postcard: {
        title: "Le palais des Papes",
        fact: "In the 14th century, seven popes in a row lived in Avignon rather than Rome, and they built the Palais des Papes, one of the largest Gothic palaces in Europe. Since 1947 its Cour d'honneur has been the main stage of the Festival d'Avignon, founded by the actor and director Jean Vilar.",
        factFr: "Au XIVe siècle, les papes habitaient à Avignon."
      }
    },
    {
      id: "a2u8",
      title: "Une nouvelle vie à Montpellier",
      titleEn: "A new life in Montpellier",
      topic: "Finding a flat, housing & neighbourhood",
      place: "Montpellier",
      icon: "🔑",
      scene: "You've fallen for the South, so you decide to spend a few months in Montpellier, a lively student city close to the sea. After a week in a noisy hotel, you've found an advert for a room in a flat-share. Today you're going to see it.",
      goals: ["Understand a housing ad and ask about rent, bills and the area", "Tell a story in the past, mixing the passé composé and the imparfait", "Use y and en to avoid repetition"],
      vocab: [
        { fr: "le logement", en: "housing; accommodation", g: "m", ex: "Trouver un logement, ce n'est pas facile !", exEn: "Finding accommodation isn't easy!" },
        { fr: "l'annonce", en: "advert; listing", g: "f", ex: "J'ai vu une annonce sur Internet.", exEn: "I saw an advert online." },
        { fr: "louer", en: "to rent", ex: "Nous louons un appartement près de la gare.", exEn: "We rent a flat near the station." },
        { fr: "le loyer", en: "rent", g: "m", ex: "Le loyer est de quatre cents euros par mois.", exEn: "The rent is four hundred euros a month." },
        { fr: "les charges", en: "bills; service charges", g: "f", ex: "Les charges sont comprises ?", exEn: "Are the bills included?" },
        { fr: "la colocation", en: "flat-share; house-share", g: "f", ex: "Beaucoup d'étudiants vivent en colocation.", exEn: "Lots of students live in flat-shares." },
        { fr: "le colocataire", en: "flatmate (f: la colocataire)", g: "m", ex: "Mes colocataires sont très sympas.", exEn: "My flatmates are really nice." },
        { fr: "le propriétaire", en: "landlord; owner (f: la propriétaire)", g: "m", ex: "Le propriétaire habite au premier étage.", exEn: "The landlord lives on the first floor." },
        { fr: "le studio", en: "studio flat", g: "m", ex: "Il cherchait un studio dans le centre.", exEn: "He was looking for a studio in the centre." },
        { fr: "la caution", en: "deposit", g: "f", ex: "Il faut payer une caution d'un mois.", exEn: "You have to pay a one-month deposit." },
        { fr: "meublé", en: "furnished (f: meublée)", ex: "La chambre est meublée.", exEn: "The room is furnished." },
        { fr: "l'étage", en: "floor; storey", g: "m", ex: "J'habite au troisième étage.", exEn: "I live on the third floor." },
        { fr: "l'ascenseur", en: "lift; elevator", g: "m", ex: "Il n'y a pas d'ascenseur.", exEn: "There's no lift." },
        { fr: "le balcon", en: "balcony", g: "m", ex: "On prend le petit-déjeuner sur le balcon.", exEn: "We have breakfast on the balcony." },
        { fr: "lumineux", en: "bright; full of light (f: lumineuse)", ex: "Le salon est très lumineux.", exEn: "The living room is very bright." },
        { fr: "bruyant", en: "noisy (f: bruyante)", ex: "La rue était trop bruyante.", exEn: "The street was too noisy." },
        { fr: "déménager", en: "to move (house)", ex: "Thomas a déménagé à Toulouse.", exEn: "Thomas moved to Toulouse." },
        { fr: "emménager", en: "to move in", ex: "Je vais emménager samedi.", exEn: "I'm going to move in on Saturday." },
        { fr: "le tramway", en: "tram", g: "m", ex: "Le tramway passe toutes les cinq minutes.", exEn: "The tram comes every five minutes." },
        { fr: "les transports en commun", en: "public transport", g: "m", ex: "À Montpellier, les transports en commun sont pratiques.", exEn: "In Montpellier, public transport is convenient." }
      ],
      phrases: [
        { fr: "Je cherche une chambre en colocation.", en: "I'm looking for a room in a flat-share." },
        { fr: "Le loyer est de combien ?", en: "How much is the rent?" },
        { fr: "C'est charges comprises ?", en: "Does that include bills?" },
        { fr: "C'est à quel étage ?", en: "Which floor is it on?" },
        { fr: "Il y a un ascenseur ?", en: "Is there a lift?" },
        { fr: "Je peux visiter quand ?", en: "When can I come and see it?" },
        { fr: "Le quartier est calme ?", en: "Is the area quiet?" },
        { fr: "J'y habite depuis deux mois.", en: "I've been living there for two months." },
        { fr: "Il y en a trois.", en: "There are three (of them)." }
      ],
      grammar: [
        {
          title: "Passé composé ou imparfait ?",
          titleEn: "Perfect or imperfect?",
          explain: "Use the <b>passé composé</b> for completed actions and events, what <i>happened</i>: <i>J'<b>ai vu</b> une annonce.</i><br>Use the <b>imparfait</b> for the background: descriptions, situations, habits, what <i>was happening</i>: <i>Il <b>faisait</b> beau, je <b>cherchais</b> un appartement.</i><br>They often work together: an ongoing action (imparfait) is interrupted by an event (passé composé): <i>Je <b>dormais</b> quand le téléphone <b>a sonné</b>.</i>",
          table: [["passé composé", "one-off event, completed action, sequence of events"], ["imparfait", "description, background, habit, ongoing action"]],
          examples: [
            { fr: "Je cherchais un logement quand j'ai vu l'annonce.", en: "I was looking for accommodation when I saw the ad." },
            { fr: "L'hôtel était cher, alors j'ai cherché une colocation.", en: "The hotel was expensive, so I looked for a flat-share." },
            { fr: "Samedi dernier, nous avons emménagé.", en: "Last Saturday we moved in." }
          ],
          drills: [
            { q: "Quand Hugo est arrivé à Montpellier, il ___ très chaud.", a: "faisait", options: ["faisait", "a fait", "fait"], en: "When Hugo arrived in Montpellier, it was very hot." },
            { q: "Nous cherchions un studio quand nous ___ l'annonce.", a: "avons vu", options: ["avons vu", "voyions", "voyons"], en: "We were looking for a studio when we saw the ad." },
            { q: "Hier, j'ai visité un appartement : il ___ grand, mais très bruyant.", a: "était", options: ["était", "a été", "est"], en: "Yesterday I looked at a flat: it was big, but very noisy." },
            { q: "Hier, Camille ___ son loyer en ligne.", a: "a payé", options: ["a payé", "payait", "paie"], en: "Yesterday Camille paid her rent online." },
            { q: "Quand elle était étudiante, Léa ___ en colocation.", a: "habitait", options: ["habitait", "a habité", "habite"], en: "When she was a student, Léa lived in a flat-share." },
            { q: "Nous visitions la cuisine quand le propriétaire ___.", a: "est arrivé", options: ["est arrivé", "arrivait", "arrive"], en: "We were looking round the kitchen when the landlord arrived." },
            { q: "Samedi dernier, nous ___ dans le nouvel appartement.", a: "avons emménagé", options: ["avons emménagé", "emménagions", "emménageons"], en: "Last Saturday we moved into the new flat." },
            { q: "Il ___ minuit et les voisins faisaient la fête.", a: "était", options: ["était", "a été", "est"], en: "It was midnight and the neighbours were having a party." },
            { q: "Nous mangions sur le balcon quand il ___ à pleuvoir.", a: "a commencé", options: ["a commencé", "commençait", "commence"], en: "We were eating on the balcony when it started to rain." },
            { q: "L'année dernière, Karim ___ toujours le tramway pour aller au travail.", a: "prenait", options: ["prenait", "a pris", "prend"], en: "Last year Karim always took the tram to work." }
          ]
        },
        {
          title: "Les pronoms y et en",
          titleEn: "The pronouns 'y' and 'en'",
          explain: "<b>Y</b> replaces a place introduced by <i>à, en, dans, chez</i>…: <i>Tu vas à Montpellier ? Oui, j'<b>y</b> vais.</i> It also replaces <i>à + thing</i>: <i>Je pense à l'appartement → J'<b>y</b> pense.</i><br><b>En</b> replaces <i>de / du / de la / des</i> + noun, and goes with quantities: <i>Tu as des colocataires ? Oui, j'<b>en</b> ai deux.</i><br>Both go before the verb, like other pronouns: <i>il <b>y en</b> a, je n'<b>y</b> vais pas</i>.",
          table: [["y", "there; to it", "à / dans / chez + place; à + thing"], ["en", "some; of it; of them", "de / du / des + noun; quantities"]],
          examples: [
            { fr: "Le marché ? J'y vais le samedi.", en: "The market? I go there on Saturdays." },
            { fr: "Des cafés ? Il y en a partout !", en: "Cafés? There are loads everywhere!" },
            { fr: "Du pain ? Non merci, j'en ai.", en: "Bread? No thanks, I've got some." }
          ],
          drills: [
            { q: "Tu vas à Montpellier ? Oui, j'___ vais demain.", a: "y", options: ["y", "en", "le"], en: "Are you going to Montpellier? Yes, I'm going there tomorrow." },
            { q: "Tu veux du café ? Oui, j'___ veux bien.", a: "en", options: ["en", "y", "le"], en: "Do you want some coffee? Yes, I'd love some." },
            { q: "Il y a combien de chambres ? Il y ___ a trois.", a: "en", options: ["en", "y", "les"], en: "How many bedrooms are there? There are three." },
            { q: "Tu habites dans le quartier ? Oui, j'___ habite depuis un an.", a: "y", options: ["y", "en", "l'"], en: "Do you live in the area? Yes, I've lived here for a year." },
            { q: "Elle a des colocataires ? Oui, elle ___ a deux.", a: "en", options: ["en", "y", "les"], en: "Does she have flatmates? Yes, she has two." },
            { q: "Vous allez au marché ? Non, nous n'___ allons pas aujourd'hui.", a: "y", options: ["y", "en", "le"], en: "Are you going to the market? No, we're not going today." },
            { q: "Il y a un ascenseur ? Non, il n'y ___ a pas.", a: "en", options: ["en", "y", "le"], en: "Is there a lift? No, there isn't one." },
            { q: "Tu penses à ton déménagement ? Oui, j'___ pense tout le temps !", a: "y", options: ["y", "en", "lui"], en: "Are you thinking about your move? Yes, I think about it all the time!" },
            { q: "Tu as acheté des meubles ? Oui, j'___ ai acheté.", a: "en", options: ["en", "y", "les"], en: "Did you buy any furniture? Yes, I bought some." },
            { q: "On va à la plage ? D'accord, on ___ va !", a: "y", options: ["y", "en", "le"], en: "Shall we go to the beach? OK, let's go!" }
          ]
        }
      ],
      dialogue: {
        title: "La visite de la colocation",
        setting: "You ring the bell of a flat near the Place de la Comédie, and Julie, a student, opens the door.",
        lines: [
          { who: "Julie", fr: "Bonjour ! Tu es {name} ? Entre !", en: "Hello! Are you {name}? Come in!" },
          { who: "you", fr: "Bonjour ! Merci. J'ai vu ton annonce hier sur Internet.", en: "Hello! Thanks. I saw your ad online yesterday.", wrong: ["Bonjour ! Je voyais ton annonce demain.", "Bonjour ! Je vais à la plage, au revoir !"] },
          { who: "Julie", fr: "Super ! Alors, voici le salon et la cuisine. C'est petit, mais c'est lumineux.", en: "Great! So, here's the living room and the kitchen. It's small, but it's bright." },
          { who: "you", fr: "C'est très joli ! Vous êtes combien de colocataires ?", en: "It's very nice! How many flatmates are there?", wrong: ["C'est très joli ! Tu as mal où ?", "C'est très joli ! Le train part de quelle voie ?"] },
          { who: "Julie", fr: "Nous sommes trois. Avant, il y en avait quatre, mais Thomas a déménagé à Toulouse le mois dernier.", en: "There are three of us. Before, there were four, but Thomas moved to Toulouse last month." },
          { who: "you", fr: "Et le loyer, c'est combien ?", en: "And how much is the rent?", wrong: ["Et le loyer, tu y penses demain ?", "Et le loyer, j'en ai mangé hier."] },
          { who: "Julie", fr: "Quatre cent vingt euros par mois, charges comprises. Et la chambre est meublée.", en: "Four hundred and twenty euros a month, bills included. And the room is furnished." },
          { who: "you", fr: "C'est parfait. Et pour aller en ville, il y a un tramway ?", en: "That's perfect. And to get into town, is there a tram?", wrong: ["C'est parfait. Tu as une réservation au nom de Martin ?", "C'est parfait. On va au festival d'Avignon hier ?"] },
          { who: "Julie", fr: "Oui, il y a un arrêt juste en bas. Le centre-ville ? On y est en cinq minutes !", en: "Yes, there's a stop right downstairs. The town centre? You're there in five minutes!" },
          { who: "Julie", fr: "Et toi, tu habites où en ce moment ?", en: "And you, where are you living at the moment?" },
          { who: "you", fr: "À l'hôtel, depuis une semaine. Quand je suis arrivé(e), je n'avais pas de logement.", en: "In a hotel, for a week now. When I arrived, I didn't have anywhere to live.", wrong: ["À l'hôtel. Quand j'arrivais, je n'ai pas eu de logement.", "À l'hôtel. J'en habite depuis demain."] },
          { who: "Julie", fr: "Et l'hôtel, ça va ?", en: "And is the hotel OK?" },
          { who: "you", fr: "Non, il est très bruyant ! Alors, je peux emménager quand ?", en: "No, it's very noisy! So, when can I move in?", wrong: ["Oui, il est parfait ! Je ne veux pas déménager.", "Non, il est bruyant. J'y ai emménagé demain."] },
          { who: "Julie", fr: "Samedi, si tu veux ! Bienvenue dans la coloc !", en: "Saturday, if you like! Welcome to the flat-share!" }
        ],
        questions: [
          { q: "Combien de colocataires habitent dans l'appartement maintenant ?", qEn: "How many flatmates live in the flat now?", options: ["Deux", "Trois", "Quatre"], a: 1 },
          { q: "Où est-ce que Thomas a déménagé ?", qEn: "Where did Thomas move to?", options: ["À Marseille", "À Lyon", "À Toulouse"], a: 2 },
          { q: "Combien coûte le loyer ?", qEn: "How much is the rent?", options: ["420 euros, charges comprises", "400 euros, sans les charges", "240 euros par mois"], a: 0 },
          { q: "Quand est-ce que tu peux emménager ?", qEn: "When can you move in?", options: ["Lundi", "Samedi", "Dans un mois"], a: 1 }
        ]
      },
      reading: {
        title: "Grande nouvelle !",
        text: "Chère Camille, grande nouvelle : j'ai trouvé un logement à Montpellier ! Quand j'ai quitté Avignon, je n'avais pas d'appartement, alors j'ai passé une semaine à l'hôtel. C'était cher et la chambre était très bruyante. Tous les jours, je regardais les annonces sur Internet. Un matin, j'ai vu une annonce pour une colocation près de la place de la Comédie. Je l'ai visitée le jour même et j'ai tout de suite dit oui ! L'appartement est au quatrième étage, et il n'y a pas d'ascenseur... mais il y a un grand balcon. Mes colocataires, Julie et Mehdi, sont étudiants et très sympas. Le quartier me plaît beaucoup. Des cafés ? Il y en a partout ! Et la mer n'est pas loin : on y va en tramway et en bus. Tu viens me voir ? Bises !",
        en: "Dear Camille, big news: I've found somewhere to live in Montpellier! When I left Avignon, I didn't have a flat, so I spent a week in a hotel. It was expensive and the room was very noisy. Every day I looked at the ads online. One morning I saw an ad for a flat-share near the Place de la Comédie. I went to see it the same day and said yes straight away! The flat is on the fourth floor, and there's no lift... but there's a big balcony. My flatmates, Julie and Mehdi, are students and really nice. I really like the area. Cafés? There are loads everywhere! And the sea isn't far: you get there by tram and bus. Will you come and see me? Love!",
        glossary: {
          "grande nouvelle": "big news",
          "j'ai trouvé": "I found",
          "j'ai quitté": "I left (quitter)",
          "je n'avais pas": "I didn't have",
          "j'ai passé": "I spent (time)",
          "c'était": "it was",
          "je regardais": "I looked at (every day)",
          "un matin": "one morning",
          "je l'ai visitée": "I went to see it (f)",
          "le jour même": "that same day",
          "tout de suite": "straight away",
          "au quatrième étage": "on the fourth floor",
          "me plaît": "I like (it pleases me)",
          "il y en a partout": "there are some everywhere",
          "on y va": "you go there",
          "tu viens me voir": "will you come and see me",
          "bises": "love; kisses (sign-off)"
        },
        questions: [
          { q: "Où est-ce que tu as passé la première semaine ?", qEn: "Where did you spend the first week?", options: ["Chez Julie", "À l'hôtel", "Chez Karim"], a: 1 },
          { q: "Comment était la chambre d'hôtel ?", qEn: "What was the hotel room like?", options: ["Très bruyante", "Très lumineuse", "Grande et calme"], a: 0 },
          { q: "À quel étage est l'appartement ?", qEn: "Which floor is the flat on?", options: ["Au premier", "Au deuxième", "Au quatrième"], a: 2 },
          { q: "Qu'est-ce qu'il y a partout dans le quartier ?", qEn: "What is there everywhere in the area?", options: ["Des hôtels", "Des cafés", "Des ascenseurs"], a: 1 }
        ]
      },
      postcard: {
        title: "Montpellier",
        fact: "Montpellier's Faculty of Medicine, which received its first official statutes in 1220, is often described as the oldest medical school still operating in the Western world. Today the city is known for its huge student population and its colourful trams: fashion designer Christian Lacroix decorated two of the lines.",
        factFr: "À Montpellier, on étudie la médecine depuis le Moyen Âge."
      }
    }
  ]
};
