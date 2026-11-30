export interface Highlight {
  value: string;
  label: string;
}

export interface SolutionStep {
  title: string;
  text: string;
}

export interface RelatedService {
  href: string;
  title: string;
  text: string;
}

export interface CaseData {
  slug: string;
  tag: string;
  location: string;
  title: string;
  summary: string;
  highlights: Highlight[];
  context: string;
  before: string[];
  after: string[];
  solution: SolutionStep[];
  results: string[];
  service: RelatedService;
  ctaLabel?: string;
}
