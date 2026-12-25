import Link from "next/link";

/**
 * Guide #22 — "How to Make a Handwritten Christmas Card".
 *
 * Seasonal slot (16 Dec 2026, nine days before Christmas), extended to
 * New Year greetings so the page keeps working past 25 Dec. Every
 * capability claim was checked against the real tools before writing
 * (2026-12-16): the converter (components/HandwritingTool.tsx +
 * lib/handwriting.ts at origin/main 2bf5593) offers ten handwriting
 * styles including Soft Cursive and Ink Flow; paper styles include
 * Blank paper and Custom paper (upload your own, drawn cover-fit as
 * the page background); ink colours Blue, Black, Dark Gray, and
 * Custom Ink Color with a colour picker; page sizes A3, A4,
 * A5 (148 × 210 mm), US Letter, US Legal; portrait or landscape;
 * text alignment Left, Center, Right; exports Download PDF, PNG,
 * JPG, and ZIP of all pages as PNGs or JPGs; Export resolution
 * 150 DPI — efficient, 225 DPI — balanced (default), 300 DPI — print.
 * The calligraphy tool renders Soft Cursive and Ink Flow on blank,
 * lined, or graph paper and exports PNG, JPG, or PDF (calligraphy
 * guide, live). The cursive generator offers four cursive fonts or
 * ten Unicode script styles and exports PNG, JPG, or PDF (cursive
 * guide, live). Honest limits, stated in the guide: there are NO
 * Christmas templates, borders, or festive graphics on the site —
 * the guide makes the handwritten message page only, and decoration
 * is the reader&apos;s own; the result is rendered handwriting-style
 * text, not the reader&apos;s own handwriting. All example messages
 * were written fresh for this guide; none is copied from anywhere.
 */

export const handwrittenChristmasCardFaqs: readonly {
  question: string;
  answer: string;
}[] = [
  {
    question: "Does the site have Christmas card templates or borders?",
    answer:
      "No, and it is better to know that before you start. There are no Christmas templates, festive borders, or holiday graphics here. What the tools make is the handwritten message page itself. Decoration is yours to add: print the message on card stock and fold it, mount it inside a blank card, draw or stick your own artwork around it, or upload your own background image through the Custom paper option in the converter so your border sits behind the writing. If you want a ready-made illustrated design, a template site is the right tool; if you want the words to look handwritten, this is.",
  },
  {
    question: "Which tool should I use — the converter, calligraphy, or cursive?",
    answer:
      "Match the tool to the length of the message. A full card message of three to eight lines belongs in the text to handwriting converter, where Soft Cursive on blank paper reads like a neat hand across the whole page. A single greeting line — the front of the card, or a name under a printed design — suits the calligraphy generator, with Soft Cursive for a readable line and Ink Flow for one bold name. The cursive generator is the quick option for a short phrase you want as an image, or in its copy-paste mode for a caption or message. When in doubt, start with the converter: it handles every length in this guide.",
  },
  {
    question: "What page size and settings work best for a printed card?",
    answer:
      "A5 (148 × 210 mm) is the natural card size: print it on A5 card stock, or print on A4 and trim or fold. Set the paper to Blank paper, alignment to Center for a greeting-card look, and Export resolution to 300 DPI — print before you download the PDF. Blue or black ink reads as a pen; the Custom Ink Color picker lets you use a deep red or green instead, which looks festive without needing any graphics. Keep the message short enough that the page has white space around it — a card with breathing room looks deliberate, a crowded one looks like a letter that ran out of room.",
  },
  {
    question: "Can I send the card digitally instead of printing it?",
    answer:
      "Yes. Download the message as a PNG and send it as an image in a message or email — PNG keeps the handwriting edges crisp on a phone screen. JPG is the smaller file if you are sending many cards at once. For a digital card, a portrait A5 page with centred text fills a phone screen well, and a slightly larger font size than you would print keeps it readable without zooming. The same file works as the inside page of a digital card if you pair it with your own cover image.",
  },
  {
    question: "Will the card look like my own handwriting?",
    answer:
      "No — it will look like neat handwriting, but not yours. The words are rendered in a handwriting style with small variations from letter to letter, which gives a convincing handwritten page, yet anyone who knows your hand will know it is not it. That is fine for most cards, gift tags, and place settings, and it is the honest trade for speed and legibility. Where a card truly needs to be in your own hand — a close family member who keeps every card — write that one yourself and use this method for the rest of the list.",
  },
  {
    question: "Can I use the same method for New Year cards?",
    answer:
      "Yes, nothing about the method is Christmas-specific. Swap the message for a New Year greeting, keep the same blank paper, centred alignment, and ink, and the page works exactly the same way. It is a good option for the cards that go out after 25 December, for colleagues returning in January, and for anyone whose Christmas card would arrive late — a New Year card sent on time reads better than a Christmas card sent in the new year. For what to write, the handwritten New Year card guide on this site covers the message itself — one line looking back, one line looking ahead, with examples by relationship.",
  },
];

export function HandwrittenChristmasCardGuideBody() {
  return (
    <>
      <p>
        A handwritten Christmas card stands out precisely because almost
        everything else in December is printed, typed, or sent as a
        sticker. The problem is the list: twenty cards in your neatest
        handwriting is an evening of work, and card fifteen never looks
        like card one. The{" "}
        <Link href="/">text to handwriting converter</Link> on this site
        closes that gap — type the message once, render it in a cursive
        handwriting style on blank paper, then print it on card stock or
        send it as an image. This guide shows the whole method, with
        original message examples you can adapt, and it is honest about
        the one thing the site does not have: Christmas templates.
      </p>
      <p>
        The short version: the tools here make the handwritten{" "}
        <em>message page</em>. There are no festive borders or graphics
        to pick from, so the decoration is yours — card stock, a fold,
        your own artwork, or a background image you upload yourself.
        What you get in return is a message that looks written by hand,
        identical in quality on the first card and the fiftieth.
      </p>

      <h2>Pick the route: full message or single greeting line</h2>
      <p>
        Three tools on this site can put handwriting on a card, and the
        right one depends on how much you are writing.
      </p>
      <ul>
        <li>
          <strong>The converter</strong> — for the full inside message.
          Three to eight lines in <strong>Soft Cursive</strong> on blank
          paper reads like a neat, flowing hand across the page, and you
          control the ink colour, page size, alignment, and export
          format. This is the route the worked example below follows,
          and the general controls are covered in the{" "}
          <Link href="/guides/text-to-handwriting">
            text to handwriting guide
          </Link>
          .
        </li>
        <li>
          <strong>The calligraphy generator</strong> — for one greeting
          line. Soft Cursive stays readable across a line;{" "}
          <strong>Ink Flow</strong> is heavier and brush-like, made for a
          single name or a short line on the front of the card. The{" "}
          <Link href="/guides/calligraphy-generator">
            calligraphy guide
          </Link>{" "}
          walks through both styles.
        </li>
        <li>
          <strong>The cursive generator</strong> — for a short phrase as
          an image, or copy-paste script text for a caption or message
          app. Four cursive fonts, ten Unicode script styles, exported
          as PNG, JPG, or PDF; see the{" "}
          <Link href="/guides/cursive-generator">cursive guide</Link>.
        </li>
      </ul>
      <p>
        A combination many people land on: the front line in Ink Flow
        from the calligraphy tool, the inside message in Soft Cursive
        from the converter. Both exports are plain images or PDFs, so
        they print and combine however you like.
      </p>

      <h2>Worked example: one complete card, step by step</h2>
      <p>
        The example makes a family card — a greeting, three warm lines,
        and a sign-off — printed on card stock. Follow it once and every
        other card on your list is a two-minute variation.
      </p>

      <h3>Step 1 — Write the message first, away from the tool</h3>
      <p>
        Draft the words before you touch any settings. A card message
        has four parts: the greeting with a name, one or two lines that
        could only go to this person, a good wish, and the sign-off.
        For example:
      </p>
      <p>
        <em>
          Dear Aunt Mary,
          <br />
          Thank you for every Sunday lunch this year — the house still
          smells of your roast potatoes in my memory. We hope your
          Christmas is as warm as the welcome you always give us, and
          that the new year brings you health, rest, and a garden that
          behaves itself.
          <br />
          With love from all of us,
          <br />
          Sarah, Tom, and the children
        </em>
      </p>
      <p>
        The specific detail — the Sunday lunches — is what makes a card
        feel personal, and it costs one sentence. Keep the whole message
        under about eighty words; longer than that and you are writing a
        letter, which deserves its own page.
      </p>

      <h3>Step 2 — Type it into the converter</h3>
      <p>
        Open the converter, clear the editor, and type or paste the
        message with the greeting on its own line, a blank line, the
        body, a blank line, then the sign-off. Line breaks in the editor
        are line breaks on the page, so structure it the way you want it
        read. If you are making several cards, keep the shared lines and
        swap only the name and the personal sentence each time.
      </p>

      <h3>Step 3 — Set the page up like a card</h3>
      <p>
        Four settings turn a page of handwriting into a card. Set the
        handwriting style to <strong>Soft Cursive</strong>. Set the
        paper to <strong>Blank paper</strong> — ruled lines belong in a
        notebook, not a greeting card. Set the page size to{" "}
        <strong>A5</strong>, the natural card size, and the text
        alignment to <strong>Center</strong> for the classic greeting
        card look. Then choose the ink: blue reads as an everyday pen,
        black is sharpest, and the{" "}
        <strong>Custom Ink Color</strong> picker opens the festive
        option — a deep red or a dark green looks Christmassy with no
        graphics at all. Read the preview properly before moving on:
        the preview is the card, so a typo there is a typo in print.
      </p>

      <h3>Step 4 — Export for print or for sending</h3>
      <p>
        For a printed card, set Export resolution to{" "}
        <strong>300 DPI — print</strong> and click{" "}
        <strong>Download PDF</strong>. Print on A5 card stock if your
        printer takes it, or print on A4 and trim or fold to size; a
        folded sheet with the message on the right-hand inside page is
        the classic layout. For a digital card, download a{" "}
        <strong>PNG</strong> instead and send it as an image — it stays
        crisp on a phone screen, and JPG is there when you need a
        smaller file. Everything runs in your browser and no account is
        needed, so your messages are not sent anywhere to be converted.
      </p>

      <h3>Step 5 — Add the decoration that makes it yours</h3>
      <p>
        This step is deliberately not a setting. Fold the card, add a
        ribbon, draw a small tree in the corner, or mount the printed
        message inside a blank card from a craft shop. If you have a
        border or background image of your own, the converter can use
        it: choose <strong>Custom paper (upload your own)</strong> and
        your image becomes the page background behind the writing. Ten
        seconds of your own decoration on a neat handwritten message
        reads as more personal than any template.
      </p>

      <h2>Message examples: family, friends, colleagues, one-liners</h2>
      <p>
        Every message below was written for this guide — adapt them
        freely. The pattern to steal is the specific detail in the
        middle; swap in your own and the card is yours.
      </p>
      <ul>
        <li>
          <strong>Family:</strong> &ldquo;Dear Mum and Dad, thank you
          for a year of lifts, leftovers, and advice I pretended not to
          need. Have the restful Christmas you keep giving everyone
          else. All my love, Daniel.&rdquo;
        </li>
        <li>
          <strong>Friend:</strong> &ldquo;Merry Christmas, Priya — may
          your holidays contain exactly as much of other people as you
          want and not one group chat more. See you in January for the
          walk we keep postponing. Love, Jess.&rdquo;
        </li>
        <li>
          <strong>Colleague:</strong> &ldquo;Merry Christmas, Mark.
          Thank you for covering the Friday rota more times than either
          of us counted. Hope the break is properly quiet. Best wishes,
          Anna.&rdquo;
        </li>
        <li>
          <strong>Short and warm:</strong> &ldquo;Wishing you a slow
          Christmas morning, a full table, and a year that is kind to
          you.&rdquo;
        </li>
        <li>
          <strong>One-liner for a gift tag:</strong> &ldquo;Merry
          Christmas — this one made me think of you.&rdquo;
        </li>
        <li>
          <strong>For someone far away:</strong> &ldquo;Distance gets a
          vote, but it does not get the final say. Merry Christmas from
          all of us here to you there.&rdquo;
        </li>
      </ul>
      <p>
        Notice what none of these do: none apologises for being late,
        none lists the sender&apos;s year, and none could be sent
        unchanged to a stranger. One true sentence beats four polished
        ones.
      </p>

      <h2>Print, fold, or send: getting the card to the person</h2>
      <p>
        The export you choose decides the last mile. PDF at 300 DPI is
        the print route: card stock, a fold, an envelope, and the card
        joins the post like any other. PNG is the digital route: it
        drops into a message thread or email and opens full-screen on a
        phone, which is where most cards are actually read now. A
        middle path suits a long list — print the family cards, send
        PNGs to everyone else, and nobody can tell the method changed,
        because the handwriting is the same.
      </p>
      <p>
        Two small checks save reprints. Print one test card before the
        batch, because card stock drinks ink differently from office
        paper and a deep red can dry darker than the preview. And if
        the message sits high on the page with empty space below, add a
        blank line or two at the top of the editor text to centre it —
        white space above and below a short message is what makes it
        look placed rather than stranded.
      </p>

      <h2>The New Year variation</h2>
      <p>
        Nothing in the method is tied to Christmas, which matters
        because the card list never quite finishes by 25 December. The
        same blank page, centred Soft Cursive, and deep ink carry a New
        Year greeting just as well: &ldquo;Happy New Year, Uncle
        George — may the year ahead bring you good health, good
        company, and a football team that finally behaves.&rdquo; It
        also suits colleagues you will see in January, neighbours you
        missed, and anyone whose Christmas card would now arrive late.
        A New Year card sent on time always reads better than a
        Christmas card sent in January, and changing the greeting is
        the only edit the page needs. For the words themselves, see
        the{" "}
        <Link href="/guides/handwritten-new-year-card">
          handwritten New Year card guide
        </Link>
        , which covers what to write by relationship; the same method
        also makes a{" "}
        <Link href="/guides/handwritten-birthday-card">
          handwritten birthday card
        </Link>{" "}
        when that occasion comes round.
      </p>

      <h2>What this method does not do</h2>
      <p>
        An honest summary. There are no Christmas templates, borders, or
        festive graphics on this site — if you want illustrated artwork
        around the words, you bring it yourself or use a template
        service. The handwriting is rendered, not yours: it looks like
        a neat hand, and it should not be passed off as personally
        handwritten where that distinction matters. And short messages
        work best — a long annual letter belongs in a print style like
        Clear Print for readability, or in an actual letter. Within
        those limits, the workflow is genuinely short: write one true
        sentence, render it in Soft Cursive on blank A5, print or send,
        and add ten seconds of your own decoration. The card that
        arrives looks handwritten because, in every way that matters to
        the person opening it, the words were chosen by hand.
      </p>
    </>
  );
}
