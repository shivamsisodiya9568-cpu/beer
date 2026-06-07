/* ============================================ */
/* TA AU DAARU BAAZ BEER SHOP - JAVASCRIPT      */
/* ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* ============================================ */
    /* PRELOADER                                     */
    /* ============================================ */
    const preloader = document.getElementById('preloader');
    const body = document.body;

    window.addEventListener('load', function () {
        setTimeout(function () {
            preloader.classList.add('hidden');
            body.classList.remove('preloader-active');
        }, 2200);
    });

    // Fallback: hide preloader after 4 seconds regardless
    setTimeout(function () {
        preloader.classList.add('hidden');
        body.classList.remove('preloader-active');
    }, 4000);

    body.classList.add('preloader-active');


    /* ============================================ */
    /* NAVBAR SCROLL EFFECT                         */
    /* ============================================ */
    const navbar = document.getElementById('navbar');
    let lastScrollTop = 0;

    function handleNavbarScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScrollTop = scrollTop;
    }

    window.addEventListener('scroll', handleNavbarScroll);


    /* ============================================ */
    /* MOBILE NAVIGATION                            */
    /* ============================================ */
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    mobileToggle.addEventListener('click', function () {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        const expanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', !expanded);
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link, .dropdown-link').forEach(function (link) {
        link.addEventListener('click', function () {
            if (window.innerWidth <= 768) {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // Mobile dropdown toggle
    document.querySelectorAll('.dropdown > .nav-link').forEach(function (link) {
        link.addEventListener('click', function (e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                this.parentElement.classList.toggle('open');
            }
        });
    });

    // Close menu on outside click
    document.addEventListener('click', function (e) {
        if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
        }
    });


    /* ============================================ */
    /* ACTIVE NAV LINK ON SCROLL                    */
    /* ============================================ */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function setActiveNav() {
        const scrollY = window.pageYOffset;

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', setActiveNav);


    /* ============================================ */
    /* SEARCH FUNCTIONALITY                         */
    /* ============================================ */
    const searchToggle = document.getElementById('searchToggle');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    // Product data for search
    const allProducts = [];
    document.querySelectorAll('.product-card, .premium-card').forEach(function (card) {
        const nameEl = card.querySelector('.product-name, h3');
        const catEl = card.querySelector('.product-category');
        const descEl = card.querySelector('.product-desc, .premium-desc');
        const priceEl = card.querySelector('.price-current, .premium-price');
        allProducts.push({
            name: nameEl ? nameEl.textContent.trim() : '',
            category: catEl ? catEl.textContent.trim() : '',
            desc: descEl ? descEl.textContent.trim() : '',
            price: priceEl ? priceEl.textContent.trim() : '',
            card: card
        });
    });

    function openSearch() {
        searchOverlay.classList.add('active');
        setTimeout(function () {
            searchInput.focus();
        }, 300);
    }

    function closeSearch() {
        searchOverlay.classList.remove('active');
        searchInput.value = '';
        searchResults.innerHTML = '';
    }

    searchToggle.addEventListener('click', openSearch);
    searchClose.addEventListener('click', closeSearch);

    searchOverlay.addEventListener('click', function (e) {
        if (e.target === searchOverlay) closeSearch();
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeSearch();
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            openSearch();
        }
    });

    searchInput.addEventListener('input', function () {
        const query = this.value.toLowerCase().trim();
        searchResults.innerHTML = '';

        if (query.length < 2) return;

        const filtered = allProducts.filter(function (p) {
            return p.name.toLowerCase().includes(query) ||
                   p.category.toLowerCase().includes(query) ||
                   p.desc.toLowerCase().includes(query);
        });

        filtered.slice(0, 8).forEach(function (product) {
            const item = document.createElement('div');
            item.style.cssText = 'padding: 12px 16px; background: rgba(255,255,255,0.03); border-radius: 8px; margin-bottom: 8px; cursor: pointer; transition: all 0.2s;';
            item.innerHTML = '<div style="font-weight: 600; margin-bottom: 4px;">' + product.name + '</div>' +
                '<div style="display: flex; gap: 12px; font-size: 0.8rem; color: #a0a0b0;">' +
                '<span>' + product.category + '</span>' +
                '<span style="color: #F59E0B;">' + product.price + '</span></div>';
            item.addEventListener('mouseenter', function () {
                this.style.background = 'rgba(245, 158, 11, 0.1)';
            });
            item.addEventListener('mouseleave', function () {
                this.style.background = 'rgba(255,255,255,0.03)';
            });
            searchResults.appendChild(item);
        });

        if (filtered.length === 0) {
            searchResults.innerHTML = '<p style="text-align: center; color: #6b6b7b; padding: 20px;">No products found for "' + query + '"</p>';
        }
    });

    // Suggestion tags
    document.querySelectorAll('.suggestion-tag').forEach(function (tag) {
        tag.addEventListener('click', function () {
            searchInput.value = this.dataset.search;
            searchInput.dispatchEvent(new Event('input'));
        });
    });


    /* ============================================ */
    /* SCROLL ANIMATIONS (Intersection Observer)    */
    /* ============================================ */
    const animatedElements = document.querySelectorAll('.scroll-animate');

    const scrollObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(function () {
                    entry.target.classList.add('animated');
                }, parseInt(delay));
                scrollObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(function (el) {
        scrollObserver.observe(el);
    });


    /* ============================================ */
    /* ANIMATED COUNTERS                            */
    /* ============================================ */
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;

        statNumbers.forEach(function (counter) {
            const target = parseInt(counter.dataset.count);
            const duration = 2000;
            const startTime = Date.now();

            function updateCounter() {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(eased * target);
                counter.textContent = current.toLocaleString();

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            }

            updateCounter();
        });

        countersAnimated = true;
    }

    const statsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                animateCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        statsObserver.observe(heroStats);
    }


    /* ============================================ */
    /* PREMIUM SLIDER                               */
    /* ============================================ */
    const premiumSlider = document.getElementById('premiumSlider');
    const premiumPrev = document.getElementById('premiumPrev');
    const premiumNext = document.getElementById('premiumNext');

    if (premiumSlider && premiumPrev && premiumNext) {
        premiumPrev.addEventListener('click', function () {
            premiumSlider.scrollBy({ left: -380, behavior: 'smooth' });
        });

        premiumNext.addEventListener('click', function () {
            premiumSlider.scrollBy({ left: 380, behavior: 'smooth' });
        });

        // Touch/swipe support
        let isDown = false;
        let startX;
        let scrollLeft;

        premiumSlider.addEventListener('mousedown', function (e) {
            isDown = true;
            startX = e.pageX - premiumSlider.offsetLeft;
            scrollLeft = premiumSlider.scrollLeft;
        });

        premiumSlider.addEventListener('mouseleave', function () { isDown = false; });
        premiumSlider.addEventListener('mouseup', function () { isDown = false; });

        premiumSlider.addEventListener('mousemove', function (e) {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - premiumSlider.offsetLeft;
            const walk = (x - startX) * 2;
            premiumSlider.scrollLeft = scrollLeft - walk;
        });
    }


    /* ============================================ */
    /* REVIEWS SLIDER                               */
    /* ============================================ */
    const reviewsSlider = document.getElementById('reviewsSlider');
    const reviewPrev = document.getElementById('reviewPrev');
    const reviewNext = document.getElementById('reviewNext');
    const reviewsDotsContainer = document.getElementById('reviewsDots');
    const reviewCards = document.querySelectorAll('.review-card');
    let currentReview = 0;
    let reviewInterval;

    if (reviewCards.length > 0) {
        // Create dots
        reviewCards.forEach(function (_, i) {
            const dot = document.createElement('button');
            dot.className = 'reviews-dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('aria-label', 'Review ' + (i + 1));
            dot.addEventListener('click', function () {
                goToReview(i);
            });
            reviewsDotsContainer.appendChild(dot);
        });

        function goToReview(index) {
            reviewCards[currentReview].classList.remove('active');
            currentReview = index;
            reviewCards[currentReview].classList.add('active');
            updateDots();
        }

        function updateDots() {
            document.querySelectorAll('.reviews-dot').forEach(function (dot, i) {
                dot.classList.toggle('active', i === currentReview);
            });
        }

        function nextReview() {
            goToReview((currentReview + 1) % reviewCards.length);
        }

        function prevReview() {
            goToReview((currentReview - 1 + reviewCards.length) % reviewCards.length);
        }

        if (reviewNext) reviewNext.addEventListener('click', function () { nextReview(); resetAutoSlide(); });
        if (reviewPrev) reviewPrev.addEventListener('click', function () { prevReview(); resetAutoSlide(); });

        function startAutoSlide() {
            reviewInterval = setInterval(nextReview, 5000);
        }

        function resetAutoSlide() {
            clearInterval(reviewInterval);
            startAutoSlide();
        }

        startAutoSlide();
    }


    /* ============================================ */
    /* PRODUCT FILTER                               */
    /* ============================================ */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const allProductCards = document.querySelectorAll('.products-grid-full .product-card');

    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const filter = this.dataset.filter;

            // Update active state
            filterBtns.forEach(function (b) { b.classList.remove('active'); });
            this.classList.add('active');

            // Filter products
            allProductCards.forEach(function (card) {
                const category = card.dataset.category;
                if (filter === 'all' || category === filter) {
                    card.style.display = '';
                    card.classList.remove('hidden');
                } else {
                    card.style.display = 'none';
                    card.classList.add('hidden');
                }
            });
        });
    });


    /* ============================================ */
    /* SORT FUNCTIONALITY                           */
    /* ============================================ */
    const sortSelect = document.getElementById('sortSelect');

    if (sortSelect) {
        sortSelect.addEventListener('change', function () {
            const sortBy = this.value;
            const grid = document.getElementById('allProductsGrid');
            if (!grid) return;

            const cards = Array.from(grid.querySelectorAll('.product-card'));

            cards.sort(function (a, b) {
                switch (sortBy) {
                    case 'price-low':
                        return parseFloat(a.dataset.price) - parseFloat(b.dataset.price);
                    case 'price-high':
                        return parseFloat(b.dataset.price) - parseFloat(a.dataset.price);
                    case 'rating':
                        return parseInt(b.dataset.rating) - parseInt(a.dataset.rating);
                    case 'name':
                        return a.dataset.name.localeCompare(b.dataset.name);
                    default:
                        return 0;
                }
            });

            cards.forEach(function (card) {
                grid.appendChild(card);
            });
        });
    }


    /* ============================================ */
    /* CATEGORY FILTER (click)                      */
    /* ============================================ */
    document.querySelectorAll('.category-card').forEach(function (card) {
        card.addEventListener('click', function () {
            const category = this.dataset.category;
            const productsSection = document.getElementById('products');

            // Scroll to products
            if (productsSection) {
                productsSection.scrollIntoView({ behavior: 'smooth' });
            }

            // Activate corresponding filter
            setTimeout(function () {
                document.querySelectorAll('.filter-btn').forEach(function (btn) {
                    btn.classList.remove('active');
                    if (btn.dataset.filter === category) {
                        btn.classList.add('active');
                        btn.click();
                    }
                });
            }, 800);
        });
    });


    /* ============================================ */
    /* FAQ ACCORDION                                */
    /* ============================================ */
    document.querySelectorAll('.faq-question').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const item = this.closest('.faq-item');
            const isActive = item.classList.contains('active');

            // Close all in same column
            item.closest('.faq-column, .faq-grid').querySelectorAll('.faq-item').forEach(function (faqItem) {
                faqItem.classList.remove('active');
                faqItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });

            // Toggle current
            if (!isActive) {
                item.classList.add('active');
                this.setAttribute('aria-expanded', 'true');
            }
        });
    });


    /* ============================================ */
    /* SCROLL TO TOP BUTTON                         */
    /* ============================================ */
    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    /* ============================================ */
    /* GALLERY LIGHTBOX                             */
    /* ============================================ */
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const galleryImages = [];
    let currentGalleryIndex = 0;

    // Collect gallery images
    document.querySelectorAll('.gallery-item').forEach(function (item, index) {
        const img = item.querySelector('img');
        if (img) {
            galleryImages.push(img.src);
        }

        item.addEventListener('click', function () {
            currentGalleryIndex = index;
            openLightbox();
        });
    });

    function openLightbox() {
        lightboxImage.src = galleryImages[currentGalleryIndex];
        lightboxImage.alt = 'Gallery Image ' + (currentGalleryIndex + 1);
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showPrevImage() {
        currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
        lightboxImage.src = galleryImages[currentGalleryIndex];
    }

    function showNextImage() {
        currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
        lightboxImage.src = galleryImages[currentGalleryIndex];
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', showPrevImage);
    if (lightboxNext) lightboxNext.addEventListener('click', showNextImage);

    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
    });


    /* ============================================ */
    /* COUNTDOWN TIMER                              */
    /* ============================================ */
    function startCountdown() {
        const countdownElements = document.querySelectorAll('.countdown-timer');

        countdownElements.forEach(function (timer) {
            const nums = timer.querySelectorAll('.count-num');
            let days = parseInt(nums[0] ? nums[0].dataset.count || nums[0].textContent : '0');
            let hours = parseInt(nums[1] ? nums[1].dataset.count || nums[1].textContent : '0');
            let mins = parseInt(nums[2] ? nums[2].dataset.count || nums[2].textContent : '0');
            let secs = parseInt(nums[3] ? nums[3].dataset.count || nums[3].textContent : '0');

            // Set a future end time (3 days from now for demo)
            let endTime = new Date().getTime() + (days * 86400000) + (hours * 3600000) + (mins * 60000) + (secs * 1000);

            function updateTimer() {
                const now = new Date().getTime();
                const distance = endTime - now;

                if (distance <= 0) {
                    endTime = new Date().getTime() + (3 * 86400000); // Reset for demo
                    return;
                }

                const d = Math.floor(distance / 86400000);
                const h = Math.floor((distance % 86400000) / 3600000);
                const m = Math.floor((distance % 3600000) / 60000);
                const s = Math.floor((distance % 60000) / 1000);

                if (nums[0]) nums[0].textContent = String(d).padStart(2, '0');
                if (nums[1]) nums[1].textContent = String(h).padStart(2, '0');
                if (nums[2]) nums[2].textContent = String(m).padStart(2, '0');
                if (nums[3]) nums[3].textContent = String(s).padStart(2, '0');
            }

            updateTimer();
            setInterval(updateTimer, 1000);
        });
    }

    startCountdown();


    /* ============================================ */
    /* NEWSLETTER FORM VALIDATION                   */
    /* ============================================ */
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterEmail = document.getElementById('newsletterEmail');
    const newsletterMsg = document.getElementById('newsletterMsg');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = newsletterEmail.value.trim();

            if (!email) {
                showMessage(newsletterMsg, 'Please enter your email address.', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showMessage(newsletterMsg, 'Please enter a valid email address.', 'error');
                return;
            }

            showMessage(newsletterMsg, '🎉 Welcome aboard! Check your inbox for 10% off!', 'success');
            newsletterEmail.value = '';
        });
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showMessage(container, message, type) {
        container.textContent = message;
        container.className = 'form-message ' + type;
        container.style.display = 'block';

        setTimeout(function () {
            container.style.display = 'none';
        }, 5000);
    }


    /* ============================================ */
    /* CONTACT FORM VALIDATION                      */
    /* ============================================ */
    const contactForm = document.getElementById('contactForm');
    const contactName = document.getElementById('contactName');
    const contactEmail = document.getElementById('contactEmail');
    const contactPhone = document.getElementById('contactPhone');
    const contactSubject = document.getElementById('contactSubject');
    const contactMessage = document.getElementById('contactMessage');
    const contactMsg = document.getElementById('contactMsg');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            let isValid = true;

            // Reset errors
            document.querySelectorAll('.error-msg').forEach(function (el) { el.textContent = ''; });

            // Validate name
            if (!contactName.value.trim()) {
                document.getElementById('nameError').textContent = 'Name is required';
                isValid = false;
            } else if (contactName.value.trim().length < 2) {
                document.getElementById('nameError').textContent = 'Name must be at least 2 characters';
                isValid = false;
            }

            // Validate email
            if (!contactEmail.value.trim()) {
                document.getElementById('emailError').textContent = 'Email is required';
                isValid = false;
            } else if (!isValidEmail(contactEmail.value.trim())) {
                document.getElementById('emailError').textContent = 'Please enter a valid email';
                isValid = false;
            }

            // Validate subject
            if (!contactSubject.value) {
                isValid = false;
            }

            // Validate message
            if (!contactMessage.value.trim()) {
                document.getElementById('messageError').textContent = 'Message is required';
                isValid = false;
            } else if (contactMessage.value.trim().length < 10) {
                document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
                isValid = false;
            }

            if (isValid) {
                showMessage(contactMsg, '✅ Message sent successfully! We\'ll get back to you within 24 hours.', 'success');
                contactForm.reset();
            } else {
                showMessage(contactMsg, '❌ Please fix the errors above.', 'error');
            }
        });

        // Real-time validation
        if (contactName) {
            contactName.addEventListener('blur', function () {
                if (this.value.trim() && this.value.trim().length >= 2) {
                    document.getElementById('nameError').textContent = '';
                }
            });
        }

        if (contactEmail) {
            contactEmail.addEventListener('blur', function () {
                if (this.value.trim() && isValidEmail(this.value.trim())) {
                    document.getElementById('emailError').textContent = '';
                }
            });
        }

        if (contactMessage) {
            contactMessage.addEventListener('blur', function () {
                if (this.value.trim() && this.value.trim().length >= 10) {
                    document.getElementById('messageError').textContent = '';
                }
            });
        }
    }


    /* ============================================ */
    /* ADD TO CART FUNCTIONALITY                    */
    /* ============================================ */
    let cartCount = 0;
    const cartCountEl = document.querySelector('.cart-count');

    document.querySelectorAll('.add-cart-btn, .btn-premium').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            cartCount++;
            if (cartCountEl) {
                cartCountEl.textContent = cartCount;
                cartCountEl.style.transform = 'scale(1.4)';
                setTimeout(function () {
                    cartCountEl.style.transform = 'scale(1)';
                }, 200);
            }

            // Button animation
            const originalText = btn.textContent;
            btn.textContent = '✓ Added!';
            btn.style.background = '#10B981';
            setTimeout(function () {
                btn.textContent = originalText;
                btn.style.background = '';
            }, 1500);
        });
    });


    /* ============================================ */
    /* QUICK VIEW FUNCTIONALITY                     */
    /* ============================================ */
    document.querySelectorAll('.quick-view-btn').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            const card = this.closest('.product-card, .premium-card');
            const name = card.querySelector('.product-name, h3');
            const desc = card.querySelector('.product-desc, .premium-desc');
            const price = card.querySelector('.price-current, .premium-price');

            if (name) {
                // Simple alert for quick view (could be a modal)
                const productName = name.textContent.trim();
                const productDesc = desc ? desc.textContent.trim() : '';
                const productPrice = price ? price.textContent.trim() : '';

                // Create a quick view modal
                const modal = document.createElement('div');
                modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); backdrop-filter: blur(10px); z-index: 100003; display: flex; align-items: center; justify-content: center; animation: fadeIn 0.3s ease;';
                modal.innerHTML = '<div style="background: #1a1a24; border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 40px; max-width: 500px; width: 90%; text-align: center;">' +
                    '<button onclick="this.closest(\'div[style]\').parentElement.remove()" style="position: absolute; top: 15px; right: 20px; font-size: 1.5rem; color: #fff; cursor: pointer; background: none; border: none;">✕</button>' +
                    '<h3 style="font-family: \'Playfair Display\', serif; font-size: 1.6rem; margin-bottom: 12px; color: #F59E0B;">' + productName + '</h3>' +
                    '<p style="color: #a0a0b0; margin-bottom: 16px; line-height: 1.7;">' + productDesc + '</p>' +
                    '<p style="font-family: \'Bebas Neue\', sans-serif; font-size: 2rem; color: #F59E0B; margin-bottom: 20px;">' + productPrice + '</p>' +
                    '</div>';
                modal.addEventListener('click', function (e) {
                    if (e.target === modal) modal.remove();
                });
                document.body.appendChild(modal);
            }
        });
    });


    /* ============================================ */
    /* PARALLAX EFFECT ON HERO                      */
    /* ============================================ */
    const heroBg = document.querySelector('.hero-bg-video');

    window.addEventListener('scroll', function () {
        if (!heroBg) return;
        const scrolled = window.pageYOffset;
        if (scrolled < window.innerHeight) {
            heroBg.style.transform = 'scale(1.1) translateY(' + (scrolled * 0.3) + 'px)';
        }
    });


    /* ============================================ */
    /* SMOOTH SCROLL FOR ANCHOR LINKS               */
    /* ============================================ */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });


    /* ============================================ */
    /* TILT EFFECT ON PRODUCT CARDS                 */
    /* ============================================ */
    if (window.innerWidth > 768) {
        document.querySelectorAll('.product-card').forEach(function (card) {
            card.addEventListener('mousemove', function (e) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-8px)';
            });

            card.addEventListener('mouseleave', function () {
                card.style.transform = '';
            });
        });
    }


    /* ============================================ */
    /* HERO PARTICLES                               */
    /* ============================================ */
    const heroParticles = document.getElementById('heroParticles');

    if (heroParticles) {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = 'position: absolute; width: ' + (Math.random() * 4 + 1) + 'px; height: ' +
                (Math.random() * 4 + 1) + 'px; background: rgba(245, 158, 11, ' + (Math.random() * 0.3 + 0.1) +
                '); border-radius: 50%; top: ' + (Math.random() * 100) + '%; left: ' + (Math.random() * 100) +
                '%; animation: particleFloat ' + (Math.random() * 10 + 5) + 's ease-in-out infinite; animation-delay: ' +
                (Math.random() * 5) + 's; pointer-events: none;';
            heroParticles.appendChild(particle);
        }
    }


    /* ============================================ */
    /* LAZY LOAD ANIMATION STAGGER                  */
    /* ============================================ */
    function staggerAnimations(container, selector) {
        const items = container.querySelectorAll(selector);
        items.forEach(function (item, index) {
            item.style.transitionDelay = (index * 80) + 'ms';
        });
    }

    // Apply stagger to product grids
    document.querySelectorAll('.products-grid, .products-grid-full, .new-arrivals-grid, .brands-grid').forEach(function (grid) {
        staggerAnimations(grid, '.product-card, .brand-card');
    });


    /* ============================================ */
    /* BRAND CARDS HOVER GLOW                       */
    /* ============================================ */
    document.querySelectorAll('.brand-card').forEach(function (card) {
        card.addEventListener('mouseenter', function () {
            this.style.boxShadow = '0 0 30px rgba(245, 158, 11, 0.15)';
        });
        card.addEventListener('mouseleave', function () {
            this.style.boxShadow = '';
        });
    });


    /* ============================================ */
    /* TYPING EFFECT (Optional Enhancement)         */
    /* ============================================ */
    function typeEffect(element, text, speed) {
        let i = 0;
        element.textContent = '';
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }


    /* ============================================ */
    /* BACK TO TOP ON LOGO CLICK                    */
    /* ============================================ */
    document.querySelector('.nav-logo').addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    /* ============================================ */
    /* DYNAMIC YEAR IN FOOTER                       */
    /* ============================================ */
    const copyrightEl = document.querySelector('.copyright');
    if (copyrightEl) {
        const year = new Date().getFullYear();
        copyrightEl.textContent = copyrightEl.textContent.replace('2024', year);
    }


    /* ============================================ */
    /* ACCESSIBILITY: Keyboard Navigation           */
    /* ============================================ */
    document.addEventListener('keydown', function (e) {
        // Tab trap in modals
        if (lightbox.classList.contains('active') && e.key === 'Tab') {
            e.preventDefault();
        }
    });


    /* ============================================ */
    /* PERFORMANCE: Debounce Scroll Events          */
    /* ============================================ */
    function debounce(func, wait) {
        let timeout;
        return function () {
            const context = this;
            const args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(function () {
                func.apply(context, args);
            }, wait);
        };
    }

    // Debounced scroll handler
    const debouncedScroll = debounce(function () {
        handleNavbarScroll();
        setActiveNav();
    }, 10);

    // Replace scroll events with debounced versions where appropriate
    // (The individual handlers remain for responsiveness, this is for heavier operations)


    /* ============================================ */
    /* INITIALIZE                                   */
    /* ============================================ */
    console.log('%c🍺 Taau Daaru Baaz Beer Shop', 'color: #F59E0B; font-size: 20px; font-weight: bold;');
    console.log('%cPremium Beer Collection - Website Loaded Successfully', 'color: #a0a0b0; font-size: 12px;');

}); // End DOMContentLoaded
