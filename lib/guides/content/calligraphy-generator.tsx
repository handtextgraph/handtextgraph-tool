import Link from "next/link";

/**
 * Guide #17 — "How to Use a Calligraphy Generator".
 *
 * Every capability claim here was checked against the real tool before
 * writing (lib/stage5-content.ts, "calligraphy-generator" entry, and
 * app/calligraphy-generator/page.tsx):
 * the tool renders typed text in calligraphic handwriting styles
 * using the site's handwriting engine — Soft Cursive and Ink Flow
 * are the two calligraphic styles in the style picker, out of ten
 * styles total (the other eight are Clear Print, Clean Notes,
 * Practice Sheet, Rounded Ink, Neat Margin, Lecture Fast, Lab Record,
 * and Daily Notebook); font size runs 24 to 44, line spacing 1.2 to
 * 2.2, word spacing 0.8 to 1.6, letter spacing -1 to 5; Natural
 * Variation runs 0.05 to 0.9 with a default of 0.38; Page Tilt runs
 * 0 to 0.6; paper is blank, lined, or grid; ink is blue or black;
 * page sizes are A3, A4, A5, US Letter, and US Legal, portrait or
 * landscape; export is the current page or the whole document as
 * PNG, JPG, or PDF, and a ZIP download packs every page as separate
 * PNG or JPG files; own .ttf/.otf upload up to 5 MB, session-only,
 * also available in the main handwriting studio; the handwriting
 * worksheet generator in cursive mode makes tracing sheets with a
 * model row, dotted tracing rows, and blank practice rows. It is
 * NOT a calligraphy pen simulator — it does not reproduce pen
 * angle, pressure, or stroke order. The rendered result is made in
 * the browser, with nothing uploaded. Nothing here invents a
 * feature, a number, or a claim.
 */

export const calligraphyGeneratorFaqs: readonly {
  question: string;
  answer: string;
}[] = [
  {
    question: "Is this a real calligraphy pen simulator?",
    answer:
      "No. It renders your typed text in calligraphic handwriting styles — Soft Cursive and Ink Flow. You type words; you do not draw strokes, and nothing here reproduces pen angle, pressure, or stroke order, which is what a broad-nib or brush pen actually does.",
  },
  {
    question: "Which style is best for a wedding invitation?",
    answer:
      "Soft Cursive for the names and one or two lines — it stays readable across a page. Ink Flow suits a single name or one short line, where its heavier, brush-like weight is the point. Set the details people must actually read, such as the venue and the time, in a plain print style instead of either script.",
  },
  {
    question: "What can I export, and in which formats?",
    answer:
      "Export the current page or the whole document as PNG, JPG, or PDF. PNG suits a single page for a card or a post; a multi-page PDF suits a set of practice pages or a letter. A ZIP download packs every page as separate PNG or JPG files in one file.",
  },
  {
    question: "Can I use my own handwriting font for calligraphy-style pages?",
    answer:
      "Yes. Upload a .ttf or .otf font file of 5 MB or less and it becomes a selectable style in the studio, so your own lettering can drive the same pages. The uploaded font lives in the current browser tab only and is gone after a refresh, so re-upload it for a new session.",
  },
  {
    question: "How is this different from the cursive text generator?",
    answer:
      "This page renders full pages in the handwriting engine, in flowing styles, on lined, blank, or graph paper, and exports PDF, PNG, or JPG. The cursive text generator makes short designs — a name, a heading, a quote — as an image in four named cursive fonts, or as copy-paste Unicode script text for bios and captions. Use this page for pages, and the cursive generator for short display text.",
  },
  {
    question: "Can I learn real calligraphy with it?",
    answer:
      "Not the strokes themselves — the tool renders typed text, it does not teach your hand how a pen behaves. To practise, make tracing sheets in the handwriting worksheet generator in cursive mode, trace the model row, then copy it freehand on the blank rows. Short daily practice on a few letters beats one long session.",
  },
];

export function CalligraphyGeneratorGuideBody() {
  return (
    <>
      <p>
        A calligraphy generator lets you type words and see them
        rendered in flowing, calligraphic lettering — slanted, joined
        letterforms with the look of a fine pen — and then save the
        result as a page you can print or share. It is the quick way to
        give a heading, a name, a quote, or an invitation line a
        handwritten flourish without picking up a pen or installing
        anything.
      </p>
      <p>
        The{" "}
        <Link
          href="/calligraphy-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          calligraphy generator
        </Link>{" "}
        on this site renders your words in two calligraphic styles —
        Soft Cursive and Ink Flow — using the site&apos;s handwriting
        engine, on blank, lined, or graph paper. It exports the page as
        a PNG, JPG, or PDF image, and the whole thing is made in your
        browser, with nothing uploaded. This guide walks through using
        it, choosing a style, setting up the page, and the honest
        limits — including what it does not do.
      </p>

      <h2>How to use the calligraphy generator in three steps</h2>

      <h3>Step 1 — Type the text you want in calligraphy</h3>
      <p>
        Start with the words themselves: a name, a heading, a date, or
        one or two lines of a quote. Short text works best here,
        because calligraphy is decoration — a heading, a name, a date —
        and a full page of flowing script is hard to read, however
        pretty the first line looks. If you need a whole page of notes
        or an assignment, the{" "}
        <Link href="/" className="font-bold text-brand-blue hover:underline">
          text to handwriting converter
        </Link>{" "}
        is the right tool instead: it renders full pages on lined or
        blank paper and exports them as a multi-page PDF.
      </p>

      <h3>Step 2 — Choose Soft Cursive or Ink Flow</h3>
      <p>
        Open the style picker and choose one of the two calligraphic
        styles. Soft Cursive is flowing, slanted, and even — like neat
        cursive written with a fine pen — and it stays readable across
        a whole page, which makes it the safe choice for invitations,
        headings, and quotes. Ink Flow is heavier, with a brush-like
        weight and more contrast between strokes; it suits a single
        line, a name, or a short quote, where the boldness is the
        point. Try your actual words in both before you commit: a name
        that looks elegant in Ink Flow at a large size may crowd when
        it is smaller, and a quote that reads well in Soft Cursive may
        look thin in the other style. The other eight styles in the
        picker — Clear Print, Clean Notes, Practice Sheet, Rounded Ink,
        Neat Margin, Lecture Fast, Lab Record, and Daily Notebook —
        are print or note styles, not calligraphy: use them when the
        words must be read quickly rather than admired.
      </p>

      <h3>Step 3 — Set the page and export it</h3>
      <p>
        Set the size to match where the words will be read: font size
        runs from 24 to 44, so 36 to 44 gives a heading or a name room
        to show its flow, while 30 to 36 keeps a short quote together.
        Pick the paper — blank for letters and invitations, where the
        writing should float free; lined for practice pages, where the
        ruling keeps the writing level — and the ink: blue reads softer
        and more handwritten, black prints more sharply. Then export
        the current page or the whole document as a PNG, JPG, or PDF.
        PNG suits a single page for a card or a post; a multi-page PDF
        suits a set of practice pages or a letter. Print one test page
        at actual size before the full set.
      </p>

      <h2>The two calligraphy styles at a glance</h2>
      <p>
        Both styles come from the same handwriting engine, but they
        suit different jobs. Pick by what the words are for, not by
        which one looks prettiest in the preview.
      </p>
      <ul>
        <li>
          <strong>Soft Cursive</strong> — flowing, slanted, and even,
          like neat cursive written with a fine pen. Best for
          invitations, headings, quotes, and practice pages; the only
          one of the two that stays readable across a whole page.
        </li>
        <li>
          <strong>Ink Flow</strong> — heavier, with a brush-like weight
          and more contrast between strokes. Best for a single line, a
          name, or a short quote, where the boldness is the point; a
          whole page in Ink Flow tires the eye, so save it for short
          text.
        </li>
      </ul>
      <p>
        Whichever you pick, keep calligraphy-style text short. Put the
        calligraphy heading on top and set the body in a plain print
        style such as Clean Notes: the contrast makes the heading stand
        out and keeps the page readable. For short display text such
        as a name on a certificate, the{" "}
        <Link
          href="/cursive-text-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          cursive text generator
        </Link>{" "}
        makes a name or heading as an image in four named cursive
        fonts, and for playful headings the{" "}
        <Link
          href="/fancy-text-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          fancy text generator
        </Link>{" "}
        offers decorative styles instead.
      </p>

      <h2>Invitations, cards, and quotes: picking the right setup</h2>
      <p>
        The job decides the setup. For an invitation, use a calligraphy
        style for the short, decorative parts — the names, the date, one
        line — and a plain print style for everything people must
        actually read, such as the venue and the time. A whole
        invitation set in script is hard to read however pretty the
        first line looks. For a card, one short quote in Soft Cursive
        on blank paper, in blue ink, reads like a handwritten note; a
        poster wants a single line, large, in Ink Flow, with plenty of
        empty space around it. For practice pages, lined paper and Soft
        Cursive keep the writing level and legible, and a multi-page
        PDF exports the whole set at once.
      </p>
      <p>
        Match the page size to your printer paper before you export:
        A3, A4, A5, US Letter, and US Legal are all available, in
        portrait or landscape. A heading made for A4 will not sit the
        same way on a small card, so set the size first, render, and
        check the preview at the size it will be read — on screen at
        full width, or printed — before you export the final version.
      </p>

      <h2>Fine-tuning the page: spacing, variation, and tilt</h2>
      <p>
        Once the style is right, the small controls decide whether the
        page reads as handwriting or as a font. Line spacing runs from
        1.2 to 2.2, and calligraphy needs air — 1.5 or wider suits it
        better than tight spacing. Word spacing runs from 0.8 to 1.6
        and letter spacing from −1 to 5; leave letter spacing near 0,
        because opening it up breaks the joins that make cursive look
        connected.
      </p>
      <p>
        Natural Variation, from 0.05 to 0.9 with a default of 0.38,
        decides how regular the letterforms look. For calligraphy-style
        pages a middle value suits most work: low variation looks
        printed, high variation looks hurried. Page Tilt, from 0 to
        0.6, adds a slight random rotation to each line; a small amount
        suits a personal letter, while none at all suits a formal
        invitation. Change one control at a time and re-render — two
        changes at once make it hard to tell which one helped.
      </p>

      <h2>Practising the letterforms by hand</h2>
      <p>
        This tool renders typed text — it does not teach your hand the
        strokes. If you want to learn the letterforms themselves, print
        practice sheets: use the{" "}
        <Link
          href="/tools/handwriting-worksheet-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          handwriting worksheet generator
        </Link>{" "}
        in cursive mode to make tracing sheets from the same words,
        with a model row, dotted tracing rows, and blank practice rows.
        Trace the model, then copy it freehand on the blank rows, and
        compare the two.
      </p>
      <p>
        Practise the shapes that cause trouble, not whole sentences.
        Capitals are the usual problem — a flowing capital takes more
        space and more control than a small letter — so make a sheet of
        the capitals in the names you actually write. Short daily
        practice on a few letters beats one long session on a whole
        alphabet: ten minutes a day on three letters, repeated for a
        week, shows more than an hour spent once. When the practice
        sheets start to look right, bring the words back here: type the
        same quote or name, render it in Soft Cursive or Ink Flow, and
        compare the printed page with your handwritten sheet. The
        comparison shows what the tool adds — even spacing and a
        consistent slant — and what only a pen adds — pressure
        variation and stroke order. Both have their place: the tool for
        finished pages, the pen for the skill itself.
      </p>

      <h2>What the generator does not do</h2>
      <p>
        An honest note, because it shapes what you should expect. This
        is not a calligraphy pen simulator. You type words; you do not
        draw strokes, and nothing here reproduces pen angle, pressure,
        or stroke order — the thick-and-thin of each stroke that a
        broad-nib or brush pen produces. A rendered page can look
        calligraphic, but it cannot teach you how a pen behaves, and it
        should not be presented as hand-lettered work where the reader
        expects real penmanship.
      </p>
      <p>
        Do not use a rendered page where a real signature or real
        handwriting is required — exam work that must be your own
        handwriting, official forms, or anything that must be verified
        as written by hand. The export is also an image or a PDF, not a
        font file: you cannot install a font from the download, and the
        tool cannot create a font from your handwriting — it only
        renders typed text in styles that already exist, or in a font
        file you upload yourself. Within those limits, the process is
        short: type your words, pick a style, set the page, and export
        it.
      </p>
    </>
  );
}
