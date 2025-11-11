const swiper = new Swiper('.swiper', {
 
  loop: true,
  slidesPerView: 1,
  spaceBetween: 16,
  breakpoints: {
    480: { slidesPerView: 2 },
    768: { slidesPerView: 3 },
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.carousel-button.next',
    prevEl: '.carousel-button.prev',
  }
});