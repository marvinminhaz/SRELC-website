document.addEventListener('DOMContentLoaded', () => {
  // --- 1. MOBILE NAVIGATION ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  const closeMenu = () => {
    navLinks.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a, button').forEach(item => {
    item.addEventListener('click', closeMenu);
  });

  // --- 2. MEMBERSHIP ENQUIRY MODAL ---
  const modal = document.getElementById('enquiry-modal');
  const form = document.getElementById('enquiry-form');
  const roleSelect = document.getElementById('role-select');
  const statusMsg = document.getElementById('form-status');

  // Open modal from any button with [data-open-modal]
  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.role) roleSelect.value = btn.dataset.role;
      statusMsg.hidden = true;
      modal.showModal();
    });
  });

  // Close on X button or clicking the dimmed backdrop
  modal.querySelector('.close-btn').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });

  // Handle form submission (ready to wire to Formspree, Web3Forms, or an API)
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(form));
    console.log('Enquiry submitted:', payload); // Inspect in DevTools

    statusMsg.textContent = `Thank you, ${payload.name}. We've recorded your ${payload.role} enquiry.`;
    statusMsg.hidden = false;
    form.reset();
  });
});
