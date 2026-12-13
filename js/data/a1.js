export default {
  level: "A1",
  units: [
    {
      id: "a1u1",
      title: "Bonjour, Paris !",
      titleEn: "Hello, Paris!",
      topic: "Greetings & introductions",
      place: "Gare du Nord, Paris",
      icon: "👋",
      scene: "Your Eurostar from London glides into the Gare du Nord. On the platform, Camille, your host for the trip, is waiting for you. It's time to say your very first words in French.",
      goals: [
        "Greet people and say goodbye, formally and informally",
        "Say your name, where you're from and your nationality",
        "Use subject pronouns with être and choose between tu and vous"
      ],
      vocab: [
        { fr: "bonjour", en: "hello; good morning", ex: "Bonjour, madame !", exEn: "Hello, madam!" },
        { fr: "salut", en: "hi; bye (informal)", ex: "Salut, Camille !", exEn: "Hi, Camille!" },
        { fr: "au revoir", en: "goodbye", ex: "Au revoir, monsieur !", exEn: "Goodbye, sir!" },
        { fr: "merci", en: "thank you; thanks", ex: "Merci beaucoup !", exEn: "Thank you very much!" },
        { fr: "s'il vous plaît", en: "please (formal)", ex: "Votre nom, s'il vous plaît ?", exEn: "Your name, please?" },
        { fr: "oui", en: "yes", ex: "Oui, c'est moi !", exEn: "Yes, that's me!" },
        { fr: "non", en: "no", ex: "Non, je suis canadien.", exEn: "No, I'm Canadian." },
        { fr: "bonsoir", en: "good evening", ex: "Bonsoir, Madame Morel !", exEn: "Good evening, Madame Morel!" },
        { fr: "madame", en: "madam; Mrs", ex: "Merci, madame !", exEn: "Thank you, madam!" },
        { fr: "monsieur", en: "sir; Mr", ex: "Pardon, monsieur !", exEn: "Excuse me, sir!" },
        { fr: "enchanté", en: "nice to meet you (f: enchantée)", ex: "Enchanté, Camille !", exEn: "Nice to meet you, Camille!" },
        { fr: "à bientôt", en: "see you soon", ex: "Au revoir et à bientôt !", exEn: "Goodbye and see you soon!" },
        { fr: "français", en: "French (f: française)", ex: "Camille est française.", exEn: "Camille is French." },
        { fr: "anglais", en: "English (f: anglaise)", ex: "Tom est anglais.", exEn: "Tom is English." },
        { fr: "américain", en: "American (f: américaine)", ex: "Sarah est américaine.", exEn: "Sarah is American." },
        { fr: "canadien", en: "Canadian (f: canadienne)", ex: "Tu es canadien ?", exEn: "Are you Canadian?" },
        { fr: "le train", en: "train", g: "m", ex: "Le train arrive.", exEn: "The train is arriving." },
        { fr: "la gare", en: "station; railway station", g: "f", ex: "Je suis à la gare.", exEn: "I'm at the station." },
        { fr: "l'ami", en: "friend (male)", g: "m", ex: "Tom est un ami.", exEn: "Tom is a friend." },
        { fr: "l'amie", en: "friend (female)", g: "f", ex: "Léa est l'amie de Camille.", exEn: "Léa is Camille's friend." }
      ],
      phrases: [
        { fr: "Je m'appelle Alex.", en: "My name is Alex." },
        { fr: "Comment tu t'appelles ?", en: "What's your name? (informal)" },
        { fr: "Comment vous appelez-vous ?", en: "What's your name? (formal)" },
        { fr: "Ça va ?", en: "How are you?; How's it going?" },
        { fr: "Ça va bien, merci.", en: "I'm fine, thanks." },
        { fr: "Et toi ?", en: "And you? (informal)" },
        { fr: "Et vous ?", en: "And you? (formal)" },
        { fr: "Tu es d'où ?", en: "Where are you from?" },
        { fr: "Je suis de Londres.", en: "I'm from London." },
        { fr: "Bienvenue à Paris !", en: "Welcome to Paris!" }
      ],
      grammar: [
        {
          title: "Le verbe être",
          titleEn: "Subject pronouns + être (to be)",
          explain: "The verb <b>être</b> means 'to be'. It is irregular, so learn it by heart. Each form goes with its own subject pronoun. <b>Il</b> means 'he' (or 'it'), <b>elle</b> means 'she' (or 'it'), and <b>on</b> is the everyday way to say 'we'.",
          table: [
            ["je", "suis", "I am"],
            ["tu", "es", "you are (informal)"],
            ["il / elle / on", "est", "he / she is; we are (on)"],
            ["nous", "sommes", "we are"],
            ["vous", "êtes", "you are (formal or plural)"],
            ["ils / elles", "sont", "they are"]
          ],
          examples: [
            { fr: "Je suis à Paris.", en: "I'm in Paris." },
            { fr: "Camille est française.", en: "Camille is French." },
            { fr: "Nous sommes à la gare.", en: "We are at the station." },
            { fr: "Vous êtes Madame Morel ?", en: "Are you Madame Morel?" }
          ],
          drills: [
            { q: "Je ___ à Paris.", a: "suis", options: ["suis", "es", "est"], en: "I am in Paris." },
            { q: "Tu ___ anglais ?", a: "es", options: ["es", "est", "êtes"], en: "Are you English?" },
            { q: "Camille ___ française.", a: "est", options: ["est", "es", "sont"], en: "Camille is French." },
            { q: "Nous ___ à la gare.", a: "sommes", options: ["sommes", "êtes", "sont"], en: "We are at the station." },
            { q: "Vous ___ américain, monsieur ?", a: "êtes", options: ["êtes", "est", "sommes"], en: "Are you American, sir?" },
            { q: "Ils ___ canadiens.", a: "sont", options: ["sont", "sommes", "est"], en: "They are Canadian." },
            { q: "___ es française ?", a: "Tu", options: ["Tu", "Je", "Vous"], en: "Are you French?" },
            { q: "Hugo et Camille ___ français.", a: "sont", options: ["sont", "est", "êtes"], en: "Hugo and Camille are French." },
            { q: "Elle ___ l'amie de Camille.", a: "est", options: ["est", "suis", "sont"], en: "She is Camille's friend." },
            { q: "___ sommes à Paris.", a: "Nous", options: ["Nous", "Vous", "Ils"], en: "We are in Paris." }
          ]
        },
        {
          title: "Tu ou vous ?",
          titleEn: "Informal vs formal 'you'",
          explain: "French has two words for 'you'. Use <b>tu</b> with friends, family, children and people your age who say <i>tu</i> to you. Use <b>vous</b> with strangers, older people and in shops, and always for more than one person. If in doubt, say <b>vous</b>: it is always polite. The table shows the informal form, then the formal form.",
          table: [
            ["Salut !", "Bonjour !", "hi / hello"],
            ["Ça va ?", "Comment allez-vous ?", "how are you?"],
            ["Comment tu t'appelles ?", "Comment vous appelez-vous ?", "what's your name?"],
            ["Tu es d'où ?", "Vous êtes d'où ?", "where are you from?"],
            ["Et toi ?", "Et vous ?", "and you?"]
          ],
          examples: [
            { fr: "Salut Hugo ! Ça va ?", en: "Hi Hugo! How's it going?" },
            { fr: "Bonjour, madame. Comment allez-vous ?", en: "Hello, madam. How are you?" },
            { fr: "Camille et Hugo, vous êtes à la gare ?", en: "Camille and Hugo, are you at the station?" }
          ],
          drills: [
            { q: "Salut Hugo ! ___ es à Paris ?", a: "Tu", options: ["Tu", "Vous", "Je"], en: "Hi Hugo! Are you in Paris?" },
            { q: "Bonjour, monsieur. ___ êtes français ?", a: "Vous", options: ["Vous", "Tu", "Il"], en: "Hello, sir. Are you French?" },
            { q: "Madame Morel, comment allez-___ ?", a: "vous", options: ["vous", "tu", "toi"], en: "Madame Morel, how are you?" },
            { q: "Ça va bien, merci. Et ___, Camille ?", a: "toi", options: ["toi", "vous", "tu"], en: "I'm fine, thanks. And you, Camille?" },
            { q: "Comment ___ t'appelles ?", a: "tu", options: ["tu", "vous", "je"], en: "What's your name?" },
            { q: "Bonsoir, madame. Et ___ ?", a: "vous", options: ["vous", "toi", "tu"], en: "Good evening, madam. And you?" },
            { q: "Camille et Hugo, ___ êtes français ?", a: "vous", options: ["vous", "tu", "nous"], en: "Camille and Hugo, are you French?" },
            { q: "Hugo, ___ es d'où ?", a: "tu", options: ["tu", "vous", "il"], en: "Hugo, where are you from?" },
            { q: "Excusez-moi, madame, vous ___ d'où ?", a: "êtes", options: ["êtes", "es", "est"], en: "Excuse me, madam, where are you from?" },
            { q: "Salut ! Tu ___ Camille ?", a: "es", options: ["es", "êtes", "est"], en: "Hi! Are you Camille?" }
          ]
        }
      ],
      dialogue: {
        title: "Sur le quai",
        setting: "On the platform at the Gare du Nord, Camille is holding up a sign with your name on it.",
        lines: [
          { who: "Camille", fr: "Bonjour ! Pardon, vous êtes {name} ?", en: "Hello! Excuse me, are you {name}?" },
          { who: "you", fr: "Oui, c'est moi ! Vous êtes Camille ?", en: "Yes, that's me! Are you Camille?", wrong: ["Au revoir, madame !", "Non, merci."] },
          { who: "Camille", fr: "Oui ! Bienvenue à Paris ! On se dit tu ?", en: "Yes! Welcome to Paris! Shall we say 'tu' to each other?" },
          { who: "you", fr: "Oui, bien sûr ! Enchanté(e), Camille.", en: "Yes, of course! Nice to meet you, Camille.", wrong: ["Au revoir, Camille !", "Comment allez-vous, madame ?"] },
          { who: "Camille", fr: "Enchantée ! Ça va ?", en: "Nice to meet you! How are you?" },
          { who: "you", fr: "Ça va bien, merci. Et toi ?", en: "I'm fine, thanks. And you?", wrong: ["Bonne nuit, Camille !", "Très bien. Et vous, madame ?"] },
          { who: "Camille", fr: "Très bien ! Alors, tu es d'où ?", en: "Very well! So, where are you from?" },
          { who: "you", fr: "Je suis de Londres. Tu es parisienne ?", en: "I'm from London. Are you Parisian?", wrong: ["Oui, s'il vous plaît.", "Je m'appelle Londres."] },
          { who: "Camille", fr: "Oui, je suis parisienne. Ah, voilà Hugo !", en: "Yes, I'm Parisian. Ah, here's Hugo!" },
          { who: "Hugo", fr: "Salut ! Moi, c'est Hugo, le frère de Camille.", en: "Hi! I'm Hugo, Camille's brother." },
          { who: "you", fr: "Salut, Hugo ! Enchanté(e) !", en: "Hi, Hugo! Nice to meet you!", wrong: ["Au revoir, Hugo !", "Vous êtes Camille ?"] },
          { who: "Hugo", fr: "Enchanté ! Allez, on y va !", en: "Nice to meet you! Come on, let's go!" }
        ],
        questions: [
          { q: "Où est Camille ?", qEn: "Where is Camille?", options: ["Au café", "À la gare", "Au musée"], a: 1 },
          { q: "Camille est d'où ?", qEn: "Where is Camille from?", options: ["De Londres", "De Marseille", "De Paris"], a: 2 },
          { q: "Qui est Hugo ?", qEn: "Who is Hugo?", options: ["Le frère de Camille", "Un ami de Londres", "Un serveur"], a: 0 },
          { q: "Avec Camille, tu dis « tu » ou « vous » ?", qEn: "With Camille, do you say 'tu' or 'vous'?", options: ["« Vous »", "« Tu »", "« Madame »"], a: 1 }
        ]
      },
      reading: {
        title: "Une carte postale pour Tom",
        text: "Salut Tom ! Ça va ? Moi, ça va très bien. Je suis à Paris ! Je suis avec Camille et Hugo. Camille est française. Elle est de Paris. Elle est graphiste et elle est très sympa. Hugo est le frère de Camille. Il est étudiant et il est très drôle ! Demain, c'est Montmartre ! Et toi, tu es à Londres ? À bientôt !",
        en: "Hi Tom! How are you? I'm very well. I'm in Paris! I'm with Camille and Hugo. Camille is French. She's from Paris. She's a graphic designer and she's very nice. Hugo is Camille's brother. He's a student and he's very funny! Tomorrow, it's Montmartre! And you, are you in London? See you soon!",
        glossary: {
          "salut": "hi",
          "ça va": "how are you?; I'm fine",
          "très bien": "very well",
          "je suis": "I am",
          "avec": "with",
          "française": "French (f)",
          "elle est": "she is",
          "graphiste": "graphic designer",
          "sympa": "nice; friendly",
          "le frère": "the brother",
          "étudiant": "student",
          "drôle": "funny",
          "demain": "tomorrow",
          "tu es": "you are",
          "à bientôt": "see you soon"
        },
        questions: [
          { q: "Qui est graphiste ?", qEn: "Who is a graphic designer?", options: ["Hugo", "Tom", "Camille"], a: 2 },
          { q: "Hugo est…", qEn: "Hugo is…", options: ["étudiant et très drôle", "graphiste", "anglais"], a: 0 },
          { q: "Demain, c'est…", qEn: "Tomorrow, it's…", options: ["Londres", "Montmartre", "la gare du Nord"], a: 1 }
        ]
      },
      postcard: {
        title: "Gare du Nord",
        fact: "The Gare du Nord is the busiest railway station in Europe, with around 200 million passengers a year. Since 1994 it has also been the Paris terminus of the Eurostar, which links Paris to London through the Channel Tunnel.",
        factFr: "L'Eurostar arrive de Londres à la gare du Nord."
      }
    },
    {
      id: "a1u2",
      title: "Un café à Montmartre",
      titleEn: "A coffee in Montmartre",
      topic: "Ordering drinks & snacks; numbers 0–20",
      place: "Montmartre, Paris",
      icon: "☕",
      scene: "Camille takes you up the hill to Montmartre, close to the white dome of the Sacré-Cœur. You sit down on a café terrace and meet Karim, a friendly waiter. You're thirsty: time to order in French!",
      goals: [
        "Order drinks and snacks politely with je voudrais",
        "Count from 0 to 20 and understand a simple bill",
        "Use un, une, le, la, les with masculine and feminine nouns"
      ],
      vocab: [
        { fr: "le café", en: "coffee; café", g: "m", ex: "Un café, s'il vous plaît.", exEn: "A coffee, please." },
        { fr: "l'eau", en: "water", g: "f", ex: "Une carafe d'eau, s'il vous plaît.", exEn: "A jug of water, please." },
        { fr: "le thé", en: "tea", g: "m", ex: "Tu voudrais un thé ?", exEn: "Would you like a tea?" },
        { fr: "le jus d'orange", en: "orange juice", g: "m", ex: "Je voudrais un jus d'orange.", exEn: "I'd like an orange juice." },
        { fr: "le chocolat chaud", en: "hot chocolate", g: "m", ex: "Le chocolat chaud est délicieux.", exEn: "The hot chocolate is delicious." },
        { fr: "la bière", en: "beer", g: "f", ex: "Hugo voudrait une bière.", exEn: "Hugo would like a beer." },
        { fr: "le vin", en: "wine", g: "m", ex: "Le vin est bon.", exEn: "The wine is good." },
        { fr: "le croissant", en: "croissant", g: "m", ex: "Le croissant est très bon.", exEn: "The croissant is very good." },
        { fr: "le sandwich", en: "sandwich", g: "m", ex: "Un sandwich au jambon, s'il vous plaît.", exEn: "A ham sandwich, please." },
        { fr: "la crêpe", en: "crêpe; pancake", g: "f", ex: "Une crêpe au chocolat !", exEn: "A chocolate crêpe!" },
        { fr: "la carte", en: "menu", g: "f", ex: "La carte, s'il vous plaît.", exEn: "The menu, please." },
        { fr: "l'addition", en: "bill; check", g: "f", ex: "L'addition, s'il vous plaît !", exEn: "The bill, please!" },
        { fr: "le serveur", en: "waiter", g: "m", ex: "Karim est serveur.", exEn: "Karim is a waiter." },
        { fr: "la serveuse", en: "waitress", g: "f", ex: "La serveuse est sympa.", exEn: "The waitress is nice." },
        { fr: "la table", en: "table", g: "f", ex: "Une table pour deux ?", exEn: "A table for two?" },
        { fr: "le verre", en: "glass", g: "m", ex: "Un verre d'eau, s'il vous plaît.", exEn: "A glass of water, please." },
        { fr: "l'euro", en: "euro", g: "m", ex: "Ça fait cinq euros.", exEn: "That's five euros." },
        { fr: "la terrasse", en: "terrace; outside seating", g: "f", ex: "Une table en terrasse ?", exEn: "A table outside?" },
        { fr: "bon", en: "good (f: bonne)", ex: "La crêpe est bonne !", exEn: "The crêpe is good!" },
        { fr: "froid", en: "cold (f: froide)", ex: "L'eau est froide.", exEn: "The water is cold." }
      ],
      phrases: [
        { fr: "Je voudrais un café, s'il vous plaît.", en: "I'd like a coffee, please." },
        { fr: "Pour moi, un thé.", en: "For me, a tea." },
        { fr: "Et pour vous ?", en: "And for you?" },
        { fr: "Et avec ça ?", en: "Anything else?" },
        { fr: "Oui, c'est tout, merci.", en: "Yes, that's all, thanks." },
        { fr: "Voilà !", en: "Here you are!" },
        { fr: "Ça fait combien ?", en: "How much is it?" },
        { fr: "Ça fait huit euros.", en: "That's eight euros." },
        { fr: "Bonne journée !", en: "Have a nice day!" },
        { fr: "Avec plaisir !", en: "With pleasure!" }
      ],
      grammar: [
        {
          title: "Masculin ou féminin ?",
          titleEn: "Gender and articles: un, une, le, la, les",
          explain: "Every French noun is either masculine or feminine. Masculine nouns take <b>un</b> (a) and <b>le</b> (the); feminine nouns take <b>une</b> and <b>la</b>. Before a vowel or a silent h, <b>le</b> and <b>la</b> become <b>l'</b>: <i>l'eau, l'addition</i>. In the plural, 'the' is always <b>les</b> and 'some' is <b>des</b>. Always learn a noun with its article!",
          table: [
            ["masculine", "un café", "le café"],
            ["feminine", "une bière", "la bière"],
            ["before a vowel", "un ami / une amie", "l'ami / l'amie"],
            ["plural", "des cafés", "les cafés"]
          ],
          examples: [
            { fr: "Un café et une crêpe, s'il vous plaît.", en: "A coffee and a crêpe, please." },
            { fr: "Le café est chaud, mais l'eau est froide.", en: "The coffee is hot, but the water is cold." },
            { fr: "Les croissants sont très bons.", en: "The croissants are very good." }
          ],
          drills: [
            { q: "Je voudrais ___ café.", a: "un", options: ["un", "une", "la"], en: "I'd like a coffee." },
            { q: "Je voudrais ___ bière.", a: "une", options: ["une", "un", "le"], en: "I'd like a beer." },
            { q: "___ carte, s'il vous plaît.", a: "La", options: ["La", "Le", "Les"], en: "The menu, please." },
            { q: "___ croissants sont bons.", a: "Les", options: ["Les", "Le", "La"], en: "The croissants are good." },
            { q: "Pour moi, ___ thé.", a: "un", options: ["un", "une", "des"], en: "For me, a tea." },
            { q: "___ serveur est sympa.", a: "Le", options: ["Le", "La", "Les"], en: "The waiter is nice." },
            { q: "Je voudrais ___ crêpes, s'il vous plaît.", a: "des", options: ["des", "une", "un"], en: "I'd like some crêpes, please." },
            { q: "___ serveuse est là.", a: "La", options: ["La", "Le", "Un"], en: "The waitress is here." },
            { q: "Je voudrais ___ verre de vin.", a: "un", options: ["un", "une", "le"], en: "I'd like a glass of wine." },
            { q: "___ terrasse est grande.", a: "La", options: ["La", "Le", "Les"], en: "The terrace is big." }
          ]
        },
        {
          title: "Je voudrais… et les nombres de 0 à 20",
          titleEn: "Ordering with je voudrais; numbers 0–20",
          explain: "To order politely, say <b>je voudrais</b> ('I would like') + the noun, and add <b>s'il vous plaît</b>. After a number, the noun takes a plural <b>-s</b>, which is silent: <i>deux cafés</i>. To ask the price, say <b>Ça fait combien ?</b> Notice that <i>un</i> (one) becomes <i>une</i> before a feminine noun: <i>une bière</i>.",
          table: [
            ["0", "zéro"],
            ["1", "un / une"],
            ["2", "deux"],
            ["3", "trois"],
            ["4", "quatre"],
            ["5", "cinq"],
            ["6", "six"],
            ["7", "sept"],
            ["8", "huit"],
            ["9", "neuf"],
            ["10", "dix"],
            ["11", "onze"],
            ["12", "douze"],
            ["13", "treize"],
            ["14", "quatorze"],
            ["15", "quinze"],
            ["16", "seize"],
            ["17", "dix-sept"],
            ["18", "dix-huit"],
            ["19", "dix-neuf"],
            ["20", "vingt"]
          ],
          examples: [
            { fr: "Je voudrais deux cafés, s'il vous plaît.", en: "I'd like two coffees, please." },
            { fr: "Ça fait combien ? — Douze euros.", en: "How much is it? — Twelve euros." },
            { fr: "Une table pour quatre, s'il vous plaît.", en: "A table for four, please." }
          ],
          drills: [
            { q: "Je ___ un thé, s'il vous plaît.", a: "voudrais", options: ["voudrais", "suis", "es"], en: "I'd like a tea, please." },
            { q: "Deux ___, s'il vous plaît.", a: "cafés", options: ["cafés", "café", "un café"], en: "Two coffees, please." },
            { q: "Un, deux, trois, ___, cinq.", a: "quatre", options: ["quatre", "quinze", "quatorze"], en: "One, two, three, four, five." },
            { q: "Cinq et cinq font ___.", a: "dix", options: ["dix", "six", "douze"], en: "Five and five make ten." },
            { q: "Dix et six font ___.", a: "seize", options: ["seize", "six", "treize"], en: "Ten and six make sixteen." },
            { q: "Dix et sept font ___.", a: "dix-sept", options: ["dix-sept", "sept", "dix-neuf"], en: "Ten and seven make seventeen." },
            { q: "Une table pour ___ ? Oui, Camille et moi.", a: "deux", options: ["deux", "douze", "un"], en: "A table for two? Yes, Camille and me." },
            { q: "Ça fait ___ ? — Huit euros.", a: "combien", options: ["combien", "voudrais", "merci"], en: "How much is it? — Eight euros." },
            { q: "Dix et dix font ___.", a: "vingt", options: ["vingt", "vin", "onze"], en: "Ten and ten make twenty." },
            { q: "Je voudrais trois ___, s'il vous plaît.", a: "croissants", options: ["croissants", "croissant", "une croissant"], en: "I'd like three croissants, please." }
          ]
        }
      ],
      dialogue: {
        title: "En terrasse",
        setting: "You and Camille sit down at a café terrace in Montmartre, and a waiter comes over.",
        lines: [
          { who: "Karim", fr: "Bonjour ! Une table pour deux ?", en: "Hello! A table for two?" },
          { who: "you", fr: "Oui, une table en terrasse, s'il vous plaît.", en: "Yes, a table outside, please.", wrong: ["Non, je suis de Londres.", "Au revoir, monsieur !"] },
          { who: "Karim", fr: "Voilà ! Je m'appelle Karim. Voici la carte.", en: "Here you are! My name is Karim. Here's the menu." },
          { who: "Camille", fr: "Merci, Karim ! Pour moi, un café.", en: "Thanks, Karim! For me, a coffee." },
          { who: "Karim", fr: "Un café. Et pour vous ?", en: "One coffee. And for you?" },
          { who: "you", fr: "Je voudrais un chocolat chaud, s'il vous plaît.", en: "I'd like a hot chocolate, please.", wrong: ["Je voudrais une chocolat chaud.", "Je suis un chocolat chaud."] },
          { who: "Karim", fr: "Très bien. Et avec ça ?", en: "Very good. Anything else?" },
          { who: "you", fr: "Une crêpe au chocolat, s'il vous plaît.", en: "A chocolate crêpe, please.", wrong: ["Un crêpe au chocolat, s'il vous plaît.", "L'addition, s'il vous plaît."] },
          { who: "Karim", fr: "Et une crêpe ! C'est tout ?", en: "And a crêpe! Is that all?" },
          { who: "you", fr: "Oui, c'est tout, merci.", en: "Yes, that's all, thanks.", wrong: ["Bonne nuit, Karim !", "Non, je suis de Paris."] },
          { who: "Camille", fr: "Mmm, la crêpe est bonne ?", en: "Mmm, is the crêpe good?" },
          { who: "you", fr: "Oui, très bonne ! Karim, l'addition, s'il vous plaît.", en: "Yes, very good! Karim, the bill, please.", wrong: ["Bonjour, Karim ! Ça va ?", "Non, merci. Bonne nuit !"] },
          { who: "Karim", fr: "Ça fait treize euros, s'il vous plaît.", en: "That's thirteen euros, please." },
          { who: "Camille", fr: "Voilà, merci ! Bonne journée, Karim !", en: "Here you go, thanks! Have a nice day, Karim!" }
        ],
        questions: [
          { q: "Comment s'appelle le serveur ?", qEn: "What is the waiter's name?", options: ["Hugo", "Karim", "Tom"], a: 1 },
          { q: "Camille voudrait…", qEn: "Camille would like…", options: ["un café", "un thé", "une bière"], a: 0 },
          { q: "Ça fait combien ?", qEn: "How much is it?", options: ["Trois euros", "Vingt euros", "Treize euros"], a: 2 },
          { q: "Où est la table ?", qEn: "Where is the table?", options: ["À la gare", "En terrasse", "Au musée"], a: 1 }
        ]
      },
      reading: {
        title: "Le café de Karim",
        text: "Bonjour ! Je m'appelle Karim Benali. Je suis de Marseille, mais j'habite à Paris. Je suis serveur dans un café à Montmartre. Le matin, c'est un café et un croissant. L'après-midi, c'est un thé ou un jus d'orange. Le soir, c'est un verre de vin ou une bière. La crêpe au chocolat est la star de la carte : elle est très bonne ! Un café, c'est trois euros. Une crêpe, c'est six euros. Bienvenue !",
        en: "Hello! My name is Karim Benali. I'm from Marseille, but I live in Paris. I'm a waiter in a café in Montmartre. In the morning, it's a coffee and a croissant. In the afternoon, it's a tea or an orange juice. In the evening, it's a glass of wine or a beer. The chocolate crêpe is the star of the menu: it's very good! A coffee is three euros. A crêpe is six euros. Welcome!",
        glossary: {
          "je m'appelle": "my name is",
          "je suis de": "I'm from",
          "mais": "but",
          "j'habite": "I live (habiter)",
          "serveur": "waiter",
          "dans": "in",
          "le matin": "in the morning",
          "l'après-midi": "in the afternoon",
          "le soir": "in the evening",
          "ou": "or",
          "un verre de vin": "a glass of wine",
          "la star": "the star",
          "la carte": "the menu",
          "très bonne": "very good (f)",
          "c'est": "it's; that's",
          "bienvenue": "welcome"
        },
        questions: [
          { q: "Karim est de…", qEn: "Karim is from…", options: ["Paris", "Marseille", "Londres"], a: 1 },
          { q: "Le soir, c'est…", qEn: "In the evening, it's…", options: ["un café et un croissant", "un thé ou un jus d'orange", "un verre de vin ou une bière"], a: 2 },
          { q: "Une crêpe, c'est combien ?", qEn: "How much is a crêpe?", options: ["Six euros", "Trois euros", "Seize euros"], a: 0 }
        ]
      },
      postcard: {
        title: "Montmartre",
        fact: "Montmartre is a hill in the north of Paris, crowned by the white Sacré-Cœur basilica. In the late 19th and early 20th centuries it was home to artists such as Renoir, Toulouse-Lautrec and Picasso, and painters still set up their easels on the Place du Tertre today.",
        factFr: "Montmartre est le quartier des artistes."
      }
    },
    {
      id: "a1u3",
      title: "L'appartement de Camille",
      titleEn: "Camille's flat",
      topic: "Family, home & describing people",
      place: "Le Marais, Paris",
      icon: "🏠",
      scene: "You arrive at Camille's flat in the Marais, one of the oldest neighbourhoods in Paris. The walls are covered with family photos, and Camille is happy to tell you who everyone is. Her cat, Moustache, watches you from the sofa.",
      goals: [
        "Talk about your family and ask about someone else's",
        "Describe a home and say what you have with avoir",
        "Use mon/ma/mes, ton/ta/tes and son/sa/ses"
      ],
      vocab: [
        { fr: "la famille", en: "family", g: "f", ex: "La famille de Camille est sympa.", exEn: "Camille's family is nice." },
        { fr: "la mère", en: "mother", g: "f", ex: "Sa mère s'appelle Anne.", exEn: "Her mother's name is Anne." },
        { fr: "le père", en: "father", g: "m", ex: "Mon père est grand.", exEn: "My father is tall." },
        { fr: "le frère", en: "brother", g: "m", ex: "Hugo est le frère de Camille.", exEn: "Hugo is Camille's brother." },
        { fr: "la sœur", en: "sister", g: "f", ex: "Tu as une sœur ?", exEn: "Do you have a sister?" },
        { fr: "les parents", en: "parents", g: "m", ex: "Les parents de Camille sont à Versailles.", exEn: "Camille's parents are in Versailles." },
        { fr: "le grand-père", en: "grandfather", g: "m", ex: "Mon grand-père est très drôle.", exEn: "My grandfather is very funny." },
        { fr: "la grand-mère", en: "grandmother", g: "f", ex: "Ma grand-mère a un chat.", exEn: "My grandmother has a cat." },
        { fr: "l'enfant", en: "child", g: "m", ex: "Ils ont deux enfants.", exEn: "They have two children." },
        { fr: "le chat", en: "cat", g: "m", ex: "Le chat s'appelle Moustache.", exEn: "The cat is called Moustache." },
        { fr: "le chien", en: "dog", g: "m", ex: "Tu as un chien ?", exEn: "Do you have a dog?" },
        { fr: "l'appartement", en: "flat; apartment", g: "m", ex: "L'appartement est petit.", exEn: "The flat is small." },
        { fr: "la chambre", en: "bedroom", g: "f", ex: "Voici ta chambre !", exEn: "Here's your bedroom!" },
        { fr: "la cuisine", en: "kitchen; cooking", g: "f", ex: "La cuisine est là.", exEn: "The kitchen is there." },
        { fr: "la salle de bains", en: "bathroom", g: "f", ex: "Où est la salle de bains ?", exEn: "Where is the bathroom?" },
        { fr: "la photo", en: "photo", g: "f", ex: "C'est une photo de ma famille.", exEn: "It's a photo of my family." },
        { fr: "grand", en: "tall; big (f: grande)", ex: "Hugo est grand.", exEn: "Hugo is tall." },
        { fr: "petit", en: "small; short (f: petite)", ex: "Le chat est petit.", exEn: "The cat is small." },
        { fr: "sympa", en: "nice; friendly", ex: "Ta sœur est sympa !", exEn: "Your sister is nice!" },
        { fr: "drôle", en: "funny", ex: "Hugo est très drôle.", exEn: "Hugo is very funny." }
      ],
      phrases: [
        { fr: "J'ai un frère et une sœur.", en: "I have a brother and a sister." },
        { fr: "Tu as des frères et sœurs ?", en: "Do you have any brothers and sisters?" },
        { fr: "Voici ma mère.", en: "This is my mother." },
        { fr: "C'est qui ?", en: "Who's that?" },
        { fr: "Elle s'appelle comment ?", en: "What's her name?" },
        { fr: "Il a quel âge ?", en: "How old is he?" },
        { fr: "Il a vingt ans.", en: "He's twenty." },
        { fr: "Voici ta chambre.", en: "Here's your room." },
        { fr: "Fais comme chez toi !", en: "Make yourself at home!" }
      ],
      grammar: [
        {
          title: "Le verbe avoir",
          titleEn: "The verb avoir (to have)",
          explain: "<b>Avoir</b> means 'to have'. Like <i>être</i>, it is irregular. Before a vowel, <b>je</b> becomes <b>j'</b>: <i>j'ai</i>. French uses avoir to give your age: <i>J'ai vingt ans</i> = I'm twenty (literally 'I have twenty years'). It is also used in <i>avoir faim</i> (to be hungry).",
          table: [
            ["j'", "ai", "I have"],
            ["tu", "as", "you have"],
            ["il / elle / on", "a", "he / she has; we have (on)"],
            ["nous", "avons", "we have"],
            ["vous", "avez", "you have"],
            ["ils / elles", "ont", "they have"]
          ],
          examples: [
            { fr: "J'ai un frère et une sœur.", en: "I have a brother and a sister." },
            { fr: "Camille a un chat.", en: "Camille has a cat." },
            { fr: "Hugo a vingt ans.", en: "Hugo is twenty." },
            { fr: "Vous avez des enfants ?", en: "Do you have children?" }
          ],
          drills: [
            { q: "Moi, ___ un chat et un chien.", a: "j'ai", options: ["j'ai", "je suis", "tu as"], en: "I have a cat and a dog." },
            { q: "Tu ___ un chien ?", a: "as", options: ["as", "a", "avez"], en: "Do you have a dog?" },
            { q: "Camille ___ un petit appartement.", a: "a", options: ["a", "as", "ont"], en: "Camille has a small flat." },
            { q: "Nous ___ deux chambres.", a: "avons", options: ["avons", "avez", "ont"], en: "We have two bedrooms." },
            { q: "Vous ___ des enfants, madame ?", a: "avez", options: ["avez", "avons", "a"], en: "Do you have children, madam?" },
            { q: "Mes parents ___ un grand chien.", a: "ont", options: ["ont", "sont", "a"], en: "My parents have a big dog." },
            { q: "Hugo ___ vingt ans.", a: "a", options: ["a", "est", "as"], en: "Hugo is twenty." },
            { q: "Elles ___ un chat.", a: "ont", options: ["ont", "a", "avons"], en: "They have a cat." },
            { q: "Tu ___ quel âge ?", a: "as", options: ["as", "es", "a"], en: "How old are you?" },
            { q: "Il ___ grand et sympa.", a: "est", options: ["est", "a", "ont"], en: "He is tall and nice." }
          ]
        },
        {
          title: "Mon, ma, mes…",
          titleEn: "Possessives: my, your, his/her",
          explain: "Possessives agree with the thing owned, not with the owner. Use <b>mon / ton / son</b> with masculine nouns, <b>ma / ta / sa</b> with feminine nouns and <b>mes / tes / ses</b> with plural nouns. <b>Son, sa, ses</b> mean both 'his' and 'her': <i>sa mère</i> = his mother <i>or</i> her mother. Before a feminine noun starting with a vowel, use <b>mon / ton / son</b>: <i>mon amie</i>.",
          table: [
            ["my", "mon frère / ma sœur", "mes parents"],
            ["your (tu)", "ton frère / ta sœur", "tes parents"],
            ["his / her", "son frère / sa sœur", "ses parents"]
          ],
          examples: [
            { fr: "Voici ma mère et mon père.", en: "Here are my mother and my father." },
            { fr: "Hugo est son frère.", en: "Hugo is her brother." },
            { fr: "Ta chambre est petite, mais sympa.", en: "Your bedroom is small, but nice." },
            { fr: "Mon amie Léa est à Lyon.", en: "My friend Léa is in Lyon." }
          ],
          drills: [
            { q: "Voici ___ mère.", a: "ma", options: ["ma", "mon", "mes"], en: "Here is my mother." },
            { q: "___ père est grand.", a: "Mon", options: ["Mon", "Ma", "Mes"], en: "My father is tall." },
            { q: "Voici ___ parents.", a: "mes", options: ["mes", "ma", "mon"], en: "Here are my parents." },
            { q: "Camille, ___ appartement est super !", a: "ton", options: ["ton", "ta", "tes"], en: "Camille, your flat is great!" },
            { q: "Hugo, ___ chambre est petite !", a: "ta", options: ["ta", "ton", "tes"], en: "Hugo, your bedroom is small!" },
            { q: "Hugo, ___ parents sont sympas !", a: "tes", options: ["tes", "ton", "ta"], en: "Hugo, your parents are nice!" },
            { q: "Camille a un chat. ___ chat s'appelle Moustache.", a: "Son", options: ["Son", "Sa", "Ses"], en: "Camille has a cat. Her cat is called Moustache." },
            { q: "Hugo est grand, mais ___ sœur est petite.", a: "sa", options: ["sa", "son", "ses"], en: "Hugo is tall, but his sister is short." },
            { q: "Mon ami a deux chiens. ___ chiens sont très grands.", a: "Ses", options: ["Ses", "Son", "Sa"], en: "My friend has two dogs. His dogs are very big." },
            { q: "Léa est ___ amie.", a: "mon", options: ["mon", "ma", "mes"], en: "Léa is my friend." }
          ]
        }
      ],
      dialogue: {
        title: "Les photos de famille",
        setting: "Camille shows you around her flat and stops in front of the family photos on the wall.",
        lines: [
          { who: "Camille", fr: "Voilà l'appartement ! Fais comme chez toi.", en: "Here's the flat! Make yourself at home." },
          { who: "you", fr: "Merci ! Il est très sympa, ton appartement.", en: "Thanks! Your flat is really nice.", wrong: ["Merci ! Ta appartement est sympa.", "Une table pour deux, s'il vous plaît."] },
          { who: "Camille", fr: "Merci ! Et voici ta chambre. Elle est petite.", en: "Thanks! And here's your room. It's small." },
          { who: "you", fr: "Elle est super ! C'est qui, sur la photo ?", en: "It's great! Who's that in the photo?", wrong: ["Je voudrais un café, s'il vous plaît.", "Au revoir, Camille !"] },
          { who: "Camille", fr: "C'est ma famille. Voici mon père et ma mère.", en: "It's my family. Here are my father and my mother." },
          { who: "you", fr: "Ton père est grand ! Il s'appelle comment ?", en: "Your father is tall! What's his name?", wrong: ["Ta père s'appelle comment ?", "Oui, j'ai un chien."] },
          { who: "Camille", fr: "Il s'appelle Paul. Et ma mère, c'est Anne.", en: "His name is Paul. And my mother is Anne." },
          { who: "you", fr: "Et le petit, là, c'est Hugo ?", en: "And the little one there, is that Hugo?", wrong: ["Merci, au revoir !", "Je voudrais une crêpe, s'il vous plaît."] },
          { who: "Camille", fr: "Oui ! Il a cinq ans sur la photo.", en: "Yes! He's five in the photo." },
          { who: "Hugo", fr: "Eh ! C'est ma photo ? Salut, tout le monde !", en: "Hey! Is that my photo? Hi, everyone!" },
          { who: "you", fr: "Salut, Hugo ! Tu as quel âge maintenant ?", en: "Hi, Hugo! How old are you now?", wrong: ["Salut, Hugo ! Tu es quel âge ?", "Bonsoir, madame !"] },
          { who: "Hugo", fr: "J'ai vingt ans. Et j'ai faim !", en: "I'm twenty. And I'm hungry!" },
          { who: "you", fr: "Moi aussi, j'ai faim !", en: "Me too, I'm hungry!", wrong: ["Moi aussi, je suis faim !", "Non, merci, c'est tout."] },
          { who: "Camille", fr: "Les croissants sont dans la cuisine !", en: "The croissants are in the kitchen!" }
        ],
        questions: [
          { q: "Comment s'appelle le père de Camille ?", qEn: "What is Camille's father's name?", options: ["Hugo", "Paul", "Karim"], a: 1 },
          { q: "Hugo a quel âge ?", qEn: "How old is Hugo?", options: ["Cinq ans", "Douze ans", "Vingt ans"], a: 2 },
          { q: "Où sont les croissants ?", qEn: "Where are the croissants?", options: ["Dans la cuisine", "Dans la chambre", "Au café"], a: 0 }
        ]
      },
      reading: {
        title: "Ma famille, par Hugo",
        text: "Salut ! Je m'appelle Hugo et j'ai vingt ans. Je suis étudiant. Ma sœur, c'est Camille. Elle a un appartement dans le Marais, avec son chat, Moustache. L'appartement est petit, mais il est très sympa. Mes parents, Paul et Anne, ont une maison à Versailles. Mon père est grand et très drôle. Ma mère est petite et elle a un grand chien, Max. Et moi ? Moi, j'ai toujours faim !",
        en: "Hi! My name is Hugo and I'm twenty. I'm a student. My sister is Camille. She has a flat in the Marais, with her cat, Moustache. The flat is small, but it's very nice. My parents, Paul and Anne, have a house in Versailles. My father is tall and very funny. My mother is short and she has a big dog, Max. And me? Me, I'm always hungry!",
        glossary: {
          "j'ai vingt ans": "I'm twenty (years old)",
          "ma sœur": "my sister",
          "un appartement": "a flat",
          "son chat": "her cat",
          "mais": "but",
          "sympa": "nice",
          "mes parents": "my parents",
          "ont": "have (avoir)",
          "une maison": "a house",
          "mon père": "my father",
          "drôle": "funny",
          "ma mère": "my mother",
          "petite": "short; small (f)",
          "un grand chien": "a big dog",
          "toujours": "always",
          "faim": "hunger (avoir faim = to be hungry)"
        },
        questions: [
          { q: "Qui est Moustache ?", qEn: "Who is Moustache?", options: ["Le chien de Camille", "Le chat de Camille", "Le père de Hugo"], a: 1 },
          { q: "Où est la maison des parents ?", qEn: "Where is the parents' house?", options: ["À Versailles", "Dans le Marais", "À Lyon"], a: 0 },
          { q: "Le père de Hugo est…", qEn: "Hugo's father is…", options: ["petit et sympa", "étudiant", "grand et très drôle"], a: 2 },
          { q: "Comment s'appelle le chien ?", qEn: "What is the dog called?", options: ["Paul", "Max", "Moustache"], a: 1 }
        ]
      },
      postcard: {
        title: "Le Marais",
        fact: "The Marais is one of the oldest districts of Paris, full of grand 17th-century mansions called hôtels particuliers. At its heart lies the Place des Vosges, inaugurated in 1612: it is the oldest planned square in Paris.",
        factFr: "La place des Vosges est dans le Marais."
      }
    },
    {
      id: "a1u4",
      title: "Au musée du Louvre",
      titleEn: "At the Louvre",
      topic: "Likes & dislikes, art & everyday activities",
      place: "Musée du Louvre, Paris",
      icon: "🎨",
      scene: "It's Saturday, Camille's day off, and she takes you to the Louvre, the most visited museum in the world. Between the paintings and the statues, you talk about what you love, and what you really don't.",
      goals: [
        "Say what you like, love and hate",
        "Talk about everyday activities with regular -er verbs",
        "Make sentences negative with ne … pas"
      ],
      vocab: [
        { fr: "aimer", en: "to like; to love", ex: "J'aime le café.", exEn: "I like coffee." },
        { fr: "adorer", en: "to love; to adore", ex: "J'adore les crêpes !", exEn: "I love crêpes!" },
        { fr: "détester", en: "to hate", ex: "Hugo déteste les musées.", exEn: "Hugo hates museums." },
        { fr: "parler", en: "to speak; to talk", ex: "Tu parles anglais ?", exEn: "Do you speak English?" },
        { fr: "regarder", en: "to look at; to watch", ex: "On regarde la Joconde.", exEn: "We're looking at the Mona Lisa." },
        { fr: "visiter", en: "to visit (a place)", ex: "Nous visitons le Louvre.", exEn: "We're visiting the Louvre." },
        { fr: "écouter", en: "to listen to; to listen", ex: "J'écoute la radio.", exEn: "I'm listening to the radio." },
        { fr: "travailler", en: "to work", ex: "Camille travaille à Paris.", exEn: "Camille works in Paris." },
        { fr: "manger", en: "to eat", ex: "Hugo mange un sandwich.", exEn: "Hugo is eating a sandwich." },
        { fr: "le musée", en: "museum", g: "m", ex: "Le musée est immense.", exEn: "The museum is huge." },
        { fr: "le tableau", en: "painting; picture", g: "m", ex: "Le tableau est célèbre.", exEn: "The painting is famous." },
        { fr: "la peinture", en: "painting (the art); paint", g: "f", ex: "Camille adore la peinture.", exEn: "Camille loves painting." },
        { fr: "la statue", en: "statue", g: "f", ex: "La statue est très grande.", exEn: "The statue is very big." },
        { fr: "l'art", en: "art", g: "m", ex: "J'aime l'art moderne.", exEn: "I like modern art." },
        { fr: "la musique", en: "music", g: "f", ex: "Tu aimes la musique ?", exEn: "Do you like music?" },
        { fr: "le sport", en: "sport; sports", g: "m", ex: "Je déteste le sport !", exEn: "I hate sport!" },
        { fr: "le football", en: "football; soccer", g: "m", ex: "Hugo adore le football.", exEn: "Hugo loves football." },
        { fr: "le cinéma", en: "cinema; the movies", g: "m", ex: "On va au cinéma ?", exEn: "Shall we go to the cinema?" },
        { fr: "célèbre", en: "famous", ex: "La Joconde est très célèbre.", exEn: "The Mona Lisa is very famous." },
        { fr: "beaucoup", en: "a lot; very much", ex: "J'aime beaucoup le Louvre.", exEn: "I really like the Louvre." }
      ],
      phrases: [
        { fr: "J'adore ça !", en: "I love it!" },
        { fr: "Je n'aime pas ça.", en: "I don't like that." },
        { fr: "Tu aimes l'art ?", en: "Do you like art?" },
        { fr: "Moi aussi !", en: "Me too!" },
        { fr: "Moi non plus.", en: "Me neither." },
        { fr: "C'est magnifique !", en: "It's magnificent!" },
        { fr: "C'est nul !", en: "It's rubbish!" },
        { fr: "Pas du tout !", en: "Not at all!" },
        { fr: "Je ne comprends pas.", en: "I don't understand." },
        { fr: "Vous parlez anglais ?", en: "Do you speak English?" }
      ],
      grammar: [
        {
          title: "Les verbes en -er",
          titleEn: "Regular -er verbs in the present",
          explain: "Most French verbs end in <b>-er</b> and follow the same pattern. Remove <b>-er</b> to get the stem (<i>parl-</i>), then add the endings <b>-e, -es, -e, -ons, -ez, -ent</b>. The endings <i>-e, -es</i> and <i>-ent</i> are silent, so <i>je parle, tu parles</i> and <i>ils parlent</i> all sound the same! The French present means both 'I speak' and 'I am speaking'.",
          table: [
            ["je", "parle", "I speak"],
            ["tu", "parles", "you speak"],
            ["il / elle / on", "parle", "he / she speaks; we speak (on)"],
            ["nous", "parlons", "we speak"],
            ["vous", "parlez", "you speak"],
            ["ils / elles", "parlent", "they speak"]
          ],
          examples: [
            { fr: "Je regarde la Joconde.", en: "I'm looking at the Mona Lisa." },
            { fr: "Camille travaille à Paris.", en: "Camille works in Paris." },
            { fr: "Nous visitons le Louvre.", en: "We're visiting the Louvre." },
            { fr: "Vous parlez anglais ?", en: "Do you speak English?" }
          ],
          drills: [
            { q: "Je ___ français.", a: "parle", options: ["parle", "parles", "parlons"], en: "I speak French." },
            { q: "Tu ___ la Joconde ?", a: "regardes", options: ["regardes", "regarde", "regardez"], en: "Are you looking at the Mona Lisa?" },
            { q: "Camille ___ à Paris.", a: "travaille", options: ["travaille", "travailles", "travaillent"], en: "Camille works in Paris." },
            { q: "Nous ___ le Louvre.", a: "visitons", options: ["visitons", "visitez", "visite"], en: "We're visiting the Louvre." },
            { q: "Vous ___ anglais, monsieur ?", a: "parlez", options: ["parlez", "parlons", "parle"], en: "Do you speak English, sir?" },
            { q: "Hugo et Camille ___ la musique.", a: "écoutent", options: ["écoutent", "écoute", "écoutons"], en: "Hugo and Camille are listening to the music." },
            { q: "Hugo ___ un sandwich.", a: "mange", options: ["mange", "manges", "mangent"], en: "Hugo is eating a sandwich." },
            { q: "Ils ___ un tableau célèbre.", a: "regardent", options: ["regardent", "regardons", "regarde"], en: "They're looking at a famous painting." },
            { q: "On ___ le musée ?", a: "visite", options: ["visite", "visitons", "visites"], en: "Shall we visit the museum?" },
            { q: "Tu ___ beaucoup, Camille !", a: "travailles", options: ["travailles", "travaille", "travaillez"], en: "You work a lot, Camille!" }
          ]
        },
        {
          title: "J'aime… / Je n'aime pas…",
          titleEn: "Likes and dislikes; negation with ne … pas",
          explain: "After <b>aimer</b>, <b>adorer</b> and <b>détester</b>, French uses the definite article (<i>le, la, l', les</i>) where English uses none: <i>J'aime <b>le</b> café</i> = I like coffee. To make a verb negative, put <b>ne</b> before it and <b>pas</b> after it. <b>Ne</b> becomes <b>n'</b> before a vowel: <i>Je n'aime pas le sport.</i>",
          table: [
            ["J'aime le football.", "I like football."],
            ["J'adore la peinture.", "I love painting."],
            ["Je déteste les musées.", "I hate museums."],
            ["Je ne parle pas italien.", "I don't speak Italian."],
            ["Il n'aime pas l'art.", "He doesn't like art."]
          ],
          examples: [
            { fr: "Hugo adore le football.", en: "Hugo loves football." },
            { fr: "Camille n'aime pas le sport.", en: "Camille doesn't like sport." },
            { fr: "Je ne travaille pas aujourd'hui.", en: "I'm not working today." }
          ],
          drills: [
            { q: "J'aime ___ musique.", a: "la", options: ["la", "une", "de"], en: "I like music." },
            { q: "Hugo adore ___ football.", a: "le", options: ["le", "un", "la"], en: "Hugo loves football." },
            { q: "Je déteste ___ sport.", a: "le", options: ["le", "du", "un"], en: "I hate sport." },
            { q: "Camille adore ___ croissants.", a: "les", options: ["les", "des", "la"], en: "Camille loves croissants." },
            { q: "Je ___ parle pas italien.", a: "ne", options: ["ne", "n'", "pas"], en: "I don't speak Italian." },
            { q: "Hugo ne travaille ___ aujourd'hui.", a: "pas", options: ["pas", "ne", "non"], en: "Hugo isn't working today." },
            { q: "Camille ___ regarde pas la télé.", a: "ne", options: ["ne", "n'", "pas"], en: "Camille doesn't watch TV." },
            { q: "Nous ne visitons ___ le musée.", a: "pas", options: ["pas", "ne", "non"], en: "We're not visiting the museum." },
            { q: "Vous ___ parlez pas anglais ?", a: "ne", options: ["ne", "pas", "non"], en: "You don't speak English?" },
            { q: "Je n'aime pas ___ statues.", a: "les", options: ["les", "des", "une"], en: "I don't like statues." }
          ]
        }
      ],
      dialogue: {
        title: "Devant la Joconde",
        setting: "In a crowded room of the Louvre, you and Camille finally reach the Mona Lisa.",
        lines: [
          { who: "Camille", fr: "Voilà la Joconde ! Tu aimes ?", en: "Here's the Mona Lisa! Do you like it?" },
          { who: "you", fr: "Oui, j'adore ! Mais elle est petite !", en: "Yes, I love it! But it's small!", wrong: ["Je voudrais l'addition, s'il vous plaît.", "Bonsoir, je m'appelle Hugo."] },
          { who: "Camille", fr: "Oui ! Et tout le monde regarde la Joconde !", en: "Yes! And everyone is looking at the Mona Lisa!" },
          { who: "you", fr: "Tu aimes la peinture, Camille ?", en: "Do you like painting, Camille?", wrong: ["Tu aimes peinture, Camille ?", "Tu as quel âge, Camille ?"] },
          { who: "Camille", fr: "J'adore la peinture ! Je suis graphiste, tu sais.", en: "I love painting! I'm a graphic designer, you know." },
          { who: "Camille", fr: "Et toi ? Tu aimes l'art moderne ?", en: "And you? Do you like modern art?" },
          { who: "you", fr: "Non, je n'aime pas l'art moderne.", en: "No, I don't like modern art.", wrong: ["Non, je aime pas l'art moderne.", "Oui, une table pour deux."] },
          { who: "Camille", fr: "Ah bon ? Moi, j'adore ça !", en: "Really? I love it!" },
          { who: "you", fr: "Et Hugo ? Il aime les musées ?", en: "And Hugo? Does he like museums?", wrong: ["Et Hugo ? Il aime musées ?", "Merci, au revoir, madame !"] },
          { who: "Camille", fr: "Non, il déteste les musées ! Il préfère le football.", en: "No, he hates museums! He prefers football." },
          { who: "you", fr: "Moi aussi, j'aime beaucoup le football !", en: "Me too, I really like football!", wrong: ["Ça fait combien, s'il vous plaît ?", "Bonne nuit, Camille !"] },
          { who: "Camille", fr: "Bon, on mange au café du musée ?", en: "Right, shall we eat at the museum café?" },
          { who: "you", fr: "Oui, bonne idée ! J'ai faim.", en: "Yes, good idea! I'm hungry.", wrong: ["Je suis de Londres.", "Au revoir, monsieur !"] }
        ],
        questions: [
          { q: "Camille aime la peinture ?", qEn: "Does Camille like painting?", options: ["Non, pas du tout", "Oui, elle adore ça", "Elle déteste ça"], a: 1 },
          { q: "Qui déteste les musées ?", qEn: "Who hates museums?", options: ["Hugo", "Camille", "Karim"], a: 0 },
          { q: "Ils mangent où ?", qEn: "Where do they eat?", options: ["À la gare", "Dans l'appartement", "Au café du musée"], a: 2 }
        ]
      },
      reading: {
        title: "Le samedi de Camille",
        text: "Camille est graphiste. Elle travaille beaucoup, mais le samedi, elle ne travaille pas. Elle visite un musée. Elle adore le Louvre : elle regarde les tableaux et les statues pendant des heures. Hugo, son frère, n'aime pas les musées. Il déteste ça ! Le samedi, il regarde le football à la télé et il mange des chips. Camille et Hugo sont très différents, mais ils adorent le cinéma.",
        en: "Camille is a graphic designer. She works a lot, but on Saturdays she doesn't work. She visits a museum. She loves the Louvre: she looks at the paintings and the statues for hours. Hugo, her brother, doesn't like museums. He hates that! On Saturdays, he watches football on TV and eats crisps. Camille and Hugo are very different, but they love the cinema.",
        glossary: {
          "travaille": "works (travailler)",
          "beaucoup": "a lot",
          "le samedi": "on Saturdays",
          "ne travaille pas": "doesn't work",
          "visite": "visits (visiter)",
          "regarde": "looks at; watches (regarder)",
          "les tableaux": "the paintings",
          "pendant des heures": "for hours",
          "n'aime pas": "doesn't like",
          "déteste": "hates (détester)",
          "à la télé": "on TV",
          "mange": "eats (manger)",
          "des chips": "crisps; potato chips",
          "différents": "different",
          "adorent": "love (adorer)"
        },
        questions: [
          { q: "Camille travaille le samedi ?", qEn: "Does Camille work on Saturdays?", options: ["Oui, beaucoup", "Non, elle ne travaille pas", "Oui, au Louvre"], a: 1 },
          { q: "Le samedi, Hugo regarde…", qEn: "On Saturdays, Hugo watches…", options: ["les tableaux", "les statues", "le football à la télé"], a: 2 },
          { q: "Camille et Hugo adorent…", qEn: "Camille and Hugo love…", options: ["le cinéma", "les musées", "le sport"], a: 0 }
        ]
      },
      postcard: {
        title: "Le Louvre",
        fact: "The Louvre is the most visited museum in the world, with around 9 million visitors a year. It was a royal palace before it opened as a museum in 1793, and its famous glass pyramid, designed by the architect I. M. Pei, was inaugurated in 1989.",
        factFr: "Le Louvre est le musée le plus visité du monde."
      }
    },
    {
      id: "a1u5",
      title: "Dans le métro",
      titleEn: "On the metro",
      topic: "Places in the city & directions",
      place: "Le métro, Paris",
      icon: "🚇",
      scene: "Camille is at work today, so you explore Paris on your own. You buy a metro ticket, study the map and ask strangers for directions. Don't worry: most Parisians are happy to help if you start with a polite 'Bonjour'.",
      goals: [
        "Name places in the city and say where you're going",
        "Ask for and understand simple directions",
        "Ask questions with où, comment, quand and est-ce que"
      ],
      vocab: [
        { fr: "le métro", en: "metro; underground; subway", g: "m", ex: "Le métro est rapide.", exEn: "The metro is fast." },
        { fr: "la station", en: "station (metro)", g: "f", ex: "La station est à gauche.", exEn: "The station is on the left." },
        { fr: "le ticket", en: "ticket", g: "m", ex: "Un ticket, s'il vous plaît.", exEn: "A ticket, please." },
        { fr: "le plan", en: "map (of a town or network)", g: "m", ex: "Tu as un plan du métro ?", exEn: "Do you have a metro map?" },
        { fr: "la sortie", en: "exit; way out", g: "f", ex: "Où est la sortie ?", exEn: "Where is the exit?" },
        { fr: "la rue", en: "street", g: "f", ex: "La rue est très longue.", exEn: "The street is very long." },
        { fr: "à gauche", en: "on the left; left", ex: "Tournez à gauche.", exEn: "Turn left." },
        { fr: "à droite", en: "on the right; right", ex: "La gare est à droite.", exEn: "The station is on the right." },
        { fr: "tout droit", en: "straight on; straight ahead", ex: "Allez tout droit.", exEn: "Go straight on." },
        { fr: "près de", en: "near; close to", ex: "Le parc est près de la gare.", exEn: "The park is near the station." },
        { fr: "loin de", en: "far from", ex: "Le Louvre est loin d'ici ?", exEn: "Is the Louvre far from here?" },
        { fr: "ici", en: "here", ex: "Camille est ici !", exEn: "Camille is here!" },
        { fr: "là-bas", en: "over there", ex: "Le pont est là-bas.", exEn: "The bridge is over there." },
        { fr: "la place", en: "square (in a town)", g: "f", ex: "La place de la Concorde est immense.", exEn: "The Place de la Concorde is huge." },
        { fr: "le pont", en: "bridge", g: "m", ex: "On traverse le pont.", exEn: "We cross the bridge." },
        { fr: "l'église", en: "church", g: "f", ex: "L'église est sur la place.", exEn: "The church is on the square." },
        { fr: "la banque", en: "bank", g: "f", ex: "La banque est fermée.", exEn: "The bank is closed." },
        { fr: "la pharmacie", en: "pharmacy; chemist's", g: "f", ex: "Il y a une pharmacie ici ?", exEn: "Is there a pharmacy here?" },
        { fr: "le parc", en: "park", g: "m", ex: "On va au parc ?", exEn: "Shall we go to the park?" },
        { fr: "l'hôtel", en: "hotel", g: "m", ex: "Mon hôtel est dans le Marais.", exEn: "My hotel is in the Marais." }
      ],
      phrases: [
        { fr: "Excusez-moi, où est la station de métro ?", en: "Excuse me, where is the metro station?" },
        { fr: "C'est loin ?", en: "Is it far?" },
        { fr: "C'est à cinq minutes à pied.", en: "It's a five-minute walk." },
        { fr: "Tournez à gauche.", en: "Turn left." },
        { fr: "Continuez tout droit.", en: "Keep going straight on." },
        { fr: "C'est par là.", en: "It's this way." },
        { fr: "Je cherche le Louvre.", en: "I'm looking for the Louvre." },
        { fr: "Il y a un café près d'ici ?", en: "Is there a café near here?" },
        { fr: "Vous pouvez répéter, s'il vous plaît ?", en: "Can you repeat that, please?" }
      ],
      grammar: [
        {
          title: "Aller + à",
          titleEn: "aller (to go) + au, à la, à l', aux",
          explain: "<b>Aller</b> means 'to go'. It ends in -er, but it is completely irregular. To say where you are going, use <b>à</b>, which joins with <i>le</i> and <i>les</i>: <b>à + le = au</b> and <b>à + les = aux</b>. <b>À la</b> and <b>à l'</b> don't change. With the name of a city, just use <b>à</b>: <i>Je vais à Lyon.</i>",
          table: [
            ["je", "vais", "I go"],
            ["tu", "vas", "you go"],
            ["il / elle / on", "va", "he / she goes; we go (on)"],
            ["nous", "allons", "we go"],
            ["vous", "allez", "you go"],
            ["ils / elles", "vont", "they go"],
            ["à + le parc", "au parc", "to the park"],
            ["à + la gare", "à la gare", "to the station"],
            ["à + l'hôtel", "à l'hôtel", "to the hotel"],
            ["à + les toilettes", "aux toilettes", "to the toilets"]
          ],
          examples: [
            { fr: "Je vais au musée.", en: "I'm going to the museum." },
            { fr: "Camille va à la banque.", en: "Camille is going to the bank." },
            { fr: "On va à l'hôtel ?", en: "Shall we go to the hotel?" },
            { fr: "Ils vont aux Tuileries.", en: "They're going to the Tuileries Garden." }
          ],
          drills: [
            { q: "Je ___ au parc.", a: "vais", options: ["vais", "vas", "va"], en: "I'm going to the park." },
            { q: "Tu ___ où ?", a: "vas", options: ["vas", "va", "allez"], en: "Where are you going?" },
            { q: "Camille ___ à la banque.", a: "va", options: ["va", "vais", "vont"], en: "Camille is going to the bank." },
            { q: "Nous ___ au Louvre.", a: "allons", options: ["allons", "allez", "vont"], en: "We're going to the Louvre." },
            { q: "Vous ___ à la gare, madame ?", a: "allez", options: ["allez", "allons", "vas"], en: "Are you going to the station, madam?" },
            { q: "Hugo et Karim ___ au café.", a: "vont", options: ["vont", "va", "allons"], en: "Hugo and Karim are going to the café." },
            { q: "Je vais ___ musée d'Orsay.", a: "au", options: ["au", "à la", "à le"], en: "I'm going to the Musée d'Orsay." },
            { q: "On va ___ pharmacie.", a: "à la", options: ["à la", "au", "aux"], en: "We're going to the pharmacy." },
            { q: "Elle va ___ toilettes.", a: "aux", options: ["aux", "au", "à la"], en: "She's going to the toilets." },
            { q: "Ils vont ___ Marseille.", a: "à", options: ["à", "au", "à la"], en: "They're going to Marseille." }
          ]
        },
        {
          title: "Il y a… et les questions",
          titleEn: "il y a and asking questions",
          explain: "<b>Il y a</b> means both 'there is' and 'there are': <i>Il y a un café ici.</i> To ask a yes/no question, just raise your voice at the end, or start with <b>est-ce que</b> (<b>est-ce qu'</b> before a vowel). To ask for information, use a question word: <b>où</b> (where), <b>comment</b> (how), <b>quand</b> (when). In everyday speech, the question word often goes at the end: <i>Tu vas où ?</i>",
          table: [
            ["où", "where", "Où est la gare ?"],
            ["comment", "how", "Comment est-ce qu'on va au Louvre ?"],
            ["quand", "when", "Tu vas au Louvre quand ?"],
            ["est-ce que", "turns a sentence into a question", "Est-ce que c'est loin ?"],
            ["il y a", "there is / there are", "Il y a deux parcs ici."]
          ],
          examples: [
            { fr: "Est-ce qu'il y a une pharmacie près d'ici ?", en: "Is there a pharmacy near here?" },
            { fr: "Où est la sortie ?", en: "Where is the exit?" },
            { fr: "Quand est-ce que tu vas à Lyon ?", en: "When are you going to Lyon?" }
          ],
          drills: [
            { q: "___ est la station de métro ?", a: "Où", options: ["Où", "Quand", "Comment"], en: "Where is the metro station?" },
            { q: "___ un café près d'ici ?", a: "Il y a", options: ["Il y a", "Il est", "Il va"], en: "Is there a café near here?" },
            { q: "___ tu vas au parc ?", a: "Est-ce que", options: ["Est-ce que", "Où est", "Il y a"], en: "Are you going to the park?" },
            { q: "Dans le Marais, ___ beaucoup de cafés.", a: "il y a", options: ["il y a", "il est", "ils sont"], en: "In the Marais, there are lots of cafés." },
            { q: "Tu vas au Louvre ___ ? — Demain.", a: "quand", options: ["quand", "où", "comment"], en: "When are you going to the Louvre? — Tomorrow." },
            { q: "___ est-ce qu'on va à la gare ? — En métro.", a: "Comment", options: ["Comment", "Quand", "Où"], en: "How do we get to the station? — By metro." },
            { q: "Est-ce ___ Camille est à la maison ?", a: "que", options: ["que", "qu'", "où"], en: "Is Camille at home?" },
            { q: "Pardon, madame, ___ sont les toilettes ?", a: "où", options: ["où", "quand", "comment"], en: "Excuse me, madam, where are the toilets?" },
            { q: "___ ça va, Hugo ?", a: "Comment", options: ["Comment", "Où", "Quand"], en: "How are you, Hugo?" },
            { q: "Où ___ la sortie, s'il vous plaît ?", a: "est", options: ["est", "sont", "a"], en: "Where is the exit, please?" }
          ]
        }
      ],
      dialogue: {
        title: "Pardon, madame…",
        setting: "Near Châtelet, you're looking for the Pont Neuf, so you stop a woman in the street.",
        lines: [
          { who: "you", fr: "Pardon, madame. Où est le Pont Neuf, s'il vous plaît ?", en: "Excuse me, madam. Where is the Pont Neuf, please?", wrong: ["Au revoir, madame. Bonne nuit !", "Je voudrais un chocolat chaud."] },
          { who: "La passante", fr: "Le Pont Neuf ? Ce n'est pas loin.", en: "The Pont Neuf? It's not far." },
          { who: "you", fr: "Je vais à pied, alors. C'est par où ?", en: "I'll walk, then. Which way is it?", wrong: ["Est-ce que vous avez un chat ?", "Je déteste le football, madame."] },
          { who: "La passante", fr: "Allez tout droit, et après, à droite.", en: "Go straight on, and then right." },
          { who: "La passante", fr: "Le pont est là-bas, après la pharmacie.", en: "The bridge is over there, after the pharmacy." },
          { who: "you", fr: "Tout droit, et après à droite. C'est ça ?", en: "Straight on, and then right. Is that right?", wrong: ["Non, je n'aime pas les ponts.", "Vous allez au café, madame ?"] },
          { who: "La passante", fr: "Oui, c'est ça. Vous êtes touriste ?", en: "Yes, that's right. Are you a tourist?" },
          { who: "you", fr: "Oui, je suis à Paris pour deux semaines.", en: "Yes, I'm in Paris for two weeks.", wrong: ["Oui, je vais touriste.", "Non, merci, c'est tout."] },
          { who: "La passante", fr: "Super ! Et après, vous allez où ?", en: "Great! And afterwards, where are you going?" },
          { who: "you", fr: "Je vais au musée d'Orsay. Est-ce que c'est loin ?", en: "I'm going to the Musée d'Orsay. Is it far?", wrong: ["Je vais à le musée d'Orsay.", "Je m'appelle Orsay. Et vous ?"] },
          { who: "La passante", fr: "Non, c'est à quinze minutes à pied.", en: "No, it's fifteen minutes on foot." },
          { who: "you", fr: "Merci beaucoup, madame ! Bonne journée !", en: "Thank you very much, madam! Have a nice day!", wrong: ["Une table pour deux, s'il vous plaît.", "Salut ! Ça va, toi ?"] },
          { who: "La passante", fr: "De rien ! Bonne visite !", en: "You're welcome! Enjoy your visit!" }
        ],
        questions: [
          { q: "Qu'est-ce que tu cherches ?", qEn: "What are you looking for?", options: ["Le Louvre", "Le Pont Neuf", "La gare"], a: 1 },
          { q: "Le pont est après…", qEn: "The bridge is after…", options: ["la pharmacie", "la banque", "l'église"], a: 0 },
          { q: "Le musée d'Orsay est à combien de minutes à pied ?", qEn: "How many minutes' walk away is the Musée d'Orsay?", options: ["Cinq", "Douze", "Quinze"], a: 2 }
        ]
      },
      reading: {
        title: "Un message de Camille",
        text: "Salut ! Ce soir, on va au restaurant avec Hugo. Le restaurant est dans la rue des Rosiers, dans le Marais. C'est facile : tu vas à la station Saint-Paul en métro, sur la ligne 1. À la sortie, tu tournes à gauche et tu continues tout droit. Le restaurant est à droite, près d'une pharmacie. C'est à cinq minutes à pied. Il y a une terrasse : on est dehors ! Tu arrives quand ? Bisous, Camille",
        en: "Hi! This evening we're going to a restaurant with Hugo. The restaurant is in the Rue des Rosiers, in the Marais. It's easy: you go to Saint-Paul station by metro, on line 1. At the exit, you turn left and you keep going straight on. The restaurant is on the right, near a pharmacy. It's a five-minute walk. There's a terrace: we'll be outside! When are you arriving? Love, Camille",
        glossary: {
          "ce soir": "this evening",
          "on va": "we're going (aller)",
          "au restaurant": "to the restaurant",
          "la rue": "the street",
          "facile": "easy",
          "tu vas": "you go (aller)",
          "en métro": "by metro",
          "la ligne": "the line",
          "la sortie": "the exit",
          "tu tournes": "you turn (tourner)",
          "à gauche": "left",
          "tout droit": "straight on",
          "à droite": "on the right",
          "près d'une pharmacie": "near a pharmacy",
          "à pied": "on foot",
          "il y a": "there is",
          "dehors": "outside",
          "quand": "when",
          "bisous": "love (literally 'kisses')"
        },
        questions: [
          { q: "Ce soir, Camille va…", qEn: "This evening, Camille is going…", options: ["au musée", "au restaurant", "à la gare"], a: 1 },
          { q: "C'est quelle station de métro ?", qEn: "Which metro station is it?", options: ["Saint-Paul", "Châtelet", "Gare du Nord"], a: 0 },
          { q: "À la sortie, tu tournes…", qEn: "At the exit, you turn…", options: ["à droite", "tout droit", "à gauche"], a: 2 },
          { q: "Le restaurant est près…", qEn: "The restaurant is near…", options: ["d'une banque", "d'une pharmacie", "d'une église"], a: 1 }
        ]
      },
      postcard: {
        title: "Le métro",
        fact: "The Paris Métro opened in 1900, during the Universal Exhibition. Many of its entrances still have the green Art Nouveau ironwork designed by Hector Guimard, and today the network has 16 lines and more than 300 stations.",
        factFr: "Le métro de Paris a plus de cent ans."
      }
    },
    {
      id: "a1u6",
      title: "Au marché de la Bastille",
      titleEn: "At the Bastille market",
      topic: "Food, prices & quantities; numbers 20–100",
      place: "Marché Bastille & Madame Morel's boulangerie, Paris",
      icon: "🥖",
      scene: "It's Sunday morning, and you go with Camille to the Bastille market, one of the biggest open-air markets in Paris. The stalls are piled high with cheese, fruit and fish. On the way home, you stop at Madame Morel's boulangerie, right below the flat.",
      goals: [
        "Buy food at a market and in a bakery",
        "Use numbers up to 100 to understand prices",
        "Talk about quantities with du, de la, des, pas de and combien"
      ],
      vocab: [
        { fr: "le pain", en: "bread", g: "m", ex: "Je voudrais du pain.", exEn: "I'd like some bread." },
        { fr: "la baguette", en: "baguette; French stick", g: "f", ex: "Une baguette, s'il vous plaît.", exEn: "A baguette, please." },
        { fr: "le fromage", en: "cheese", g: "m", ex: "La France a beaucoup de fromages.", exEn: "France has lots of cheeses." },
        { fr: "la viande", en: "meat", g: "f", ex: "Je ne mange pas de viande.", exEn: "I don't eat meat." },
        { fr: "le poisson", en: "fish", g: "m", ex: "Le vendredi, on mange du poisson.", exEn: "On Fridays, we eat fish." },
        { fr: "le poulet", en: "chicken", g: "m", ex: "Le poulet est délicieux.", exEn: "The chicken is delicious." },
        { fr: "les légumes", en: "vegetables", g: "m", ex: "J'achète des légumes au marché.", exEn: "I buy vegetables at the market." },
        { fr: "les fruits", en: "fruit", g: "m", ex: "J'adore les fruits.", exEn: "I love fruit." },
        { fr: "la pomme", en: "apple", g: "f", ex: "Un kilo de pommes, s'il vous plaît.", exEn: "A kilo of apples, please." },
        { fr: "la tomate", en: "tomato", g: "f", ex: "Les tomates sont bonnes.", exEn: "The tomatoes are good." },
        { fr: "la fraise", en: "strawberry", g: "f", ex: "Les fraises sont délicieuses.", exEn: "The strawberries are delicious." },
        { fr: "les œufs", en: "eggs", g: "m", ex: "Une boîte de six œufs.", exEn: "A box of six eggs." },
        { fr: "le lait", en: "milk", g: "m", ex: "Tu as du lait ?", exEn: "Do you have any milk?" },
        { fr: "le kilo", en: "kilo", g: "m", ex: "Un kilo de fraises, c'est cher !", exEn: "A kilo of strawberries is expensive!" },
        { fr: "la bouteille", en: "bottle", g: "f", ex: "Une bouteille d'eau, s'il vous plaît.", exEn: "A bottle of water, please." },
        { fr: "le morceau", en: "piece", g: "m", ex: "Un morceau de fromage ?", exEn: "A piece of cheese?" },
        { fr: "le marché", en: "market", g: "m", ex: "Le marché est près de la Bastille.", exEn: "The market is near the Bastille." },
        { fr: "la boulangerie", en: "bakery", g: "f", ex: "La boulangerie est en bas.", exEn: "The bakery is downstairs." },
        { fr: "cher", en: "expensive; dear (f: chère)", ex: "Les fraises sont chères.", exEn: "The strawberries are expensive." },
        { fr: "frais", en: "fresh; cool (f: fraîche)", ex: "Le poisson est très frais.", exEn: "The fish is very fresh." }
      ],
      phrases: [
        { fr: "Vous désirez ?", en: "What would you like?; Can I help you?" },
        { fr: "Je voudrais un kilo de pommes.", en: "I'd like a kilo of apples." },
        { fr: "C'est combien, le kilo ?", en: "How much is it per kilo?" },
        { fr: "Et avec ceci ?", en: "Anything else?" },
        { fr: "Un peu de fromage, s'il vous plaît.", en: "A little cheese, please." },
        { fr: "Vous avez du fromage de chèvre ?", en: "Do you have any goat's cheese?" },
        { fr: "Je n'ai pas de monnaie.", en: "I don't have any change." },
        { fr: "Voici votre monnaie.", en: "Here's your change." },
        { fr: "C'est trop cher !", en: "It's too expensive!" }
      ],
      grammar: [
        {
          title: "Du, de la, des… et pas de",
          titleEn: "Partitive articles and pas de",
          explain: "To talk about <i>some</i> of something, French uses the partitive: <b>du</b> (masculine), <b>de la</b> (feminine), <b>de l'</b> (before a vowel) and <b>des</b> (plural). English often leaves it out: <i>Je mange du pain</i> = I eat bread. After a negative, they all become <b>de</b> (<b>d'</b> before a vowel): <i>Je n'ai pas de lait.</i> Use <b>de</b> after quantities too: <i>un kilo de pommes, une bouteille d'eau</i>.",
          table: [
            ["du", "du pain", "some bread"],
            ["de la", "de la viande", "some meat"],
            ["de l'", "de l'eau", "some water"],
            ["des", "des pommes", "some apples"],
            ["pas de / pas d'", "pas de pain, pas d'eau", "no bread, no water"],
            ["quantity + de", "un kilo de tomates", "a kilo of tomatoes"]
          ],
          examples: [
            { fr: "Je voudrais du fromage et de la viande.", en: "I'd like some cheese and some meat." },
            { fr: "Tu as des œufs ?", en: "Do you have any eggs?" },
            { fr: "Il n'y a pas de lait.", en: "There's no milk." },
            { fr: "Une bouteille d'eau, s'il vous plaît.", en: "A bottle of water, please." }
          ],
          drills: [
            { q: "Je voudrais ___ pain.", a: "du", options: ["du", "de la", "des"], en: "I'd like some bread." },
            { q: "Tu manges ___ viande ?", a: "de la", options: ["de la", "du", "des"], en: "Do you eat meat?" },
            { q: "Il y a ___ fruits au marché.", a: "des", options: ["des", "du", "de la"], en: "There's fruit at the market." },
            { q: "Camille achète ___ fromage.", a: "du", options: ["du", "de la", "des"], en: "Camille buys some cheese." },
            { q: "Je n'ai pas ___ lait.", a: "de", options: ["de", "du", "des"], en: "I don't have any milk." },
            { q: "Hugo ne mange pas ___ poisson.", a: "de", options: ["de", "du", "des"], en: "Hugo doesn't eat fish." },
            { q: "Un kilo ___ tomates, s'il vous plaît.", a: "de", options: ["de", "des", "du"], en: "A kilo of tomatoes, please." },
            { q: "Je voudrais une bouteille ___ vin.", a: "de", options: ["de", "du", "le"], en: "I'd like a bottle of wine." },
            { q: "On mange ___ poulet ce soir ?", a: "du", options: ["du", "de la", "des"], en: "Shall we have chicken tonight?" },
            { q: "Vous avez ___ fraises, madame ?", a: "des", options: ["des", "du", "de la"], en: "Do you have any strawberries, madam?" }
          ]
        },
        {
          title: "Combien ? Les nombres de 20 à 100",
          titleEn: "How much? Numbers 20–100",
          explain: "Ask <b>C'est combien ?</b> (How much is it?) or <b>Combien de…?</b> + noun (How many…? / How much…?). From 20 to 69, numbers follow a regular pattern: <i>vingt et un, vingt-deux, trente, quarante…</i> Then it gets interesting: 70 is <b>soixante-dix</b> (60 + 10), 80 is <b>quatre-vingts</b> (4 × 20) and 90 is <b>quatre-vingt-dix</b> (4 × 20 + 10). Prices are said like this: <i>3,50 €</i> = <i>trois euros cinquante</i>.",
          table: [
            ["20", "vingt"],
            ["21", "vingt et un"],
            ["22", "vingt-deux"],
            ["30", "trente"],
            ["40", "quarante"],
            ["50", "cinquante"],
            ["60", "soixante"],
            ["70", "soixante-dix"],
            ["71", "soixante et onze"],
            ["75", "soixante-quinze"],
            ["80", "quatre-vingts"],
            ["81", "quatre-vingt-un"],
            ["90", "quatre-vingt-dix"],
            ["99", "quatre-vingt-dix-neuf"],
            ["100", "cent"]
          ],
          examples: [
            { fr: "C'est combien ? — Quatre euros cinquante.", en: "How much is it? — Four euros fifty." },
            { fr: "Combien de pommes ? — Six, s'il vous plaît.", en: "How many apples? — Six, please." },
            { fr: "Ça fait vingt-sept euros.", en: "That's twenty-seven euros." }
          ],
          drills: [
            { q: "Vingt et dix font ___.", a: "trente", options: ["trente", "treize", "trois"], en: "Twenty and ten make thirty." },
            { q: "Quarante et dix font ___.", a: "cinquante", options: ["cinquante", "quinze", "soixante"], en: "Forty and ten make fifty." },
            { q: "Soixante et dix font ___.", a: "soixante-dix", options: ["soixante-dix", "soixante", "quatre-vingts"], en: "Sixty and ten make seventy." },
            { q: "Quatre-vingts et dix font ___.", a: "quatre-vingt-dix", options: ["quatre-vingt-dix", "cent", "soixante-dix"], en: "Eighty and ten make ninety." },
            { q: "Cinquante et cinquante font ___.", a: "cent", options: ["cent", "cinq", "soixante"], en: "Fifty and fifty make a hundred." },
            { q: "___ de tomates ? — Un kilo, s'il vous plaît.", a: "Combien", options: ["Combien", "Comment", "Quand"], en: "How many tomatoes? — A kilo, please." },
            { q: "C'est ___, le fromage ? — Huit euros.", a: "combien", options: ["combien", "comment", "quand"], en: "How much is the cheese? — Eight euros." },
            { q: "Vingt et un, vingt-deux, ___.", a: "vingt-trois", options: ["vingt-trois", "vingt-deux", "trente-trois"], en: "Twenty-one, twenty-two, twenty-three." },
            { q: "Soixante-dix et cinq font ___.", a: "soixante-quinze", options: ["soixante-quinze", "soixante-cinq", "quatre-vingt-cinq"], en: "Seventy and five make seventy-five." },
            { q: "Quatre-vingts et un font ___.", a: "quatre-vingt-un", options: ["quatre-vingt-un", "quatre-vingts et un", "quatre-vingt-onze"], en: "Eighty and one make eighty-one." }
          ]
        }
      ],
      dialogue: {
        title: "À la boulangerie",
        setting: "After the market, you go into Madame Morel's boulangerie, right below Camille's flat.",
        lines: [
          { who: "Madame Morel", fr: "Bonjour ! Vous êtes chez Camille, c'est ça ?", en: "Hello! You're staying at Camille's, aren't you?" },
          { who: "you", fr: "Oui, c'est ça. Bonjour, madame !", en: "Yes, that's right. Hello, madam!", wrong: ["Salut ! Ça va, toi ?", "Non, je n'ai pas de pain."] },
          { who: "Madame Morel", fr: "Bienvenue ! Qu'est-ce que vous désirez ?", en: "Welcome! What would you like?" },
          { who: "you", fr: "Je voudrais une baguette, s'il vous plaît.", en: "I'd like a baguette, please.", wrong: ["Je voudrais du baguette, s'il vous plaît.", "Je vais à la baguette."] },
          { who: "Madame Morel", fr: "Voilà. Et avec ceci ?", en: "Here you are. Anything else?" },
          { who: "you", fr: "Vous avez des croissants ?", en: "Do you have any croissants?", wrong: ["Vous avez de la croissants ?", "Oui, j'ai vingt ans."] },
          { who: "Madame Morel", fr: "Ah non, désolée, il n'y a pas de croissants.", en: "Oh no, sorry, there are no croissants." },
          { who: "Madame Morel", fr: "Mais j'ai des pains au chocolat.", en: "But I have some pains au chocolat." },
          { who: "you", fr: "Parfait ! Deux pains au chocolat, alors.", en: "Perfect! Two pains au chocolat, then.", wrong: ["Ah non, je déteste Paris !", "Combien de croissants, madame ?"] },
          { who: "Madame Morel", fr: "Alors, une baguette et deux pains au chocolat…", en: "So, one baguette and two pains au chocolat…" },
          { who: "you", fr: "Ça fait combien ?", en: "How much is that?", wrong: ["C'est où, la boulangerie ?", "Vous avez quel âge, madame ?"] },
          { who: "Madame Morel", fr: "Trois euros quarante, s'il vous plaît.", en: "Three euros forty, please." },
          { who: "you", fr: "Voilà cinq euros. Merci, madame !", en: "Here's five euros. Thank you, madam!", wrong: ["Je vais au marché, au revoir !", "Trois kilos de pommes, s'il vous plaît."] },
          { who: "Madame Morel", fr: "Merci ! Voici votre monnaie. Bonne journée !", en: "Thank you! Here's your change. Have a nice day!" }
        ],
        questions: [
          { q: "Il y a des croissants ?", qEn: "Are there any croissants?", options: ["Oui, beaucoup", "Non, il n'y a pas de croissants", "Oui, deux"], a: 1 },
          { q: "Tu achètes…", qEn: "You buy…", options: ["une baguette et deux pains au chocolat", "deux baguettes", "un croissant et un café"], a: 0 },
          { q: "Ça fait combien ?", qEn: "How much is it?", options: ["Cinq euros", "Treize euros", "Trois euros quarante"], a: 2 }
        ]
      },
      reading: {
        title: "Dimanche au marché",
        text: "Dimanche matin, je suis au marché Bastille avec Camille. Il y a des fruits, des légumes, du poisson, de la viande et beaucoup de fromages ! Les fraises sont belles, mais chères : six euros la barquette. Le fromager s'appelle Pierre. Il a du comté, du brie et du chèvre. Camille achète un morceau de comté et un kilo de tomates. Moi, je voudrais des fraises, mais Camille dit : « Non, c'est trop cher ! » Alors, pas de fraises pour moi !",
        en: "Sunday morning, I'm at the Bastille market with Camille. There's fruit, vegetables, fish, meat and lots of cheeses! The strawberries are beautiful, but expensive: six euros a punnet. The cheesemonger is called Pierre. He has Comté, Brie and goat's cheese. Camille buys a piece of Comté and a kilo of tomatoes. Me, I'd like some strawberries, but Camille says: 'No, it's too expensive!' So, no strawberries for me!",
        glossary: {
          "dimanche matin": "Sunday morning",
          "beaucoup de fromages": "lots of cheeses",
          "belles": "beautiful (f. pl.)",
          "chères": "expensive (f. pl.)",
          "la barquette": "the punnet; small tray",
          "le fromager": "the cheesemonger",
          "du comté": "some Comté (a hard cheese)",
          "du chèvre": "some goat's cheese",
          "achète": "buys (acheter)",
          "un morceau de": "a piece of",
          "un kilo de": "a kilo of",
          "je voudrais": "I would like",
          "dit": "says (dire)",
          "trop cher": "too expensive",
          "pas de fraises": "no strawberries"
        },
        questions: [
          { q: "Les fraises coûtent combien ?", qEn: "How much do the strawberries cost?", options: ["Six euros la barquette", "Douze euros le kilo", "Deux euros"], a: 0 },
          { q: "Comment s'appelle le fromager ?", qEn: "What is the cheesemonger's name?", options: ["Paul", "Karim", "Pierre"], a: 2 },
          { q: "Qu'est-ce que Camille achète ?", qEn: "What does Camille buy?", options: ["Des fraises et du poisson", "Du comté et des tomates", "Un poulet"], a: 1 }
        ]
      },
      postcard: {
        title: "La baguette",
        fact: "In 2022, UNESCO added the craft and culture of the French baguette to its list of the Intangible Cultural Heritage of Humanity. And the Marché Bastille, held every Thursday and Sunday morning on the Boulevard Richard-Lenoir, is one of the biggest open-air markets in Paris.",
        factFr: "La baguette est au patrimoine culturel immatériel de l'UNESCO."
      }
    },
    {
      id: "a1u7",
      title: "Au jardin du Luxembourg",
      titleEn: "In the Luxembourg Gardens",
      topic: "Time, days & daily routine",
      place: "Jardin du Luxembourg, Paris",
      icon: "⏰",
      scene: "On a sunny morning, you meet Hugo in the Luxembourg Gardens, near his university. Sitting on the famous green metal chairs by the big pond, you compare your daily routines. His is very, very relaxed.",
      goals: [
        "Ask and tell the time",
        "Talk about the days of the week and your daily routine",
        "Use faire and reflexive verbs like se lever and se coucher"
      ],
      vocab: [
        { fr: "l'heure", en: "hour; time (on the clock)", g: "f", ex: "Tu as l'heure ?", exEn: "Do you have the time?" },
        { fr: "la minute", en: "minute", g: "f", ex: "J'arrive dans cinq minutes.", exEn: "I'll be there in five minutes." },
        { fr: "midi", en: "noon; midday", ex: "On mange à midi.", exEn: "We eat at noon." },
        { fr: "minuit", en: "midnight", ex: "Hugo se couche à minuit.", exEn: "Hugo goes to bed at midnight." },
        { fr: "le matin", en: "morning; in the morning", g: "m", ex: "Le matin, je mange un croissant.", exEn: "In the morning, I eat a croissant." },
        { fr: "l'après-midi", en: "afternoon; in the afternoon", g: "m", ex: "L'après-midi, je travaille.", exEn: "In the afternoon, I work." },
        { fr: "le soir", en: "evening; in the evening", g: "m", ex: "Le soir, je regarde la télé.", exEn: "In the evening, I watch TV." },
        { fr: "la semaine", en: "week", g: "f", ex: "Je travaille cinq jours par semaine.", exEn: "I work five days a week." },
        { fr: "le jour", en: "day", g: "m", ex: "On est quel jour ?", exEn: "What day is it?" },
        { fr: "le week-end", en: "weekend", g: "m", ex: "Le week-end, Hugo dort beaucoup.", exEn: "At the weekend, Hugo sleeps a lot." },
        { fr: "aujourd'hui", en: "today", ex: "Aujourd'hui, c'est samedi.", exEn: "Today is Saturday." },
        { fr: "demain", en: "tomorrow", ex: "À demain !", exEn: "See you tomorrow!" },
        { fr: "tôt", en: "early", ex: "Je me lève tôt.", exEn: "I get up early." },
        { fr: "tard", en: "late", ex: "Hugo se lève tard.", exEn: "Hugo gets up late." },
        { fr: "le petit-déjeuner", en: "breakfast", g: "m", ex: "Le petit-déjeuner est à huit heures.", exEn: "Breakfast is at eight o'clock." },
        { fr: "le déjeuner", en: "lunch", g: "m", ex: "Le déjeuner est à midi.", exEn: "Lunch is at noon." },
        { fr: "le dîner", en: "dinner", g: "m", ex: "Le dîner est prêt !", exEn: "Dinner is ready!" },
        { fr: "se lever", en: "to get up", ex: "Tu te lèves à quelle heure ?", exEn: "What time do you get up?" },
        { fr: "se coucher", en: "to go to bed", ex: "Je me couche à onze heures.", exEn: "I go to bed at eleven o'clock." },
        { fr: "se réveiller", en: "to wake up", ex: "Je me réveille à six heures.", exEn: "I wake up at six o'clock." }
      ],
      phrases: [
        { fr: "Quelle heure est-il ?", en: "What time is it?" },
        { fr: "Il est trois heures et demie.", en: "It's half past three." },
        { fr: "À quelle heure ?", en: "At what time?" },
        { fr: "On se retrouve à midi ?", en: "Shall we meet at noon?" },
        { fr: "Je suis en retard !", en: "I'm late!" },
        { fr: "Tu fais quoi le week-end ?", en: "What do you do at the weekend?" },
        { fr: "Je fais du sport.", en: "I do sport." },
        { fr: "Le lundi, je travaille.", en: "On Mondays, I work." },
        { fr: "À plus !", en: "See you later!" }
      ],
      grammar: [
        {
          title: "Quelle heure est-il ?",
          titleEn: "Telling the time; days of the week",
          explain: "To give the time, say <b>Il est</b> + number + <b>heure(s)</b>: <i>Il est deux heures.</i> Add the minutes after <i>heures</i>, or use <b>et quart</b> (quarter past), <b>et demie</b> (half past) and <b>moins le quart</b> (quarter to). Timetables use the 24-hour clock: <i>quinze heures</i> = 3 p.m. Days of the week have no capital letter, and <b>le</b> + day means 'every': <i>le lundi</i> = on Mondays.",
          table: [
            ["Il est une heure.", "It's one o'clock."],
            ["Il est deux heures dix.", "It's ten past two."],
            ["Il est trois heures et quart.", "It's a quarter past three."],
            ["Il est quatre heures et demie.", "It's half past four."],
            ["Il est cinq heures moins le quart.", "It's a quarter to five."],
            ["Il est midi. / Il est minuit.", "It's noon. / It's midnight."],
            ["lundi, mardi, mercredi, jeudi", "Monday, Tuesday, Wednesday, Thursday"],
            ["vendredi, samedi, dimanche", "Friday, Saturday, Sunday"]
          ],
          examples: [
            { fr: "Quelle heure est-il ? — Il est huit heures.", en: "What time is it? — It's eight o'clock." },
            { fr: "Le cours est à dix heures et demie.", en: "The class is at half past ten." },
            { fr: "Le samedi, Hugo ne travaille pas.", en: "On Saturdays, Hugo doesn't work." }
          ],
          drills: [
            { q: "Il est deux ___.", a: "heures", options: ["heures", "heure", "minutes"], en: "It's two o'clock." },
            { q: "Il est une ___.", a: "heure", options: ["heure", "heures", "minute"], en: "It's one o'clock." },
            { q: "Il est trois heures et ___.", a: "demie", options: ["demie", "quart", "midi"], en: "It's half past three." },
            { q: "Il est six heures et ___.", a: "quart", options: ["quart", "demie", "moins"], en: "It's a quarter past six." },
            { q: "Il est sept heures ___ le quart.", a: "moins", options: ["moins", "et", "plus"], en: "It's a quarter to seven." },
            { q: "Il est douze heures : il est ___.", a: "midi", options: ["midi", "minuit", "demi"], en: "It's twelve o'clock: it's noon." },
            { q: "___ heure est-il ?", a: "Quelle", options: ["Quelle", "Quel", "Comment"], en: "What time is it?" },
            { q: "Lundi, mardi, ___, jeudi.", a: "mercredi", options: ["mercredi", "vendredi", "dimanche"], en: "Monday, Tuesday, Wednesday, Thursday." },
            { q: "Vendredi, samedi, ___.", a: "dimanche", options: ["dimanche", "lundi", "jeudi"], en: "Friday, Saturday, Sunday." },
            { q: "Le film est ___ vingt heures.", a: "à", options: ["à", "au", "il est"], en: "The film is at 8 p.m." }
          ]
        },
        {
          title: "Faire et les verbes pronominaux",
          titleEn: "faire and reflexive verbs",
          explain: "<b>Faire</b> (to do; to make) is irregular and very common: <i>Tu fais quoi ?</i> = What are you doing? Reflexive verbs have an extra pronoun that matches the subject: <b>me, te, se, nous, vous, se</b>. Many daily-routine verbs are reflexive: <i>se lever</i> (to get up), <i>se coucher</i> (to go to bed), <i>se réveiller</i> (to wake up). <b>Me, te, se</b> become <b>m', t', s'</b> before a vowel, and <i>se lever</i> takes an accent in <i>je me lève</i> but not in <i>nous nous levons</i>.",
          table: [
            ["je fais", "je me lève", "I do / I get up"],
            ["tu fais", "tu te lèves", "you do / you get up"],
            ["il / elle / on fait", "il / elle / on se lève", "he / she does / gets up"],
            ["nous faisons", "nous nous levons", "we do / we get up"],
            ["vous faites", "vous vous levez", "you do / you get up"],
            ["ils / elles font", "ils / elles se lèvent", "they do / they get up"]
          ],
          examples: [
            { fr: "Je me lève à sept heures.", en: "I get up at seven o'clock." },
            { fr: "Hugo se couche à minuit.", en: "Hugo goes to bed at midnight." },
            { fr: "Le dimanche, nous faisons une promenade.", en: "On Sundays, we go for a walk." },
            { fr: "Vous faites du sport ?", en: "Do you do any sport?" }
          ],
          drills: [
            { q: "Tu ___ quoi ce soir ?", a: "fais", options: ["fais", "fait", "faites"], en: "What are you doing tonight?" },
            { q: "Nous ___ une promenade au jardin.", a: "faisons", options: ["faisons", "faites", "font"], en: "We're going for a walk in the garden." },
            { q: "Vous ___ du sport, madame ?", a: "faites", options: ["faites", "faisez", "fais"], en: "Do you do any sport, madam?" },
            { q: "Hugo et Karim ___ du football le samedi.", a: "font", options: ["font", "fait", "faisons"], en: "Hugo and Karim play football on Saturdays." },
            { q: "Je ___ lève à sept heures.", a: "me", options: ["me", "te", "se"], en: "I get up at seven o'clock." },
            { q: "Tu ___ couches à quelle heure ?", a: "te", options: ["te", "se", "me"], en: "What time do you go to bed?" },
            { q: "Hugo ___ réveille à midi !", a: "se", options: ["se", "te", "me"], en: "Hugo wakes up at noon!" },
            { q: "Nous nous ___ tôt.", a: "levons", options: ["levons", "lèvons", "levez"], en: "We get up early." },
            { q: "Vous vous ___ tard le week-end ?", a: "couchez", options: ["couchez", "couchons", "couche"], en: "Do you go to bed late at the weekend?" },
            { q: "Camille ___ couche à onze heures.", a: "se", options: ["se", "s'", "me"], en: "Camille goes to bed at eleven o'clock." }
          ]
        }
      ],
      dialogue: {
        title: "Près du grand bassin",
        setting: "You wait for Hugo by the big pond in the Luxembourg Gardens; he arrives running, as usual.",
        lines: [
          { who: "Hugo", fr: "Salut ! Désolé, je suis en retard !", en: "Hi! Sorry, I'm late!" },
          { who: "you", fr: "Pas de problème. Quelle heure est-il ?", en: "No problem. What time is it?", wrong: ["Une baguette, s'il vous plaît.", "Bonne nuit, Hugo !"] },
          { who: "Hugo", fr: "Il est onze heures et quart.", en: "It's a quarter past eleven." },
          { who: "you", fr: "Tu te lèves à quelle heure, toi ?", en: "What time do you get up?", wrong: ["Tu me lèves à quelle heure, toi ?", "Tu vas à la boulangerie ?"] },
          { who: "Hugo", fr: "Aujourd'hui ? À dix heures et demie !", en: "Today? At half past ten!" },
          { who: "you", fr: "Moi, je me lève à sept heures.", en: "I get up at seven o'clock.", wrong: ["Moi, je se lève à sept heures.", "Moi, je voudrais un kilo de pommes."] },
          { who: "Hugo", fr: "Sept heures ? C'est trop tôt ! Moi, je me couche tard.", en: "Seven o'clock? That's too early! I go to bed late." },
          { who: "you", fr: "Et tu fais quoi le soir ?", en: "And what do you do in the evening?", wrong: ["Et tu faites quoi le soir ?", "Ça fait combien, le soir ?"] },
          { who: "Hugo", fr: "Je regarde des matchs de foot avec mes amis.", en: "I watch football matches with my friends." },
          { who: "Hugo", fr: "Oh là là ! J'ai cours à midi !", en: "Oh no! I have a class at noon!" },
          { who: "you", fr: "À midi ? Alors, vite, Hugo !", en: "At noon? Then hurry, Hugo!", wrong: ["Moi aussi, je fais un croissant.", "Bonjour, madame ! Vous allez bien ?"] },
          { who: "Hugo", fr: "Oui ! On se retrouve demain, à dix heures ?", en: "Yes! Shall we meet tomorrow, at ten?" },
          { who: "you", fr: "D'accord ! À demain, Hugo !", en: "OK! See you tomorrow, Hugo!", wrong: ["D'accord ! Bonne année, Hugo !", "Non, je me lève à minuit."] },
          { who: "Hugo", fr: "À demain ! Et pas de retard, hein !", en: "See you tomorrow! And don't be late, eh!" }
        ],
        questions: [
          { q: "Hugo se lève à quelle heure aujourd'hui ?", qEn: "What time does Hugo get up today?", options: ["À sept heures", "À dix heures et demie", "À midi"], a: 1 },
          { q: "Le soir, Hugo…", qEn: "In the evening, Hugo…", options: ["regarde des matchs de foot", "travaille", "va au musée"], a: 0 },
          { q: "Hugo a cours à quelle heure ?", qEn: "What time is Hugo's class?", options: ["À onze heures et quart", "À dix heures", "À midi"], a: 2 }
        ]
      },
      reading: {
        title: "La journée de Camille",
        text: "Camille se lève à sept heures. Elle prend une douche et elle boit un grand café. À huit heures et demie, elle va au travail à vélo. Elle travaille dans un studio de design. À midi, elle mange un sandwich avec ses collègues. Le soir, elle fait du yoga ou elle va au cinéma avec Hugo. Elle se couche à onze heures. Le week-end, c'est différent : elle se réveille tard et elle fait le marché !",
        en: "Camille gets up at seven o'clock. She has a shower and drinks a big coffee. At half past eight, she goes to work by bike. She works in a design studio. At noon, she eats a sandwich with her colleagues. In the evening, she does yoga or she goes to the cinema with Hugo. She goes to bed at eleven o'clock. At the weekend, it's different: she wakes up late and does her shopping at the market!",
        glossary: {
          "se lève": "gets up (se lever)",
          "prend une douche": "has a shower",
          "boit": "drinks (boire)",
          "au travail": "to work",
          "à vélo": "by bike",
          "un studio de design": "a design studio",
          "à midi": "at noon",
          "ses collègues": "her colleagues",
          "le soir": "in the evening",
          "fait du yoga": "does yoga",
          "se couche": "goes to bed (se coucher)",
          "le week-end": "at the weekend",
          "se réveille": "wakes up (se réveiller)",
          "tard": "late",
          "fait le marché": "does the shopping at the market"
        },
        questions: [
          { q: "Camille va au travail comment ?", qEn: "How does Camille get to work?", options: ["En métro", "À pied", "À vélo"], a: 2 },
          { q: "À midi, Camille mange…", qEn: "At noon, Camille eats…", options: ["un sandwich", "une crêpe", "du poulet"], a: 0 },
          { q: "Le week-end, Camille…", qEn: "At the weekend, Camille…", options: ["se lève à sept heures", "se réveille tard", "travaille beaucoup"], a: 1 }
        ]
      },
      postcard: {
        title: "Le jardin du Luxembourg",
        fact: "The Luxembourg Gardens were created from 1612 for Queen Marie de' Medici, around the Luxembourg Palace, which is now home to the French Senate. For nearly a hundred years, children have been sailing little wooden boats on its big octagonal pond.",
        factFr: "Le Sénat français est au palais du Luxembourg."
      }
    },
    {
      id: "a1u8",
      title: "Une soirée chez Camille",
      titleEn: "An evening at Camille's",
      topic: "Weather, clothes, colours & describing things",
      place: "Chez Camille, le Marais, Paris",
      icon: "🎉",
      scene: "Camille is throwing a party in her flat to celebrate your first week in Paris. Outside it's cold and rainy, so you need to choose the right clothes, and describe them to Hugo, who has an opinion about everything.",
      goals: [
        "Talk about the weather with il fait, il pleut and il y a",
        "Name clothes and colours",
        "Make adjectives agree and put them in the right place"
      ],
      vocab: [
        { fr: "le temps", en: "weather; time", g: "m", ex: "Le temps est horrible aujourd'hui.", exEn: "The weather is horrible today." },
        { fr: "le soleil", en: "sun", g: "m", ex: "Il y a du soleil ce matin.", exEn: "It's sunny this morning." },
        { fr: "la pluie", en: "rain", g: "f", ex: "Je n'aime pas la pluie.", exEn: "I don't like the rain." },
        { fr: "il pleut", en: "it's raining; it rains", ex: "Il pleut ce soir.", exEn: "It's raining this evening." },
        { fr: "le pull", en: "jumper; sweater", g: "m", ex: "J'ai un pull rouge.", exEn: "I have a red jumper." },
        { fr: "le manteau", en: "coat", g: "m", ex: "Ton manteau est très beau.", exEn: "Your coat is very nice." },
        { fr: "la robe", en: "dress", g: "f", ex: "Camille porte une robe noire.", exEn: "Camille is wearing a black dress." },
        { fr: "la chemise", en: "shirt", g: "f", ex: "Hugo porte une chemise blanche.", exEn: "Hugo is wearing a white shirt." },
        { fr: "le pantalon", en: "trousers; pants", g: "m", ex: "Il porte un pantalon bleu.", exEn: "He's wearing blue trousers." },
        { fr: "les chaussures", en: "shoes", g: "f", ex: "J'adore tes chaussures !", exEn: "I love your shoes!" },
        { fr: "le parapluie", en: "umbrella", g: "m", ex: "Tu as un parapluie ?", exEn: "Do you have an umbrella?" },
        { fr: "rouge", en: "red", ex: "Le vin rouge est bon.", exEn: "Red wine is good." },
        { fr: "bleu", en: "blue (f: bleue)", ex: "Le ciel est bleu.", exEn: "The sky is blue." },
        { fr: "noir", en: "black (f: noire)", ex: "Il porte un manteau noir.", exEn: "He's wearing a black coat." },
        { fr: "blanc", en: "white (f: blanche)", ex: "La neige est blanche.", exEn: "Snow is white." },
        { fr: "beau", en: "beautiful; handsome; nice (f: belle)", ex: "Il fait beau aujourd'hui.", exEn: "The weather is nice today." },
        { fr: "joli", en: "pretty (f: jolie)", ex: "C'est une jolie robe.", exEn: "It's a pretty dress." },
        { fr: "nouveau", en: "new (f: nouvelle)", ex: "J'ai un nouveau manteau.", exEn: "I have a new coat." },
        { fr: "vieux", en: "old (f: vieille)", ex: "C'est un vieux pull.", exEn: "It's an old jumper." },
        { fr: "jeune", en: "young", ex: "Hugo est jeune et drôle.", exEn: "Hugo is young and funny." }
      ],
      phrases: [
        { fr: "Quel temps fait-il ?", en: "What's the weather like?" },
        { fr: "Il fait froid ce soir.", en: "It's cold this evening." },
        { fr: "Il fait beau et chaud.", en: "It's nice and warm." },
        { fr: "Il y a du vent.", en: "It's windy." },
        { fr: "Il fait un temps de chien !", en: "The weather's awful!" },
        { fr: "Qu'est-ce que tu portes ?", en: "What are you wearing?" },
        { fr: "Ça te va bien !", en: "That suits you!" },
        { fr: "C'est de quelle couleur ?", en: "What colour is it?" },
        { fr: "Santé !", en: "Cheers!" },
        { fr: "Merci pour la soirée !", en: "Thanks for the evening!" }
      ],
      grammar: [
        {
          title: "L'accord et la place des adjectifs",
          titleEn: "Adjective agreement and position (BAGS)",
          explain: "Adjectives agree with the noun: add <b>-e</b> for feminine and <b>-s</b> for plural: <i>un pull vert, une robe verte, des chaussures vertes</i>. Adjectives that already end in <i>-e</i> don't change in the feminine (<i>rouge, jeune</i>), and some are irregular: <i>blanc → blanche, beau → belle, vieux → vieille, nouveau → nouvelle</i>. Most adjectives, including colours, go <b>after</b> the noun. But short BAGS adjectives go <b>before</b> it: <b>B</b>eauty (<i>beau, joli</i>), <b>A</b>ge (<i>jeune, vieux, nouveau</i>), <b>G</b>oodness (<i>bon, mauvais</i>) and <b>S</b>ize (<i>petit, grand</i>).",
          table: [
            ["un pull noir", "une robe noire", "black"],
            ["un manteau blanc", "une chemise blanche", "white"],
            ["un pull rouge", "une robe rouge", "red"],
            ["un beau manteau", "une belle robe", "beautiful"],
            ["un vieux pull", "une vieille chemise", "old"],
            ["un nouveau pantalon", "une nouvelle robe", "new"]
          ],
          examples: [
            { fr: "Camille porte une robe bleue.", en: "Camille is wearing a blue dress." },
            { fr: "Hugo a un nouveau manteau.", en: "Hugo has a new coat." },
            { fr: "C'est une jolie petite rue.", en: "It's a pretty little street." },
            { fr: "J'adore les chaussures rouges.", en: "I love the red shoes." }
          ],
          drills: [
            { q: "Camille porte une robe ___.", a: "noire", options: ["noire", "noir", "noirs"], en: "Camille is wearing a black dress." },
            { q: "Hugo a une chemise ___.", a: "blanche", options: ["blanche", "blanc", "blanches"], en: "Hugo has a white shirt." },
            { q: "J'ai un pull ___.", a: "bleu", options: ["bleu", "bleue", "bleus"], en: "I have a blue jumper." },
            { q: "Les chaussures sont ___.", a: "vertes", options: ["vertes", "verte", "verts"], en: "The shoes are green." },
            { q: "C'est une ___ robe !", a: "belle", options: ["belle", "beau", "bel"], en: "It's a beautiful dress!" },
            { q: "C'est un ___ manteau.", a: "nouveau", options: ["nouveau", "nouvelle", "nouveaux"], en: "It's a new coat." },
            { q: "Hugo porte une ___ chemise.", a: "vieille", options: ["vieille", "vieux", "vieil"], en: "Hugo is wearing an old shirt." },
            { q: "Camille a ___.", a: "une robe rouge", options: ["une robe rouge", "une rouge robe", "un robe rouge"], en: "Camille has a red dress." },
            { q: "Il a ___.", a: "un grand appartement", options: ["un grand appartement", "un appartement grand", "une grande appartement"], en: "He has a big flat." },
            { q: "Les robes de Camille sont très ___.", a: "jolies", options: ["jolies", "jolis", "jolie"], en: "Camille's dresses are very pretty." }
          ]
        },
        {
          title: "Quel temps fait-il ?",
          titleEn: "Talking about the weather with il fait",
          explain: "French uses <b>il fait</b> (literally 'it makes') for most weather: <i>il fait beau</i> (it's nice), <i>il fait chaud</i> (it's hot), <i>il fait froid</i> (it's cold), <i>il fait mauvais</i> (the weather's bad). Rain and snow have their own verbs: <b>il pleut</b> (it's raining) and <b>il neige</b> (it's snowing). With a noun, use <b>il y a</b>: <i>il y a du soleil, il y a du vent</i>. To ask about the weather, say <b>Quel temps fait-il ?</b>",
          table: [
            ["Il fait beau.", "It's nice weather."],
            ["Il fait chaud.", "It's hot."],
            ["Il fait froid.", "It's cold."],
            ["Il fait mauvais.", "The weather's bad."],
            ["Il pleut.", "It's raining."],
            ["Il neige.", "It's snowing."],
            ["Il y a du soleil.", "It's sunny."],
            ["Il y a du vent.", "It's windy."]
          ],
          examples: [
            { fr: "Quel temps fait-il à Paris ? — Il pleut.", en: "What's the weather like in Paris? — It's raining." },
            { fr: "Il fait froid ce soir : mets un manteau !", en: "It's cold this evening: put a coat on!" },
            { fr: "À Marseille, il y a du soleil et il fait chaud.", en: "In Marseille, it's sunny and hot." }
          ],
          drills: [
            { q: "Aujourd'hui, il ___ beau.", a: "fait", options: ["fait", "est", "a"], en: "The weather is nice today." },
            { q: "Il fait ___ : prends un manteau !", a: "froid", options: ["froid", "chaud", "beau"], en: "It's cold: take a coat!" },
            { q: "Il ___ : prends ton parapluie !", a: "pleut", options: ["pleut", "fait", "est"], en: "It's raining: take your umbrella!" },
            { q: "Il y a ___ soleil.", a: "du", options: ["du", "de la", "le"], en: "It's sunny." },
            { q: "À Marseille, il fait souvent ___.", a: "chaud", options: ["chaud", "pluie", "neige"], en: "In Marseille, it's often hot." },
            { q: "Quel temps ___-il ?", a: "fait", options: ["fait", "est", "a"], en: "What's the weather like?" },
            { q: "En hiver, à la montagne, il ___.", a: "neige", options: ["neige", "fait", "soleil"], en: "In winter, in the mountains, it snows." },
            { q: "Il y a du ___ : attention au parapluie !", a: "vent", options: ["vent", "froid", "beau"], en: "It's windy: careful with your umbrella!" },
            { q: "Il fait ___ : il pleut et il fait froid.", a: "mauvais", options: ["mauvais", "beau", "chaud"], en: "The weather's bad: it's raining and it's cold." },
            { q: "Il ___ du soleil ce matin.", a: "y a", options: ["y a", "fait", "est"], en: "It's sunny this morning." }
          ]
        }
      ],
      dialogue: {
        title: "Avant la fête",
        setting: "It's seven o'clock and the party starts soon; you're getting ready with Camille and Hugo.",
        lines: [
          { who: "Camille", fr: "Les invités arrivent à huit heures !", en: "The guests arrive at eight!" },
          { who: "you", fr: "Super ! Quel temps fait-il dehors ?", en: "Great! What's the weather like outside?", wrong: ["Quel temps est-il dehors ?", "Bonne nuit, Camille !"] },
          { who: "Camille", fr: "Il pleut et il fait froid. Un temps de chien !", en: "It's raining and it's cold. Awful weather!" },
          { who: "you", fr: "Alors, je porte mon pull rouge ?", en: "So, shall I wear my red jumper?", wrong: ["Alors, je porte mon rouge pull ?", "Alors, il fait beau et chaud !"] },
          { who: "Hugo", fr: "Un pull ? Pour une soirée ? Non, non, non !", en: "A jumper? For a party? No, no, no!" },
          { who: "Camille", fr: "Hugo, arrête ! Le pull rouge est très joli.", en: "Hugo, stop it! The red jumper is very pretty." },
          { who: "you", fr: "Et toi, Camille, tu portes quoi ?", en: "And you, Camille, what are you wearing?", wrong: ["Et toi, Camille, il fait quel temps ?", "Et toi, Camille, tu te couches ?"] },
          { who: "Camille", fr: "Ma nouvelle robe bleue ! Elle est belle ?", en: "My new blue dress! Is it nice?" },
          { who: "you", fr: "Oui, elle est très belle !", en: "Yes, it's really beautiful!", wrong: ["Oui, elle est très beau !", "Non, il pleut."] },
          { who: "Hugo", fr: "Et moi ? Ma vieille chemise blanche, c'est bien ?", en: "And me? My old white shirt, is it OK?" },
          { who: "you", fr: "Hmm… avec un pantalon noir, c'est parfait !", en: "Hmm… with black trousers, it's perfect!", wrong: ["Hmm… avec un noir pantalon, c'est parfait !", "Hmm… il neige à Paris !"] },
          { who: "Camille", fr: "Ah, on sonne ! C'est Madame Morel, avec un gâteau !", en: "Ah, there's the doorbell! It's Madame Morel, with a cake!" },
          { who: "you", fr: "Bonsoir, madame ! Entrez, il fait froid dehors !", en: "Good evening, madam! Come in, it's cold outside!", wrong: ["Salut, toi ! Entre, il fait froid !", "Bonjour, madame ! Il fait chaud dehors !"] },
          { who: "Madame Morel", fr: "Bonsoir ! Quel temps horrible ! Mais quelle jolie robe, Camille !", en: "Good evening! What horrible weather! But what a pretty dress, Camille!" }
        ],
        questions: [
          { q: "Quel temps fait-il ?", qEn: "What's the weather like?", options: ["Il fait beau", "Il pleut et il fait froid", "Il neige"], a: 1 },
          { q: "Camille porte…", qEn: "Camille is wearing…", options: ["une vieille chemise blanche", "un pull rouge", "une nouvelle robe bleue"], a: 2 },
          { q: "Qui arrive avec un gâteau ?", qEn: "Who arrives with a cake?", options: ["Madame Morel", "Karim", "Léa"], a: 0 }
        ]
      },
      reading: {
        title: "Un message pour Léa",
        text: "Coucou Léa ! Ce soir, c'est la fête chez moi. Dehors, il pleut et il fait froid, mais dans l'appartement, il fait chaud ! Nous sommes dix dans mon petit salon. Madame Morel est là, avec un très bon gâteau au chocolat. Karim est là aussi, avec une bouteille de vin rouge. Hugo porte sa vieille chemise blanche et il danse mal ! Moi, je porte ma nouvelle robe bleue. La semaine prochaine, nous allons à Lyon. Tu es libre ? Bisous, Camille",
        en: "Hi Léa! Tonight there's a party at my place. Outside, it's raining and it's cold, but in the flat it's warm! There are ten of us in my little living room. Madame Morel is here, with a very good chocolate cake. Karim is here too, with a bottle of red wine. Hugo is wearing his old white shirt and he dances badly! I'm wearing my new blue dress. Next week, we're going to Lyon. Are you free? Love, Camille",
        glossary: {
          "coucou": "hi (very informal)",
          "la fête": "the party",
          "chez moi": "at my place",
          "dehors": "outside",
          "il pleut": "it's raining",
          "il fait froid": "it's cold",
          "il fait chaud": "it's warm",
          "nous sommes dix": "there are ten of us",
          "salon": "living room",
          "un très bon gâteau": "a very good cake",
          "une bouteille de vin rouge": "a bottle of red wine",
          "porte": "is wearing (porter)",
          "sa vieille chemise blanche": "his old white shirt",
          "danse mal": "dances badly",
          "ma nouvelle robe bleue": "my new blue dress",
          "la semaine prochaine": "next week",
          "libre": "free"
        },
        questions: [
          { q: "Combien de personnes sont dans le salon ?", qEn: "How many people are in the living room?", options: ["Deux", "Dix", "Douze"], a: 1 },
          { q: "Qu'est-ce que Karim apporte ?", qEn: "What does Karim bring?", options: ["Un gâteau au chocolat", "Des fleurs", "Une bouteille de vin rouge"], a: 2 },
          { q: "Hugo porte…", qEn: "Hugo is wearing…", options: ["sa vieille chemise blanche", "un pull rouge", "une nouvelle chemise bleue"], a: 0 },
          { q: "Où vont-ils la semaine prochaine ?", qEn: "Where are they going next week?", options: ["À Marseille", "À Lyon", "À Londres"], a: 1 }
        ]
      },
      postcard: {
        title: "La bise",
        fact: "When friends meet at a party in France, they usually greet each other with 'la bise', light kisses on the cheeks. In Paris the norm is two, but the number varies by region: in parts of the south it's three, and in a few areas even four!",
        factFr: "À Paris, on fait deux bises."
      }
    }
  ]
};
