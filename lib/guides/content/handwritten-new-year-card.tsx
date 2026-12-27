import Link from "next/link";

/**
 * Guide #27 — "How to Write a Handwritten New Year Card".
 *
 * Slot 25 Dec 2026 (every-2-days cadence after Guide 26 birthday
 * card on 23 Dec). Topic user-approved 22 Dec 2026 evening for this
 * slot. Built from the brief at
 * ~/workspace/proactivity/guide-new-year-card-brief-2026-12-22.md.
 * Cannibalisation rechecked fresh 25 Dec: live /guides index has 26
 * guides, latest 23 Dec, no standalone New Year guide; Guide 22
 * (Christmas card) has only a short New Year variation section and
 * one FAQ, no message examples. Angle is WHAT TO WRITE: message
 * formula (one line looking back, one line looking ahead), original
 * examples by relationship, combined Christmas+New Year wording,
 * sign-offs, then a short method linking Guide 22 for full card
 * steps. Guide 22's New Year section and FAQ are updated in the
 * same change to link here. Capability claims checked against the
 * repo/live tools before writing (2026-12-25): the converter offers
 * ten handwriting styles including Soft Cursive and Ink Flow; paper
 * styles include Blank paper and Custom paper (upload your own);
 * ink colours include Custom Ink Color; page sizes include A5
 * (148 × 210 mm) and A4; alignment Left, Center, Right; exports
 * PDF, PNG, JPG; Export resolution up to 300 DPI — print. Honest
 * limits, stated in the guide: there are NO New Year templates,
 * borders, or graphics on the site — the guide makes the
 * handwritten message page only; the result is rendered
 * handwriting-style text, not the reader's own handwriting. All
 * example messages were written fresh for this guide. No volume/KD
 * claim — not checked for this keyword.
 */

export const handwrittenNewYearCardFaqs: readonly {
  question: string;
  answer: string;
}[] = [
  {
    question: "Does the site have New Year card templates or designs?",
    answer:
      "No, and it is better to know that before you start. There are no New Year templates, fireworks borders, or ready-made card fronts here. What the tools make is the handwritten message page itself: your words, rendered in a handwriting style on blank paper. The card part is yours — print the page on cream or coloured card stock and fold it, slip it inside a blank card, or upload your own background image through the Custom paper option in the converter so your design sits behind the writing. If you want a finished illustrated template, a template site is the right tool; if you want the words to look handwritten and say exactly what you choose, this is.",
  },
  {
    question: "What should I write in a New Year card?",
    answer:
      "Two lines do most of the work: one line looking back at the year just ending, and one line looking ahead to the year beginning. The looking-back line should be specific to the person — a kindness, a shared moment, something they carried well. The looking-ahead line should be a wish you can actually mean, not a prediction. Add their name at the start and a sign-off that matches how you talk to them, and four or five lines is a complete card. The examples in this guide follow that shape for family, friends, partners, and colleagues.",
  },
  {
    question: "Is it too late to send a New Year card in January?",
    answer:
      "No. A New Year card is one of the few greetings that stays in season well into January, because it wishes someone well for a year that has only just started. Cards arriving in the first half of January read as thoughtful, especially for colleagues returning from leave and people you meant to write to at Christmas. If you are writing after the middle of the month, one light line acknowledging the timing is enough — then give the wish without a long apology. A card sent late in January still beats the card you meant to send and did not.",
  },
  {
    question: "Can I combine a Christmas and New Year greeting in one card?",
    answer:
      "Yes, and for cards written in late December it is often the honest option. Name both occasions plainly, keep one looking-back line and one looking-ahead line, and sign off once. 'Merry Christmas and Happy New Year' followed by a specific sentence reads warmer than two separate generic cards. It also rescues the Christmas card that would arrive after 25 December: a combined greeting sent on time reads better than a Christmas card landing in the new year pretending the date does not matter.",
  },
  {
    question: "Which tool, style, and settings work best for the card?",
    answer:
      "The full message belongs in the text to handwriting converter, where Soft Cursive on blank paper stays legible across several lines and reads like a neat hand. Set the page size to A5 (148 × 210 mm), the natural card size, use Center alignment for a short message so it sits like a card rather than a letter, and set Export resolution to 300 DPI — print before you download the PDF for card stock. Blue or black ink reads as a pen; the Custom Ink Color picker lets you use a deep gold or navy instead. To send the card digitally, export a PNG and message it as an image — it stays crisp on a phone screen.",
  },
  {
    question: "Will the card look like real handwriting?",
    answer:
      "It will look like neat handwriting, but it is rendered handwriting-style text, not a real hand — yours or anyone else's. Small variations from letter to letter make the page convincing at a glance, and for a New Year card the words matter more than the penmanship. The honest limit matters where the distinction counts: do not pass the page off as a genuine handwritten document anywhere that would mislead. Within a card, what people keep is the line that could only have been written for them, and that part is entirely yours.",
  },
];

export function HandwrittenNewYearCardGuideBody() {
  return (
    <>
      <p>
        A New Year card has one advantage no other greeting card has:
        it is almost impossible to send it late. Christmas cards have
        a deadline, birthday cards have a day, but a New Year card
        wishes someone well for a year that has barely started, so it
        stays in season well into January. That makes it the card for
        everyone the December rush missed — and the blank space inside
        is still the hard part, because &ldquo;Happy New Year, all the
        best for 2027&rdquo; could be sent to anyone and therefore
        says nothing to the person holding it. The{" "}
        <Link href="/">text to handwriting converter</Link> on this
        site handles the handwriting: type the message, render it in a
        handwriting style on blank paper, print it on card stock or
        send it as an image. This guide handles the words — a simple
        formula, original examples by relationship, combined
        Christmas and New Year wording, and sign-offs that match the
        person. It is honest about its limits from the start: there
        are no New Year templates, borders, or graphics here, and the
        result is rendered handwriting-style text, not your own
        handwriting. What it makes is the message page, saying exactly
        what you choose.
      </p>

      <h2>The formula: one line back, one line ahead</h2>
      <p>
        Almost every New Year message that lands has the same shape,
        and it is shorter than people expect. Open with their name.
        Then one line looking back: something true about the year just
        ending that involves them — the help they gave, the thing they
        built, the way they showed up. Then one line looking ahead: a
        wish for the year beginning that you can actually mean, aimed
        at their life rather than at the calendar. Close with a
        sign-off that sounds like you. That is the whole formula, and
        four or five lines is a complete card. The looking-back line
        does the personal work, because it proves you noticed their
        year; the looking-ahead line does the warm work, because it
        shows you are thinking about their next one. If you are stuck,
        write the looking-back line first. &ldquo;Thank you for the
        year you have been to me&rdquo; is a sentence most people
        never receive, and it arranges the rest of the card around
        itself.
      </p>

      <h2>What to write, by relationship</h2>
      <p>
        The examples below were written fresh for this guide. Adapt
        the shape, swap in your own looking-back line, and they will
        read as yours — which is the point.
      </p>
      <p>
        <strong>Family.</strong>{" "}
        <em>
          &ldquo;Dear Mum and Dad, happy New Year. Looking back, the
          best Sundays of 2026 were the ones at your table, and I do
          not say that often enough. Here is to a 2027 with more of
          them, and with you both in good health to enjoy them. All my
          love, Sarah.&rdquo;
        </em>{" "}
        Family cards can name the recurring thing — the table, the
        phone calls, the garden — because repetition is what family
        love actually looks like.
      </p>
      <p>
        <strong>Close friend.</strong>{" "}
        <em>
          &ldquo;Happy New Year, Jess. This year you talked me through
          a house move, a bad month at work, and one truly terrible
          haircut, in that order of seriousness. I hope 2027 is the
          year things start going your way without you having to push
          so hard. First coffee of the year is on me. Love,
          Maya.&rdquo;
        </em>{" "}
        A small list of real moments beats a grand summary. The joke
        at the end keeps it a friendship card rather than a speech.
      </p>
      <p>
        <strong>Partner.</strong>{" "}
        <em>
          &ldquo;Happy New Year, love. My favourite memory of this
          year is not the holiday, it is you laughing in the kitchen
          over absolutely nothing on a Tuesday. Whatever 2027 brings,
          I want more Tuesdays like that, with you. Yours,
          Sam.&rdquo;
        </em>{" "}
        For a partner, an ordinary moment described exactly proves you
        were paying attention on normal days, which is where a shared
        life is actually lived.
      </p>
      <p>
        <strong>Colleague or client.</strong>{" "}
        <em>
          &ldquo;Dear Priya, happy New Year, and thank you for a year
          of making difficult projects feel manageable. I have valued
          working with you, and I hope 2027 brings you the promotion
          conversation you have earned — and a proper break before it.
          Best wishes, Tom.&rdquo;
        </em>{" "}
        At work, thank them for the specific way they made the year
        better, wish them something concrete, and sign your full name
        if there is any chance a first name alone will not place you.
        January is exactly when these cards land best, as people
        return and read them at their desks.
      </p>
      <p>
        <strong>Someone after a hard year.</strong>{" "}
        <em>
          &ldquo;Dear Grace, happy New Year. I know 2026 asked a lot
          of you, and I am not going to pretend a new calendar fixes
          that. I am just glad to be starting another year with you in
          my life, and I am here for whatever it brings. Love,
          Helen.&rdquo;
        </em>{" "}
        No &ldquo;this will be your year&rdquo; unless you can know
        that. For someone grieving, ill, or rebuilding, presence is a
        promise you can keep; predictions are not.
      </p>
      <p>
        <strong>The late card.</strong>{" "}
        <em>
          &ldquo;Dear Uncle George, this card is arriving in January
          because December got away from me, but the wish is not late
          at all: happy New Year. Thank you for the advice this year,
          which was right every time I was sensible enough to take
          it. Here is to good health and a football team that finally
          behaves. With love, Daniel.&rdquo;
        </em>{" "}
        One light line about the timing, then the wish. A New Year
        card sent in January reads as thoughtful; the same words
        saved for February read as forgotten.
      </p>

      <h2>Combined Christmas and New Year wording</h2>
      <p>
        If you are writing in late December, or the Christmas card
        would now arrive after the day, combine both greetings in one
        card and say so plainly. Name both occasions, keep the
        looking-back and looking-ahead lines, and sign off once — two
        occasions do not need twice the length.{" "}
        <em>
          &ldquo;Dear Ahmed and Fatima, merry Christmas and happy New
          Year. Thank you for a year of open doors and fuller plates
          than anyone deserved. I hope the year ahead returns some of
          that generosity to your own table. With love, Ruth.&rdquo;
        </em>{" "}
        A combined card sent on time reads warmer than a Christmas
        card landing in January pretending the date does not matter,
        and it is the honest version of what most late-December cards
        are really saying. If the card is purely for Christmas, the{" "}
        <Link href="/guides/handwritten-christmas-card">
          handwritten Christmas card guide
        </Link>{" "}
        covers that message, and the method there is the same one this
        guide uses below.
      </p>

      <h2>Sign-offs that match the person</h2>
      <p>
        The sign-off sets the temperature of the whole card, so match
        it to the relationship rather than reaching for the same words
        every time. For family and close friends, &ldquo;all my
        love&rdquo;, &ldquo;with love&rdquo;, or simply &ldquo;love&rdquo;
        and your name is right, and adding the year — &ldquo;here is
        to 2027&rdquo; — as the last line before your name gives the
        card a forward lean. For a partner, &ldquo;yours&rdquo; or a
        private phrase only the two of you use beats anything formal.
        For colleagues and clients, &ldquo;best wishes&rdquo; or
        &ldquo;warm wishes&rdquo; with your full name keeps it
        professional without going cold; &ldquo;kind regards&rdquo;
        belongs in email, not in a card someone holds. For neighbours
        and acquaintances, &ldquo;warmest wishes for the year
        ahead&rdquo; is friendly without overclaiming closeness. One
        rule covers all of them: if you would not say the sign-off out
        loud to that person, do not write it in their card.
      </p>

      <h2>Turning the message into a card</h2>
      <p>
        The method is the same one this site uses for every card, so
        it is kept short here: the full step-by-step, including paper
        choices and print checks, is in the{" "}
        <Link href="/guides/handwritten-christmas-card">
          handwritten Christmas card guide
        </Link>
        , and every setting there applies unchanged to a New Year
        card. In brief: type your message into the{" "}
        <Link href="/">text to handwriting converter</Link>, choose
        Soft Cursive so several lines stay legible, set the paper to
        Blank paper and the page size to A5, use Center alignment for
        a short message so it sits like a card rather than a letter,
        and export at 300 DPI — print as a PDF for card stock, or as a
        PNG to send digitally. Blue or black ink reads as a pen; the
        Custom Ink Color picker lets you use a deep navy or gold for a
        New Year feel without needing any graphics. If you want a
        design behind the words, the Custom paper option lets you
        upload your own background image — the site itself has no New
        Year templates or graphics, so the decoration is yours to
        add. The same method, with different wording, makes the{" "}
        <Link href="/guides/handwritten-birthday-card">
          handwritten birthday card
        </Link>{" "}
        and the{" "}
        <Link href="/guides/handwritten-thank-you-note">
          handwritten thank-you note
        </Link>{" "}
        when those occasions come round.
      </p>

      <h2>A worked example, start to finish</h2>
      <p>
        Suppose your neighbour watered your plants, took in parcels,
        and fed the cat twice this year, and December came and went
        without a card. Start with the looking-back line, because it
        is the specific one: the cat, the parcels, the plants that
        survived. Build around it —{" "}
        <em>
          &ldquo;Dear Mrs Ellis, happy New Year. Thank you for a year
          of rescued parcels, watered plants, and one very spoiled
          cat. I hope 2027 is as kind to you as you have been to this
          street. Warmest wishes, Nadia from number 14.&rdquo;
        </em>{" "}
        Type that into the converter, pick Soft Cursive, Blank paper,
        A5, Center alignment, and export the PDF at 300 DPI. Print it
        on cream card stock, fold it, and put it through her door in
        the first week of January. It names what she actually did,
        wishes her something real, and could not be sent to anyone
        else on the street. Total time, once the looking-back line
        exists: about five minutes.
      </p>

      <h2>Where New Year cards go wrong</h2>
      <p>
        Three mistakes account for most forgettable cards. The first
        is the wish with no looking-back line — &ldquo;happy New Year,
        all the best&rdquo; — which is the printed verse with extra
        steps. The second is the resolution lecture: telling someone
        what their year should fix, however kindly meant, turns a
        greeting into homework. Wish them well; let them choose their
        own resolutions — and if you are writing your own, the{" "}
        <Link href="/guides/handwritten-new-year-resolutions">
          handwritten New Year resolutions guide
        </Link>{" "}
        covers that page. The third is waiting for a perfect moment
        that January does not contain — the good card sent in the
        first fortnight beats the perfect card still being planned in
        February, and a rendered PNG sent on New Year&rsquo;s Day
        beats both. Avoid those three and the formula does the rest:
        one line back that proves you noticed their year, one line
        ahead that you actually mean, and a sign-off that sounds like
        you.
      </p>
    </>
  );
}
