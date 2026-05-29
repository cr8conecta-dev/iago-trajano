document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger-menu');
    const nav = document.querySelector('.main-nav');

    hamburger.addEventListener('click', () => {
        nav.classList.toggle('open');
        hamburger.classList.toggle('open');
    });

    // Observer para animações de entrada
    const revealElements = document.querySelectorAll('.scroll-reveal, .blur-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => {
        observer.observe(el);
    });

    // Carrossel de Nichos
    const nicheCarousel = document.querySelector('.niche-carousel-container');
    if (nicheCarousel) {
        const slidesContainer = nicheCarousel.querySelector('.niche-slides');
        const slides = nicheCarousel.querySelectorAll('.niche-slide');
        const prevButton = nicheCarousel.querySelector('.prev');
        const nextButton = nicheCarousel.querySelector('.next');
        const slidesPerView = 3;
        let currentIndex = 0;

        function updateCarousel() {
            const totalSlides = slides.length;
            if (totalSlides === 0) return;
            const maxIndex = totalSlides - slidesPerView;
            const slideWidth = slides[0].offsetWidth;
            const gap = 24;
            const totalSlideWidth = slideWidth + gap;
            const offset = -currentIndex * totalSlideWidth;

            slidesContainer.style.transform = `translateX(${offset}px)`;
            prevButton.disabled = currentIndex === 0;
            nextButton.disabled = currentIndex >= maxIndex;
        }

        prevButton.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        nextButton.addEventListener('click', () => {
            const maxIndex = slides.length - slidesPerView;
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
            }
        });
        
        if (slides.length > slidesPerView) {
            updateCarousel();
            window.addEventListener('resize', updateCarousel);
        } else {
            prevButton.style.display = 'none';
            nextButton.style.display = 'none';
        }
    }

    // Carrossel de Depoimentos (CORRIGIDO)
    const testimonialCarousel = document.querySelector('.testimonial-carousel-container');
    if (testimonialCarousel) {
        const slidesContainer = testimonialCarousel.querySelector('.testimonial-slides');
        const slides = Array.from(testimonialCarousel.querySelectorAll('.testimonial-slide'));
        const prevButton = testimonialCarousel.querySelector('.prev');
        const nextButton = testimonialCarousel.querySelector('.next');
        const totalSlides = slides.length;
        let currentIndex = 0;

        const originalSrcs = slides.map(slide => {
            const iframe = slide.querySelector('iframe');
            return iframe ? iframe.src : null;
        });

        function stopVideo(slideIndex) {
            const iframe = slides[slideIndex].querySelector('iframe');
            const originalSrc = originalSrcs[slideIndex];
            if (iframe && originalSrc) {
                iframe.src = originalSrc;
            }
        }
        
        function updateTestimonialCarousel() {
            const offset = -currentIndex * 100;
            slidesContainer.style.transform = `translateX(${offset}%)`;

            prevButton.style.display = currentIndex === 0 ? 'none' : 'flex';
            nextButton.style.display = currentIndex >= totalSlides - 1 ? 'none' : 'flex';
        }

        prevButton.addEventListener('click', () => {
            if (currentIndex > 0) {
                stopVideo(currentIndex);
                currentIndex--;
                updateTestimonialCarousel();
            }
        });

        nextButton.addEventListener('click', () => {
            if (currentIndex < totalSlides - 1) {
                stopVideo(currentIndex);
                currentIndex++;
                updateTestimonialCarousel();
            }
        });

        if (totalSlides > 1) {
            updateTestimonialCarousel();
        } else {
            prevButton.style.display = 'none';
            nextButton.style.display = 'none';
        }
        
        window.addEventListener('beforeunload', () => {
            stopVideo(currentIndex);
        });
    }

    // FAQ Interativo
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        if (item.classList.contains('active')) {
            const content = item.querySelector('.faq-content');
            content.style.maxHeight = content.scrollHeight + "px";
             item.querySelector('.faq-icon').textContent = '−';
        }
    });

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const content = item.querySelector('.faq-content');
        const icon = trigger.querySelector('.faq-icon');

        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-content').style.maxHeight = null;
                i.querySelector('.faq-icon').textContent = '+';
            });

            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + "px";
                icon.textContent = '−';
            }
        });
    });

});
