import type { ComponentType } from "react";
import {
  TextToHandwritingGuideBody,
  textToHandwritingFaqs,
} from "./text-to-handwriting";
import {
  SignatureGeneratorGuideBody,
  signatureGeneratorFaqs,
} from "./signature-generator";
import {
  WordSearchMakerGuideBody,
  wordSearchMakerFaqs,
} from "./word-search-maker";
import {
  InvitationMakerGuideBody,
  invitationMakerFaqs,
} from "./invitation-maker";
import {
  AssignmentMakerGuideBody,
  assignmentMakerFaqs,
} from "./assignment-maker";
import { SudokuGuideBody, sudokuFaqs } from "./sudoku";
import {
  HandwritingPracticeGuideBody,
  handwritingPracticeFaqs,
} from "./handwriting-practice";
import {
  CornellNotesGuideBody,
  cornellNotesFaqs,
} from "./cornell-notes";
import {
  GraphPaperGuideBody,
  graphPaperFaqs,
} from "./graph-paper";
import {
  LinedPaperGuideBody,
  linedPaperFaqs,
} from "./lined-paper";
import {
  HandwritingToTextReverseGuideBody,
  handwritingToTextReverseFaqs,
} from "./handwriting-to-text-reverse";
import {
  SemiLogLogLogPaperGuideBody,
  semiLogLogLogPaperFaqs,
} from "./semi-log-log-log-paper";
import {
  IsometricPaperGuideBody,
  isometricPaperFaqs,
} from "./isometric-paper";
import {
  HandwrittenNotesGuideBody,
  handwrittenNotesFaqs,
} from "./handwritten-notes";
import {
  EngineeringPaperGuideBody,
  engineeringPaperFaqs,
} from "./engineering-paper";
import {
  HandwritingFontGuideBody,
  handwritingFontFaqs,
} from "./handwriting-font";
import {
  CalligraphyGeneratorGuideBody,
  calligraphyGeneratorFaqs,
} from "./calligraphy-generator";
import {
  FancyTextGeneratorGuideBody,
  fancyTextGeneratorFaqs,
} from "./fancy-text-generator";
import {
  CursiveGeneratorGuideBody,
  cursiveGeneratorFaqs,
} from "./cursive-generator";
import {
  HandwritingWorksheetsGuideBody,
  handwritingWorksheetsFaqs,
} from "./handwriting-worksheets";
import {
  HindiUrduHandwritingGuideBody,
  hindiUrduHandwritingFaqs,
} from "./hindi-urdu-handwriting";
import {
  HandwrittenChristmasCardGuideBody,
  handwrittenChristmasCardFaqs,
} from "./handwritten-christmas-card";
import {
  CursiveLawsByStateGuideBody,
  cursiveLawsByStateFaqs,
} from "./cursive-laws-by-state";
import {
  HandwrittenThankYouNoteGuideBody,
  handwrittenThankYouNoteFaqs,
} from "./handwritten-thank-you-note";
import {
  LetterFromSantaGuideBody,
  letterFromSantaFaqs,
} from "./letter-from-santa";
import {
  HandwrittenBirthdayCardGuideBody,
  handwrittenBirthdayCardFaqs,
} from "./handwritten-birthday-card";
import {
  HandwrittenNewYearCardGuideBody,
  handwrittenNewYearCardFaqs,
} from "./handwritten-new-year-card";
import {
  HandwrittenNewYearResolutionsGuideBody,
  handwrittenNewYearResolutionsFaqs,
} from "./handwritten-new-year-resolutions";
import {
  HandwrittenJournalGuideBody,
  handwrittenJournalFaqs,
} from "./handwritten-journal";
import {
  LetterToYourFutureSelfGuideBody,
  letterToYourFutureSelfFaqs,
} from "./letter-to-your-future-self";
import {
  ImproveYourHandwritingGuideBody,
  improveYourHandwritingFaqs,
} from "./improve-your-handwriting";

export type GuideContent = {
  Body: ComponentType;
  faqs: readonly { question: string; answer: string }[];
};

/**
 * Published guides only. A guide is added here when its content file is
 * written and its registry entry is flipped to `published: true`.
 */
export const guideContent: Record<string, GuideContent> = {
  "text-to-handwriting": {
    Body: TextToHandwritingGuideBody,
    faqs: textToHandwritingFaqs,
  },
  "signature-generator": {
    Body: SignatureGeneratorGuideBody,
    faqs: signatureGeneratorFaqs,
  },
  "word-search-maker": {
    Body: WordSearchMakerGuideBody,
    faqs: wordSearchMakerFaqs,
  },
  "invitation-maker": {
    Body: InvitationMakerGuideBody,
    faqs: invitationMakerFaqs,
  },
  "assignment-maker": {
    Body: AssignmentMakerGuideBody,
    faqs: assignmentMakerFaqs,
  },
  sudoku: {
    Body: SudokuGuideBody,
    faqs: sudokuFaqs,
  },
  "handwriting-practice": {
    Body: HandwritingPracticeGuideBody,
    faqs: handwritingPracticeFaqs,
  },
  "cornell-notes": {
    Body: CornellNotesGuideBody,
    faqs: cornellNotesFaqs,
  },
  "graph-paper": {
    Body: GraphPaperGuideBody,
    faqs: graphPaperFaqs,
  },
  "lined-paper": {
    Body: LinedPaperGuideBody,
    faqs: linedPaperFaqs,
  },
  "handwriting-to-text-reverse": {
    Body: HandwritingToTextReverseGuideBody,
    faqs: handwritingToTextReverseFaqs,
  },
  "semi-log-log-log-paper": {
    Body: SemiLogLogLogPaperGuideBody,
    faqs: semiLogLogLogPaperFaqs,
  },
  "isometric-paper": {
    Body: IsometricPaperGuideBody,
    faqs: isometricPaperFaqs,
  },
  "handwritten-notes": {
    Body: HandwrittenNotesGuideBody,
    faqs: handwrittenNotesFaqs,
  },
  "engineering-paper": {
    Body: EngineeringPaperGuideBody,
    faqs: engineeringPaperFaqs,
  },
  "handwriting-font": {
    Body: HandwritingFontGuideBody,
    faqs: handwritingFontFaqs,
  },
  "calligraphy-generator": {
    Body: CalligraphyGeneratorGuideBody,
    faqs: calligraphyGeneratorFaqs,
  },
  "fancy-text-generator": {
    Body: FancyTextGeneratorGuideBody,
    faqs: fancyTextGeneratorFaqs,
  },
  "cursive-generator": {
    Body: CursiveGeneratorGuideBody,
    faqs: cursiveGeneratorFaqs,
  },
  "handwriting-worksheets": {
    Body: HandwritingWorksheetsGuideBody,
    faqs: handwritingWorksheetsFaqs,
  },
  "hindi-urdu-handwriting": {
    Body: HindiUrduHandwritingGuideBody,
    faqs: hindiUrduHandwritingFaqs,
  },
  "handwritten-christmas-card": {
    Body: HandwrittenChristmasCardGuideBody,
    faqs: handwrittenChristmasCardFaqs,
  },
  "cursive-laws-by-state": {
    Body: CursiveLawsByStateGuideBody,
    faqs: cursiveLawsByStateFaqs,
  },
  "handwritten-thank-you-note": {
    Body: HandwrittenThankYouNoteGuideBody,
    faqs: handwrittenThankYouNoteFaqs,
  },
  "letter-from-santa": {
    Body: LetterFromSantaGuideBody,
    faqs: letterFromSantaFaqs,
  },
  "handwritten-birthday-card": {
    Body: HandwrittenBirthdayCardGuideBody,
    faqs: handwrittenBirthdayCardFaqs,
  },
  "handwritten-new-year-card": {
    Body: HandwrittenNewYearCardGuideBody,
    faqs: handwrittenNewYearCardFaqs,
  },
  "handwritten-new-year-resolutions": {
    Body: HandwrittenNewYearResolutionsGuideBody,
    faqs: handwrittenNewYearResolutionsFaqs,
  },
  "handwritten-journal": {
    Body: HandwrittenJournalGuideBody,
    faqs: handwrittenJournalFaqs,
  },
  "letter-to-your-future-self": {
    Body: LetterToYourFutureSelfGuideBody,
    faqs: letterToYourFutureSelfFaqs,
  },
  "improve-your-handwriting": {
    Body: ImproveYourHandwritingGuideBody,
    faqs: improveYourHandwritingFaqs,
  },
};

export function getGuideContent(slug: string): GuideContent | undefined {
  return guideContent[slug];
}
