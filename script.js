// Add a smooth fade-in effect when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroText = document.querySelector('.hero-left');
    heroText.style.opacity = "0";
    heroText.style.transform = "translateX(-20px)";

    setTimeout(() => {
        heroText.style.transition = "all 0.8s ease-out";
        heroText.style.opacity = "1";
        heroText.style.transform = "translateX(0)";
    }, 200);
});

// Example: Log a message when a user clicks 'Notes'
const notesLink = document.querySelectorAll('.nav-links a')[2];
notesLink.addEventListener('click', () => {
    console.log("Navigating to the Notes repository...");
});
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlides(n) {
    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;

    // Hide all slides
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Show current
    slides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
}

function moveSlide(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}
document.addEventListener('DOMContentLoaded', () => {
    // 1. LOGIN STATUS CHECK 
    const navAuthSection = document.getElementById('navAuthSection');
    const userName = localStorage.getItem('userName');

    if (userName && navAuthSection) {
        // Agar user login hai, to Login/Signup buttons hata kar Name aur Logout dikhao
        navAuthSection.innerHTML = `
            <span style="margin-right: 15px; font-weight: 600; color: #333;">Hi, ${userName}</span>
            <button onclick="logoutUser()" class="btn-outline" style="cursor:pointer">Logout</button>
        `;

        // Home page ke buttons ka rasta badal do (ab seedha notes.html par jayenge)
        const allUploadBtns = document.querySelectorAll('.btn-upload');
        allUploadBtns.forEach(btn => {
            btn.href = "notes.html";
        });

        // Nav bar ke 'Notes' link ko bhi update karein
        const notesNavLink = document.querySelector('.nav-links a[href="login.html"]');
        if (notesNavLink) notesNavLink.href = "notes.html";
    }

});

// Logout Function (Ise kisi function ke andar mat rakhna, bahar rakho)
function logoutUser() {
    localStorage.removeItem('userName');
    alert("Logged out successfully!");
    window.location.href = 'index.html'; // Page refresh ho jayega aur buttons wapas aa jayenge
}

// Auto slide every 5 seconds
setInterval(() => {
    moveSlide(1);
}, 5000);
const stats = document.querySelectorAll('.stat-card h3');

const animateStats = () => {
    stats.forEach(stat => {
        const target = parseInt(stat.innerText);
        let count = 0;
        const speed = target / 100;

        const updateCount = () => {
            if (count < target) {
                count += speed;
                stat.innerText = Math.ceil(count) + (stat.innerText.includes('+') ? '+' : '');
                setTimeout(updateCount, 20);
            } else {
                stat.innerText = target + (stat.innerText.includes('K') ? 'K+' : '+');
            }
        };
        updateCount();
    });
};

// Intersection Observer to trigger when visible
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelector('.stats-grid').forEach(grid => observer.observe(grid));
// Footer Newsletter Logic
const footerForm = document.querySelector('.subscribe-form');

if (footerForm) {
    footerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = footerForm.querySelector('input').value;
        if (email) {
            alert(`Welcome to the hustle, ${email}! We'll notify you soon.`);
            footerForm.reset();
        }
    });
}
