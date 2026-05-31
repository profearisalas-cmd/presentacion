// Active presentation state
let currentSlide = 0;
const totalSlides = 6;

// Navigation functions
function goToSlide(slideIndex) {
    if (slideIndex < 0 || slideIndex >= totalSlides) return;
    
    // Deactivate previous slide
    const activeSlide = document.querySelector('.slide.active');
    if (activeSlide) {
        activeSlide.classList.remove('active');
    }
    
    // Activate new slide
    const targetSlide = document.getElementById(`slide-${slideIndex}`);
    if (targetSlide) {
        targetSlide.classList.add('active');
    }
    
    // Update navbar active state
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach((item, idx) => {
        if (idx === slideIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // Update footer indicators
    const dots = document.querySelectorAll('.indicator-dot');
    dots.forEach((dot, idx) => {
        if (idx === slideIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
    
    // Update footer buttons state
    const btnPrev = document.getElementById('btn-prev-slide');
    const btnNext = document.getElementById('btn-next-slide');
    
    if (slideIndex === 0) {
        btnPrev.classList.add('disabled');
    } else {
        btnPrev.classList.remove('disabled');
    }
    
    if (slideIndex === totalSlides - 1) {
        btnNext.classList.add('disabled');
    } else {
        btnNext.classList.remove('disabled');
    }
    
    // Specialized animations for specific slides
    if (slideIndex === 3) {
        // Trigger roadmap line animation
        animateRoadmapLine(1); // Set to stop 1 default
    }
    
    currentSlide = slideIndex;
}

function changeSlide(direction) {
    const target = currentSlide + direction;
    if (target >= 0 && target < totalSlides) {
        goToSlide(target);
    }
}

// Tablet Interactions (Slide 3)
function switchTabletScreen(screenId, buttonElement) {
    // Update active control button styling
    const controls = document.querySelectorAll('.control-btn');
    controls.forEach(ctrl => ctrl.classList.remove('active'));
    buttonElement.classList.add('active');
    
    // Update tablet screen contents
    const screens = document.querySelectorAll('.instrument-screen');
    screens.forEach(screen => screen.classList.remove('active'));
    
    const targetScreen = document.getElementById(`screen-${screenId}`);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
}

// Roadmap Timeline Interactions (Slide 4)
function activateRoadmapStop(stopNumber, element) {
    // Update active stop dot styling
    const stops = document.querySelectorAll('.roadmap-stop');
    stops.forEach(stop => stop.classList.remove('active'));
    element.classList.add('active');
    
    // Animate the active SVG stroke length
    animateRoadmapLine(stopNumber);
    
    // Update detail text display
    const details = document.querySelectorAll('.stop-detail-content');
    details.forEach(det => det.classList.remove('active'));
    
    const targetDetail = document.getElementById(`detail-stop-${stopNumber}`);
    if (targetDetail) {
        targetDetail.classList.add('active');
    }
}

function animateRoadmapLine(stopNumber) {
    const stroke = document.querySelector('.roadmap-active-stroke');
    if (!stroke) return;
    
    // Scale SVG stroke-dashoffset based on stops. Max length is roughly 1000.
    // Stop 1: ~800, Stop 2: ~600, Stop 3: ~400, Stop 4: ~200, Stop 5: 0
    const offsets = {
        1: 850,
        2: 650,
        3: 450,
        4: 250,
        5: 0
    };
    
    const targetOffset = offsets[stopNumber] !== undefined ? offsets[stopNumber] : 1000;
    stroke.style.strokeDashoffset = targetOffset;
}

// Reflection Speech Bubble Interactions (Slide 5)
function activateReflection(authorIndex, element) {
    // Update active author card styling
    const cards = document.querySelectorAll('.author-card');
    cards.forEach(card => card.classList.remove('active'));
    element.classList.add('active');
    
    // Update speech bubbles display
    const bubbleGroups = document.querySelectorAll('.speech-bubble-group');
    bubbleGroups.forEach(group => group.classList.remove('active'));
    
    const ids = ['bubble-william', 'bubble-diana', 'bubble-aristarco'];
    const targetId = ids[authorIndex];
    const targetGroup = document.getElementById(targetId);
    if (targetGroup) {
        targetGroup.classList.add('active');
    }
}

// Enable keyboard arrow controls
document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        changeSlide(1);
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        changeSlide(-1);
    }
});

// Initialize first slide on load
document.addEventListener('DOMContentLoaded', () => {
    goToSlide(0);
});
