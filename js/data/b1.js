export default {
  level: "B1",
  units: [
    {
      id: "b1u1",
      title: "Un entretien à Bordeaux",
      titleEn: "An interview in Bordeaux",
      topic: "Work & job interviews",
      place: "Bordeaux, place de la Bourse",
      icon: "💼",
      scene: "You arrive in Bordeaux by train, and the city's pale golden stone glows in the sun along the Garonne. Antoine Dubois, who runs a small wine-tech start-up, has invited you for an interview for a short job. You straighten your collar and push open the door of his office near the quays.",
      goals: ["Talk about your work experience and skills", "Answer common job-interview questions", "Talk about the future with the futur simple and quand + futur"],
      vocab: [
        { fr: "l'entretien", en: "interview (job); conversation", g: "m", ex: "Mon entretien est à dix heures.", exEn: "My interview is at ten o'clock." },
        { fr: "le poste", en: "position; job", g: "m", ex: "Le poste commence lundi prochain.", exEn: "The job starts next Monday." },
        { fr: "l'emploi", en: "job; employment", g: "m", ex: "Il a trouvé un emploi à Bordeaux.", exEn: "He found a job in Bordeaux." },
        { fr: "l'entreprise", en: "company; business", g: "f", ex: "L'entreprise d'Antoine est petite mais dynamique.", exEn: "Antoine's company is small but dynamic." },
        { fr: "postuler", en: "to apply (for a job)", ex: "Elle a postulé pour ce poste en mai.", exEn: "She applied for this job in May." },
        { fr: "embaucher", en: "to hire; to take on", ex: "L'entreprise va embaucher deux personnes.", exEn: "The company is going to hire two people." },
        { fr: "le CV", en: "CV; résumé", g: "m", ex: "Tu as apporté ton CV ?", exEn: "Did you bring your CV?" },
        { fr: "l'expérience", en: "experience", g: "f", ex: "J'ai de l'expérience dans la vente.", exEn: "I have experience in sales." },
        { fr: "la compétence", en: "skill; competence", g: "f", ex: "Quelles sont vos compétences ?", exEn: "What are your skills?" },
        { fr: "l'équipe", en: "team", g: "f", ex: "Notre équipe est jeune et motivée.", exEn: "Our team is young and motivated." },
        { fr: "le salaire", en: "salary; wages", g: "m", ex: "Le salaire est de deux mille euros par mois.", exEn: "The salary is two thousand euros a month." },
        { fr: "le stage", en: "internship; work placement", g: "m", ex: "Elle fait un stage de six mois.", exEn: "She's doing a six-month internship." },
        { fr: "la formation", en: "training; education", g: "f", ex: "Quelle est votre formation ?", exEn: "What is your educational background?" },
        { fr: "gérer", en: "to manage", ex: "Il gère une équipe de cinq personnes.", exEn: "He manages a team of five people." },
        { fr: "le patron", en: "boss (f: la patronne)", g: "m", ex: "Le patron arrive toujours tôt.", exEn: "The boss always arrives early." },
        { fr: "motivé", en: "motivated (f: motivée)", ex: "Elle est vraiment motivée.", exEn: "She's really motivated." },
        { fr: "sérieux", en: "reliable; serious (f: sérieuse)", ex: "C'est un employé très sérieux.", exEn: "He's a very reliable employee." },
        { fr: "à temps plein", en: "full-time", ex: "Je cherche un emploi à temps plein.", exEn: "I'm looking for a full-time job." },
        { fr: "l'avenir", en: "future", g: "m", ex: "Je pense beaucoup à mon avenir.", exEn: "I think a lot about my future." }
      ],
      phrases: [
        { fr: "Je suis à la recherche d'un emploi.", en: "I'm looking for a job." },
        { fr: "J'ai deux ans d'expérience dans le tourisme.", en: "I have two years' experience in tourism." },
        { fr: "Quels sont vos points forts ?", en: "What are your strengths?" },
        { fr: "Je parle couramment anglais.", en: "I speak English fluently." },
        { fr: "Je travaille bien en équipe.", en: "I work well in a team." },
        { fr: "Je suis disponible à partir de lundi.", en: "I'm available from Monday." },
        { fr: "Pourquoi voulez-vous travailler chez nous ?", en: "Why do you want to work for us?" },
        { fr: "Quand est-ce que j'aurai une réponse ?", en: "When will I get an answer?" }
      ],
      grammar: [
        {
          title: "Le futur simple",
          titleEn: "The simple future",
          explain: "The <b>futur simple</b> says what <i>will</i> happen. Take the infinitive (dropping the final <i>-e</i> of <i>-re</i> verbs) and add <b>-ai, -as, -a, -ons, -ez, -ont</b>: <i>travailler → je travaillerai</i>, <i>prendre → je prendrai</i>. Common irregular stems: <i>être → ser-</i>, <i>avoir → aur-</i>, <i>aller → ir-</i>, <i>faire → fer-</i>, <i>pouvoir → pourr-</i>, <i>venir → viendr-</i>, <i>voir → verr-</i>, <i>savoir → saur-</i>, <i>envoyer → enverr-</i>. The <i>futur proche</i> (je vais travailler) is for near, planned events; the futur simple sounds more formal or more distant.",
          table: [["je", "travaillerai", "I will work"], ["tu", "travailleras", "you will work"], ["il / elle", "travaillera", "he / she will work"], ["nous", "travaillerons", "we will work"], ["vous", "travaillerez", "you will work"], ["ils / elles", "travailleront", "they will work"]],
          examples: [
            { fr: "Je commencerai lundi prochain.", en: "I will start next Monday." },
            { fr: "Vous serez responsable des clients étrangers.", en: "You will be in charge of foreign clients." },
            { fr: "Nous aurons une réunion chaque matin.", en: "We will have a meeting every morning." }
          ],
          drills: [
            { q: "Demain, j'___ mon CV à Antoine.", a: "enverrai", options: ["enverrai", "envoyerai", "enverras"], en: "Tomorrow I'll send my CV to Antoine." },
            { q: "L'année prochaine, nous ___ à Bordeaux.", a: "habiterons", options: ["habiterons", "habiterai", "habiteront"], en: "Next year we'll live in Bordeaux." },
            { q: "Tu ___ ta réponse vendredi.", a: "auras", options: ["auras", "aurez", "seras"], en: "You'll get your answer on Friday." },
            { q: "Cette année, le stage ___ en juin.", a: "commencera", options: ["commencera", "commenceras", "commenceront"], en: "This year the internship will start in June." },
            { q: "Vous ___ dans une équipe de six personnes.", a: "travaillerez", options: ["travaillerez", "travaillerai", "travaillerons"], en: "You'll work in a team of six people." },
            { q: "Demain, ils ___ au bureau à neuf heures.", a: "seront", options: ["seront", "auront", "serons"], en: "Tomorrow they'll be at the office at nine o'clock." },
            { q: "L'été prochain, je ___ un stage à Bordeaux.", a: "ferai", options: ["ferai", "fairai", "feras"], en: "Next summer I'll do an internship in Bordeaux." },
            { q: "Est-ce que tu ___ venir à la réunion demain ?", a: "pourras", options: ["pourras", "pouvras", "pourront"], en: "Will you be able to come to the meeting tomorrow?" },
            { q: "Ce soir, nous ___ Antoine au restaurant.", a: "verrons", options: ["verrons", "voirons", "verront"], en: "Tonight we'll see Antoine at the restaurant." },
            { q: "En septembre, elle ___ à Paris.", a: "ira", options: ["ira", "allera", "iras"], en: "In September she'll go to Paris." }
          ]
        },
        {
          title: "Quand + futur",
          titleEn: "'When' + future",
          explain: "In English you say <i>When I <b>arrive</b>, I'll call you</i>, with the present after <i>when</i>. In French, if the action is in the future, use the <b>futur after quand</b> too: <i>Quand j'<b>arriverai</b>, je t'appellerai.</i> The same rule applies after <b>dès que</b> (as soon as) and <b>lorsque</b> (when). The main clause is in the futur or the imperative.",
          examples: [
            { fr: "Quand je serai à Bordeaux, je visiterai la Cité du Vin.", en: "When I'm in Bordeaux, I'll visit the Cité du Vin." },
            { fr: "Dès que vous aurez votre diplôme, vous trouverez un emploi.", en: "As soon as you have your degree, you'll find a job." },
            { fr: "Appelle-moi quand tu arriveras.", en: "Call me when you arrive." }
          ],
          drills: [
            { q: "Quand j'___ mon salaire, j'achèterai un vélo.", a: "aurai", options: ["aurai", "ai", "aurais"], en: "When I get my salary, I'll buy a bike." },
            { q: "Quand tu ___ à Bordeaux, appelle-moi !", a: "arriveras", options: ["arriveras", "arrives", "arriverais"], en: "When you arrive in Bordeaux, call me!" },
            { q: "Dès que le patron ___, nous commencerons la réunion.", a: "arrivera", options: ["arrivera", "arrive", "arrivait"], en: "As soon as the boss arrives, we'll start the meeting." },
            { q: "Quand nous ___ le temps, nous visiterons la Cité du Vin.", a: "aurons", options: ["aurons", "avons", "aurions"], en: "When we have time, we'll visit the Cité du Vin." },
            { q: "Je vous enverrai le contrat dès que je ___ au bureau.", a: "serai", options: ["serai", "suis", "serais"], en: "I'll send you the contract as soon as I'm at the office." },
            { q: "Quand vous ___ l'entreprise, vous comprendrez notre projet.", a: "connaîtrez", options: ["connaîtrez", "connaissez", "connaîtriez"], en: "When you know the company, you'll understand our project." },
            { q: "Lorsqu'elle ___ son diplôme, elle cherchera un emploi.", a: "aura", options: ["aura", "a", "avait"], en: "When she gets her degree, she'll look for a job." },
            { q: "Quand ils ___ à Paris, ils chercheront un appartement.", a: "iront", options: ["iront", "vont", "allaient"], en: "When they go to Paris, they'll look for a flat." },
            { q: "Je t'écrirai dès que je ___ la réponse.", a: "saurai", options: ["saurai", "sais", "savais"], en: "I'll write to you as soon as I know the answer." }
          ]
        }
      ],
      dialogue: {
        title: "L'entretien",
        setting: "Antoine welcomes you into his bright office overlooking the Garonne for an informal job interview.",
        lines: [
          { who: "Antoine", fr: "Bonjour {name}, bienvenue chez VinoTech ! Asseyez-vous, je vous en prie.", en: "Hello {name}, welcome to VinoTech! Please, have a seat." },
          { who: "you", fr: "Merci beaucoup. Je suis ravi(e) d'être ici.", en: "Thank you very much. I'm delighted to be here.", wrong: ["Je vous en prie, asseyez-vous.", "Au revoir, à demain !"] },
          { who: "Antoine", fr: "Alors, parlez-moi un peu de vous. Pourquoi avez-vous postulé chez nous ?", en: "So, tell me a little about yourself. Why did you apply to us?" },
          { who: "you", fr: "Je m'intéresse au vin et aux nouvelles technologies, et je voudrais travailler dans une petite équipe.", en: "I'm interested in wine and new technology, and I'd like to work in a small team.", wrong: ["Parce que je déteste le travail en équipe.", "J'ai pris le train hier soir."] },
          { who: "Antoine", fr: "Très bien. Et quelles sont vos compétences ? Vous parlez anglais ?", en: "Very good. And what are your skills? Do you speak English?" },
          { who: "you", fr: "Oui, je parle couramment anglais, et j'ai deux ans d'expérience dans le tourisme.", en: "Yes, I speak English fluently, and I have two years' experience in tourism.", wrong: ["Oui, il fait beau aujourd'hui.", "Non, je n'aime pas les questions."] },
          { who: "Antoine", fr: "Parfait. Le poste commencera lundi prochain. Vous travaillerez avec Julie, notre responsable marketing.", en: "Perfect. The job will start next Monday. You'll work with Julie, our marketing manager." },
          { who: "you", fr: "Qu'est-ce que je ferai exactement ?", en: "What exactly will I do?", wrong: ["Qu'est-ce que j'ai fait hier ?", "Où est la boulangerie ?"] },
          { who: "Antoine", fr: "Vous traduirez notre site en anglais et vous accueillerez les clients étrangers.", en: "You'll translate our website into English and you'll welcome foreign clients." },
          { who: "you", fr: "Ça me plaît beaucoup ! Et quels seront mes horaires ?", en: "I like that a lot! And what will my working hours be?", wrong: ["Ça ne me plaît pas du tout. Au revoir !", "Quels étaient vos horaires l'année dernière ?"] },
          { who: "Antoine", fr: "Vous travaillerez à temps plein, de neuf heures à dix-sept heures. Et le vendredi, nous finirons plus tôt !", en: "You'll work full-time, from nine to five. And on Fridays we'll finish earlier!" },
          { who: "you", fr: "Super ! Quand est-ce que j'aurai votre réponse ?", en: "Great! When will I get your answer?", wrong: ["Super ! Quand est-ce que vous êtes né ?", "Je n'ai pas besoin de réponse, merci."] },
          { who: "Antoine", fr: "Je vous appellerai demain, dès que je pourrai.", en: "I'll call you tomorrow, as soon as I can." },
          { who: "you", fr: "Merci beaucoup, monsieur Dubois. Bonne journée !", en: "Thank you very much, Mr Dubois. Have a good day!", wrong: ["Bonne nuit, à l'année prochaine !", "Je vous en prie, entrez !"] }
        ],
        questions: [
          { q: "Quand le poste commencera-t-il ?", qEn: "When will the job start?", options: ["Le mois prochain", "Lundi prochain", "Demain"], a: 1 },
          { q: "Quel travail Antoine propose-t-il ?", qEn: "What work does Antoine offer?", options: ["Traduire le site et accueillir les clients", "Faire les vendanges", "Gérer l'équipe de marketing"], a: 0 },
          { q: "Quand Antoine appellera-t-il ?", qEn: "When will Antoine call?", options: ["Ce soir", "La semaine prochaine", "Demain"], a: 2 },
          { q: "Que se passe-t-il le vendredi ?", qEn: "What happens on Fridays?", options: ["On finit plus tôt", "On travaille plus tard", "On ne travaille pas"], a: 0 }
        ]
      },
      reading: {
        title: "Un message de Bordeaux",
        text: "Chère Camille, me voici à Bordeaux ! La ville est magnifique, avec ses façades en pierre blonde et ses longs quais au bord de la Garonne. Hier matin, j'ai passé un entretien avec Antoine, le patron d'une petite entreprise qui crée des applications pour les viticulteurs. J'avais un peu le trac, mais Antoine était très sympathique. Il m'a posé beaucoup de questions sur mon expérience et mes compétences, et je crois que mes réponses lui ont plu. Ce matin, il m'a téléphoné : j'ai le poste ! Je commencerai lundi prochain et je resterai six semaines. Je travaillerai à temps plein dans une équipe de cinq personnes, jeunes et très motivées. Le salaire n'est pas énorme, mais cette expérience sera excellente pour mon avenir. Quand j'aurai du temps libre, je visiterai la Cité du Vin et je ferai du vélo le long des quais. Antoine dit que je pourrai aussi l'accompagner à Saint-Émilion pour rencontrer des clients. Dès que je connaîtrai mieux la ville, je t'enverrai des photos de mes coins préférés. Et toi, comment vas-tu ? Est-ce que Hugo a enfin trouvé son stage ? Dis bonjour à Madame Morel de ma part. Je t'embrasse très fort !",
        en: "Dear Camille, here I am in Bordeaux! The city is magnificent, with its pale golden stone façades and its long quays along the Garonne. Yesterday morning I had an interview with Antoine, the boss of a small company that creates apps for winegrowers. I was a bit nervous, but Antoine was very nice. He asked me lots of questions about my experience and my skills, and I think he liked my answers. This morning he phoned me: I got the job! I'll start next Monday and I'll stay for six weeks. I'll work full-time in a team of five people, young and very motivated. The salary isn't huge, but this experience will be excellent for my future. When I have some free time, I'll visit the Cité du Vin and go cycling along the quays. Antoine says I'll also be able to go with him to Saint-Émilion to meet clients. As soon as I know the city better, I'll send you photos of my favourite spots. And how are you? Has Hugo finally found his internship? Say hello to Madame Morel for me. Big hugs!",
        glossary: {
          "me voici": "here I am",
          "pierre blonde": "pale golden stone",
          "quais": "quays; riverside embankments",
          "j'ai passé un entretien": "I had an interview",
          "viticulteurs": "winegrowers",
          "le trac": "nerves; stage fright",
          "m'a posé": "asked me (poser une question)",
          "lui ont plu": "he liked them (plaire à)",
          "j'ai le poste": "I got the job",
          "je resterai": "I will stay (rester)",
          "énorme": "huge",
          "le long des": "along",
          "je pourrai": "I will be able to (pouvoir)",
          "l'accompagner": "to go with him",
          "dès que": "as soon as",
          "coins préférés": "favourite spots",
          "de ma part": "from me; on my behalf",
          "je t'embrasse": "love; big hugs (letter sign-off)"
        },
        questions: [
          { q: "Qui est Antoine ?", qEn: "Who is Antoine?", options: ["Un viticulteur de Saint-Émilion", "Le patron d'une petite entreprise", "Un ami de Hugo"], a: 1 },
          { q: "Combien de temps durera le travail ?", qEn: "How long will the job last?", options: ["Deux semaines", "Six mois", "Six semaines"], a: 2 },
          { q: "Qu'est-ce qui est prévu pendant le temps libre ?", qEn: "What is planned for free time?", options: ["Visiter la Cité du Vin et faire du vélo", "Faire les vendanges", "Rentrer à Paris"], a: 0 },
          { q: "Comment est le salaire ?", qEn: "What is the salary like?", options: ["Très élevé", "Pas énorme", "Inexistant"], a: 1 }
        ]
      },
      postcard: {
        title: "Bordeaux, port de la Lune",
        fact: "Bordeaux is nicknamed the 'Port de la Lune' (Port of the Moon) because the Garonne curves around the old town in a crescent shape. Under that name, a large part of the historic city was listed as a UNESCO World Heritage Site in 2007.",
        factFr: "On appelle Bordeaux le « port de la Lune » à cause de la forme de la Garonne."
      }
    },
    {
      id: "b1u2",
      title: "Les vignes de Saint-Émilion",
      titleEn: "The vineyards of Saint-Émilion",
      topic: "Wine, polite requests & hypotheticals",
      place: "Saint-Émilion",
      icon: "🍇",
      scene: "Antoine drives you out of Bordeaux to Saint-Émilion, a medieval village perched on a hill and surrounded by vineyards, to meet one of his clients. It's harvest time, the cellars smell of oak and grapes, and everyone is talking about what they would do if the weather changed.",
      goals: ["Make polite requests and give advice", "Talk about imaginary situations with si + imparfait", "Describe wine, vineyards and tastes"],
      vocab: [
        { fr: "la vigne", en: "vine; vineyard", g: "f", ex: "Les vignes descendent jusqu'au village.", exEn: "The vines run down to the village." },
        { fr: "le vignoble", en: "vineyard; wine region", g: "m", ex: "Le vignoble bordelais est très célèbre.", exEn: "The Bordeaux wine region is very famous." },
        { fr: "le vigneron", en: "winegrower (f: la vigneronne)", g: "m", ex: "Le vigneron nous fait visiter ses vignes.", exEn: "The winegrower is showing us round his vines." },
        { fr: "les vendanges", en: "grape harvest", g: "f", ex: "Les vendanges commencent en septembre.", exEn: "The grape harvest starts in September." },
        { fr: "la cave", en: "cellar; wine shop", g: "f", ex: "On descend à la cave ?", exEn: "Shall we go down to the cellar?" },
        { fr: "le domaine", en: "estate; field (of knowledge)", g: "m", ex: "Ce domaine produit du vin rouge.", exEn: "This estate produces red wine." },
        { fr: "la dégustation", en: "tasting", g: "f", ex: "La dégustation est gratuite.", exEn: "The tasting is free." },
        { fr: "goûter", en: "to taste; to try", ex: "Vous voulez goûter ce vin ?", exEn: "Do you want to taste this wine?" },
        { fr: "le goût", en: "taste; flavour", g: "m", ex: "Ce vin a un goût de fruits rouges.", exEn: "This wine tastes of red fruit." },
        { fr: "fruité", en: "fruity (f: fruitée)", ex: "Je préfère les vins fruités.", exEn: "I prefer fruity wines." },
        { fr: "corsé", en: "full-bodied; strong (f: corsée)", ex: "Ce vin rouge est assez corsé.", exEn: "This red wine is quite full-bodied." },
        { fr: "sec", en: "dry (f: sèche)", ex: "Un vin blanc sec, s'il vous plaît.", exEn: "A dry white wine, please." },
        { fr: "mûr", en: "ripe (f: mûre)", ex: "Le raisin est enfin mûr.", exEn: "The grapes are finally ripe." },
        { fr: "le tonneau", en: "barrel; cask", g: "m", ex: "Le vin vieillit dans des tonneaux en chêne.", exEn: "The wine ages in oak barrels." },
        { fr: "la récolte", en: "harvest; crop", g: "f", ex: "La récolte sera bonne cette année.", exEn: "The harvest will be good this year." },
        { fr: "la grêle", en: "hail", g: "f", ex: "La grêle peut détruire une récolte.", exEn: "Hail can destroy a harvest." },
        { fr: "conseiller", en: "to advise; to recommend", ex: "Qu'est-ce que vous me conseillez ?", exEn: "What do you recommend?" },
        { fr: "l'étiquette", en: "label", g: "f", ex: "L'étiquette indique l'année du vin.", exEn: "The label shows the year of the wine." },
        { fr: "la colline", en: "hill", g: "f", ex: "Le village est construit sur une colline.", exEn: "The village is built on a hill." }
      ],
      phrases: [
        { fr: "Pourriez-vous m'aider, s'il vous plaît ?", en: "Could you help me, please?" },
        { fr: "J'aimerais goûter le vin rouge.", en: "I'd like to taste the red wine." },
        { fr: "Ça vous dérangerait de parler plus lentement ?", en: "Would you mind speaking more slowly?" },
        { fr: "À votre place, je choisirais celui-ci.", en: "If I were you, I'd choose this one." },
        { fr: "Ce serait génial !", en: "That would be great!" },
        { fr: "Si j'avais le temps, je resterais une semaine.", en: "If I had time, I'd stay a week." },
        { fr: "Vous devriez essayer.", en: "You should try it." },
        { fr: "À votre santé !", en: "Cheers! (To your health!)" }
      ],
      grammar: [
        {
          title: "Le conditionnel présent",
          titleEn: "The present conditional",
          explain: "The <b>conditionnel présent</b> means <i>would</i>. It uses the <b>same stem as the futur simple</b> (<i>goûter-, ser-, aur-, pourr-, voudr-</i>…) with the <b>imparfait endings</b>: <i>-ais, -ais, -ait, -ions, -iez, -aient</i>. Use it to be polite (<i>je voudrais, pourriez-vous…</i>), to give advice (<i>tu devrais</i>) and to imagine (<i>ce serait génial</i>).",
          table: [["je", "goûterais", "I would taste"], ["tu", "goûterais", "you would taste"], ["il / elle", "goûterait", "he / she would taste"], ["nous", "goûterions", "we would taste"], ["vous", "goûteriez", "you would taste"], ["ils / elles", "goûteraient", "they would taste"]],
          examples: [
            { fr: "Pourriez-vous ouvrir cette bouteille ?", en: "Could you open this bottle?" },
            { fr: "J'aimerais visiter la cave.", en: "I'd like to visit the cellar." },
            { fr: "Tu devrais goûter ce vin blanc.", en: "You should taste this white wine." }
          ],
          drills: [
            { q: "Excusez-moi, ___-vous me conseiller un vin rouge ?", a: "pourriez", options: ["pourriez", "pourrions", "pouvriez"], en: "Excuse me, could you recommend a red wine?" },
            { q: "J'___ visiter la cave, si c'est possible.", a: "aimerais", options: ["aimerais", "aimerions", "aimeraient"], en: "I'd like to visit the cellar, if possible." },
            { q: "À ta place, je ___ le vin le plus fruité.", a: "choisirais", options: ["choisirais", "choisissais", "choisirait"], en: "If I were you, I'd choose the fruitiest wine." },
            { q: "Tu ___ goûter ce vin blanc sec, il est délicieux.", a: "devrais", options: ["devrais", "devrerais", "devraient"], en: "You should taste this dry white wine, it's delicious." },
            { q: "Nous ___ une table près de la fenêtre, s'il vous plaît.", a: "voudrions", options: ["voudrions", "voulrions", "voudriez"], en: "We'd like a table near the window, please." },
            { q: "Est-ce que vous ___ le temps de nous faire visiter le domaine ?", a: "auriez", options: ["auriez", "avriez", "aurions"], en: "Would you have time to show us round the estate?" },
            { q: "Ça te ___ de m'attendre cinq minutes ?", a: "dérangerait", options: ["dérangerait", "dérangerais", "dérangeraient"], en: "Would you mind waiting five minutes for me?" },
            { q: "Ils ___ bien acheter une caisse de ce vin.", a: "aimeraient", options: ["aimeraient", "aimerait", "aimerions"], en: "They'd really like to buy a case of this wine." },
            { q: "Vous ___ venir avec nous à la dégustation ?", a: "voudriez", options: ["voudriez", "voudrais", "vouleriez"], en: "Would you like to come with us to the tasting?" }
          ]
        },
        {
          title: "Si + imparfait → conditionnel",
          titleEn: "Imaginary situations with 'if'",
          explain: "To imagine an unreal or unlikely situation, use <b>si + imparfait</b> for the condition and the <b>conditionnel</b> for the result: <i>Si j'<b>avais</b> de l'argent, j'<b>achèterais</b> une vigne.</i> Never put the conditional straight after <i>si</i>. The two halves can swap places: <i>J'achèterais une vigne si j'avais de l'argent.</i> For a real possibility, use <i>si</i> + present → futur: <i>S'il pleut, nous resterons à la cave.</i>",
          examples: [
            { fr: "Si j'habitais ici, je me promènerais dans les vignes tous les jours.", en: "If I lived here, I would walk in the vineyards every day." },
            { fr: "Si tu avais plus de temps, tu pourrais faire les vendanges.", en: "If you had more time, you could do the grape harvest." },
            { fr: "Qu'est-ce que vous feriez si vous gagniez au loto ?", en: "What would you do if you won the lottery?" }
          ],
          drills: [
            { q: "Si j'___ riche, j'achèterais un château.", a: "étais", options: ["étais", "serais", "suis"], en: "If I were rich, I would buy a château." },
            { q: "Si nous avions une voiture, nous ___ les vignobles.", a: "visiterions", options: ["visiterions", "visitions", "visiterons"], en: "If we had a car, we would visit the vineyards." },
            { q: "Si tu ___ ce vin, tu l'adorerais.", a: "goûtais", options: ["goûtais", "goûterais", "goûtes"], en: "If you tasted this wine, you would love it." },
            { q: "Il ferait les vendanges s'il ___ plus de temps.", a: "avait", options: ["avait", "aurait", "a"], en: "He would do the grape harvest if he had more time." },
            { q: "S'il faisait beau, on ___ un pique-nique dans les vignes.", a: "ferait", options: ["ferait", "fera", "ferais"], en: "If the weather were nice, we'd have a picnic in the vineyards." },
            { q: "Si vous ___ à Saint-Émilion, qu'est-ce que vous feriez ?", a: "habitiez", options: ["habitiez", "habiteriez", "habitez"], en: "If you lived in Saint-Émilion, what would you do?" },
            { q: "Si la grêle tombait demain, le vigneron ___ une partie de sa récolte.", a: "perdrait", options: ["perdrait", "perdait", "perdra"], en: "If hail fell tomorrow, the winegrower would lose part of his harvest." },
            { q: "S'il pleut demain, nous ___ à la cave.", a: "resterons", options: ["resterons", "resterions", "restions"], en: "If it rains tomorrow, we'll stay in the cellar." },
            { q: "Je t'___ si j'avais ton numéro.", a: "appellerais", options: ["appellerais", "appelais", "appellerai"], en: "I would call you if I had your number." },
            { q: "Si elles ___ le français, elles comprendraient le vigneron.", a: "parlaient", options: ["parlaient", "parleraient", "parlent"], en: "If they spoke French, they would understand the winegrower." }
          ]
        }
      ],
      dialogue: {
        title: "Dégustation au domaine",
        setting: "In the cool stone cellar of a small estate, Antoine introduces you to Hélène, a winegrower, who pours you a glass.",
        lines: [
          { who: "Hélène", fr: "Bienvenue au domaine ! Vous aimeriez commencer par le blanc ou par le rouge ?", en: "Welcome to the estate! Would you like to start with the white or the red?" },
          { who: "you", fr: "Je commencerais bien par le blanc, s'il vous plaît.", en: "I'd happily start with the white, please.", wrong: ["Je vous en prie, servez-vous.", "Non, je n'ai jamais vu de vigne."] },
          { who: "Hélène", fr: "Voilà. C'est un vin sec et très frais. Qu'est-ce que vous en pensez ?", en: "There you are. It's a dry, very fresh wine. What do you think of it?" },
          { who: "you", fr: "Il est délicieux ! On sent un petit goût de citron, non ?", en: "It's delicious! You can taste a hint of lemon, can't you?", wrong: ["Je n'ai pas encore mangé, merci.", "Oui, la gare est à droite."] },
          { who: "Antoine", fr: "Hélène, si vous aviez des clients américains, quel vin leur conseilleriez-vous ?", en: "Hélène, if you had American customers, which wine would you recommend to them?" },
          { who: "Hélène", fr: "Je leur conseillerais notre rouge de 2018 : il est fruité et pas trop corsé.", en: "I'd recommend our 2018 red: it's fruity and not too full-bodied." },
          { who: "you", fr: "Est-ce que je pourrais le goûter aussi ?", en: "Could I taste it too?", wrong: ["Est-ce que vous avez un plan du métro ?", "Je n'aimerais pas du tout le goûter."] },
          { who: "Hélène", fr: "Bien sûr ! Alors, qu'en dites-vous ?", en: "Of course! So, what do you say?" },
          { who: "you", fr: "C'est magnifique. Si j'avais assez d'argent, j'achèterais toute la cave !", en: "It's wonderful. If I had enough money, I'd buy the whole cellar!", wrong: ["C'est horrible. Je ne boirais jamais ça.", "Il est huit heures et quart."] },
          { who: "Hélène", fr: "Ha ha ! Vous savez, nous faisons les vendanges cette semaine. Ça vous dirait de nous aider samedi ?", en: "Ha ha! You know, we're harvesting the grapes this week. Would you like to help us on Saturday?" },
          { who: "you", fr: "Ce serait génial ! Si Antoine est d'accord, je viendrai avec plaisir.", en: "That would be great! If Antoine agrees, I'll gladly come.", wrong: ["Non merci, je déteste la campagne.", "Ce serait dommage, je n'ai pas soif."] },
          { who: "Antoine", fr: "Bien sûr ! À votre place, je n'hésiterais pas une seconde.", en: "Of course! If I were you, I wouldn't hesitate for a second." },
          { who: "Hélène", fr: "Parfait ! On commence à sept heures. Vous devriez prévoir des bottes !", en: "Perfect! We start at seven. You should bring some boots!" },
          { who: "you", fr: "Pas de problème, je serai à l'heure !", en: "No problem, I'll be on time!", wrong: ["Je ne sais pas nager.", "Merci, mais je n'ai pas faim."] }
        ],
        questions: [
          { q: "Par quel vin la dégustation commence-t-elle ?", qEn: "Which wine does the tasting start with?", options: ["Le rouge de 2018", "Le blanc", "Un vin doux"], a: 1 },
          { q: "Quel vin Hélène conseillerait-elle à des clients américains ?", qEn: "Which wine would Hélène recommend to American customers?", options: ["Le rouge de 2018", "Le blanc sec", "Aucun vin"], a: 0 },
          { q: "Que propose Hélène ?", qEn: "What does Hélène suggest?", options: ["Acheter toute la cave", "Visiter Bordeaux", "Aider aux vendanges samedi"], a: 2 },
          { q: "À quelle heure commencent les vendanges ?", qEn: "What time does the harvesting start?", options: ["À six heures", "À sept heures", "À midi"], a: 1 }
        ]
      },
      reading: {
        title: "Une journée de vendanges",
        text: "Samedi, j'ai participé aux vendanges au domaine d'Hélène, à Saint-Émilion. Nous avons commencé à sept heures du matin, quand il faisait encore frais. Hélène m'a donné des ciseaux, un seau et une paire de bottes, puis elle m'a expliqué le travail : il fallait couper les grappes mûres et les mettre dans le seau, sans abîmer les raisins. C'était plus difficile que prévu ! Après deux heures, j'avais mal au dos et les mains toutes collantes. Heureusement, l'ambiance était formidable. Les vendangeurs venaient de partout : des étudiants espagnols, un retraité de Bordeaux, une famille polonaise. Tout le monde chantait et plaisantait entre les rangs de vignes. À midi, nous avons déjeuné ensemble sous un grand chêne : du pain, du fromage, des saucisses grillées et, bien sûr, un verre du vin du domaine. Selon Hélène, la récolte sera excellente cette année, parce que l'été a été chaud et sec. Le soir, j'avais besoin de dormir, mais j'avais le sourire. Si j'avais plus de temps, je resterais toute la semaine pour finir les vendanges avec eux. Et si un jour j'avais une petite maison ici, je planterais quelques vignes dans mon jardin… mais je laisserais le vin aux professionnels !",
        en: "On Saturday I took part in the grape harvest at Hélène's estate in Saint-Émilion. We started at seven in the morning, when it was still cool. Hélène gave me some scissors, a bucket and a pair of boots, then she explained the work: we had to cut the ripe bunches and put them in the bucket without damaging the grapes. It was harder than expected! After two hours my back hurt and my hands were all sticky. Luckily, the atmosphere was wonderful. The grape pickers came from everywhere: Spanish students, a retired man from Bordeaux, a Polish family. Everyone sang and joked between the rows of vines. At noon we had lunch together under a big oak tree: bread, cheese, grilled sausages and, of course, a glass of the estate's wine. According to Hélène, the harvest will be excellent this year, because the summer was hot and dry. In the evening I needed to sleep, but I was smiling. If I had more time, I would stay the whole week to finish the harvest with them. And if one day I had a little house here, I would plant a few vines in my garden… but I would leave the wine to the professionals!",
        glossary: {
          "j'ai participé": "I took part (participer à)",
          "frais": "cool; fresh",
          "ciseaux": "scissors",
          "un seau": "a bucket",
          "il fallait": "we had to; it was necessary (falloir)",
          "grappes": "bunches (of grapes)",
          "abîmer": "to damage",
          "plus difficile que prévu": "harder than expected",
          "collantes": "sticky",
          "l'ambiance": "the atmosphere",
          "vendangeurs": "grape pickers",
          "un retraité": "a retired man; a pensioner",
          "plaisantait": "joked (plaisanter)",
          "rangs": "rows",
          "chêne": "oak tree",
          "selon": "according to",
          "j'avais le sourire": "I was smiling",
          "je planterais": "I would plant",
          "je laisserais": "I would leave"
        },
        questions: [
          { q: "À quelle heure les vendanges ont-elles commencé ?", qEn: "What time did the harvest start?", options: ["À six heures", "À midi", "À sept heures"], a: 2 },
          { q: "Qu'est-ce qu'il fallait faire ?", qEn: "What did they have to do?", options: ["Couper les grappes mûres", "Laver les bouteilles", "Vendre le vin"], a: 0 },
          { q: "D'où venaient les vendangeurs ?", qEn: "Where did the grape pickers come from?", options: ["Seulement de Saint-Émilion", "De plusieurs pays et régions", "De Paris"], a: 1 },
          { q: "Pourquoi la récolte sera-t-elle excellente ?", qEn: "Why will the harvest be excellent?", options: ["Parce qu'il a beaucoup plu", "Parce que les vignes sont jeunes", "Parce que l'été a été chaud et sec"], a: 2 }
        ]
      },
      postcard: {
        title: "Saint-Émilion",
        fact: "In 1999 the Jurisdiction of Saint-Émilion became the first vineyard landscape in the world to be listed as a UNESCO World Heritage Site. The village is also famous for its monolithic church, carved directly into the limestone rock and one of the largest of its kind in Europe.",
        factFr: "À Saint-Émilion, il y a une église creusée directement dans la roche."
      }
    },
    {
      id: "b1u3",
      title: "Toulouse, la ville rose",
      titleEn: "Toulouse, the pink city",
      topic: "Opinions, debate & the environment",
      place: "Toulouse, place du Capitole",
      icon: "🚀",
      scene: "You take the train to Toulouse, the 'pink city', named after the colour of its brick buildings. Antoine has put you in touch with his cousin Mathilde, an engineer in the aerospace industry. Tonight she's taking you to a lively café debate about planes, trains and the climate.",
      goals: ["Give and justify your opinion", "Agree, disagree and debate politely", "Express necessity, wishes and purpose with the subjunctive"],
      vocab: [
        { fr: "l'avis", en: "opinion; view", g: "m", ex: "À mon avis, il faut moins prendre l'avion.", exEn: "In my opinion, we should fly less." },
        { fr: "le débat", en: "debate", g: "m", ex: "Le débat de ce soir porte sur le climat.", exEn: "Tonight's debate is about the climate." },
        { fr: "l'environnement", en: "environment", g: "m", ex: "Il faut protéger l'environnement.", exEn: "We must protect the environment." },
        { fr: "la planète", en: "planet", g: "f", ex: "Nous n'avons qu'une seule planète.", exEn: "We only have one planet." },
        { fr: "le réchauffement climatique", en: "global warming", g: "m", ex: "Le réchauffement climatique inquiète les jeunes.", exEn: "Global warming worries young people." },
        { fr: "polluer", en: "to pollute", ex: "Les voitures polluent beaucoup en ville.", exEn: "Cars pollute a lot in the city." },
        { fr: "protéger", en: "to protect", ex: "Ce parc protège les oiseaux.", exEn: "This park protects birds." },
        { fr: "recycler", en: "to recycle", ex: "Chez nous, on recycle le verre et le papier.", exEn: "At home we recycle glass and paper." },
        { fr: "gaspiller", en: "to waste", ex: "Arrête de gaspiller l'eau !", exEn: "Stop wasting water!" },
        { fr: "les déchets", en: "waste; rubbish", g: "m", ex: "Il y a trop de déchets dans la mer.", exEn: "There's too much rubbish in the sea." },
        { fr: "l'énergie", en: "energy", g: "f", ex: "L'énergie solaire coûte de moins en moins cher.", exEn: "Solar energy is getting cheaper and cheaper." },
        { fr: "durable", en: "sustainable; lasting", ex: "Nous cherchons des solutions durables.", exEn: "We're looking for sustainable solutions." },
        { fr: "l'ingénieur", en: "engineer (f: l'ingénieure)", g: "m", ex: "Mathilde est ingénieure dans l'aéronautique.", exEn: "Mathilde is an engineer in the aerospace industry." },
        { fr: "l'espace", en: "space; room", g: "m", ex: "Elle rêve de voyager dans l'espace.", exEn: "She dreams of travelling in space." },
        { fr: "la fusée", en: "rocket", g: "f", ex: "La fusée Ariane décolle de Guyane.", exEn: "The Ariane rocket takes off from French Guiana." },
        { fr: "convaincre", en: "to convince", ex: "Tu ne vas pas me convaincre !", exEn: "You're not going to convince me!" },
        { fr: "l'argument", en: "argument (point in a debate)", g: "m", ex: "C'est un bon argument.", exEn: "That's a good argument." },
        { fr: "la brique", en: "brick", g: "f", ex: "Les maisons de Toulouse sont en brique rose.", exEn: "Toulouse's houses are made of pink brick." },
        { fr: "essentiel", en: "essential (f: essentielle)", ex: "Le dialogue est essentiel.", exEn: "Dialogue is essential." }
      ],
      phrases: [
        { fr: "À mon avis, …", en: "In my opinion, …" },
        { fr: "Je suis tout à fait d'accord avec toi.", en: "I completely agree with you." },
        { fr: "Je ne suis pas du tout d'accord.", en: "I don't agree at all." },
        { fr: "Ça dépend.", en: "It depends." },
        { fr: "D'un côté…, de l'autre…", en: "On the one hand…, on the other…" },
        { fr: "Tu as raison, mais…", en: "You're right, but…" },
        { fr: "Je trouve que c'est exagéré.", en: "I think that's going too far." },
        { fr: "Il faut que je réfléchisse.", en: "I need to think about it." }
      ],
      grammar: [
        {
          title: "Il faut que… / Je veux que…",
          titleEn: "The subjunctive after necessity and wishes",
          explain: "The <b>subjonctif</b> is used after expressions of necessity and will, such as <b>il faut que</b> and <b>vouloir que</b>. To form it, take the <i>ils</i> form of the present, drop <i>-ent</i> and add <b>-e, -es, -e, -ions, -iez, -ent</b>: <i>ils partent → que je parte</i>. The <i>nous</i> and <i>vous</i> forms look like the imparfait: <i>que nous prenions</i>. Key irregulars: <i>être → que je sois</i>, <i>avoir → que j'aie</i>, <i>aller → que j'aille</i>, <i>faire → que je fasse</i>, <i>pouvoir → que je puisse</i>, <i>savoir → que je sache</i>. With <i>vouloir que</i>, the subjects must be different: <i>Je veux que tu viennes</i>, but <i>Je veux venir</i>.",
          table: [["que je", "parte", "that I leave"], ["que tu", "partes", "that you leave"], ["qu'il / qu'elle", "parte", "that he / she leaves"], ["que nous", "partions", "that we leave"], ["que vous", "partiez", "that you leave"], ["qu'ils / qu'elles", "partent", "that they leave"]],
          examples: [
            { fr: "Il faut que nous protégions la planète.", en: "We must protect the planet." },
            { fr: "Il faut que tu prennes le train, pas l'avion.", en: "You need to take the train, not the plane." },
            { fr: "Mathilde veut que je vienne au débat.", en: "Mathilde wants me to come to the debate." }
          ],
          drills: [
            { q: "Il faut que tu ___ ton vélo pour aller au travail.", a: "prennes", options: ["prennes", "prends", "prendras"], en: "You need to take your bike to go to work." },
            { q: "Il faut que nous ___ moins d'énergie.", a: "consommions", options: ["consommions", "consommons", "consommerons"], en: "We need to use less energy." },
            { q: "Je veux que vous ___ honnêtes avec moi.", a: "soyez", options: ["soyez", "êtes", "soyiez"], en: "I want you to be honest with me." },
            { q: "Mathilde veut que je ___ au débat ce soir.", a: "vienne", options: ["vienne", "viens", "venais"], en: "Mathilde wants me to come to the debate tonight." },
            { q: "Il faut qu'on ___ attention aux déchets.", a: "fasse", options: ["fasse", "fait", "faise"], en: "We have to be careful about waste." },
            { q: "Mes parents veulent que j'___ un emploi stable.", a: "aie", options: ["aie", "ai", "aurai"], en: "My parents want me to have a stable job." },
            { q: "Il faut que les entreprises ___ moins.", a: "polluent", options: ["polluent", "polluer", "pollueront"], en: "Companies have to pollute less." },
            { q: "Je ne veux pas que tu ___ l'eau.", a: "gaspilles", options: ["gaspilles", "gaspilleras", "gaspillais"], en: "I don't want you to waste water." },
            { q: "Il faut que j'___ à la banque avant midi.", a: "aille", options: ["aille", "vais", "alle"], en: "I have to go to the bank before noon." },
            { q: "Le professeur veut que nous ___ la réponse.", a: "sachions", options: ["sachions", "savons", "sachons"], en: "The teacher wants us to know the answer." }
          ]
        },
        {
          title: "Bien que… / Pour que…",
          titleEn: "The subjunctive after 'although' and 'so that'",
          explain: "Some conjunctions are always followed by the subjunctive. <b>bien que</b> means <i>although</i>: <i>Bien que l'avion soit rapide, je préfère le train.</i> <b>pour que</b> means <i>so that</i>: <i>J'explique lentement pour que tu comprennes.</i> If both parts have the same subject, use <b>pour + infinitive</b> instead: <i>Je prends le train <b>pour</b> polluer moins.</i>",
          examples: [
            { fr: "Bien qu'il fasse froid, Mathilde va au travail à vélo.", en: "Although it's cold, Mathilde cycles to work." },
            { fr: "Je parle plus fort pour que tout le monde m'entende.", en: "I'm speaking louder so that everyone can hear me." },
            { fr: "On recycle pour protéger la planète.", en: "We recycle to protect the planet." }
          ],
          drills: [
            { q: "Bien que l'avion ___ plus rapide, je prends le train.", a: "soit", options: ["soit", "est", "sera"], en: "Although the plane is faster, I take the train." },
            { q: "Je te prête mon vélo pour que tu ___ aller au débat.", a: "puisses", options: ["puisses", "peux", "pourras"], en: "I'm lending you my bike so that you can go to the debate." },
            { q: "Bien qu'elle ___ beaucoup de travail, Mathilde vient ce soir.", a: "ait", options: ["ait", "a", "aie"], en: "Although she has a lot of work, Mathilde is coming tonight." },
            { q: "Mathilde parle lentement pour que je ___ tout.", a: "comprenne", options: ["comprenne", "comprends", "comprendre"], en: "Mathilde speaks slowly so that I understand everything." },
            { q: "Bien qu'il ___, nous ferons le tour de la ville à pied.", a: "pleuve", options: ["pleuve", "pleut", "pleuvra"], en: "Although it's raining, we'll walk around the city." },
            { q: "Il faut des lois strictes pour que les entreprises ___ l'environnement.", a: "respectent", options: ["respectent", "respecter", "respectaient"], en: "Strict laws are needed so that companies respect the environment." },
            { q: "Nous trions nos déchets ___ protéger la planète.", a: "pour", options: ["pour", "pour que", "bien que"], en: "We sort our waste to protect the planet." },
            { q: "___ ce soit cher, j'achète des produits bio.", a: "Bien que", options: ["Bien que", "Pour que", "Pour"], en: "Although it's expensive, I buy organic products." },
            { q: "Ils organisent un débat pour que les jeunes ___ leur avis.", a: "donnent", options: ["donnent", "donner", "donneront"], en: "They're organising a debate so that young people can give their opinion." },
            { q: "Bien que vous ___ de bons arguments, le public n'est pas convaincu.", a: "ayez", options: ["ayez", "avez", "aviez"], en: "Although you have good arguments, the audience isn't convinced." }
          ]
        }
      ],
      dialogue: {
        title: "Débat au café",
        setting: "In a packed café on the Place du Capitole, Mathilde and her friend Bastien are arguing about planes and the climate, and they want your opinion.",
        lines: [
          { who: "Mathilde", fr: "Bon, {name}, il faut que tu nous aides. Bastien dit qu'il faut interdire les vols courts. Tu en penses quoi ?", en: "Right, {name}, you have to help us. Bastien says short flights should be banned. What do you think?" },
          { who: "you", fr: "À mon avis, il a raison. Le train pollue beaucoup moins que l'avion.", en: "In my opinion, he's right. The train pollutes much less than the plane.", wrong: ["Merci, je voudrais un café crème.", "Oui, j'ai visité le Capitole hier."] },
          { who: "Bastien", fr: "Merci ! Tu vois, Mathilde ? Il faut que les gens changent leurs habitudes.", en: "Thank you! You see, Mathilde? People need to change their habits." },
          { who: "Mathilde", fr: "D'accord, mais moi, je travaille dans l'aéronautique ! Bien que l'avion pollue, il est parfois indispensable.", en: "OK, but I work in aerospace! Although planes pollute, they are sometimes essential." },
          { who: "you", fr: "C'est vrai. Pour aller en Guyane, par exemple, il faut bien prendre l'avion !", en: "That's true. To get to French Guiana, for example, you do have to fly!", wrong: ["Ça dépend, je n'aime pas le fromage.", "C'est vrai, il fait très beau à Lille."] },
          { who: "Bastien", fr: "Bien sûr, mais Paris-Toulouse en avion, c'est absurde ! Il faut qu'on prenne le train.", en: "Of course, but Paris–Toulouse by plane is absurd! We should take the train." },
          { who: "Mathilde", fr: "Le train met plus de quatre heures, et il est souvent plus cher !", en: "The train takes more than four hours, and it's often more expensive!" },
          { who: "you", fr: "D'un côté, tu as raison. De l'autre, il faut que les billets de train soient moins chers.", en: "On the one hand, you're right. On the other, train tickets need to be cheaper.", wrong: ["Je ne sais pas, je n'ai jamais vu de train.", "Tu as raison, allons à la plage !"] },
          { who: "Bastien", fr: "Exactement ! L'État devrait aider les gens pour qu'ils puissent voyager autrement.", en: "Exactly! The government should help people so that they can travel differently." },
          { who: "Mathilde", fr: "Bon, je ne suis pas totalement convaincue, mais je reconnais que vos arguments sont bons.", en: "Well, I'm not totally convinced, but I admit your arguments are good." },
          { who: "you", fr: "Et toi, Mathilde, qu'est-ce que tu fais pour l'environnement ?", en: "And you, Mathilde, what do you do for the environment?", wrong: ["Et toi, Mathilde, tu as quel âge ?", "Et toi, tu préfères le rouge ou le blanc ?"] },
          { who: "Mathilde", fr: "Je vais au bureau à vélo, je recycle tout… et je travaille sur des avions qui consomment moins !", en: "I cycle to the office, I recycle everything… and I work on planes that use less fuel!" },
          { who: "you", fr: "Alors il faut que tu viennes au prochain débat pour nous expliquer tout ça !", en: "Then you have to come to the next debate to explain all that to us!", wrong: ["Alors il faut que tu partes tout de suite !", "Alors je ne veux plus jamais te voir."] },
          { who: "Bastien", fr: "Bonne idée ! Allez, je vous offre un verre pour que tout le monde soit content.", en: "Good idea! Come on, I'll buy you a drink so that everyone's happy." }
        ],
        questions: [
          { q: "Que veut Bastien ?", qEn: "What does Bastien want?", options: ["Construire plus d'aéroports", "Interdire les vols courts", "Travailler dans l'aéronautique"], a: 1 },
          { q: "Où travaille Mathilde ?", qEn: "Where does Mathilde work?", options: ["Dans l'aéronautique", "Dans une banque", "Dans un café"], a: 0 },
          { q: "Selon Mathilde, quel est le problème du train ?", qEn: "According to Mathilde, what's the problem with the train?", options: ["Il est trop sale", "Il pollue trop", "Il est long et souvent cher"], a: 2 },
          { q: "Comment Mathilde va-t-elle au bureau ?", qEn: "How does Mathilde get to the office?", options: ["En voiture", "À vélo", "En avion"], a: 1 }
        ]
      },
      reading: {
        title: "La ville rose face au climat",
        text: "Toulouse, la « ville rose », doit son surnom à ses bâtiments en brique, qui prennent une couleur magnifique au coucher du soleil. Mais Toulouse est aussi la capitale européenne de l'aéronautique : des milliers d'ingénieurs y conçoivent des avions et des satellites. Cette réussite pose aujourd'hui une question difficile. Comment une ville qui vit de l'avion peut-elle lutter contre le réchauffement climatique ? Pour les associations écologistes, il faut que les gens voyagent moins en avion et que l'État investisse davantage dans le train. « Bien que l'avion soit pratique, il n'est pas indispensable pour aller à Paris », explique une militante. Les ingénieurs, eux, répondent que l'industrie change. Ils travaillent sur des avions plus légers, qui consomment moins de carburant, et même sur des moteurs à hydrogène. « Il faut que la technologie et les habitudes évoluent ensemble », estime Mathilde, ingénieure depuis dix ans. De son côté, la mairie veut que la ville devienne plus verte : nouvelles lignes de tramway, pistes cyclables, arbres plantés le long de la Garonne. Le débat n'est pas fini, mais une chose est sûre : pour que la planète reste vivable, tout le monde devra faire des efforts, des passagers aux constructeurs.",
        en: "Toulouse, the 'pink city', owes its nickname to its brick buildings, which take on a magnificent colour at sunset. But Toulouse is also the European capital of aerospace: thousands of engineers design planes and satellites there. Today this success raises a difficult question. How can a city that lives off planes fight global warming? For environmental groups, people need to fly less and the government needs to invest more in trains. 'Although the plane is practical, it isn't essential for getting to Paris,' explains one activist. The engineers, for their part, reply that the industry is changing. They are working on lighter planes that use less fuel, and even on hydrogen engines. 'Technology and habits need to evolve together,' believes Mathilde, who has been an engineer for ten years. For its part, the city council wants the city to become greener: new tram lines, cycle lanes, trees planted along the Garonne. The debate isn't over, but one thing is certain: for the planet to remain liveable, everyone will have to make an effort, from passengers to manufacturers.",
        glossary: {
          "doit son surnom à": "owes its nickname to",
          "coucher du soleil": "sunset",
          "des milliers": "thousands",
          "conçoivent": "design (concevoir)",
          "réussite": "success",
          "lutter contre": "to fight against",
          "associations écologistes": "environmental groups",
          "investisse": "invests (subjunctive of investir)",
          "davantage": "more",
          "une militante": "an activist (female)",
          "carburant": "fuel",
          "moteurs à hydrogène": "hydrogen engines",
          "évoluent": "evolve (subjunctive of évoluer)",
          "la mairie": "the town hall; the city council",
          "pistes cyclables": "cycle lanes",
          "vivable": "liveable",
          "constructeurs": "manufacturers"
        },
        questions: [
          { q: "Pourquoi appelle-t-on Toulouse la « ville rose » ?", qEn: "Why is Toulouse called the 'pink city'?", options: ["À cause de ses fleurs", "À cause de ses bâtiments en brique", "À cause de son vin rosé"], a: 1 },
          { q: "Que demandent les associations écologistes ?", qEn: "What do the environmental groups want?", options: ["Plus d'aéroports", "Moins de trains", "Moins de voyages en avion et plus de trains"], a: 2 },
          { q: "Sur quoi travaillent les ingénieurs ?", qEn: "What are the engineers working on?", options: ["Des avions plus légers et des moteurs à hydrogène", "Des voitures électriques", "Des bateaux"], a: 0 },
          { q: "Que veut la mairie ?", qEn: "What does the city council want?", options: ["Construire un nouvel aéroport", "Que la ville devienne plus verte", "Fermer le tramway"], a: 1 }
        ]
      },
      postcard: {
        title: "Toulouse, capitale de l'aéronautique",
        fact: "Toulouse gets its nickname 'la ville rose' from the terracotta bricks used in its buildings, as there was little building stone nearby. The Toulouse area is home to Airbus's headquarters, and the city's Cité de l'espace science park displays a full-size model of an Ariane 5 rocket.",
        factFr: "Toulouse est la capitale européenne de l'aéronautique."
      }
    },
    {
      id: "b1u4",
      title: "Les légendes de Saint-Malo",
      titleEn: "The legends of Saint-Malo",
      topic: "Legends, the sea & storytelling",
      place: "Saint-Malo, Brittany",
      icon: "🌊",
      scene: "You travel north to Brittany, to the walled city of Saint-Malo, once home to famous privateers. Yann Le Goff, an old fisherman with a white beard and a thousand stories, invites you onto his boat. As the tide rises around the ramparts, he starts to tell you the legends of the coast.",
      goals: ["Tell a story in the past with clear connectors", "Use the plus-que-parfait to go further back in time", "Talk about the sea, the coast and legends"],
      vocab: [
        { fr: "la légende", en: "legend", g: "f", ex: "Selon la légende, une ville est cachée sous la mer.", exEn: "According to the legend, a city is hidden under the sea." },
        { fr: "le conte", en: "tale; story", g: "m", ex: "Mon grand-père connaissait des centaines de contes.", exEn: "My grandfather knew hundreds of tales." },
        { fr: "la marée", en: "tide", g: "f", ex: "À marée haute, l'île est entourée d'eau.", exEn: "At high tide, the island is surrounded by water." },
        { fr: "la vague", en: "wave", g: "f", ex: "Les vagues frappent les remparts.", exEn: "The waves are crashing against the ramparts." },
        { fr: "la tempête", en: "storm", g: "f", ex: "La tempête a duré toute la nuit.", exEn: "The storm lasted all night." },
        { fr: "le pêcheur", en: "fisherman (f: la pêcheuse)", g: "m", ex: "Le pêcheur rentre au port à l'aube.", exEn: "The fisherman comes back to port at dawn." },
        { fr: "le phare", en: "lighthouse", g: "m", ex: "La lumière du phare guide les bateaux.", exEn: "The lighthouse's beam guides the boats." },
        { fr: "les remparts", en: "ramparts; city walls", g: "m", ex: "On peut faire le tour des remparts à pied.", exEn: "You can walk all the way round the ramparts." },
        { fr: "le corsaire", en: "privateer; corsair", g: "m", ex: "Surcouf était un célèbre corsaire de Saint-Malo.", exEn: "Surcouf was a famous privateer from Saint-Malo." },
        { fr: "le trésor", en: "treasure", g: "m", ex: "Ils cherchaient un trésor caché.", exEn: "They were looking for a hidden treasure." },
        { fr: "le navire", en: "ship; vessel", g: "m", ex: "Un grand navire entre dans le port.", exEn: "A big ship is entering the harbour." },
        { fr: "le naufrage", en: "shipwreck", g: "m", ex: "Seul le capitaine a survécu au naufrage.", exEn: "Only the captain survived the shipwreck." },
        { fr: "couler", en: "to sink; to flow", ex: "Le bateau a coulé près des rochers.", exEn: "The boat sank near the rocks." },
        { fr: "disparaître", en: "to disappear", ex: "Le soleil disparaît derrière l'île.", exEn: "The sun disappears behind the island." },
        { fr: "le fantôme", en: "ghost", g: "m", ex: "On dit qu'un fantôme habite le phare.", exEn: "They say a ghost lives in the lighthouse." },
        { fr: "la brume", en: "mist", g: "f", ex: "La brume cache le phare ce matin.", exEn: "The mist is hiding the lighthouse this morning." },
        { fr: "le marin", en: "sailor", g: "m", ex: "Les marins chantaient sur le pont.", exEn: "The sailors were singing on deck." },
        { fr: "l'île", en: "island", g: "f", ex: "À marée basse, on peut marcher jusqu'à l'île.", exEn: "At low tide, you can walk to the island." },
        { fr: "effrayant", en: "frightening; scary (f: effrayante)", ex: "Cette histoire est vraiment effrayante !", exEn: "This story is really frightening!" }
      ],
      phrases: [
        { fr: "Il était une fois…", en: "Once upon a time…" },
        { fr: "On raconte que…", en: "People say that…; The story goes that…" },
        { fr: "À ce moment-là, …", en: "At that moment, …" },
        { fr: "Tout à coup, …", en: "All of a sudden, …" },
        { fr: "Et alors, que s'est-il passé ?", en: "And then what happened?" },
        { fr: "Personne ne l'a jamais revu.", en: "Nobody ever saw him again." },
        { fr: "Tu ne vas pas me croire !", en: "You won't believe me!" },
        { fr: "C'est une histoire vraie ?", en: "Is it a true story?" }
      ],
      grammar: [
        {
          title: "Le plus-que-parfait",
          titleEn: "The pluperfect ('had done')",
          explain: "The <b>plus-que-parfait</b> describes an action that had <i>already</i> happened before another past action. Form it like the passé composé, but put the auxiliary in the <b>imparfait</b>: <i>j'<b>avais</b> vu</i>, <i>elle <b>était</b> partie</i>. The same verbs take <i>être</i> (DR & MRS VANDERTRAMP verbs and reflexive verbs), with the same agreement. It often goes with <i>déjà</i>, <i>jamais</i> and <i>la veille</i> (the day before).",
          table: [["j'", "avais vu", "I had seen"], ["tu", "avais vu", "you had seen"], ["il / elle", "avait vu", "he / she had seen"], ["nous", "avions vu", "we had seen"], ["vous", "aviez vu", "you had seen"], ["ils / elles", "avaient vu", "they had seen"], ["elle", "était partie", "she had left"]],
          examples: [
            { fr: "Quand nous sommes arrivés au port, le bateau était déjà parti.", en: "When we got to the port, the boat had already left." },
            { fr: "Le pêcheur était fatigué parce qu'il avait travaillé toute la nuit.", en: "The fisherman was tired because he had worked all night." },
            { fr: "Elle n'avait jamais vu la mer avant.", en: "She had never seen the sea before." }
          ],
          drills: [
            { q: "Quand Yann est arrivé au port, le bateau ___ déjà parti.", a: "était", options: ["était", "avait", "est"], en: "When Yann arrived at the port, the boat had already left." },
            { q: "Les marins ___ beaucoup bu avant la tempête.", a: "avaient", options: ["avaient", "étaient", "avait"], en: "The sailors had drunk a lot before the storm." },
            { q: "Elle n'___ jamais vu la mer avant ce voyage.", a: "avait", options: ["avait", "était", "avais"], en: "She had never seen the sea before this trip." },
            { q: "Nous étions fatigués parce que nous ___ marché toute la journée.", a: "avions", options: ["avions", "étions", "aviez"], en: "We were tired because we had walked all day." },
            { q: "Le capitaine a enfin retrouvé le trésor qu'il ___ caché.", a: "avait", options: ["avait", "était", "avais"], en: "The captain finally found the treasure he had hidden." },
            { q: "Quand les secours sont arrivés, le navire ___ coulé.", a: "avait", options: ["avait", "était", "étaient"], en: "When help arrived, the ship had sunk." },
            { q: "Les touristes ne savaient pas que la marée ___ montée.", a: "était", options: ["était", "avait", "étaient"], en: "The tourists didn't know that the tide had come in." },
            { q: "Heureusement, elles ___ parties avant la tempête.", a: "étaient", options: ["étaient", "avaient", "était"], en: "Luckily, they had left before the storm." },
            { q: "J'ai reconnu Yann parce que je l'___ vu sur le port la veille.", a: "avais", options: ["avais", "étais", "avait"], en: "I recognised Yann because I had seen him at the port the day before." }
          ]
        },
        {
          title: "Raconter une histoire",
          titleEn: "Narrative connectors",
          explain: "To tell a story clearly, link the events with connectors. To start: <b>d'abord</b> (first), <b>au début</b> (at first). To continue: <b>ensuite</b>, <b>puis</b> (then), <b>après</b> (afterwards). For a surprise: <b>soudain</b>, <b>tout à coup</b> (suddenly). To finish: <b>finalement</b>, <b>enfin</b> (finally, in the end). Remember: the <i>passé composé</i> moves the story forward and the <i>imparfait</i> paints the background.",
          table: [["d'abord / au début", "first / at first"], ["ensuite / puis", "then; next"], ["soudain / tout à coup", "suddenly"], ["finalement / enfin", "finally; in the end"]],
          examples: [
            { fr: "D'abord, nous avons pris le bateau, puis nous avons pêché.", en: "First we took the boat, then we went fishing." },
            { fr: "Il faisait nuit. Soudain, une lumière est apparue dans la brume.", en: "It was dark. Suddenly, a light appeared in the mist." },
            { fr: "Finalement, les marins sont rentrés au port.", en: "In the end, the sailors returned to port." }
          ],
          drills: [
            { q: "___, nous avons visité les remparts ; ensuite, nous sommes allés à la plage.", a: "D'abord", options: ["D'abord", "Finalement", "Soudain"], en: "First we visited the ramparts; then we went to the beach." },
            { q: "La mer était calme. ___, une énorme vague a frappé le bateau.", a: "Soudain", options: ["Soudain", "D'abord", "Au début"], en: "The sea was calm. Suddenly, a huge wave hit the boat." },
            { q: "Après des heures de recherche, ils ont ___ trouvé le trésor.", a: "finalement", options: ["finalement", "d'abord", "soudain"], en: "After hours of searching, they finally found the treasure." },
            { q: "Yann a réparé son filet, ___ il est parti en mer.", a: "puis", options: ["puis", "d'abord", "au début"], en: "Yann repaired his net, then he went out to sea." },
            { q: "Il faisait nuit et le vent soufflait. ___, on a entendu un cri.", a: "Tout à coup", options: ["Tout à coup", "Enfin", "Au début"], en: "It was dark and the wind was blowing. All of a sudden, we heard a scream." },
            { q: "___, je n'aimais pas la Bretagne, mais maintenant je l'adore.", a: "Au début", options: ["Au début", "Soudain", "Ensuite"], en: "At first I didn't like Brittany, but now I love it." },
            { q: "Il ___ beau quand nous sommes partis en mer.", a: "faisait", options: ["faisait", "a fait", "fera"], en: "The weather was nice when we set out to sea." },
            { q: "Soudain, la lumière du phare ___.", a: "s'est éteinte", options: ["s'est éteinte", "s'éteignait", "s'est éteint"], en: "Suddenly, the lighthouse's light went out." },
            { q: "Nous avons attendu toute la nuit. ___, à l'aube, le bateau de Yann est rentré.", a: "Enfin", options: ["Enfin", "D'abord", "Au début"], en: "We waited all night. At last, at dawn, Yann's boat came back." }
          ]
        }
      ],
      dialogue: {
        title: "Sur le bateau de Yann",
        setting: "Yann's small fishing boat rocks gently near the ramparts as he points towards a little island.",
        lines: [
          { who: "Yann", fr: "Tu vois cette île, là-bas ? C'est le Grand Bé. Tu connais son histoire ?", en: "See that island over there? That's the Grand Bé. Do you know its story?" },
          { who: "you", fr: "Non, raconte-moi ! J'adore les légendes.", en: "No, tell me! I love legends.", wrong: ["Non, je n'ai pas faim, merci.", "Oui, j'ai acheté un billet de train."] },
          { who: "Yann", fr: "Ce n'est pas une légende : c'est là que Chateaubriand, le grand écrivain, a voulu être enterré, face à la mer.", en: "It's not a legend: that's where Chateaubriand, the great writer, wanted to be buried, facing the sea." },
          { who: "you", fr: "Et on peut y aller à pied ?", en: "And can you walk there?", wrong: ["Et tu as quel âge ?", "Et le dîner est à quelle heure ?"] },
          { who: "Yann", fr: "Oui, à marée basse. Mais attention ! Un jour, un touriste n'avait pas vérifié l'heure de la marée…", en: "Yes, at low tide. But be careful! One day, a tourist hadn't checked the time of the tide…" },
          { who: "you", fr: "Ah bon ? Et alors, que s'est-il passé ?", en: "Really? And then what happened?", wrong: ["Ah bon ? Il fera beau demain ?", "D'accord, je vais acheter du pain."] },
          { who: "Yann", fr: "D'abord, il s'est promené tranquillement. Ensuite, il s'est assis pour lire. Et soudain, il a vu que la mer était montée tout autour de lui !", en: "First, he went for a quiet walk. Then he sat down to read. And suddenly he saw that the sea had risen all around him!" },
          { who: "you", fr: "Oh non ! Il avait oublié la marée ! Il a pu rentrer ?", en: "Oh no! He had forgotten about the tide! Did he manage to get back?", wrong: ["Super, j'adore nager le matin.", "Il avait acheté un nouveau vélo ?"] },
          { who: "Yann", fr: "Finalement, c'est moi qui suis allé le chercher avec mon bateau. Il était trempé et il avait très peur !", en: "In the end, I was the one who went to fetch him in my boat. He was soaked and very scared!" },
          { who: "you", fr: "Tu lui as sauvé la vie, alors !", en: "So you saved his life!", wrong: ["Tu lui as vendu ton bateau, alors !", "Il avait gagné au loto, alors !"] },
          { who: "Yann", fr: "Oh, ce n'était rien. Mais depuis, je dis à tout le monde : ici, la mer monte très vite et sans prévenir !", en: "Oh, it was nothing. But since then I tell everyone: here, the sea rises very fast and without warning!" },
          { who: "you", fr: "Merci pour l'histoire, Yann. La prochaine fois, je regarderai les horaires des marées !", en: "Thanks for the story, Yann. Next time I'll check the tide times!", wrong: ["Merci, je ne regarderai jamais la mer.", "De rien, Yann, bonne nuit !"] },
          { who: "Yann", fr: "Bonne idée ! Allez, ce soir, je te raconterai l'histoire de la ville d'Ys.", en: "Good idea! Come on, tonight I'll tell you the story of the city of Ys." }
        ],
        questions: [
          { q: "Qui est enterré sur l'île du Grand Bé ?", qEn: "Who is buried on the island of the Grand Bé?", options: ["Un corsaire", "Le grand-père de Yann", "Chateaubriand"], a: 2 },
          { q: "Quand peut-on aller sur l'île à pied ?", qEn: "When can you walk to the island?", options: ["À marée basse", "À marée haute", "Seulement la nuit"], a: 0 },
          { q: "Quelle erreur le touriste avait-il faite ?", qEn: "What mistake had the tourist made?", options: ["Il avait perdu son livre", "Il n'avait pas vérifié l'heure de la marée", "Il avait pris le bateau de Yann"], a: 1 },
          { q: "Comment le touriste est-il rentré ?", qEn: "How did the tourist get back?", options: ["À la nage", "À pied", "Dans le bateau de Yann"], a: 2 }
        ]
      },
      reading: {
        title: "La ville d'Ys",
        text: "Il était une fois, en Bretagne, une ville magnifique appelée Ys. Le roi Gradlon l'avait fait construire pour sa fille, la belle Dahut, qui adorait la mer. Comme la ville se trouvait plus bas que l'océan, le roi avait fait élever une immense digue, avec une porte de bronze. Lui seul en gardait la clé, toujours attachée à son cou. Au début, les habitants d'Ys vivaient heureux. Mais Dahut, qui avait toujours eu tout ce qu'elle voulait, ne pensait plus qu'à faire la fête. Un soir, un mystérieux prince vêtu de rouge est arrivé au palais, et Dahut est tombée amoureuse de lui. Pour lui prouver son amour, elle a d'abord volé la clé pendant que son père dormait. Ensuite, elle a ouvert la porte de la digue. Soudain, l'océan s'est engouffré dans les rues. Le roi s'est réveillé et il est parti au galop sur son cheval, avec sa fille derrière lui. Mais les vagues les rattrapaient. Alors, une voix a crié : « Jette à la mer le démon qui est derrière toi ! » Le roi a obéi, et la mer s'est retirée aussitôt. Finalement, la ville d'Ys a disparu sous les eaux. On raconte que Dahut est devenue une sirène et que, par temps calme, les pêcheurs entendent encore sonner les cloches de la ville engloutie.",
        en: "Once upon a time, in Brittany, there was a magnificent city called Ys. King Gradlon had had it built for his daughter, the beautiful Dahut, who loved the sea. As the city lay lower than the ocean, the king had had a huge dyke built, with a bronze gate. He alone kept the key to it, always hanging around his neck. At first, the people of Ys lived happily. But Dahut, who had always had everything she wanted, thought only of partying. One evening, a mysterious prince dressed in red arrived at the palace, and Dahut fell in love with him. To prove her love to him, she first stole the key while her father was sleeping. Then she opened the gate of the dyke. Suddenly, the ocean rushed into the streets. The king woke up and galloped off on his horse, with his daughter behind him. But the waves were catching up with them. Then a voice cried out: 'Throw the demon behind you into the sea!' The king obeyed, and the sea immediately drew back. In the end, the city of Ys disappeared beneath the waters. They say that Dahut became a mermaid and that, in calm weather, fishermen can still hear the bells of the sunken city ringing.",
        glossary: {
          "il était une fois": "once upon a time",
          "l'avait fait construire": "had had it built",
          "se trouvait": "was located",
          "élever": "to build; to raise",
          "une immense digue": "a huge dyke; a sea wall",
          "en gardait la clé": "kept the key to it",
          "à son cou": "around his neck",
          "faire la fête": "to party",
          "vêtu de rouge": "dressed in red",
          "est tombée amoureuse": "fell in love",
          "prouver": "to prove",
          "a d'abord volé": "first stole (voler)",
          "s'est engouffré": "rushed in",
          "au galop": "at a gallop",
          "les rattrapaient": "were catching up with them",
          "a obéi": "obeyed",
          "s'est retirée": "drew back; withdrew",
          "une sirène": "a mermaid",
          "les cloches": "the bells",
          "engloutie": "swallowed up; sunken"
        },
        questions: [
          { q: "Pour qui le roi avait-il fait construire Ys ?", qEn: "Who had the king had Ys built for?", options: ["Pour sa femme", "Pour sa fille Dahut", "Pour les pêcheurs"], a: 1 },
          { q: "Qui gardait la clé de la digue ?", qEn: "Who kept the key to the dyke?", options: ["Le roi", "Dahut", "Le prince"], a: 0 },
          { q: "Qu'a fait Dahut pour prouver son amour ?", qEn: "What did Dahut do to prove her love?", options: ["Elle a quitté la ville", "Elle a acheté un cheval", "Elle a volé la clé et ouvert la porte"], a: 2 },
          { q: "Selon la légende, qu'entendent les pêcheurs par temps calme ?", qEn: "According to the legend, what do fishermen hear in calm weather?", options: ["La voix du roi", "Les cloches de la ville", "Le chant des marins"], a: 1 }
        ]
      },
      postcard: {
        title: "Saint-Malo, cité corsaire",
        fact: "Saint-Malo has some of the biggest tides in Europe: the difference between low and high tide can reach about 13 metres. At low tide you can walk across the sand to the Grand Bé island, where the writer Chateaubriand is buried facing the sea, but the path disappears completely when the tide comes in.",
        factFr: "À Saint-Malo, la différence entre la marée basse et la marée haute peut atteindre environ treize mètres."
      }
    },
    {
      id: "b1u5",
      title: "Le Mont et les plages du Débarquement",
      titleEn: "The Mount and the D-Day beaches",
      topic: "History & memory",
      place: "Mont-Saint-Michel & the Normandy coast",
      icon: "🏰",
      scene: "From Saint-Malo you follow the coast east to Mont-Saint-Michel, which rises out of the sand like a dream. A few days later you continue to the Normandy beaches, where Thomas, a local guide, shows you the places where Allied soldiers landed on 6 June 1944.",
      goals: ["Talk about historical events and places", "Link ideas with qui, que, où and dont", "Talk about memory and remembrance"],
      vocab: [
        { fr: "le siècle", en: "century", g: "m", ex: "Les premiers moines sont arrivés au dixième siècle.", exEn: "The first monks arrived in the tenth century." },
        { fr: "l'époque", en: "era; time (period)", g: "f", ex: "À cette époque, la vie était très dure.", exEn: "At that time, life was very hard." },
        { fr: "le Moyen Âge", en: "the Middle Ages", g: "m", ex: "Le Mont était un grand lieu de pèlerinage au Moyen Âge.", exEn: "The Mount was a great place of pilgrimage in the Middle Ages." },
        { fr: "l'abbaye", en: "abbey", g: "f", ex: "L'abbaye domine toute la baie.", exEn: "The abbey overlooks the whole bay." },
        { fr: "le moine", en: "monk", g: "m", ex: "Quelques moines vivent encore sur le Mont.", exEn: "A few monks still live on the Mount." },
        { fr: "le pèlerin", en: "pilgrim (f: la pèlerine)", g: "m", ex: "Les pèlerins traversaient la baie à pied.", exEn: "Pilgrims used to cross the bay on foot." },
        { fr: "la baie", en: "bay", g: "f", ex: "La baie du Mont-Saint-Michel est immense.", exEn: "The bay of Mont-Saint-Michel is huge." },
        { fr: "le sable", en: "sand", g: "m", ex: "Attention, le sable peut être dangereux ici.", exEn: "Careful, the sand can be dangerous here." },
        { fr: "la guerre", en: "war", g: "f", ex: "Mon arrière-grand-père a fait la guerre.", exEn: "My great-grandfather fought in the war." },
        { fr: "la paix", en: "peace", g: "f", ex: "Ce lieu nous rappelle le prix de la paix.", exEn: "This place reminds us of the price of peace." },
        { fr: "le soldat", en: "soldier", g: "m", ex: "Des milliers de soldats sont morts sur ces plages.", exEn: "Thousands of soldiers died on these beaches." },
        { fr: "les Alliés", en: "the Allies", g: "m", ex: "Les Alliés ont débarqué le 6 juin 1944.", exEn: "The Allies landed on 6 June 1944." },
        { fr: "le débarquement", en: "landing; the D-Day landings", g: "m", ex: "Le Débarquement a commencé à l'aube.", exEn: "The landings began at dawn." },
        { fr: "libérer", en: "to liberate; to free", ex: "Paris a été libéré en août 1944.", exEn: "Paris was liberated in August 1944." },
        { fr: "le cimetière", en: "cemetery", g: "m", ex: "Le cimetière américain domine la plage d'Omaha.", exEn: "The American cemetery overlooks Omaha Beach." },
        { fr: "la mémoire", en: "memory (faculty); remembrance", g: "f", ex: "Ce musée garde la mémoire des combats.", exEn: "This museum preserves the memory of the fighting." },
        { fr: "se souvenir de", en: "to remember", ex: "Je me souviens de cette journée.", exEn: "I remember that day." },
        { fr: "rendre hommage à", en: "to pay tribute to", ex: "Chaque année, on rend hommage aux soldats.", exEn: "Every year people pay tribute to the soldiers." },
        { fr: "le témoin", en: "witness", g: "m", ex: "Les derniers témoins de la guerre sont très âgés.", exEn: "The last witnesses of the war are very old." }
      ],
      phrases: [
        { fr: "C'est l'endroit où…", en: "It's the place where…" },
        { fr: "Ça s'est passé en 1944.", en: "It happened in 1944." },
        { fr: "C'est un lieu chargé d'histoire.", en: "It's a place steeped in history." },
        { fr: "C'était très émouvant.", en: "It was very moving." },
        { fr: "Il ne faut pas oublier.", en: "We must not forget." },
        { fr: "Je n'en reviens pas !", en: "I can't believe it!" },
        { fr: "Il y a plus de mille ans…", en: "More than a thousand years ago…" },
        { fr: "Ce qui est impressionnant, c'est…", en: "What's impressive is…" }
      ],
      grammar: [
        {
          title: "Qui et que",
          titleEn: "Relative pronouns 'qui' and 'que'",
          explain: "Relative pronouns join two sentences. <b>qui</b> replaces the <b>subject</b> of the verb that follows: <i>le guide <b>qui</b> parle</i> (the guide who is speaking). <b>que</b> (<b>qu'</b> before a vowel) replaces the <b>direct object</b>: <i>le livre <b>que</b> je lis</i> (the book that I'm reading). Tip: <i>qui</i> is usually followed by a verb, <i>que</i> by a subject. With <i>que</i> + passé composé with <i>avoir</i>, the participle agrees: <i>la photo que j'ai <b>prise</b></i>.",
          examples: [
            { fr: "Le Mont-Saint-Michel est une île qui attire des millions de visiteurs.", en: "Mont-Saint-Michel is an island that attracts millions of visitors." },
            { fr: "L'abbaye que nous avons visitée date du Moyen Âge.", en: "The abbey that we visited dates from the Middle Ages." },
            { fr: "Le guide qui nous accompagne connaît toute l'histoire.", en: "The guide who is with us knows the whole story." }
          ],
          drills: [
            { q: "C'est un moine ___ vit sur le Mont depuis vingt ans.", a: "qui", options: ["qui", "que", "dont"], en: "He's a monk who has lived on the Mount for twenty years." },
            { q: "La baie ___ tu vois est immense.", a: "que", options: ["que", "qui", "où"], en: "The bay that you can see is huge." },
            { q: "Les soldats ___ ont débarqué ici étaient très jeunes.", a: "qui", options: ["qui", "que", "où"], en: "The soldiers who landed here were very young." },
            { q: "Voici la photo ___ j'ai prise du Mont.", a: "que", options: ["que", "qui", "dont"], en: "Here's the photo I took of the Mount." },
            { q: "Le guide ___ nous avons rencontré s'appelle Thomas.", a: "que", options: ["que", "qui", "où"], en: "The guide we met is called Thomas." },
            { q: "C'est une histoire ___ émeut tout le monde.", a: "qui", options: ["qui", "que", "dont"], en: "It's a story that moves everyone." },
            { q: "Les touristes ___ traversent la baie doivent avoir un guide.", a: "qui", options: ["qui", "que", "où"], en: "Tourists who cross the bay must have a guide." },
            { q: "Le musée ___ Thomas nous a conseillé est à Caen.", a: "que", options: ["que", "qui", "dont"], en: "The museum that Thomas recommended to us is in Caen." },
            { q: "L'omelette ___ la Mère Poulard prépare est très célèbre.", a: "que", options: ["que", "qui", "où"], en: "The omelette that La Mère Poulard makes is very famous." }
          ]
        },
        {
          title: "Où et dont",
          titleEn: "Relative pronouns 'où' and 'dont'",
          explain: "<b>où</b> refers to a <b>place</b> or a <b>time</b>: <i>la plage <b>où</b> les soldats ont débarqué</i>, <i>le jour <b>où</b> Paris a été libéré</i> (the day when…). <b>dont</b> replaces a phrase introduced by <b>de</b>, after verbs like <i>parler de, avoir besoin de, se souvenir de, être fier de</i>: <i>C'est le livre <b>dont</b> je t'ai parlé</i> (the book I told you about). <b>dont</b> can also mean <i>whose</i>: <i>un soldat <b>dont</b> le frère est mort</i> (a soldier whose brother died).",
          examples: [
            { fr: "Voici la plage où les Américains ont débarqué.", en: "Here's the beach where the Americans landed." },
            { fr: "C'est le musée dont je t'ai parlé.", en: "That's the museum I told you about." },
            { fr: "Je me souviens du jour où j'ai vu le Mont pour la première fois.", en: "I remember the day when I saw the Mount for the first time." }
          ],
          drills: [
            { q: "C'est la plage ___ les soldats ont débarqué.", a: "où", options: ["où", "dont", "que"], en: "This is the beach where the soldiers landed." },
            { q: "Voici le livre ___ j'ai besoin pour mon exposé.", a: "dont", options: ["dont", "que", "où"], en: "Here's the book I need for my presentation." },
            { q: "Le village ___ mon grand-père est né a été détruit en 1944.", a: "où", options: ["où", "dont", "qui"], en: "The village where my grandfather was born was destroyed in 1944." },
            { q: "C'est une victoire ___ nous sommes très fiers.", a: "dont", options: ["dont", "que", "où"], en: "It's a victory we are very proud of." },
            { q: "Je me souviens du jour ___ Paris a été libéré.", a: "où", options: ["où", "dont", "qui"], en: "I remember the day when Paris was liberated." },
            { q: "Thomas est un guide ___ le grand-père était soldat.", a: "dont", options: ["dont", "qui", "où"], en: "Thomas is a guide whose grandfather was a soldier." },
            { q: "L'abbaye ___ on parle dans ce livre date du Moyen Âge.", a: "dont", options: ["dont", "où", "que"], en: "The abbey this book talks about dates from the Middle Ages." },
            { q: "La ville ___ nous dormons ce soir s'appelle Bayeux.", a: "où", options: ["où", "dont", "qui"], en: "The town where we're sleeping tonight is called Bayeux." },
            { q: "C'est une époque ___ on se souvient avec émotion.", a: "dont", options: ["dont", "où", "que"], en: "It's an era that people remember with emotion." },
            { q: "À l'époque ___ les pèlerins traversaient la baie, il n'y avait pas de pont.", a: "où", options: ["où", "dont", "que"], en: "At the time when pilgrims crossed the bay, there was no bridge." }
          ]
        }
      ],
      dialogue: {
        title: "Sur la plage d'Omaha",
        setting: "On a windy morning, Thomas, a local guide, walks with you along Omaha Beach.",
        lines: [
          { who: "Thomas", fr: "Nous voici à Omaha Beach. C'est la plage où les soldats américains ont débarqué le 6 juin 1944.", en: "Here we are at Omaha Beach. This is the beach where the American soldiers landed on 6 June 1944." },
          { who: "you", fr: "C'est impressionnant. La plage est tellement calme aujourd'hui.", en: "It's impressive. The beach is so calm today.", wrong: ["Bonne idée, je vais acheter des crêpes.", "Je n'ai jamais pris le métro."] },
          { who: "Thomas", fr: "Oui, mais ce matin-là, il faisait gris, la mer était agitée et les soldats allemands attendaient en haut des falaises.", en: "Yes, but that morning it was grey, the sea was rough and the German soldiers were waiting at the top of the cliffs." },
          { who: "you", fr: "Combien de soldats sont morts ici ?", en: "How many soldiers died here?", wrong: ["Combien coûte une baguette ici ?", "À quelle heure ouvre la boulangerie ?"] },
          { who: "Thomas", fr: "Des milliers. Et plus de neuf mille soldats américains reposent dans le cimetière que vous voyez là-haut.", en: "Thousands. And more than nine thousand American soldiers rest in the cemetery that you can see up there." },
          { who: "you", fr: "Mon arrière-grand-père a fait la guerre, mais il n'en parlait jamais.", en: "My great-grandfather fought in the war, but he never talked about it.", wrong: ["Mon train part dans cinq minutes.", "Je préfère les vacances à la montagne."] },
          { who: "Thomas", fr: "C'est souvent le cas. Beaucoup d'anciens soldats ne voulaient pas parler de ces souvenirs qui leur faisaient trop mal.", en: "That's often the case. Many veterans didn't want to talk about memories that hurt them too much." },
          { who: "you", fr: "Je comprends. C'est un lieu qui fait réfléchir.", en: "I understand. It's a place that makes you think.", wrong: ["Super, on va se baigner ?", "Non, je préfère la montagne."] },
          { who: "Thomas", fr: "Tout à fait. Demain, je vous emmènerai au Mémorial de Caen, un musée dont tout le monde dit beaucoup de bien.", en: "Absolutely. Tomorrow I'll take you to the Caen Memorial, a museum everyone speaks very highly of." },
          { who: "you", fr: "Avec plaisir. Et le Mont-Saint-Michel, c'est loin d'ici ?", en: "With pleasure. And is Mont-Saint-Michel far from here?", wrong: ["Avec plaisir. Et le Mont-Saint-Michel, c'est une boisson ?", "Non merci, je déteste l'histoire."] },
          { who: "Thomas", fr: "Environ deux heures de route. C'est l'endroit où je vais quand j'ai besoin de calme.", en: "About two hours by road. It's the place where I go when I need some peace." },
          { who: "you", fr: "Je comprends pourquoi. C'est un voyage dont je me souviendrai toute ma vie.", en: "I understand why. It's a trip I'll remember all my life.", wrong: ["Je déteste voyager en voiture.", "Je ne me souviens pas de mon nom."] }
        ],
        questions: [
          { q: "Quels soldats ont débarqué sur cette plage ?", qEn: "Which soldiers landed on this beach?", options: ["Des soldats britanniques", "Des soldats américains", "Des soldats canadiens"], a: 1 },
          { q: "Combien de soldats reposent dans le cimetière américain ?", qEn: "How many soldiers rest in the American cemetery?", options: ["Plus de neuf mille", "Environ cent", "Mille"], a: 0 },
          { q: "Que propose Thomas pour demain ?", qEn: "What does Thomas suggest for tomorrow?", options: ["Une visite du Mont-Saint-Michel", "Une baignade", "Une visite du Mémorial de Caen"], a: 2 },
          { q: "Quand Thomas va-t-il au Mont-Saint-Michel ?", qEn: "When does Thomas go to Mont-Saint-Michel?", options: ["Le lundi matin", "Quand il a besoin de calme", "Tous les dimanches"], a: 1 }
        ]
      },
      reading: {
        title: "La merveille de l'Occident",
        text: "Hier, j'ai enfin visité le Mont-Saint-Michel, un lieu dont je rêvais depuis l'enfance. On l'aperçoit de très loin : c'est une petite île rocheuse qui semble flotter au milieu de la baie. Selon la légende, l'archange saint Michel est apparu en 708 à Aubert, l'évêque d'Avranches, et lui a demandé de construire une église sur le rocher. Plus tard, des moines bénédictins s'y sont installés et ils ont bâti l'abbaye que l'on admire aujourd'hui. Pendant des siècles, des milliers de pèlerins ont traversé la baie à pied pour venir prier. C'était un voyage dangereux, car les marées sont très rapides et les sables mouvants ont fait de nombreuses victimes. Le Mont a aussi été une forteresse que les Anglais n'ont jamais réussi à prendre pendant la guerre de Cent Ans. Après la Révolution, l'abbaye est devenue une prison, ce qui est difficile à imaginer ! Aujourd'hui, plus de deux millions de touristes viennent chaque année. J'ai monté la Grande Rue, où se trouvent les boutiques de souvenirs, puis j'ai visité le cloître, l'endroit qui m'a le plus plu : un jardin calme suspendu entre le ciel et la mer. Le soir, quand la foule est partie, le Mont a retrouvé un silence magique.",
        en: "Yesterday I finally visited Mont-Saint-Michel, a place I had dreamt of since childhood. You can see it from very far away: it's a small rocky island that seems to float in the middle of the bay. According to legend, the archangel Saint Michael appeared in 708 to Aubert, the bishop of Avranches, and asked him to build a church on the rock. Later, Benedictine monks settled there and built the abbey that we admire today. For centuries, thousands of pilgrims crossed the bay on foot to come and pray. It was a dangerous journey, because the tides are very fast and the quicksand claimed many victims. The Mount was also a fortress that the English never managed to capture during the Hundred Years' War. After the Revolution the abbey became a prison, which is hard to imagine! Today, more than two million tourists come every year. I walked up the Grande Rue, where the souvenir shops are, then I visited the cloister, the place I liked the most: a calm garden suspended between the sky and the sea. In the evening, when the crowds had gone, the Mount found a magical silence again.",
        glossary: {
          "dont je rêvais": "that I dreamt of (rêver de)",
          "on l'aperçoit": "you can see it; you catch sight of it",
          "rocheuse": "rocky",
          "semble flotter": "seems to float",
          "l'archange": "the archangel",
          "l'évêque": "the bishop",
          "bénédictins": "Benedictine",
          "s'y sont installés": "settled there",
          "ont bâti": "built (bâtir)",
          "prier": "to pray",
          "les sables mouvants": "quicksand",
          "une forteresse": "a fortress",
          "n'ont jamais réussi à": "never managed to",
          "la guerre de cent ans": "the Hundred Years' War",
          "le cloître": "the cloister",
          "m'a le plus plu": "I liked the most (plaire à)",
          "suspendu": "suspended; hanging",
          "la foule": "the crowd",
          "a retrouvé": "found again; regained"
        },
        questions: [
          { q: "Selon la légende, qui est apparu à l'évêque Aubert ?", qEn: "According to the legend, who appeared to Bishop Aubert?", options: ["Un pèlerin", "L'archange saint Michel", "Un roi anglais"], a: 1 },
          { q: "Pourquoi la traversée de la baie était-elle dangereuse ?", qEn: "Why was crossing the bay dangerous?", options: ["À cause des marées et des sables mouvants", "À cause des loups", "À cause des soldats"], a: 0 },
          { q: "Qu'est devenue l'abbaye après la Révolution ?", qEn: "What did the abbey become after the Revolution?", options: ["Un hôtel", "Un musée", "Une prison"], a: 2 },
          { q: "Quel endroit a été le préféré pendant la visite ?", qEn: "Which place was the favourite during the visit?", options: ["Les boutiques de souvenirs", "La plage", "Le cloître"], a: 2 }
        ]
      },
      postcard: {
        title: "Le Mont-Saint-Michel",
        fact: "Mont-Saint-Michel stands in a bay with some of the strongest tides in Europe. In 2014 the old causeway was replaced by a light footbridge, so that the sea can once again flow around the Mount and stop the bay from silting up. Only around thirty people live on the island all year round.",
        factFr: "Depuis 2014, une passerelle permet à la mer d'entourer de nouveau le Mont."
      }
    },
    {
      id: "b1u6",
      title: "Strasbourg, capitale européenne",
      titleEn: "Strasbourg, European capital",
      topic: "Europe, news & the media",
      place: "Strasbourg, Alsace",
      icon: "📰",
      scene: "You cross France to Strasbourg, in Alsace, where half-timbered houses lean over the canals and Germany is just across the Rhine. Nadia Haddad, a journalist for a regional newspaper, has offered to show you around. First, though, she's taking you along to a press conference at the European Parliament.",
      goals: ["Talk about the news and the media", "Report what other people said", "Understand and use the passive voice"],
      vocab: [
        { fr: "l'actualité", en: "the news; current affairs", g: "f", ex: "Je suis l'actualité tous les matins.", exEn: "I follow the news every morning." },
        { fr: "la presse", en: "the press", g: "f", ex: "La presse régionale est très lue en Alsace.", exEn: "The regional press is widely read in Alsace." },
        { fr: "les médias", en: "the media", g: "m", ex: "Les médias parlent beaucoup de cette élection.", exEn: "The media are talking a lot about this election." },
        { fr: "l'article", en: "article", g: "m", ex: "Nadia écrit un article sur le Parlement.", exEn: "Nadia is writing an article about the Parliament." },
        { fr: "la une", en: "the front page", g: "f", ex: "Cette histoire fait la une de tous les journaux.", exEn: "This story is on the front page of every newspaper." },
        { fr: "publier", en: "to publish", ex: "Le journal publiera l'enquête dimanche.", exEn: "The paper will publish the investigation on Sunday." },
        { fr: "l'enquête", en: "investigation; survey", g: "f", ex: "Elle mène une enquête sur la pollution du Rhin.", exEn: "She's carrying out an investigation into pollution in the Rhine." },
        { fr: "la source", en: "source", g: "f", ex: "Un bon journaliste vérifie toujours ses sources.", exEn: "A good journalist always checks their sources." },
        { fr: "l'infox", en: "fake news", g: "f", ex: "Il faut apprendre à reconnaître une infox.", exEn: "You have to learn to recognise fake news." },
        { fr: "le lecteur", en: "reader (f: la lectrice)", g: "m", ex: "Les lecteurs ont envoyé beaucoup de messages.", exEn: "Readers sent lots of messages." },
        { fr: "annoncer", en: "to announce", ex: "Le gouvernement a annoncé une nouvelle loi.", exEn: "The government announced a new law." },
        { fr: "affirmer", en: "to claim; to state", ex: "Le ministre affirme qu'il n'était pas au courant.", exEn: "The minister claims he didn't know about it." },
        { fr: "déclarer", en: "to declare; to state", ex: "La présidente a déclaré la séance ouverte.", exEn: "The president declared the session open." },
        { fr: "l'élection", en: "election", g: "f", ex: "Les élections européennes ont lieu tous les cinq ans.", exEn: "European elections take place every five years." },
        { fr: "voter", en: "to vote", ex: "En France, on peut voter à dix-huit ans.", exEn: "In France you can vote at eighteen." },
        { fr: "la loi", en: "law", g: "f", ex: "Cette loi protège les consommateurs.", exEn: "This law protects consumers." },
        { fr: "le député", en: "MP; member of parliament (f: la députée)", g: "m", ex: "Les députés européens se réunissent à Strasbourg.", exEn: "MEPs meet in Strasbourg." },
        { fr: "le citoyen", en: "citizen (f: la citoyenne)", g: "m", ex: "Chaque citoyen peut écrire au Parlement.", exEn: "Every citizen can write to the Parliament." },
        { fr: "la frontière", en: "border", g: "f", ex: "L'Allemagne est juste de l'autre côté de la frontière.", exEn: "Germany is just on the other side of the border." }
      ],
      phrases: [
        { fr: "D'après ce journal, …", en: "According to this newspaper, …" },
        { fr: "Il paraît que…", en: "Apparently…; It seems that…" },
        { fr: "Tu as vu les infos ?", en: "Have you seen the news?" },
        { fr: "C'est une info à vérifier.", en: "That's something that needs checking." },
        { fr: "Elle m'a dit que…", en: "She told me that…" },
        { fr: "Il m'a demandé si…", en: "He asked me if…" },
        { fr: "Selon une source officielle, …", en: "According to an official source, …" },
        { fr: "Je ne suis pas au courant.", en: "I haven't heard about it." }
      ],
      grammar: [
        {
          title: "Le discours indirect",
          titleEn: "Reported speech",
          explain: "To report what someone said, use <b>dire que</b>, <b>expliquer que</b>, <b>annoncer que</b>… For questions, use <b>demander si</b> (yes/no questions) or the question word (<i>demander où, quand, pourquoi</i>). When the reporting verb is in the past, the tenses shift back: present → <b>imparfait</b>, passé composé → <b>plus-que-parfait</b>, futur → <b>conditionnel</b>. Pronouns change too: <i>« Je suis fatiguée. » → Elle a dit qu'<b>elle</b> était fatiguée.</i>",
          table: [["« Je travaille. »", "Il a dit qu'il travaillait."], ["« J'ai fini. »", "Il a dit qu'il avait fini."], ["« Je viendrai. »", "Il a dit qu'il viendrait."], ["« Tu viens ? »", "Il m'a demandé si je venais."]],
          examples: [
            { fr: "Nadia m'a dit qu'elle travaillait pour un journal régional.", en: "Nadia told me she worked for a regional newspaper." },
            { fr: "Le député a annoncé qu'il voterait contre la loi.", en: "The MP announced that he would vote against the law." },
            { fr: "Elle m'a demandé si j'avais déjà visité le Parlement.", en: "She asked me if I had already visited the Parliament." }
          ],
          drills: [
            { q: "« Je suis journaliste. » → Nadia a dit qu'elle ___ journaliste.", a: "était", options: ["était", "est", "sera"], en: "Nadia said she was a journalist." },
            { q: "« J'ai fini mon article. » → Elle a dit qu'elle ___ fini son article.", a: "avait", options: ["avait", "a", "aura"], en: "She said she had finished her article." },
            { q: "« Le journal publiera l'enquête. » → Il a annoncé que le journal ___ l'enquête.", a: "publierait", options: ["publierait", "publiera", "publiait"], en: "He announced that the paper would publish the investigation." },
            { q: "« Tu viens à la conférence ? » → Nadia m'a demandé ___ je venais à la conférence.", a: "si", options: ["si", "que", "qu'est-ce que"], en: "Nadia asked me if I was coming to the conference." },
            { q: "« Où est le Parlement ? » → Le touriste a demandé ___ était le Parlement.", a: "où", options: ["où", "si", "que"], en: "The tourist asked where the Parliament was." },
            { q: "« Nous voterons contre la loi. » → Les députés ont déclaré qu'ils ___ contre la loi.", a: "voteraient", options: ["voteraient", "voterons", "votaient"], en: "The MPs declared that they would vote against the law." },
            { q: "« J'ai peur des infox. » → Ma grand-mère m'a dit qu'elle ___ peur des infox.", a: "avait", options: ["avait", "a eu", "aura"], en: "My grandmother told me she was afraid of fake news." },
            { q: "« Pourquoi est-ce que tu es en retard ? » → Il m'a demandé pourquoi j'___ en retard.", a: "étais", options: ["étais", "suis", "serais"], en: "He asked me why I was late." },
            { q: "« Je t'appellerai demain. » → Nadia m'a promis qu'elle m'___ le lendemain.", a: "appellerait", options: ["appellerait", "appellera", "appelait"], en: "Nadia promised me she would call me the next day." }
          ]
        },
        {
          title: "La voix passive",
          titleEn: "The passive voice",
          explain: "In the <b>passive voice</b>, the subject <i>undergoes</i> the action: <i>L'article <b>est écrit</b> par Nadia</i> (The article is written by Nadia). Form it with <b>être</b> in the tense you need + the <b>past participle</b>, which agrees with the subject: <i>La loi <b>a été votée</b>. Les résultats <b>seront publiés</b> demain.</i> The person doing the action is introduced by <b>par</b>. In everyday French, <i>on</i> is often used instead: <i>On a voté la loi.</i>",
          examples: [
            { fr: "Le Parlement européen est élu par les citoyens.", en: "The European Parliament is elected by the citizens." },
            { fr: "Cette enquête a été publiée hier.", en: "This investigation was published yesterday." },
            { fr: "Les résultats seront annoncés ce soir.", en: "The results will be announced this evening." }
          ],
          drills: [
            { q: "La loi a été ___ par les députés.", a: "votée", options: ["votée", "voté", "votés"], en: "The law was passed by the MPs." },
            { q: "Les articles ___ écrits par des journalistes expérimentés.", a: "sont", options: ["sont", "ont", "est"], en: "The articles are written by experienced journalists." },
            { q: "Cette photo a été ___ par Nadia.", a: "prise", options: ["prise", "pris", "prendre"], en: "This photo was taken by Nadia." },
            { q: "Les résultats de l'élection ___ annoncés demain soir.", a: "seront", options: ["seront", "auront", "sera"], en: "The election results will be announced tomorrow evening." },
            { q: "Le journal est lu ___ des milliers de personnes.", a: "par", options: ["par", "de", "pour"], en: "The newspaper is read by thousands of people." },
            { q: "La cathédrale de Strasbourg a été ___ au Moyen Âge.", a: "construite", options: ["construite", "construit", "construites"], en: "Strasbourg Cathedral was built in the Middle Ages." },
            { q: "Les députés européens ___ élus tous les cinq ans.", a: "sont", options: ["sont", "ont", "seraient"], en: "MEPs are elected every five years." },
            { q: "L'infox a été ___ sur les réseaux sociaux.", a: "partagée", options: ["partagée", "partagé", "partager"], en: "The fake news was shared on social media." },
            { q: "Hier, la conférence de presse ___ annulée.", a: "a été", options: ["a été", "est été", "a eu"], en: "Yesterday the press conference was cancelled." }
          ]
        }
      ],
      dialogue: {
        title: "Devant le Parlement",
        setting: "Nadia meets you outside the European Parliament after a press conference, her notebook full.",
        lines: [
          { who: "Nadia", fr: "Ah, {name}, te voilà ! Désolée, la conférence de presse a été retardée d'une heure.", en: "Ah, {name}, there you are! Sorry, the press conference was delayed by an hour." },
          { who: "you", fr: "Pas de problème ! Alors, qu'est-ce qu'ils ont dit ?", en: "No problem! So, what did they say?", wrong: ["Merci, je prendrai un thé.", "Non, je n'ai pas de frère."] },
          { who: "Nadia", fr: "La députée a annoncé qu'une nouvelle loi sur l'infox serait votée en mars.", en: "The MP announced that a new law on fake news would be voted on in March." },
          { who: "you", fr: "Ah bon ? Et elle a expliqué ce que la loi changerait ?", en: "Really? And did she explain what the law would change?", wrong: ["Ah bon ? Tu as faim ?", "Et elle a acheté une voiture ?"] },
          { who: "Nadia", fr: "Oui. Elle a dit que les grandes plateformes devraient supprimer les fausses informations plus vite.", en: "Yes. She said that the big platforms would have to remove false information more quickly." },
          { who: "you", fr: "C'est une bonne idée, mais qui décidera ce qui est vrai ou faux ?", en: "It's a good idea, but who will decide what's true and what's false?", wrong: ["C'est une bonne idée, mais où est la gare ?", "Je ne sais pas, je n'aime pas les crêpes."] },
          { who: "Nadia", fr: "C'est exactement la question que j'ai posée ! Elle m'a répondu que des experts indépendants seraient chargés de vérifier.", en: "That's exactly the question I asked! She replied that independent experts would be put in charge of checking." },
          { who: "you", fr: "Et tu vas écrire un article là-dessus ?", en: "And are you going to write an article about it?", wrong: ["Et tu vas faire du ski demain ?", "Et ta sœur, elle a quel âge ?"] },
          { who: "Nadia", fr: "Oui, il sera publié demain matin. Mon rédacteur en chef m'a dit qu'il voulait le texte avant dix-huit heures !", en: "Yes, it'll be published tomorrow morning. My editor told me he wanted the text before 6 p.m.!" },
          { who: "you", fr: "Alors je ne te dérange pas plus longtemps. On se voit ce soir ?", en: "Then I won't keep you any longer. Shall we meet up this evening?", wrong: ["Alors on va nager ?", "Super, j'adore le football !"] },
          { who: "Nadia", fr: "Oui ! Je t'emmènerai dans une winstub, un petit restaurant alsacien. Tu goûteras la choucroute !", en: "Yes! I'll take you to a winstub, a little Alsatian restaurant. You'll taste the sauerkraut!" },
          { who: "you", fr: "Génial ! On m'a dit que c'était délicieux.", en: "Great! I've been told it's delicious.", wrong: ["Génial ! On m'a dit que c'était horrible.", "Non merci, je n'ai jamais faim le soir."] }
        ],
        questions: [
          { q: "Pourquoi Nadia s'excuse-t-elle ?", qEn: "Why does Nadia apologise?", options: ["Elle a perdu son carnet", "La conférence a été retardée", "Elle a oublié le rendez-vous"], a: 1 },
          { q: "Quand la nouvelle loi serait-elle votée ?", qEn: "When would the new law be voted on?", options: ["En mars", "En mai", "Demain"], a: 0 },
          { q: "Qui serait chargé de vérifier les informations ?", qEn: "Who would be in charge of checking information?", options: ["Les journalistes", "Les députés", "Des experts indépendants"], a: 2 },
          { q: "Quand l'article de Nadia sera-t-il publié ?", qEn: "When will Nadia's article be published?", options: ["Ce soir", "Demain matin", "La semaine prochaine"], a: 1 }
        ]
      },
      reading: {
        title: "Les jeunes Européens et l'information",
        text: "Comment les jeunes s'informent-ils aujourd'hui ? Une enquête a été réalisée cet automne auprès de deux mille étudiants de Strasbourg, de Kehl et de Bâle. Les résultats ont été présentés hier au Parlement européen. Premier constat : la presse papier est presque abandonnée. Seulement un étudiant sur dix a déclaré qu'il lisait un journal chaque semaine. La plupart ont expliqué qu'ils suivaient l'actualité sur leur téléphone, grâce aux réseaux sociaux et aux vidéos courtes. Deuxième constat, plus inquiétant : beaucoup de jeunes ont avoué qu'ils avaient déjà partagé une infox sans le savoir. « J'ai cru qu'une vidéo était vraie, mais elle avait été créée par une intelligence artificielle », raconte Léo, vingt ans. Pourtant, les jeunes ne sont pas naïfs. Huit sur dix ont affirmé qu'ils voulaient apprendre à vérifier leurs sources. Lors de la conférence de presse, une députée a annoncé que des ateliers d'éducation aux médias seraient organisés dans les universités de la région dès l'année prochaine. « Les citoyens doivent être capables de distinguer une information fiable d'une rumeur », a-t-elle déclaré. Les étudiants que nous avons rencontrés ont bien accueilli cette idée. Comme l'a résumé Inès, une étudiante en droit : « On ne demande pas moins d'informations, on demande de meilleures informations. »",
        en: "How do young people get their news today? A survey was carried out this autumn among two thousand students from Strasbourg, Kehl and Basel. The results were presented yesterday at the European Parliament. First finding: the print press has almost been abandoned. Only one student in ten said they read a newspaper every week. Most explained that they followed the news on their phones, through social media and short videos. Second finding, more worrying: many young people admitted that they had already shared fake news without knowing it. 'I thought a video was real, but it had been created by artificial intelligence,' says Léo, twenty. Yet young people are not naive. Eight out of ten stated that they wanted to learn how to check their sources. At the press conference, an MP announced that media literacy workshops would be organised in the region's universities from next year. 'Citizens must be able to tell reliable information from a rumour,' she declared. The students we met welcomed the idea. As Inès, a law student, summed it up: 'We're not asking for less information, we're asking for better information.'",
        glossary: {
          "s'informent": "get their news; keep informed",
          "a été réalisée": "was carried out",
          "auprès de": "among; with",
          "premier constat": "first finding",
          "la presse papier": "the print press",
          "un étudiant sur dix": "one student in ten",
          "la plupart": "most (of them)",
          "réseaux sociaux": "social media",
          "inquiétant": "worrying",
          "ont avoué": "admitted (avouer)",
          "sans le savoir": "without knowing it",
          "j'ai cru": "I thought; I believed (croire)",
          "pourtant": "yet; however",
          "lors de": "during; at",
          "ateliers": "workshops",
          "dès l'année prochaine": "from next year",
          "fiable": "reliable",
          "une rumeur": "a rumour",
          "ont bien accueilli": "welcomed",
          "a résumé": "summed up"
        },
        questions: [
          { q: "Combien d'étudiants ont participé à l'enquête ?", qEn: "How many students took part in the survey?", options: ["Deux cents", "Deux mille", "Vingt mille"], a: 1 },
          { q: "Comment la plupart des étudiants suivent-ils l'actualité ?", qEn: "How do most students follow the news?", options: ["Sur leur téléphone", "Dans la presse papier", "À la radio"], a: 0 },
          { q: "Qu'est-ce que la députée a annoncé ?", qEn: "What did the MP announce?", options: ["Une nouvelle université", "La fin des réseaux sociaux", "Des ateliers d'éducation aux médias"], a: 2 },
          { q: "Que veulent huit étudiants sur dix ?", qEn: "What do eight students out of ten want?", options: ["Lire plus de journaux", "Apprendre à vérifier leurs sources", "Travailler au Parlement"], a: 1 }
        ]
      },
      postcard: {
        title: "Strasbourg",
        fact: "Strasbourg is the official seat of the European Parliament, which meets there for twelve plenary sessions a year. The city's Christmas market, the Christkindelsmärik, dates back to 1570 and is one of the oldest in Europe.",
        factFr: "Le Parlement européen se réunit à Strasbourg douze fois par an."
      }
    },
    {
      id: "b1u7",
      title: "Retrouvailles à Lille",
      titleEn: "Reunion in Lille",
      topic: "Feelings, relationships & friendship",
      place: "Lille, Grand-Place",
      icon: "🤝",
      scene: "Your last stop before Paris is Lille, in the far north, where Hugo is finally doing his internship. He's thrilled to show you around, but over a plate of waffles on the Grand-Place he seems unusually quiet. At last he tells you what's on his mind.",
      goals: ["Express feelings and emotions", "React to news with the subjunctive (je suis content que…)", "Use two object pronouns together (je le lui donne)"],
      vocab: [
        { fr: "l'amitié", en: "friendship", g: "f", ex: "Notre amitié dure depuis l'école primaire.", exEn: "Our friendship goes back to primary school." },
        { fr: "le sentiment", en: "feeling", g: "m", ex: "Il a du mal à exprimer ses sentiments.", exEn: "He finds it hard to express his feelings." },
        { fr: "la dispute", en: "argument; quarrel", g: "f", ex: "C'était juste une petite dispute.", exEn: "It was just a little argument." },
        { fr: "se disputer", en: "to argue; to quarrel", ex: "Hugo et Théo se sont disputés samedi.", exEn: "Hugo and Théo argued on Saturday." },
        { fr: "se réconcilier", en: "to make up; to be reconciled", ex: "Ils se sont réconciliés au bout d'une semaine.", exEn: "They made up after a week." },
        { fr: "pardonner", en: "to forgive", ex: "Tu crois qu'il va me pardonner ?", exEn: "Do you think he'll forgive me?" },
        { fr: "s'excuser", en: "to apologise", ex: "Il faut que tu t'excuses.", exEn: "You need to apologise." },
        { fr: "le malentendu", en: "misunderstanding", g: "m", ex: "Ce n'était qu'un malentendu.", exEn: "It was only a misunderstanding." },
        { fr: "la confiance", en: "trust; confidence", g: "f", ex: "Sans confiance, il n'y a pas d'amitié.", exEn: "Without trust there's no friendship." },
        { fr: "la colère", en: "anger", g: "f", ex: "Il était rouge de colère.", exEn: "He was red with anger." },
        { fr: "la honte", en: "shame", g: "f", ex: "J'ai honte de mon comportement.", exEn: "I'm ashamed of my behaviour." },
        { fr: "jaloux", en: "jealous (f: jalouse)", ex: "Il est un peu jaloux de son frère.", exEn: "He's a bit jealous of his brother." },
        { fr: "fier", en: "proud (f: fière)", ex: "Camille est très fière de son frère.", exEn: "Camille is very proud of her brother." },
        { fr: "déçu", en: "disappointed (f: déçue)", ex: "Théo était déçu et triste.", exEn: "Théo was disappointed and sad." },
        { fr: "vexé", en: "offended; hurt (f: vexée)", ex: "Ne sois pas vexé, c'était une blague !", exEn: "Don't be offended, it was a joke!" },
        { fr: "manquer", en: "to miss (someone); to be lacking", ex: "Paris me manque beaucoup.", exEn: "I miss Paris a lot." },
        { fr: "soutenir", en: "to support", ex: "Les vrais amis se soutiennent toujours.", exEn: "True friends always support each other." },
        { fr: "sincère", en: "sincere", ex: "Ses excuses étaient sincères.", exEn: "His apology was sincere." },
        { fr: "la rupture", en: "break-up", g: "f", ex: "Après sa rupture, elle est partie vivre à Lille.", exEn: "After her break-up, she went to live in Lille." }
      ],
      phrases: [
        { fr: "Ça me fait plaisir que tu sois là.", en: "I'm so pleased you're here." },
        { fr: "Qu'est-ce qui ne va pas ?", en: "What's wrong?" },
        { fr: "C'est dommage que…", en: "It's a shame that…" },
        { fr: "Tu me manques.", en: "I miss you." },
        { fr: "Ne t'inquiète pas, ça va s'arranger.", en: "Don't worry, it'll sort itself out." },
        { fr: "Je te comprends.", en: "I understand how you feel." },
        { fr: "Mets-toi à sa place.", en: "Put yourself in his / her shoes." },
        { fr: "Je compte sur toi.", en: "I'm counting on you." }
      ],
      grammar: [
        {
          title: "Le subjonctif après les émotions",
          titleEn: "The subjunctive after feelings",
          explain: "After verbs and expressions of <b>emotion</b>, use <b>que + subjonctif</b> when the two parts have different subjects: <i>Je suis content que tu <b>sois</b> là.</i> Common triggers: <i>être content / heureux / triste / désolé que</i>, <i>avoir peur que</i>, <i>c'est dommage que</i>, <i>regretter que</i>, <i>ça m'étonne que</i>. If the subject is the same, use <b>de + infinitive</b> instead: <i>Je suis content <b>d'être</b> là.</i>",
          examples: [
            { fr: "Hugo est content que tu viennes à Lille.", en: "Hugo is happy that you're coming to Lille." },
            { fr: "C'est dommage que Théo ne veuille plus lui parler.", en: "It's a shame Théo doesn't want to talk to him any more." },
            { fr: "J'ai peur qu'il soit encore fâché.", en: "I'm afraid he's still angry." }
          ],
          drills: [
            { q: "Je suis heureux que tu ___ à Lille !", a: "sois", options: ["sois", "es", "seras"], en: "I'm happy that you're in Lille!" },
            { q: "C'est dommage que Théo ne ___ pas venir ce soir.", a: "puisse", options: ["puisse", "peut", "pourra"], en: "It's a shame Théo can't come tonight." },
            { q: "Hugo a peur que son ami ne lui ___ jamais.", a: "pardonne", options: ["pardonne", "pardonnera", "pardonnait"], en: "Hugo is afraid his friend will never forgive him." },
            { q: "Je suis désolé que vous ___ des problèmes.", a: "ayez", options: ["ayez", "avez", "aviez"], en: "I'm sorry that you're having problems." },
            { q: "Camille est triste que tu ___ bientôt.", a: "partes", options: ["partes", "pars", "partiras"], en: "Camille is sad that you're leaving soon." },
            { q: "Ça m'étonne qu'il ne ___ pas la vérité.", a: "dise", options: ["dise", "dit", "dira"], en: "I'm surprised he isn't telling the truth." },
            { q: "Je suis content ___ te revoir !", a: "de", options: ["de", "que", "que je"], en: "I'm happy to see you again!" },
            { q: "Nous regrettons que vous ne ___ pas rester plus longtemps.", a: "puissiez", options: ["puissiez", "pouvez", "pourriez"], en: "We're sorry you can't stay longer." },
            { q: "Ma mère est ravie que nous ___ ensemble pour Noël.", a: "soyons", options: ["soyons", "sommes", "serons"], en: "My mother is delighted that we'll be together for Christmas." },
            { q: "Hugo est fier que sa sœur ___ un si beau métier.", a: "fasse", options: ["fasse", "fait", "faisait"], en: "Hugo is proud that his sister does such a great job." }
          ]
        },
        {
          title: "Les doubles pronoms",
          titleEn: "Double object pronouns",
          explain: "When a verb has two object pronouns, they go <b>before the verb</b> in a fixed order: <b>me / te / se / nous / vous</b> → <b>le / la / les</b> → <b>lui / leur</b> → <b>y</b> → <b>en</b>. <i>Je donne le cadeau à Camille → Je <b>le lui</b> donne.</i> <i>Tu me prêtes ton livre ? → Tu <b>me le</b> prêtes ?</i> In the passé composé they go before the auxiliary, and the participle agrees with <i>la / les</i>: <i>Je <b>la lui</b> ai donnée.</i> In a positive command they follow the verb: <i>Donne-<b>le-moi</b> !</i>",
          table: [["me / te / nous / vous + le / la / les", "Il me le dit.", "He tells me (it)."], ["le / la / les + lui / leur", "Je la lui donne.", "I give it to him / her."], ["lui / leur + en", "Je lui en parle.", "I talk to him / her about it."]],
          examples: [
            { fr: "Le cadeau ? Je le lui donnerai samedi.", en: "The present? I'll give it to him on Saturday." },
            { fr: "Tu me prêtes ton écharpe ? — Oui, je te la prête.", en: "Will you lend me your scarf? — Yes, I'll lend it to you." },
            { fr: "Ces photos, je les leur ai déjà envoyées.", en: "Those photos, I've already sent them to them." }
          ],
          drills: [
            { q: "Je donne le livre à Théo. → Je ___ donne.", a: "le lui", options: ["le lui", "lui le", "la lui"], en: "I give it to him." },
            { q: "Tu me prêtes ta voiture ? → Oui, je ___ prête.", a: "te la", options: ["te la", "la te", "te le"], en: "Yes, I'll lend it to you." },
            { q: "Hugo envoie les photos à ses parents. → Il ___ envoie.", a: "les leur", options: ["les leur", "leur les", "les lui"], en: "He sends them to them." },
            { q: "Elle nous raconte l'histoire. → Elle ___ raconte.", a: "nous la", options: ["nous la", "la nous", "nous le"], en: "She tells it to us." },
            { q: "J'ai offert la montre à Camille. → Je ___ ai offerte.", a: "la lui", options: ["la lui", "lui la", "le lui"], en: "I gave it to her." },
            { q: "Il parle de ses problèmes à Camille ? → Oui, il ___ parle.", a: "lui en", options: ["lui en", "en lui", "la lui"], en: "Yes, he talks to her about them." },
            { q: "Donne-moi le cadeau ! → Donne-___ !", a: "le-moi", options: ["le-moi", "moi-le", "me-le"], en: "Give it to me!" },
            { q: "Vous nous montrez vos photos ? → Oui, nous ___ montrons.", a: "vous les", options: ["vous les", "les vous", "vous leur"], en: "Yes, we'll show them to you." },
            { q: "Tu as dit la vérité à Théo ? → Non, je ne ___ ai pas dite.", a: "la lui", options: ["la lui", "lui la", "le lui"], en: "No, I didn't tell it to him." }
          ]
        }
      ],
      dialogue: {
        title: "Une gaufre sur la Grand-Place",
        setting: "Sitting outside a café on Lille's Grand-Place, Hugo stirs his coffee and looks unusually serious.",
        lines: [
          { who: "Hugo", fr: "Je suis vraiment content que tu sois là !", en: "I'm really happy you're here!" },
          { who: "you", fr: "Moi aussi ! Mais tu as l'air triste. Qu'est-ce qui ne va pas ?", en: "Me too! But you look sad. What's wrong?", wrong: ["Moi aussi ! Tu as l'air très content aujourd'hui.", "Non merci, je n'ai pas soif."] },
          { who: "Hugo", fr: "Je me suis disputé avec Théo, mon meilleur ami et colocataire. J'ai oublié son anniversaire, et en plus, j'ai fait une blague stupide.", en: "I had an argument with Théo, my best friend and flatmate. I forgot his birthday, and on top of that I made a stupid joke." },
          { who: "you", fr: "Aïe… Et il est vexé ?", en: "Ouch… And is he upset?", wrong: ["Super ! Il est content ?", "Et ton anniversaire, c'est quand ?"] },
          { who: "Hugo", fr: "Très. Il ne me parle plus depuis trois jours. J'ai peur qu'il ne veuille plus jamais me parler.", en: "Very. He hasn't spoken to me for three days. I'm afraid he'll never want to talk to me again." },
          { who: "you", fr: "Il faut que tu t'excuses. Mets-toi à sa place !", en: "You need to apologise. Put yourself in his shoes!", wrong: ["Il faut que tu te disputes encore avec lui.", "Bonne idée, allons au cinéma !"] },
          { who: "Hugo", fr: "Tu as raison. J'ai même acheté un cadeau pour lui : un maillot du LOSC, son équipe préférée.", en: "You're right. I've even bought him a present: a LOSC shirt, his favourite team." },
          { who: "you", fr: "C'est parfait ! Quand est-ce que tu vas le lui donner ?", en: "That's perfect! When are you going to give it to him?", wrong: ["Quand est-ce que tu vas lui le donner ?", "C'est dommage, je déteste le football."] },
          { who: "Hugo", fr: "Je le lui apporterai ce soir, après son match. J'espère qu'il me pardonnera.", en: "I'll take it to him tonight, after his match. I hope he'll forgive me." },
          { who: "you", fr: "Mais oui ! Une vraie amitié ne s'arrête pas pour une dispute.", en: "Of course he will! A true friendship doesn't end over one argument.", wrong: ["Mais non ! Il ne te pardonnera jamais.", "Oui, j'ai vu ce film hier."] },
          { who: "Hugo", fr: "Merci, tu me remontes le moral. Au fait, Camille m'a demandé de te dire quelque chose…", en: "Thanks, you're cheering me up. By the way, Camille asked me to tell you something…" },
          { who: "you", fr: "Ah oui ? Dis-le-moi vite !", en: "Oh really? Tell me, quick!", wrong: ["Dis-moi-le vite !", "Non, je ne veux pas le savoir, au revoir."] },
          { who: "Hugo", fr: "Elle est super contente que tu rentres samedi. Et elle te prépare une surprise… mais chut, je n'ai rien dit !", en: "She's really happy you're coming back on Saturday. And she's preparing a surprise for you… but shh, I didn't say anything!" },
          { who: "you", fr: "Promis, je ne dirai rien !", en: "I promise, I won't say a thing!", wrong: ["Promis, je le lui dirai ce soir !", "C'est dommage que tu sois là."] }
        ],
        questions: [
          { q: "Pourquoi Théo est-il vexé ?", qEn: "Why is Théo upset?", options: ["Hugo a oublié son anniversaire et a fait une blague stupide", "Hugo a cassé son téléphone", "Hugo est parti sans lui"], a: 0 },
          { q: "Quel cadeau Hugo a-t-il acheté ?", qEn: "What present did Hugo buy?", options: ["Un livre", "Un maillot de foot", "Une montre"], a: 1 },
          { q: "Quand Hugo donnera-t-il le cadeau à Théo ?", qEn: "When will Hugo give the present to Théo?", options: ["Demain matin", "Samedi", "Ce soir, après son match"], a: 2 },
          { q: "Que prépare Camille ?", qEn: "What is Camille preparing?", options: ["Une surprise", "Un voyage à Lille", "Un examen"], a: 0 }
        ]
      },
      reading: {
        title: "Journal de Lille",
        text: "Lille, dimanche soir. Quelle journée ! Ce matin, Hugo m'a fait visiter le Vieux-Lille, avec ses façades flamandes en brique rouge et ses petites boutiques. Les Lillois sont aussi chaleureux qu'on le dit : un vieux monsieur nous a même offert un café parce que nous avions l'air perdus. À midi, nous avons mangé un welsh, une spécialité du Nord à base de pain, de jambon et de cheddar fondu dans de la bière. C'était délicieux, mais très lourd ! L'après-midi, Hugo était nerveux. Il avait rendez-vous avec Théo, son meilleur ami, pour lui demander pardon. Il avait le maillot de foot dans son sac et il me demandait toutes les cinq minutes : « Tu crois qu'il va me pardonner ? » Finalement, il est parti seul au stade. Deux heures plus tard, il m'a envoyé une photo : Théo portait le maillot et ils riaient tous les deux ! Ce soir, Hugo m'a tout raconté. Au début, Théo était encore fâché, mais quand Hugo lui a présenté ses excuses, il les a acceptées tout de suite. Ils ont parlé longtemps et ils se sont promis de ne plus se disputer pour des bêtises. Ça me fait vraiment plaisir qu'ils soient de nouveau amis. Samedi, je rentre à Paris. Camille me manque beaucoup, et j'ai hâte de découvrir sa surprise !",
        en: "Lille, Sunday evening. What a day! This morning Hugo showed me around Old Lille, with its Flemish red-brick façades and its little shops. The people of Lille are as warm as they say: an old gentleman even bought us a coffee because we looked lost. At lunchtime we ate a welsh, a speciality of the North made with bread, ham and cheddar melted in beer. It was delicious, but very heavy! In the afternoon Hugo was nervous. He was meeting Théo, his best friend, to ask for his forgiveness. He had the football shirt in his bag and every five minutes he asked me: 'Do you think he's going to forgive me?' In the end he went to the stadium alone. Two hours later he sent me a photo: Théo was wearing the shirt and they were both laughing! This evening Hugo told me everything. At first Théo was still angry, but when Hugo apologised to him, he accepted his apology straight away. They talked for a long time and promised each other never to argue over silly things again. I'm really pleased they're friends again. On Saturday I go back to Paris. I miss Camille a lot, and I can't wait to discover her surprise!",
        glossary: {
          "m'a fait visiter": "showed me around",
          "flamandes": "Flemish",
          "les lillois": "the people of Lille",
          "chaleureux": "warm; friendly",
          "nous avions l'air perdus": "we looked lost",
          "à base de": "made with",
          "fondu": "melted",
          "lourd": "heavy",
          "nerveux": "nervous",
          "demander pardon": "to ask for forgiveness",
          "toutes les cinq minutes": "every five minutes",
          "stade": "stadium",
          "riaient": "were laughing (rire)",
          "fâché": "angry",
          "lui a présenté ses excuses": "apologised to him",
          "il les a acceptées": "he accepted them",
          "se sont promis": "promised each other",
          "des bêtises": "silly things",
          "de nouveau": "again",
          "j'ai hâte de": "I can't wait to"
        },
        questions: [
          { q: "Comment sont les Lillois, selon le texte ?", qEn: "What are the people of Lille like, according to the text?", options: ["Froids", "Chaleureux", "Pressés"], a: 1 },
          { q: "Qu'est-ce qu'un welsh ?", qEn: "What is a welsh?", options: ["Une bière belge", "Un gâteau au chocolat", "Une spécialité du Nord avec du pain, du jambon et du fromage"], a: 2 },
          { q: "Comment Théo a-t-il réagi aux excuses de Hugo ?", qEn: "How did Théo react to Hugo's apology?", options: ["Il les a acceptées tout de suite", "Il est parti", "Il a refusé le maillot"], a: 0 },
          { q: "Quand est le retour à Paris ?", qEn: "When is the return to Paris?", options: ["Dimanche", "Samedi", "Lundi"], a: 1 }
        ]
      },
      postcard: {
        title: "Lille, Grand-Place",
        fact: "Lille was part of Flanders for centuries and only became French in 1668, which is why its old town is full of Flemish-style brick architecture. On the first weekend of September the city hosts the Braderie de Lille, one of the largest flea markets in Europe, where it's a tradition to eat mussels and chips.",
        factFr: "Chaque année, en septembre, Lille organise une immense braderie."
      }
    },
    {
      id: "b1u8",
      title: "Retour à Paris",
      titleEn: "Back to Paris",
      topic: "Looking back & looking ahead",
      place: "Le Marais, Paris",
      icon: "🗼",
      scene: "Six months after you first stepped off the train at the Gare du Nord, you're back in Paris. Camille, Hugo and Madame Morel have gathered in Camille's flat in the Marais for a surprise party in your honour. Everyone wants to hear about your journey, and to know what you'll do next.",
      goals: ["Say how long something has lasted with depuis, il y a and pendant", "Say how and when things happen with the gérondif", "Look back on an experience and share your plans"],
      vocab: [
        { fr: "le retour", en: "return; coming back", g: "m", ex: "Ton retour nous fait très plaisir.", exEn: "We're so pleased you're back." },
        { fr: "les retrouvailles", en: "reunion (with friends or family)", g: "f", ex: "Les retrouvailles avec Camille ont été joyeuses.", exEn: "The reunion with Camille was joyful." },
        { fr: "le bilan", en: "assessment; review", g: "m", ex: "Alors, quel est le bilan de ton voyage ?", exEn: "So, how would you sum up your trip?" },
        { fr: "l'aventure", en: "adventure", g: "f", ex: "Ce voyage a été une belle aventure.", exEn: "This trip was a great adventure." },
        { fr: "la découverte", en: "discovery", g: "f", ex: "Chaque ville a été une découverte.", exEn: "Every city was a discovery." },
        { fr: "la rencontre", en: "encounter; meeting", g: "f", ex: "Chaque rencontre m'a appris quelque chose.", exEn: "Every encounter taught me something." },
        { fr: "le progrès", en: "progress", g: "m", ex: "Tu as fait d'énormes progrès en français !", exEn: "You've made huge progress in French!" },
        { fr: "l'accueil", en: "welcome; hospitality", g: "m", ex: "Merci pour votre accueil chaleureux.", exEn: "Thank you for your warm welcome." },
        { fr: "les adieux", en: "farewells; goodbyes", g: "m", ex: "Je déteste faire mes adieux.", exEn: "I hate saying goodbye." },
        { fr: "la nostalgie", en: "nostalgia", g: "f", ex: "Je pense à Marseille avec nostalgie.", exEn: "I think of Marseille with nostalgia." },
        { fr: "inoubliable", en: "unforgettable", ex: "Ce voyage restera inoubliable.", exEn: "This trip will stay unforgettable." },
        { fr: "émouvant", en: "moving; touching (f: émouvante)", ex: "La fête était très émouvante.", exEn: "The party was very moving." },
        { fr: "reconnaissant", en: "grateful (f: reconnaissante)", ex: "Hugo est reconnaissant envers ses amis.", exEn: "Hugo is grateful to his friends." },
        { fr: "se rendre compte", en: "to realise", ex: "Je me rends compte que le temps passe vite.", exEn: "I realise that time goes by quickly." },
        { fr: "s'habituer à", en: "to get used to", ex: "On s'habitue vite aux croissants !", exEn: "You quickly get used to croissants!" },
        { fr: "grandir", en: "to grow up; to grow", ex: "Hugo a beaucoup grandi cette année.", exEn: "Hugo has grown up a lot this year." },
        { fr: "regretter", en: "to regret; to miss", ex: "Je ne regrette rien !", exEn: "I don't regret anything!" },
        { fr: "promettre", en: "to promise", ex: "Je te promets de revenir l'été prochain.", exEn: "I promise you I'll come back next summer." },
        { fr: "le parcours", en: "journey; route; path", g: "m", ex: "Quel parcours depuis la gare du Nord !", exEn: "What a journey since the Gare du Nord!" }
      ],
      phrases: [
        { fr: "Ça fait du bien de te revoir !", en: "It's so good to see you again!" },
        { fr: "Le temps passe tellement vite !", en: "Time goes by so fast!" },
        { fr: "Ça fait six mois que je voyage.", en: "I've been travelling for six months." },
        { fr: "Je n'oublierai jamais…", en: "I'll never forget…" },
        { fr: "Merci pour tout.", en: "Thank you for everything." },
        { fr: "Je ne regrette rien.", en: "I don't regret anything." },
        { fr: "Tu vas nous manquer.", en: "We're going to miss you." },
        { fr: "On reste en contact !", en: "Let's stay in touch!" },
        { fr: "À la prochaine !", en: "Until next time!" }
      ],
      grammar: [
        {
          title: "Le gérondif",
          titleEn: "The gerund (en + -ant)",
          explain: "The <b>gérondif</b> is <b>en + present participle</b>. To form the participle, take the <i>nous</i> form of the present, drop <i>-ons</i> and add <b>-ant</b>: <i>nous parlons → en parlant</i>. There are three exceptions: <i>en étant, en ayant, en sachant</i>. The gérondif shows two actions happening <b>at the same time</b> (<i>Il chante en cuisinant</i>) or <b>how</b> something is done (<i>J'ai appris le français en voyageant</i>). Both actions must have the same subject.",
          table: [["parler", "nous parlons", "en parlant"], ["faire", "nous faisons", "en faisant"], ["prendre", "nous prenons", "en prenant"], ["être / avoir / savoir", "(irregular)", "en étant / en ayant / en sachant"]],
          examples: [
            { fr: "J'ai appris le français en voyageant.", en: "I learnt French by travelling." },
            { fr: "Camille écoute de la musique en travaillant.", en: "Camille listens to music while she works." },
            { fr: "En arrivant à Paris, j'ai tout de suite appelé Camille.", en: "On arriving in Paris, I immediately called Camille." }
          ],
          drills: [
            { q: "J'ai fait des progrès en ___ avec les gens.", a: "parlant", options: ["parlant", "parlé", "parler"], en: "I made progress by talking to people." },
            { q: "Hugo mange toujours en ___ la télé.", a: "regardant", options: ["regardant", "regarde", "regardé"], en: "Hugo always eats while watching TV." },
            { q: "En ___ le métro, tu arriveras plus vite.", a: "prenant", options: ["prenant", "prendant", "prenons"], en: "By taking the metro, you'll get there faster." },
            { q: "Madame Morel chante en ___ le pain.", a: "faisant", options: ["faisant", "faiant", "fait"], en: "Madame Morel sings while making the bread." },
            { q: "On apprend beaucoup en ___.", a: "voyageant", options: ["voyageant", "voyagant", "voyager"], en: "You learn a lot by travelling." },
            { q: "En ___ patient, tu comprendras mieux les gens.", a: "étant", options: ["étant", "soyant", "être"], en: "By being patient, you'll understand people better." },
            { q: "Camille s'est coupée en ___ les légumes.", a: "coupant", options: ["coupant", "coupé", "coupante"], en: "Camille cut herself while chopping the vegetables." },
            { q: "En ___ la vérité, Hugo s'est réconcilié avec Théo.", a: "disant", options: ["disant", "dissant", "dit"], en: "By telling the truth, Hugo made up with Théo." },
            { q: "En ___ la nouvelle, Camille a pleuré de joie.", a: "apprenant", options: ["apprenant", "apprennant", "appris"], en: "On hearing the news, Camille cried with joy." },
            { q: "En ___ ce que je sais maintenant, je referais le même voyage.", a: "sachant", options: ["sachant", "savant", "savoir"], en: "Knowing what I know now, I'd do the same trip again." }
          ]
        },
        {
          title: "Depuis, il y a, pendant",
          titleEn: "Talking about time: for, since, ago",
          explain: "<b>depuis</b> + present describes something that started in the past and is <i>still going on</i>: <i>J'habite ici <b>depuis</b> deux ans</i> (I've lived here for two years). <b>il y a</b> + past tense means <i>ago</i>: <i>Hugo est parti <b>il y a</b> une heure.</i> <b>pendant</b> means <i>for</i> or <i>during</i> a completed or planned length of time: <i>J'ai travaillé à Bordeaux <b>pendant</b> six semaines.</i> You can also say <b>ça fait … que</b> + present: <i>Ça fait six mois que je voyage.</i>",
          table: [["depuis + présent", "Je voyage depuis six mois.", "I've been travelling for six months."], ["il y a + passé", "Hugo est parti il y a une heure.", "Hugo left an hour ago."], ["pendant", "J'ai travaillé pendant six semaines.", "I worked for six weeks."], ["ça fait … que", "Ça fait six mois que je voyage.", "I've been travelling for six months."]],
          examples: [
            { fr: "Camille et moi, nous nous connaissons depuis six mois.", en: "Camille and I have known each other for six months." },
            { fr: "J'ai rencontré Yann il y a trois semaines.", en: "I met Yann three weeks ago." },
            { fr: "Pendant mon voyage, j'ai visité quinze villes.", en: "During my trip I visited fifteen cities." }
          ],
          drills: [
            { q: "Camille habite dans le Marais ___ cinq ans.", a: "depuis", options: ["depuis", "il y a", "pendant"], en: "Camille has lived in the Marais for five years." },
            { q: "J'ai rencontré Camille ___ six mois.", a: "il y a", options: ["il y a", "depuis", "pendant"], en: "I met Camille six months ago." },
            { q: "Hugo a dormi ___ tout le voyage.", a: "pendant", options: ["pendant", "depuis", "il y a"], en: "Hugo slept for the whole journey." },
            { q: "Madame Morel tient sa boulangerie ___ quarante ans.", a: "depuis", options: ["depuis", "pendant", "il y a"], en: "Madame Morel has run her bakery for forty years." },
            { q: "Hugo m'a envoyé un message ___ une heure.", a: "il y a", options: ["il y a", "depuis", "pendant"], en: "Hugo sent me a message an hour ago." },
            { q: "J'apprends le français ___ l'année dernière.", a: "depuis", options: ["depuis", "pendant", "il y a"], en: "I've been learning French since last year." },
            { q: "___ les vacances, nous sommes allés en Bretagne.", a: "Pendant", options: ["Pendant", "Depuis", "Il y a"], en: "During the holidays we went to Brittany." },
            { q: "Ça fait six mois ___ je voyage en France.", a: "que", options: ["que", "depuis", "pendant"], en: "I've been travelling in France for six months." },
            { q: "Nous nous connaissons ___ l'école primaire.", a: "depuis", options: ["depuis", "pendant", "il y a"], en: "We've known each other since primary school." },
            { q: "Je resterai à Paris ___ une semaine, puis je rentrerai chez moi.", a: "pendant", options: ["pendant", "depuis", "il y a"], en: "I'll stay in Paris for a week, then I'll go home." }
          ]
        }
      ],
      dialogue: {
        title: "La fête surprise",
        setting: "When you open the door of Camille's flat, the lights come on and everyone shouts 'Surprise!'",
        lines: [
          { who: "Camille", fr: "Surprise ! Bienvenue à la maison, {name} !", en: "Surprise! Welcome home, {name}!" },
          { who: "you", fr: "Oh là là ! Je ne m'y attendais pas du tout ! Merci, tout le monde !", en: "Wow! I wasn't expecting this at all! Thank you, everyone!", wrong: ["Bonjour, je voudrais un ticket de métro.", "Excusez-moi, où est la gare de Lyon ?"] },
          { who: "Madame Morel", fr: "Bonsoir ! J'ai apporté une tarte aux pommes. Vous nous avez beaucoup manqué, vous savez !", en: "Good evening! I've brought an apple tart. We missed you a lot, you know!" },
          { who: "you", fr: "Vous aussi, Madame Morel ! Et vos croissants me manquaient beaucoup !", en: "I missed you too, Madame Morel! And I really missed your croissants!", wrong: ["Salut, Madame Morel ! Tu as vu mon billet de train ?", "Vous aussi ! Je déteste les tartes."] },
          { who: "Hugo", fr: "Alors, raconte ! Ça fait combien de temps que tu voyages ?", en: "So, tell us! How long have you been travelling?" },
          { who: "you", fr: "Six mois ! Je suis arrivé(e) à la gare du Nord il y a six mois, jour pour jour.", en: "Six months! I arrived at the Gare du Nord six months ago to the day.", wrong: ["Je préfère le thé, merci.", "Il y a un chat dans la cuisine."] },
          { who: "Camille", fr: "Et qu'est-ce que tu as préféré pendant ton voyage ?", en: "And what did you like best during your trip?" },
          { who: "you", fr: "C'est difficile à dire ! J'ai adoré les vendanges à Saint-Émilion et les légendes de Yann à Saint-Malo.", en: "It's hard to say! I loved the grape harvest in Saint-Émilion and Yann's legends in Saint-Malo.", wrong: ["Je n'ai rien vu, j'ai dormi pendant six mois.", "C'est facile : je déteste voyager."] },
          { who: "Hugo", fr: "Et ton français a fait d'énormes progrès ! Tu as appris tout ça en voyageant ?", en: "And your French has made huge progress! Did you learn all that by travelling?" },
          { who: "you", fr: "Oui, en parlant avec les gens, en écoutant, en faisant des erreurs… et grâce à vous !", en: "Yes, by talking to people, by listening, by making mistakes… and thanks to you!", wrong: ["Non, je n'ai jamais parlé français.", "Oui, en mangeant une pizza à Rome."] },
          { who: "Madame Morel", fr: "Et maintenant, qu'est-ce que vous allez faire ? Vous restez à Paris ?", en: "And now, what are you going to do? Are you staying in Paris?" },
          { who: "you", fr: "Je rentre chez moi dans une semaine, mais je reviendrai l'été prochain, c'est promis !", en: "I'm going home in a week, but I'll come back next summer, I promise!", wrong: ["Je rentre chez moi il y a une semaine.", "Non, je n'aime pas les fêtes."] },
          { who: "Camille", fr: "Tu as intérêt ! Allez, levons nos verres : à ton voyage, et à nos prochaines retrouvailles !", en: "You'd better! Come on, let's raise our glasses: to your journey, and to our next reunion!" },
          { who: "you", fr: "À vous tous ! Merci pour tout, je ne vous oublierai jamais.", en: "To all of you! Thank you for everything, I'll never forget you.", wrong: ["À demain matin, à la gare du Nord !", "Bon appétit, et bonne nuit !"] }
        ],
        questions: [
          { q: "Qu'est-ce que Madame Morel a apporté ?", qEn: "What did Madame Morel bring?", options: ["Des croissants", "Une tarte aux pommes", "Du champagne"], a: 1 },
          { q: "Quand a eu lieu l'arrivée à la gare du Nord ?", qEn: "When was the arrival at the Gare du Nord?", options: ["Il y a six mois", "Il y a un an", "Il y a une semaine"], a: 0 },
          { q: "Qu'est-ce qui a été préféré pendant le voyage ?", qEn: "What were the favourite moments of the trip?", options: ["La tour Eiffel et le Louvre", "Le ski dans les Alpes", "Les vendanges et les légendes de Yann"], a: 2 },
          { q: "Quand aura lieu la prochaine visite ?", qEn: "When will the next visit be?", options: ["Dans une semaine", "L'été prochain", "À Noël"], a: 1 }
        ]
      },
      reading: {
        title: "Le dernier soir",
        text: "Paris, le dernier soir. Il y a six mois, je descendais du train à la gare du Nord avec une grosse valise et quelques mots de français. Je me souviens encore de mon premier « bonjour », timide et mal prononcé. Depuis, j'ai traversé tout le pays. Pendant ce voyage, j'ai bu mon premier café avec Karim à Montmartre, goûté la cuisine de Léa à Lyon, marché dans les Alpes, découvert Marseille avec la famille de Karim et fait les vendanges à Saint-Émilion. J'ai écouté les légendes de Yann face à la mer, j'ai mieux compris l'histoire en marchant sur les plages de Normandie, et j'ai même passé un entretien d'embauche en français ! En faisant le bilan, je me rends compte que les monuments ne sont pas ce qui compte le plus. Ce qui compte, ce sont les rencontres : la gentillesse de Madame Morel, les blagues de Hugo, la patience de Camille, qui m'a ouvert sa porte le premier jour. Ce soir, en regardant les toits de Paris depuis la fenêtre de Camille, je ressens un peu de nostalgie, mais surtout beaucoup de reconnaissance. Dans une semaine, je rentrerai chez moi. Je continuerai à lire des livres en français, à écouter la radio française et à écrire à mes amis. Et l'été prochain, je reviendrai, c'est promis. Car on ne quitte jamais vraiment la France : on attend simplement le prochain voyage.",
        en: "Paris, the last evening. Six months ago I was stepping off the train at the Gare du Nord with a big suitcase and a few words of French. I still remember my first 'bonjour', shy and badly pronounced. Since then I've crossed the whole country. During this journey I had my first coffee with Karim in Montmartre, tasted Léa's cooking in Lyon, walked in the Alps, discovered Marseille with Karim's family and picked grapes in Saint-Émilion. I listened to Yann's legends facing the sea, I understood history better by walking on the beaches of Normandy, and I even had a job interview in French! Taking stock, I realise that the monuments aren't what matters most. What matters is the people I met: Madame Morel's kindness, Hugo's jokes, the patience of Camille, who opened her door to me on the very first day. Tonight, looking at the rooftops of Paris from Camille's window, I feel a little nostalgic, but above all very grateful. In a week I'll go home. I'll keep reading books in French, listening to French radio and writing to my friends. And next summer I'll come back, I promise. Because you never really leave France: you are simply waiting for the next journey.",
        glossary: {
          "je descendais du train": "I was getting off the train",
          "une grosse valise": "a big suitcase",
          "timide": "shy",
          "mal prononcé": "badly pronounced",
          "j'ai traversé": "I have crossed",
          "goûté la cuisine": "tasted the cooking",
          "face à la mer": "facing the sea",
          "en marchant": "by walking; while walking",
          "en faisant le bilan": "taking stock",
          "je me rends compte": "I realise",
          "ce qui compte": "what matters",
          "la gentillesse": "kindness",
          "m'a ouvert sa porte": "opened her door to me",
          "les toits": "the rooftops",
          "je ressens": "I feel (ressentir)",
          "surtout": "above all",
          "reconnaissance": "gratitude",
          "je continuerai à": "I'll keep on (doing)",
          "c'est promis": "I promise",
          "on ne quitte jamais vraiment": "you never really leave"
        },
        questions: [
          { q: "Quand le voyage a-t-il commencé ?", qEn: "When did the journey begin?", options: ["Il y a un an", "Il y a six mois", "Il y a deux semaines"], a: 1 },
          { q: "Selon le texte, qu'est-ce qui compte le plus ?", qEn: "According to the text, what matters most?", options: ["Les rencontres", "Les monuments", "Les musées"], a: 0 },
          { q: "Qu'est-ce qui est prévu pour l'été prochain ?", qEn: "What is planned for next summer?", options: ["Un voyage en Italie", "Un nouveau travail à Bordeaux", "Un retour en France"], a: 2 },
          { q: "Quels sentiments sont décrits à la fin ?", qEn: "What feelings are described at the end?", options: ["De la colère et de la peur", "De la nostalgie et de la reconnaissance", "De l'ennui"], a: 1 }
        ]
      },
      postcard: {
        title: "Paris, point zéro",
        fact: "In the square in front of Notre-Dame lies 'Point zéro des routes de France', a bronze star from which road distances from Paris are measured. Popular tradition says that anyone who stands on it will one day come back to Paris.",
        factFr: "On dit que si on marche sur le point zéro, devant Notre-Dame, on reviendra un jour à Paris."
      }
    }
  ]
};
