// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        themeIcon.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    }
});

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
}

// Skill Details
const skillDetails = {
    'HTML & CSS': 'I learned HTML & CSS through my coursework at King David Academy and extensive self-study. I\'ve built multiple responsive websites and understand modern CSS features like Flexbox, Grid, and animations. I continue to improve through online platforms like Codecademy and personal projects.',
    'JavaScript': 'My JavaScript journey started with school projects and expanded through online tutorials and building interactive web applications. I\'m comfortable with ES6+ features, DOM manipulation, and asynchronous programming. I love creating dynamic user experiences!',
    'Swift': 'I earned my Swift certification through Apple\'s official training workshop held at AIMS Rwanda. This comprehensive program covered Swift fundamentals, iOS app development, and Apple\'s development ecosystem. I\'m excited about building mobile applications!',
    'Python': 'Python was one of the first programming languages I explored through online resources. I\'ve used it for various projects including simple games, data analysis scripts, and automation tools. I appreciate its clean syntax and versatility.',
    'Java': 'I learned Java as part of my computer science curriculum and through online courses. I understand object-oriented programming concepts and have built desktop applications and Android apps using Java.',
    'UI/UX Design': 'My interest in UI/UX design grew from wanting to create better user experiences for my web projects. I\'ve studied design principles, color theory, and user-centered design through online courses and practical application in my projects.'
};

// Certification Details
const certDetails = {
    'ICDL': {
        description: 'International Computer Driving License - Professional Certification',
        details: '<h4>About ICDL</h4><p>The ICDL certification demonstrates comprehensive digital literacy skills covering essential computer applications, online collaboration, and IT security.</p><h4>Skills Covered</h4><ul><li>Computer Essentials</li><li>Online Essentials</li><li>Word Processing</li><li>Spreadsheets</li><li>Presentation Software</li><li>IT Security</li></ul>'
    },
    'Cisco': {
        description: 'Cisco CCNA: Introduction to Networks - Networking Fundamentals',
        details: '<h4>About Cisco Certification</h4><p>This certification provides foundational knowledge in networking concepts, infrastructure, and operations.</p><h4>Topics Covered</h4><ul><li>Network Fundamentals</li><li>IP Addressing</li><li>Network Services</li><li>Network Security</li><li>Basic Network Configuration</li></ul>'
    },
    'Swift': {
        description: 'Apple Swift Programming Certificate - Mobile Development',
        details: '<h4>About Swift Certification</h4><p>Earned through Apple\'s official Swift training workshop at AIMS Rwanda, covering iOS app development fundamentals.</p><h4>Skills Acquired</h4><ul><li>Swift Programming Language</li><li>iOS App Development</li><li>Xcode Environment</li><li>UI Design with SwiftUI</li><li>App Store Deployment Process</li></ul>'
    }
};

// Modal functionality
const skillModal = document.getElementById('skillModal');
const certModal = document.getElementById('certModal');
const skillCards = document.querySelectorAll('.skill-card');
const certCards = document.querySelectorAll('.cert-card');

// Skill modal
skillCards.forEach(card => {
    card.addEventListener('click', () => {
        const skill = card.dataset.skill;
        document.getElementById('skillTitle').textContent = skill;
        document.getElementById('skillDescription').textContent = skillDetails[skill];
        skillModal.style.display = 'block';
    });
});

// Cert modal
certCards.forEach(card => {
    card.addEventListener('click', () => {
        const cert = card.dataset.cert;
        document.getElementById('certTitle').textContent = cert + ' Certification';
        document.getElementById('certDescription').textContent = certDetails[cert].description;
        document.getElementById('certDetails').innerHTML = certDetails[cert].details;
        certModal.style.display = 'block';
    });
});

// Close modals
const closeButtons = document.querySelectorAll('.close');
closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        skillModal.style.display = 'none';
        certModal.style.display = 'none';
    });
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === skillModal) {
        skillModal.style.display = 'none';
    }
    if (e.target === certModal) {
        certModal.style.display = 'none';
    }
});

// Back to Top Button
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Fade in animation for sections
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});