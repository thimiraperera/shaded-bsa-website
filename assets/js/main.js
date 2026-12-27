// Website behaviour: menu, carousels, tabs, contact form, scroll effects

const lessMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;


// Menu button (tablet and mobile)
const menu = document.querySelector('.main-menu');
const menuButton = document.querySelector('.menu-button');

const showMenu = (open) => {
  menu.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', open);
};

menuButton.addEventListener('click', () => showMenu(!menu.classList.contains('is-open')));


// Submenus: open on hover with a mouse (see layout.css), on click with touch or keyboard
const opensOnHover = matchMedia('(min-width: 1025px) and (hover: hover)');

const showSubmenu = (item, open) => {
  item.classList.toggle('is-open', open);
  item.querySelector(':scope > [aria-expanded]').setAttribute('aria-expanded', open);
};

const closeSubmenus = (except) => {
  menu.querySelectorAll('.menu-item.is-open').forEach((item) => {
    if (!item.contains(except)) showSubmenu(item, false);
  });
};

menu.addEventListener('click', (event) => {
  const toggle = event.target.closest('[aria-expanded]');
  const isMouseClick = event.detail > 0 && opensOnHover.matches;
  if (!toggle || isMouseClick) return;
  closeSubmenus(toggle);
  const item = toggle.parentElement;
  showSubmenu(item, !item.classList.contains('is-open'));
});

menu.addEventListener('focusout', (event) => {
  if (opensOnHover.matches) closeSubmenus(event.relatedTarget);
});

document.addEventListener('click', (event) => {
  if (event.target.closest('.site-header')) return;
  closeSubmenus();
  showMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  closeSubmenus();
  showMenu(false);
});


// Carousels: arrows, swipe and optional autoplay (data-autoplay="5000")
document.querySelectorAll('.carousel').forEach((carousel) => {
  const track = carousel.querySelector('.carousel-track');

  const move = (direction) => {
    const slideWidth = track.firstElementChild.offsetWidth + parseFloat(getComputedStyle(track).columnGap);
    const end = track.scrollWidth - track.clientWidth;
    let left = track.scrollLeft + direction * slideWidth;
    if (left > end + 5) left = 0;
    if (left < -5) left = end;
    track.scrollTo({ left, behavior: lessMotion ? 'auto' : 'smooth' });
  };

  carousel.querySelector('.carousel-previous').addEventListener('click', () => move(-1));
  carousel.querySelector('.carousel-next').addEventListener('click', () => move(1));

  const delay = Number(carousel.dataset.autoplay);
  if (!delay || lessMotion) return;

  const timer = setInterval(() => {
    if (!carousel.matches(':hover') && !document.hidden) move(1);
  }, delay);

  // Stop for good once the visitor takes over
  ['click', 'touchstart', 'focusin'].forEach((action) => {
    carousel.addEventListener(action, () => clearInterval(timer), { passive: true });
  });
});


// Reviews: "Read more" shows only when the text is cut off
document.querySelectorAll('.review-card').forEach((card) => {
  const text = card.querySelector('.review-text');
  const button = card.querySelector('.review-more');

  new ResizeObserver(() => {
    if (!text.classList.contains('is-open')) button.hidden = text.scrollHeight <= text.clientHeight + 2;
  }).observe(text);

  button.addEventListener('click', () => {
    const open = text.classList.toggle('is-open');
    button.textContent = open ? 'Show less' : 'Read more';
  });
});


// Tabs
document.querySelectorAll('.tabs').forEach((tabs) => {
  const buttons = [...tabs.querySelectorAll('[role="tab"]')];

  const showTab = (chosen) => {
    buttons.forEach((button) => {
      const active = button === chosen;
      button.setAttribute('aria-selected', active);
      button.tabIndex = active ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
    });
  };

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => showTab(button));
    button.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      const next = buttons[(index + step + buttons.length) % buttons.length];
      showTab(next);
      next.focus();
    });
  });

  showTab(buttons[0]);
});


// Contact form: opens the visitor's email app with the details filled in.
// To use a form service later, change the form's action in the HTML
// and the browser will send the form there instead.
document.querySelectorAll('.contact-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    if (!form.action.startsWith('mailto:')) return;
    event.preventDefault();

    const details = [...form.querySelectorAll('input')]
      .filter((input) => input.value.trim())
      .map((input) => `${input.labels[0].textContent}: ${input.value.trim()}`)
      .join('\r\n');

    const subject = encodeURIComponent('Website enquiry');
    const body = encodeURIComponent(`Page: ${document.title}\r\n\r\n${details}`);
    location.href = `${form.action}?subject=${subject}&body=${body}`;

    form.querySelector('.form-message').textContent =
      'Your email app should open now. Please press send there to finish. If nothing opens, call us on 0429 595 778.';
  });
});


// Items below the screen rise into place while scrolling
if (!lessMotion) {
  const watcher = new IntersectionObserver((items) => {
    items.filter((item) => item.isIntersecting).forEach(({ target }) => {
      target.classList.replace('is-waiting', 'is-showing');
      watcher.unobserve(target);
    });
  }, { rootMargin: '0px 0px -60px' });

  document.querySelectorAll('.reveal').forEach((item) => {
    if (item.getBoundingClientRect().top < innerHeight) return;
    item.classList.add('is-waiting');
    watcher.observe(item);
  });
}


// Back to top button
const backToTop = document.querySelector('.back-to-top');

backToTop.addEventListener('click', () => scrollTo({ top: 0 }));

addEventListener('scroll', () => {
  backToTop.classList.toggle('is-visible', scrollY > 400);
}, { passive: true });
