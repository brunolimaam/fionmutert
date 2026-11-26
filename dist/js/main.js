const films = [
  ['kamera/a-jewish-problem.html', 'A Jewish Problem'],
  ['kamera/ninja.html', 'NINJA MOTHERF*CKING DESTRUCTION'],
  ['kamera/dog.html', 'DOG'],
  ['kamera/lesbian.html', 'Are you still a lesbian?'],
  ['kamera/bad_romance.html', 'Bad Romance'],
  ['kamera/nackte_tiere.html', 'Nackte Tiere'],
  ['kamera/was_wir_wissen.html', 'Was wir wissen'],
];

const root = new URL('../', document.currentScript.src);
const url = (path) => new URL(path, root).href;

document.querySelector('.navbar').innerHTML = `
  <div class="name">
    <a href="${url('index.html')}">Fion Mutert</a>
  </div>
  <div class="dropdown">
    <a href="#" class="dropdown-toggle" data-bs-toggle="dropdown">Kamera</a>
    <ul class="dropdown-menu">
      ${films.map(([path, title]) => `<li><a class="dropdown-item" href="${url(path)}">${title}</a></li>`).join('')}
    </ul>
  </div>`;

// On the Impressum page itself, the footer link leads back to the homepage instead.
const footerLink = location.pathname.endsWith('/impressum.html')
  ? `<a href="${url('index.html')}">Zurück zur Startseite</a>`
  : `<a href="${url('impressum.html')}">Impressum und Datenschutz</a>`;

document.querySelector('footer').innerHTML =
  `&copy; ${new Date().getFullYear()} Fion Mutert. ${footerLink}`;
