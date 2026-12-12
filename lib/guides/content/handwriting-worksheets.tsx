import Link from "next/link";

/**
 * Guide #20 — "How to Make Handwriting Worksheets".
 *
 * Every capability claim here was checked against the real tool before
 * writing — the live tool page
 * (handtextgraph.com/tools/handwriting-worksheet-generator, read
 * 2026-12-11) and the local clone
 * (app/tools/handwriting-worksheet-generator/page.tsx +
 * lib/tool-pages.ts, `worksheet` entry, at local main 39ff2ed). The
 * page holds TWO builders. Tracing builder (top): three modes — name
 * tracing (one name or word, up to 40 characters; a long name shrinks
 * to fit the row), A–Z alphabet (uppercase, lowercase, or both;
 * both-cases pairs Aa, Bb, Cc), and word list (up to 60 words, one
 * per line, every word its own block). Every block is 1 solid model
 * row (blue or black ink), then dotted tracing rows, then blank
 * practice rows; 1–3 tracing rows and 0–3 blank rows per block,
 * defaults 2 and 2; a long word never overflows — the renderer
 * shrinks the font to fit. Three guide lines on every row: sky line
 * (solid, top — tall letters b, d, f, h, k, l, t), grass midline
 * (dashed — top of small letters a, c, e, m, n, o), ground baseline
 * (solid — letters sit on it, tails g, j, p, q, y dip just below);
 * guides can be switched off. Line size large / medium / small.
 * Print mode renders in Patrick Hand (clear block hand); cursive
 * mode renders in Caveat (joined, slanted script). Paper A4
 * (210 × 297 mm) or Letter (8.5 × 11 in); print at 100% / "Actual
 * size", never "Fit to page". Pages render at A4 1240 × 1754 and
 * Letter 1275 × 1650. Long lists flow across pages automatically;
 * a Page X of Y footer appears at 2+ pages. Every page carries a
 * Name and Date write-in header that can be switched off. Export:
 * PDF is the whole set, every page in one file; PNG is only the
 * page currently shown in the preview; Print opens a print popup
 * (allow pop-ups for this site). Free, no account, no watermark;
 * everything renders in the browser, nothing is uploaded.
 * Academic builder (below): four question types — question and
 * answer, fill in the blank, matching, sentence writing; fields
 * title, description, subject, grade, instructions; three templates
 * (Classic classroom blue, Primary practice green, Minimal ink
 * slate); portrait or landscape; margins 55–150; printable border
 * optional; answer key adds answer pages at the end; export A4 PDF,
 * PNG of the current page, or print. It opens with a ready example,
 * a Science Review Worksheet for Grade 6 with three questions,
 * which can be edited or replaced. Limits, stated plainly: the
 * tool does not teach stroke order, does not check a child's
 * tracing, and does not reproduce any specific school handwriting
 * program's letterforms — cursive mode is a joined font, not a pen,
 * so its joins will not match every school's cursive. No save,
 * account, or history. Nothing here invents a feature, a number,
 * or a claim.
 */

export const handwritingWorksheetsFaqs: readonly {
  question: string;
  answer: string;
}[] = [
  {
    question:
      "My child's name looks small on the sheet — how do I make the letters bigger?",
    answer:
      "Two things control the letter size. First, the line size: pick Large for the biggest rows. Second, the length of the name itself — name tracing takes up to 40 characters, and a long name shrinks to fit the row, so a first name on its own prints far larger than a full name with a surname. If you need both names, make two sheets, or put the full name in word list mode, where each word gets its own block. A long word never overflows its row; the tool shrinks the font to fit instead, which is why very long entries look small.",
  },
  {
    question:
      "The PNG only downloaded one page — how do I get the whole set?",
    answer:
      "That is how the two buttons divide the work. PNG downloads only the page currently shown in the preview, which suits a single sheet dropped into a document or a message. PDF downloads the whole set — every page in one file, in order — which is the right choice for an alphabet pack or a spelling list. The same rule applies in the academic builder below: its PNG is the current page, its PDF is the complete worksheet including any answer-key pages.",
  },
  {
    question: "How many tracing rows and blank rows should I pick?",
    answer:
      "Each block can have 1 to 3 dotted tracing rows and 0 to 3 blank practice rows, and the defaults are 2 and 2 — a good middle setting for most children. A beginner who still needs the outline benefits from 3 tracing rows and 1 or 2 blank rows, so most of the effort goes into following the model. A confident writer needs the opposite: 1 tracing row as a reminder, then 2 or 3 blank rows of independent practice. If a sheet comes back half-finished, the fix is usually fewer rows, not more — a short sheet finished neatly beats a long one abandoned halfway.",
  },
  {
    question: "Can I turn off the name and date header?",
    answer:
      "Yes. Every page carries a Name and Date write-in header, and it can be switched off in the settings. Leave it on for classroom sets, where it makes collecting and filing easy, and for dated progress checks you want to keep. Switch it off for a sheet that will be laminated and reused, or for a display copy where the header would only clutter the page. The Page X of Y footer is separate — it appears automatically whenever a set runs to two or more pages.",
  },
  {
    question: "I clicked Print and nothing happened — what went wrong?",
    answer:
      "The Print button opens the pages in a print popup, and some browsers block popups by default. Allow pop-ups for this site in your browser settings and click Print again. If you would rather not change browser settings, use the PDF button instead and print the downloaded file — the pages are identical, rendered at full print resolution either way. Whichever route you take, print at 100% or Actual size, never Fit to page, so the guide lines come out at the size you chose.",
  },
  {
    question:
      "Will the letter shapes match what my child's school teaches?",
    answer:
      "Not necessarily, and it is worth checking before you print a class set. The generator does not reproduce any specific school handwriting program's letterforms: print mode renders in Patrick Hand, a clear block hand, and cursive mode renders in Caveat, a joined slanted script. Cursive mode is a joined font, not a pen, so its joins will not match every school's cursive. Compare the letter shapes in the preview with the letterforms the school teaches — if they differ, the sheet is still useful for general practice, but it should not contradict the formation your child is being taught in class.",
  },
];

export function HandwritingWorksheetsGuideBody() {
  return (
    <>
      <p>
        A handwriting worksheet gives a learner three things on one
        page: a model to copy, dotted letters to trace, and blank
        rows to try alone. The{" "}
        <Link
          href="/tools/handwriting-worksheet-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          handwriting worksheet generator
        </Link>{" "}
        on this site makes exactly that — name-tracing sheets, A–Z
        alphabet practice, and tracing pages from your own word list
        — free, with no account and no watermark. This guide works
        through it with a real example, so the first sheet you print
        is the one you meant to make.
      </p>
      <p>
        One thing to know before you start: the page holds two
        builders, not one, and they do different jobs. The tracing
        builder at the top teaches letter shapes. The academic
        builder below it tests what a learner knows. Pick the right
        one first and everything after it is simple settings.
      </p>

      <h2>Two builders, two jobs: tracing or questions</h2>
      <p>
        Most people arrive wanting tracing sheets, and that builder
        is the one at the top of the page. Scroll further down and
        there is a second, advanced builder for academic worksheets.
        They share a page but nothing else, so decide which job you
        are doing before you touch any settings.
      </p>
      <ul>
        <li>
          <strong>Pick the tracing builder</strong> when the goal is
          letter formation — a child learning to write their name,
          practising the alphabet, or tracing this week&apos;s
          spelling words. Every sheet is built from blocks: one
          solid model row, dotted tracing rows, and blank practice
          rows, all on three guide lines.
        </li>
        <li>
          <strong>Pick the academic builder</strong> when the goal is
          questions and answers — a science review, a grammar
          exercise, a matching task. It makes worksheets with
          question-and-answer, fill-in-the-blank, matching, and
          sentence-writing items, and it can add an answer key.
        </li>
      </ul>
      <p>
        The rule of thumb: tracing builder for learning letter
        shapes, academic builder for testing knowledge. The worked
        example below uses the tracing builder, because that is what
        most handwriting worksheets are; the academic builder gets
        its own section further down.
      </p>

      <h2>Worked example: a name-tracing sheet for Sara</h2>
      <p>
        The example makes a name-tracing sheet for a child called
        Sara — the classic first worksheet, because a child&apos;s
        own name is the word they most want to write. Follow it once
        and the same five steps make any name, alphabet, or word-list
        sheet.
      </p>

      <h3>Step 1 — Choose name tracing and type the name</h3>
      <p>
        In the tracing builder, pick the name-tracing mode and type{" "}
        <strong>Sara</strong>. The box takes one name or word of up
        to 40 characters, but shorter is better: a long name shrinks
        to fit the row, so a first name on its own prints in large,
        traceable letters, while a full name with a surname comes
        out smaller. If the sheet is for a child with a long name,
        make one sheet for the first name and another for the
        surname rather than squeezing both onto one row.
      </p>

      <h3>Step 2 — Pick print or cursive, and the line size</h3>
      <p>
        Print mode renders in Patrick Hand, a clear block hand with
        separate letters — the right choice for a beginner like
        Sara. Cursive mode renders in Caveat, a joined, slanted
        script, for older children practising flowing letterforms.
        Then set the line size: <strong>large</strong> for
        beginners, <strong>medium</strong> for most children, and{" "}
        <strong>small</strong> for confident writers. Large lines
        give small hands room to form each letter; moving down a
        size is a good sign of progress, so do not rush it.
      </p>

      <h3>Step 3 — Set the tracing and blank rows</h3>
      <p>
        Every block on the sheet follows the same structure: one
        solid model row in blue or black ink, then dotted tracing
        rows, then blank practice rows with guide lines only. You
        choose 1 to 3 tracing rows and 0 to 3 blank rows per block,
        and the defaults are 2 and 2. For Sara&apos;s first sheet,
        3 tracing rows and 2 blank rows is a sensible setting —
        plenty of guided practice before she writes the name alone.
        As tracing gets easy, reverse the balance: fewer dotted
        rows, more blank ones.
      </p>

      <h3>Step 4 — Check the preview and the guide lines</h3>
      <p>
        The preview shows the page exactly as it will print, so read
        it before you export. Each row carries three guide lines:
        the solid <strong>sky line</strong> at the top, where tall
        letters like b, d, f, h, k, l, and t reach; the dashed{" "}
        <strong>grass midline</strong>, the top of small letters
        like a, c, e, m, n, and o; and the solid{" "}
        <strong>ground baseline</strong>, where every letter sits,
        with tails like g, j, p, q, and y dipping just below. In
        &ldquo;Sara&rdquo; the capital S reaches the sky line while
        the a, r, and a sit between the grass and the ground — that
        contrast is the lesson. The guides can be switched off, but
        keep them on while letter formation is still being learned.
        Check the Name and Date header at the top of the page too:
        leave it on for classroom sets, or switch it off for a sheet
        you plan to reuse.
      </p>

      <h3>Step 5 — Export and print at actual size</h3>
      <p>
        Three buttons finish the job. <strong>PDF</strong> downloads
        the whole set — every page in one file, in order — and is
        the practical choice for most sheets. <strong>PNG</strong>{" "}
        downloads only the page currently shown in the preview,
        which suits a single sheet going into a document or a
        message. <strong>Print</strong> opens the pages in a print
        popup, so allow pop-ups for this site if your browser
        blocks them. Before you print, match the paper setting to
        the paper in your printer — A4 (210 × 297 mm) in most of the
        world, Letter (8.5 × 11 in) in the US — and print at{" "}
        <strong>100% or Actual size</strong>, never Fit to page:
        scaling shrinks the guide lines and undoes the sizing you
        chose. Pages render at full print resolution (A4 at
        1240 × 1754, Letter at 1275 × 1650), so what the preview
        shows is what the printer produces. One reuse tip: print
        once, slide the sheet into a dry-erase pocket or laminate
        it, and Sara can trace it with a dry-erase marker, wipe it
        clean, and go again tomorrow.
      </p>

      <h2>The three tracing modes — name, alphabet, word list</h2>
      <p>
        Name tracing is one of three modes, and the other two cover
        the rest of everyday practice. All three produce the same
        model–tracing–blank block structure; only the content
        changes.
      </p>
      <ul>
        <li>
          <strong>Name tracing</strong> — one name or word, up to 40
          characters. Best for a child&apos;s own name, a family
          member&apos;s name, or a single tricky word. Keep it short
          for large letters.
        </li>
        <li>
          <strong>A–Z alphabet</strong> — the full alphabet in
          uppercase, lowercase, or both. The both-cases option pairs
          each capital with its small letter — Aa, Bb, Cc — which is
          how most children meet the letters. Best as a complete
          practice pack: export it as one PDF and print a letter or
          two at a time rather than the whole alphabet at once.
        </li>
        <li>
          <strong>Word list</strong> — up to 60 words, one per line,
          and every word gets its own block. This is the mode for
          spelling lists, sight words, vocabulary, and family
          names. Five words is a good weekly set — for example{" "}
          <em>cat, sun, fish, bird, tree</em> — typed one per line,
          each becoming a model row, tracing rows, and blank rows.
          Because the words are yours, the same sheet doubles as
          handwriting practice and reading reinforcement.
        </li>
      </ul>
      <p>
        Long lists flow across pages automatically, and a Page X of
        Y footer appears whenever the set runs to two or more pages,
        so a 60-word spelling pack stays in order without any work
        from you. A long word never overflows its row either: the
        renderer shrinks the font to fit, so even an ambitious
        vocabulary word stays inside the lines.
      </p>
      <p>
        Whatever the mode, practise the letters that cause trouble
        rather than whole pages of everything. Capitals are the
        usual problem, so a word list built from the names your
        learner actually writes — family members, friends, pets —
        gives targeted capital practice inside words that matter to
        them. Short, regular sessions beat one long one: ten focused
        minutes tracing and copying, finished neatly, does more than
        an hour of tired scribbling. When a sheet comes back clean
        and confident, that is the moment to drop a tracing row, add
        a blank row, or move down a line size.
      </p>

      <h2>Print or cursive, and which line size</h2>
      <p>
        Two settings decide whether a sheet suits the child in front
        of you. The first is the letter style. Print mode&apos;s
        clear block letters match how beginners are usually taught
        to form letters one at a time, so start there. Move to
        cursive mode when joined writing is the goal — but check the
        preview against the letterforms the school teaches first,
        because the cursive here is a joined font, not a pen, and
        its joins will not match every school&apos;s cursive.
      </p>
      <p>
        The second is line size, and it works as a quiet progress
        chart. Large lines suit beginners who are still learning
        where letters sit between the sky, grass, and ground.
        Medium suits most children through the early school years.
        Small suits confident writers who no longer need the room.
        If a child&apos;s letters keep crashing into the row above
        or floating off the ground line, the size is probably too
        small, not the effort too low — go back up a size and let
        neatness come first. For blank practice between worksheet
        sessions, the{" "}
        <Link
          href="/guides/handwriting-practice"
          className="font-bold text-brand-blue hover:underline"
        >
          handwriting practice paper guide
        </Link>{" "}
        covers printing empty three-line rows in the same spirit.
      </p>

      <h2>The academic builder: question worksheets</h2>
      <p>
        Below the tracing tool sits the advanced builder, for
        worksheets that test knowledge rather than letter shapes. It
        opens with a ready example — a Science Review Worksheet for
        Grade 6 with three questions — which you can edit or replace
        entirely, so the fastest way to learn it is to change the
        example rather than start from a blank page.
      </p>
      <p>
        There are four question types:{" "}
        <strong>question and answer</strong>,{" "}
        <strong>fill in the blank</strong>, <strong>matching</strong>
        , and <strong>sentence writing</strong>. Around the questions
        you set a title, description, subject, grade, and
        instructions, and pick one of three templates: Classic
        classroom in blue, Primary practice in green, or Minimal ink
        in slate — the last one is the kind choice for a school
        printer. Orientation is portrait or landscape, margins run
        from 55 to 150, and a printable border is optional.
        Switching on the <strong>answer key</strong> adds answer
        pages at the end of the document, which is the detail that
        makes the builder practical for homework and revision.
        Export is an A4 PDF of the whole worksheet, a PNG of the
        current page, or print.
      </p>
      <p>
        A typical use: keep the Grade 6 science example&apos;s
        structure, swap in your own questions, turn the answer key
        on, and export the PDF. The learner gets the questions; you
        keep the answers at the back. For turning typed material
        into handwritten-looking pages instead, the{" "}
        <Link
          href="/guides/handwritten-notes"
          className="font-bold text-brand-blue hover:underline"
        >
          handwritten notes guide
        </Link>{" "}
        covers that different job.
      </p>

      <h2>What the generator does not do</h2>
      <p>
        An honest note, because it shapes how you should use the
        sheets. The generator renders rows from the text you
        provide; it does not teach stroke order, and it does not
        check a child&apos;s tracing. Where a letter starts, which
        direction it travels, and whether the tracing stayed on the
        dots are still an adult&apos;s job to show and to see. It
        also does not reproduce any specific school handwriting
        program&apos;s letterforms, so review the letter shapes in
        the preview before printing a class set and compare them
        with what the school teaches.
      </p>
      <p>
        There is no account, no save, and no history: everything
        renders in your browser and nothing is uploaded, so a
        child&apos;s name or a class list never leaves your device
        — but closing the page loses the setup, so download the PDF
        before you leave. And remember the export split: PNG is the
        current preview page only, PDF is the whole set. Within
        those limits the workflow is short: pick the builder, type
        the name or words, set the style and rows, check the
        preview, and export. For cursive lettering as a picture or
        copy-paste text rather than a practice sheet, the{" "}
        <Link
          href="/guides/cursive-generator"
          className="font-bold text-brand-blue hover:underline"
        >
          cursive generator guide
        </Link>{" "}
        walks through that tool instead.
      </p>
    </>
  );
}
