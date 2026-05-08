/**
 * main.js
 * Scripts principaux du portfolio VAHATR'Art
 * Dépendances : jQuery, Bootstrap, jquery.sticky, jquery.magnific-popup
 */

(function ($) {
    'use strict';

    /* --------------------------------------------------
       PRÉCHARGEMENT
    -------------------------------------------------- */
    $(window).on('load', function () {
        $('.preloader').fadeOut(800);
    });

    /* --------------------------------------------------
       NAVBAR STICKY
    -------------------------------------------------- */
    $(document).ready(function () {
        if (typeof $.fn.sticky !== 'undefined') {
            $('.sticky-wrapper').sticky({ topSpacing: 0 });
        }
    });

    /* --------------------------------------------------
       POPUP IMAGE (Magnific Popup)
    -------------------------------------------------- */
    $(document).ready(function () {
        if (typeof $.fn.magnificPopup !== 'undefined') {
            $('.popup-image').magnificPopup({
                type: 'image',
                removalDelay: 300,
                mainClass: 'mfp-with-zoom',
                gallery: { enabled: true },
                zoom: {
                    enabled: true,
                    duration: 300,
                    easing: 'ease-in-out',
                    opener: function (openerElement) {
                        return openerElement.is('img')
                            ? openerElement
                            : openerElement.find('img');
                    }
                }
            });
        }
    });

    /* --------------------------------------------------
       SCROLL FLUIDE — bouton "Réalisez votre imagination"
    -------------------------------------------------- */
    $(document).ready(function () {
        $('.custom-link').on('click', function (e) {
            var targetId = $(this).attr('href');
            var $target = $(targetId);
            if (!$target.length) return;

            e.preventDefault();
            var navHeight = $('.navbar').outerHeight() + 10;
            $('html, body').animate({
                scrollTop: $target.offset().top - navHeight
            }, 300);
        });
    });

})(window.jQuery);
