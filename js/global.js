/**
 * @file
 * Global utilities.
 *
 */



// USAJOBS view - Open to Public Rewrite
(function ($) {
  $(document).ready(function () {

// For table column Open to the public, rewrite values Yes and No
    const rx = /\bpublic\b/
    document.querySelectorAll("td.views-field.views-field-field-usajobs-hiring-path").forEach(el => {
      el.textContent = rx.test(el.textContent) ? "Yes" : "No"
    })

  });
})(jQuery);

(function ($) {
  $(document).ready(function () {
// For select filter Location, add placeholder text
    $('#edit-field-usajobs-locations-value').attr('placeholder','Spell out city and/or state');

  });
})(jQuery);


// Slick Carousel multi image slider
(function ($) {
  $(document).ready(function () {

    $('.multiple-items').slick({
      variableWidth: true,
      infinite: false,
      rtl: false,
      initialSlide: 0,
      autoplay: false,
      draggable: false,
      autoplaySpeed: 6000,
      variableWidth: false,
      centerMode: false,
      centerPadding: '0px',
      slidesToShow: 3,
      slidesToScroll: 3,
      dots: false,
      arrows: true,
      responsive: [
        {
          breakpoint: 680,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 2,
            rows: 1
          }
        }
      ],
    });

  });
})(jQuery);

// News content type - relocate the node title view
(function ($) {
  $(document).ready(function () {
    if ($('.node--type-news').length > 0) {
      $(".news-content-type-node").insertBefore(".field--name-body");
     // relocate the date field
      $( ".field--name-field-date-news" ).insertBefore(".field--name-body");
    }
  });
})(jQuery);

// News content type - hide the news node title
(function ($) {
  $(document).ready(function () {

    if ($('.node--type-news').length > 0) {
      $('.field--name-title').hide();
    }
  });
})(jQuery);

// secondary menu replace logout login link text
(function ($) {
  $(document).ready(function () {

    $(".nav-link--user-logout").text(function () {
      return $(this).text().replace("Log out", "HC Employee Logout");
    });

    $(".nav-link--user-login").text(function () {
      return $(this).text().replace("Log in", "HC Employee Login");
    });

  });
})(jQuery);

// Add to Cal module overrides for the Event node
// Alter the add to cal button
// https://www.drupal.org/project/addtocal
// Works together with javascript SASS - /sass/custom.scss
// Swap the main Add to calendar wrapper with the ul list links
(function ($) {
  $(document).ready(function () {
    if ($('.node--type-event').length > 0) {
// Create variables from the div wrappers
      div1 = $('.addtocal-container');
      div2 = $('ul.addtocal-links');
// Clone the div wrappers.
      tdiv1 = div1.clone();
      tdiv2 = div2.clone();
// Swap the divs
      div1.replaceWith(tdiv2);
      div2.replaceWith(tdiv1);
    }
  });
})(jQuery);

// Add to Cal module overrides
// Replace the text iCal / MS Outlook with Add to Outlook
(function ($) {
  $(document).ready(function () {
    if ($('.node--type-event').length > 0) {
      $('.addtocal-link > a').text('Add To Outlook');
    }
  });
})(jQuery);
