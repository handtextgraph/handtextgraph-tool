import type { Metadata } from "next";
import Link from "next/link";
import { HandwritingToolLoader } from "@/components/HandwritingToolLoader";
import { getPublishedGuides } from "@/lib/guides";
import { GuideCard } from "@/components/GuideCard";
import { ToolCard } from "@/components/ToolCard";
import { toolCategories, toolCategoryIntros, toolsInCategory, type ToolCategory } from "@/lib/tool-catalog";

export const metadata: Metadata = {
  title: "Text to Handwriting Converter Free Online | HandTextGraph",
  description: "Text to handwriting converter free online — turn typed text into realistic handwritten pages, then create printable paper, worksheets, puzzles, drawings, and posters with free browser tools.",
  alternates: { canonical: "/" },
};

const faqs = [
  ["Is it genuinely free?","Yes. You can create and download from the browser tools without making an account."],
  ["Where does my text go?","The core renderer works locally in your browser; your text is not sent to our application server for conversion."],
  ["Can it create more than one page?","Yes. Longer text flows across pages, and PDF export can keep the complete set together."],
  ["What should I use for printing?","Choose the same A4 or Letter size as your physical paper, preview every page, then export PDF."],
  ["Which paper sizes can I use?","Five: A3, A4, A5, US Letter, and US Legal, in portrait or landscape."],
  ["Can I import text from a PDF or Word file?","Yes. The PDF converter extracts selectable text from a text-based PDF, and the Word converter reads .docx files. Both work in your browser; scanned PDFs need OCR, which is not included."],
  ["What export formats are available?","PDF, PNG, and JPG. PDF suits multi-page documents, while PNG or JPG suit single pages."],
  ["Can I write in Hindi or Urdu?","Yes. Hindi (Devanagari) words render in Kalam and Urdu words in Noto Nastaliq Urdu, with per-word detection — so one page can mix English, Hindi, and Urdu. Urdu lines read right-to-left. Try the Hindi, Urdu, and Mixed sample chips in the studio above."],
  ["How does Natural Variation work?","The slider runs from 0.05 to 0.9 (default 0.38) and controls how much each letter varies in size, position, rotation, and ink strength. Use “See it without variation” in the studio to preview the same page at the minimum and compare it with your setting."],
  ["Will teachers be able to tell the pages are generated?","The pages look handwritten — that is the point — but they are generated, not written by hand. Variation, uneven baselines, and a matching paper size make them convincing at a glance. Do not present a generated page as your own handwriting where school, exam, or workplace rules require real handwriting; see the Responsible Use page for the honest line."],
] as const;

// The catalogue's "/#tool" entry is the converter on this page itself and
// "/templates" is the templates hub, not a tool — both are excluded so the
// tools list below is exactly the 46 tools in the catalogue.
const toolListExclusions = new Set(["/#tool", "/templates"]);

function toolsForHomepage(category: ToolCategory) {
  return toolsInCategory(category).filter((tool) => !toolListExclusions.has(tool.href));
}

const guides = getPublishedGuides();

export default function HomePage(){return <main className="bg-brand-paper text-brand-ink">
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }).replace(/</g, "\\u003c") }} />

  <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
    <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-[-.04em] sm:text-5xl">Text to Handwriting Converter</h1>
    <p className="mt-4 max-w-3xl text-lg leading-8 text-[#4B5563]">Type your text in the converter below and turn it into realistic handwritten pages, free, right in your browser. No account, no waiting — pick a handwriting style, choose your paper, and download the finished pages.</p>
    <div className="mt-8"><HandwritingToolLoader/></div>
  </section>

  <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
    <h2 className="font-heading text-3xl font-extrabold leading-tight tracking-[-.04em]">What the text to handwriting converter does</h2>
    <p className="mt-6 text-lg leading-8 text-[#4B5563]">The text to handwriting converter takes the words you type and renders them as handwriting on a page. It does more than swap in a handwriting font: every letter is drawn with slight differences in size, position, angle, and ink strength, so the result reads like a real page of writing instead of a typed document dressed up to look handwritten. You control the style, the ink colour, the paper, the margins, and the spacing, and you see the finished page in the preview before you download anything.</p>
    <p className="mt-4 text-lg leading-8 text-[#4B5563]">Everything happens in your browser. Your text is not sent to a server to be converted, and you do not need to create an account or install any software. That makes the converter useful for quick jobs as well as long ones: a short note or a birthday message takes a minute, while a full set of class notes can flow across many pages and still be handled in one sitting. Longer text simply continues onto the next page, with the same style and paper throughout, so a ten-page document looks like ten pages written by the same person in the same sitting.</p>
    <p className="mt-4 text-lg leading-8 text-[#4B5563]">The converter is the flagship tool on this site, and the rest of the site is built around it. If you need a different starting point, you can bring text in from a PDF or a Word file instead of typing it, and if you need something to write on, the printable paper generators can make the exact lined, graph, or practice paper the page calls for. But for most people, the job starts and ends here: type, style, preview, download.</p>

    <h2 className="mt-14 font-heading text-3xl font-extrabold leading-tight tracking-[-.04em]">Handwriting styles and fonts</h2>
    <p className="mt-6 text-lg leading-8 text-[#4B5563]">A handwriting style is more than a typeface. The ten styles in the converter differ in slant, weight, and looseness, and the right one depends on what the page is for. A neat, upright style suits assignments and formal notes, a flowing cursive style suits letters and personal writing, and a relaxed, slightly uneven style suits diaries and drafts. Because the choice is free and instant, the practical way to decide is to try two or three styles on the same text and compare them in the preview — a style that looks right for a diary can look wrong for a lab record, and you will see the difference in seconds.</p>
    <h3 className="mt-10 font-heading text-2xl font-extrabold tracking-[-.03em]">Print, cursive, and calligraphy</h3>
    <p className="mt-4 text-lg leading-8 text-[#4B5563]">Clear print styles keep every letter separate and easy to read, which is what you want when someone else has to read the page — a teacher marking an assignment, a classmate sharing notes, or anyone reading a printed handout. Cursive styles join the letters and lean into the rhythm of real handwriting, which suits personal notes, letters, and anything where the feel of the writing matters as much as the words. Calligraphy styles go further, with decorative letterforms for headings, invitations, and display pages. The <Link href="/cursive-text-generator" className="font-bold text-brand-blue hover:underline">cursive text generator</Link> and the <Link href="/calligraphy-generator" className="font-bold text-brand-blue hover:underline">calligraphy generator</Link> are separate tools for short designs, while the converter itself handles full pages in any of its ten styles. If you want to see how your own words look in many handwriting fonts at once, the <Link href="/handwriting-font" className="font-bold text-brand-blue hover:underline">handwriting font</Link> preview tool lets you compare them side by side and even upload your own font.</p>
    <h3 className="mt-10 font-heading text-2xl font-extrabold tracking-[-.03em]">Hindi and Urdu handwriting</h3>
    <p className="mt-4 text-lg leading-8 text-[#4B5563]">The converter also handles Hindi and Urdu. Hindi words written in Devanagari render in Kalam, the handwriting font here with a Devanagari design, and Urdu words render in Noto Nastaliq Urdu. Detection works word by word, so a single page can mix English, Hindi, and Urdu: an English heading, an explanation in Hindi, and a quote in Urdu will each take the right font, and Urdu lines read right to left as they should. Try the Hindi, Urdu, and Mixed sample chips in the converter to see all three on one page. One honest limit is worth knowing: the choice of Latin style does not change how Hindi or Urdu words look, because the other styles have no Devanagari or Urdu letterforms — those words always use Kalam and Noto Nastaliq Urdu respectively. Devanagari vowel signs and Urdu letter joins also need each word to be drawn as a whole, so non-Latin words are rendered word by word while Latin words keep their per-letter variation.</p>

    <h2 className="mt-14 font-heading text-3xl font-extrabold leading-tight tracking-[-.04em]">Who the converter is for</h2>
    <p className="mt-6 text-lg leading-8 text-[#4B5563]">Students are the most common users, and the most common job is the assignment: notes or an essay typed on a keyboard, turned into neat handwritten pages on lined paper with a margin, ready to hand in or file. It is also used for revision notes, where the point is not to fool anyone but to make material you will actually enjoy re-reading — a page that looks handwritten is easier to sit with than a wall of typed text, and short paragraphs with clear gaps between sections help even more. For students learning to write, the practice side of the site matters just as much as the converter: three-line practice paper, tracing worksheets, and copy-writing sheets build the real skill behind the look.</p>
    <p className="mt-4 text-lg leading-8 text-[#4B5563]">Teachers use the same tools from the other side of the desk. A worksheet made with the converter can carry the lesson in handwriting that pupils find friendlier than typed instructions, and a word search, word scramble, or sentence scramble built from the class vocabulary turns revision into an activity rather than another handout. The assignment maker lays out questions and instructions on a tidy page, and the printable paper generators supply lined, graph, and practice paper in exactly the ruling a lesson needs. Everything is free and runs in the browser, so a teacher can prepare a whole class set without accounts, licences, or printing budgets beyond the paper itself.</p>
    <p className="mt-4 text-lg leading-8 text-[#4B5563]">Beyond school, the converter suits anyone who likes the look of handwriting: personal notes and journals, letters and cards, quotes and posters for a wall, and drafts of anything that feels better handwritten than typed. Writers use it to see a draft with fresh eyes, and people making gifts use it for messages that would feel cold in a plain typed font. Whatever the use, the rule is the same — the page should help the reader, and it should be used honestly, which is covered below.</p>

    <h2 className="mt-14 font-heading text-3xl font-extrabold leading-tight tracking-[-.04em]">How to use the converter</h2>
    <p className="mt-6 text-lg leading-8 text-[#4B5563]">Using the converter takes a few minutes the first time and less after that. The steps below are the whole process; every control they mention sits in the converter at the top of this page.</p>
    <ol className="mt-4 list-decimal space-y-2 pl-6 text-lg leading-8 text-[#4B5563]">
      <li>Type or paste your text into the converter, or import it from a PDF or Word file with the converters linked below.</li>
      <li>Pick a handwriting style and an ink colour — blue reads as a pen on notebook paper, black is sharpest for printing and photocopying.</li>
      <li>Choose your paper style and page size, and set the font size and line spacing so the text sits comfortably on the page.</li>
      <li>Adjust Natural Variation if the page looks too neat or too messy, and check every page in the preview.</li>
      <li>Export as PDF, PNG, or JPG — or download all pages at once as a ZIP file — and print at actual size.</li>
    </ol>
    <p className="mt-4 text-lg leading-8 text-[#4B5563]">A few habits make the result noticeably better. Put names, class, and roll number at the top of the text itself, on their own lines, so they render in handwriting like everything else instead of sitting in a typed header. Keep paragraphs short and leave a blank line between sections, because long unbroken blocks are the fastest giveaway of a generated page — real writing breathes, with a heading, a few lines, a gap, and the next point. If the page includes a formula, put it on its own line so it gets room. And always print one test page at actual size before printing the whole set: a page that looks generous on screen can feel cramped on paper, and spacing is cheaper to fix than reprints.</p>

    <h2 className="mt-14 font-heading text-3xl font-extrabold leading-tight tracking-[-.04em]">Paper styles and page sizes</h2>
    <p className="mt-6 text-lg leading-8 text-[#4B5563]">The converter offers nineteen named paper styles, so you can pick the page by name instead of fiddling with settings: lined notebook paper, blank paper, graph paper, and the rest of the set, each with its own ruling, margins, and feel. Lined paper suits notes and assignments, blank paper suits letters and free writing, and graph paper suits lab records and structured lists, where the grid keeps labels and short readings aligned. A custom paper image can replace the background entirely if you have a paper design of your own. The paper is part of the page, not a decoration around it — the lines, the margin, and the spacing all shape how the handwriting sits, so changing the paper is often the fastest way to fix a page that looks wrong.</p>
    <p className="mt-4 text-lg leading-8 text-[#4B5563]">Five paper sizes are available: A3, A4, A5, US Letter, and US Legal, in portrait or landscape. A4 is the default for school and office work in most of the world; US Letter is its North American equivalent, slightly wider and shorter. A5 suits small notebooks, revision cards, and anything you want to carry. A3 is a wall or poster size, for display work rather than handing in, and US Legal is the long American size for lists and records that run down the page. Portrait fits writing; landscape fits wide tables, timelines, and anything you would otherwise squeeze into narrow columns. Whichever size you choose, match it to the paper in your printer and print at 100 percent, actual size — fit-to-page scaling shrinks the text and the ruled lines with it. Font size runs from 24 to 44 and line spacing from 1.2 times to 2.2 times: larger text with open spacing reads better on lined paper, while smaller text with tighter spacing fits more on a page.</p>

    <h2 className="mt-14 font-heading text-3xl font-extrabold leading-tight tracking-[-.04em]">Downloading your pages, one at a time or as a ZIP</h2>
    <p className="mt-6 text-lg leading-8 text-[#4B5563]">When the preview looks right, you can download the pages in three formats. PDF keeps a multi-page document together and is the practical choice for printing and filing; choose the current page or all pages, and a quality of 150 DPI for efficient files, 225 DPI for everyday use, or 300 DPI for print. PNG suits a single page dropped into slides or documents at full sharpness, and JPG is the lightweight option for quick sharing where file size matters more than crisp edges. If your document has many pages, the ZIP export downloads them all at once — every page as a PNG or JPG inside one ZIP file — instead of making you save each page separately. That is the option to reach for with a full set of notes or a long assignment, and it works the same way whether the pages came from typed text or from an imported file.</p>
    <p className="mt-4 text-lg leading-8 text-[#4B5563]">The same export thinking applies across the site. The paper generators download print-ready PDFs, the worksheet and puzzle tools print or save as PNG, and the signature generator exports a transparent high-resolution image you can place on any document. In every case, the file is made in your browser and downloaded straight to your device — there is no queue, no watermark step, and no account standing between you and the file.</p>

    <h2 className="mt-14 font-heading text-3xl font-extrabold leading-tight tracking-[-.04em]">Practice sheets, worksheets, and notes</h2>
    <p className="mt-6 text-lg leading-8 text-[#4B5563]">The converter makes pages that look handwritten; the practice tools help you write that way for real. Handwriting practice paper prints three-line rows with a dashed midline, in Wide, Primary, or Standard row heights, so letters can be formed at the right size and position. The handwriting worksheet generator turns letters, names, words, or sentences into tracing and copy-writing sheets. And the Cornell notes generator sets up a proper notes page with a cue column, a notes area, and a summary box, which is the structure that makes revision notes actually useful later. These tools belong together: generate a page when you need the look, practise on paper when you want the skill, and use the notes tools when the point is remembering what you wrote.</p>
    <p className="mt-4 text-lg leading-8 text-[#4B5563]">The classroom tools go further. The word search maker, word scramble generator, and sentence scramble generator all take your own word list, so a spelling list or a vocabulary set becomes a printable activity in a minute. The sudoku generator makes puzzles at the difficulty you want, one puzzle or a whole set, with answer keys. The number chart and number grid tools cover counting and number practice, and the blank table generator makes tables with the dimensions and headers a lesson needs. Each of these is a small, free tool that does one job well, and each one is listed below with the rest of the toolkit.</p>

    <h2 className="mt-14 font-heading text-3xl font-extrabold leading-tight tracking-[-.04em]">Using generated pages honestly</h2>
    <p className="mt-6 text-lg leading-8 text-[#4B5563]">A well-set page is convincing at a glance: uneven baselines, varied letter sizes, and a matching paper size do most of the work, and a printed page at actual size hides far more than a zoomed-in screen does. But a generated page is still generated, not written by hand, and it should be used as such. Use it for notes, drafts, worksheets, practice sheets, cards, and anything where the look of handwriting helps the reader. Do not present a generated page as your own handwriting where school, exam, or workplace rules require real handwriting. The <Link href="/responsible-use" className="font-bold text-brand-blue hover:underline">Responsible Use page</Link> states the line plainly, and the converter itself is built around it: the point is to make study material and worksheets you will enjoy re-reading, not to pass off generated work as handwritten. Used honestly, it is simply the fastest way to get from typed text to a page with a human rhythm.</p>
    <p className="mt-4 text-lg leading-8 text-[#4B5563]">Your privacy is part of the same deal. The handwriting renderer runs in your browser, so the text you type is not sent to our application server just to create the output, and you can begin without an account. Normal hosting, security, consented analytics, and advertising services may still process technical usage data; the plain-language <Link href="/privacy-policy" className="font-bold text-brand-blue hover:underline">privacy policy</Link> explains what that means.</p>
  </section>

  <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <h2 className="font-heading text-3xl font-extrabold leading-tight tracking-[-.04em]">Guides</h2>
    <p className="mt-4 text-lg leading-8 text-[#4B5563]">Step-by-step guides for the converter, the paper generators, and the classroom tools — each one walks through a single tool from first click to finished download.</p>
    <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {guides.map((guide) => (
        <li key={guide.slug} className="flex">
          <GuideCard guide={guide} />
        </li>
      ))}
    </ul>
    <p className="mt-8 leading-7 text-[#4B5563]"><Link href="/guides" className="font-bold text-brand-blue hover:underline">Browse all guides →</Link></p>
  </section>

  <section className="mx-auto max-w-4xl px-4 pb-16 pt-2 sm:px-6 lg:px-8">

    <h2 className="mt-14 font-heading text-3xl font-extrabold leading-tight tracking-[-.04em]">All tools</h2>
    <p className="mt-4 text-lg leading-8 text-[#4B5563]">Every free tool on the site, grouped by family. Start with handwriting, pick a paper, build a classroom activity, or make something personal.</p>
    {toolCategories.map((category) => (
      <div key={category}>
        <h3 className="mt-10 font-heading text-2xl font-extrabold tracking-[-.03em]">{category}</h3>
        <p className="mt-2 leading-7 text-[#4B5563]">{toolCategoryIntros[category]}</p>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {toolsForHomepage(category).map((tool) => (
            <li key={tool.href} className="h-full">
              <ToolCard tool={tool} titleAs="h4" />
            </li>
          ))}
        </ul>
      </div>
    ))}
    <p className="mt-8 leading-7 text-[#4B5563]"><Link href="/tools" className="font-bold text-brand-blue hover:underline">Browse the full toolkit →</Link></p>

    <h2 className="mt-14 font-heading text-3xl font-extrabold leading-tight tracking-[-.04em]">Frequently asked questions</h2>
    <div className="mt-6">
      {faqs.map(([q, a]) => (
        <details key={q} className="py-4">
          <summary className="cursor-pointer font-heading text-lg font-extrabold">{q}</summary>
          <p className="max-w-xl pt-3 leading-7 text-[#4B5563]">{a}</p>
        </details>
      ))}
    </div>

    <h2 className="mt-14 font-heading text-3xl font-extrabold leading-tight tracking-[-.04em]">Proofread the page before you print it</h2>
    <p className="mt-2 text-sm leading-7 text-[#4B5563]">Added December 2026.</p>
    <p className="mt-6 text-lg leading-8 text-[#4B5563]">The converter copies your text exactly as you typed it, including every typo. A misspelt word in the input becomes a misspelt word in handwriting, and because handwriting is harder to skim than typed text, mistakes are easier to miss once the page is rendered. So read the finished pages in the preview before you export them — slowly, word by word, not just a glance at the layout. Pay extra attention to names, dates, and numbers, which spellcheckers in other apps often ignore, and to words that sound alike, like their and there, which a basic spellchecker won't flag.</p>
    <p className="mt-4 text-lg leading-8 text-[#4B5563]">Also check where pages break. A long paragraph that runs over a page edge can leave a heading stranded at the bottom of a page, and a list can end up half on one page and half on the next. If a break lands in an awkward spot, add a blank line or move a heading so the page turns at a natural pause. If you spot a mistake after exporting, fix the text and export the page again instead of correcting the printout by hand — a correction in a different pen stands out more than the error did.</p>
  </section>
</main>}
