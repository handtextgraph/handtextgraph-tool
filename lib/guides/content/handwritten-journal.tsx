import Link from "next/link";

/**
 * Guide #29 — "How to Start a Handwritten Journal".
 *
 * Slot 29 Dec 2026 (every-2-days cadence after Guide 28
 * resolutions on 27 Dec). Topic from the brief prepared 28 Dec
 * 2026 at ~/workspace/proactivity/guide-29-handwritten-journal-
 * brief-2026-12-28.md; not explicitly user-approved, shipped
 * under the standing ship-live authorization. Timing: three days
 * before 1 Jan 2027, ahead of the journal/planner-start window,
 * completing the seasonal chain New Year card (25 Dec) ->
 * resolutions (27 Dec) -> journal first page (29 Dec).
 * Cannibalisation rechecked fresh 29 Dec: live /guides index has
 * 28 guides, latest 27 Dec, no journal, diary or planner guide;
 * nearest are handwritten notes (note-taking), Cornell notes
 * (study method) and Guide 28 resolutions (one page, once a
 * year) — different intent from a daily/weekly journal habit.
 * Angle is WHAT TO WRITE: a five-minute daily layout (date line,
 * three lines: happened / grateful / tomorrow), original prompt
 * examples by situation (morning page, end of day, weekly
 * review, first page of 2027), restarting after missed days
 * without backfilling, then a short method for a clean
 * handwritten first page or prompt sheet with the converter.
 * Guide 28 gains a link here in the same change.
 * Capability claims checked against the live site before writing
 * (2026-12-29): the converter renders typed text as handwritten
 * pages in ten handwriting styles including Soft Cursive and
 * Clean Notes, on nineteen named paper styles including Lined
 * paper and Blank paper, with a Custom paper upload option;
 * page sizes include A4 and A5; alignment Left, Center, Right;
 * blue ink reads as a pen; exports PDF, PNG and JPG, with PDF
 * quality up to 300 DPI for print. Honest limits, stated in the
 * guide: journaling&rsquo;s value is writing by hand oneself —
 * the converter makes a clean first page, prompt sheet or
 * keepsake copy, it is not a journal app and there are no
 * journal templates, borders or graphics on the site; the result
 * is rendered handwriting-style text, not the reader&rsquo;s own
 * handwriting. All example entries and prompts were written
 * fresh for this guide. No volume/KD claim — not checked for
 * this keyword; seasonal timing only. No mental-health or
 * medical claims about journaling benefits.
 */

export const handwrittenJournalFaqs: readonly {
  question: string;
  answer: string;
}[] = [
  {
    question: "Does the site have journal templates or a journal app?",
    answer:
      "No. There are no journal templates, borders, dated diary pages, or a journal app here. What the tools make is a handwritten page: your first page, a prompt sheet, or a keepsake copy of an entry, rendered in a handwriting style on lined or blank paper. If you want a design behind the words, the Custom paper option in the converter lets you upload your own background image. The journal itself — the notebook, the daily habit, the handwriting — is yours, which is rather the point.",
  },
  {
    question: "How often should I write in a handwritten journal?",
    answer:
      "Often enough that the notebook stays part of the furniture, which for most people means most days rather than every day. A five-minute entry on five days out of seven beats a heroic hour every Sunday that quietly stops in February. Attach it to something that already happens — morning coffee, the last thing before bed — and let missed days be missed. The habit survives on the days you return, not on an unbroken streak.",
  },
  {
    question: "How long should a journal entry be?",
    answer:
      "Three honest lines is a complete entry. What happened, one thing you are glad of, one thing tomorrow needs: that fits in five minutes and still reads like a life when you look back in June. Longer entries are welcome on days that earn them, but the short version is the floor that keeps the journal alive on tired, busy, ordinary days — and ordinary days are most of what a journal is for remembering.",
  },
  {
    question: "What should I write on the first page of a new journal?",
    answer:
      "Date it, say where you are starting from in two or three lines, and write down what the journal is for — not a grand promise, just its job. For example: '1 January 2027. Starting this because last year went by in a blur and I want the small things kept. Five minutes, most days, no catching up.' A first page like that gives every later entry a reason, and it is the page the converter can make into a clean keepsake copy if you want one.",
  },
  {
    question: "What do I do after missing several days?",
    answer:
      "Write today's date and start again. Do not backfill the missing days from memory — reconstructed entries read like homework and teach you to dread the notebook. One line acknowledging the gap ('Back after a week away; the week was mostly work and rain') closes it honestly, and then the three lines carry on as if nothing broke, because nothing did. A journal with gaps is a record of a real year.",
  },
  {
    question: "Which tool, style, and settings work best for a first page or prompt sheet?",
    answer:
      "Type the page into the text to handwriting converter and pick Soft Cursive for a keepsake feel or Clean Notes for a plainer, list-like hand. Set the paper to Lined paper so the lines sit like a notebook page, page size A5 to match most journals or A4 for a prompt sheet to keep inside the cover, and Left alignment. Blue ink reads as a pen. Set the export quality to 300 DPI before you download the PDF to print, or export a PNG to keep on your phone. Either way the result is rendered handwriting-style text, not your own handwriting — the daily entries themselves are best written by hand, by you.",
  },
];

export function HandwrittenJournalGuideBody() {
  return (
    <>
      <p>
        Most journals do not die because the writer ran out of
        things to say. They die on page four, sometime in the
        second week of January, because page one promised an hour
        a day of deep reflection and real life declined to
        cooperate. A handwritten journal that lasts is built the
        other way round: a shape so small it fits a tired evening,
        repeated until the notebook becomes part of the furniture.
        This guide covers the words — a five-minute daily layout,
        prompts for the days when nothing comes, what to write on
        the first page, and how to restart after a gap — and then
        the short method for making a clean handwritten first page
        or prompt sheet with the{" "}
        <Link href="/">text to handwriting converter</Link> on this
        site. The honest limits first, because they matter more
        here than anywhere: the value of a journal is writing it
        by hand yourself, slowly, in your own scrawl. There are no
        journal templates, borders, or diary pages here, and this
        is not a journal app. The converter makes the neat first
        page, the prompt sheet inside the cover, or the keepsake
        copy of an entry worth keeping — the daily writing stays
        yours.
      </p>

      <h2>Why journals die by week two</h2>
      <p>
        Three design faults kill almost every abandoned journal.
        The first is size: an entry that needs an hour will lose
        to every busy day, and busy days are the majority. The
        second is shapelessness: a blank page with no fixed
        opening asks you to invent both the subject and the form
        every single time, which is two decisions too many at
        11 p.m. The third is the streak: the belief that one
        missed day has ruined the book, so the book gets shelved
        to protect it from further evidence. Fix those three —
        small, shaped, and forgiving — and the journal stops
        depending on motivation, which was never a reliable
        narrator anyway.
      </p>

      <h2>The five-minute daily layout</h2>
      <p>
        Write the date at the top, every time, even when the entry
        is short. The date is what turns a pile of paragraphs into
        a record you can navigate in a year&rsquo;s time. Under it,
        three lines, in the same order every day.{" "}
        <strong>What happened:</strong> one or two plain sentences,
        the more specific the better — not &ldquo;busy day at
        work&rdquo; but &ldquo;finished the report, argued about
        the budget, rain on the walk home.&rdquo;{" "}
        <strong>One thing I am glad of:</strong> small counts, and
        small is usually truer — a good cup of tea, a message from
        an old friend, the bus arriving as you reached the stop.{" "}
        <strong>Tomorrow needs:</strong> a single line naming the
        one thing tomorrow will go better for remembering. That is
        the whole entry. On days with more to say, keep writing
        after the three lines; on days with nothing, the three
        lines are enough, and enough is what keeps a journal
        alive. The same one-page discipline that makes{" "}
        <Link href="/guides/handwritten-notes">
          handwritten notes
        </Link>{" "}
        readable months later works here: a fixed shape, white
        space, and no cramming.
      </p>

      <h2>Prompts for four situations</h2>
      <p>
        The prompts below were written fresh for this guide. They
        are starters, not assignments — pick the one that matches
        the hour you are in, answer it in a few lines, and stop
        when it stops.
      </p>
      <p>
        <strong>Morning page.</strong>{" "}
        <em>
          &ldquo;Today will be a good day if… The one thing I keep
          putting off is… and the smallest first step is…&rdquo;
        </em>{" "}
        Morning entries work best pointed forward: one hope, one
        avoided thing, one step small enough to actually take
        before lunch.
      </p>
      <p>
        <strong>End of day.</strong>{" "}
        <em>
          &ldquo;The moment I would keep from today is… Something
          I handled better than last month… Tomorrow, one
          thing…&rdquo;
        </em>{" "}
        This is the three-line layout wearing a slightly warmer
        coat, and it suits the last five minutes before bed.
      </p>
      <p>
        <strong>Weekly review.</strong>{" "}
        <em>
          &ldquo;This week in one sentence… What took more energy
          than it deserved… What I want more of next week, in one
          line…&rdquo;
        </em>{" "}
        Once a week, on whichever day your week actually ends, the
        review turns seven small entries into a direction. It is
        also where a resolutions page earns its keep: if you made
        one, the{" "}
        <Link href="/guides/handwritten-new-year-resolutions">
          handwritten New Year resolutions guide
        </Link>{" "}
        covers the review dates, and the journal is where those
        reviews get written down.{" "} A sealed <Link href="/guides/letter-to-your-future-self">letter to your future self</Link>{" "} tucked inside the front cover makes a good first entry to write towards.
        {" "} If the hand itself is the resolution, the{" "}
        <Link href="/guides/improve-your-handwriting">
          improve your handwriting guide
        </Link>{" "}
        gives it a fifteen-minute daily routine.
      </p>
      <p>
        <strong>First page of 2027.</strong>{" "}
        <em>
          &ldquo;1 January 2027. Where I am starting from… What I
          want this notebook to hold… Five minutes, most days, no
          catching up.&rdquo;
        </em>{" "}
        A first page that names the journal&rsquo;s job — keeping
        the small things, slowing the blur, remembering ordinary
        weeks — gives every later entry a reason to exist, and it
        reads beautifully a year on.
      </p>

      <h2>What to write on blank, bad, and ordinary days</h2>
      <p>
        The blank day is usually a tired day in disguise, so lower
        the bar instead of skipping: three lines, however flat,
        still count, and &ldquo;nothing much happened, soup for
        dinner, early night&rdquo; is a perfectly good entry that
        future-you will be oddly pleased to find. The bad day
        deserves plain words rather than either silence or a
        performance: what happened, what it felt like in one
        sentence, what tomorrow needs. Writing it down does not
        fix it, but it does put a date on it, and dated troubles
        have a way of shrinking to their actual size when you meet
        them again in June. The ordinary day — most days — is the
        journal&rsquo;s real subject. Nobody needs help remembering
        the wedding or the holiday; it is the wet Tuesday with the
        good soup that vanishes without a page to hold it.
      </p>

      <h2>Restarting after missed days</h2>
      <p>
        You will miss days. Everyone does, and the journals that
        survive are the ones whose owners were told in advance
        what to do about it: write today&rsquo;s date, add one
        honest line about the gap if you like — &ldquo;back after
        a week; mostly work, some rain, one good walk&rdquo; — and
        carry on with the three lines. Never backfill. Reconstructed
        entries written from fading memory read like homework, they
        take ten times as long, and they teach you to dread opening
        the notebook, which is how a three-day gap becomes a
        shelved journal. A book with gaps is not a failed journal;
        it is an accurate one.
      </p>

      <h2>Making a clean first page or prompt sheet</h2>
      <p>
        The one place the converter genuinely helps a journal is
        the page you will look at most: the first page, or a
        prompt sheet tucked inside the cover. Type the first-page
        text or your chosen prompts into the{" "}
        <Link href="/">text to handwriting converter</Link>, one
        prompt per line with blank lines between them. Choose Soft
        Cursive for a keepsake feel or Clean Notes for a plainer,
        list-like hand; both stay legible across a full page. Set
        the paper to Lined paper so it sits like a notebook page,
        or Blank paper if you prefer it to float. Page size A5
        matches most journals; A4 suits a prompt sheet kept inside
        the front cover. Use Left alignment and blue ink, which
        reads as a pen. Set the export quality to 300 DPI, then
        download the PDF to print and paste in, or a PNG to keep
        on your phone for the days the notebook is in another
        room. If you want a design behind the words, the Custom
        paper option lets you upload your own background image;
        the site itself has no journal templates or graphics, so
        the decoration is yours to add — and the daily entries,
        to say it once more, are best in your own hand.
      </p>

      <h2>A worked example: the first week</h2>
      <p>
        Suppose the first page says:{" "}
        <em>
          &ldquo;1 January 2027. Last year went by in a blur and I
          remember almost none of the ordinary weeks. This
          notebook is for the small things. Five minutes, most
          days, no catching up.&rdquo;
        </em>{" "}
        Day two is three lines about a walk and a phone call. Day
        three is missed entirely, and day four opens with the date
        and &ldquo;back after a day away&rdquo; before its three
        lines, no apology longer than that. Day five runs long
        because something actually happened, and the extra half
        page is welcome precisely because the floor was low. On
        Sunday the weekly review takes four lines and notices,
        with some surprise, that the week contained two good
        evenings and one avoided email. Total writing time for the
        week: about half an hour, in pieces too small to dread.
        That is a journal that will still be open in March — not
        because its owner is disciplined, but because it never
        asked for more than a tired person could give.
      </p>

      <h2>Where journals go wrong</h2>
      <p>
        Four mistakes account for most shelved notebooks. The
        first is buying the beautiful journal and then being
        afraid to spoil it — a journal too good to write in badly
        is an ornament, so choose one you are willing to make
        messy. The second is writing for an imagined reader, which
        turns entries into performances; nobody is grading this,
        and the flatter and more specific the lines, the better
        they age. The third is the all-or-nothing streak, cured
        by the restart rule above. The fourth is hiding the
        notebook in a drawer, where it cannot catch your eye at
        coffee or bedtime; leave it where the habit is supposed
        to happen, pen on top. Small, shaped, forgiving, and
        visible — a journal built that way does not need January
        enthusiasm to survive February, which is the whole trick.
      </p>
    </>
  );
}
