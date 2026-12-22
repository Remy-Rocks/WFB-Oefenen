const toggleBtn = document.getElementById('navToggle');
const navBar = document.getElementById('nav-items');

navBar.setAttribute('hidden','');

toggleBtn.addEventListener('click', () => {
    const isHidden = navBar.hasAttribute('hidden');

    if (isHidden) {
        navBar.removeAttribute('hidden');
        toggleBtn.setAttribute('aria-expanded', 'true');
        toggleBtn.textContent = '☰ Close menu';
    } else {
        navBar.setAttribute('hidden', '');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.textContent = '☰ Open menu';
    }
});