/**
 * Lotus Bay Restaurant - Main JavaScript
 * =====================================
 */

window.openGalleryPreview = null;

(function() {
    'use strict';

    // DOM Elements
    const preloader = document.getElementById('preloader');
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const navMobile = document.getElementById('nav-mobile');
    const navOverlay = document.getElementById('nav-overlay');
    const navClose = document.getElementById('nav-close');
    const navMobileLinks = document.querySelectorAll('.nav-mobile-link');
    const navDesktopLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('backToTop');
    const sections = document.querySelectorAll('section');

    // Configuration
    const config = {
        scrollOffset: 100,
        headerScrollThreshold: 50,
        animationDelay: 100
    };

    /**
     * Preloader
     */
    function hidePreloader() {
        window.addEventListener('load', function() {
            setTimeout(function() {
                preloader.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 500);
        });
    }

    /**
     * Mobile Navigation
     */
    function initMobileNav() {
        function openNav() {
            navMobile.classList.add('active');
            navOverlay.classList.add('active');
            hamburger.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeNav() {
            navMobile.classList.remove('active');
            navOverlay.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        hamburger.addEventListener('click', function() {
            if (navMobile.classList.contains('active')) {
                closeNav();
            } else {
                openNav();
            }
        });

        navClose.addEventListener('click', closeNav);
        navOverlay.addEventListener('click', closeNav);

        navMobileLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                closeNav();
            });
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMobile.classList.contains('active')) {
                closeNav();
            }
        });
    }

    /**
     * Header Scroll Effect
     */
    function initHeaderScroll() {
        function updateHeader() {
            if (window.scrollY > config.headerScrollThreshold) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        window.addEventListener('scroll', throttle(updateHeader, 10));
        updateHeader();
    }

    /**
     * Active Navigation Link
     */
    function initActiveNav() {
        function updateActiveLink() {
            let current = '';
            
            sections.forEach(function(section) {
                const sectionTop = section.offsetTop - config.scrollOffset;
                const sectionHeight = section.offsetHeight;
                
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navDesktopLinks.forEach(function(link) {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });

            navMobileLinks.forEach(function(link) {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', throttle(updateActiveLink, 100));
        updateActiveLink();
    }

    /**
     * Smooth Scroll for Anchor Links
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            // Skip menu cards - they open lightbox instead
            if (anchor.classList.contains('menu-card')) return;
            
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    /**
     * Back to Top Button
     */
    function initBackToTop() {
        function toggleBackToTop() {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }

        window.addEventListener('scroll', throttle(toggleBackToTop, 100));

        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /**
     * Scroll Animations (Fade In)
     */
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll(
            '.about-content, .menu-card, .gallery-item, .order-card, .contact-card'
        );

        animatedElements.forEach(function(el) {
            el.classList.add('fade-in');
        });

        function checkVisibility() {
            animatedElements.forEach(function(el, index) {
                const rect = el.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                
                if (rect.top < windowHeight * 0.85) {
                    setTimeout(function() {
                        el.classList.add('visible');
                    }, index * config.animationDelay % 400);
                }
            });
        }

        window.addEventListener('scroll', throttle(checkVisibility, 100));
        window.addEventListener('resize', throttle(checkVisibility, 100));
        
        setTimeout(checkVisibility, 100);
    }

    /**
     * Gallery Lightbox with Navigation
     */
    let galleryImages = [];
    let currentImageIndex = 0;
    let galleryIdToIndex = {};

    function initGalleryLightbox() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        // Store gallery images and build id-to-index map
        galleryImages = Array.from(galleryItems).map(function(item, index) {
            const id = item.getAttribute('id');
            if (id) {
                galleryIdToIndex[id] = index;
            }
            const img = item.querySelector('img');
            const overlay = item.querySelector('.gallery-overlay span');
            return {
                src: img ? (img.src || img.getAttribute('src') || '') : '',
                alt: img ? (img.alt || '') : '',
                title: overlay ? overlay.textContent.trim() : ''
            };
        });
        
        galleryItems.forEach(function(item, index) {
            item.style.cursor = 'pointer';
            item.addEventListener('click', function() {
                currentImageIndex = index;
                showLightbox();
            });
        });
        
        // Menu cards: open lightbox directly
        window.openGalleryPreview = function(galleryId) {
            var index = galleryIdToIndex[galleryId];
            if (typeof index === 'number' && index >= 0 && galleryImages[index] && galleryImages[index].src) {
                currentImageIndex = index;
                showLightbox();
                return false;
            }
            return true;
        };
        
        document.querySelectorAll('a.menu-card[href^="#gallery-"]').forEach(function(link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                var targetId = (this.getAttribute('href') || '').replace('#', '');
                if (targetId) {
                    if (window.openGalleryPreview(targetId) === false) {
                        // Lightbox opened
                    } else {
                        var target = document.getElementById(targetId);
                        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }
            });
        });
    }

    function showLightbox() {
        var image = galleryImages[currentImageIndex];
        if (!image || !image.src) return;
        
        var lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        
        var hasPrev = currentImageIndex > 0;
        var hasNext = currentImageIndex < galleryImages.length - 1;
        var title = image.title ? ('<p class="lightbox-title">' + image.title + '</p>') : '';
        
        lightbox.innerHTML = 
            '<div class="lightbox-container">' +
                (hasPrev ? '<button class="lightbox-nav lightbox-prev" aria-label="Previous image">❮</button>' : '<div class="lightbox-nav-spacer"></div>') +
                '<div class="lightbox-content">' +
                    '<button class="lightbox-close" aria-label="Close">&times;</button>' +
                    '<img src="' + image.src + '" alt="' + (image.alt || '') + '" class="lightbox-image">' +
                    title +
                '</div>' +
                (hasNext ? '<button class="lightbox-nav lightbox-next" aria-label="Next image">❯</button>' : '<div class="lightbox-nav-spacer"></div>') +
            '</div>';

        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';

        requestAnimationFrame(function() {
            lightbox.classList.add('active');
        });

        function updateImage() {
            const newImage = galleryImages[currentImageIndex];
            const img = lightbox.querySelector('.lightbox-image');
            const title = lightbox.querySelector('.lightbox-title');
            const container = lightbox.querySelector('.lightbox-container');
            
            // Fade out
            img.classList.add('fade-out');
            
            setTimeout(function() {
                // Update image
                img.src = newImage.src;
                img.alt = newImage.alt;
                
                // Update title
                if (title) {
                    title.textContent = newImage.title || '';
                }
                
                // Update navigation buttons
                const hasPrev = currentImageIndex > 0;
                const hasNext = currentImageIndex < galleryImages.length - 1;
                
                let navHtml = '';
                if (hasPrev) {
                    navHtml += '<button class="lightbox-nav lightbox-prev" aria-label="Previous image">❮</button>';
                } else {
                    navHtml += '<div class="lightbox-nav-spacer"></div>';
                }
                
                navHtml += container.querySelector('.lightbox-content').outerHTML;
                
                if (hasNext) {
                    navHtml += '<button class="lightbox-nav lightbox-next" aria-label="Next image">❯</button>';
                } else {
                    navHtml += '<div class="lightbox-nav-spacer"></div>';
                }
                
                container.innerHTML = navHtml;
                
                // Fade in
                const newImg = lightbox.querySelector('.lightbox-image');
                newImg.classList.remove('fade-out');
                
                // Reattach event listeners
                attachNavigationListeners();
            }, 150);
        }

        function closeLightbox() {
            lightbox.classList.remove('active');
            setTimeout(function() {
                if (document.body.contains(lightbox)) {
                    document.body.removeChild(lightbox);
                }
                document.body.style.overflow = 'auto';
            }, 300);
        }

        function goToPrevious(e) {
            if (e) {
                e.stopPropagation();
                e.preventDefault();
            }
            if (currentImageIndex > 0) {
                currentImageIndex--;
                updateImage();
            }
        }

        function goToNext(e) {
            if (e) {
                e.stopPropagation();
                e.preventDefault();
            }
            if (currentImageIndex < galleryImages.length - 1) {
                currentImageIndex++;
                updateImage();
            }
        }

        function attachNavigationListeners() {
            const closeBtn = lightbox.querySelector('.lightbox-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    closeLightbox();
                });
            }
            
            const prevBtn = lightbox.querySelector('.lightbox-prev');
            const nextBtn = lightbox.querySelector('.lightbox-next');
            
            if (prevBtn) {
                prevBtn.addEventListener('click', goToPrevious);
                prevBtn.addEventListener('touchstart', goToPrevious);
            }
            if (nextBtn) {
                nextBtn.addEventListener('click', goToNext);
                nextBtn.addEventListener('touchstart', goToNext);
            }
        }

        attachNavigationListeners();
        
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        const keydownHandler = function(e) {
            if (e.key === 'Escape') {
                document.removeEventListener('keydown', keydownHandler);
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                goToPrevious();
            } else if (e.key === 'ArrowRight') {
                goToNext();
            }
        };
        
        document.addEventListener('keydown', keydownHandler);
    }

    /**
     * Lazy Loading Images
     */
    function initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const lazyImages = document.querySelectorAll('img[loading="lazy"]');
            
            const imageObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.src;
                        imageObserver.unobserve(img);
                    }
                });
            });

            lazyImages.forEach(function(img) {
                imageObserver.observe(img);
            });
        }
    }

    /**
     * Phone Number Click Tracking
     */
    function initPhoneTracking() {
        document.querySelectorAll('a[href^="tel:"]').forEach(function(link) {
            link.addEventListener('click', function() {
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'click', {
                        'event_category': 'Contact',
                        'event_label': 'Phone Call',
                        'value': this.href
                    });
                }
            });
        });
    }

    /**
     * WhatsApp Link Enhancement
     */
    function initWhatsAppLinks() {
        document.querySelectorAll('a[href*="wa.me"]').forEach(function(link) {
            link.addEventListener('click', function() {
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'click', {
                        'event_category': 'Contact',
                        'event_label': 'WhatsApp',
                        'value': this.href
                    });
                }
            });
        });
    }

    /**
     * Utility Functions
     */
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(function() {
                    inThrottle = false;
                }, limit);
            }
        };
    }

    function debounce(func, wait) {
        let timeout;
        return function() {
            const context = this;
            const args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(function() {
                func.apply(context, args);
            }, wait);
        };
    }

    /**
     * Initialize Application
     */
    function init() {
        hidePreloader();
        initMobileNav();
        initHeaderScroll();
        initActiveNav();
        initSmoothScroll();
        initBackToTop();
        initScrollAnimations();
        initGalleryLightbox();
        initLazyLoading();
        initPhoneTracking();
        initWhatsAppLinks();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
