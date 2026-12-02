const WHATSAPP = "12097559199"; // <-- change to YOUR number (country code, no + or spaces)

// Nav scroll + mobile menu
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20));
burger.addEventListener('click', () => menu.classList.toggle('show'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('show')));

// FAQ accordion
document.querySelectorAll('.q button').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const ans = item.querySelector('.a');
    const open = item.classList.contains('open');
    document.querySelectorAll('.q').forEach(q => { q.classList.remove('open'); q.querySelector('.a').style.maxHeight = null; });
    if (!open) { item.classList.add('open'); ans.style.maxHeight = ans.scrollHeight + 'px'; }
  });
});

// Buy buttons -> WhatsApp with pre-filled message
document.querySelectorAll('.buy').forEach(b => {
  b.addEventListener('click', () => {
    const card = b.closest('.plan');
    const plan = card.querySelector('h3').textContent;
    const price = card.querySelector('.price').textContent.trim();
    const dev = card.querySelector('.dev-sel').value;
    const msg = `Hi! I'd like the ${plan} plan (${dev} device${dev>1?'s':''}) at ${price}. Can we start with the free trial?`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
  });
});

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
