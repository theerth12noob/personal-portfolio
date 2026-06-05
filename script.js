/* -------------------------------------------------------------------------- */
/* THEERTH PORTFOLIO - LOGIC & INTERACTION                                    */
/* -------------------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

    /* 1. CUSTOM CURSOR TRACKING
    ============================================================================= */
    const cursor = document.getElementById('custom-cursor');
    const cursorDot = document.getElementById('custom-cursor-dot');
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;
    let isMoving = false;

    // Show cursor on first mouse movement
    document.addEventListener('mousemove', (e) => {
        if (!isMoving) {
            cursor.style.opacity = '1';
            cursorDot.style.opacity = '1';
            isMoving = true;
        }
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Custom animation loop for lag effect (premium feel)
    function updateCursor() {
        // Dot movement (very fast follow)
        let dotDx = mouseX - dotX;
        let dotDy = mouseY - dotY;
        dotX += dotDx * 0.35;
        dotY += dotDy * 0.35;
        cursorDot.style.left = `${dotX}px`;
        cursorDot.style.top = `${dotY}px`;

        // Ring movement (smooth lag)
        let dx = mouseX - cursorX;
        let dy = mouseY - cursorY;
        cursorX += dx * 0.15;
        cursorY += dy * 0.15;
        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;

        requestAnimationFrame(updateCursor);
    }
    requestAnimationFrame(updateCursor);

    // Hover effect class attachments
    const hoverElements = document.querySelectorAll('a, button, .achievement-card, input, textarea, .headline-card');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('hovering-link');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('hovering-link');
        });
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursorDot.style.opacity = '0';
        isMoving = false;
    });


    /* 2. PRELOADER DISMISSAL
    ============================================================================= */
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', () => {
        dismissPreloader();
    });

    // Fallback timer (in case window load takes too long)
    setTimeout(() => {
        dismissPreloader();
    }, 2800);

    function dismissPreloader() {
        if (preloader && !preloader.classList.contains('loaded')) {
            preloader.classList.add('loaded');
            // Allow interactions once preloader finishes slide-up
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 1000);
        }
    }


    /* 3. NAVBAR SCROLL STYLING & TOGGLE
    ============================================================================= */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    /* 4. MOBILE NAVIGATION DRAWER
    ============================================================================= */
    const navToggle = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', () => {
            const isActive = mobileMenu.classList.contains('active');
            if (isActive) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });
    }

    function openMobileMenu() {
        mobileMenu.classList.add('active');
        navToggle.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        mobileMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
    }


    /* 5. SCROLL REVEAL ANIMATIONS
    ============================================================================= */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });


    /* 6. SMOOTH ANCHOR LINK SCROLLING
    ============================================================================= */
    const smoothLinks = document.querySelectorAll('a[href^="#"]');

    smoothLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    /* 7. PORTFOLIO DETAIL DRAWER LOGIC
    ============================================================================= */
    // Database of Achievements details
    const achievementsData = {
        'excellence': {
            category: 'SCHOLARSHIP & RECOGNITION',
            title: 'Academic Excellence Award',
            subtitle: 'Two-Time Consecutive Winner',
            image: 'assets/luxury_branding.png',
            introduction: 'The Academic Excellence Award represents the highest scholarly merit given by Chrysalis High Horamavu. It honors students who display unwavering academic performance, outstanding grade point averages, and top positions in written exam schedules.',
            details: [
                'Recipient for two consecutive academic cycles (Class 8 & Class 9).',
                'Recognizes consistent top-tier results in Science, Advanced Mathematics, and Languages.',
                'Acknowledges exemplary conduct, academic leadership, and participation in group academic panels.'
            ],
            extraHeading: 'Academic Ethos',
            extraText: 'For Theerth, academic standing is a metric of personal discipline. By maintaining rigorous schedules, deep-diving into subjects beyond standard classroom requirements, and setting goals, he aims to lay down an impeccable academic runway towards medical science.'
        },
        'essay': {
            category: 'RHETORIC & WRITTEN ANALYSIS',
            title: 'Essay Writing Laurels',
            subtitle: 'Honoring Creative & Analytical Writing',
            image: 'assets/graphic_layout.png',
            introduction: 'Creative writing and analytical prose are powerful tools for communication. Theerth has won accolades in essay writing competitions, showcasing structural argument development, clarity of narrative, and synthesis of complex themes.',
            details: [
                'Awarded for analytical structure, critical argumentation, and persuasive prose writing.',
                'Explores themes covering the ethical implications of surgical research, global health disparities, and environmental frameworks.',
                'Focuses on utilizing strong literary skills to communicate complex scientific ideas to broader populations.'
            ],
            extraHeading: 'Communication in Science',
            extraText: 'Being an effective future surgeon involves not only performing technical operations but also communicating, writing research, and explaining complex medical topics with empathy. These writing accomplishments develop that structural foundation.'
        },
        'top-scorer': {
            category: 'SCHOLASTIC EXCELLENCE',
            title: 'Top Scorer Distinction',
            subtitle: 'Consistently Setting Academic Benchmarks',
            image: '', // Typographic detail cards don't have images in the main grid, but we can display a themed typography overlay
            introduction: 'Holding the Top Scorer distinction represents dedication to details. Across term examinations, class tests, and projects, Theerth has consistently led his class, achieving top grades and showing mastery over diverse academic curriculums.',
            details: [
                'Maintains the top percentile ranking in Chrysalis High School.',
                'Top scores achieved specifically in Biology (Anatomy & Physiology), Chemistry (Molecular properties), and Mathematics.',
                'Exemplary scorecards across languages (English and secondary studies).'
            ],
            extraHeading: 'Study Methodology',
            extraText: 'The study methods include active recall, structured space repetition, and writing self-concept notes. Dedicating time to learning and understanding principles, rather than rote memorization, ensures long-term storage of core material, crucial for medical studies.'
        },
        'football': {
            category: 'ATHLETICS & LEADERSHIP',
            title: 'Football & Teamwork',
            subtitle: 'Active Competitor & Spatial Tactician',
            image: '',
            introduction: 'Athletic engagement builds focus, character, and communication skills. As an active football enthusiast and competitive player, Theerth translates tactical discipline on the pitch into academic focus.',
            details: [
                'Active competitor in local and school football assemblies.',
                'Specializes in midfield coordination, requiring quick spatial decision making, high endurance, and collaborative play.',
                'Fosters essential soft skills: leadership, coordination under pressure, sportsmanship, and swift collective strategy.'
            ],
            extraHeading: 'The Athletic & Scientific Parallel',
            extraText: 'Surgery requires steady hands, rapid choices, and team synchronization. Playing competitive football trains spatial orientation, split-second execution under pressure, and collaborative trust. Football is an essential balancing pillar of physical health and cognitive agility.'
        }
    };

    const drawer = document.getElementById('project-drawer');
    const drawerBody = document.getElementById('drawer-body');
    const drawerClose = document.getElementById('drawer-close');
    const drawerOverlay = document.getElementById('drawer-overlay');
    const cards = document.querySelectorAll('.achievement-card');

    if (drawer && drawerBody && cards) {
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const projectId = card.getAttribute('data-project');
                const data = achievementsData[projectId];
                
                if (data) {
                    populateDrawer(data);
                    openDrawer();
                }
            });
        });

        drawerClose.addEventListener('click', closeDrawer);
        drawerOverlay.addEventListener('click', closeDrawer);
        
        // Escape key listener to close drawer
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeDrawer();
            }
        });
    }

    function openDrawer() {
        drawer.classList.add('active');
        drawer.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Lock scrolling
    }

    function closeDrawer() {
        drawer.classList.remove('active');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Restore scrolling
    }

    function populateDrawer(data) {
        let imageHTML = '';
        if (data.image) {
            imageHTML = `
                <div class="drawer-image-box">
                    <img src="${data.image}" alt="${data.title}">
                </div>
            `;
        } else {
            // Render a beautiful solid-colored editorial block if no image is available
            imageHTML = `
                <div class="drawer-image-box" style="background-color: var(--color-teal); height: 280px; display: flex; align-items: center; justify-content: center; padding: 2rem;">
                    <h3 style="color: #FFF; font-family: var(--font-serif); font-size: 2.2rem; font-style: italic; text-align: center; font-weight: 300;">
                        "${data.subtitle}"
                    </h3>
                </div>
            `;
        }

        let detailsHTML = '';
        data.details.forEach(item => {
            detailsHTML += `<li class="drawer-list-item">${item}</li>`;
        });

        drawerBody.innerHTML = `
            <span class="drawer-editorial-label">${data.category}</span>
            <h2 class="drawer-title">${data.title}</h2>
            
            <div class="drawer-meta-grid">
                <div class="drawer-meta-item">
                    <h5>STATUS</h5>
                    <p>${data.subtitle}</p>
                </div>
                <div class="drawer-meta-item">
                    <h5>RECIPIENT</h5>
                    <p>Theerth</p>
                </div>
            </div>

            ${imageHTML}

            <h3 class="drawer-section-heading">Introduction</h3>
            <p class="drawer-description">${data.introduction}</p>

            <h3 class="drawer-section-heading">Scholastic Merits</h3>
            <ul class="drawer-list">
                ${detailsHTML}
            </ul>

            <h3 class="drawer-section-heading">${data.extraHeading}</h3>
            <p class="drawer-description">${data.extraText}</p>
        `;
        
        // Re-attach hover cursor triggers on newly generated links
        const innerLinks = drawerBody.querySelectorAll('a, button');
        innerLinks.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('hovering-link'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('hovering-link'));
        });
    }


    /* 8. LUXURY CONTACT FORM SUBMISSION
    ============================================================================= */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.form-submit-btn');
            submitBtn.textContent = 'SENDING...';
            submitBtn.style.opacity = '0.7';
            submitBtn.disabled = true;

            // Mock luxury sending mechanism (representing an email delivery system)
            setTimeout(() => {
                submitBtn.textContent = 'MESSAGE SENT';
                submitBtn.style.backgroundColor = 'var(--color-gold)';
                submitBtn.style.borderColor = 'var(--color-gold)';
                submitBtn.style.color = '#FFF';
                
                formStatus.textContent = 'Thank you, Theerth has received your inquiry. We will respond shortly.';
                formStatus.className = 'form-status success';
                
                contactForm.reset();
                
                setTimeout(() => {
                    submitBtn.textContent = 'SEND MESSAGE';
                    submitBtn.style.backgroundColor = 'var(--color-text-dark)';
                    submitBtn.style.borderColor = 'var(--color-text-dark)';
                    submitBtn.style.color = 'var(--color-bg-light)';
                    submitBtn.style.opacity = '1';
                    submitBtn.disabled = false;
                    formStatus.style.display = 'none';
                }, 5000);
            }, 1800);
        });
    }
});
