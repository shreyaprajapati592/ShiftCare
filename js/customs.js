$(document).ready(function () {
  // Function to update the left offset and apply it as a CSS property
  function updateOffset() {
    var leftOffset = $(".header-main").offset().left;
    $(".hero_banner-section ").css("padding-left", leftOffset);
  }
  // Initial offset on document ready
  updateOffset();
  // Update offset on window resize
  $(window).resize(function () {
    updateOffset();
  });
  // Update offset on window load
  $(window).on("load", function () {
    updateOffset();
  });
});

//...Support Providers...

let support = new Swiper(".support-providers-swiper", {
  slidesPerView: 1,
  spaceBetween: 10,
  speed: 400,
  loop: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  breakpoints: {
    800: {
      slidesPerView: 3,
      spaceBetween: 10,
    },
    1300: {
      slidesPerView: 4,
      spaceBetween: 10,
    },
    1500: {
      slidesPerView: 5,
      spaceBetween: 10,
    },
  },
});

// ...Badges of Excellence...

let badges = new Swiper(".badges-bottom-wrapper", {
  slidesPerView: 1,
  spaceBetween: 10,
  speed: 400,
  loop: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
      breakpoints: {
    600: {
      slidesPerView: 3,
      spaceBetween:20,
    },
    800: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
    1200: {
      slidesPerView: 4,
      spaceBetween: 30,
    },
    1440: {
      slidesPerView: 4,
      spaceBetween: 30,
    },
  }
});

// ...Features...

let feature = new Swiper(".fearture-swiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  navigation: {
    nextEl: ".slider-btn-next",
    prevEl: ".slider-btn-prev",
  },
    breakpoints: {
    600: {
      slidesPerView: 1.5,
      spaceBetween:20,
    },
    800: {
      slidesPerView: 1.5,
      spaceBetween: 20,
    },
    1200: {
      slidesPerView: 2.5,
      spaceBetween: 30,
    },
    1440: {
      slidesPerView: 2.5,
      spaceBetween: 40,
    },
    1600: {
      slidesPerView: 2.8,
      spaceBetween: 40,
    },
     1920: {
      slidesPerView: 3.05,
      spaceBetween: 50,
    },
  },
});

// ...ShiftCare Reviews...

var testomanial = new Swiper(".review-swiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  speed: 400,
  loop:false,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
   breakpoints: {
    600: {
      slidesPerView: 1,
      spaceBetween: 10,
    },
    800: {
      slidesPerView: 2.5,
      spaceBetween: 10,
    },
    1200: {
      slidesPerView: 2.8,
      spaceBetween: 10,
    },
    1440: {
      slidesPerView: 2.8,
      spaceBetween: 10,
    },
    1600: {
      slidesPerView: 3.1,
      spaceBetween: 20,
    },
     1920: {
      slidesPerView: 3.37,
      spaceBetween: 30,
    },
  },
});

$(function () {
  $(".tab-menu a").click(function (e) {
    e.preventDefault();
    let i = $(this).data("tab");

    // Remove active class from all
    $(".tab-menu li, .tab-menu a").removeClass("active");

    // Add active to current
    $(this).addClass("active").parent().addClass("active");

    // Hide all tab content
    $(".tabbing-content").hide();

    // Show only the matching one using attribute selector
    $('.tabbing-content[data-tab-index="' + i + '"]').show();
  });

  // Trigger first tab by default
  $(".tab-menu a").first().click();
});

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.navbar');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
  if (navMenu.classList.contains('active')) {
        document.body.classList.add('no-scroll');
    } else {
        document.body.classList.remove('no-scroll');
    }
 
});

