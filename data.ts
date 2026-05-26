import type { NavItem, CardRow, FullSet, HistoryItem, QuizAttempt } from "./types";

export const defaultCardItems: Record<string, CardRow[]> = {
  "Cell Biology — Chapter 4": [
    { term: "Mitochondria", def: "Powerhouse of the cell, produces ATP through cellular respiration." },
    { term: "Nucleus", def: "Organelle that houses the cell's DNA and controls gene expression." },
    { term: "Ribosome", def: "Molecular machine that carries out protein synthesis." },
    { term: "Cell Membrane", def: "Semi-permeable barrier controlling entry and exit of substances." },
    { term: "Cytoplasm", def: "Gel-like substance filling the cell, holding organelles in place." },
    { term: "Golgi Apparatus", def: "Modifies, sorts, and packages proteins for secretion." },
  ],
  "World War II Era": [
    { term: "D-Day", def: "Allied invasion of Normandy on June 6, 1944, marking a turning point." },
    { term: "Pearl Harbor", def: "Surprise military strike by the Japanese Navy on Dec 7, 1941, drawing the US into WWII." },
    { term: "Winston Churchill", def: "Prime Minister of the United Kingdom who led Britain through WWII." },
    { term: "Axis Powers", def: "Coalition led by Germany, Italy, and Japan during WWII." },
    { term: "Allied Powers", def: "Coalition led by Great Britain, the United States, and the Soviet Union." },
  ],
  "Derivatives & Integrals": [
    { term: "Derivative of sin(x)", def: "cos(x)" },
    { term: "Derivative of e^x", def: "e^x" },
    { term: "Chain Rule", def: "Method for finding the derivative of a composite function: f'(g(x)) * g'(x)." },
    { term: "Power Rule", def: "Derivative of x^n is n * x^(n-1)." },
    { term: "Integral of 1/x", def: "ln|x| + C" },
  ],
  "Spanish Vocabulary — Unit 5": [
    { term: "Hola", def: "Hello" },
    { term: "Gracias", def: "Thank you" },
    { term: "Perro", def: "Dog" },
    { term: "Gato", def: "Cat" },
    { term: "Por favor", def: "Please" },
  ],
  "Spanish Vocabulary": [
    { term: "Hola", def: "Hello" },
    { term: "Gracias", def: "Thank you" },
    { term: "Perro", def: "Dog" },
    { term: "Gato", def: "Cat" },
  ],
  "Newton's Laws of Motion": [
    { term: "First Law", def: "An object remains at rest or in uniform motion unless acted upon by an external force." },
    { term: "Second Law", def: "Force equals mass times acceleration (F = ma)." },
    { term: "Third Law", def: "For every action, there is an equal and opposite reaction." },
    { term: "Inertia", def: "The resistance of any physical object to any change in its velocity." },
  ],
  "Organic Chemistry — Reactions": [
    { term: "Alkane", def: "Hydrocarbon containing only single covalent bonds." },
    { term: "Alkene", def: "Hydrocarbon containing at least one carbon-carbon double bond." },
    { term: "Alkyne", def: "Hydrocarbon containing at least one carbon-carbon triple bond." },
    { term: "Nucleophile", def: "Chemical species that donates an electron pair to form a chemical bond." },
    { term: "Electrophile", def: "Chemical species that accepts an electron pair to form a chemical bond." },
  ]
};

export const initialSets: FullSet[] = [
  { name: "Cell Biology — Chapter 4",      cards: 24, reviewed: "2 hours ago", mastery: 75, icon: "🚀", category: "Biology",     color: "#6C63FF", mastered: 18, cardItems: [] },
  { name: "World War II Era",              cards: 18, reviewed: "Yesterday",   mastery: 45, icon: "🌍", category: "History",     color: "#22B8CF", mastered: 8,  cardItems: []  },
  { name: "Derivatives & Integrals",       cards: 32, reviewed: "3 days ago",  mastery: 60, icon: "∫",  category: "Mathematics", color: "#845EF7", mastered: 19, cardItems: [] },
  { name: "Spanish Vocabulary — Unit 5",   cards: 15, reviewed: "1 week ago",  mastery: 90, icon: "ES", category: "Language",    color: "#20C997", mastered: 13, cardItems: [] },
  { name: "Newton's Laws of Motion",       cards: 20, reviewed: "4 days ago",  mastery: 55, icon: "⚡", category: "Physics",     color: "#FF922B", mastered: 11, cardItems: [] },
  { name: "Organic Chemistry — Reactions", cards: 28, reviewed: "5 days ago",  mastery: 30, icon: "🧬", category: "Chemistry",   color: "#E64980", mastered: 8,  cardItems: []  },
].map(s => ({
  ...s,
  cardItems: defaultCardItems[s.name] || [
    { term: "Key Terms", def: "Definition or summary of key concept details." },
    { term: "Study Cards", def: "Quick revision contents and summary information." }
  ],
  cards: defaultCardItems[s.name] ? defaultCardItems[s.name].length : 2
}));

export const initialHistory: HistoryItem[] = [
  { action: "Generated 6 flashcards from Cell Biology notes",  time: "Today, 2:00 PM",     type: "generate" },
  { action: "Completed quiz on Cell Biology — scored 83%",      time: "Today, 2:30 PM",     type: "quiz"     },
  { action: "Reviewed World War II Era deck (5 cards)",        time: "Yesterday, 3:50 PM", type: "review"   },
  { action: "Completed quiz on WWII Era — scored 72%",          time: "Yesterday, 4:15 PM", type: "quiz"     },
  { action: "Generated 5 flashcards from Calculus textbook",   time: "Nov 18, 2:30 PM",    type: "generate" },
  { action: "Completed quiz on Derivatives — scored 88%",       time: "Nov 18, 3:00 PM",    type: "quiz"     },
  { action: "Reviewed Spanish Vocabulary deck (5 cards)",       time: "Nov 17, 9:30 AM",    type: "review"   },
  { action: "Generated 4 flashcards from Physics lecture notes", time: "Nov 15, 1:00 PM",  type: "generate" },
];

export const initialQuizHistory: QuizAttempt[] = [
  { set: "Cell Biology — Chapter 4", subject: "Biology",     score: 83, total: 6, result: "Good",      date: "Today, 2:30 PM",    duration: "1 min",  icon: "🚀", color: "#6C63FF" },
  { set: "World War II Era",         subject: "History",     score: 72, total: 5, result: "Good",      date: "Yesterday, 4:15 PM",duration: "1 min",  icon: "🌍", color: "#22B8CF" },
  { set: "Derivatives & Integrals",  subject: "Mathematics", score: 88, total: 5, result: "Excellent", date: "Nov 18, 3:00 PM",   duration: "2 min",  icon: "∫",  color: "#845EF7" },
  { set: "Spanish Vocabulary",       subject: "Language",    score: 93, total: 4, result: "Excellent", date: "Nov 17, 10:00 AM",  duration: "1 min",  icon: "ES", color: "#20C997" },
  { set: "Newton's Laws of Motion",  subject: "Physics",     score: 80, total: 4, result: "Good",      date: "Nov 15, 1:45 PM",   duration: "1.5 min",icon: "⚡", color: "#FF922B" },
];

export const NAV: NavItem[] = [
  { id: "dashboard",  label: "Dashboard",      icon: "⊞" },
  { id: "generate",   label: "Generate Cards", icon: "✦" },
  { id: "create",     label: "Create Cards",   icon: "+" },
  { id: "flashcards", label: "My Flashcards",  icon: "≡" },
  { id: "quiz",       label: "Take a Quiz",    icon: "◎" },
  { id: "history",    label: "History",        icon: "⏱" },
  { id: "progress",   label: "Progress",       icon: "↗" },
];

export const weekDays: string[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
