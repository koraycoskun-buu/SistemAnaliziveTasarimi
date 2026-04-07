// Dark Mode Initialization
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const htmlElement = document.documentElement;

if (localStorage.getItem('theme') === 'dark') {
    htmlElement.classList.add('dark');
    if(themeIcon) themeIcon.classList.replace('fa-moon', 'fa-sun');
} else {
    htmlElement.classList.remove('dark');
    if(themeIcon) themeIcon.classList.replace('fa-sun', 'fa-moon');
}

if(themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        htmlElement.classList.toggle('dark');
        if (htmlElement.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
    });
}

// Zoom Modal Handlers
const zoomModal = document.getElementById('zoom-modal');
const zoomModalContent = document.getElementById('zoom-modal-content');

function openZoomModal(el) {
    const clone = el.cloneNode(true);
    const zoomIcon = clone.querySelector('.zoom-icon-wrapper');
    
    if(zoomIcon) zoomIcon.remove();
    clone.classList.remove('cursor-pointer', 'hover:ring-2', 'hover:ring-brand-500/50', 'hover:ring-yellow-500/50');
    
    zoomModalContent.innerHTML = '';
    
    const wrapper = document.createElement('div');
    wrapper.className = 'transform scale-[1.2] md:scale-150 origin-center pointer-events-none transition-transform duration-500';
    wrapper.appendChild(clone);
    
    zoomModalContent.appendChild(wrapper);

    zoomModal.classList.remove('opacity-0', 'pointer-events-none');
    zoomModal.classList.add('opacity-100', 'pointer-events-auto');
    
    setTimeout(() => {
        zoomModalContent.classList.remove('scale-50', 'opacity-0');
        zoomModalContent.classList.add('scale-100', 'opacity-100');
    }, 50);
}

function closeZoomModal() {
    zoomModalContent.classList.remove('scale-100', 'opacity-100');
    zoomModalContent.classList.add('scale-50', 'opacity-0');
    
    zoomModal.classList.remove('opacity-100', 'pointer-events-auto');
    zoomModal.classList.add('opacity-0', 'pointer-events-none');
    
    setTimeout(() => {
        zoomModalContent.innerHTML = '';
    }, 500);
}

document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && zoomModal.classList.contains('opacity-100')) {
        closeZoomModal();
    }
});

zoomModal.addEventListener('click', (e) => {
    if(e.target === zoomModal || e.target.closest('#zoom-modal-content') === null) {
        closeZoomModal();
    }
});

// FAQ Accordion
function toggleAccordion(button) {
    const item = button.closest('.accordion-item');
    const allItems = document.querySelectorAll('.accordion-item');
    
    allItems.forEach((i) => {
        if(i !== item) {
            i.classList.remove('open');
            i.querySelector('button').setAttribute('aria-expanded', 'false');
        }
    });

    const isOpen = item.classList.toggle('open');
    button.setAttribute('aria-expanded', isOpen);
}

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = mobileMenu.querySelectorAll('.menu-link');

if(mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
    });
}

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
    });
});

// Dropdown Tablet Fix (Touch Support)
const dropdownWrapper = document.getElementById('dropdown-wrapper');
const dropdownMenu = document.getElementById('dropdown-menu');

if(dropdownWrapper && dropdownMenu) {
    dropdownWrapper.addEventListener('click', (e) => {
        // Ignore clicks if they fall into the sub-links inside the dropdown
        if(e.target.closest('#dropdown-menu')) return;
        
        if (window.innerWidth < 1024) { // Actively toggle on smaller/tablet screens
            e.preventDefault();
            dropdownMenu.classList.toggle('show-dropdown');
        }
    });
    
    // Close dropdown if clicked outside
    document.addEventListener('click', (e) => {
        if(!dropdownWrapper.contains(e.target)) {
            dropdownMenu.classList.remove('show-dropdown');
        }
    });
}

// Copy Code to Clipboard
function copyCode(btn, codeId) {
    const codeEl = document.getElementById(codeId);
    if (!codeEl) return;
    
    navigator.clipboard.writeText(codeEl.innerText).then(() => {
        const icon = btn.querySelector('i');
        const originalClass = icon.className;
        icon.className = 'fa-solid fa-check text-green-400';
        setTimeout(() => {
            icon.className = originalClass;
        }, 2000);
    }).catch(err => {
        console.error('Copy failed: ', err);
    });
}

// Scroll Elements
const timelineContainer = document.getElementById('timeline-container');
const timelineProgress = document.getElementById('timeline-progress');
const timelineItems = document.querySelectorAll('.timeline-item');
const scrollProgress = document.getElementById('scroll-progress');
const backToTopBtn = document.getElementById('back-to-top');

// Scroll Update Function
const updateScrollFeatures = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    // 1. Progress Bar
    const scrollPercentage = (scrollTop / scrollHeight) * 100;
    if(scrollProgress) scrollProgress.style.width = scrollPercentage + '%';

    // 2. Back to Top Button
    if (backToTopBtn) {
        if (scrollTop > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    }

    // 3. Timeline Progress
    if(timelineContainer && timelineProgress) {
        const rect = timelineContainer.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const triggerPoint = windowHeight * 0.7;
        
        let progressHeight = triggerPoint - rect.top;
        if (progressHeight < 0) progressHeight = 0;
        if (progressHeight > rect.height) progressHeight = rect.height;
        
        timelineProgress.style.height = progressHeight + 'px';

        timelineItems.forEach(item => {
            const itemRect = item.getBoundingClientRect();
            const circle = item.querySelector('.timeline-circle');
            const title = item.querySelector('.timeline-title');
            
            if (itemRect.top < triggerPoint) {
                circle.classList.remove('bg-slate-300', 'text-slate-500', 'border-slate-50', 'dark:bg-slate-700', 'dark:text-slate-400', 'dark:border-slate-900');
                circle.classList.add('bg-brand-500', 'text-white', 'border-brand-200', 'dark:border-brand-900', 'scale-110');
                title.classList.add('text-brand-600', 'dark:text-brand-400');
                title.classList.remove('text-slate-800', 'dark:text-slate-100');
            } else {
                circle.classList.add('bg-slate-300', 'text-slate-500', 'border-slate-50', 'dark:bg-slate-700', 'dark:text-slate-400', 'dark:border-slate-900');
                circle.classList.remove('bg-brand-500', 'text-white', 'border-brand-200', 'dark:border-brand-900', 'scale-110');
                title.classList.remove('text-brand-600', 'dark:text-brand-400');
                title.classList.add('text-slate-800', 'dark:text-slate-100');
            }
        });
    }
};

// Debounce utility to optimize resize events
function debounce(func, wait) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), wait);
    };
}

// Optimized scroll event
let isScrolling = false;
window.addEventListener('scroll', () => {
    if (!isScrolling) {
        window.requestAnimationFrame(() => {
            updateScrollFeatures();
            isScrolling = false;
        });
        isScrolling = true;
    }
});

// Use debounce for resize event to prevent layout thrashing
window.addEventListener('resize', debounce(updateScrollFeatures, 150));

// Highlight Active Menu Link based on scroll position
const sections = document.querySelectorAll('section[id]');
const desktopMenuLinks = document.querySelectorAll('#desktop-menu > a, #desktop-menu > div > a');

const sectionObserverOptions = {
    rootMargin: '-20% 0px -60% 0px', // Triggers when element is actively in the middle chunk of screen
    threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            desktopMenuLinks.forEach(link => {
                link.classList.remove('text-brand-700', 'dark:text-brand-400');
                // For exact matches or submenu matches (like #kurallar vs #rapor)
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('text-brand-700', 'dark:text-brand-400');
                }
            });
        }
    });
}, sectionObserverOptions);

// Initial setup on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    // Observers for reveal animations
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.05 };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Observer for active menu highlighting
    sections.forEach(sec => sectionObserver.observe(sec));

    // Observer for icon animations
    const iconObserver = new IntersectionObserver((entries, iconObserver) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const icon = entry.target;
                icon.classList.add('animate-pop-wiggle');
                iconObserver.unobserve(icon);
            }
        });
    }, { threshold: 0.5 }); 

    document.querySelectorAll('.section-icon').forEach(icon => iconObserver.observe(icon));

    updateScrollFeatures();
});

// Manually trigger menu link click animations
document.querySelectorAll('nav a.menu-link').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if(targetId === '#' || targetId === '') return;
        
        const targetSection = document.querySelector(targetId);
        if(targetSection) {
            let icon = targetSection.querySelector('.section-icon');
            
            if(!icon && targetSection.closest('#kurallar')) {
                icon = document.querySelector('#kurallar .section-icon');
            }

            if(icon) {
                icon.classList.remove('animate-pop-wiggle');
                void icon.offsetWidth; // trigger reflow
                
                setTimeout(() => {
                    icon.classList.add('animate-pop-wiggle');
                }, 400);
            }
        }
    });
});