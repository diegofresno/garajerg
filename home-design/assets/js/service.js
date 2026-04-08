/* ═══════════════════════════════════════════
   SERVICE PAGE — Gallery & Lightbox
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const closeBtn = lightbox?.querySelector('.lightbox-close');
    const prevBtn = lightbox?.querySelector('.lightbox-prev');
    const nextBtn = lightbox?.querySelector('.lightbox-next');

    if (!galleryItems.length || !lightbox) return;

    let currentIndex = 0;
    const images = Array.from(galleryItems).map(item => {
        const img = item.querySelector('img');
        return {
            src: img.src.replace('-768x1024', ''),  // Load full size
            alt: img.alt
        };
    });

    const openLightbox = (index) => {
        currentIndex = index;
        updateLightbox();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    const updateLightbox = () => {
        lightboxImg.src = images[currentIndex].src;
        lightboxImg.alt = images[currentIndex].alt;
        lightboxCounter.textContent = `${currentIndex + 1} / ${images.length}`;
    };

    const nextImage = () => {
        currentIndex = (currentIndex + 1) % images.length;
        updateLightbox();
    };

    const prevImage = () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateLightbox();
    };

    // Bind gallery clicks
    galleryItems.forEach((item, i) => {
        item.addEventListener('click', () => openLightbox(i));
    });

    // Lightbox controls
    closeBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', nextImage);
    prevBtn.addEventListener('click', prevImage);

    // Close on backdrop click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });

});
