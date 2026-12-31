// Opens and closes the navigation menu on small screens.
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  button.addEventListener('click', () => {
    button.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
  });
});
