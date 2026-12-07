// Keep all paper content readable with JavaScript disabled.
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) document.title = `PAUA-Net | ${id === 'top' ? 'AAAI-27' : id[0].toUpperCase() + id.slice(1)}`;
  });
});
