const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
    document.querySelectorAll('.nav-links a').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  });
});

const roles = ['Computer Engineering Student', 'C, C++, Java & Python Coder', 'AWS Cloud Learner'];
let roleIndex = 0;
const typedText = document.getElementById('typedText');
setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  typedText.style.opacity = 0;
  setTimeout(() => {
    typedText.textContent = roles[roleIndex];
    typedText.style.opacity = 1;
  }, 250);
}, 2600);

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
  window.location.href = `mailto:swaralihibare@gmail.com?subject=${subject}&body=${body}`;
});