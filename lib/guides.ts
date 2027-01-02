/**
 * Guides registry — the single source of truth for the /guides/ blog section.
 *
 * Adding a new guide takes two steps:
 *   1. Add one content file under lib/guides/content/<slug>.tsx that exports
 *      a `GuideBody` component and a `faqs` array, and register it in
 *      lib/guides/content/index.ts.
 *   2. Add one entry to `guides` below and flip `published` to true.
 *
 * Drafts (`published: false`) are never listed on the index page, never get
 * a static route, and never appear in the sitemap — only published guides do.
 */

export type Guide = {
  slug: string;
  title: string;
  description: string;
  /** Step 6 target keyword for this guide. No volumes are attached anywhere. */
  targetKeyword: string;
  /** The tool page this guide teaches readers to use. */
  toolHref: string;
  toolLabel: string;
  image: string;
  imageAlt: string;
  /** Tools linked from the guide's "Related tools" block (besides its own tool). */
  relatedTools: readonly { href: string; label: string }[];
  published: boolean;
  /** ISO date (YYYY-MM-DD) once published; null while a draft. */
  datePublished: string | null;
  /** ISO date of the last content change; sitemap + schema prefer this over datePublished. */
  dateModified?: string;
  readMinutes: number;
};

export const guides: readonly Guide[] = [
  {
    slug: "text-to-handwriting",
    title: "How to Convert Text to Handwriting",
    description:
      "Turn typed text into realistic handwritten pages with the free text to handwriting converter — pick a style and ink, set up the page, then export a PDF, PNG, or JPG.",
    targetKeyword: "how to text to handwriting",
    toolHref: "/",
    toolLabel: "Text to Handwriting Converter",
    image: "/images/guides/text-to-handwriting.webp",
    imageAlt: "Lined notebook page with blue cursive handwriting, a blue pen, and keyboard keys turning into handwriting strokes",
    relatedTools: [
      { href: "/tools/text-to-handwriting-pdf", label: "Text to Handwriting PDF" },
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/tools/handwriting-worksheet-generator", label: "Handwriting Worksheet Generator" },
      { href: "/tools/lined-paper-generator", label: "Lined Paper Generator" },
    ],
    published: true,
    datePublished: "2026-11-10",
    dateModified: "2026-11-28",
    readMinutes: 6,
  },
  {
    slug: "signature-generator",
    title: "How to Make a Signature with a Signature Generator",
    description:
      "Design a signature you can actually use — choose a style, pick your ink colour, and download it as a transparent PNG.",
    targetKeyword: "how to signature generator",
    toolHref: "/signature-generator",
    toolLabel: "Signature Generator",
    image: "/images/guides/signature-generator.webp",
    imageAlt: "A flowing blue signature flourish on a blank page with a blue fountain pen beside it",
    relatedTools: [
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/handwriting-font", label: "Handwriting Font" },
      { href: "/calligraphy-generator", label: "Calligraphy Generator" },
    ],
    published: true,
    datePublished: "2026-11-11",
    readMinutes: 7,
  },
  {
    slug: "word-search-maker",
    title: "How to Make a Word Search with a Word Search Maker",
    description:
      "Build a printable word search puzzle from your own word list — set the grid size and difficulty, then print it or download it as a PNG.",
    targetKeyword: "how to word search maker",
    toolHref: "/word-search-maker",
    toolLabel: "Word Search Maker",
    image: "/images/guides/word-search-maker.webp",
    imageAlt: "A word search grid with words circled in blue and a blue pencil",
    relatedTools: [
      { href: "/word-scramble-generator", label: "Word Scramble Generator" },
      { href: "/sentence-scramble-generator", label: "Sentence Scramble Generator" },
      { href: "/sudoku-generator", label: "Sudoku Generator" },
    ],
    published: true,
    datePublished: "2026-11-12",
    readMinutes: 9,
  },
  {
    slug: "invitation-maker",
    title: "How to Make an Invitation with an Invitation Maker",
    description:
      "Create a printable invitation for a birthday, wedding, or party — write the wording, pick a theme, and download it ready to print.",
    targetKeyword: "how to invitation maker",
    toolHref: "/invitation-maker",
    toolLabel: "Invitation Maker",
    image: "/images/guides/invitation-maker.webp",
    imageAlt: "An invitation card with a blue border, corner flourishes, and handwritten-style script lines",
    relatedTools: [],
    published: true,
    datePublished: "2026-11-13",
    readMinutes: 8,
  },
  {
    slug: "assignment-maker",
    title: "How to Make an Assignment with an Assignment Maker",
    description:
      "Build a tidy printable assignment sheet — fill in the header details, write the questions with headings and lists, then print it or save it as a PDF.",
    targetKeyword: "how to assignment maker",
    toolHref: "/assignment-maker",
    toolLabel: "Assignment Maker",
    image: "/images/guides/assignment-maker.webp",
    imageAlt: "An assignment sheet with a header, five numbered questions, and a blue pen",
    relatedTools: [],
    published: true,
    datePublished: "2026-11-14",
    readMinutes: 9,
  },
  {
    slug: "sudoku",
    title: "How to Make Sudoku Puzzles with a Sudoku Generator",
    description:
      "Generate printable Sudoku puzzles at the difficulty you want — one puzzle or a whole set, ready to print and solve.",
    targetKeyword: "how to sudoku generator",
    toolHref: "/sudoku-generator",
    toolLabel: "Sudoku Generator",
    image: "/images/guides/sudoku.webp",
    imageAlt: "A Sudoku 9 by 9 grid with numbers filled in and one row highlighted in blue",
    relatedTools: [],
    published: true,
    datePublished: "2026-11-15",
    readMinutes: 8,
  },
  {
    slug: "handwriting-practice",
    title: "How to Make Handwriting Practice Paper",
    description:
      "Print handwriting practice paper with three-line rows and a dashed midline — Wide 24 mm, Primary 18 mm, or Standard 12 mm row heights.",
    targetKeyword: "how to handwriting practice paper",
    toolHref: "/tools/handwriting-practice-paper",
    toolLabel: "Handwriting Practice Paper Generator",
    image: "/images/guides/handwriting-practice.webp",
    imageAlt: "Handwriting practice paper with three-line rows, a dashed blue midline, and traced letters",
    relatedTools: [],
    published: true,
    datePublished: "2026-11-16",
    readMinutes: 8,
  },
  {
    slug: "cornell-notes",
    title: "How to Make a Cornell Notes Template",
    description:
      "Set up a printable Cornell notes template with a cue column, notes area, and summary box — and use it for lectures and revision.",
    targetKeyword: "how to cornell notes template",
    toolHref: "/tools/cornell-notes-generator",
    toolLabel: "Cornell Notes Generator",
    image: "/images/guides/cornell-notes.webp",
    imageAlt: "A Cornell notes page with a cue column, notes area, and summary box",
    relatedTools: [],
    published: true,
    datePublished: "2026-11-17",
    readMinutes: 9,
  },
  {
    slug: "graph-paper",
    title: "How to Print Graph Paper",
    description:
      "Print graph paper in the grid size you need — choose the spacing, page size, and layout, then download a print-ready PDF.",
    targetKeyword: "how to printable graph paper",
    toolHref: "/tools/graph-paper-generator",
    toolLabel: "Graph Paper Generator",
    image: "/images/guides/graph-paper.webp",
    imageAlt: "A sheet of graph paper with a square grid and a blue line chart",
    relatedTools: [],
    published: true,
    datePublished: "2026-11-18",
    readMinutes: 9,
  },
  {
    slug: "lined-paper",
    title: "How to Print Lined Paper",
    description:
      "Print lined paper with college, wide, or extra-wide ruling — pick the spacing that suits the writing and print it at actual size.",
    targetKeyword: "how to printable lined paper",
    toolHref: "/tools/lined-paper-generator",
    toolLabel: "Lined Paper Generator",
    image: "/images/guides/lined-paper.webp",
    imageAlt: "A sheet of lined paper with blue cursive writing and a blue pen",
    relatedTools: [],
    published: true,
    datePublished: "2026-11-19",
    readMinutes: 9,
  },
  {
    slug: "handwriting-to-text-reverse",
    title: "How to Convert Handwriting to Text",
    description:
      "Turn handwritten pages back into editable text — what the reverse direction can and cannot do, and the honest limits to expect.",
    targetKeyword: "how to convert handwriting to text",
    toolHref: "/handwriting-to-text",
    toolLabel: "Handwriting to Text",
    image: "/images/guides/handwriting-to-text-reverse.webp",
    imageAlt: "A handwritten page with a blue arrow pointing to a typed page",
    relatedTools: [],
    published: true,
    datePublished: "2026-11-20",
    readMinutes: 9,
  },
  {
    slug: "semi-log-log-log-paper",
    title: "How to Print Semi-Log and Log-Log Graph Paper",
    description:
      "Print semi-log and log-log graph paper for charts that span wide ranges — choose the scale, spacing, and page size.",
    targetKeyword: "how to semi log graph paper",
    toolHref: "/tools/semi-log-paper-generator",
    toolLabel: "Semi-Log Paper Generator",
    image: "/images/guides/semi-log-log-log-paper.webp",
    imageAlt: "Semi-log graph paper with a logarithmic scale and a rising blue curve",
    relatedTools: [],
    published: true,
    datePublished: "2026-11-21",
    readMinutes: 9,
  },
  {
    slug: "isometric-paper",
    title: "How to Print Isometric Graph Paper",
    description:
      "Print isometric graph paper for 3D sketches and technical drawing — set the triangle spacing and download a clean PDF.",
    targetKeyword: "how to isometric graph paper",
    toolHref: "/tools/isometric-paper-generator",
    toolLabel: "Isometric Paper Generator",
    image: "/images/guides/isometric-paper.webp",
    imageAlt: "Isometric graph paper with a triangle grid and a blue 3D cube sketch",
    relatedTools: [],
    published: true,
    datePublished: "2026-11-22",
    readMinutes: 9,
  },
  {
    slug: "handwritten-notes",
    title: "How to Make Handwritten Notes",
    description:
      "Make clean handwritten notes from typed text — choose a readable style, keep the layout simple, and export pages you can print or keep.",
    targetKeyword: "how to handwritten notes",
    toolHref: "/tools/handwritten-notes",
    toolLabel: "Handwritten Notes",
    image: "/images/guides/handwritten-notes.webp",
    imageAlt: "Handwritten study notes on lined paper with a blue underlined heading",
    relatedTools: [],
    published: true,
    datePublished: "2026-11-23",
    readMinutes: 9,
  },
  {
    slug: "engineering-paper",
    title: "How to Print Engineering Paper",
    description:
      "Print engineering paper with the right grid for calculations and sketches — pick the spacing and page size, then print at actual size.",
    targetKeyword: "how to engineering paper",
    toolHref: "/tools/engineering-paper-generator",
    toolLabel: "Engineering Paper Generator",
    image: "/images/guides/engineering-paper.webp",
    imageAlt: "Engineering paper with a fine grid, a blue border, and a technical sketch",
    relatedTools: [],
    published: true,
    datePublished: "2026-11-24",
    readMinutes: 10,
  },
  {
    slug: "handwriting-font",
    title: "How to Use a Handwriting Font Generator",
    description:
      "Preview your words in eleven free handwriting fonts — pick a style for invitations, worksheets, or headings, then export it as a PNG, JPG, or PDF image.",
    targetKeyword: "handwriting font generator",
    toolHref: "/handwriting-font",
    toolLabel: "Handwriting Font Generator",
    image: "/images/guides/handwriting-font.webp",
    imageAlt: "Blue cursive sample letters Aa b c d e on a white page with a blue pen",
    relatedTools: [
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/calligraphy-generator", label: "Calligraphy Generator" },
      { href: "/fancy-text-generator", label: "Fancy Text Generator" },
      { href: "/", label: "Text to Handwriting Converter" },
    ],
    published: true,
    datePublished: "2026-12-03",
    readMinutes: 9,
  },
  {
    slug: "calligraphy-generator",
    title: "How to Use a Calligraphy Generator",
    description:
      "Render your words in Soft Cursive or Ink Flow — pick a style for invitations, cards, or quotes, set up the page, and export it as PNG, JPG, or PDF.",
    targetKeyword: "calligraphy generator",
    toolHref: "/calligraphy-generator",
    toolLabel: "Calligraphy Generator",
    image: "/images/guides/calligraphy-generator.webp",
    imageAlt:
      "Calligraphy-style sample words in flowing blue script on a white page with a pen",
    relatedTools: [
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/handwriting-font", label: "Handwriting Font Generator" },
      { href: "/fancy-text-generator", label: "Fancy Text Generator" },
      { href: "/", label: "Text to Handwriting Converter" },
    ],
    published: true,
    datePublished: "2026-12-06",
    readMinutes: 10,
  },
  {
    slug: "fancy-text-generator",
    title: "How to Use a Fancy Text Generator",
    description:
      "Turn plain words into bold, script, circled, and small-caps Unicode text — pick from eleven styles, copy one, and paste it into any bio, caption, or display name.",
    targetKeyword: "fancy text generator",
    toolHref: "/fancy-text-generator",
    toolLabel: "Fancy Text Generator",
    image: "/images/guides/fancy-text-generator.webp",
    imageAlt:
      "The word SWIRL shown in four fancy text styles — bold script, bubble letters, small caps, and decorative Unicode",
    relatedTools: [
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/calligraphy-generator", label: "Calligraphy Generator" },
      { href: "/handwriting-font", label: "Handwriting Font Generator" },
      { href: "/", label: "Text to Handwriting Converter" },
    ],
    published: true,
    datePublished: "2026-12-08",
    readMinutes: 10,
  },
  {
    slug: "cursive-generator",
    title: "How to Use a Cursive Generator",
    description:
      "Type a name or a quote, pick one of four cursive fonts or ten Unicode script styles, and export it as a PNG, JPG, or PDF — or copy it into a bio or caption.",
    targetKeyword: "cursive generator",
    toolHref: "/cursive-text-generator",
    toolLabel: "Cursive Text Generator",
    image: "/images/guides/cursive-generator.webp",
    imageAlt:
      "The words Happy Birthday, Sara in flowing blue cursive script on a white card",
    relatedTools: [
      { href: "/fancy-text-generator", label: "Fancy Text Generator" },
      { href: "/calligraphy-generator", label: "Calligraphy Generator" },
      { href: "/handwriting-font", label: "Handwriting Font Generator" },
      { href: "/", label: "Text to Handwriting Converter" },
          ],
    published: true,
      datePublished: "2026-12-10",
    readMinutes: 9,
  },
  {
    slug: "handwriting-worksheets",
    title: "How to Make Handwriting Worksheets",
    description:
      "Make printable handwriting worksheets — name tracing, A–Z alphabet practice, and your own word lists on sky, grass, and ground guide lines, exported as a PDF or PNG.",
    targetKeyword: "how to make handwriting worksheets",
    toolHref: "/tools/handwriting-worksheet-generator",
    toolLabel: "Handwriting Worksheet Generator",
    image: "/images/guides/handwriting-worksheets.webp",
    imageAlt:
      "A name-tracing worksheet with Sara in solid blue print, a dotted tracing row, and blank guide-line rows",
    relatedTools: [
      { href: "/tools/handwriting-practice-paper", label: "Handwriting Practice Paper Generator" },
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/tools/handwritten-notes", label: "Handwritten Notes" },
      { href: "/", label: "Text to Handwriting Converter" },
    ],
    published: true,
    datePublished: "2026-12-12",
    readMinutes: 9,
  },
  {
    slug: "hindi-urdu-handwriting",
    title: "How to Convert Hindi and Urdu Text to Handwriting",
    description:
      "Convert Hindi and Urdu text to handwriting — Devanagari in Kalam, Urdu in Noto Nastaliq, mixed with English on one page, exported as PDF, PNG, or JPG.",
    targetKeyword: "hindi and urdu text to handwriting",
    toolHref: "/",
    toolLabel: "Text to Handwriting Converter",
    image: "/images/guides/hindi-urdu-handwriting.webp",
    imageAlt:
      "A lined notebook page with Class Notes in blue cursive, a Hindi line in Devanagari, and an Urdu line in Nastaliq, beside a blue pen",
    relatedTools: [
      { href: "/tools/handwritten-notes", label: "Handwritten Notes" },
      { href: "/handwriting-font", label: "Handwriting Font Generator" },
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/tools/text-to-handwriting-pdf", label: "Text to Handwriting PDF" },
    ],
    published: true,
    datePublished: "2026-12-14",
    readMinutes: 9,
  },
  {
    slug: "handwritten-christmas-card",
    title: "How to Make a Handwritten Christmas Card",
    description:
      "Make a handwritten Christmas card message with the text to handwriting converter — Soft Cursive on blank A5, print on card stock or send as a PNG, with original message examples.",
    targetKeyword: "handwritten christmas card",
    toolHref: "/",
    toolLabel: "Text to Handwriting Converter",
    image: "/images/guides/handwritten-christmas-card.webp",
    imageAlt:
      "A cream Christmas card with Merry Christmas in flowing blue cursive beside a blue pen and a small green pine sprig",
    relatedTools: [
      { href: "/calligraphy-generator", label: "Calligraphy Generator" },
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/handwriting-font", label: "Handwriting Font Generator" },
      { href: "/tools/handwritten-notes", label: "Handwritten Notes" },
    ],
    published: true,
    datePublished: "2026-12-16",
    readMinutes: 9,
  },
  {
    slug: "cursive-laws-by-state",
    title: "Cursive Is Back: Which States Require It in 2026",
    description:
      "24 states now require cursive in public schools — 17 by law, 7 by standards — after Idaho, Georgia, New Jersey, Pennsylvania and Florida added it in 2025-2026. Full state-by-state list, checked 17 December 2026.",
    targetKeyword: "states that require cursive",
    toolHref: "/cursive-text-generator",
    toolLabel: "Cursive Text Generator",
    image: "/images/guides/cursive-laws-by-state.webp",
    imageAlt:
      "An open lined notebook with the cursive alphabet written in blue ink beside a blue fountain pen",
    relatedTools: [
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      {
        href: "/tools/handwriting-worksheet-generator",
        label: "Handwriting Worksheet Generator",
      },
      { href: "/handwriting-font", label: "Handwriting Font Generator" },
      { href: "/calligraphy-generator", label: "Calligraphy Generator" },
    ],
    published: true,
    datePublished: "2026-12-17",
    readMinutes: 8,
  },
  {
    slug: "handwritten-thank-you-note",
    title: "How to Write a Handwritten Thank-You Note",
    description:
      "Write a handwritten thank-you note with the text to handwriting converter — name the specific gift, add one true sentence, print on A5 card stock or send as a PNG, with original examples.",
    targetKeyword: "handwritten thank you note",
    toolHref: "/",
    toolLabel: "Text to Handwriting Converter",
    image: "/images/guides/handwritten-thank-you-note.webp",
    imageAlt:
      "A cream thank-you note card with Thank You in flowing blue cursive beside a blue fountain pen and a sprig of greenery",
    relatedTools: [
      { href: "/calligraphy-generator", label: "Calligraphy Generator" },
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/signature-generator", label: "Signature Generator" },
      { href: "/tools/handwritten-notes", label: "Handwritten Notes" },
    ],
    published: true,
    datePublished: "2026-12-19",
    readMinutes: 8,
  },
  {
    slug: "letter-from-santa",
    title: "How to Write a Letter from Santa",
    description:
      "Write a letter from Santa with the text to handwriting converter — type the reply yourself, render it in Soft Cursive on blank paper, print it for Christmas Eve or morning, with original example letters.",
    targetKeyword: "letter from santa",
    toolHref: "/",
    toolLabel: "Text to Handwriting Converter",
    image: "/images/guides/letter-from-santa.webp",
    imageAlt:
      "A cream sheet of paper with Dear Emma written in blue cursive beside a blue fountain pen, a pine sprig and a red ribbon",
    relatedTools: [
      { href: "/calligraphy-generator", label: "Calligraphy Generator" },
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/signature-generator", label: "Signature Generator" },
      { href: "/tools/handwritten-notes", label: "Handwritten Notes" },
    ],
    published: true,
    datePublished: "2026-12-21",
    readMinutes: 8,
  },
  {
    slug: "handwritten-birthday-card",
    title: "How to Make a Handwritten Birthday Card",
    description:
      "Make a handwritten birthday card with the text to handwriting converter — what to write by relationship, milestone and belated wording, Soft Cursive on blank A5, print on card stock or send as a PNG.",
    targetKeyword: "handwritten birthday card",
    toolHref: "/",
    toolLabel: "Text to Handwriting Converter",
    image: "/images/guides/handwritten-birthday-card.webp",
    imageAlt:
      "A cream birthday card with Happy Birthday in flowing blue cursive beside a blue fountain pen and a sprig of greenery",
    relatedTools: [
      { href: "/calligraphy-generator", label: "Calligraphy Generator" },
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/signature-generator", label: "Signature Generator" },
      { href: "/invitation-maker", label: "Invitation Maker" },
    ],
    published: true,
    datePublished: "2026-12-23",
    readMinutes: 8,
  },
  {
    slug: "handwritten-new-year-card",
    title: "How to Write a Handwritten New Year Card",
    description:
      "Write a handwritten New Year card with the text to handwriting converter — one line looking back, one line looking ahead, original examples by relationship, Soft Cursive on blank A5.",
    targetKeyword: "handwritten new year card",
    toolHref: "/",
    toolLabel: "Text to Handwriting Converter",
    image: "/images/guides/handwritten-new-year-card.webp",
    imageAlt:
      "A cream New Year card with Happy New Year in flowing blue cursive beside a blue fountain pen and small gold sparkles",
    relatedTools: [
      { href: "/calligraphy-generator", label: "Calligraphy Generator" },
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/signature-generator", label: "Signature Generator" },
      { href: "/tools/handwritten-notes", label: "Handwritten Notes" },
    ],
    published: true,
    datePublished: "2026-12-25",
    readMinutes: 8,
  },
  {
    slug: "handwritten-new-year-resolutions",
    title: "How to Write Handwritten New Year Resolutions",
    description:
      "Write handwritten New Year resolutions that survive February — specific, small, dated lines, original examples by area, a one-page layout, Soft Cursive on lined paper.",
    targetKeyword: "handwritten new year resolutions",
    toolHref: "/",
    toolLabel: "Text to Handwriting Converter",
    image: "/images/guides/handwritten-new-year-resolutions.webp",
    imageAlt:
      "A cream lined page with My 2027 Resolutions and a short list in flowing blue cursive beside a blue fountain pen and small gold sparkles",
    relatedTools: [
      { href: "/calligraphy-generator", label: "Calligraphy Generator" },
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/handwriting-font", label: "Handwriting Font Generator" },
      { href: "/tools/handwritten-notes", label: "Handwritten Notes" },
    ],
    published: true,
    datePublished: "2026-12-27",
    readMinutes: 8,
  },
  {
    slug: "handwritten-journal",
    title: "How to Start a Handwritten Journal",
    description:
      "Start a handwritten journal that survives February — a five-minute daily layout, original prompts by situation, restarting after missed days, Soft Cursive on lined paper.",
    targetKeyword: "handwritten journal",
    toolHref: "/",
    toolLabel: "Text to Handwriting Converter",
    image: "/images/guides/handwritten-journal.webp",
    imageAlt:
      "An open cream lined journal with 1 January 2027 in flowing blue cursive beside a blue fountain pen and small gold sparkles",
    relatedTools: [
      { href: "/calligraphy-generator", label: "Calligraphy Generator" },
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/handwriting-font", label: "Handwriting Font Generator" },
      { href: "/tools/handwritten-notes", label: "Handwritten Notes" },
    ],
    published: true,
    datePublished: "2026-12-29",
    readMinutes: 8,
  },
  {
    slug: "letter-to-your-future-self",
    title: "How to Write a Letter to Your Future Self",
    description:
      "Write a letter to your future self worth opening — pick the opening date, six prompts, original example openings and closings, seal and store it, Soft Cursive on blank paper.",
    targetKeyword: "letter to your future self",
    toolHref: "/",
    toolLabel: "Text to Handwriting Converter",
    image: "/images/guides/letter-to-your-future-self.webp",
    imageAlt:
      "A cream sheet with Dear Future Me in flowing blue cursive beside a sealed cream envelope and a blue fountain pen",
    relatedTools: [
      { href: "/calligraphy-generator", label: "Calligraphy Generator" },
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/handwriting-font", label: "Handwriting Font Generator" },
      { href: "/tools/handwritten-notes", label: "Handwritten Notes" },
    ],
    published: true,
    datePublished: "2026-12-31",
    readMinutes: 8,
  },
  {
    slug: "improve-your-handwriting",
    title: "How to Improve Your Handwriting",
    description:
      "Improve your handwriting with a fifteen-minute daily routine — diagnose legibility, consistency or speed first, practise one letter family a day, and check progress weekly.",
    targetKeyword: "how to improve your handwriting",
    toolHref: "/tools/handwriting-practice-paper",
    toolLabel: "Handwriting Practice Paper Generator",
    image: "/images/guides/improve-your-handwriting.webp",
    imageAlt:
      "An open cream lined practice notebook with rows of Aa Bb Cc in blue cursive beside a blue fountain pen",
    relatedTools: [
      { href: "/tools/handwriting-worksheet-generator", label: "Handwriting Worksheet Generator" },
      { href: "/", label: "Text to Handwriting Converter" },
      { href: "/cursive-text-generator", label: "Cursive Text Generator" },
      { href: "/tools/handwritten-notes", label: "Handwritten Notes" },
    ],
    published: true,
    datePublished: "2027-01-02",
    readMinutes: 9,
  },
];

export function getPublishedGuides(): Guide[] {
  return guides.filter((guide) => guide.published);
}

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function getPublishedGuide(slug: string): Guide | undefined {
  const guide = getGuide(slug);
  return guide?.published ? guide : undefined;
}
