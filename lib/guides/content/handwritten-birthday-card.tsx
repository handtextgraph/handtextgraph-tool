import Link from "next/link";

/**
 * Guide #26 — "How to Make a Handwritten Birthday Card".
 *
 * Slot 23 Dec 2026 (every-2-days cadence after Guide 25 letter from
 * Santa on 21 Dec). Evergreen candidate named to the user 21 Dec and
 * 22 Dec evening; bound 23 Dec morning under the standing
 * authorization. Cannibalisation rechecked fresh 23 Dec: live
 * /guides index has 25 guides and no birthday-card guide; nearest
 * page is the invitation maker guide (party invitation, different
 * intent from the card message). Angle is WHAT TO WRITE with
 * birthday-only differentiation (milestone ages, belated card,
 * group/office card, funny vs heartfelt, hard-year card); method is
 * kept short and links Guide 22 for full card steps. Capability
 * claims checked against the live tools / code before writing
 * (2026-12-23): the converter offers ten handwriting styles
 * including Soft Cursive, Ink Flow, and Rounded Ink; paper styles
 * include Blank paper and Custom paper (upload your own); ink
 * colours include Custom Ink Color; page sizes include A5
 * (148 × 210 mm) and A4; alignment Left, Center, Right; exports
 * PDF, PNG, JPG; Export resolution up to 300 DPI — print. Honest
 * limits, stated in the guide: there are NO birthday templates,
 * borders, or graphics on the site — the guide makes the
 * handwritten message page only; the result is rendered
 * handwriting-style text, not the reader's own handwriting. All
 * example messages were written fresh for this guide. No volume/KD
 * claim — not checked for this keyword.
 */

export const handwrittenBirthdayCardFaqs: readonly {
  question: string;
  answer: string;
}[] = [
  {
    question: "Does the site have birthday card templates or designs?",
    answer:
      "No, and it is better to know that before you start. There are no birthday templates, borders, balloons, or ready-made card fronts here. What the tools make is the handwritten message page itself: your words, rendered in a handwriting style on blank paper. The card part is yours — print the page on cream or coloured card stock and fold it, slip it inside a bought card, or upload your own background image through the Custom paper option in the converter so your design sits behind the writing. If you want a finished illustrated template, a template site is the right tool; if you want the words to look handwritten and say exactly what you choose, this is.",
  },
  {
    question: "What should I write in a birthday card?",
    answer:
      "Four short parts are enough: their name, a plain birthday wish, one line that could only be true of them, and your sign-off. That third line is the whole difference between a card that gets kept and one that gets recycled — not 'have a great day' but the specific thing: the garden they rescued, the lift they gave you in March, the joke only the two of you still make. Three to six lines total is the right length for most cards. Longer is fine for a parent or partner, but length never substitutes for the one true line.",
  },
  {
    question: "What do I write in a belated birthday card?",
    answer:
      "Own the lateness in one line, then stop apologising and give the wish. 'This card is late and the thought behind it is not' works better than three sentences of excuses, which make the card about your diary instead of their birthday. Send it as soon as you remember rather than waiting for a neater moment — a belated card that arrives this week reads as warm; one saved for next month reads as forgotten twice. The examples in this guide include a belated wording you can adapt.",
  },
  {
    question: "Which tool and style work best for the card?",
    answer:
      "The full message belongs in the text to handwriting converter, where Soft Cursive on blank paper stays legible across several lines and reads like a neat hand. For a young child, Rounded Ink is friendlier and easier for early readers to follow. A single greeting line for the front of the card suits the calligraphy generator, with Ink Flow for one bold name. If several people are signing a group or office card, collect one line from each person and render the whole page in one go, with each name under its line.",
  },
  {
    question: "What page size and settings work best for printing?",
    answer:
      "A5 (148 × 210 mm) is the natural size for a card you fold or slip into an envelope; A4 works if you want a full page to fold in half. Set the paper to Blank paper, use Center alignment for a short message so it sits like a card rather than a letter, and set Export resolution to 300 DPI — print before you download the PDF. Blue or black ink reads as a pen; the Custom Ink Color picker lets you match a colour from the card front instead. Print one test page at actual size first, because a message that looks generous on screen can feel cramped on card stock. To send the card digitally, export a PNG and message it as an image.",
  },
  {
    question: "Will the card look like real handwriting?",
    answer:
      "It will look like neat handwriting, but it is rendered handwriting-style text, not a real hand — yours or anyone else's. Small variations from letter to letter make the page convincing at a glance, and for a birthday card the words matter more than the penmanship. The honest limit matters where the distinction counts: do not pass the page off as a genuine handwritten document anywhere that would mislead. Within a birthday card, what people keep is the line that could only have been written for them, and that part is entirely yours.",
  },
];

export function HandwrittenBirthdayCardGuideBody() {
  return (
    <>
      <p>
        The hardest part of a birthday card is rarely the card. It is
        the blank space inside, and the fear that whatever you write
        will sound like the printed verse on the front — pleasant,
        correct, and clearly meant for anyone. A handwritten message
        fixes that, but only if the words are personal, and only if
        your handwriting cooperates at the moment you need it. The{" "}
        <Link href="/">text to handwriting converter</Link> on this
        site handles the second problem: type the message, render it
        in a handwriting style on blank paper, print it on card stock
        or send it as an image. This guide handles the first problem,
        which is what to write — original examples by relationship,
        plus the birthday-only situations other card guides skip:
        milestone ages, the belated card, the group office card, and
        the card for someone having a hard year. It is honest about
        its limits from the start: there are no birthday templates,
        borders, or graphics here, and the result is rendered
        handwriting-style text, not your own handwriting. What it
        makes is the message page, saying exactly what you choose.
      </p>

      <h2>The four-line formula</h2>
      <p>
        Almost every birthday message that lands has the same shape,
        and it is shorter than people expect. First, their name —
        a card that starts &ldquo;Dear Sarah&rdquo; already beats one
        that starts with the wish. Second, the wish itself, said
        plainly: happy birthday, and whatever you hope the year holds.
        Third, and this is the line that does the work, one sentence
        that could only be true of them: the thing they did, the
        quality everyone who knows them would name, the shared memory
        that needs no explaining. Fourth, a sign-off that matches how
        you actually talk to them. That is the whole formula. Three
        to six lines is plenty for most people; a parent or partner
        can carry more, but extra length never replaces the one true
        line. If you are stuck, write the true line first and let the
        rest arrange itself around it.
      </p>

      <h2>What to write, by relationship</h2>
      <p>
        The examples below were written fresh for this guide. Adapt
        the shape, swap in your own true line, and they will read as
        yours — which is the point.
      </p>
      <p>
        <strong>Close friend.</strong>{" "}
        <em>
          &ldquo;Dear Maya, happy birthday. Another year of you being
          the person I call before I have finished deciding whether
          there is a problem. I hope this year gives you back even
          half the steadiness you hand out to everyone else. Cake is
          on me, obviously. Love, Jess.&rdquo;
        </em>{" "}
        Notice the true line is about her role in the friendship, not
        a generic compliment — that is what makes it unusable for
        anyone else.
      </p>
      <p>
        <strong>Parent.</strong>{" "}
        <em>
          &ldquo;Dear Mum, happy birthday. I have been thinking about
          how many of my good habits started as your instructions I
          pretended not to hear. Thank you for all of them, including
          the ones I am only now admitting to. I hope this year is
          gentle with you. All my love, Daniel.&rdquo;
        </em>{" "}
        Parents keep cards. A specific debt, named warmly, is worth
        more than a page of gratitude in the abstract.
      </p>
      <p>
        <strong>Partner.</strong>{" "}
        <em>
          &ldquo;Happy birthday, love. My favourite part of every
          ordinary day is still the bit where you walk in and start
          telling me things before your coat is off. Here is to
          another year of that. Yours, Sam.&rdquo;
        </em>{" "}
        For a partner, an ordinary moment described exactly beats a
        grand declaration — it proves you have been paying attention
        on normal days, not just birthdays.
      </p>
      <p>
        <strong>Child.</strong>{" "}
        <em>
          &ldquo;Dear Leo, happy birthday! Seven looks good on you.
          This is the year you learned to ride without stabilisers
          and only fell off twice, which we are counting as a record.
          We are so proud of you. Love, Mum and Dad.&rdquo;
        </em>{" "}
        Name the age, name one thing they mastered this year, keep the
        sentences short. For a young reader, render it in Rounded Ink
        rather than cursive so they can read it themselves.
      </p>
      <p>
        <strong>Sibling.</strong>{" "}
        <em>
          &ldquo;Happy birthday to the only person who remembers the
          same childhood I do, even if your version has you winning
          every argument. Grateful for you, always. Your
          favourite sibling.&rdquo;
        </em>{" "}
        Siblings can carry a joke that would fall flat anywhere else;
        keep it affectionate rather than scoring points.
      </p>
      <p>
        <strong>Colleague or boss.</strong>{" "}
        <em>
          &ldquo;Dear Priya, happy birthday, and thank you for being
          the person who makes difficult weeks feel manageable. I hope
          you get a proper break and at least one day with no meetings
          in it. Best wishes, Tom.&rdquo;
        </em>{" "}
        At work, praise the specific way they make the job better and
        wish them rest. Keep it warm, keep it short, and sign your
        full name if there is any chance they will not place a first
        name alone.
      </p>

      <h2>The birthday-only situations</h2>
      <h3>Milestone ages</h3>
      <p>
        Turning 18, 21, 30, 40, 50, or 60 deserves the number said
        out loud, once, warmly — pretending not to notice reads as
        though the number is something to hide. What to avoid is the
        age joke that punches down: the card that lists what is
        supposedly over now. A milestone card works when it looks
        both ways, one line back and one line forward.{" "}
        <em>
          &ldquo;Happy 40th, Ruth. The first forty built the family,
          the business, and a garden the whole street envies. I cannot
          wait to see what you do with the next forty, now that you
          are clearly just getting started.&rdquo;
        </em>{" "}
        For 18 and 21, wish them the freedom specifically; for 60
        and beyond, honour what they have built without writing as
        though the interesting part is finished.
      </p>
      <h3>The belated card</h3>
      <p>
        Everyone sends one eventually. The rule is one line of
        ownership, then the wish — a card that spends three sentences
        on your excuses is about your diary, not their birthday.{" "}
        <em>
          &ldquo;Dear Ahmed, this card is late and the thought behind
          it is not. Happy birthday — I hope the year ahead is as
          generous to you as you are to everyone who knows you. With
          love, Fatima.&rdquo;
        </em>{" "}
        Send it the day you remember. A belated card this week reads
        as warm; one saved for a tidier moment reads as forgotten
        twice. Rendering the message and sending it as a PNG the same
        day is better than a perfect printed card next week.
      </p>
      <h3>The group or office card</h3>
      <p>
        The group card fails when twenty people each write
        &ldquo;happy birthday!&rdquo; and a squiggle. It works when
        each person contributes one line and signs their full name
        under it. If you are organising, ask each person for their
        line in a message thread, then type them all into the
        converter in one go — name under each line, a blank line
        between people — and render a single page everyone can be
        proud of. One specific line each (&ldquo;thanks for covering
        my Fridays in August&rdquo;) beats a page of identical
        wishes, and full names save the birthday person from playing
        detective over signatures.
      </p>
      <h3>Funny or heartfelt?</h3>
      <p>
        Funny fits when the friendship already runs on jokes and the
        year has been kind; heartfelt fits milestones, parents,
        partners, and anyone whose year has not been kind. The safest
        funny card jokes about the situation, never about the
        person&rsquo;s age, body, or life choices.{" "}
        <em>
          &ldquo;Happy birthday, Chris. You are now officially at the
          age where the candles cost more than the cake, and I say
          that as someone whose own cake is a fire hazard. Here is to
          us both. Mark.&rdquo;
        </em>{" "}
        If you have to ask whether a joke will land, it will not —
        write the heartfelt version instead.
      </p>
      <h3>Someone having a hard year</h3>
      <p>
        Illness, grief, a lost job, a hard divorce — some birthdays
        arrive in the middle of it, and forced cheer reads as though
        you have not noticed. The card still matters; in fact it
        matters more, because other people go quiet. Acknowledge
        gently, wish without insisting, and offer presence rather
        than predictions.{" "}
        <em>
          &ldquo;Dear Grace, happy birthday. I know this year has
          asked a lot of you, and I am not going to pretend a card
          fixes any of it. I am just glad you are here, and I am in
          your corner for whatever comes next. Love, Helen.&rdquo;
        </em>{" "}
        No &ldquo;this will be your year&rdquo; unless you can know
        that. &ldquo;I am in your corner&rdquo; is a promise you can
        actually keep.
      </p>

      <h2>Turning the message into a card</h2>
      <p>
        The method is the same one this site uses for every card, so
        it is kept short here: the full step-by-step, including paper
        choices and print checks, is in the{" "}
        <Link href="/guides/handwritten-christmas-card">
          handwritten Christmas card guide
        </Link>
        , and every setting there applies unchanged to a birthday.
        In brief: type your message into the{" "}
        <Link href="/">text to handwriting converter</Link>, choose
        Soft Cursive for an adult or Rounded Ink for a young child,
        set the paper to Blank paper and the page size to A5, use
        Center alignment for a short message so it sits like a card
        rather than a letter, and export at 300 DPI — print as a PDF
        for card stock, or as a PNG to send digitally. Blue or black
        ink reads as a pen; the Custom Ink Color picker lets you
        match a colour from the card front. If you want a design
        behind the words, the Custom paper option lets you upload
        your own background image — the site itself has no birthday
        templates or graphics, so the decoration is yours to add.
      </p>
      <p>
        One distinction worth keeping straight: a birthday card is
        not a birthday invitation. If what you actually need is to
        invite people to the party — date, time, place, RSVP — that
        is a different job with different wording, and the{" "}
        <Link href="/guides/invitation-maker">invitation maker guide</Link>{" "}
        covers it. This guide is for the message that goes to the
        person whose birthday it is.
      </p>

      <h2>A worked example, start to finish</h2>
      <p>
        Suppose your sister turns 30 next week and you want a card
        that is not the shop verse. Start with the true line: she
        drove four hours to help you move house and labelled every
        box, including the one marked &ldquo;miscellaneous
        regrets&rdquo;. Build around it —{" "}
        <em>
          &ldquo;Dear Nadia, happy 30th. Anyone can say they would do
          anything for family; you actually drove four hours and
          labelled my chaos into boxes. I hope this decade hands you
          back some of the order you give everyone else. All my love,
          your brother.&rdquo;
        </em>{" "}
        Type that into the converter, pick Soft Cursive, Blank paper,
        A5, Center alignment, and export the PDF at 300 DPI. Print it
        on cream card stock, fold it, and you have a milestone card
        that names the number, looks back once, looks forward once,
        and could not be sent to anyone else on earth. Total time,
        once the true line exists: about five minutes.
      </p>

      <h2>Where birthday cards go wrong</h2>
      <p>
        Three mistakes account for most forgettable cards. The first
        is writing only the wish — &ldquo;happy birthday, have a
        great day&rdquo; — with no true line; it is the printed verse
        with extra steps. The second is the age joke that punches
        down, which the recipient reads every time they open the
        card. The third is waiting: the perfect card sent three
        weeks late, or not at all, loses to the good card sent on
        the day, and a rendered PNG sent on the morning beats both.
        Avoid those three and the formula does the rest. And if the
        card you are writing is really a thank-you for the party, or
        a greeting for a different season, the{" "}
        <Link href="/guides/handwritten-thank-you-note">
          handwritten thank-you note guide
        </Link>{" "}
        and the Christmas card guide above cover those messages with
        the same method.
      </p>
    </>
  );
}
