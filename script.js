const modal = document.querySelector('#modal');
document.querySelectorAll('.open-form').forEach(button => button.addEventListener('click', () => modal.showModal()));
document.querySelector('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });

const routes = {
  speak: ['Говорить без внутреннего переводчика.', 'Разговорный клуб, быстрые реакции и ситуации из обычной жизни — чтобы английский перестал быть «предметом».', '2 × 75 мин / неделя'],
  exam: ['Сдать экзамен и не выгореть.', 'Собираем понятный план, разбираем реальные форматы и тренируем стратегию, а не зубрёжку.', '3 × 75 мин / неделя'],
  work: ['Работать на языке, а не рядом с ним.', 'Питчи, письма, созвоны и словарь вашей сферы. Ровно то, что пригодится в ближайший понедельник.', '2 × 90 мин / неделя']
};
const title = document.querySelector('#route-title'), copy = document.querySelector('#route-copy'), time = document.querySelector('#route-time');
document.querySelectorAll('.mode-card').forEach(card => card.addEventListener('click', () => {
  document.querySelectorAll('.mode-card').forEach(item => item.classList.remove('active'));
  card.classList.add('active'); const [newTitle, newCopy, newTime] = routes[card.dataset.mode];
  const update = () => { title.textContent = newTitle; copy.textContent = newCopy; time.textContent = newTime; };
  if (document.startViewTransition) document.startViewTransition(update); else update();
}));

const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(node => observer.observe(node));

const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', e => { glow.style.left = `${e.clientX}px`; glow.style.top = `${e.clientY}px`; });
document.querySelectorAll('[data-tilt]').forEach(card => card.addEventListener('pointermove', e => {
  const r = card.getBoundingClientRect(), x = (e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
  card.style.transform = `rotate(${2 + x * 2}deg) perspective(800px) rotateX(${-y*3}deg) rotateY(${x*3}deg)`;
}));
document.querySelectorAll('[data-tilt]').forEach(card => card.addEventListener('pointerleave', () => card.style.transform = 'rotate(2deg)'));

document.querySelector('#lead-form').addEventListener('submit', event => { event.preventDefault(); event.currentTarget.innerHTML = '<p style="font-size:24px;line-height:1.1;margin:15px 0">Есть! В настоящем сайте здесь была бы отправка заявки.</p>'; });
