// Gallery images data
const galleryImages = [
  "img/gallery/slide-1.png",
  "img/gallery/slide-2.jpg",
  "img/gallery/slide-3.jpg",
  "img/gallery/slide-4.jpg",
];

// Dress code colors data
const dressCodeColors = [
  "#F5F5F0",
  "#D4B8A1",
  "#000000",
  "#808080",
  "#8B6F47",
  "#2C3E50"
];

// Initialize gallery
function initializeGallery() {
  const thumbnailsContainer = document.getElementById('galleryThumbnails');
  const mainImage = document.getElementById('mainGalleryImage');

  // Create thumbnails
  galleryImages.forEach((image, index) => {
    const thumbnail = document.createElement('div');
    thumbnail.className = `gallery-thumbnail ${index === 0 ? 'active' : ''}`;
    thumbnail.innerHTML = `<img src="${image}" alt="Gallery ${index + 1}" />`;
    
    thumbnail.addEventListener('click', () => {
      // Update active state
      document.querySelectorAll('.gallery-thumbnail').forEach(t => {
        t.classList.remove('active');
      });
      thumbnail.classList.add('active');
      
      // Update main image
      mainImage.src = image;
    });

    thumbnailsContainer.appendChild(thumbnail);
  });
}

// Initialize dress code color swatches
function initializeColorSwatches() {
  const swatchesContainer = document.getElementById('colorSwatches');

  dressCodeColors.forEach((color, index) => {
    const swatch = document.createElement('div');
    swatch.className = 'color-swatch';
    swatch.style.backgroundColor = color;
    swatch.setAttribute('aria-label', `Color swatch ${index + 1}`);
    swatchesContainer.appendChild(swatch);
  });
}

// Initialize image slider
function initializeImageSlider() {
  const slider = document.getElementById('imageSlider');
  const sliderForeground = document.getElementById('sliderForeground');
  const sliderHandle = document.getElementById('sliderHandle');
  
  let isSliding = false;
  let sliderPosition = 50;

  const updateSlider = (clientX) => {
    const rect = slider.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    
    sliderPosition = Math.max(0, Math.min(100, percentage));
    
    // Update foreground image clip-path
    sliderForeground.style.clipPath = `inset(0 ${100 - sliderPosition}% 0 0)`;
    
    // Update handle position
    sliderHandle.style.left = `${sliderPosition}%`;
  };

  // Mouse events
  slider.addEventListener('mousedown', () => {
    isSliding = true;
  });

  document.addEventListener('mousemove', (e) => {
    if (isSliding) {
      updateSlider(e.clientX);
    }
  });

  document.addEventListener('mouseup', () => {
    isSliding = false;
  });

  // Touch events
  slider.addEventListener('touchstart', () => {
    isSliding = true;
  });

  document.addEventListener('touchmove', (e) => {
    if (isSliding) {
      updateSlider(e.touches[0].clientX);
    }
  });

  document.addEventListener('touchend', () => {
    isSliding = false;
  });

  // Prevent text selection while sliding
  slider.addEventListener('selectstart', (e) => {
    if (isSliding) {
      e.preventDefault();
    }
  });
}

// Initialize all components when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initializeGallery();
  initializeColorSwatches();
  initializeImageSlider();
});
