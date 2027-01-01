const COLORS = ['#eedcb4', '#bccba6', '#d3c3ae', '#e5bd8e', '#abc3b8', '#e2b6a2'];

export function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 40; i++) {
    const d = document.createElement('i');
    d.className = 'conf';
    d.style.left = Math.random() * 100 + 'vw';
    d.style.background = COLORS[i % 6];
    d.style.animationDuration = 1.2 + Math.random() * 1.2 + 's';
    document.body.append(d);
    setTimeout(() => d.remove(), 2600);
  }
}
