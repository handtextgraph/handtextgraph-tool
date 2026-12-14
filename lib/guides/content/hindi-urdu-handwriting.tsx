import Link from "next/link";

/**
 * Guide #21 — "How to Convert Hindi and Urdu Text to Handwriting".
 *
 * Every capability claim here was checked against the real tool before
 * writing — the live converter on handtextgraph.com (tested
 * 2026-12-14: Hindi, Urdu and Mixed sample chips, Roman Urdu input,
 * mixed-direction lines, export buttons, and a Latin style change
 * with Hindi/Urdu text in the editor) and the local clone
 * (components/HandwritingTool.tsx sampleTexts + export controls,
 * lib/handwriting.ts scriptOf / scriptFont / drawLine, app/page.tsx
 * Hindi and Urdu section). Verified facts: detection is word by
 * word by Unicode script range — Devanagari (U+0900–U+097F) renders
 * in Kalam, Arabic-script (U+0600–U+06FF and friends) renders in
 * Noto Nastaliq Urdu, Latin keeps the chosen one of ten styles.
 * Sample chips under "Try a sample": English note, Hindi, Urdu,
 * Mixed, Long passage. Hindi sample is "मेरी दिनचर्या" plus two
 * lines; Urdu sample is "میری روزمرہ زندگی" plus two lines; Mixed
 * is an English photosynthesis heading and sentence, one Hindi
 * line, one Urdu line. Roman Urdu typed in Latin letters stays
 * Latin handwriting — tested live 2026-12-14, no transliteration.
 * A single Urdu word inside an English line sits inline in its
 * typed position (tested live). Lines starting with an Urdu word
 * are laid out right to left. Exports: Download PDF, Download PNG,
 * Download JPG, Download ZIP — all pages (PNG), Download ZIP —
 * all pages (JPG); Export resolution 150 DPI — efficient,
 * 225 DPI — balanced (default), 300 DPI — print; transparent PNG
 * background option, PNG only. Changing the Latin style (Clear
 * Print to Ink Flow, tested live) changes English only; Hindi
 * stays Kalam and Urdu stays Noto Nastaliq Urdu, because the other
 * styles have no Devanagari or Urdu letterforms. Non-Latin words
 * are drawn whole, word by word, so Devanagari vowel signs and
 * Urdu letter joins shape correctly; per-letter natural variation
 * applies to Latin text only. Everything runs in the browser, no
 * account; longer text flows across pages. Limits stated plainly:
 * no Roman Urdu or Hinglish conversion, no translation, one font
 * per script, and the result is generated handwriting-style text,
 * not the reader's own handwriting. Nothing here invents a
 * feature, a number, or a claim.
 */

export const hindiUrduHandwritingFaqs: readonly {
  question: string;
  answer: string;
}[] = [
  {
    question:
      "Can I type Roman Urdu or Hinglish and get Urdu or Hindi handwriting?",
    answer:
      "No — and this is the most common surprise, so it is worth stating plainly. The converter detects script, not language. Roman Urdu such as \u201CMeri rozmarra zindagi\u201D is written in Latin letters, so it renders as Latin handwriting in the style you chose; it is not transliterated into Nastaliq. The same applies to Hinglish. To get Urdu handwriting, type or paste the words in Urdu script; to get Hindi handwriting, use Devanagari. Most phone and computer keyboards can add an Urdu or Hindi keyboard in their language settings, and pasted text from any document works just as well as typing.",
  },
  {
    question:
      "I changed the handwriting style, but the Hindi and Urdu lines look the same — why?",
    answer:
      "Because the style picker controls Latin text only. Hindi words always render in Kalam, the one handwriting font here with a Devanagari design, and Urdu words always render in Noto Nastaliq Urdu. The other nine styles simply have no Devanagari or Urdu letterforms to draw with, so switching from Clear Print to Ink Flow changes your English heading and leaves the Hindi and Urdu lines untouched. If a page is entirely Hindi or entirely Urdu, the style choice will not change it at all — ink colour, paper, font size, and line spacing are the controls that still make a difference.",
  },
  {
    question: "How do Urdu lines read on the finished page?",
    answer:
      "Right to left, as Urdu should. A line that starts with an Urdu word is laid out from the right, so the first word you typed sits at the right-hand end of the line and the sentence finishes at the left, full stop included. Each word is drawn as a whole, so the letter joins inside a word stay correct. One practical tip: keep a long English phrase and a long Urdu sentence on separate lines rather than in one line. A single Urdu word inside an English sentence works well inline, but whole sentences in each language are far easier to read — and to check in the preview — on lines of their own.",
  },
  {
    question:
      "Can one page mix English, Hindi, and Urdu together?",
    answer:
      "Yes. Detection works word by word, so a single page can carry an English heading, an explanation in Hindi, and a quote in Urdu, each in its proper font and the same ink. The Mixed sample chip in the converter shows exactly this: an English photosynthesis heading and sentence, then a Hindi line, then an Urdu line. For your own page, the reliable structure is one language per line — heading first, then each language in its own paragraph — because that is how the direction of each line stays unambiguous.",
  },
  {
    question:
      "Which export should I use for a Hindi or Urdu page?",
    answer:
      "The same choices as any other page. PDF keeps a multi-page document together and is the practical option for printing; PNG suits a single page going into a document or slides; JPG is the lightweight option for sharing; and the two ZIP buttons download every page at once as PNGs or JPGs. Under Export resolution, 225 DPI — balanced is the default and suits most uses, 300 DPI — print is the one to pick for a page that will actually be printed, and 150 DPI — efficient keeps files small. The script makes no difference to the export — what the preview shows is what the file contains, so read the preview once before you download.",
  },
  {
    question:
      "Will the result look like my own Hindi or Urdu handwriting?",
    answer:
      "No, and it should not be presented as if it does. The page is generated: Hindi is set in the Kalam font and Urdu in Noto Nastaliq Urdu, drawn word by word with slight variation, which gives a convincing handwritten look but not your personal hand. That is fine for notes, worksheets, practice material, cards, and drafts — the jobs this tool is built for. Where a school, exam, or workplace requires your real handwriting, write it by hand. Used honestly, the converter is simply the fastest way to get typed Hindi, Urdu, and English onto one page that looks written rather than typed.",
  },
];

export function HindiUrduHandwritingGuideBody() {
  return (
    <>
      <p>
        Most text-to-handwriting tools quietly assume English. Type
        Hindi or Urdu into them and you get boxes, broken letters,
        or a plain typed font wearing a handwriting costume. The{" "}
        <Link
          href="/"
          className="font-bold text-brand-blue hover:underline"
        >
          text to handwriting converter
        </Link>{" "}
        on this site handles both scripts properly: Hindi written
        in Devanagari renders in a Devanagari handwriting font,
        Urdu renders in Nastaliq, and English can sit on the same
        page in the style you choose. This guide shows how it
        works, with a worked example you can follow in a few
        minutes — and it is honest about the two limits that catch
        people out.
      </p>
      <p>
        The short version: type or paste your words in the script
        you want on the page. That one sentence is the whole
        method, and everything below is detail — which font each
        script uses, how mixed pages behave, and why Roman Urdu
        stays Roman.
      </p>

      <h2>How the converter detects Hindi, Urdu, and English</h2>
      <p>
        Detection works word by word. As the page is drawn, each
        word is checked for its script. A word in Devanagari —
        the script Hindi is written in — is drawn in{" "}
        <strong>Kalam</strong>, the handwriting font here that has
        a Devanagari design. A word in Urdu script is drawn in{" "}
        <strong>Noto Nastaliq Urdu</strong>, the sloping,
        stacked style Urdu is conventionally written in. Latin
        words keep whichever of the ten handwriting styles you
        picked, from Clear Print to Ink Flow. The converter even
        says so under the sample chips: Hindi words render in
        Kalam and Urdu words in Noto Nastaliq Urdu; Latin text
        keeps the handwriting style you choose.
      </p>
      <p>
        Because the check is per word rather than per document,
        languages can share a page without any setting to flip.
        There is no language menu to find and no mode to switch
        before you type. Paste a paragraph that moves between
        English and Hindi and each word takes its own font
        automatically, in the same ink, on the same ruled lines.
        If you have used the converter for English before, the{" "}
        <Link
          href="/guides/text-to-handwriting"
          className="font-bold text-brand-blue hover:underline"
        >
          text to handwriting guide
        </Link>{" "}
        covers the general controls; this guide concentrates on
        what changes when the script does.
      </p>
      <p>
        One piece of fine print is worth knowing early, because
        it explains the look of the result. Devanagari vowel
        signs wrap around their consonants, and Urdu letters join
        to their neighbours, so a Hindi or Urdu word only shapes
        correctly when it is drawn as a whole. The converter
        therefore draws non-Latin words word by word, while Latin
        words get per-letter variation — each letter slightly
        different in size, position, and ink. In practice this
        means English text has a looser, more irregular rhythm
        and Hindi and Urdu lines look a little more even. That is
        not a fault; it is the price of correct letterforms, and
        it is far better than the alternative of broken conjuncts
        and disconnected Urdu letters.
      </p>

      <h2>Worked example: one page in English, Hindi, and Urdu</h2>
      <p>
        The example makes a short class-notes page: an English
        heading, a Hindi explanation, and an Urdu line — the
        exact combination students in India and Pakistan actually
        need. Follow it once and any combination of the three
        languages works the same way.
      </p>

      <h3>Step 1 — Start from the Mixed sample</h3>
      <p>
        Open the converter and look for <strong>Try a sample</strong>{" "}
        above the editor. There are five chips — English note,
        Hindi, Urdu, Mixed, and Long passage. Click{" "}
        <strong>Mixed</strong> first, even if you plan to write
        your own text: it loads an English heading,{" "}
        <em>Class Notes — Photosynthesis</em>, an English sentence
        about plants converting light energy, then the same idea
        in Hindi and in Urdu. In the preview you can see all
        three scripts on one page in the same blue ink — English
        in the chosen handwriting style, Hindi in Devanagari,
        Urdu in taller, descending Nastaliq. The Hindi and Urdu
        chips load a short daily-routine passage in each language
        if you want to see a full page of one script.
      </p>

      <h3>Step 2 — Replace the sample with your own text</h3>
      <p>
        Clear the editor and type or paste your page, one
        language per line. For example, an English heading, a
        Hindi line such as{" "}
        <span lang="hi">प्रकाश संश्लेषण में पौधे सूर्य के प्रकाश का उपयोग करते हैं।</span>{" "}
        and an Urdu line such as{" "}
        <span lang="ur">پودے سورج کی روشنی سے توانائی بناتے ہیں۔</span>{" "}
        Keep the heading on its own line and leave a blank line
        between sections, just as you would in a real notebook.
        If your keyboard is set to English, add a Hindi or Urdu
        keyboard in your device&apos;s language settings, or
        paste the text from a document — the converter does not
        care where the words came from, only which script they
        are in.
      </p>

      <h3>Step 3 — Pick a style and ink for the English</h3>
      <p>
        Choose a handwriting style and ink colour as usual —
        blue reads as a pen on notebook paper, black is sharpest
        for printing. Remember what the style picker does and
        does not reach: it changes the English heading, while
        the Hindi line stays in Kalam and the Urdu line stays in
        Noto Nastaliq Urdu. Try switching styles once with the
        Mixed sample loaded and watch only the English change.
        Knowing this saves the confused minute most people spend
        wondering why their Urdu did not turn cursive.
      </p>

      <h3>Step 4 — Give Nastaliq room, then read the preview</h3>
      <p>
        Urdu in Nastaliq is tall: words stack and descend below
        the line in a way Latin and Devanagari text do not. If
        Urdu lines feel crowded against the ruling, increase the
        line spacing a little and, if needed, drop the font size
        a step — the page will breathe and the joins will stay
        clear. Then read the preview properly, line by line.
        Check that the Hindi vowel signs sit where they should,
        that the Urdu line reads right to left with its full
        stop at the left-hand end, and that no word has landed
        in the wrong font. The preview is the page, so anything
        wrong there will be wrong in the download.
      </p>

      <h3>Step 5 — Export the page</h3>
      <p>
        Five buttons finish the job: <strong>Download PDF</strong>
        , <strong>Download PNG</strong>,{" "}
        <strong>Download JPG</strong>, and two ZIP options that
        bundle every page as PNGs or JPGs. For a printed page,
        choose PDF and set Export resolution to{" "}
        <strong>300 DPI — print</strong>; the default, 225 DPI —
        balanced, suits sharing and screens, and 150 DPI —
        efficient keeps files small. Longer text flows across
        pages automatically, so a full set of bilingual notes
        exports as one document. Everything runs in your
        browser and no account is needed, which also means your
        text is not sent away to be converted.
      </p>

      <h2>Hindi in Devanagari: what to expect</h2>
      <p>
        Hindi is the simpler of the two. Devanagari reads left
        to right, sits on the line like English, and Kalam gives
        it a friendly, slightly uneven hand-drawn rhythm that
        matches the Latin styles well. Headings, explanations,
        and full Hindi paragraphs all behave as you would expect,
        and the Hindi sample chip — a short passage beginning{" "}
        <span lang="hi">मेरी दिनचर्या</span> — shows the look
        before you commit your own words.
      </p>
      <p>
        Two habits keep Hindi pages clean. First, punctuate in
        Hindi: end sentences with the danda (।) rather than a
        Latin full stop, because the danda is drawn as part of
        the Hindi word and sits at the right height. Second,
        proofread in the preview rather than the editor. Vowel
        signs and conjuncts are exactly the characters that look
        fine typed and reveal a typo only when drawn large, and
        the preview shows them at page size. For study pages
        more generally, the{" "}
        <Link
          href="/guides/handwritten-notes"
          className="font-bold text-brand-blue hover:underline"
        >
          handwritten notes guide
        </Link>{" "}
        covers structuring a page you will actually re-read,
        whichever language it is in.
      </p>

      <h2>Urdu in Nastaliq: direction, spacing, and Roman Urdu</h2>
      <p>
        Urdu asks for a little more care, starting with
        direction. A line that begins with an Urdu word is laid
        out right to left: the first word you typed appears at
        the right-hand end of the line and the sentence runs
        towards the left, finishing with its full stop (۔) at
        the far end. Type the sentence in normal Urdu order and
        the page takes care of the rest — do not reverse your
        words by hand. The Urdu sample chip, beginning{" "}
        <span lang="ur">میری روزمرہ زندگی</span>, is the quickest
        way to see the direction and the tall Nastaliq shapes
        working together.
      </p>
      <p>
        The limit to know before you start is Roman Urdu. A
        great deal of everyday Urdu is typed in Latin letters —
        <em> meri rozmarra zindagi</em> — and the converter will
        render that faithfully as Latin handwriting, because
        Latin letters are what it sees. It does not transliterate
        Roman Urdu into Nastaliq, and it does not translate
        between languages either. If the finished page must be
        in Urdu script, the words must go in as Urdu script:
        switch your keyboard to Urdu, or paste from a document
        that already has the text in script. The same rule
        applies to Hinglish and Hindi.
      </p>
      <p>
        Spacing is the other Urdu-specific setting. Nastaliq
        words descend steeply, so a line spacing that suits
        English can make Urdu lines touch the ruling below.
        Nudging line spacing up — and keeping font size moderate
        — fixes it without changing anything else on the page.
        If a page is mostly Urdu with an English heading, set
        the spacing for the Urdu and let the heading enjoy the
        extra air; the reverse order is what produces cramped,
        hard-to-read lines.
      </p>

      <h2>Mixing languages without the page falling apart</h2>
      <p>
        Mixed pages are where word-by-word detection earns its
        keep, and one structural rule makes them reliable: whole
        sentences get their own lines. An English heading, then
        Hindi, then Urdu — the Mixed sample&apos;s layout — keeps
        every line&apos;s direction unambiguous and is easy to
        proofread. Within an English sentence, a single Urdu or
        Hindi word sits inline exactly where you typed it, which
        is perfect for vocabulary notes:{" "}
        <em>The word kitaab means </em>
        <span lang="ur">کتاب</span>
        <em> in Urdu</em> renders with the Urdu word in Nastaliq
        between its English neighbours, a little taller than the
        words around it.
      </p>
      <p>
        What to avoid is a long English phrase and a long Urdu
        phrase sharing one line and competing for direction.
        Either language can win the line, but the reader loses.
        Put the translation on the next line instead — it reads
        better, it matches how bilingual notes are actually
        written, and if one language later needs editing, the
        other line is untouched. The same applies to Hindi and
        English, even though both run left to right: separate
        lines, clear structure, no surprises in the preview.
      </p>

      <h2>What the converter does not do</h2>
      <p>
        An honest summary, because each of these is a real
        expectation people arrive with. It does not convert
        Roman Urdu or Hinglish into Urdu or Hindi script. It
        does not translate. It offers one font per script —
        Kalam for Hindi, Noto Nastaliq Urdu for Urdu — so there
        is no cursive Hindi or print-style Urdu to choose, and
        the Latin style picker will never change how those lines
        look. And the result is generated handwriting-style
        text, not your own hand: use it for notes, worksheets,
        practice pages, cards, and drafts, and write by hand
        where your real handwriting is required.
      </p>
      <p>
        Within those limits, the workflow is genuinely short:
        paste text in the script you want, structure it one
        language per line, set ink and spacing, read the
        preview, and export. A page that moves between English,
        Hindi, and Urdu — the page most other converters cannot
        produce at all — takes the same few minutes as an
        English-only one. Start with the Mixed sample, replace
        its lines with yours, and the first page you download
        should be the one you meant to make.
      </p>
    </>
  );
}
