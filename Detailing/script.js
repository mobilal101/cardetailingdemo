document.addEventListener("DOMContentLoaded", () => {
    // 1. Accessibility: Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 2. Fade-in Intersection Observer
    if (!prefersReducedMotion) {
        const observerOptions = {
            root: null,
            rootMargin: "0px",
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    // We don't unobserve to allow it to fade out and in again, or you can uncomment below to run once
                    // observer.unobserve(entry.target); 
                }
            });
        }, observerOptions);

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });
    } else {
        // If reduced motion is preferred, immediately make all elements visible
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            el.classList.add("visible");
        });
    }

    // 3. Before/After Interactive Slider Logic
    const container = document.querySelector('.before-after-container');
    const beforeImage = document.querySelector('.ba-before');
    const slider = document.querySelector('.ba-slider');

    if (container && slider && beforeImage) {
        let isDragging = false;

        const setSliderPos = (e) => {
            const rect = container.getBoundingClientRect();
            // Get mouse position or touch position
            const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
            
            // Constrain percentage within bounds
            const width = rect.width;
            let percent = (x / width) * 100;
            if (percent < 0) percent = 0;
            if (percent > 100) percent = 100;

            beforeImage.style.width = `${percent}%`;
            slider.style.left = `${percent}%`;
        };

        // Mouse Events
        slider.addEventListener('mousedown', () => isDragging = true);
        window.addEventListener('mouseup', () => isDragging = false);
        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            setSliderPos(e);
        });

        // Touch Events
        slider.addEventListener('touchstart', () => isDragging = true, {passive: true});
        window.addEventListener('touchend', () => isDragging = false);
        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            // prevent default scrolling when dragging
            e.preventDefault(); 
            setSliderPos(e);
        }, {passive: false});
    }

    // 4. FAQ Accordion Logic
    const faqs = document.querySelectorAll('.faq-btn');
    faqs.forEach(faq => {
        faq.addEventListener('click', function() {
            this.classList.toggle('active');
            const content = this.nextElementSibling;
            if (content.style.maxHeight) {
                // close it
                content.style.maxHeight = null;
            } else {
                // open it
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
});
