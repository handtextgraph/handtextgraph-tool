import Link from "next/link";

/**
 * Guide #23 — "Cursive Is Back: Which States Require It in 2026".
 *
 * News-style guide shipped 17 Dec 2026 on the user's order, ahead of
 * the thank-you-note guide. In 2025-2026 five states added cursive
 * requirements (Idaho, Georgia, New Jersey, Pennsylvania, Florida)
 * and competitor pages on this topic published Nov/Dec 2026 with
 * disagreeing headline counts (22 / 24 / 27). Every mandated state
 * was verified 17 Dec 2026 against the actual statute, code section,
 * or standards document; the brief with sources is at
 * ~/workspace/goals/handtextgraph-com-keyword-research-and-content-map/files/guide-24-cursive-laws-brief-2026-12-17.md
 *
 * Resolved count: 24 states require cursive — 17 by state law, 7
 * through state academic standards. Counting method stated in the
 * guide. Qualifiers kept in the text: California and West Virginia
 * accept joined italics instead of cursive (strict reading = 22);
 * Illinois only requires offering one unit; Tennessee works through
 * state-board standards. Unverified items from the brief are excluded
 * from claims (CA charter/private scope, GA private coverage, the
 * 12 no-requirement states not individually primary-verified are
 * phrased as "no statewide requirement found").
 */

export const cursiveLawsByStateFaqs: readonly {
  question: string;
  answer: string;
}[] = [
  {
    question: "How many states require cursive in 2026?",
    answer:
      "24 states require cursive in public schools as of 17 December 2026: 17 by state law and 7 through state academic standards. That count includes only states where a statute says schools must teach cursive (or students must write it legibly or proficiently), or where state standards require cursive in named grades. States where cursive is merely optional, encouraged, in a model curriculum districts may ignore, or a print-or-cursive choice are not counted — seven states sit in that limited group, and 19 have no statewide requirement at all. Two of the 24, California and West Virginia, accept joined italics instead of cursive, so a strict cursive-only reading would give 22.",
  },
  {
    question: "Which states added cursive most recently?",
    answer:
      "Five states added requirements in 2025-2026. Idaho's law took effect on 1 July 2025 and Georgia's standards were fully implemented in the 2025-26 school year. In 2026, New Jersey signed its law on 19 January (applying from 2026-27), Pennsylvania approved Act 2 on 11 February (effective 12 April 2026), and Florida approved its law on 20 April 2026 (effective 1 July 2026, first classroom year 2026-27). Florida and Idaho are the strictest of the five: both require students to demonstrate cursive proficiency by the end of grade 5.",
  },
  {
    question: "My state is not on the list. Does that mean cursive is not taught?",
    answer:
      "No. In the 19 states with no statewide requirement — and the seven where cursive is only encouraged or optional — the decision belongs to the school district or the individual school, and many of them teach cursive anyway. There is no national rule in either direction. If your state is not listed as requiring cursive, the only way to know what your child's school does is to ask the school or check the district curriculum. The same applies in reverse: a state law sets an end point, but the district still decides the grades, minutes, and materials.",
  },
  {
    question: "Does a cursive law mean my child's school teaches it every year?",
    answer:
      "Not necessarily. Most laws set an end point — legible or proficient cursive by the end of grade 5 is the common one — and leave the timetable to districts. A school might teach cursive mainly in grades 3 and 4 and then expect students to use it, rather than running a separate cursive lesson every year. The laws also differ in strength: Illinois only requires schools to offer one unit of cursive before grade 5 ends, Pennsylvania names no grades at all, while Florida and Idaho require demonstrated proficiency by the end of grade 5, with Idaho adding extra instruction until a student is proficient.",
  },
  {
    question: "Is joined italics allowed instead of cursive?",
    answer:
      "In two states, yes. California's law requires handwriting instruction including cursive or joined italics in grades 1 to 6, with districts choosing the grades, and West Virginia's standards require cursive or joined italics in grades 3 to 8. Pennsylvania is different again: its 2026 act requires print, joined italics and cursive — all three, not a choice between them. Everywhere else in the 24, the requirement names cursive itself. Joined italics is a slanted print with simple joins, easier to learn than full looped cursive, which is why some states accept it.",
  },
  {
    question: "What grade is cursive taught in?",
    answer:
      "Mostly grades 2 to 5. The common pattern is introduction in grade 2 or 3, practice through grades 4 and 5, and an expectation of legible cursive by the end of grade 5. Alabama expects legible cursive by the end of grade 3, Arkansas and Delaware require teaching by the end of grades 3 and 4, and Louisiana introduces it by grade 3 and keeps it in the curriculum through grade 12. Texas starts letter formation in grade 2. If you are practising at home, grades 2-5 tracing and copywork match what schools are asking for.",
  },
];

export function CursiveLawsByStateGuideBody() {
  return (
    <>
      <p>
        Cursive handwriting is coming back to American classrooms, and
        in 2025-2026 it came back by law. Five states added cursive
        requirements in those two years — Idaho and Georgia in 2025,
        then New Jersey, Pennsylvania, and Florida in 2026. As of{" "}
        <strong>17 December 2026</strong>,{" "}
        <strong>
          24 states require cursive in public schools: 17 by state law
          and 7 through state academic standards
        </strong>
        . This guide lists every state, what each rule actually
        requires, and how that number is counted — because other lists
        say 22 or 27, and the difference is worth understanding before
        you trust any of them, including this one.
      </p>
      <p>
        The short history: cursive largely disappeared from classrooms
        after the 2010 Common Core standards left it out. North
        Carolina (2013), South Carolina and Tennessee (2014), and
        Arkansas (2015) were early returners. The pace picked up from
        2023 — California, New Hampshire, Kentucky, and Oklahoma passed
        laws, Iowa and Virginia put cursive in their standards — and
        then came the five additions below.
      </p>

      <h2>The five newest additions: 2025-2026</h2>
      <p>
        <strong>Idaho</strong> moved first. Senate Bill 1044 was signed
        on 12 March 2025 and took effect on 1 July 2025. Public schools
        must have cursive instruction in place by grade 3 and require
        proficiency — defined as writing legibly in cursive — by the
        end of grade 5. Students who are not proficient get extra
        instruction until they are, which makes Idaho one of the
        strictest states in the country on this.
      </p>
      <p>
        <strong>Georgia</strong> did it through standards rather than a
        statute. Its K-12 English Language Arts Standards, adopted in
        2023 and fully implemented in the 2025-26 school year,
        introduce cursive in grade 3 and practise it in grades 4 and 5,
        expecting students to read cursive texts and write cursive
        legibly and efficiently by grade 5. It is assessed in the
        classroom only, not on the state Milestones test.
      </p>
      <p>
        <strong>New Jersey</strong> signed its law on 19 January 2026.
        From the 2026-27 school year, public districts must build
        cursive into the curriculum for grades 3 to 5, aimed at
        proficiency in reading and legibly writing cursive by the end
        of grade 5. The wording is softer than Idaho&apos;s — the
        curriculum must help students become proficient — and there is
        no test.
      </p>
      <p>
        <strong>Pennsylvania</strong> approved Act 2 of 2026 on 11
        February 2026, effective 12 April 2026. Every elementary
        school, public <em>and</em> private, must include in English
        &ldquo;writing, including print, joined italics and cursive
        handwriting&rdquo; — all three, not a choice. The act names no
        grade band and no proficiency deadline; it is an instruction
        requirement, and the state education department was drafting
        grade-level guidance during 2026.
      </p>
      <p>
        <strong>Florida</strong> approved its law on 20 April 2026,
        effective 1 July 2026, with the first classroom year in
        2026-27. Cursive is taught in grades 3 to 5 — letter formation,
        spacing, complete words and sentences — and by the end of
        grade 5 each student must demonstrate proficiency: upper- and
        lowercase letters, legible words and sentences, and reading
        cursive. The State Board is encouraged to set standards and
        assessment, but no state test is mandated.
      </p>

      <h2>How the count works: 24 states</h2>
      <p>
        A state counts in the 24 only if a statute says schools must
        teach cursive, or students must write it legibly or be
        proficient in it — or if the state&apos;s academic standards
        require cursive instruction or proficiency in named grades.
        Cursive that is optional, encouraged, sitting in a model
        curriculum districts may ignore, signature-only, or a
        &ldquo;print or cursive&rdquo; choice does not count. Seven
        states sit in that limited group, and 19 have no statewide
        requirement. 17 plus 7 plus 7 plus 19 is all 50 states.
      </p>
      <p>
        Two honest qualifiers. California&apos;s law allows
        &ldquo;cursive or joined italics&rdquo; and West
        Virginia&apos;s standards allow the same in grades 3 to 8, so a
        strict &ldquo;cursive itself, no substitute&rdquo; reading
        would give 22, not 24. And two mandates are weaker than the
        rest: Illinois only requires schools to <em>offer</em> one unit
        of cursive before grade 5 ends, and Tennessee&apos;s law works
        through state-board standards rather than spelling out grades
        itself. Both are real mandates, but neither is a proficiency
        law like Florida&apos;s or Idaho&apos;s.
      </p>

      <h2>States that require cursive by law (17)</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>State</th>
              <th>What is required</th>
              <th>Since</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Alabama</td>
              <td>Legible cursive by end of grade 3</td>
              <td>2016</td>
            </tr>
            <tr>
              <td>Arkansas</td>
              <td>Cursive taught by end of grade 3</td>
              <td>2015-16</td>
            </tr>
            <tr>
              <td>California</td>
              <td>
                Grades 1-6, districts pick the grades; cursive or joined
                italics
              </td>
              <td>2024</td>
            </tr>
            <tr>
              <td>Delaware</td>
              <td>Cursive taught by end of grade 4</td>
              <td>2018-19</td>
            </tr>
            <tr>
              <td>Florida</td>
              <td>
                Grades 3-5, proficiency demonstrated by end of grade 5
              </td>
              <td>2026</td>
            </tr>
            <tr>
              <td>Idaho</td>
              <td>
                Instruction by grade 3, proficiency by end of grade 5,
                extra help until proficient
              </td>
              <td>2025</td>
            </tr>
            <tr>
              <td>Illinois</td>
              <td>At least one unit of cursive offered before end of grade 5</td>
              <td>2018-19</td>
            </tr>
            <tr>
              <td>Kentucky</td>
              <td>Elementary cursive, proficiency by end of grade 5</td>
              <td>2025-26</td>
            </tr>
            <tr>
              <td>Louisiana</td>
              <td>
                Introduced by grade 3, kept in the curriculum grades 4-12
              </td>
              <td>2017</td>
            </tr>
            <tr>
              <td>Mississippi</td>
              <td>
                Legible by end of grade 5, with a teacher-made proficiency
                test
              </td>
              <td>2018-19</td>
            </tr>
            <tr>
              <td>New Hampshire</td>
              <td>Cursive instruction by end of grade 5</td>
              <td>2023</td>
            </tr>
            <tr>
              <td>New Jersey</td>
              <td>Grades 3-5, proficiency goal by end of grade 5</td>
              <td>2026-27</td>
            </tr>
            <tr>
              <td>North Carolina</td>
              <td>Legible cursive by end of grade 5</td>
              <td>2013-14</td>
            </tr>
            <tr>
              <td>Oklahoma</td>
              <td>
                Grades 3-5, competency in reading and writing cursive by
                end of grade 5
              </td>
              <td>2024</td>
            </tr>
            <tr>
              <td>Pennsylvania</td>
              <td>
                Elementary print, joined italics and cursive; public and
                private schools
              </td>
              <td>2026</td>
            </tr>
            <tr>
              <td>South Carolina</td>
              <td>Legible cursive by end of grade 5</td>
              <td>2015-16</td>
            </tr>
            <tr>
              <td>Tennessee</td>
              <td>Grades 2-5 through state-board standards</td>
              <td>2014 law</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>States that require cursive through standards (7)</h2>
      <p>
        These states have no cursive statute, but their state academic
        standards require it in named grades — which binds public
        schools in practice, because districts build curriculum to the
        standards.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>State</th>
              <th>What the standards require</th>
              <th>Since</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Arizona</td>
              <td>Read and write cursive, grades 3-5</td>
              <td>2016 standards</td>
            </tr>
            <tr>
              <td>Georgia</td>
              <td>Introduced grade 3, practised grades 4-5</td>
              <td>Implemented 2025-26</td>
            </tr>
            <tr>
              <td>Iowa</td>
              <td>
                Begin grade 2, all letters grade 3, maintain grades 4-5
              </td>
              <td>2024 standards</td>
            </tr>
            <tr>
              <td>Texas</td>
              <td>Form cursive letters grade 2, legible grades 3-5</td>
              <td>2019-20 classrooms</td>
            </tr>
            <tr>
              <td>Utah</td>
              <td>Legible letters grade 3, fluent cursive grades 4-5</td>
              <td>2023 standards</td>
            </tr>
            <tr>
              <td>Virginia</td>
              <td>
                Begin grade 2, letter formation grade 3, maintain grades
                4-5
              </td>
              <td>2024 standards</td>
            </tr>
            <tr>
              <td>West Virginia</td>
              <td>
                Cursive or joined italics, grades 3-8
              </td>
              <td>2020 rule</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Limited, encouraged, or no requirement (26 states)</h2>
      <p>
        Seven states encourage cursive without requiring it.
        Connecticut puts cursive in a state model curriculum districts
        may use. Indiana&apos;s law says schools &ldquo;may include
        cursive writing&rdquo; — expressly optional, and a 2026 bill to
        require it did not pass. Kansas publishes handwriting standards
        with a grades 3-5 cursive progression but only strongly
        encourages districts to follow them. Maryland&apos;s regulations
        contain no cursive clause, and bills to require it have failed.
        Massachusetts allows print or cursive in grades 3-4, plus a
        cursive signature by grade 4. Missouri&apos;s standards say
        &ldquo;write legibly (print, cursive)&rdquo; without a cursive
        benchmark. Ohio must put cursive materials in a state model
        curriculum, but no district has to use any of it.
      </p>
      <p>
        In 19 states we found no statewide cursive requirement:
        Alaska, Colorado, Hawaii, Maine, Michigan, Minnesota, Montana,
        Nebraska, Nevada, New Mexico, New York, North Dakota, Oregon,
        Rhode Island, South Dakota, Vermont, Washington, Wisconsin,
        and Wyoming. Districts decide, and many still teach cursive.
        Bills to require it were pending or recently failed in several
        of these states during 2026 — New York, Michigan, Maine, and
        Wisconsin among them — so this list is the part most likely to
        change next.
      </p>

      <h2>Why other lists say 22 or 27</h2>
      <p>
        If you search this topic you will find lists claiming 22, 24,
        and 27 states. The differences are specific, and checking them
        is how this guide reached 24. Lists that say 22 miss
        Mississippi, whose law has required cursive instruction,
        legible writing by grade 5, and a teacher-made proficiency
        test since 2018-19, and West Virginia, whose standards require
        cursive or joined italics in grades 3 to 8. Lists that say 27
        count Ohio&apos;s optional model curriculum as a mandate, count
        Indiana even though its law says &ldquo;may include&rdquo;,
        count Maryland where no cursive regulation exists, and count
        Massachusetts&apos; print-or-cursive choice — while missing
        Utah, whose 2023 standards require legible cursive letters in
        grade 3 and fluent cursive in grades 4 and 5.
      </p>
      <p>
        None of this makes the other lists useless — the disagreement
        is mostly about what &ldquo;require&rdquo; means. Our rule is
        stated above so you can recount it yourself: a mandate in
        statute or standards counts; encouragement, optional model
        curricula, and print-or-cursive choices do not. Every state in
        the tables was checked against its actual law or standards
        document on 17 December 2026, and this page will be updated
        when a new law lands.
      </p>

      <h2>What the laws actually require</h2>
      <p>
        A mandate is not a timetable. Most laws set an end point —
        legible or proficient by the end of grade 5 is the common one —
        and leave the grades, minutes, and materials to districts.
        Instruction and proficiency are also different things: Florida
        and Idaho require demonstrated proficiency by the end of grade
        5, Idaho adds extra instruction until a student is proficient,
        and Mississippi adds a teacher-made test. New Jersey sets a
        proficiency goal for the curriculum without a test, and
        Georgia&apos;s standards are assessed in the classroom only.
      </p>
      <p>
        Almost all of these mandates cover public schools; a few
        expressly include charter schools, and Pennsylvania is the
        exception that covers private elementary schools too. And
        there is no national rule in either direction: in 26 states,
        whether a child learns cursive is still a district or school
        decision, and many of those districts teach it anyway.
      </p>

      <h2>How to practise cursive at home</h2>
      <p>
        Whether your state requires cursive or leaves it to the
        district, the school pattern is consistent: letters introduced
        in grade 2 or 3, words and sentences through grades 4 and 5,
        legible writing by the end of grade 5. Home practice that
        matches that pattern is simple. Start with letter formation —
        the{" "}
        <Link href="/cursive-text-generator">cursive text generator</Link>{" "}
        shows any word or name in cursive styles you can copy from, and
        the{" "}
        <Link href="/guides/cursive-generator">
          guide to using the cursive generator
        </Link>{" "}
        explains its image and copy-paste modes. Then move to tracing:
        the{" "}
        <Link href="/tools/handwriting-worksheet-generator">
          handwriting worksheet generator
        </Link>{" "}
        builds tracing rows for names and word lists, and the{" "}
        <Link href="/guides/handwriting-worksheets">
          worksheets guide
        </Link>{" "}
        walks through the settings. For free writing once the letters
        are formed, print{" "}
        <Link href="/guides/handwriting-practice">
          handwriting practice paper
        </Link>{" "}
        and have your child copy a sentence a day — short, daily, and
        legible beats long and rare.
      </p>
      <p>
        One honest note: rendered cursive from a generator is a model
        to copy, not a substitute for the child&apos;s own hand. The
        laws above ask for students who can write cursive themselves,
        and that only comes from the pencil moving. Use the tools to
        show what good letterforms look like and to make practice
        sheets; the writing itself is the point.
      </p>
    </>
  );
}
