$("a.nav-link, .btn-hero").on('click', function(e) {
  if (this.hash !== "") {
    e.preventDefault();
    let hash = this.hash;
    $('html, body').animate({
      scrollTop: $(hash).offset().top - 70
    }, 800);
  }
});

$(window).scroll(function() {
  if ($(this).scrollTop() > 300) {
    $('#backToTop').fadeIn();
  } else {
    $('#backToTop').fadeOut();
  }
});

$("#backToTop").click(function() {
  $("html, body").animate({scrollTop: 0}, 800);
  return false;
});

$(window).scroll(function() {
  if ($(this).scrollTop() > 50) {
    $(".navbar").addClass("scrolled");
  } else {
    $(".navbar").removeClass("scrolled");
  }
});

$(window).scroll(function() {
  let scrollPos = $(document).scrollTop() + 100;
  $('.nav-link').each(function() {
    let currLink = $(this);
    let refElement = $(currLink.attr("href"));
    if (refElement.length && refElement.position().top <= scrollPos && refElement.position().top + refElement.height() > scrollPos) {
      $('.nav-link').removeClass("active");
      currLink.addClass("active");
    }
  });
});