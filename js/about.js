// about.js

async function initAbout() {
  const params = new URLSearchParams(location.search);
  const section = params.get('section') || 'bio';
  const content = document.getElementById('aboutContent');

  if (section === 'cv') {
    document.title = 'CV — Kate Snow';
    content.innerHTML = `
      <h1>CV</h1>
      <p><a href="content/about/cv.pdf" download class="cv-download">Download CV (PDF)</a></p>
      <iframe src="content/about/cv.pdf" class="cv-embed" title="Kate Snow CV"></iframe>
    `;
    return;
  }

  const fileMap = {
    bio: 'content/about/bio.md',
    statement: 'content/about/statement.md'
  };

  const file = fileMap[section] || fileMap['bio'];
  const md = await fetch(file).then(r => r.text());
  content.innerHTML = marked.parse(md);

  const titleMap = { bio: 'Bio', statement: 'Artist Statement' };
  document.title = (titleMap[section] || 'About') + ' — Kate Snow';
}

initAbout();
