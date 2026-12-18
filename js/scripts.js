/*!
* Start Bootstrap - Agency v7.0.12
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT
*/
//
// Scripts
//

window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');

        if (!navbarCollapsible) {
            return;
        }

        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink');
        } else {
            navbarCollapsible.classList.add('navbar-shrink');
        }
    };

    // Shrink the navbar
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Activate Bootstrap ScrollSpy
    const mainNav = document.body.querySelector('#mainNav');

    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    }

    // ==========================================
    // OXA DENT - RESPONSIVE NAVIGATION
    // ==========================================

    const navbarToggler = document.querySelector(
        '#mainNav .navbar-toggler'
    );

    const navbarResponsive = document.getElementById(
        'navbarResponsive'
    );

    // Shared function to close mobile navigation
    function closeMobileNavbar() {

        if (!navbarToggler || !navbarResponsive) {
            return;
        }

        // Do not collapse desktop navigation
        if (window.getComputedStyle(navbarToggler).display === 'none') {
            return;
        }

        // Close only if currently open
        if (navbarResponsive.classList.contains('show')) {

            const collapse = bootstrap.Collapse.getOrCreateInstance(
                navbarResponsive,
                {
                    toggle: false
                }
            );

            collapse.hide();
        }
    }

    // Close mobile navigation when a nav link is clicked
    const responsiveNavItems = document.querySelectorAll(
        '#navbarResponsive .nav-link'
    );

    responsiveNavItems.forEach(function (responsiveNavItem) {

        responsiveNavItem.addEventListener('click', function () {
            closeMobileNavbar();
        });

    });

    // ==========================================
    // OXA DENT - GTRANSLATE LANGUAGE SELECTION
    // ==========================================

    document.addEventListener('change', function (event) {

        const target = event.target;

        if (!(target instanceof Element)) {
            return;
        }

        // Detect the dynamically generated language dropdown
        if (target.matches('.gtranslate_wrapper select')) {

            closeMobileNavbar();

        }

    }, true);

});
