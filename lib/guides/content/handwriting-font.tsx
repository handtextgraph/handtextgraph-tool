import Link from "next/link";

/**
 * Guide #16 — "How to Use a Handwriting Font Generator".
 *
 * Every capability claim here was checked against the real tool before
 * writing (lib/stage5-content.ts, "handwriting-font" entry):
 * 11 free fonts — 7 in the previewer (Caveat, Shadows Into Light,
 * Patrick Hand, Indie Flower, Architects Daughter, Schoolbell, Kalam)
 * and 4 listicle-only (Dancing Script, Sacramento, Homemade Apple,
 * Gochi Hand); 9 under the SIL Open Font License and 2 (Schoolbell,
 * Homemade Apple) under Apache License 2.0; own .ttf/.otf upload up
 * to 5 MB, session-only; export is a PNG/JPG/PDF image, NOT a font
 * file; no font files hosted — each font links out to its Google
 * Fonts specimen page; Kalam is the only one handling
 * Devanagari/Hindi. Nothing here invents a feature, a licence, or a
 * claim.
 */

export const handwritingFontFaqs: readonly {
  question: string;
  answer: string;
}[] = [
  {
    question: "Which handwriting font is best for invitations?",
    answer:
      "Dancing Script or Sacramento. Both are elegant scripts that suit short text such as names, dates, and headings. Keep invitation wording short: script fonts lose legibility in long passages, so use a plain print handwriting font for the details.",
  },
  {
    question: "Can I use these fonts commercially?",
    answer:
      "Yes, under their licences. Nine of the eleven fonts are published under the SIL Open Font License and two — Schoolbell and Homemade Apple — under the Apache License 2.0, and both licences allow commercial use. Still check the licence on each font's Google Fonts specimen page before using it in paid work.",
  },
  {
    question: "Can I download the fonts from this site?",
    answer:
      "No. This site hosts no font files. Every font on the page links to its official Google Fonts specimen page, and that is where you download it. The previewer exports your text as an image (PNG, JPG, or PDF), not as a font file.",
  },
  {
    question: "Can I preview my own handwriting font?",
    answer:
      "Yes. Upload a .ttf or .otf file of up to 5 MB. It is loaded in this browser only for the current session, and it also becomes available in the main handwriting studio. Refresh or close the page and it is gone, so you would need to upload it again next time.",
  },
  {
    question: "Is the export a real font file I can install?",
    answer:
      "No. The export is an image — PNG, JPG, or PDF — of your text rendered in the font. That is useful for a card, a worksheet, or a post, but it is not a font file, so you cannot install it on your computer from the download.",
  },
  {
    question: "Which font is best for classroom worksheets?",
    answer:
      "Patrick Hand, Schoolbell, or Indie Flower. All three are upright, rounded, and easy to read at worksheet sizes. Patrick Hand and Indie Flower are under the SIL Open Font License and Schoolbell is under the Apache License 2.0, and all three are free on Google Fonts.",
  },
];

export function HandwritingFontGuideBody() {
  return (
    <>
      <p>
        A handwriting font generator lets you type words and see them
        rendered in a font that looks handwritten — a casual marker
        scrawl, a neat print hand, or an elegant script — and then save
        the result as an image. It is the quick way to give a heading, a
        name, a quote, or a worksheet a handwritten feel without writing
        it out by hand or installing anything.
      </p>
      <p>
        The{" "}
        <Link
          href="/handwriting-font"
          className="font-bold text-brand-blue hover:underline"
        >
          handwriting font generator
        </Link>{" "}
        on this site is free and needs no account. It offers eleven free
        handwriting fonts, seven of which you can preview live with your
        own words, and it exports the preview as a PNG, JPG, or PDF
        image. This guide walks through using it, which font suits which
        job, what the licences allow, and the honest limits — including
        what it does not do.
      </p>

      <h2>How to use the handwriting font generator in three steps</h2>

      <h3>Step 1 — Type the text you want to preview</h3>
      <p>
        Start with the words themselves: a name, a heading, a short
        quote, or a line for a card. Short text works best here, because
        handwriting fonts are display fonts — they are made to be
        admired at a glance, not read in long passages. If you need a
        whole page of notes or an assignment, the{" "}
        <Link href="/" className="font-bold text-brand-blue hover:underline">
          text to handwriting converter
        </Link>{" "}
        is the right tool instead: it renders full pages on lined or
        blank paper and exports them as a multi-page PDF.
      </p>

      <h3>Step 2 — Choose a handwriting font</h3>
      <p>
        Pick one of the seven fonts built into the previewer — Caveat,
        Shadows Into Light, Patrick Hand, Indie Flower, Architects
        Daughter, Schoolbell, or Kalam — and your text updates live.
        Try the same words in two or three fonts before you settle: a
        name that looks elegant in a script can crowd at small sizes,
        and a quote that reads well in a print hand can look thin in a
        marker style. The other four fonts on the page — Dancing Script,
        Sacramento, Homemade Apple, and Gochi Hand — are listed with
        links to their Google Fonts pages rather than built into the
        previewer, so compare them there before you choose.
      </p>

      <h3>Step 3 — Adjust the size and export the image</h3>
      <p>
        Set the size to match where the words will be read: large for a
        heading or a card, smaller for a label or a caption. Check the
        live preview at that size, because a font that charms at
        headline size can blur at worksheet size. When you are happy
        with it, download the preview as a PNG, JPG, or PDF image. PNG
        suits a single image for a card or a post; PDF suits a page you
        plan to print.
      </p>

      <h2>The eleven fonts at a glance</h2>
      <p>
        Seven fonts are in the previewer, so you can test them with your
        own words. Four more are listed on the page with links to their
        Google Fonts specimen pages.
      </p>
      <ul>
        <li>
          <strong>Caveat</strong> — casual marker style, close to
          everyday handwriting. Best for headlines, annotations, and
          short notes.
        </li>
        <li>
          <strong>Shadows Into Light</strong> — friendly upright print
          handwriting. Best for notes, headings, and labels where you
          want handwriting without the loops of a script.
        </li>
        <li>
          <strong>Patrick Hand</strong> — neat print handwriting, based
          on its designer&apos;s own hand. Best for notes, kids&apos;
          designs, and crafts; one of the most readable fonts here.
        </li>
        <li>
          <strong>Indie Flower</strong> — loose, casual handwriting with
          tall letters and a relaxed rhythm. Best for classroom sheets
          and personal notes.
        </li>
        <li>
          <strong>Architects Daughter</strong> — neat, upright,
          architect-style lettering. Best for annotations, diagrams, and
          labels where a tidy handwritten look matters.
        </li>
        <li>
          <strong>Schoolbell</strong> — friendly school handwriting.
          Best for kids&apos; worksheets and cheerful headings.
        </li>
        <li>
          <strong>Kalam</strong> — handwritten notes in English and
          Hindi. The only font here that handles Devanagari text, which
          makes it the practical choice for notes in either language.
        </li>
        <li>
          <strong>Dancing Script</strong> — elegant, lively script.
          Best for invitations, logos, and quote graphics; short text
          only. Listed on the page, not in the previewer.
        </li>
        <li>
          <strong>Sacramento</strong> — thin monoline script. Best for
          logos, monograms, and delicate accents; use it large and dark
          on a light background. Listed on the page, not in the
          previewer.
        </li>
        <li>
          <strong>Homemade Apple</strong> — authentic ballpoint cursive
          that looks like a handwritten letter. Best for personal
          letters and short passages. Listed on the page, not in the
          previewer.
        </li>
        <li>
          <strong>Gochi Hand</strong> — gentle, rounded marker
          handwriting that stays legible at small sizes. Best for notes
          and captions. Listed on the page, not in the previewer.
        </li>
      </ul>

      <h2>Invitations versus classroom: picking the right font</h2>
      <p>
        The job decides the font. For an invitation, use a script for
        the short, decorative parts — the names, the date, one line —
        and a plain print handwriting font for everything people must
        actually read, such as the venue and the time. Dancing Script
        and Sacramento are the invitation picks here, but both lose
        legibility in long passages, so a whole invitation set in script
        is hard to read however pretty the first line looks. For a
        similar flowing look on a full page, the{" "}
        <Link
          href="/calligraphy-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          calligraphy generator
        </Link>{" "}
        renders whole pages in flowing styles instead of a single image.
      </p>
      <p>
        For the classroom, the rule flips: legibility comes first.
        Patrick Hand, Schoolbell, and Indie Flower are upright, rounded,
        and easy to read at worksheet sizes, which is why they are the
        worksheet picks. A script font on a worksheet looks decorative
        but slows young readers down, so save it for the title line at
        most. For short display text such as a name on a certificate,
        the{" "}
        <Link
          href="/cursive-text-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          cursive text generator
        </Link>{" "}
        makes a name or heading as an image in four named cursive fonts,
        and for playful headings the{" "}
        <Link
          href="/fancy-text-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          fancy text generator
        </Link>{" "}
        offers decorative styles instead.
      </p>

      <h2>Licences and commercial use</h2>
      <p>
        All eleven fonts are free, and all eleven allow commercial use
        under their licences — but the licence is not the same for every
        font. Nine of them, including Caveat, Patrick Hand, Kalam,
        Dancing Script, and Sacramento, are published under the SIL Open
        Font License. Two of them, Schoolbell and Homemade Apple, are
        published under the Apache License 2.0. Both licences allow
        commercial use, and neither requires payment, but they have
        different conditions, so check the licence on each font&apos;s
        Google Fonts specimen page before using it in paid work. The
        specimen page is the final word, not this guide.
      </p>
      <p>
        One thing to know before you start: this site hosts no font
        files. Every font on the page links out to its official Google
        Fonts specimen page, and that page is where you download the
        font file itself. What you download here is an image of your
        text, not the font — so if you need the font installed on your
        computer for your own design software, follow the link and get
        it from Google Fonts.
      </p>

      <h2>Previewing your own handwriting font</h2>
      <p>
        If you have a handwriting font of your own — one you made, or
        one you downloaded elsewhere — you can upload it and preview
        your text in it. Upload a .ttf or .otf file of up to 5 MB, and it
        becomes a selectable style in the previewer, and also in the
        main handwriting studio. The upload is session-only: it lives in
        the current browser tab and disappears when you refresh or close
        the page, so you would need to upload it again for a new
        session. Nothing is saved to the site, and the font file is not
        shared with anyone.
      </p>

      <h2>What the generator does not do</h2>
      <p>
        An honest note, because it shapes what you should expect. The
        export is an image, not a font file — you cannot install a font
        from the download, and you cannot turn your preview into a
        working font for other software. The tool also cannot create a
        font from your handwriting; it only renders typed text in fonts
        that already exist, or in a font file you upload yourself. And
        only one font here, Kalam, handles Devanagari and Hindi text —
        the other ten are Latin-script fonts, so Hindi words will not
        render correctly in them. Within those limits, the process is
        short: type your words, pick a font, set the size, and export
        the image.
      </p>
    </>
  );
}
