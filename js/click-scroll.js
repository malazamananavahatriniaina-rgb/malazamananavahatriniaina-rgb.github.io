/**
 * click-scroll.js
 * Gestion du scroll de navigation par ancres
 */

var sectionArray = [1, 2, 3, 4, 5];

$.each(sectionArray, function (index, value) {

    $(document).scroll(function () {
        var section = $('#section_' + value);
        if (!section.length) return;

        var offsetSection = section.offset().top - 90;
        var docScroll = $(document).scrollTop() + 1;

        if (docScroll >= offsetSection) {
            $('.navbar-nav .nav-item .nav-link').removeClass('active').addClass('inactive');
            $('.navbar-nav .nav-item .nav-link').eq(index).addClass('active').removeClass('inactive');
        }
    });

    $('.click-scroll').eq(index).on('click', function (e) {
        var section = $('#section_' + value);
        if (!section.length) return;

        e.preventDefault();
        $('html, body').animate({
            scrollTop: section.offset().top - 90
        }, 300);
    });

});

$(document).ready(function () {
    $('.navbar-nav .nav-item .nav-link').addClass('inactive');
    $('.navbar-nav .nav-item .nav-link').eq(0).addClass('active').removeClass('inactive');
});
