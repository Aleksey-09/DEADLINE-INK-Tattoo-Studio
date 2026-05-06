 const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const isOpen = item.classList.contains('open');

    // закрываем все
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('open');
    });

    // если не был открыт — открываем
    if (!isOpen) item.classList.add('open');
  });
});