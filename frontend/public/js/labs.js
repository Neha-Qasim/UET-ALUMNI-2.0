$(function () {
    $('ul.nav li.dropdown').hover(function () {
        $(this).find('.dropdown-menu').fadeIn(10);
    }, function () {
        $(this).find('.dropdown-menu').fadeOut(10);
    });
});