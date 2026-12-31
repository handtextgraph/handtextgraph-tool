import Link from "next/link";

/**
 * Guide #28 — "How to Write Handwritten New Year Resolutions".
 *
 * Slot 27 Dec 2026 (every-2-days cadence after Guide 27 New Year
 * card on 25 Dec). Topic from the candidate brief prepared 26 Dec
 * 2026 at ~/workspace/proactivity/guide-28-handwritten-new-year-
 * resolutions-brief-2026-12-26.md; not explicitly user-approved,
 * shipped under the standing ship-live authorization. Timing: five
 * days before 1 Jan 2027, inside the resolution-writing window.
 * Cannibalisation rechecked fresh 27 Dec: live /guides index has
 * 27 guides, latest 25 Dec, no resolutions/goals guide; Guide 27's
 * only resolutions mention warns against a "resolution lecture" in
 * a greeting to someone else — the opposite intent. Angle is WHAT
 * TO WRITE: phrasing that survives February (specific, small,
 * dated), how many to choose, original examples by area, a
 * one-page layout, a letter-to-yourself variation, then a short
 * method. Guide 27 gains a link here in the same change.
 * Capability claims checked against the repo/live tools before
 * writing (2026-12-27): the converter offers ten handwriting
 * styles including Soft Cursive, Clean Notes and Ink Flow; paper
 * styles include Lined paper, Blank paper and Custom paper
 * (upload your own); ink colours include Blue, Black and Custom
 * Ink Color; page sizes include A4 and A5 (148 × 210 mm);
 * alignment Left, Center, Right; exports PDF, PNG, JPG; Export
 * resolution up to 300 DPI — print. Honest limits, stated in the
 * guide: there are NO resolutions templates, borders, or graphics
 * on the site — the guide makes the handwritten page only; the
 * result is rendered handwriting-style text, not the reader's own
 * handwriting, and writing resolutions by hand oneself is the
 * classic route. All example resolutions were written fresh for
 * this guide; no health or finance advice beyond generic example
 * wording. No volume/KD claim — not checked for this keyword.
 */

export const handwrittenNewYearResolutionsFaqs: readonly {
  question: string;
  answer: string;
}[] = [
  {
    question: "Does the site have New Year resolutions templates?",
    answer:
      "No. There are no resolutions templates, borders, or ready-made goal pages here. What the tools make is the handwritten page itself: your resolutions, rendered in a handwriting style on lined or blank paper. If you want a design behind the words, the Custom paper option in the converter lets you upload your own background image. If you want a finished illustrated template, a template site is the right tool; if you want your own list, in your own words, looking handwritten on one clean page, this is.",
  },
  {
    question: "How many New Year resolutions should I write?",
    answer:
      "Three to five is the range most people can actually keep in view. One resolution per area of life — health, money, learning, family, work — gives a page that covers the year without turning into a second job. A list of twelve reads impressively on 1 January and quietly stops being read by February, because nobody can hold twelve promises in mind at once. If your draft runs long, keep the five you would still care about in June and move the rest to a someday list.",
  },
  {
    question: "What makes a resolution survive past January?",
    answer:
      "Specific, small, and dated. 'Get fit' gives you nothing to do on a wet Tuesday; 'walk for twenty minutes after breakfast, Monday to Friday' tells you exactly what today asks. Small matters because the first version only has to survive a bad week, not a perfect one — you can always raise it in March. Dated matters because a review date written on the page (1 April, 1 July, 1 October) turns one January promise into four chances to restart without drama.",
  },
  {
    question: "When should I write my resolutions?",
    answer:
      "31 December or 1 January is the classic moment, but the page works just as well written any time in January. A resolutions page dated 12 January, after you have seen what the new year actually looks like, is often more honest than one written in the last hour of December. What matters is that the list exists on one page you will see again — pinned up, kept in a notebook, or saved as your phone background — rather than scattered across notes you never reopen.",
  },
  {
    question: "Which tool, style, and settings work best for the page?",
    answer:
      "Type the list into the text to handwriting converter and pick Soft Cursive for a keepsake feel or Clean Notes for a plainer, list-like hand. Set the paper to Lined paper so each resolution sits on its own line, page size A4 for a full page to pin up or A5 (148 × 210 mm) for a notebook, and Left alignment so the list reads like a list. Blue ink reads as a pen. Set Export resolution to 300 DPI — print before you download the PDF, or export a PNG to keep on your phone.",
  },
  {
    question: "Should I write resolutions by hand myself instead?",
    answer:
      "If you enjoy it, yes — writing the list slowly in your own hand is the classic route, and nothing here replaces that. The converter is for the clean copy: the version you pin above your desk, slip into a planner, or send to a friend you are keeping each other honest with, when your own handwriting is rushed, messy, or simply not the look you want on the wall. Either way the result here is rendered handwriting-style text, not your own handwriting, and the words — the part that decides whether the list works — are entirely yours.",
  },
];

export function HandwrittenNewYearResolutionsGuideBody() {
  return (
    <>
      <p>
        Most New Year resolutions do not fail in February because the
        person lacked willpower. They fail on the page, in the last
        hour of December, when &ldquo;get healthier, save more, be
        better&rdquo; gets written down as if naming a direction
        were the same as choosing a step. A handwritten resolutions
        page is worth making precisely because it forces the
        opposite: one page, a handful of lines, each line saying
        exactly what you will do and when you will check. This guide
        covers the words — how to phrase a resolution so it survives
        a bad week, how many to choose, original examples by area of
        life, and a one-page layout — and then the short method for
        turning the list into a clean handwritten page with the{" "}
        <Link href="/">text to handwriting converter</Link> on this
        site. The honest limits first: there are no resolutions
        templates, borders, or graphics here, and the result is
        rendered handwriting-style text, not your own handwriting.
        Writing the list slowly in your own hand is the classic
        route and a good one; the converter makes the neat copy you
        pin up, keep in a planner, or send to the friend who is
        keeping you honest.
      </p>

      <h2>Phrase it so February cannot kill it</h2>
      <p>
        Three tests turn a wish into a resolution. Specific: the
        line names an action, not a direction. &ldquo;Read
        more&rdquo; becomes &ldquo;read ten pages before bed&rdquo;;
        &ldquo;save money&rdquo; becomes &ldquo;move a fixed amount
        to savings on payday, before anything else.&rdquo; Small:
        the first version only has to survive your worst ordinary
        week, because a resolution you keep at half strength in
        February beats a heroic one abandoned in January — you can
        raise it in March once it is a habit. Dated: the line, or
        the page, carries a moment when you will look again. A
        start date, a weekly day, or review dates written at the
        foot of the page all count. A useful shape is verb, amount,
        and when: <em>&ldquo;Walk twenty minutes after breakfast,
        Monday to Friday.&rdquo;</em> If a line cannot be answered
        with a plain yes or no at the end of a week — did I do it?
        — it is still a wish, and it needs one more pass before it
        goes on the page.
      </p>

      <h2>How many resolutions belong on one page?</h2>
      <p>
        Three to five. One per area of life is a natural ceiling:
        health, money, learning, family and friends, work. Five
        lines you can recite from memory will steer more of your
        year than twelve you have to look up. The page itself
        enforces this, which is part of its value — a single sheet
        with room to breathe cannot hold a second job&rsquo;s worth
        of promises, so choosing the page means choosing the
        priorities. If your draft runs long, ask of each line:
        would I still care about this in June? Keep the ones that
        pass, and let the rest wait on a someday list where they
        cost nothing. One strong resolution kept all year is a good
        year; the page should be written so that outcome is
        possible.
      </p>

      <h2>Examples by area, written to be adapted</h2>
      <p>
        The examples below were written fresh for this guide. Steal
        the shape, swap in your own amounts and days, and they will
        read as yours — which is the point. They are wording
        examples, not advice; pick amounts that fit your own life.
      </p>
      <p>
        <strong>Health.</strong>{" "}
        <em>
          &ldquo;Walk twenty minutes after breakfast, Monday to
          Friday. Cook at home four nights a week. In bed by eleven
          on work nights.&rdquo;
        </em>{" "}
        Notice none of these promises an outcome — no weight, no
        distance, no streak. Outcomes follow actions or they do
        not, but actions are the part you control on a wet Tuesday.
      </p>
      <p>
        <strong>Money.</strong>{" "}
        <em>
          &ldquo;Move a fixed amount to savings on payday, before
          anything else. One no-spend weekend a month. Review
          subscriptions every quarter and cancel what I have not
          opened.&rdquo;
        </em>{" "}
        The payday line works because it happens once, on a date
        that already exists, instead of relying on daily restraint.
      </p>
      <p>
        <strong>Learning.</strong>{" "}
        <em>
          &ldquo;Read ten pages before bed. One lesson of the
          language app with morning coffee. Finish one course by
          June and write down what it changed.&rdquo;
        </em>{" "}
        Small daily amounts beat weekend marathons, and the June
        line gives the year a halfway finish line worth reaching.
      </p>
      <p>
        <strong>Family and friends.</strong>{" "}
        <em>
          &ldquo;Call Mum every Sunday. One meal a month with
          friends, phones in another room. Write the birthday cards
          at the start of the month, not the night before.&rdquo;
        </em>{" "}
        Relationship resolutions survive when they are attached to
        a day; &ldquo;stay in touch more&rdquo; is the wish version
        of the same line.
      </p>
      <p>
        <strong>Work.</strong>{" "}
        <em>
          &ldquo;Plan the week on Friday afternoon, fifteen
          minutes. One hour a week on the skill that makes the next
          job possible. Say no to one thing a month that is not
          mine to carry.&rdquo;
        </em>{" "}
        The last line matters: a resolutions page that only adds is
        a page February will reject. One deliberate subtraction
        makes room for everything above it.
      </p>

      <h2>The one-page layout</h2>
      <p>
        Keep the page as plain as the list. A title and the year at
        the top — &ldquo;My 2027 Resolutions&rdquo; — then the lines
        grouped by area with a blank line between groups, so the eye
        can find the health line without rereading the money one.
        Leave white space; a page that looks calm gets looked at,
        and a page crammed edge to edge gets filed. At the foot,
        write the review dates — 1 April, 1 July, 1 October — and
        sign and date the page the way you would a letter to
        yourself, because that is what it is. Those three review
        dates are the layout&rsquo;s hardest-working lines: they
        turn one January promise into four appointments, so a
        resolution that slips in February has a scheduled restart
        instead of a quiet funeral. Keeping that habit between reviews is what a daily journal is for — the{" "}
        <Link href="/guides/handwritten-journal">
          handwritten journal guide
        </Link>{" "}
        covers the five-minute version.{" "}
        The same one-page discipline
        makes the{" "}
        <Link href="/guides/handwritten-notes">
          handwritten notes
        </Link>{" "}
        in the notes guide readable months later, and it works here
        for the same reason.
      </p>

      <h2>The letter-to-yourself variation</h2>
      <p>
        Some people keep resolutions better as a letter than a list.
        Write to yourself a year from now: where you are starting,
        the three to five changes you are choosing, and what you
        hope to be able to say next December. Keep the same tests —
        specific, small, dated — inside the sentences, and end with
        the review dates as a promise to reread it. The letter
        version trades the list&rsquo;s scannability for warmth, and
        it suits resolutions that are really about a season of life
        rather than a habit: a new city, a new baby, a hard year
        just ended. If you are also sending cards this week, the{" "}
        <Link href="/guides/handwritten-new-year-card">
          handwritten New Year card guide
        </Link>{" "}
        covers the greeting version — one line looking back, one
        line looking ahead — while this page is the promise you
        make to yourself.{" "} For the full letter version — prompts, example openings, sealing and storing it — see the{" "} <Link href="/guides/letter-to-your-future-self">letter to your future self guide</Link>.
      </p>

      <h2>Turning the list into a handwritten page</h2>
      <p>
        Type the finished list into the{" "}
        <Link href="/">text to handwriting converter</Link>, one
        resolution per line with blank lines between groups. Choose
        Soft Cursive for a keepsake feel or Clean Notes for a
        plainer, list-like hand; both stay legible across a full
        page. Set the paper to Lined paper so each resolution sits
        on its own line, or Blank paper if you prefer the list to
        float like a letter. Page size A4 suits a sheet to pin
        above a desk; A5 (148 × 210 mm) slips into a planner or
        notebook. Use Left alignment — a list reads as a list from
        the left — and blue ink, which reads as a pen. Set Export
        resolution to 300 DPI — print, then download the PDF for
        paper or a PNG to keep as a phone background, where the
        list meets you every morning without being asked. If you
        want a design behind the words, the Custom paper option
        lets you upload your own background image; the site itself
        has no resolutions templates or graphics, so the decoration
        is yours to add.
      </p>

      <h2>A worked example, start to finish</h2>
      <p>
        Suppose the draft list says: get fit, save more, read more,
        see family more, be less stressed at work. Five wishes, no
        steps. Run each through the three tests. Get fit becomes{" "}
        <em>&ldquo;walk twenty minutes after breakfast, Monday to
        Friday&rdquo;</em>; save more becomes{" "}
        <em>&ldquo;move a fixed amount to savings on payday&rdquo;</em>;
        read more becomes{" "}
        <em>&ldquo;ten pages before bed&rdquo;</em>; see family
        becomes{" "}
        <em>&ldquo;call Mum every Sunday, one family meal a
        month&rdquo;</em>; less stressed becomes the subtraction,{" "}
        <em>&ldquo;say no to one thing a month that is not mine to
        carry.&rdquo;</em>{" "}
        Title the page, group the lines, add the review dates —
        1 April, 1 July, 1 October — and sign it. Type it into the
        converter, Soft Cursive on Lined paper, A4, Left alignment,
        export the PDF at 300 DPI, and pin it where the year
        actually happens: above the desk, inside the planner, on
        the fridge. Total time, once the wording passes the tests:
        about ten minutes. The page now asks five answerable
        questions instead of making five vague accusations, which
        is the whole difference.
      </p>

      <h2>Where resolutions pages go wrong</h2>
      <p>
        Four mistakes account for most abandoned lists. The first
        is quantity: twelve resolutions is not ambition, it is a
        guarantee that none of them gets a fair week. The second is
        vagueness — a line you cannot answer yes or no to will
        always answer itself with guilt. The third is
        all-or-nothing wording, where one missed week voids the
        year; write the restart into the page with review dates
        instead. The fourth is hiding the page. A resolutions list
        saved in a folder is a diary entry; the same list pinned
        up, kept in a planner, or set as a phone background is a
        daily, gentle interruption. Write fewer lines, make each
        one answerable, date the reviews, and put the page where
        you will actually see it — the rest of the year can take it
        from there.
      </p>
    </>
  );
}
