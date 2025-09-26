// Toggle like
document.querySelectorAll('.actions .like').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('liked');
    const icon = btn.querySelector('i');
    icon.classList.toggle('fa-regular');
    icon.classList.toggle('fa-solid');
  });
});

// Placeholder no composer
const composer = document.querySelector('.composer-input');
composer.addEventListener('focus', () => {
  if (composer.textContent.trim() === "What's happening?") {
    composer.textContent = "";
  }
});
composer.addEventListener('blur', () => {
  if (composer.textContent.trim() === "") {
    composer.textContent = "What's happening?";
  }
});
