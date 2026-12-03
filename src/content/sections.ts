export interface SectionInfo {
  readonly id: string
  readonly number: string
  readonly name: string
}

export const SECTIONS: readonly SectionInfo[] = [
  { id: 'overview', number: '01', name: 'Overview' },
  { id: 'problem', number: '02', name: 'The problem' },
  { id: 'curved-space', number: '03', name: 'Curved space' },
  { id: 'e2h', number: '04', name: 'Step 1: E2H' },
  { id: 'hhaa', number: '05', name: 'Step 2: HHAA' },
  { id: 'dsgf', number: '06', name: 'Step 3: DSGF' },
  { id: 'training', number: '07', name: 'Training' },
  { id: 'results', number: '08', name: 'Results' },
  { id: 'glossary', number: '09', name: 'Glossary' },
] as const

export const PAPER_CITATION = {
  authors: 'Shanshan Han, Yifan Yuan, Hongyi Wang, Lin Yuan, Xinbo Gao',
  journal: 'IEEE Signal Processing Letters, vol. 33, pp. 2280-2284, 2026',
  doiText: 'DOI: 10.1109/LSP.2026.3696217',
  doiUrl: 'https://doi.org/10.1109/LSP.2026.3696217',
} as const
