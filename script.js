const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const copyButton = document.getElementById('copy-contract');
copyButton.addEventListener('click', async () => {
  const address = document.getElementById('contract').textContent.trim();
  const message = document.getElementById('copy-message');
  if (!address || address.toLowerCase().includes('add your')) {
    message.textContent = 'Add your real contract address in index.html first.';
    return;
  }
  try {
    await navigator.clipboard.writeText(address);
    message.textContent = 'Contract address copied!';
  } catch {
    message.textContent = 'Please select and copy the contract address manually.';
  }
});