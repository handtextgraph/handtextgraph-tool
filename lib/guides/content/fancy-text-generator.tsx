import Link from "next/link";

/**
 * Guide #18 — "How to Use a Fancy Text Generator".
 *
 * Every capability claim here was checked against the real tool before
 * writing — the live tool page (handtextgraph.com/fancy-text-generator,
 * read 2026-12-07) and components/tools/FancyTextTool.tsx:
 * the tool turns typed text into styled Unicode text in eleven
 * styles — Bold, Italic, Bold italic, Script, Fraktur,
 * Double-struck, Monospace, and Sans bold (mathematical alphanumeric
 * characters), plus Circled (enclosed alphanumerics), Fullwidth, and
 * Small caps. One textarea, default text "Write something fancy",
 * maximum 500 characters; every style card has its own Copy button,
 * which reads "Copied" for two seconds after a successful copy and
 * is disabled when the output is empty. The styles are Unicode
 * characters, not a font — copying copies the styled characters
 * themselves, so they paste anywhere plain text goes. Digits convert
 * in Bold, Double-struck, Monospace, and Sans bold; Italic, Bold
 * italic, Script, and Fraktur have no styled digits in Unicode, so
 * numbers in those styles stay plain; Circled turns 0–9 into
 * ⓪①–⑨; Fullwidth converts punctuation and the space as well.
 * Small caps has small-capital forms for a, b, c, d, e, g, h, i, j,
 * k, l, m, n, o, p, r, t, u, v, and y only — f, q, s, w, x, and z
 * stay unchanged. There is NO download, image export, or ZIP on
 * this tool: the styled text is the product, and you copy it. For
 * the same words as an image, the cursive text generator has an
 * image mode (four named cursive fonts, PNG, JPG, or PDF) and the
 * main handwriting converter renders full pages. Styling and
 * copying happen in the browser with no account. Nothing here
 * invents a feature, a number, or a claim.
 */

export const fancyTextGeneratorFaqs: readonly {
  question: string;
  answer: string;
}[] = [
  {
    question: "Will fancy text work in my Instagram bio?",
    answer:
      "Usually yes — Instagram bios accept these characters. But test the exact style on the phone your audience uses before you commit to it: open your profile logged out and look at it as a stranger would. If any letter shows as a box, switch to a plainer style such as Bold or Script, which have the widest font support.",
  },
  {
    question: "Can I use fancy text for a username?",
    answer:
      "Mostly no. Usernames on most platforms are restricted to plain letters, numbers, and a few symbols, so styled characters are usually rejected at signup or when you try to change the name. Use fancy text for the display name or the bio instead — those fields accept it — and keep the username itself plain so people can type it and find you.",
  },
  {
    question: "Why do some letters stay plain in Small caps?",
    answer:
      "Small caps only has small-capital forms for some letters in Unicode — a, b, c, d, e, g, h, i, j, k, l, m, n, o, p, r, t, u, v, and y. The letters f, q, s, w, x, and z have no small-capital form, so the tool leaves them exactly as typed rather than substituting a wrong character. If the mixed look bothers you, pick a different style for that word.",
  },
  {
    question: "Can I download fancy text as an image or install it as a font?",
    answer:
      "No to both. This tool makes styled text, not a picture and not a font file — there is no download button because the text itself is the product, and you copy it. If you need a picture, use the cursive text generator's image mode, which renders words in four named cursive fonts and downloads them as PNG, JPG, or PDF. A font is a different thing again: it changes how ordinary letters look without changing the letters, and it only works where the font is installed.",
  },
  {
    question: "Will people still find me by search if my name is in fancy text?",
    answer:
      "No. A name written in styled characters is different text from the plain name, so it will not match a plain-text search for that name. Keep a plain-text copy of your name somewhere findable — your profile, a pinned post, or the first line of the bio — and style only the display line or the tagline, never the only copy of the name itself.",
  },
  {
    question: "What should I do if a friend sees boxes instead of letters?",
    answer:
      "Switch to a plainer style. Boxes mean your friend's device or app has no font for those characters — plain Script and Bold have the widest support, while decorated styles such as Circled and Fullwidth fail most often. Paste the styled text into the app, check it on a second device, and keep anything that must be read everywhere — a business name, a contact detail, a link — in plain text.",
  },
];

export function FancyTextGeneratorGuideBody() {
  return (
    <>
      <p>
        A fancy text generator takes plain words and returns them in
        decorative lettering — bold, script, circled, or small caps —
        that you can paste into a bio, a display name, a caption, or
        a message. The styling is not a font and not a picture: the
        letters themselves are replaced with styled Unicode
        characters, so the look travels with the text wherever plain
        text goes.
      </p>
      <p>
        The{" "}
        <Link
          href="/fancy-text-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          fancy text generator
        </Link>{" "}
        on this site does exactly that, in eleven styles, with a Copy
        button under each one. You type once and all eleven versions
        appear together, so you can compare them on your actual words
        instead of guessing from a sample. This guide walks through
        using it, choosing a style, and the honest limits — including
        where styled text breaks and what to keep in plain letters.
      </p>

      <h2>How to use the fancy text generator in three steps</h2>

      <h3>Step 1 — Type or paste your text</h3>
      <p>
        Type the words into the single input box — a name, a two-word
        tagline, one line of a bio, or a short caption. The box holds
        up to 500 characters and stops there, so this is a tool for
        short text, not paragraphs: a name, a bio line, or a heading.
        Short is also what reads best. A whole paragraph in Script
        looks elegant for three words and exhausting for thirty; the
        reader gives up before reaching the link. If the text must
        carry information — what you do, where you are, how to reach
        you — write that part in plain text and style only the display
        line.
      </p>

      <h3>Step 2 — Pick a style from the eleven</h3>
      <p>
        All eleven versions of your words appear at once, each in its
        own card with a short note about which family it belongs to.
        Eight are mathematical styles — Bold, Italic, Bold italic,
        Script, Fraktur, Double-struck, Monospace, and Sans bold —
        and three work differently: Circled wraps each letter and
        digit in a circle, Fullwidth spreads each character into a
        wide form, and Small caps replaces lowercase letters with
        small capital forms. Read your actual words in each one before
        you choose. A style that suits a single name can look wrong on
        a full sentence, and a tagline that reads well in Script can
        look thin in Italic — the preview on your own words is the
        only test that counts.
      </p>

      <h3>Step 3 — Copy it and paste it where it will be read</h3>
      <p>
        Tap Copy next to the style you chose — the button reads
        Copied for two seconds — then paste it into the app where it
        belongs: a bio, a display name, a caption, a message. Then
        check it there, on the phone your audience uses, not just on
        your own screen. Log out and look at the profile as a stranger
        would. If any letter shows as a box, that style has no font
        support on that device: switch to a plainer style and test
        again. Keep a plain-text copy of anything that must be found,
        read aloud, or typed into a form — the styling is decoration,
        and the plain words underneath are what search and screen
        readers use.
      </p>

      <h2>The eleven styles at a glance</h2>
      <p>
        The styles fall into three families, and the family decides
        what each one is good for. Pick by the job — a name, a
        heading, a label — not by which sample looks prettiest.
      </p>
      <ul>
        <li>
          <strong>Bold</strong> — mathematical bold, letters and
          digits both styled. Best for a name or a heading that must
          stand out in a bio or a caption; the most widely supported
          style after plain text.
        </li>
        <li>
          <strong>Italic and Bold italic</strong> — mathematical
          italic, for emphasis rather than display. Best for one or
          two stressed words inside an otherwise plain line. Numbers
          stay plain in both, because Unicode has no styled digits
          for them.
        </li>
        <li>
          <strong>Script</strong> — mathematical script, flowing
          letters with a handwritten feel. Best for a personal name
          or a short elegant line; one of the two most widely
          supported styles. Numbers stay plain here too.
        </li>
        <li>
          <strong>Fraktur</strong> — mathematical fraktur, a gothic,
          old-print look. Best for a vintage or dramatic heading of
          one or two words; a whole sentence in Fraktur is hard work
          to read, and its numbers stay plain.
        </li>
        <li>
          <strong>Double-struck</strong> — mathematical
          double-struck, outlined-looking letters with a technical or
          board-game feel. Best for a short label or a playful
          heading; digits convert here, so a year or a price keeps
          its styled look.
        </li>
        <li>
          <strong>Monospace</strong> — mathematical monospace, every
          character the same width, like a typewriter. Best for a
          technical note, a code-like label, or a short line where
          even spacing matters; digits convert.
        </li>
        <li>
          <strong>Sans bold</strong> — mathematical sans-serif bold,
          heavy and clean. Best for a heading that must stand out
          without the serif feel of Bold; digits convert.
        </li>
        <li>
          <strong>Circled</strong> — enclosed alphanumerics, each
          letter and digit wrapped in a circle, including ⓪①–⑨ for
          numbers. Best for a single letter or a very short label;
          unreadable as a sentence, and the first style to break on
          devices without the right font.
        </li>
        <li>
          <strong>Fullwidth</strong> — every character spread into a
          wide form, including punctuation and the space between
          words. Best for a single spaced-out display line; a whole
          sentence in Fullwidth is slow to read.
        </li>
        <li>
          <strong>Small caps</strong> — lowercase letters replaced
          with small capital forms, which reads as a quiet, formal
          heading. Best for one or two words in a formal bio line.
          Note that f, q, s, w, x, and z have no small-capital form
          in Unicode, so those letters stay exactly as typed.
        </li>
      </ul>
      <p>
        One rule covers all eleven: never mix three styles in one
        bio. One style for the name and plain text for the rest reads
        as a choice, while a different style on every line reads as
        an accident. And whatever you pick, every style is real text,
        not a picture — copying copies the styled characters
        themselves, so they paste, search, and save like ordinary
        letters. That is also their limit: they are only as good as
        the font on the receiving device.
      </p>

      <h2>Where fancy text works — and where it breaks</h2>
      <p>
        Fancy text works wherever plain text is accepted and the
        app&apos;s font covers the characters: Instagram and TikTok
        bios and captions, WhatsApp and Telegram messages, Discord
        names and messages, Facebook posts, and X posts. Bios and
        display names are its natural home — short, visible, and easy
        to change if a style does not render. A caption or a message
        works the same way: style one word or one line, and leave the
        rest plain so the message itself stays easy to read.
      </p>
      <p>
        It breaks in three ways, and all three are worth knowing
        before you commit to a style. First, missing fonts: an older
        phone, a desktop app, or a game without the right font shows
        empty boxes or question marks instead of letters. Plain Script
        and Bold have the widest support; decorated and exotic styles
        have the least. Second, search: a name written in styled
        characters is different text from the plain name, so it will
        not match a plain-text search — which is why the plain name
        must live somewhere findable. Third, screen readers: a screen
        reader may read styled text letter by letter rather than as
        words, so a bio written entirely in fancy text is hard work
        for a blind reader, and a joke told in Circled letters may
        not land at all.
      </p>
      <p>
        The rule that follows is simple: keep the important words in
        plain text and use fancy text for decoration. Put your real
        name in plain letters and style the tagline, or style one word
        in a caption and leave the rest plain. Anything that must be
        found, read aloud, or copied into a form — a business name, a
        contact detail, a link — stays plain. If you need the same
        words as a picture instead — a card, a poster, a worksheet
        heading — use the{" "}
        <Link
          href="/cursive-text-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          cursive text generator
        </Link>{" "}
        in image mode, or the{" "}
        <Link href="/" className="font-bold text-brand-blue hover:underline">
          text to handwriting converter
        </Link>{" "}
        for full pages.
      </p>

      <h2>Styling a name or a bio without making it unreadable</h2>
      <p>
        Match the style to the mood. Script suits something personal,
        Bold suits something that must stand out, Small caps suits a
        quiet formal line, Fraktur suits a gothic or vintage feel,
        Monospace suits a technical note, and Circled suits a single
        letter used as a badge rather than a word. Do not choose by
        the sample alone: type the exact name, read it in each style,
        and notice which one survives at small size on a phone screen.
        A name that looks elegant in Script at a large size may crowd
        when it is smaller, and a tagline that reads well in Bold may
        look heavy in Sans bold.
      </p>
      <p>
        Watch the numbers and the odd letters. If the line carries a
        year, a price, or a count, prefer Bold, Double-struck,
        Monospace, or Sans bold, because those four convert digits
        and the others leave numbers plain — a styled name next to a
        plain year looks unfinished. If the line carries f, q, s, w,
        x, or z, avoid Small caps for that word, because those six
        letters have no small-capital form and will sit unchanged
        among the styled ones. Punctuation passes through unchanged
        in every style, so a comma or an exclamation mark never
        breaks the look — but it also never joins it.
      </p>
      <p>
        Test before you commit, and keep the plain version. Paste
        the styled text into the app, log out, and look at it as a
        stranger would, on the phone your audience uses. If any letter
        shows as a box, switch to a plainer style. Then save the plain
        text somewhere — your profile, a pinned post, or the first
        line of the bio — so search and screen readers still find you.
        Changing a bio is free and takes a minute, so there is no
        reason to live with a style that renders badly for half your
        readers: try it, check it, and change it if it fails.
      </p>

      <h2>Fancy text vs cursive text vs a handwriting page</h2>
      <p>
        Three tools on this site are often confused, and the
        difference is what each one returns. Fancy text, on this
        page, replaces letters with Unicode characters — the styling
        travels with the text itself, so it pastes anywhere plain
        text goes, and there is nothing to download. The{" "}
        <Link
          href="/cursive-text-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          cursive text generator
        </Link>{" "}
        offers the same idea for cursive only — ten Unicode script
        styles, including decorated ones — plus an image mode that
        renders words in four named cursive fonts and downloads them
        as PNG, JPG, or PDF. Use it when you need a picture of the
        words rather than the words themselves.
      </p>
      <p>
        The{" "}
        <Link href="/" className="font-bold text-brand-blue hover:underline">
          text to handwriting converter
        </Link>{" "}
        is different again: it renders full pages of handwriting on
        lined or blank paper, in nineteen named paper styles, and
        exports them as images or a ZIP of pages. Use it for pages —
        notes, letters, practice sheets — and use this page for short
        display text that must travel as text. If you need a
        downloadable signature image instead, the{" "}
        <Link
          href="/signature-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          signature generator
        </Link>{" "}
        turns a name into one. Each tool has one job; picking the
        right one is mostly a matter of asking whether the result
        should be text, a picture, or a page.
      </p>

      <h2>What the generator does not do</h2>
      <p>
        An honest note, because it shapes what you should expect.
        This is not a font installer and not a design app. It cannot
        make your whole phone or your whole document use a style — it
        styles only the characters you copy, and only where you paste
        them. It cannot change the colour, size, or weight of the
        text in the app where you paste it; a bio in Bold is bold
        because the characters themselves are bold forms, not because
        any formatting was applied. And it cannot fix a style that a
        device cannot display — if the font is missing on the
        reader&apos;s phone, no setting on this page will make those
        characters appear.
      </p>
      <p>
        Do not use styled text where plain text is required: forms,
        usernames, passwords, email addresses, and anything that must
        be typed back exactly. A styled email address is not the same
        address, and a styled username is usually rejected outright.
        Within those limits the process is short: type your words,
        compare the eleven styles on the words themselves, copy the
        one that fits, paste it where it will be read, and check it
        on another device before you leave it there.
      </p>
    </>
  );
}
