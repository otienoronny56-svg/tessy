document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const reveals = document.querySelectorAll('.reveal, [class*="reveal-"]');
    const cursor = document.getElementById('cursor');
    const progress = document.getElementById('progress');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    // Set Active Link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navItems.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Mobile Menu Toggle
    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('is-active');
            navLinks.classList.toggle('active');
        });
    }

    // Custom Cursor Logic
    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        document.addEventListener('mousedown', () => cursor.style.transform = 'scale(0.8)');
        document.addEventListener('mouseup', () => cursor.style.transform = 'scale(1)');

        // Cursor Hover Effect
        const interactables = document.querySelectorAll('a, button, .course-card');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(2.5)';
                cursor.style.background = 'rgba(49, 33, 23, 0.05)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.background = 'rgba(49, 33, 23, 0.1)';
            });
        });
    }

    // Scroll Progress Logic
    window.addEventListener('scroll', () => {
        if (progress) {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progress.style.width = scrolled + "%";
        }

        // Navbar scroll effect
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Parallax Effect
        const parallaxElements = document.querySelectorAll('.parallax');
        parallaxElements.forEach(el => {
            let speed = 0.5;
            el.style.transform = `translateY(${window.scrollY * speed}px)`;
        });
    });

    // Advanced Reveal Logic using Intersection Observer
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // Smooth scrolling for same-page anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                // Close mobile menu if open
                if (mobileMenu) mobileMenu.classList.remove('is-active');
                if (navLinks) navLinks.classList.remove('active');

                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form submission handler + GA4 enroll_form_submit / qualify_lead conversion
    const form = document.getElementById('enroll-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            const selEl = form.querySelector('select');
            const selectedCourse = (selEl && selEl.value) ? selEl.value : 'general_inquiry';

            if (typeof window.gtag === 'function') {
                window.gtag('event', 'enroll_form_submit', {
                    course_selected: selectedCourse,
                    page_path: window.location.pathname
                });
                window.gtag('event', 'qualify_lead', {
                    method: 'enroll_form',
                    course_selected: selectedCourse,
                    page_path: window.location.pathname
                });
            }
            
            btn.innerText = 'Sending Request...';
            btn.style.opacity = '0.7';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = 'Request Sent!';
                btn.style.background = '#4CAF50';
                form.reset();
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = 'var(--primary)';
                    btn.style.opacity = '1';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }
    // FAQ Accordion Toggle
    const faqHeaders = document.querySelectorAll('.faq-header');
    faqHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            
            // Close other items
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            item.classList.toggle('active');
        });
    });

    // Top Promo Announcement Bar Handler
    const promoBar = document.getElementById('promoBar');
    const closePromoBtn = document.getElementById('closePromo');
    if (promoBar) {
        if (sessionStorage.getItem('promo_10off_closed') === 'true') {
            promoBar.classList.add('is-closed');
        }
        if (closePromoBtn) {
            closePromoBtn.addEventListener('click', (e) => {
                e.preventDefault();
                promoBar.classList.add('is-closed');
                sessionStorage.setItem('promo_10off_closed', 'true');
            });
        }
    }

    // Auto-select course in enrollment form if URL parameter exists
    const urlParams = new URLSearchParams(window.location.search);
    const courseParam = urlParams.get('course');
    const courseSelect = document.getElementById('course-select');
    if (courseParam && courseSelect) {
        courseSelect.value = courseParam;
    }

    // =========================================================
    // 1. UNIFIED INDUSTRIAL-STANDARD COMPACT FOOTER HYDRATOR
    // =========================================================
    const IG_URL = 'https://www.instagram.com/aureviacoffeeinstitute?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==';
    const FB_URL = 'https://www.facebook.com/AureviaCoffeeInstitute';
    const WA_URL = 'https://wa.me/254725446295';
    const MAPS_URL = 'https://maps.app.goo.gl/Tb2RyAD3gx83Hr3aA';

    const mainFooter = document.querySelector('footer.main-footer');
    if (mainFooter) {
        mainFooter.innerHTML = `
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-col">
                        <a href="index.html" class="footer-brand-lockup">
                            <img src="new logo.jpeg" alt="Aurevia Coffee Institute">
                            <div class="footer-brand-title">
                                <strong>AUREVIA COFFEE INSTITUTE</strong>
                                <span>Westlands &bull; Nairobi</span>
                            </div>
                        </a>
                        <p class="footer-tagline">East Africa's premier SCA-aligned coffee academy—champion-led barista mastery, sensory calibration &amp; roasting science.</p>
                        <div class="social-links-row">
                            <a href="${IG_URL}" target="_blank" rel="noopener noreferrer" class="social-icon-btn instagram" aria-label="Instagram" title="Follow @aureviacoffeeinstitute on Instagram"><i class="fab fa-instagram"></i></a>
                            <a href="${FB_URL}" target="_blank" rel="noopener noreferrer" class="social-icon-btn facebook" aria-label="Facebook" title="Follow Aurevia Coffee Institute on Facebook"><i class="fab fa-facebook-f"></i></a>
                            <a href="${WA_URL}" target="_blank" rel="noopener noreferrer" class="social-icon-btn whatsapp" aria-label="WhatsApp" title="Chat with Admissions on WhatsApp"><i class="fab fa-whatsapp"></i></a>
                            <a href="${MAPS_URL}" target="_blank" rel="noopener noreferrer" class="social-icon-btn maps" aria-label="Google Maps" title="Find Purvi House, Westlands"><i class="fas fa-location-dot"></i></a>
                            <a href="${IG_URL}" target="_blank" rel="noopener noreferrer" class="social-handle-chip"><i class="fab fa-instagram" style="color:#e6683c;"></i> @aureviacoffeeinstitute</a>
                        </div>
                    </div>
                    <div class="footer-col">
                        <h4>Academy</h4>
                        <ul class="footer-links">
                            <li><a href="index.html">Home</a></li>
                            <li><a href="about.html">Our Faculty</a></li>
                            <li><a href="courses.html">Certifications</a></li>
                            <li><a href="blog.html">Brew Journal</a></li>
                            <li><a href="shop.html">Roastery Shop</a></li>
                            <li><a href="contact.html">Enroll Now</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>Campus &amp; Direct</h4>
                        <ul class="footer-links">
                            <li><a href="${MAPS_URL}" target="_blank" rel="noopener noreferrer"><i class="fas fa-map-marker-alt"></i> Purvi House, Westlands, Nairobi</a></li>
                            <li><a href="tel:+254725446295"><i class="fas fa-phone"></i> +254 725 446 295</a></li>
                            <li><a href="mailto:info@nairobiinstituteofcoffee.co.ke"><i class="fas fa-envelope"></i> info@nairobiinstituteofcoffee.co.ke</a></li>
                            <li><a href="${WA_URL}" target="_blank" rel="noopener noreferrer"><i class="far fa-clock"></i> Mon – Sat: 8:00 AM – 6:00 PM</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>Roastery Dispatch</h4>
                        <p class="footer-tagline" style="margin-bottom:0.5rem !important;">Cohort dates, brew recipes &amp; fresh microlot drops.</p>
                        <form class="newsletter-form" id="footer-newsletter-form">
                            <input type="email" placeholder="Your email address" required>
                            <button type="submit" class="btn-small">Subscribe</button>
                        </form>
                        <div class="footer-status-pill">
                            <span class="status-dot"></span>
                            <span>Upcoming Cohort Open &bull; 1-on-1 Lab</span>
                        </div>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>&copy; 2026 Aurevia Coffee Institute. Directed by Esther Ochieng.</p>
                    <p><a href="https://wa.me/254745806488" target="_blank" rel="noopener noreferrer" class="developer-link">Designed &amp; Engineered by Systems by Ronny</a></p>
                </div>
            </div>
        `;

        const nlForm = mainFooter.querySelector('#footer-newsletter-form');
        if (nlForm) {
            nlForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const btn = nlForm.querySelector('button');
                btn.textContent = 'Joined ✓';
                nlForm.reset();
                setTimeout(() => { btn.textContent = 'Subscribe'; }, 3000);
            });
        }
    }

    // =========================================================
    // 2. SMART GRID REMAINDER ENGINE (AureviaSmartGrid)
    // Eliminates orphan row voids with interactive media modules
    // =========================================================
    const FILLER_CONFIGS = {
        courses: {
            eyebrow: 'Interactive Track Finder',
            title: 'Not sure where to start? Match your goal to the right lab.',
            bgImg: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q=80',
            thumbImg: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=400&q=80',
            liveLabel: '1-on-1 La Marzocco Lab',
            ghostText: 'Book Free Lab Tour',
            ghostHref: `${WA_URL}?text=${encodeURIComponent('Hello Aurevia! I would love to book a quick tour of the Westlands coffee lab.')}`,
            modes: [
                { label: 'Beginner', name: 'SCA Foundation Level', meta: '1 Week • Espresso, Milk & Sensory Basics', badge: 'KES 32,500', ctaText: 'Start Foundation', ctaHref: 'contact.html?course=foundation' },
                { label: 'Working Barista', name: 'SCA Intermediate Level', meta: '2 Weeks • Dial-In, TDS & Extraction Science', badge: 'KES 58,500', ctaText: 'Go Intermediate', ctaHref: 'contact.html?course=intermediate' },
                { label: 'Cafe / Roaster', name: 'Local Coffee Pro (Farm-to-Cup)', meta: '5 Weeks • Roasting, Grading & Cafe Ops', badge: 'KES 60,000', ctaText: 'Join Full Track', ctaHref: 'contact.html?course=local' }
            ]
        },
        blog: {
            eyebrow: 'Live Lab Brew Recipes',
            title: 'Test our Westlands sensory lab parameters at home.',
            bgImg: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80',
            thumbImg: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=400&q=80',
            liveLabel: 'Lab Calibration',
            ghostText: 'Shop Fresh Beans',
            ghostHref: 'shop.html',
            modes: [
                { label: 'V60 Filter', name: '15g Dose → 250ml Yield', meta: '94°C Water • 45s Bloom • 02:45 Total', badge: '1 : 16.6', ctaText: 'Master Pour-Over', ctaHref: 'courses.html' },
                { label: 'Espresso 1:2', name: '18.5g In → 37g Out', meta: '93.5°C PID • 9.0 Bar • Silky Tiger Crema', badge: '28 Sec', ctaText: 'Train on Machine', ctaHref: 'contact.html?course=foundation' },
                { label: 'SCA Cupping', name: '8.25g → 150ml Bowl', meta: '93°C Pour • Break Crust at 04:00', badge: 'Q-Spec', ctaText: 'Book Cupping', ctaHref: 'contact.html' }
            ]
        },
        shop: {
            eyebrow: 'Westlands Roastery Concierge',
            title: 'Roasted weekly in small batches—custom ground to your brewer.',
            bgImg: 'https://images.unsplash.com/photo-1524350876685-274059332603?auto=format&fit=crop&w=900&q=80',
            thumbImg: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=400&q=80',
            liveLabel: 'Fresh Roast Dispatch',
            ghostText: 'Learn to Brew It',
            ghostHref: 'courses.html',
            modes: [
                { label: 'Whole Bean', name: 'Peak Aroma Retention', meta: 'Ideal for home burr grinders & espresso bars', badge: 'Rested 5d', ctaText: 'Order Custom Lot', ctaHref: `${WA_URL}?text=${encodeURIComponent('Hello Aurevia! I would like to order whole-bean coffee from the roastery.')}` },
                { label: 'V60 / Chemex', name: 'Medium-Fine Filter Grind', meta: 'Ground on Mahlkönig EK43 for zero fines', badge: 'EK43 Ground', ctaText: 'Order Filter Grind', ctaHref: `${WA_URL}?text=${encodeURIComponent('Hello Aurevia! Please prepare my coffee order ground for V60 Pour-Over.')}` },
                { label: 'Espresso', name: 'Calibrated Fine Grind', meta: 'Dialed in for 9-bar home & commercial machines', badge: '250–500µm', ctaText: 'Order Espresso Grind', ctaHref: `${WA_URL}?text=${encodeURIComponent('Hello Aurevia! Please prepare my coffee order ground for Espresso.')}` }
            ]
        }
    };

    function detectGridKind(grid) {
        if (grid.id === 'shop-grid-container' || grid.classList.contains('shop-grid')) return 'shop';
        if (grid.id === 'blog-grid-container' || grid.classList.contains('blog-grid')) return 'blog';
        return 'courses';
    }

    function getActiveColumnCount(grid) {
        const style = window.getComputedStyle(grid);
        if (style.display !== 'grid') return 1;
        const tpl = style.gridTemplateColumns;
        if (!tpl || tpl === 'none') return 1;
        return tpl.trim().split(/\s+(?![^(]*\))/).length || 1;
    }

    function buildSmartFiller(kind, span) {
        const cfg = FILLER_CONFIGS[kind] || FILLER_CONFIGS.courses;
        const first = cfg.modes[0];
        const aside = document.createElement('aside');
        aside.className = 'smart-grid-filler';
        aside.setAttribute('data-span', String(Math.min(span, 2)));

        aside.innerHTML = `
            <div class="sgf-media">
                <span class="sgf-live-chip"><span class="dot"></span> ${cfg.liveLabel}</span>
                <img class="sgf-bg" src="${cfg.bgImg}" alt="${cfg.eyebrow}" loading="lazy">
                <a href="${IG_URL}" target="_blank" rel="noopener noreferrer" class="sgf-ig-overlay">
                    <i class="fab fa-instagram"></i> @aureviacoffeeinstitute
                </a>
                <div class="sgf-float-thumb">
                    <img src="${cfg.thumbImg}" alt="Aurevia Lab Detail" loading="lazy">
                </div>
            </div>
            <div class="sgf-body">
                <div>
                    <span class="sgf-eyebrow">${cfg.eyebrow}</span>
                    <h3 class="sgf-title">${cfg.title}</h3>
                </div>
                <div class="sgf-tabs" role="tablist">
                    ${cfg.modes.map((m, idx) => `<button type="button" class="sgf-tab ${idx === 0 ? 'active' : ''}" data-idx="${idx}">${m.label}</button>`).join('')}
                </div>
                <div class="sgf-readout">
                    <div class="sgf-readout-main">
                        <strong>${first.name}</strong>
                        <span>${first.meta}</span>
                    </div>
                    <span class="sgf-readout-badge">${first.badge}</span>
                </div>
                <div class="sgf-actions">
                    <a href="${first.ctaHref}" ${first.ctaHref.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="sgf-cta-primary">
                        <span class="cta-lbl">${first.ctaText}</span> <i class="fas fa-arrow-right"></i>
                    </a>
                    <a href="${cfg.ghostHref}" ${cfg.ghostHref.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="sgf-cta-ghost">
                        ${cfg.ghostText} <i class="fas fa-arrow-up-right-from-square" style="font-size:0.65rem;"></i>
                    </a>
                </div>
            </div>
        `;

        const tabs = aside.querySelectorAll('.sgf-tab');
        const nameEl = aside.querySelector('.sgf-readout-main strong');
        const metaEl = aside.querySelector('.sgf-readout-main span');
        const badgeEl = aside.querySelector('.sgf-readout-badge');
        const primaryLink = aside.querySelector('.sgf-cta-primary');
        const primaryLbl = aside.querySelector('.sgf-cta-primary .cta-lbl');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                const mode = cfg.modes[Number(tab.dataset.idx)] || first;
                nameEl.textContent = mode.name;
                metaEl.textContent = mode.meta;
                badgeEl.textContent = mode.badge;
                primaryLbl.textContent = mode.ctaText;
                primaryLink.setAttribute('href', mode.ctaHref);
                if (mode.ctaHref.startsWith('http')) {
                    primaryLink.setAttribute('target', '_blank');
                    primaryLink.setAttribute('rel', 'noopener noreferrer');
                } else {
                    primaryLink.removeAttribute('target');
                    primaryLink.removeAttribute('rel');
                }
            });
        });

        return aside;
    }

    let isBalancing = false;
    function balanceGrid(grid) {
        if (!grid || isBalancing) return;
        isBalancing = true;
        try {
            const existing = grid.querySelector('.smart-grid-filler');
            const children = Array.from(grid.children).filter(el => !el.classList.contains('smart-grid-filler'));

            // Wait if skeleton placeholders or empty-state paragraphs are present
            if (children.length === 0 || children.some(el => el.classList.contains('skeleton') || el.tagName === 'P')) {
                if (existing) existing.remove();
                return;
            }

            const cols = getActiveColumnCount(grid);
            const remainder = children.length % cols;
            const missing = (cols >= 2 && remainder !== 0) ? (cols - remainder) : 0;

            if (missing === 0) {
                if (existing) existing.remove();
                return;
            }

            const spanStr = String(Math.min(missing, 2));
            if (existing && existing.getAttribute('data-span') === spanStr) {
                // Ensure it stays as the last child
                if (grid.lastElementChild !== existing) grid.appendChild(existing);
                return;
            }

            if (existing) existing.remove();
            const kind = detectGridKind(grid);
            grid.appendChild(buildSmartFiller(kind, missing));
        } finally {
            isBalancing = false;
        }
    }

    const smartGrids = document.querySelectorAll('.courses-grid, .blog-grid, .shop-grid');
    if (smartGrids.length > 0) {
        const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(entries => {
            entries.forEach(entry => balanceGrid(entry.target));
        }) : null;

        smartGrids.forEach(grid => {
            balanceGrid(grid);
            if (ro) ro.observe(grid);
            const mo = new MutationObserver(() => balanceGrid(grid));
            mo.observe(grid, { childList: true });
        });

        window.addEventListener('resize', () => smartGrids.forEach(balanceGrid));
    }

    // =========================================================
    // 3. GA4 CONVERSION & ENGAGEMENT TELEMETRY (Event Delegation)
    // Tracks WhatsApp leads, phone/email clicks, social & course CTAs
    // =========================================================
    document.addEventListener('click', (e) => {
        if (typeof window.gtag !== 'function') return;
        const link = e.target.closest('a');
        if (!link) return;
        const href = link.getAttribute('href') || '';
        const label = (link.textContent || link.getAttribute('aria-label') || 'link').trim().slice(0, 80);

        if (href.includes('wa.me/')) {
            // Skip developer credit link so only business leads count as conversions
            if (href.includes('254745806488')) return;
            const placement = link.classList.contains('whatsapp-float') ? 'floating_button'
                : link.closest('footer') ? 'footer_social'
                : link.closest('.smart-grid-filler') ? 'smart_bento_card'
                : 'inline_cta';
            window.gtag('event', 'whatsapp_lead', {
                placement,
                link_label: label,
                page_path: window.location.pathname
            });
            window.gtag('event', 'qualify_lead', {
                method: 'whatsapp',
                placement,
                page_path: window.location.pathname
            });
        } else if (href.startsWith('tel:')) {
            window.gtag('event', 'qualify_lead', {
                method: 'phone_call',
                page_path: window.location.pathname
            });
        } else if (href.startsWith('mailto:')) {
            window.gtag('event', 'contact_email_click', {
                page_path: window.location.pathname
            });
        } else if (href.includes('instagram.com') || href.includes('facebook.com')) {
            window.gtag('event', 'social_profile_click', {
                platform: href.includes('instagram.com') ? 'instagram' : 'facebook',
                page_path: window.location.pathname
            });
        } else if (href.includes('contact.html?course=')) {
            const c = href.split('course=')[1] || 'unknown';
            window.gtag('event', 'select_course_cta', {
                course_slug: c,
                page_path: window.location.pathname
            });
        }
    });
});
