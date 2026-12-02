// Inhalt der App: Stufen, Sätze und Lob-Texte. Hier können neue Sätze ergänzt werden.
/* ===== Inhalt: Stufen und Sätze =====
   {} markiert die Lücke. {} direkt vor dem Verb = untrennbare Vorsilbe, {} am Satzende = trennbare Vorsilbe.
   Die erste Silbe in "options" ist die Lösung. Die anderen sind von Hand gewählt: keine ergibt einen sinnvollen Satz. */
const S = (id, emoji, text, options) => ({ id, emoji, text, answer: options[0], options });
export const LEVELS = [
  { n: 1, icon: '🌱', title: 'Stufe 1', desc: 'Vorsilbe am Verb · 3 Silben', items: [
    S('verkaufen',  '🚲', 'Ich {}kaufe mein altes Velo.',            ['ver','zer','mit']),
    S('bekommen',   '🎁', 'Lea {}kommt ein Geschenk.',               ['be','zer','ab']),
    S('zerbrechen', '🍽️', 'Der Teller fällt runter und {}bricht.',   ['zer','be','mit']),
    S('entdecken',  '🐕', 'Der Hund {}deckt einen Knochen.',         ['ent','zer','weg']),
    S('erzaehlen',  '💬', 'Ich {}zähle Mama von der Schule.',        ['er','zer','an']),
    S('besuchen',   '👵', 'Tim {}sucht seine Oma im Spital.',        ['be','zer','ein']),
    S('verlieren',  '🔑', 'Ich {}liere oft meinen Schlüssel.',       ['ver','be','an']),
    S('zerplatzen', '🎈', 'Der Ballon {}platzt.',                    ['zer','be','an']),
    S('bemalen',    '🎨', 'Ich {}male den Stein bunt.',              ['be','zer','ent']),
    S('entkommen',  '🐭', 'Die Maus {}kommt der Katze.',             ['ent','zer','an']),
    S('verteilen',  '🍫', 'Ich {}teile die Schokolade an alle.',     ['ver','ent','be']),
    S('bezahlen',   '🍦', 'Ich {}zahle das Eis an der Kasse.',       ['be','zer','ent']),
    S('erklaeren',  '📝', 'Die Lehrerin {}klärt die Aufgabe.',       ['er','zer','be']),
    S('zergehen',   '🧊', 'Das Eis {}geht in der Sonne.',            ['zer','an','mit'])
  ]},
  { n: 2, icon: '🌿', title: 'Stufe 2', desc: 'Vorsilbe am Satzende · 4 Silben', items: [
    S('aufmachen',  '🪟', 'Ich mache das Fenster {}.',               ['auf','ein','ver','ent']),
    S('anziehen',   '🧥', 'Ich ziehe meine Jacke {}.',               ['an','mit','ent','be']),
    S('wegbringen', '🗑️', 'Ich bringe den Abfall {}.',               ['weg','an','ver','er']),
    S('einkaufen',  '🛒', 'Mama kauft im Laden {}.',                 ['ein','ab','ver','zer']),
    S('anrufen',    '📞', 'Ich rufe meinen Freund {}.',              ['an','ein','ent','be']),
    S('abfahren',   '🚌', 'Der Bus fährt um acht Uhr {}.',           ['ab','mit','ver','zer']),
    S('anmachen',   '💡', 'Es ist dunkel. Ich mache das Licht {}.',  ['an','ab','ver','zer']),
    S('aufstehen',  '⏰', 'Ich stehe um sieben Uhr {}.',             ['auf','ein','be','ver']),
    S('aufraeumen', '🧹', 'Ich räume mein Zimmer {}.',               ['auf','an','ent','zer']),
    S('einpacken',  '🎒', 'Ich packe meine Sachen {}.',              ['ein','vor','ent','zer']),
    S('ankommen',   '🏠', 'Wir kommen um fünf Uhr zu Hause {}.',     ['an','auf','ver','zer']),
    S('weglaufen',  '🐱', 'Die Katze läuft {}.',                     ['weg','ab','be','zer']),
    S('vorlesen',   '📖', 'Die Lehrerin liest eine Geschichte {}.',  ['vor','ein','be','zer']),
    S('mitmachen',  '✋', 'Ich mache beim Spiel {}.',                ['mit','ein','ver','ent'])
  ]},
  { n: 3, icon: '🌳', title: 'Stufe 3', desc: 'Gemischt · 4 Silben · gut aufpassen!', items: [
    S('vergessen',  '🎂', 'Ich {}gesse nie deinen Geburtstag.',            ['ver','be','ent','zer']),
    S('begiessen',  '🌷', 'Der Gärtner {}giesst die Blumen.',              ['be','ent','zer','miss']),
    S('erschrecken','🦁', 'Ich {}schrecke mich vor dem Löwen.',            ['er','be','ent','zer']),
    S('zerreissen', '📄', 'Mein Bruder {}reisst mein Bild.',               ['zer','be','ge','miss']),
    S('beantworten','📬', 'Ich {}antworte den Brief von Oma.',             ['be','ent','zer','er']),
    S('verbieten',  '🍬', 'Mama {}bietet uns Süssigkeiten vor dem Essen.',['ver','be','zer','er']),
    S('verpacken',  '📦', 'Ich {}packe das Geschenk.',                     ['ver','zer','er','miss']),
    S('einladen',   '🥳', 'Ich lade meine Freunde zum Fest {}.',           ['ein','zu','weg','nach']),
    S('einschlafen','😴', 'Das Kind schläft schnell {}.',                  ['ein','an','ab','zu']),
    S('aufschlagen','📚', 'Ich schlage das Buch {}.',                      ['auf','an','mit','weg']),
    S('abschreiben','✏️', 'Ich schreibe die Wörter von der Tafel {}.',     ['ab','an','ein','weg']),
    S('zumachen',   '🚪', 'Es zieht. Ich mache die Tür {}.',               ['zu','an','ein','mit']),
    S('aufessen',   '🍎', 'Ich esse den ganzen Apfel {}.',                 ['auf','an','ein','zu']),
    S('ausziehen',  '🏊', 'Im Schwimmbad ziehe ich meine Kleider {}.',     ['aus','ab','ein','mit'])
  ]},
  { n: 4, icon: '🏆', title: 'Stufe 4', desc: 'Profi · 6 Silben · gleiche Verben, andere Silben', items: [
    S('bekommen4',  '📨', 'Ich {}komme einen Brief von Oma.',              ['be','ver','ent','an','mit','zer']),
    S('ankommen4',  '🚆', 'Der Zug kommt pünktlich in Bern {}.',           ['an','auf','zu','ver','be','ent']),
    S('verstehen',  '🤔', 'Ich {}stehe die Matheaufgabe nicht.',           ['ver','ent','zer','auf','an','ab']),
    S('aufstehen4', '🌅', 'Am Morgen stehe ich früh {}.',                  ['auf','ab','mit','ver','be','ent']),
    S('abfallen',   '🍂', 'Im Herbst fallen die Blätter {}.',              ['ab','an','ein','ver','zer','be']),
    S('gefallen',   '🖼️', 'Das Bild {}fällt mir sehr.',                    ['ge','ver','zer','be','an','aus']),
    S('beschreiben','🦒', 'Die Lehrerin {}schreibt die Giraffe genau.',    ['be','ver','zer','ent','ab','an']),
    S('zurueckgeben','📕', 'Ich gebe dir dein Buch {}.',                   ['zurück','an','ver','be','zer','ent']),
    S('verlaufen',  '🌲', 'Der Hund {}läuft sich im Wald.',                ['ver','be','zer','ent','weg','ab']),
    S('fernsehen',  '📺', 'Am Abend sehe ich {}.',                         ['fern','an','aus','ver','be','zer']),
    S('benehmen',   '🍝', 'Ich {}nehme mich im Restaurant gut.',           ['be','ver','ent','zer','an','ab']),
    S('zuhoeren',   '🎧', 'Ich höre der Lehrerin gut {}.',                 ['zu','an','auf','ver','be','ent']),
    S('verbinden',  '🧩', 'Ich {}binde die zwei Punkte mit einem Strich.', ['ver','ent','zer','an','ab','ge']),
    S('erfahren',   '🎮', 'Ich {}fahre von einem neuen Spiel.',            ['er','ver','be','ent','ab','mit'])
  ]}
];
export const PRAISE_OK = ['Richtig! 🎉','Super! ⭐','Toll gemacht! 👍','Genau! 🎉'];
