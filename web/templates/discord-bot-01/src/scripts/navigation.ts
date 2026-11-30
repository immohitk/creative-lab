
export {};

const menuToggle = document.querySelector<HTMLButtonElement>(
  '[data-menu-toggle]'
);

const navElement = document.querySelector<HTMLElement>(
  '[data-navigation]'
);

if (menuToggle && navElement) {
  // Stable references for use inside event handlers.
  const toggleButton: HTMLButtonElement = menuToggle;
  const nav: HTMLElement = navElement;

  const navigationLinks =
    nav.querySelectorAll<HTMLAnchorElement>('a');

  const desktopMediaQuery = window.matchMedia(
    '(min-width: 48.0625rem)'
  );

  function openMenu(): void {
    nav.dataset.open = 'true';
    toggleButton.setAttribute('aria-expanded', 'true');
    toggleButton.setAttribute('aria-label', 'Close navigation menu');
  }

  function closeMenu(): void {
    delete nav.dataset.open;
    toggleButton.setAttribute('aria-expanded', 'false');
    toggleButton.setAttribute('aria-label', 'Open navigation menu');
  }

  function toggleMenu(): void {
    const isOpen =
      toggleButton.getAttribute('aria-expanded') === 'true';

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  toggleButton.addEventListener('click', toggleMenu);

  navigationLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event: KeyboardEvent) => {
    if (
      event.key === 'Escape' &&
      toggleButton.getAttribute('aria-expanded') === 'true'
    ) {
      closeMenu();
      toggleButton.focus();
    }
  });

  document.addEventListener('click', (event: MouseEvent) => {
    if (
      event.target instanceof Node &&
      !toggleButton.contains(event.target) &&
      !nav.contains(event.target)
    ) {
      closeMenu();
    }
  });

  desktopMediaQuery.addEventListener('change', (event) => {
    if (event.matches) {
      closeMenu();
    }
  });
}
