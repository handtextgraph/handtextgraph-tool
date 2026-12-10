import Link from "next/link";

/**
 * Guide #19 — "How to Use a Cursive Generator".
 *
 * Every capability claim here was checked against the real tool before
 * writing — the live tool page (handtextgraph.com/cursive-text-generator,
 * read 2026-12-10) and components/tools/GeneratorTools.tsx
 * (CursiveTextTool, at local main cd36a05): the tool has two modes,
 * Image (default) and Copy-paste text. Image mode: one text box, max
 * 2,000 characters, default text "Write something beautiful"; four
 * named fonts — Classic Cursive, Segoe Script, Brush Script MT, Kalam
 * (default, the --font-hand face); font size 32–180, default 88; text
 * colour default #173a78 (dark blue), background default #ffffff
 * (white), both colour pickers; letter spacing 0–10, default 1; line
 * height 1–2, step 0.05, default 1.35; Bold toggle; alignment Left /
 * Center / Right, default Center; Copy text copies the plain
 * underlying text; Reset clears the text and restores size 88, colour
 * #173a78 and background white (it leaves the font, spacing, line
 * height, alignment and Bold as they are). The preview is a canvas
 * 1400×800; downloads are PNG / JPG / PDF, file name "cursive-text".
 * Copy-paste text mode: a separate box, max 500 characters, default
 * text "Write something beautiful"; ten Unicode script styles, each
 * with its own Copy button that reads "Copied" for two seconds —
 * Script, Bold Script, and Script with underline, double underline,
 * overline, strikethrough, tilde, tilde below, a joining tie, and
 * dots below. Digits and punctuation pass through unchanged: Unicode
 * has no script digits. There is NO ZIP export and NO print button
 * on this tool, and no SVG or transparent PNG — downloads are on a
 * solid background. Nothing is saved and there is no account:
 * everything happens in the browser, and closing the page loses the
 * text. Segoe Script and Brush Script MT are system fonts, so on a
 * device that does not have them the preview falls back to a generic
 * cursive face. Nothing here invents a feature, a number, or a claim.
 */

export const cursiveGeneratorFaqs: readonly {
  question: string;
  answer: string;
}[] = [
  {
    question:
      "I copied the text from image mode and pasted it into WhatsApp — why is it plain?",
    answer:
      "Because in image mode the picture is the product, not the text. The Copy text button copies the plain words you typed, and the tool itself warns that copying copies the underlying characters, so another app may display a different font. If you want words that paste as cursive, switch to the Copy-paste text mode at the top of the tool, pick one of the ten Unicode script styles, and copy from there — those characters carry the cursive look with them.",
  },
  {
    question: "Is there a print button on the cursive generator?",
    answer:
      "No. This tool has no print button — download the result first and print the file. PDF is the natural choice for printing because it goes straight into a document, and PNG or JPG print just as well from any image viewer. Before you download, set the size so the words fit the page: check the preview at full width, and if the text runs to the edges, make it smaller or switch the alignment to Left.",
  },
  {
    question:
      "Which font should I pick — Kalam, Segoe Script, Brush Script MT, or Classic Cursive?",
    answer:
      "Kalam is the default and the safest all-rounder: neat, readable handwriting that suits worksheet headings, notes, and cards. Classic Cursive is the traditional school-style script, a good fit for practice sheets and classroom displays. Segoe Script is a flowing, formal-looking script for invitations and cards. Brush Script MT is the boldest of the four — a brush-style display face for a poster heading or a card title, not for a whole paragraph. One caution: Segoe Script and Brush Script MT are system fonts, so on a device that does not have them the preview falls back to a generic cursive face. If the preview does not look like the font you picked, switch to Kalam.",
  },
  {
    question: "Can I change the background colour?",
    answer:
      "Yes. The Background colour picker sits next to the text colour picker, and it starts on white. A coloured background is useful when the image goes on a card or a poster and has to match the design around it — pick the colour before you download, because the file keeps whatever background you set. Downloads are always on a solid background: there is no transparent PNG and no SVG on this tool, so if you need the words on top of a photo, place the downloaded image as a block rather than expecting see-through edges.",
  },
  {
    question:
      "My text is cut off at the edges of the preview — how do I fix it?",
    answer:
      "The preview is a fixed canvas of 1400 by 800, so long text at a large size simply runs out of room. Make the font size smaller first — that fixes most cases. If the text still crowds the edges, switch the alignment from Center to Left and raise the line height a little when the text runs to two or more lines. Short text looks best large and centred; longer text needs a smaller size and left alignment. The downloaded file uses the same canvas as the preview, so if it fits in the preview, it fits in the file.",
  },
  {
    question: "Do I need an account, and does the tool save my text?",
    answer:
      "No to both. There is no account and nothing is uploaded or saved — the styling happens entirely in your browser, and closing the page loses the text. Download or copy the result before you leave. The Reset button clears the text box and restores size 88, the dark blue text colour, and a white background, but it leaves the font, letter spacing, line height, alignment, and Bold exactly as you set them — so if you start over with a new phrase, check the font is still the one you want.",
  },
];

export function CursiveGeneratorGuideBody() {
  return (
    <>
      <p>
        A cursive generator turns plain typed words into flowing
        cursive lettering — the joined-up style taught in schools for
        handwriting. On this site the{" "}
        <Link
          href="/cursive-text-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          cursive text generator
        </Link>{" "}
        does that in two different ways, and the two ways are easy to
        confuse: one makes a picture of your words, the other makes
        text that pastes as cursive anywhere. This guide works through
        both, with one real example taken through each mode, so you
        end up with the right result the first time.
      </p>
      <p>
        The whole job takes about two minutes once you know which mode
        you need. Type your words, pick the mode, adjust the look,
        and either download the picture or copy the styled text. The
        sections below follow that order: choose the mode first, then
        the worked example, then the same words as copy-paste text,
        then the honest limits.
      </p>

      <h2>Pick your mode first: image or copy-paste text</h2>
      <p>
        The tool opens in Image mode, with a second button at the top
        labelled Copy-paste text. Make the choice before you type
        anything: it decides whether you download a file or copy
        characters.
      </p>
      <ul>
        <li>
          <strong>Pick Image</strong> when you need a picture — a
          birthday card, a poster, a worksheet heading, a classroom
          display, or anything that will be printed. The tool renders
          your words in one of four named cursive fonts on a
          1400×800 canvas and downloads them as PNG, JPG, or PDF.
          The look is exact: the font, size, and colour you chose
          are baked into the picture.
        </li>
        <li>
          <strong>Pick Copy-paste text</strong> when the words
          themselves have to travel — an Instagram or TikTok bio, a
          WhatsApp status, a Discord name, or a caption. The tool
          replaces your letters with Unicode script characters, and
          you copy one of ten styles. There is nothing to download:
          the styled characters are the product, and they paste
          wherever plain text goes.
        </li>
      </ul>
      <p>
        If you pick the wrong one you will notice at once. In Image
        mode the Copy text button copies your plain words, not
        cursive ones — the picture is what carries the look. In
        Copy-paste text mode there is no download button at all,
        because there is no picture to download. When in doubt, ask
        where the words will end up: on paper or as a picture, choose
        Image; inside an app as text, choose Copy-paste text.
      </p>

      <h2>Worked example: &ldquo;Happy Birthday, Sara&rdquo; as a card image</h2>
      <p>
        The example below makes a simple birthday card line — the
        words &ldquo;Happy Birthday, Sara&rdquo; — as a picture you
        can put on a card or print. Follow it once and the same five
        steps work for any name, quote, or heading.
      </p>

      <h3>Step 1 — Type the words</h3>
      <p>
        Stay in Image mode and click into the text box. It opens with
        the placeholder words &ldquo;Write something beautiful&rdquo;
        — select them and type your own text instead. The box holds
        up to 2,000 characters, so a name, a quote, or a short message
        fits easily, but this is still a tool for short display text,
        not paragraphs. Keep it to one or two lines: the preview
        canvas is 1400×800, so a long message at a large size crowds
        the edges before it reads well.
      </p>

      <h3>Step 2 — Choose the font</h3>
      <p>
        Open the Cursive font dropdown. It lists four named fonts and
        starts on Kalam, the site&apos;s own handwriting face. For a
        birthday card, Brush Script MT is the better pick: it is the
        boldest, most display-like of the four, and a card title wants
        presence. Kalam is the safer choice when the words must stay
        neat and easy to read, Classic Cursive suits a traditional
        school-style look, and Segoe Script is flowing and formal,
        good for invitations. Pick the font on the actual words, not
        from the name alone — and if the preview does not look like
        the font you chose, your device may not have that system font
        installed, so switch to Kalam, which always renders.
      </p>

      <h3>Step 3 — Set the size, colour, and spacing</h3>
      <p>
        The size box takes 32 to 180 and starts at 88. For two words
        on a card line, 120 fills the canvas nicely without crowding
        it; a single name can go larger, and a full sentence should
        go smaller. The text colour starts as a dark blue (#173a78)
        on a white background — a good default for a card, and easy
        to change with the colour pickers if the card has its own
        colours. Leave the alignment on Center for a card line, and
        nudge the letter spacing slider (0 to 10, starting at 1) if
        the letters feel cramped. If the words run to two lines, the
        line height slider (1 to 2, starting at 1.35) opens up the
        gap between them.
      </p>

      <h3>Step 4 — Check the preview, then fix what is wrong</h3>
      <p>
        The live preview shows exactly what the download will contain
        — the same high-resolution canvas is used for both, so what
        you see is what you get. Read your own words in it before
        you download: a font that suits a single name can look wrong
        on a full line, and a size that fits two words can overflow
        on three. If the text touches the edges, make the size
        smaller or switch the alignment to Left; if a line looks
        crowded, raise the line height. If you want to start over,
        Reset clears the text and restores size 88, the dark blue
        colour, and a white background — but it leaves the font,
        spacing, line height, alignment, and Bold as they are, so
        check the font before you type the new words.
      </p>

      <h3>Step 5 — Download it as PNG, JPG, or PDF</h3>
      <p>
        Three buttons sit under the preview: Download PNG, Download
        JPG, and Download PDF. The file is named{" "}
        <code>cursive-text</code> in all three cases, so rename it
        after downloading if you will make more than one. PNG is
        sharpest for a card or a poster, JPG makes a smaller file for
        sharing in a message, and PDF is the one to pick when the
        words go into a document or straight to a printer. That is
        the whole image workflow: type, pick a font, set the size,
        check the preview, download.
      </p>

      <h2>The four cursive fonts — which one for which job</h2>
      <p>
        The font decides the character of the result more than any
        other setting, so pick it by the job. All four render the
        same words; what changes is the weight, the flow, and the
        mood.
      </p>
      <ul>
        <li>
          <strong>Kalam</strong> — the default, and the site&apos;s
          own handwriting face. Neat, even, and easy to read at any
          size. Best for worksheet headings, notes, classroom
          displays, and anything where the words must be read
          quickly. If you are unsure, stay on Kalam.
        </li>
        <li>
          <strong>Classic Cursive</strong> — the traditional
          school-style script, the generic cursive family. Best for
          practice sheets and anything that should look like
          handwriting lessons. Plainer than the other three, which
          is a strength when the text is long.
        </li>
        <li>
          <strong>Segoe Script</strong> — a flowing, formal script
          with long joins between letters. Best for invitations,
          cards, and quotes where the words should feel elegant. It
          is a system font, so a device without it falls back to a
          generic cursive face — check the preview.
        </li>
        <li>
          <strong>Brush Script MT</strong> — bold brush lettering,
          the heaviest and most display-like of the four. Best for a
          poster heading, a card title, or a single name that must
          stand out. Also a system font, so the same fallback note
          applies. Do not use it for a paragraph: at sentence length
          the bold strokes crowd together and the words get hard to
          read.
        </li>
      </ul>
      <p>
        Test the font on your exact words at the size you will use: a
        font that looks elegant on a single name can crowd on a full
        line, and a display font at size 88 reads very differently
        from the same font at size 140.
      </p>

      <h2>The same words as copy-paste text</h2>
      <p>
        Take the same example — &ldquo;Happy Birthday, Sara&rdquo; —
        and put it in a caption instead of on a card. Click the
        Copy-paste text button at the top of the tool. A separate
        text box appears, holding up to 500 characters, with the same
        default words. Type or paste your text there, and ten styled
        versions appear below it, each with its own Copy button.
        Tap Copy next to the style you want — the button reads Copied
        for two seconds — then paste it into the bio, caption, or
        chat where it belongs.
      </p>
      <p>
        The ten styles are Script and Bold Script, plus Script with
        an underline, a double underline, an overline, a
        strikethrough, a tilde, a tilde below, a joining tie between
        letters, and dots below. They are built from Unicode
        characters, not from a font, so the styled characters
        themselves are what you copy — that is why they keep their
        look when pasted. Plain Script is the safest choice: it has
        the widest support across apps and devices, and it stays
        readable at small sizes. Bold Script suits a single display
        name or a short heading. Save the decorated styles — the
        underline, overline, strikethrough, and tilde — for one or
        two words you want to emphasise, not for a whole bio: a
        struck-through joke lands well, while a whole caption in
        Tilde Script is hard work to read.
      </p>
      <p>
        Two things about the text itself are worth knowing. First,
        digits and punctuation pass through unchanged — Unicode has
        no script digits, so &ldquo;Sara turns 21&rdquo; keeps its
        numerals in plain form next to styled letters. Second, the
        decorated styles use combining marks — small characters that
        attach to the letter before them — so very long decorated
        text can behave oddly in some apps. Keep bios and captions
        short, and test the pasted result on the phone your audience
        uses: if any letter shows as a box, that device has no font
        for those characters, and plain Script is the fix.
      </p>

      <h2>Where each mode works best</h2>
      <p>
        Image mode is for anything that ends up as a picture or on
        paper: birthday and greeting cards, posters, worksheet
        headings, classroom displays, and quotes saved as images for
        social posts. The picture keeps the exact font, size, and
        colour you chose — and it is the only mode that gives you a
        file at all.
      </p>
      <p>
        Copy-paste text is for anything that stays text: bios,
        display names, captions, status lines, and chat messages.
        The styled characters travel with the words, stay editable
        and searchable, and need no file. But they are only as good
        as the font on the receiving device, and a name written in
        script characters is different text from the plain name — so
        keep the important words in plain text somewhere findable.
        For the same idea across more styles, the{" "}
        <Link
          href="/fancy-text-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          fancy text generator
        </Link>{" "}
        turns words into eleven Unicode styles, including bold,
        italic, and fraktur.
      </p>

      <h2>What the generator does not do</h2>
      <p>
        An honest note, because it shapes what you should expect.
        This tool downloads one file at a time — PNG, JPG, or PDF —
        and there is no ZIP export, unlike the main converter, which
        exports a ZIP of pages. There is no print button either: to
        print, download the PDF and print that. Downloads are always
        on a solid background, so there is no transparent PNG and no
        SVG. And the two modes do not mix: copying text out of Image
        mode gives you plain words, and Copy-paste text mode gives
        you styled characters but no picture.
      </p>
      <p>
        There is also no account, no save, and no history. Everything
        happens in your browser, and closing the page loses the text
        — download or copy the result before you leave. The tool
        renders typed text in a cursive-style font; it is not your
        own handwriting, and it is not calligraphy — no pen angle or
        pressure is simulated. For real calligraphy practice, the{" "}
        <Link
          href="/calligraphy-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          calligraphy generator
        </Link>{" "}
        renders text in Soft Cursive and Ink Flow, and for full pages
        of handwriting the{" "}
        <Link href="/" className="font-bold text-brand-blue hover:underline">
          text to handwriting converter
        </Link>{" "}
        renders lined or blank paper in nineteen styles and exports
        it as images or a ZIP. If you need a downloadable signature
        image instead, the{" "}
        <Link
          href="/signature-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          signature generator
        </Link>{" "}
        turns a name into one. Within its limits the process is
        short: pick the mode, type the words, set the look, and
        download the picture or copy the styled text.
      </p>
    </>
  );
}
