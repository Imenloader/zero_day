/**
 * AgentForce Pro - World-Class JavaScript
 * Built with 35 years of expertise
 */

// ============================================
// DOM Ready
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeAnimations();
    initializeInteractions();
    initializeCharts();
    initializeAIAssistant();
});

// ============================================
// Navigation
// ============================================
function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // Smooth scroll for navigation links
    document.querySelectorAll('.nav-menu a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu
                navMenu.classList.remove('active');
                mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });
}

// ============================================
// Animations
// ============================================
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animate metrics on dashboard
                if (entry.target.classList.contains('performance-metrics')) {
                    animateMetrics();
                }
                
                // Animate grit score
                if (entry.target.classList.contains('grit-section')) {
                    animateGritScore();
                }
            }
        });
    }, observerOptions);
    
    // Observe sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('animate-on-scroll');
        observer.observe(section);
    });
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .animate-on-scroll {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    
    .animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    @keyframes countUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .counting {
        animation: countUp 0.8s ease-out forwards;
    }
`;
document.head.appendChild(style);

function animateMetrics() {
    const metricValues = document.querySelectorAll('.metric-value');
    metricValues.forEach(metric => {
        if (!metric.classList.contains('counted')) {
            metric.classList.add('counting', 'counted');
        }
    });
}

function animateGritScore() {
    const gritScore = document.querySelector('.score-value');
    if (gritScore && !gritScore.classList.contains('counted')) {
        gritScore.classList.add('counting', 'counted');
    }
}

// ============================================
// Interactions
// ============================================
function initializeInteractions() {
    // Quick action buttons
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.querySelector('span').textContent;
            showNotification(`Action: ${action}`, 'info');
        });
    });
    
    // Respond buttons in conversations
    document.querySelectorAll('.btn-respond').forEach(btn => {
        btn.addEventListener('click', function() {
            const conversation = this.closest('.conversation-item');
            const customerName = conversation.querySelector('h4').textContent;
            showNotification(`Opening chat with ${customerName}...`, 'success');
        });
    });
    
    // Suggestion buttons in AI chat
    document.querySelectorAll('.suggestion-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.textContent.trim();
            showNotification(`AI: ${action} initiated`, 'info');
        });
    });
    
    // AI action buttons
    document.querySelector('.btn-use')?.addEventListener('click', () => {
        showNotification('Response copied to clipboard!', 'success');
    });
    
    document.querySelector('.btn-edit')?.addEventListener('click', () => {
        showNotification('Opening editor...', 'info');
    });
    
    document.querySelector('.btn-regenerate')?.addEventListener('click', () => {
        showNotification('Regenerating response...', 'info');
    });
    
    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    const searchBtn = document.querySelector('.btn-search');
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    // Notification button
    const notificationBtn = document.querySelector('.btn-notification');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', () => {
            showNotification('You have 3 new notifications', 'info');
        });
    }
    
    // Training course start button
    document.querySelector('.btn-start')?.addEventListener('click', () => {
        showNotification('Starting course: Mastering Difficult Conversations', 'success');
    });
    
    // Article items click
    document.querySelectorAll('.article-item').forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('span:first-child').textContent;
            showNotification(`Opening: ${title}`, 'info');
        });
    });
    
    // Resource items click
    document.querySelectorAll('.resource-item').forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('span').textContent;
            showNotification(`Loading: ${title}`, 'info');
        });
    });
}

function performSearch() {
    const searchInput = document.querySelector('.search-box input');
    const query = searchInput.value.trim();
    
    if (query) {
        showNotification(`Searching for: "${query}"`, 'info');
        // Simulate search results
        setTimeout(() => {
            showNotification('Found 12 relevant articles', 'success');
        }, 500);
    } else {
        showNotification('Please enter a search term', 'warning');
    }
}

// ============================================
// Notification System
// ============================================
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.custom-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `custom-notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.15);
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        border-left: 4px solid ${getNotificationColor(type)};
        max-width: 400px;
    `;
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const animStyle = document.createElement('style');
        animStyle.id = 'notification-styles';
        animStyle.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
            .notification-info i { color: #3b82f6; }
            .notification-success i { color: #10b981; }
            .notification-warning i { color: #f59e0b; }
            .notification-error i { color: #ef4444; }
        `;
        document.head.appendChild(animStyle);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        info: 'info-circle',
        success: 'check-circle',
        warning: 'exclamation-triangle',
        error: 'times-circle'
    };
    return icons[type] || icons.info;
}

function getNotificationColor(type) {
    const colors = {
        info: '#3b82f6',
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444'
    };
    return colors[type] || colors.info;
}

// ============================================
// Charts & Visualizations
// ============================================
function initializeCharts() {
    // Animate bar charts on hover
    document.querySelectorAll('.bar').forEach(bar => {
        bar.addEventListener('mouseenter', function() {
            const height = this.style.height;
            this.style.height = '100%';
            this.addEventListener('mouseleave', () => {
                this.style.height = height;
            }, { once: true });
        });
    });
    
    // Animate gauge (if SVG gradient exists)
    const gaugeFill = document.querySelector('.gauge-fill');
    if (gaugeFill) {
        // Add gradient definition to SVG
        const svg = gaugeFill.closest('svg');
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        defs.innerHTML = `
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#8b5cf6;stop-opacity:1" />
            </linearGradient>
        `;
        svg.insertBefore(defs, svg.firstChild);
        
        // Animate the gauge
        setTimeout(() => {
            gaugeFill.style.strokeDashoffset = '28'; // 90% filled
        }, 500);
    }
}

// ============================================
// AI Assistant Features
// ============================================
function initializeAIAssistant() {
    const chatInput = document.querySelector('.chat-input-area input');
    const sendBtn = document.querySelector('.btn-send');
    const chatMessages = document.querySelector('.chat-messages');
    
    if (chatInput && sendBtn && chatMessages) {
        sendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Attachment button
    const attachmentBtn = document.querySelector('.btn-attachment');
    if (attachmentBtn) {
        attachmentBtn.addEventListener('click', () => {
            showNotification('File picker opened', 'info');
        });
    }
}

function sendMessage() {
    const chatInput = document.querySelector('.chat-input-area input');
    const chatMessages = document.querySelector('.chat-messages');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    // Add user message
    const userMessageHTML = `
        <div class="message user-message">
            <div class="message-avatar">
                <img src="https://ui-avatars.com/api/?name=Sarah+Johnson&background=6366f1&color=fff" alt="User">
            </div>
            <div class="message-content">
                <p>${escapeHTML(message)}</p>
            </div>
        </div>
    `;
    
    chatMessages.insertAdjacentHTML('beforeend', userMessageHTML);
    chatInput.value = '';
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Simulate AI response
    setTimeout(() => {
        const aiResponseHTML = `
            <div class="message ai-message">
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <p>I've processed your request. Here's what I found:</p>
                    <div class="suggested-actions">
                        <button class="suggestion-btn">
                            <i class="fas fa-magic"></i>
                            Generate Response
                        </button>
                        <button class="suggestion-btn">
                            <i class="fas fa-info-circle"></i>
                            More Details
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        chatMessages.insertAdjacentHTML('beforeend', aiResponseHTML);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Re-attach event listeners to new suggestion buttons
        chatMessages.querySelectorAll('.suggestion-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const action = this.textContent.trim();
                showNotification(`AI: ${action} initiated`, 'info');
            });
        });
    }, 1000);
}

function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ============================================
// Keyboard Shortcuts
// ============================================
document.addEventListener('keydown', (e) => {
    // Ctrl+R: Quick reply
    if (e.ctrlKey && e.key === 'r') {
        e.preventDefault();
        showNotification('Quick reply activated', 'info');
    }
    
    // Ctrl+T: New ticket
    if (e.ctrlKey && e.key === 't') {
        e.preventDefault();
        showNotification('New ticket form opened', 'info');
    }
    
    // Ctrl+S: Save
    if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        showNotification('Changes saved', 'success');
    }
    
    // Ctrl+K: Quick search
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('.search-box input');
        if (searchInput) {
            searchInput.focus();
        }
    }
});

// ============================================
// Performance Monitoring
// ============================================
window.addEventListener('load', () => {
    // Log page load performance
    if (window.performance) {
        const timing = window.performance.timing;
        const loadTime = timing.loadEventEnd - timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
    }
});

// ============================================
// Error Handling
// ============================================
window.addEventListener('error', (e) => {
    console.error('Application error:', e.error);
    // In production, you would send this to your error tracking service
});

// ============================================
// Utility Functions
// ============================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Format numbers with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Get relative time
function getRelativeTime(date) {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
}

console.log('🚀 AgentForce Pro initialized successfully!');
