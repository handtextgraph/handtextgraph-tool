import Link from "next/link";

/**
 * Guide #30 — "How to Write a Letter to Your Future Self".
 *
 * Slot 31 Dec 2026 (every-2-days cadence after Guide 29
 * handwritten journal on 29 Dec). Topic from the brief prepared
 * 30 Dec 2026 at ~/workspace/proactivity/guide-30-letter-to-
 * future-self-brief-2026-12-30.md; not explicitly user-approved,
 * shipped under the standing ship-live authorization, silence is
 * not approval. Timing: ships on the last day of 2026, ahead of
 * the 1 January window when people write future-self letters
 * alongside resolutions and journal starts, completing the
 * seasonal chain New Year card (25 Dec) -> resolutions (27 Dec)
 * -> journal (29 Dec) -> future-self letter (31 Dec).
 * Cannibalisation rechecked fresh 31 Dec: live /guides index has
 * 29 guides, latest 29 Dec, no future-self, time-capsule or
 * general letter-writing guide; nearest are letter-from-santa
 * (a parent writing a reply for a child, different intent) and
 * Guides 28-29 (resolutions and journal habit, linked both
 * ways). Angle is WHAT TO WRITE: pick one specific future
 * moment and opening date, a prompt set (where you are now, what
 * you are working on, one fear, one hope, one prediction, one
 * thing to forgive or keep), original example openings and
 * closings, sealing and storing it, then a short method for a
 * clean handwritten page with the converter. Guides 28 and 29
 * gain a link here in the same change.
 * Capability claims checked against the live site before writing
 * (2026-12-31): the converter renders typed text as handwritten
 * pages in ten handwriting styles including Soft Cursive and
 * Clean Notes, on nineteen named paper styles including Lined
 * paper and Blank paper, with a Custom paper upload option;
 * page sizes include A4 and A5; blue ink reads as a pen; exports
 * PDF, PNG and JPG, with PDF quality up to 300 DPI for print.
 * Honest limits, stated in the guide: there is no letter-sending
 * or scheduling service on this site and no letter templates or
 * borders — the reader seals, stores and reminds themselves; the
 * result is rendered handwriting-style text, not the reader's
 * own handwriting. All prompts and example lines were written
 * fresh for this guide. No volume/KD claim — not checked for
 * this keyword; seasonal timing only.
 */

export const letterToYourFutureSelfFaqs: readonly {
  question: string;
  answer: string;
}[] = [
  {
    question: "Does the site send or schedule the letter for me?",
    answer:
      "No. There is no letter-sending, email-scheduling, or reminder service here, and no letter templates or borders either. What the tools make is the handwritten page itself. Sealing it, storing it somewhere you will actually find it, and setting your own reminder for the opening date are all yours to do — an envelope in a drawer you open often, plus a calendar note, beats any service you might forget you signed up for.",
  },
  {
    question: "How long should a letter to your future self be?",
    answer:
      "One to two pages is the sweet spot. Long enough to hold where you are, what you hope for, and one honest fear; short enough that writing it takes one sitting rather than a project. A single page written plainly will mean more in a year than four pages of performance. If you run past two pages because something real is coming out, keep going — the limit is a guardrail against dread, not a rule.",
  },
  {
    question: "What should I write if I feel stuck?",
    answer:
      "Answer questions instead of composing. Where are you living and working right now? What are you in the middle of? What is one thing you are afraid of, one thing you hope for, and one prediction you would bet a small amount on? Six short answers in that order are already a letter. Add one ordinary detail — what the room looks like, what you had for breakfast — because the ordinary detail is what future-you will be strangest and glad to meet.",
  },
  {
    question: "When should I open it — one year, five years, or a birthday?",
    answer:
      "Pick one specific moment and write the date on the envelope. One year suits a letter written alongside New Year resolutions, because you can check the predictions while they still sting a little. Five years suits a letter about direction rather than goals. A birthday, a graduation, or the first day of a new job works when the letter is really about a chapter ending. Vague dates ('someday') are how letters get opened in a clear-out instead of on purpose.",
  },
  {
    question: "Is a handwritten letter better than a digital one?",
    answer:
      "For this job, usually yes. A sealed envelope has weight: you cannot quietly edit it in March, and opening it is an event rather than a notification. A digital letter is easier to schedule and harder to lose in a house move, so if storage is the risk, write it by hand and photograph the sealed envelope, or keep a typed copy somewhere separate. What matters is that the words stay exactly as you wrote them until the date.",
  },
  {
    question: "Which tool, style, and settings work best for the page?",
    answer:
      "Type the letter into the text to handwriting converter and pick Soft Cursive for a keepsake feel or Clean Notes for a plainer, steadier hand. Blank paper suits a letter that will be folded into an envelope; Lined paper suits one kept flat in a journal or folder. Page size A4 folds neatly into a standard envelope, and A5 makes a smaller, more private page. Blue ink reads as a pen. Set the export quality to 300 DPI before you download the PDF to print, or export a PNG to keep a copy. Either way the result is rendered handwriting-style text, not your own handwriting — if the hand itself is part of the gift to future-you, write the final copy by hand and use the converter page as your clean draft.",
  },
];

export function LetterToYourFutureSelfGuideBody() {
  return (
    <>
      <p>
        A letter to your future self is the one piece of writing
        with a guaranteed reader who will care about every line —
        and the easiest to ruin by writing it for an audience that
        does not exist. Done well, it is not a motivational poster
        to yourself. It is a dated snapshot: where you are, what
        you are in the middle of, what you hope and fear, sealed
        before you can tidy it up. This guide covers the words —
        choosing the opening date, the prompts that actually
        produce a letter, original example openings and closings,
        and how to seal and store it — and then the short method
        for making a clean handwritten page with the{" "}
        <Link href="/">text to handwriting converter</Link> on this
        site. The honest limits first: there is no letter-sending
        or scheduling service here, and no letter templates or
        borders. The converter makes the page; the envelope, the
        drawer, and the reminder are yours. And the page it makes
        is rendered handwriting-style text, not your own
        handwriting — which is fine for a clean copy, and worth
        knowing before you seal it.
      </p>

      <h2>Pick the opening date before you write a word</h2>
      <p>
        The date decides what kind of letter this is, so choose it
        first and write it at the top of the page and on the
        envelope. <strong>One year</strong> is the classic choice
        for a letter written at New Year: near enough that your
        predictions can be checked, far enough that you will have
        forgotten the exact wording. If you are writing alongside
        a resolutions page, the{" "}
        <Link href="/guides/handwritten-new-year-resolutions">
          handwritten New Year resolutions guide
        </Link>{" "}
        covers making those lines specific enough to be worth
        checking. <strong>Five years</strong> suits a letter about
        direction — work, place, the kind of person you are
        becoming — where one year would only show noise.{" "}
        <strong>A birthday or a milestone</strong> — graduation,
        the first day of a new job, a child starting school —
        suits a letter about a chapter ending. Whatever you pick,
        make it a real date you can put in a calendar. &ldquo;Open
        someday&rdquo; is not a date; it is how letters surface
        during a house move, half-read, at the wrong moment.
      </p>

      <h2>The six prompts that make a letter</h2>
      <p>
        Most people stall because they try to compose. Answering
        is easier. These six prompts, in this order, produce a
        letter with a beginning, a middle, and a reason to exist —
        a few honest lines each is plenty.
      </p>
      <p>
        <strong>Where you are now.</strong> Town, work, who is
        around, what an ordinary week looks like. Future-you does
        not need the highlights; the ordinary week is the part
        that vanishes.{" "}
        <strong>What you are in the middle of.</strong> The
        unfinished thing — the course, the move, the difficult
        conversation, the project at page forty. Name where it
        stands today, not where you hope it lands.
      </p>
      <p>
        <strong>One fear.</strong> Said plainly, in one or two
        sentences. A letter with no fear in it reads, a year
        later, like it was written by someone else.{" "}
        <strong>One hope.</strong> Equally plain, and specific
        enough to recognise if it happens: not &ldquo;be
        happier&rdquo; but &ldquo;be doing work I do not dread on
        Sunday evening.&rdquo;
      </p>
      <p>
        <strong>One prediction.</strong> Something you would bet a
        small amount on — where you will be living, whether the
        project shipped, who you will still be close to.
        Predictions are the part future-you reads first, and being
        wrong is half the pleasure.{" "}
        <strong>One thing to forgive or keep.</strong> Something
        from this year you are letting go of, or one small habit,
        friendship, or pleasure you are asking future-you not to
        trade away. End there; it is the line that turns a report
        into a letter.
      </p>

      <h2>Example openings and closings</h2>
      <p>
        These were written fresh for this guide — borrow the shape,
        not the sentences, and swap in your own details. A one-year
        letter might open:{" "}
        <em>
          &ldquo;31 December 2026. Dear future me — if you are
          reading this on time, a year has passed and I am very
          curious which of us was right. Right now I am writing
          from the kitchen table, the year mostly behind me, not
          sure whether it was a good one or just a busy
          one.&rdquo;
        </em>{" "}
        A five-year letter can afford a wider lens:{" "}
        <em>
          &ldquo;Dear me in five years — I do not know where you
          are reading this, which is rather the point. Here is
          where things stand today, before either of us gets to
          rewrite it.&rdquo;
        </em>
      </p>
      <p>
        Closings work best when they hand over one small job
        rather than a speech:{" "}
        <em>
          &ldquo;Whatever the year did, write the next one of
          these before you judge this one. And keep the Sunday
          walks — they were doing more than they looked
          like.&rdquo;
        </em>{" "}
        Or, shorter:{" "}
        <em>
          &ldquo;Be kind about the predictions. I meant them at
          the time. — Past you, 31 December.&rdquo;
        </em>{" "}
        Sign it with the date. The date is what makes it evidence
        rather than a mood.
      </p>

      <h2>Sealing, storing, and actually finding it again</h2>
      <p>
        Fold the page into an envelope, write the opening date on
        the front, and seal it the same day — an unsealed letter
        gets edited, and an edited letter loses the whole point.
        Store it where you will meet it on purpose: inside the
        front cover of the journal you are starting (the{" "}
        <Link href="/guides/handwritten-journal">
          handwritten journal guide
        </Link>{" "}
        covers keeping that habit alive), in the folder with your
        important documents, or taped inside a book you reread
        every year. Then set the reminder yourself — a calendar
        event on the opening date, titled plainly, is the entire
        scheduling system this needs. If you move house often,
        photograph the sealed envelope and keep the photo with
        your documents, so at least you will know it exists. What
        not to do: hide it so cleverly that finding it becomes
        archaeology, or leave it in a notes app where it can be
        silently revised every time you feel differently.
      </p>

      <h2>Making the handwritten page</h2>
      <p>
        Draft the letter anywhere — a notes app, scrap paper —
        then type the final version into the{" "}
        <Link href="/">text to handwriting converter</Link>, date
        line first, blank lines between paragraphs so the page
        breathes like real writing. Choose Soft Cursive for a
        keepsake feel or Clean Notes for a plainer, steadier hand;
        both stay legible across a full page, which matters for a
        letter read once, a year from now, possibly with feeling.
        Blank paper suits a page that will be folded into an
        envelope; Lined paper suits one kept flat in a journal.
        Page size A4 folds neatly into a standard envelope, A5
        makes a smaller and more private page. Blue ink reads as
        a pen. Set the export quality to 300 DPI, download the
        PDF, and print at actual size — or export a PNG if you
        want a copy kept separately from the sealed original. If
        you want a design behind the words, the Custom paper
        option lets you upload your own background image; the site
        itself has no letter templates or graphics, so any
        decoration is yours to add. And if the handwriting itself
        is part of the message, use the converter page as your
        clean final draft and copy it out by hand — future-you
        will know the difference, and that is rather the point.
      </p>

      <h2>A worked example</h2>
      <p>
        Suppose the envelope says &ldquo;Open 31 December
        2027&rdquo; and the letter inside runs like this, in
        shape: the date and a two-line opening from the kitchen
        table; where things stand — same town, new job four
        months in, ordinary weeks full of work and one weekly
        walk that keeps getting rained off; the middle of things
        — a course half finished, a move talked about but not
        decided; one fear, said plainly, about drifting from two
        old friends; one hope, about work that does not dread
        Sunday evenings; one prediction — still in this town,
        course finished, one of those friendships closer and one
        quieter; and the keep-line about the Sunday walks. Total
        length: a page and a half. Total writing time: twenty
        minutes. A year later, every line of it is checkable,
        arguable, or quietly moving — which is everything a
        future-self letter is for, and none of it required being
        a writer.
      </p>

      <h2>Where future-self letters go wrong</h2>
      <p>
        Four mistakes account for most disappointing openings. The
        first is writing a pep talk instead of a snapshot —
        &ldquo;you are amazing, keep going&rdquo; ages badly
        because it contains no information. The second is writing
        only goals, which turns the letter into a second
        resolutions list and leaves out the life around them. The
        third is vagueness as self-protection: no dates, no names,
        no predictions, nothing that could be wrong — and
        therefore nothing that can be right, either. The fourth
        is the storage failure: no date on the envelope, no
        reminder, a hiding place too good for its own good. Date
        it, seal it, store it where you will meet it, and say the
        specific thing. Future-you is the most forgiving reader
        you will ever have, and also the one most entitled to the
        truth.
      </p>
    </>
  );
}
