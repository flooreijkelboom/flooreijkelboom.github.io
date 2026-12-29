import papers from './papers.json' with { type: 'json' };

function publication({ title, url, venue, authors, status, equalContribution = [], equalAdvising = [], contributionNote = 'Equal contribution' }) {
  const byline = authors.map(name => {
    const author = name === 'Floor Eijkelboom' ? `<strong>${name}</strong>` : name;
    const contribution = equalContribution.includes(name) ? `<sup title="${contributionNote}">*</sup>` : '';
    const advising = equalAdvising.includes(name) ? '<sup title="Equal advising">†</sup>' : '';
    return author + contribution + advising;
  }).join(', ');
  return `<article class="cv-entry publication">
    <div class="entry-heading">
      <h3><a href="${url}">${title}</a></h3>
      <span class="date">${venue}${status === 'Workshop' ? `<small>${status}</small>` : ''}</span>
    </div>
    <p class="byline">${byline}</p>
  </article>`;
}

const cv = [
  ['Experience', [
    ['Prometheus', 'Nov 2026 – present', 'Member of Technical Staff · London', 'https://www.prometheus.ai/',
      'I work on foundation models for physics and engineering.'],
    ['CuspAI', 'Mar – Aug 2026', 'Research intern', 'https://www.cusp.ai/',
      'I worked on joint foundation models for text and materials.'],
    ['QUVA Lab', 'Jul – Sep 2022', 'Research intern · Qualcomm and the University of Amsterdam', '',
      'I worked on steerable equivariant transformers.']
  ]],
  ['Education', [
    ['University of Amsterdam', 'Sep 2023 – present', 'PhD candidate in Artificial Intelligence', '', 'I developed variational flow matching, which extends flow matching to discrete data such as text and molecules. The method now underpins continuous diffusion and flow models for text. My supervisors are <a href="https://jwvdm.github.io/">Jan-Willem van de Meent</a> and <a href="https://amlab.science.uva.nl/people/MaxWelling/">Max Welling</a>.'],
    ['University of Amsterdam', '2021–2023', 'MSc in Artificial Intelligence · Cum laude, honours', '',
      'My thesis explored the role of topology in graph neural networks. I also built <a href="https://www.math4.ai/">Math4AI</a>, a math resource for students getting started in AI research.'],
    ['Utrecht University', '2018–2021', 'BSc in Artificial Intelligence · Cum laude, honours', '',
      'I specialized in computer science and minored in mathematics. I also chaired the AI curriculum committee for two years.']
  ]],
  ['Awards', [
    ['Google PhD Fellowship', '2026', 'Machine Learning and ML Foundations', 'https://blog.google/company-news/outreach-and-initiatives/google-org/phd-fellows-2026/']
  ]]
];

export function profilePages(scholar) {
  const section = (name, body, note = '') => `<section class="section-grid"><div class="section-label"><h2 class="section-title">${name}</h2>${note}</div><div>${body}</div></section>`;
  const resume = cv.map(([name, rows]) => section(name, rows.map(([title, dates, role, link, note]) =>
    `<article class="cv-entry">
      <div class="entry-heading"><h3>${link ? `<a href="${link}">${title}</a>` : title}</h3>${dates ? `<span class="date">${dates}</span>` : ''}</div>
      ${role ? `<p>${role}</p>` : ''}${note ? `<p class="note">${note}</p>` : ''}
    </article>`).join('\n'))).join('\n');

  const published = papers.filter(p => p.status !== 'Preprint');
  const preprints = papers.filter(p => p.status === 'Preprint');
  const publications = section('Publications', `
    ${published.map(publication).join('\n')}
    <h3 class="preprints">Preprints</h3>
    ${preprints.map(publication).join('\n')}
    <a class="scholar-link" href="${scholar}">Google Scholar ↗</a>`, `<p class="contribution-note"><span><sup>*</sup> Equal contribution</span><span><sup>†</sup> Equal advising</span></p>`);

  return [
    ['resume', 'Résumé', 'Experience, education, awards and publications.', `
      <div class="page-heading"><h1>Résumé</h1>
      <div class="cv-downloads"><a href="https://www.linkedin.com/in/flooreijkelboom/">LinkedIn ↗</a><button type="button" class="print-cv" onclick="window.print()">Print or save PDF</button></div></div>
      ${resume}
      ${publications}`]
  ];
}
