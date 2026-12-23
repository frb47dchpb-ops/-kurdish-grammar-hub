export type Dialect = 'Sorani' | 'Kurmanji';
export type GrammarEntry = {
  id: string; title: string; category: string; dialect: Dialect; form: string; transliteration: string;
  gloss: string; structure: string; note: string;
};

export const entries: GrammarEntry[] = [
  { id: 'sorani-khwardin', title: 'خواردن', category: 'Infinitive', dialect: 'Sorani', form: 'خواردن', transliteration: 'xwardin', gloss: 'to eat', structure: 'past stem + ـن (infinitive ending)', note: 'A common Sorani infinitive. Compare the past stem خوارد and present stem خوێ in the relevant paradigm.' },
  { id: 'kurmanji-xwarin', title: 'xwarin', category: 'Infinitive', dialect: 'Kurmanji', form: 'xwarin', transliteration: 'xwarin', gloss: 'to eat', structure: 'verb stem + -in', note: 'A common Kurmanji infinitive. Kurmanji spelling uses the Latin-based Hawar orthography.' },
  { id: 'sorani-nusin', title: 'نووسین', category: 'Infinitive', dialect: 'Sorani', form: 'نووسین', transliteration: 'nûsîn', gloss: 'to write', structure: 'stem + ـین', note: 'The same lexical verb supplies distinct present and past stems in its paradigm.' },
  { id: 'kurmanji-nivisin', title: 'nivîsîn', category: 'Infinitive', dialect: 'Kurmanji', form: 'nivîsîn', transliteration: 'nivîsîn', gloss: 'to write', structure: 'stem + -în', note: 'The circumflex marks vowel quality/length in standard Kurmanji orthography.' },
  { id: 'sorani-present', title: 'Present / ongoing', category: 'Present', dialect: 'Sorani', form: 'دەنووسم', transliteration: 'denûsim', gloss: 'I write / I am writing', structure: 'دە- + present stem + personal ending', note: 'The prefix دە- commonly marks the non-past/imperfective form in Sorani; context determines the natural English rendering.' },
  { id: 'kurmanji-present', title: 'Present / ongoing', category: 'Present', dialect: 'Kurmanji', form: 'Ez dinivîsim.', transliteration: 'ez dinivîsim', gloss: 'I write / I am writing', structure: 'subject + di- + present stem + personal ending', note: 'The preverbal marker di- is typical in many Kurmanji present forms.' },
  { id: 'sorani-past', title: 'Simple past', category: 'Past', dialect: 'Sorani', form: 'نووسیم', transliteration: 'nûsîm', gloss: 'I wrote', structure: 'past stem + personal ending', note: 'Past-tense agreement and argument marking depend on transitivity and the variety being described.' },
  { id: 'kurmanji-past', title: 'Simple past', category: 'Past', dialect: 'Kurmanji', form: 'Min nivîsî.', transliteration: 'min nivîsî', gloss: 'I wrote it / I wrote', structure: 'oblique subject + past participial form', note: 'In many transitive past clauses, Kurmanji uses oblique marking on the agent; this is part of its ergative alignment pattern.' },
  { id: 'sorani-going', title: 'Irregular motion verb', category: 'Stem pair', dialect: 'Sorani', form: 'چوون / ڕۆیشتن', transliteration: 'çûn / royîştin', gloss: 'to go / to leave', structure: 'lexical stem alternation', note: 'Motion verbs are useful paradigm checks: do not assume every form can be predicted by adding a regular ending.' },
  { id: 'kurmanji-going', title: 'Irregular motion verb', category: 'Stem pair', dialect: 'Kurmanji', form: 'çûn', transliteration: 'çûn', gloss: 'to go', structure: 'irregular stem pattern', note: 'Compare finite forms in a full paradigm rather than treating the infinitive as the only stem.' },
  { id: 'sorani-waw', title: 'چاوگی واوی', category: 'Classification', dialect: 'Sorani', form: 'چاوگی واوی', transliteration: 'çawگî wawî', gloss: '“waw” infinitive classification', structure: 'traditional grammatical label', note: 'This label should be tied to the terminology and examples of the specific Sorani grammar tradition being followed; confirm its scope before using it as a universal category.' },
  { id: 'kurmanji-noun', title: 'Verbal noun & infinitive', category: 'Verbal noun', dialect: 'Kurmanji', form: 'xwarin', transliteration: 'xwarin', gloss: 'eating / to eat', structure: 'nominal and infinitival uses overlap in form', note: 'The exact distinction between infinitive, verbal noun, and participle is framework-dependent; identify the syntactic role in context.' },
];

export const modules = [
  { number: '01', title: 'Infinitives & چاوگ', description: 'Recognise infinitive endings, stem alternations, and traditional classifications.', tag: 'Foundations', anchor: 'explorer' },
  { number: '02', title: 'Verbal nouns', description: 'Understand when a verb form behaves as a noun, complement, or citation form.', tag: 'Morphology', anchor: 'explorer' },
  { number: '03', title: 'Tense & aspect stems', description: 'Compare present and past stems, prefixes, endings, and irregular patterns.', tag: 'Verb systems', anchor: 'explorer' },
  { number: '04', title: 'Syntax & agreement', description: 'Study argument marking, transitivity, word order, and dialect-specific alignment.', tag: 'Sentence structure', anchor: 'study' },
];
