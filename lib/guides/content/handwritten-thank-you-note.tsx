import Link from "next/link";

/**
 * Guide #24 — "How to Write a Handwritten Thank-You Note".
 *
 * Slot 19 Dec 2026 (every-2-days cadence after Guide 23 cursive laws
 * on 17 Dec), timed so the page can index before the post-Christmas
 * thank-you surge from 26 Dec and stays evergreen (weddings,
 * interviews, teachers, neighbours). Capability claims checked
 * against the live tools / code before writing (2026-12-19): the
 * converter offers ten handwriting styles including Soft Cursive
 * and Ink Flow; paper styles include Blank paper and Custom paper
 * (upload your own); ink colours include Custom Ink Color; page
 * sizes include A5 (148 × 210 mm); alignment Left, Center, Right;
 * exports PDF, PNG, JPG; Export resolution up to 300 DPI — print.
 * Honest limits, stated in the guide: there are NO thank-you card
 * templates or borders on the site — the guide makes the
 * handwritten message page only; the result is rendered
 * handwriting-style text, not the reader's own handwriting.
 * All example notes were written fresh for this guide.
 */

export const handwrittenThankYouNoteFaqs: readonly {
  question: string;
  answer: string;
}[] = [
  {
    question: "Does the site have thank-you card templates or borders?",
    answer:
      "No, and it is better to know that before you start. There are no thank-you templates, borders, or ready-made card designs here. What the tools make is the handwritten message page itself. The card around it is yours: print the message on card stock and fold it, mount it inside a blank card, or upload your own background image through the Custom paper option in the converter so your design sits behind the writing. You can also skip the card entirely and send the note as a PNG image. If you want a finished illustrated design, a template site is the right tool; if you want the words to look handwritten, this is.",
  },
  {
    question: "How long should a thank-you note be?",
    answer:
      "Three to six lines is the sweet spot: a greeting, one or two sentences that name the specific gift or kindness, one true sentence about what it meant or how you will use it, and a warm sign-off. Shorter than that can read as an obligation discharged; much longer and it turns into a letter, where a neat print style is easier to read than cursive. If you have more to say, say it in a follow-up message — the note itself works because it is brief, specific, and clearly meant for one person.",
  },
  {
    question: "Which tool should I use for the note?",
    answer:
      "Match the tool to the length. The full note belongs in the text to handwriting converter, where Soft Cursive on blank paper reads like a neat hand across the whole page. A single 'Thank you' heading line suits the calligraphy generator, with Soft Cursive for a readable line and Ink Flow for one bold line. The cursive generator is the quick option for a short phrase as an image, or in copy-paste mode for a caption. For the sign-off, the signature generator makes a flowing name you can place under the message. When in doubt, start with the converter: it handles every note in this guide.",
  },
  {
    question: "What page size and settings work best for a printed note?",
    answer:
      "A5 (148 × 210 mm) is the natural note-card size: print it on A5 card stock, or print on A4 and trim or fold. Set the paper to Blank paper, keep alignment Left for a letter-like note or Center for a card-like one, and set Export resolution to 300 DPI — print before you download the PDF. Blue or black ink reads as a pen; the Custom Ink Color picker lets you match an ink to the occasion instead. Leave white space around the words — a note with breathing room looks deliberate, a crowded one looks rushed.",
  },
  {
    question: "Can I send the note digitally instead of printing it?",
    answer:
      "Yes. Download the note as a PNG and send it as an image in a message or email — PNG keeps the handwriting edges crisp on a phone screen, and JPG is the smaller file if you are sending many notes at once. A portrait A5 page fills a phone screen well, and a slightly larger font size than you would print keeps it readable without zooming. A digital note sent the same day often lands better than a perfect printed card that arrives two weeks late.",
  },
  {
    question: "Will the note look like my own handwriting?",
    answer:
      "No — it will look like neat handwriting, but not yours. The words are rendered in a handwriting style with small variations from letter to letter, which gives a convincing handwritten page, yet anyone who knows your hand will know it is not it, and it must not be passed off as personally handwritten where that distinction matters. That is fine for most notes on a long list, and it is the honest trade for speed and legibility. For the one person who keeps every note you send — a parent, a grandparent, a close friend — write that one by hand yourself and use this method for the rest.",
  },
];

export function HandwrittenThankYouNoteGuideBody() {
  return (
    <>
      <p>
        A handwritten thank-you note is the smallest piece of writing
        that still gets kept. People throw away receipts, delete
        messages, and recycle printed cards — but a short note that
        names exactly what someone did for them tends to end up in a
        drawer. The problem is rarely the words. It is the list: after
        Christmas, a wedding, or a run of interviews, there may be
        fifteen notes to write, and note fifteen never looks like note
        one. The{" "}
        <Link href="/">text to handwriting converter</Link> on this
        site closes that gap — type the note once, render it in a
        cursive handwriting style on blank paper, then print it on
        card stock or send it as an image. This guide shows the whole
        method, with original example notes you can adapt, and it is
        honest about the two things it cannot do: there are no
        thank-you templates or borders here, and the result is
        rendered handwriting-style text, not your own hand.
      </p>

      <h2>What makes a thank-you note land</h2>
      <p>
        Most thank-you notes fail in one predictable way: they could
        have been sent to anyone. &ldquo;Thanks so much for the lovely
        gift, it was very kind of you&rdquo; is polite, correct, and
        forgettable, because nothing in it proves you noticed what
        the person actually did. A note that lands has three parts,
        and none of them is length.
      </p>
      <p>
        First, name the specific thing. Not &ldquo;the gift&rdquo; but
        the scarf, the lift to the station, the hour they spent
        reading your application. Specificity is the whole signal: it
        tells the reader their effort registered as itself, not as a
        generic kindness. Second, add one true sentence — what you
        will do with it, what it reminded you of, how it helped.
        &ldquo;I wore it on the first cold morning and thought of
        you&rdquo; takes ten seconds to write and is the line that
        gets remembered. Third, close warmly and sign off like a
        person, not a form: &ldquo;With love,&rdquo; &ldquo;Gratefully
        yours,&rdquo; or simply your name under a short closing line.
      </p>
      <p>
        Timing matters almost as much as wording. A note sent within
        a few days says the thanks was on your mind; the same note a
        month later says it was on your list. That is exactly where
        this method earns its place — it removes the handwriting
        bottleneck, so a whole list of notes can go out while the
        gratitude is still fresh, each one still specific to its
        reader.
      </p>

      <h2>Pick the route: full note, heading line, or sign-off</h2>
      <p>
        Three tools on this site cover a thank-you note, and they
        divide by length. The full note — greeting, thanks, closing —
        belongs in the{" "}
        <Link href="/guides/text-to-handwriting">
          text to handwriting converter guide
        </Link>
        &rsquo;s tool, where Soft Cursive on blank paper stays legible
        across five or six lines. A single &ldquo;Thank you&rdquo;
        heading for the front of a card suits the{" "}
        <Link href="/guides/calligraphy-generator">
          calligraphy generator
        </Link>
        , with Ink Flow for one bold line. And the sign-off is its own
        small job: the{" "}
        <Link href="/guides/signature-generator">signature guide</Link>{" "}
        shows how to make a flowing signature you can place under the
        message, which is also how the{" "}
        <Link href="/guides/invitation-maker">invitation guide</Link>{" "}
        matches thank-you notes to an invitation suite. For most
        notes, the converter alone is enough; the other two are for
        when you want the heading or the name to carry extra flourish.
      </p>

      <h2>Worked example: one complete note, step by step</h2>
      <h3>Step 1 — Write the note first, away from the tool</h3>
      <p>
        Draft the words before you touch any settings. Here is a
        complete note for a Christmas gift, written for this guide:
      </p>
      <p>
        <em>
          Dear Aunt Sarah, Thank you for the beautiful blue scarf — it
          is exactly the colour I would have chosen and somehow never
          buy for myself. I wore it on Boxing Day and was warm all the
          way through the walk. It was so good to see you at Christmas;
          let us not wait another year. With love, Emma
        </em>
      </p>
      <p>
        Notice what it does in five sentences: names the gift, adds a
        true detail, looks forward, and closes warmly. Every note in
        this guide follows that shape, whatever the occasion.
      </p>
      <h3>Step 2 — Type it into the converter</h3>
      <p>
        Open the <Link href="/">converter</Link>, paste or type the
        note, and put the greeting and the sign-off on their own lines
        so the page reads like a note rather than a paragraph. Choose
        Soft Cursive for a readable hand across the whole message; if
        the note is short — three lines or fewer — Ink Flow gives a
        bolder, more calligraphic feel. Short notes work best in
        cursive; if your message grows past six lines, switch to a
        print style so it stays easy to read.
      </p>
      <h3>Step 3 — Set the page up like a note card</h3>
      <p>
        Set the paper to Blank paper — ruled lines belong in a
        notebook, not on a note card. Choose A5 (148 × 210 mm), the
        natural note-card size. Keep alignment Left for a letter-like
        note, or Center if you want the centred look of a card. Blue
        or black ink reads as a pen; the Custom Ink Color picker lets
        you use a deep green or burgundy instead when the occasion
        calls for it. If you have your own card design or border
        image, the Custom paper option uploads it as the page
        background so your design sits behind the writing.
      </p>
      <h3>Step 4 — Export for print or for sending</h3>
      <p>
        For print, set Export resolution to 300 DPI — print and
        download the PDF, then print on card stock. For sending,
        download the PNG and attach it to a message or email; JPG is
        the smaller file when you are sending many notes at once. The
        same method that made the message page in the{" "}
        <Link href="/guides/handwritten-christmas-card">
          handwritten Christmas card guide
        </Link>{" "}
        works here unchanged — only the words are different, because a
        thank-you note looks back at a specific kindness rather than
        forward to a celebration.
      </p>
      <h3>Step 5 — Add the sign-off</h3>
      <p>
        A typed name in the same cursive is fine, but a signature
        sells the note. Make one with the signature generator, or
        simply sign the printed card with a real pen — one genuinely
        handwritten line under a rendered message is a good, honest
        compromise, and it takes five seconds per note.
      </p>

      <h2>Example notes: wedding, interview, teacher, neighbour</h2>
      <p>
        All of these were written fresh for this guide. Adapt the
        shape, replace every specific detail with your own — the
        detail is the point.
      </p>
      <p>
        <strong>Wedding gift.</strong>{" "}
        <em>
          Dear Mr and Mrs Patel, Thank you for the set of serving
          bowls, and for travelling so far to be with us on the day.
          The bowls have already hosted their first Sunday lunch, and
          we thought of you both as we set the table. We are so glad
          you were part of it. With love and thanks, Priya and Tom
        </em>
      </p>
      <p>
        <strong>After an interview.</strong>{" "}
        <em>
          Dear Ms Carter, Thank you for your time yesterday and for
          explaining the team&rsquo;s plans so clearly. I left even
          more enthusiastic about the role, particularly the work on
          the new client programme you described. I appreciate you
          considering me, and I hope we speak again soon. Kind
          regards, Daniel Osei
        </em>
      </p>
      <p>
        <strong>To a teacher.</strong>{" "}
        <em>
          Dear Mrs Hughes, Thank you for everything you have done for
          Leo this year. He came home in September dreading reading
          aloud, and last week he read a whole chapter to his little
          sister without being asked. That change is your work, and we
          are very grateful. With warmest thanks, The Ahmed Family
        </em>
      </p>
      <p>
        <strong>To a neighbour.</strong>{" "}
        <em>
          Dear Joan, Thank you for watering the plants and taking in
          the parcels while we were away — and for the tomatoes waiting
          on the step when we got back. It is a real comfort knowing
          the house is looked after by someone who notices things. Tea
          at ours next week, our treat. Best wishes, Mark and Ruth
        </em>
      </p>

      <h2>Batch workflow: a whole list without losing the personal line</h2>
      <p>
        The honest fear with any batch method is that every note ends
        up identical. It does not have to. Keep the settings fixed —
        same style, paper, size, and ink — and change only two things
        per note: the name, and the one specific sentence. Write the
        list first with a one-line prompt beside each name (&ldquo;blue
        scarf, Boxing Day walk&rdquo;, &ldquo;bowls, travelled
        far&rdquo;), then work down it, exporting each note as you go.
        Fifteen notes become an hour of typing instead of an evening
        of handwriting, and each reader still gets the sentence that
        could only have been written to them. What you must not do is
        send the same specific sentence twice to people who will
        compare notes — siblings and wedding guests do talk.
      </p>

      <h2>What this method does not do</h2>
      <p>
        Two limits, plainly. There are no thank-you card templates,
        borders, or decorations on this site — the guide makes the
        handwritten message page, and the card stock, fold, and
        decoration are yours, or you send the PNG digitally. And the
        result is rendered handwriting-style text, not your own
        handwriting: convincing at a glance, but not your hand, and it
        should not be passed off as personally handwritten where that
        distinction matters. For the closest people on your list,
        write that one yourself. For the rest of the list — the notes
        that would otherwise wait a month or never go at all — a
        specific, prompt, handwritten-looking note beats a perfect
        intention every time.
      </p>
    </>
  );
}
