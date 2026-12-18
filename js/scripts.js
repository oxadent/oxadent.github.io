/*!
* Start Bootstrap - Agency v7.0.12 (https://startbootstrap.com/theme/agency)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-agency/blob/master/LICENSE)
*/

window.addEventListener('DOMContentLoaded', () => {
    const mainNav = document.getElementById('mainNav');
    if (!mainNav) return;

    const navbarToggler = mainNav.querySelector('.navbar-toggler');
    const navbarResponsive = document.getElementById('navbarResponsive');

    // Preserve the original Agency navbar behavior.
    function navbarShrink() {
        mainNav.classList.toggle('navbar-shrink', window.scrollY !== 0);
    }

    navbarShrink();
    document.addEventListener('scroll', navbarShrink, { passive: true });

    new bootstrap.ScrollSpy(document.body, {
        target: '#mainNav',
        rootMargin: '0px 0px -40%'
    });

    if (!navbarToggler || !navbarResponsive) return;

    function closeMobileNavbar() {
        if (getComputedStyle(navbarToggler).display === 'none') return;

        // Bootstrap ignores hide() during a collapse transition.
        // If the menu is still opening, wait for it to finish.
        if (navbarResponsive.classList.contains('collapsing')) {
            if (navbarToggler.getAttribute('aria-expanded') === 'true') {
                navbarResponsive.addEventListener(
                    'shown.bs.collapse', closeMobileNavbar, { once: true }
                );
            }
            return;
        }

        if (navbarResponsive.classList.contains('show')) {
            bootstrap.Collapse.getOrCreateInstance(
                navbarResponsive, { toggle: false }
            ).hide();
        }
    }

    // Delegation also works if translation replaces text nodes.
    mainNav.addEventListener('click', (event) => {
        if (event.target instanceof Element &&
            event.target.closest('#navbarResponsive .nav-link')) {
            closeMobileNavbar();
        }
    });

    // Run after the widget's own handler, not during its selection event.
    let closeTimer;
    function scheduleClose() {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(closeMobileNavbar, 0);
    }

    function handleLanguageSelection(event) {
        if (event.target instanceof HTMLSelectElement &&
            event.target.matches('#oxadentLanguageSelector select') &&
            event.target.value) {
            scheduleClose();
        }
    }

    // Capture at window level, including dynamically inserted selects.
    window.addEventListener('input', handleLanguageSelection, true);
    window.addEventListener('change', handleLanguageSelection, true);

    // The live GTranslate widget updates <html lang> when it translates.
    // This is a fallback if the widget does not emit a native change event.
    let lastLanguage = document.documentElement.lang;
    new MutationObserver(() => {
        const language = document.documentElement.lang;
        if (language !== lastLanguage) {
            lastLanguage = language;
            scheduleClose();
        }
    }).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['lang']
    });
});
