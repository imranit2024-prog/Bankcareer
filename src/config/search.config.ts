/**
 * [CONFIG] Advanced Question Search (teaser) taxonomy + sample question bank.
 *
 * The cascading filter chain is:
 *   Level → Subject → Category → Subcategory → Module → Exam Part → Question No.
 * Each level's options are derived from the level above, so nothing is hardcoded per page.
 * The question bank is SAMPLE data — the real bank lives behind the Student Dashboard.
 */

export type FilterKey = "level" | "subject" | "category" | "subcategory" | "module" | "examPart" | "questionNo";

export const FILTER_ORDER: { key: FilterKey; label: string; placeholder: string }[] = [
  { key: "level", label: "Level", placeholder: "All levels" },
  { key: "subject", label: "Subject", placeholder: "All subjects" },
  { key: "category", label: "Category", placeholder: "All categories" },
  { key: "subcategory", label: "Subcategory", placeholder: "All subcategories" },
  { key: "module", label: "Module", placeholder: "All modules" },
  { key: "examPart", label: "Exam Part", placeholder: "All exam parts" },
  { key: "questionNo", label: "Question No.", placeholder: "Any question no." },
];

export type SampleQuestion = {
  id: string;
  level: string;
  subject: string;
  category: string;
  subcategory: string;
  module: string;
  examPart: string;
  questionNo: string;
  question: string;
  questionBn: string;
  answer: string;
  explanation: string[];
  tags: string[];
  year: string;
  marks: number;
};

const levels = ["Level 1 — Entry", "Level 2 — Associate", "Level 3 — Diploma"];
const categories = ["Category A", "Category B"];
const subcategories = ["Subcategory A1", "Subcategory A2", "Subcategory B1"];
const modules = ["Module 1", "Module 2", "Module 3"];
const examParts = ["JAIBB (Single Part)", "AIBB (Single Part)", "DIB Part 1", "DIB Part 2"];

function pick<T>(arr: T[], i: number, offset = 0): T {
  return arr[(i + offset) % arr.length] as T;
}

/** Topic flavours keep the sample bank searchable by realistic keywords. */
const topics = [
  { title: "Classification and scope", keyword: "classification" },
  { title: "Definition and terminology", keyword: "definition" },
  { title: "Numerical problem and shortcut method", keyword: "numerical" },
  { title: "High-repeat past-paper question", keyword: "high-repeat" },
  { title: "Case-style application", keyword: "case study" },
  { title: "Memorisation sheet item", keyword: "memorisation" },
];

function buildBank(): SampleQuestion[] {
  const bank: SampleQuestion[] = [];
  // 3 levels × 6 subjects = 18 unique level/subject combinations, so the cascading
  // filter chain always has a valid next option and a findable result.
  for (let i = 0; i < 18; i += 1) {
    const levelIndex = Math.floor(i / 6);
    const subjectIndex = i % 6;
    const level = levels[levelIndex] as string;
    const subject = `Subject ${subjectIndex + 1}`;
    const topic = topics[(i + subjectIndex) % topics.length] as (typeof topics)[number];
    const category = pick(categories, i + levelIndex);
    const subcategory = pick(subcategories, i * 2 + 1);
    const module = pick(modules, i + 2);
    const examPart = pick(examParts, i + levelIndex);
    const questionNo = `Q-${String(i + 1).padStart(2, "0")}`;
    const highRepeat = i % 3 === 0;

    bank.push({
      id: `sq-${i + 1}`,
      level,
      subject,
      category,
      subcategory,
      module,
      examPart,
      questionNo,
      question: `Sample question ${i + 1} — ${topic.title} (${subject}, ${module}): explain the ${topic.keyword} listed under ${subcategory} and state how it is applied in ${examPart}.`,
      questionBn: `নমুনা প্রশ্ন ${i + 1} (${subject}, ${module}): ${subcategory}-এর অধীনে থাকা ${topic.keyword} সংক্রান্ত ধারণাটি ব্যাখ্যা করুন এবং ${examPart}-এ এর প্রয়োগ লিখুন।`,
      answer: `Sample answer ${i + 1}: the ${topic.keyword} is defined as the placeholder definition published in the notes, and its application in ${examPart} follows the three-step pattern shown in ${module}.`,
      explanation: [
        `Step 1 — Restate the ${topic.keyword} from ${subject} / ${category} exactly as the model answer words it.`,
        `Step 2 — Apply the ${subcategory} condition; this is where most candidates lose marks.`,
        `Step 3 — Conclude with the ${module} exam-pattern callout (${questionNo} has appeared repeatedly in ${examPart}).`,
        highRepeat
          ? "High-repeat flag: this exact framing has appeared in three of the last five sittings — memorise the model wording."
          : "Marking note: the definition earns the first marks, the applied step earns the majority, the conclusion earns the final mark.",
      ],
      tags: [
        subject,
        category,
        subcategory,
        module,
        examPart,
        questionNo,
        level,
        topic.keyword,
        ...(highRepeat ? ["high-repeat", "past-paper"] : []),
      ],
      year: `${2019 + (i % 7)}`,
      marks: (i % 3) * 2 + 4,
    });
  }
  return bank;
}

export const questionBank: SampleQuestion[] = buildBank();

export const TAXONOMY: Record<string, string[]> = {
  level: levels,
  subject: Array.from({ length: 6 }, (_, i) => `Subject ${i + 1}`),
  category: categories,
  subcategory: subcategories,
  module: modules,
  examPart: examParts,
  questionNo: questionBank.map((q) => q.questionNo).sort(),
};

export type FilterState = Partial<Record<FilterKey, string>>;

/** Options for a filter, narrowed by everything selected before it in the chain. */
export function optionsFor(key: FilterKey, selected: FilterState): string[] {
  const index = FILTER_ORDER.findIndex((f) => f.key === key);
  const priorKeys = FILTER_ORDER.slice(0, index).map((f) => f.key);
  const pool = questionBank.filter((q) =>
    priorKeys.every((k) => {
      const value = selected[k];
      return !value || q[k] === value;
    }),
  );
  const values = Array.from(new Set(pool.map((q) => q[key])));
  return values.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

export function searchQuestions(params: { query?: string; filters?: FilterState }): SampleQuestion[] {
  const query = (params.query ?? "").trim().toLowerCase();
  const filters = params.filters ?? {};
  const activeKeys = Object.keys(filters).filter((k) => (filters as Record<string, string | undefined>)[k]) as FilterKey[];

  return questionBank.filter((q) => {
    const matchesFilters = activeKeys.every((k) => q[k] === filters[k]);
    if (!matchesFilters) return false;
    if (!query) return activeKeys.length > 0;
    const haystack = [q.question, q.questionBn, q.answer, q.explanation.join(" "), q.tags.join(" ")].join(" ").toLowerCase();
    return query.split(/\s+/).every((token) => haystack.includes(token));
  });
}

export function popularSearches(): string[] {
  return ["classification", "high-repeat", "numerical", "Subject 3", "Module 2", "DIB Part 2", "Q-11"];
}
