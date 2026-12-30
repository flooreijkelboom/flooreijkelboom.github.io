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

const phdDescription = 'I developed variational flow matching, which extends flow matching to discrete data such as text and molecules. The method has since been adopted in continuous diffusion and flow models for language. My supervisors are <a href="https://jwvdm.github.io/">Jan-Willem van de Meent</a> and <a href="https://amlab.science.uva.nl/people/MaxWelling/">Max Welling</a>.';

const cv = [
  ['Experience &amp; Education', [
    ['flame', 'Member of Technical Staff', 'Nov 2026 – present', '<a href="https://www.prometheus.ai/">Prometheus</a> · London&nbsp;(UK)',
      'I work on foundation models for physics and engineering.'],
    ['uva', 'PhD Candidate in Artificial Intelligence', 'Sep 2023 – present', 'University of Amsterdam · Amsterdam&nbsp;(NL)',
      phdDescription, [
        ['cusp', 'Research Intern', 'Mar – Aug 2026', '<a href="https://www.cusp.ai/">CuspAI</a> · Cambridge&nbsp;(UK) &amp; Amsterdam&nbsp;(NL)',
          'I worked on joint foundation models for text and materials.'],
        ['aims', 'Visiting Lecturer', 'March 2025', '<a href="https://ai.aims.ac.za/courses-2024-5">African Institute for Mathematical Sciences (AIMS)</a> · Cape&nbsp;Town&nbsp;(SA)',
          '<a href="https://jwvdm.github.io/">Jan-Willem van de Meent</a> and I taught <em>Deep Generative Models and Generative AI</em> in the AI for Science master’s programme. We covered the full course in about a month of daily classes.']
      ]],
    ['uva', 'MSc in Artificial Intelligence (Cum Laude, Honors)', '2021–2023', 'University of Amsterdam · Amsterdam&nbsp;(NL)',
      'I worked on geometric and topological deep learning with <a href="https://www.uva.nl/en/profile/e.j.bekkers">Erik Bekkers</a>&nbsp;(UvA), <a href="https://francescodgv.github.io/">Francesco Di Giovanni</a>&nbsp;(Oxford), and <a href="https://www.cs.ox.ac.uk/people/michael.bronstein/">Michael Bronstein</a>&nbsp;(Oxford). I also built <a href="https://www.math4.ai/">Math4AI</a>, a math resource for students getting started in AI research.', [
        ['quva', 'Research Intern', 'Jul – Sep 2022', 'QUVA Lab · Amsterdam&nbsp;(NL)',
          'I worked with <a href="https://amlab.science.uva.nl/people/GabrieleCesa/">Gabriele Cesa</a> on steerable equivariant transformers at QUVA, a joint lab of Qualcomm and the University of Amsterdam.']
      ]],
    ['uu', 'BSc in Artificial Intelligence (Cum Laude, Honors)', '2018–2021', 'Utrecht University · Utrecht&nbsp;(NL)',
      'For my thesis, I studied sparse low-rank matrix decomposition for causal models under the supervision of Dr&nbsp;<a href="https://www.uu.nl/staff/MOmmen">Thijs van Ommen</a>&nbsp;(UU). I specialized in computer science, minored in mathematics, and chaired the AI curriculum committee for two years.', [
        ['math', 'Mathematics Teacher', 'Feb 2019 – May 2021', '<a href="https://www.sslleiden.nl/">Stichting Studiebegeleiding Leiden</a> · Leiden&nbsp;(NL)',
          'I taught mathematics at SSL, preparing secondary school students for their final exams.']
      ]]
  ]],
  ['Awards', [
    ['fellowship', '<a href="https://research.google/programs-and-events/phd-fellowship/recipients/#:~:text=Floor%20Eijkelboom">Google PhD Fellowship</a>', '2026', 'Machine Learning and ML Foundations'],
    ['review', 'Reviewer awards', '', '<span>ICML 2026 Gold Reviewer</span> <span>NeurIPS 2025 Top Reviewer</span>']
  ]]
];

const symbols = {
  quva: '<circle cx="10.9" cy="9.5" r="6.55" stroke-width="2.35"/><path fill="currentColor" stroke="none" d="M14.4 15.6 16 14.5Q19 17.3 21 20.3L18.4 22.2Q16.2 19.2 14.4 15.6ZM6.5 8.8Q6.6 5.9 10.3 4.8Q7.5 6.2 6.5 8.8ZM11.5 14.2Q15 13.2 15.3 10.3Q14.3 13 11.5 14.2Z"/>',
  math: '<path d="M18 7V4H6l7 8-7 8h12v-3" stroke-width="1.8"/>',
  flame: '<path fill="#ea6a35" d="M12 2C14 9 5 10 5 16a7 7 0 0 0 14 0c0-3-1-6-3-8 .2 2-.3 3.4-1.6 4.2C15.5 8 14.8 4.7 12 2Z"/><path fill="#ffd277" d="M12 12c.5 3.4-3 3.9-3 7a3 3 0 1 0 6 0c0-2.2-1.6-5.3-3-7Z"/>',
  fellowship: '<path d="m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v7"/>',
  review: '<circle cx="12" cy="9" r="6.5"/><path d="m9.5 9 1.7 1.7 3.6-3.6M8 14.3 6.5 22l5.5-3 5.5 3-1.5-7.7"/>'
};

function marker(key) {
  const icon = symbols[key]
    ? `<svg viewBox="0 0 24 24" fill="none" stroke="${key === 'flame' ? 'none' : 'currentColor'}" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5">${symbols[key]}</svg>`
    : `<img src="/assets/logos/${key}.${key === 'uu' ? 'jpg' : 'png'}" alt="">`;
  return `<span aria-hidden="true" class="cv-marker marker-${key}">${icon}</span>`;
}

export function profilePages(scholar, email, origin) {
  const section = (name, body, note = '') => `<section class="section-grid"><div class="section-label"><h2 class="section-title">${name}</h2>${note}</div><div>${body}</div></section>`;
  function entry([icon, title, dates, detail, note, roles], timeline, nested = false) {
    const heading = nested ? 'h4' : 'h3';
    const children = roles ? `
      <div class="cv-roles" role="group" aria-label="Roles during my ${title.split(' ')[0]}">
        ${roles.map(role => entry(role, false, true)).join('\n')}
      </div>` : '';
    return `<article class="cv-entry cv-item${timeline ? ' timeline-item' : ''}">
      ${marker(icon)}
      <div class="entry-heading"><${heading}>${title}</${heading}>${dates ? `<span class="date">${dates}</span>` : ''}</div>
      <p class="cv-detail">${detail}</p>${note ? `<p class="note">${note}</p>` : ''}${children}
    </article>`;
  }
  const resume = cv.map(([name, rows]) =>
    section(name, rows.map(row => entry(row, name !== 'Awards')).join('\n'))
  ).join('\n');

  const published = papers.filter(p => p.status !== 'Preprint');
  const preprints = papers.filter(p => p.status === 'Preprint');
  const credits = `<p class="contribution-note"><span><sup>*</sup> Equal contribution</span><span><sup>†</sup> Equal advising</span></p>`;
  const paperList = (heading) => section(heading, published.map(publication).join('\n'), credits)
    + section('Preprints', preprints.map(publication).join('\n'));
  const printHeader = `<div class="print-only print-header">Floor Eijkelboom
    <p><a href="mailto:${email}">${email}</a> · <a href="${origin}/">${new URL(origin).host}</a></p>
  </div>`;

  return [
    ['resume', 'CV', 'Experience, education and awards.', `
      ${printHeader}
      <div class="page-heading"><h1>CV</h1>
        <div class="cv-downloads">
          <a href="/publications/">Publications</a>
          <a href="mailto:${email}">Email</a>
          <a href="https://www.linkedin.com/in/flooreijkelboom/">LinkedIn ↗</a>
          <button type="button" class="print-cv" onclick="window.print()">Print or save PDF</button>
        </div>
      </div>
      ${resume}
      <div class="print-only">${paperList('Publications')}</div>`],
    ['publications', 'Publications', 'Research papers and preprints by Floor Eijkelboom and collaborators.', `
      ${printHeader}
      <div class="page-heading"><h1>Publications</h1>
        <div class="cv-downloads">
          <a href="/resume/">CV</a>
          <a href="${scholar}">Google Scholar ↗</a>
          <a href="mailto:${email}">Email</a>
        </div>
      </div>
      ${paperList('Papers')}`]
  ];
}
