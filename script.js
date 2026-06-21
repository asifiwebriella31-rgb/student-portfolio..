// ===== CAROUSEL VARIABLES =====
let currentSlideIndex = 0;

// ===== MOVE CAROUSEL FUNCTION =====
function moveCarousel(direction) {
  currentSlideIndex += direction;

  const totalSlides = document.querySelectorAll('.carousel-slide').length;

  if (currentSlideIndex >= totalSlides) {
    currentSlideIndex = 0;
  }
  if (currentSlideIndex < 0) {
    currentSlideIndex = totalSlides - 1;
  }

  updateCarousel();
}

// ===== JUMP TO SPECIFIC SLIDE =====
function currentSlide(index) {
  currentSlideIndex = index;
  updateCarousel();
}

// ===== UPDATE CAROUSEL DISPLAY =====
function updateCarousel() {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.dot');

  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  slides[currentSlideIndex].classList.add('active');
  dots[currentSlideIndex].classList.add('active');
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    moveCarousel(-1);
  } else if (event.key === 'ArrowRight') {
    moveCarousel(1);
  }
});

// ===== HOME PAGE CAROUSEL (INDEX.HTML) =====
let currentIndex = 0;
const items = document.querySelectorAll('.carousel-item');
const indicators = document.querySelectorAll('.indicator');

function showSlide(index) {
  items.forEach(item => item.style.display = 'none');
  indicators.forEach(indicator => indicator.classList.remove('active'));

  if (index >= items.length) currentIndex = 0;
  if (index < 0) currentIndex = items.length - 1;

  items[currentIndex].style.display = 'flex';
  indicators[currentIndex].classList.add('active');
}

document.getElementById('prevBtn')?.addEventListener('click', () => {
  currentIndex--;
  showSlide(currentIndex);
});

document.getElementById('nextBtn')?.addEventListener('click', () => {
  currentIndex++;
  showSlide(currentIndex);
});

indicators.forEach((indicator, index) => {
  indicator.addEventListener('click', () => {
    currentIndex = index;
    showSlide(currentIndex);
  });
});

// Initialize home carousel
if (items.length > 0) {
  showSlide(currentIndex);
}