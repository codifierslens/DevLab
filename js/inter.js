// main.js - custom scripts for DevLab
// requires jQuery and bootstrap bundle

$(function() {
  // update year in footers
  const year = new Date().getFullYear();
  $('#currentYear, #yearFooter2, #yearFooter3, #yearFooter4, #yearFooter5').text(year);

  // Smooth scrolling for in-page links (if any)
  $('a[href^="#"]').on('click', function(e) {
    const target = $(this).attr('href');
    if (target.length > 1) {
      e.preventDefault();
      const $el = $(target);
      if ($el.length) {
        $('html,body').animate({ scrollTop: $el.offset().top - 72 }, 500);
      }
    }
  });

  // reveal fade-up elements on scroll
  function revealOnScroll() {
    $('.fade-up').each(function() {
      const top = $(this).offset().top;
      const scroll = $(window).scrollTop() + $(window).height();
      if (scroll > top + 30) {
        $(this).addClass('show');
      }
    });
  }
  revealOnScroll();
  $(window).on('scroll', revealOnScroll);

  // contact form validation + UX
  $('#contactForm').on('submit', function(evt) {
    evt.preventDefault();
    const form = this;
    let valid = true;

    // simple validation
    $(form).find('[required]').each(function() {
      if (!$(this).val() || $(this).val().trim() === '') {
        valid = false;
        $(this).addClass('is-invalid');
      } else {
        $(this).removeClass('is-invalid');
      }
    });

    // email pattern
    const email = $('#email').val();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      valid = false;
      $('#email').addClass('is-invalid');
    } else {
      $('#email').removeClass('is-invalid');
    }

    if (!valid) {
      $('#formAlert').removeClass('d-none').addClass('alert alert-danger').text('Please fix the errors above.');
      return;
    }

    // simulate send (client-side only)
    $('#formAlert').removeClass('d-none alert-danger').addClass('alert alert-success').text('Thanks! Your message was sent. We will get back to you shortly.');

    // Optionally clear form
    form.reset();

    // In a real site, perform AJAX POST to your server here.
  });

  // remove is-invalid on input
  $('[required]').on('input change', function() {
    if ($(this).val().trim() !== '') $(this).removeClass('is-invalid');
  });

  // small accessibility-friendly: close any open modal on ESC (bootstrap handles this).
});

 document.getElementById("year").textContent = new Date().getFullYear();
