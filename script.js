// Global variables
let currentModal = null;
let mascotPupils = null;
let mascotElement = null;

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeMascot();
    initializeModals();
    initializeToolCards();
    initializeFilters();
    initializeForms();
    initializeCalendar();
    initializeCharts();
    addAnimationListeners();
});

// Mascot functionality
function initializeMascot() {
    mascotElement = document.querySelector('.mascot');
    mascotPupils = document.querySelectorAll('.pupil');
    
    if (mascotElement && mascotPupils.length > 0) {
        // Add cursor following functionality
        document.addEventListener('mousemove', handleMouseMove);
        
        // Add random head tilts
        setInterval(randomHeadTilt, 5000);
        
        // Add random speech bubbles
        setInterval(randomSpeech, 10000);
        
        // Add click interaction
        mascotElement.addEventListener('click', mascotClickHandler);
    }
}

function handleMouseMove(e) {
    if (!mascotPupils || mascotPupils.length === 0) return;
    
    const mascotRect = mascotElement.getBoundingClientRect();
    const mascotCenterX = mascotRect.left + mascotRect.width / 2;
    const mascotCenterY = mascotRect.top + mascotRect.height / 4; // Eyes are in upper part
    
    const deltaX = e.clientX - mascotCenterX;
    const deltaY = e.clientY - mascotCenterY;
    
    const angle = Math.atan2(deltaY, deltaX);
    const distance = Math.min(Math.sqrt(deltaX * deltaX + deltaY * deltaY), 3);
    
    const pupilX = Math.cos(angle) * distance * 0.5;
    const pupilY = Math.sin(angle) * distance * 0.5;
    
    mascotPupils.forEach(pupil => {
        pupil.style.transform = `translate(${pupilX}px, ${pupilY}px)`;
    });
}

function randomHeadTilt() {
    if (!mascotElement) return;
    
    const head = mascotElement.querySelector('.mascot-head');
    if (head) {
        const tilt = (Math.random() - 0.5) * 10; // -5 to 5 degrees
        head.style.transform = `rotate(${tilt}deg)`;
        
        setTimeout(() => {
            head.style.transform = 'rotate(0deg)';
        }, 2000);
    }
}

const speechMessages = [
    "Hello! I'm here to help you learn and teach more effectively!",
    "Ready to explore some amazing learning tools?",
    "Let's make education more engaging together!",
    "I love helping students and teachers succeed!",
    "What would you like to learn today?",
    "Teaching is my passion - how can I assist you?",
    "Every student learns differently - I'm here to adapt!",
    "Knowledge is power - let's unlock it together!"
];

function randomSpeech() {
    const speechBubble = document.querySelector('.mascot-speech-bubble p');
    if (speechBubble) {
        const randomMessage = speechMessages[Math.floor(Math.random() * speechMessages.length)];
        
        // Add fade out effect
        speechBubble.style.opacity = '0';
        
        setTimeout(() => {
            speechBubble.textContent = randomMessage;
            speechBubble.style.opacity = '1';
        }, 300);
    }
}

function mascotClickHandler() {
    // Add bounce animation
    mascotElement.style.animation = 'none';
    setTimeout(() => {
        mascotElement.style.animation = 'float 3s ease-in-out infinite';
    }, 100);
    
    // Trigger wave animation
    const arms = document.querySelectorAll('.arm');
    arms.forEach(arm => {
        arm.style.animationDuration = '0.5s';
        setTimeout(() => {
            arm.style.animationDuration = '3s';
        }, 1000);
    });
    
    // Show excited speech
    randomSpeech();
}

// Modal functionality
function initializeModals() {
    // Close modal when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && currentModal) {
            closeModal(currentModal);
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        currentModal = modalId;
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Focus first input in modal
        const firstInput = modal.querySelector('input, textarea, select');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
        
        // Load modal-specific content
        loadModalContent(modalId);
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        currentModal = null;
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    }
}

function loadModalContent(modalId) {
    switch(modalId) {
        case 'planner-modal':
            populateCalendar();
            break;
        case 'resources-modal':
            populateResources();
            break;
        case 'analytics-modal':
            renderCharts();
            break;
        case 'methods-modal':
            initializeMethodFilters();
            break;
        case 'progress-modal':
            loadProgressData();
            break;
    }
}

// Tool Cards functionality
function initializeToolCards() {
    const toolCards = document.querySelectorAll('.tool-card');
    
    toolCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Filter functionality
function initializeFilters() {
    const tagFilters = document.querySelectorAll('.tag-filters .tag');
    
    tagFilters.forEach(tag => {
        tag.addEventListener('click', function() {
            // Remove active class from all tags
            tagFilters.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tag
            this.classList.add('active');
            
            // Filter content based on selected tag
            filterMethodsByTag(this.textContent);
        });
    });
}

function filterMethodsByTag(tagName) {
    const methodItems = document.querySelectorAll('.method-item');
    
    methodItems.forEach(item => {
        if (tagName === 'All') {
            item.style.display = 'block';
        } else {
            const itemTags = item.querySelectorAll('.method-tags .tag');
            let hasTag = false;
            
            itemTags.forEach(itemTag => {
                if (itemTag.textContent === tagName) {
                    hasTag = true;
                }
            });
            
            item.style.display = hasTag ? 'block' : 'none';
        }
    });
}

// Form functionality
function initializeForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this);
        });
    });
    
    // File upload functionality
    initializeFileUploads();
    
    // Search functionality
    initializeSearchInputs();
}

function handleFormSubmission(form) {
    const formData = new FormData(form);
    const submitButton = form.querySelector('.btn-primary');
    
    if (submitButton) {
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        submitButton.disabled = true;
        
        // Simulate processing
        setTimeout(() => {
            submitButton.innerHTML = '<i class="fas fa-check"></i> Completed!';
            
            setTimeout(() => {
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                showSuccessMessage('Your request has been processed successfully!');
            }, 2000);
        }, 2000);
    }
}

function initializeFileUploads() {
    const uploadAreas = document.querySelectorAll('.upload-area');
    
    uploadAreas.forEach(area => {
        const fileInput = area.querySelector('input[type="file"]');
        
        area.addEventListener('click', () => fileInput.click());
        
        area.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = '#764ba2';
            this.style.backgroundColor = 'rgba(102, 126, 234, 0.1)';
        });
        
        area.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.style.borderColor = '#667eea';
            this.style.backgroundColor = 'transparent';
        });
        
        area.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = '#667eea';
            this.style.backgroundColor = 'transparent';
            
            const files = e.dataTransfer.files;
            handleFileUpload(files, area);
        });
        
        if (fileInput) {
            fileInput.addEventListener('change', function(e) {
                handleFileUpload(this.files, area);
            });
        }
    });
}

function handleFileUpload(files, uploadArea) {
    if (files.length > 0) {
        const file = files[0];
        const fileName = file.name;
        
        uploadArea.innerHTML = `
            <i class="fas fa-check-circle" style="color: #28a745;"></i>
            <p style="color: #28a745;">File uploaded: ${fileName}</p>
            <small>Click to change file</small>
        `;
        
        // Add processing simulation
        setTimeout(() => {
            showSuccessMessage(`File "${fileName}" has been processed successfully!`);
        }, 1500);
    }
}

function initializeSearchInputs() {
    const searchInputs = document.querySelectorAll('.search-input');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            // Implement search functionality based on context
            performSearch(searchTerm, input);
        });
    });
}

function performSearch(searchTerm, inputElement) {
    // This would typically connect to a real search API
    console.log('Searching for:', searchTerm);
    
    // For demo purposes, show loading state
    if (searchTerm.length > 2) {
        inputElement.style.borderColor = '#667eea';
        inputElement.style.background = 'url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEwIDJBOCA4IDAgMSAwIDEwIDJaIiBzdHJva2U9IiM2NjdlZWEiIHN0cm9rZS13aWR0aD0iMiIvPgo8L3N2Zz4K") no-repeat right 12px center';
        
        setTimeout(() => {
            inputElement.style.background = 'white';
        }, 1000);
    }
}

// Calendar functionality
function initializeCalendar() {
    const calendarNavs = document.querySelectorAll('.calendar-nav');
    
    calendarNavs.forEach(nav => {
        nav.addEventListener('click', function() {
            const isNext = this.textContent === '>';
            navigateCalendar(isNext);
        });
    });
}

function populateCalendar() {
    const calendarGrid = document.querySelector('.calendar-grid');
    if (!calendarGrid) return;
    
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const daysInMonth = 31;
    const startDay = 3; // Starting on Wednesday for March 2024
    
    calendarGrid.innerHTML = '';
    
    // Add day headers
    daysOfWeek.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.style.cssText = `
            padding: 8px;
            font-weight: 600;
            text-align: center;
            color: #667eea;
            background: white;
            border-radius: 6px;
        `;
        dayHeader.textContent = day;
        calendarGrid.appendChild(dayHeader);
    });
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.style.cssText = 'padding: 12px; background: transparent;';
        calendarGrid.appendChild(emptyCell);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = document.createElement('div');
        dayCell.style.cssText = `
            padding: 12px;
            text-align: center;
            background: white;
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.3s ease;
            margin: 2px;
        `;
        
        // Add study sessions for some days
        if ([5, 12, 18, 25].includes(day)) {
            dayCell.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
            dayCell.style.color = 'white';
            dayCell.innerHTML = `${day}<br><small>Study</small>`;
        } else {
            dayCell.textContent = day;
        }
        
        dayCell.addEventListener('click', () => selectCalendarDay(day, dayCell));
        dayCell.addEventListener('mouseenter', () => {
            dayCell.style.transform = 'scale(1.1)';
            dayCell.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        });
        dayCell.addEventListener('mouseleave', () => {
            dayCell.style.transform = 'scale(1)';
            dayCell.style.boxShadow = 'none';
        });
        
        calendarGrid.appendChild(dayCell);
    }
}

function selectCalendarDay(day, cellElement) {
    // Remove selection from all cells
    const allCells = document.querySelectorAll('.calendar-grid > div');
    allCells.forEach(cell => {
        cell.style.border = 'none';
    });
    
    // Add selection to clicked cell
    cellElement.style.border = '2px solid #764ba2';
    
    showSuccessMessage(`Selected day ${day} for study planning!`);
}

function navigateCalendar(isNext) {
    const monthTitle = document.querySelector('.calendar-header h3');
    if (monthTitle) {
        // This would typically handle month navigation
        monthTitle.style.opacity = '0.5';
        setTimeout(() => {
            monthTitle.style.opacity = '1';
        }, 300);
    }
}

// Chart functionality
function initializeCharts() {
    // Initialize chart placeholders with animated content
    setTimeout(renderCharts, 500);
}

function renderCharts() {
    const chartPlaceholders = document.querySelectorAll('.chart-placeholder');
    
    chartPlaceholders.forEach((placeholder, index) => {
        // Clear existing content
        placeholder.innerHTML = '';
        
        // Create a simple animated chart representation
        const chartType = ['Performance Trends', 'Class Participation', 'Engagement Insights'][index] || 'Chart';
        
        placeholder.innerHTML = `
            <div style="display: flex; align-items: end; justify-content: space-around; height: 100%; padding: 20px;">
                ${createChartBars(chartType)}
            </div>
            <div style="position: absolute; top: 10px; left: 10px; font-size: 12px; color: #999;">
                ${chartType}
            </div>
        `;
        
        // Animate bars
        const bars = placeholder.querySelectorAll('.chart-bar');
        bars.forEach((bar, barIndex) => {
            setTimeout(() => {
                bar.style.height = `${Math.random() * 80 + 20}%`;
            }, barIndex * 200);
        });
    });
}

function createChartBars(chartType) {
    const barCount = 6;
    const colors = ['#667eea', '#764ba2', '#667eea', '#764ba2', '#667eea', '#764ba2'];
    
    let barsHTML = '';
    for (let i = 0; i < barCount; i++) {
        barsHTML += `
            <div class="chart-bar" style="
                width: 30px;
                height: 0;
                background: linear-gradient(135deg, ${colors[i]}, ${colors[(i + 1) % colors.length]});
                border-radius: 4px 4px 0 0;
                transition: height 0.8s ease;
                margin: 0 2px;
            "></div>
        `;
    }
    return barsHTML;
}

// Resources functionality
function populateResources() {
    const resourcesList = document.querySelector('.resources-list');
    if (!resourcesList) return;
    
    const sampleResources = [
        {
            title: "Introduction to Machine Learning",
            type: "Book",
            level: "Beginner",
            price: "Free",
            author: "Dr. Sarah Johnson"
        },
        {
            title: "Advanced Mathematics Explained",
            type: "Video Series",
            level: "Advanced",
            price: "Paid",
            author: "Prof. Michael Chen"
        },
        {
            title: "Research Methods in Education",
            type: "Research Paper",
            level: "Intermediate",
            price: "Free",
            author: "Educational Research Institute"
        },
        {
            title: "Interactive Physics Simulations",
            type: "Interactive Tool",
            level: "Beginner",
            price: "Free",
            author: "PhysicsLab Online"
        }
    ];
    
    resourcesList.innerHTML = sampleResources.map(resource => `
        <div class="resource-item" style="
            background: white;
            padding: 16px;
            border-radius: 8px;
            margin-bottom: 12px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            transition: all 0.3s ease;
            cursor: pointer;
        " onmouseover="this.style.transform='translateX(8px)'" onmouseout="this.style.transform='translateX(0)'">
            <h4 style="color: #333; margin-bottom: 8px;">${resource.title}</h4>
            <p style="color: #666; margin-bottom: 8px;">by ${resource.author}</p>
            <div style="display: flex; gap: 8px; margin-bottom: 8px;">
                <span class="tag" style="background: #667eea; color: white; padding: 4px 8px; border-radius: 12px; font-size: 0.75rem;">${resource.type}</span>
                <span class="tag" style="background: #f8f9fa; color: #667eea; padding: 4px 8px; border-radius: 12px; font-size: 0.75rem;">${resource.level}</span>
                <span class="tag" style="background: ${resource.price === 'Free' ? '#28a745' : '#dc3545'}; color: white; padding: 4px 8px; border-radius: 12px; font-size: 0.75rem;">${resource.price}</span>
            </div>
        </div>
    `).join('');
}

// Progress tracking functionality
function loadProgressData() {
    const progressDashboard = document.querySelector('.progress-dashboard');
    if (!progressDashboard) return;
    
    // Animate the stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        const h4 = card.querySelector('h4');
        if (h4) {
            const finalValue = parseInt(h4.textContent);
            let currentValue = 0;
            
            const increment = Math.ceil(finalValue / 50);
            const timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= finalValue) {
                    currentValue = finalValue;
                    clearInterval(timer);
                }
                h4.textContent = h4.textContent.includes('%') ? `${currentValue}%` : currentValue;
            }, 30);
        }
    });
}

// Method filters functionality
function initializeMethodFilters() {
    const methodItems = document.querySelectorAll('.method-item');
    
    methodItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), white)';
            this.style.borderLeft = '4px solid #667eea';
            
            setTimeout(() => {
                this.style.background = '#f8f9fa';
                this.style.borderLeft = 'none';
            }, 2000);
        });
    });
}

// Animation listeners
function addAnimationListeners() {
    // Add intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all tool cards
    const toolCards = document.querySelectorAll('.tool-card');
    toolCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
}

// Utility functions
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success';
    successDiv.textContent = message;
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        animation: slideInRight 0.5s ease;
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(successDiv);
        }, 500);
    }, 3000);
}

function showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        animation: slideInRight 0.5s ease;
    `;
    
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
        errorDiv.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(errorDiv);
        }, 500);
    }, 3000);
}

// Add slide animations to CSS dynamically
const slideAnimations = `
@keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}

@keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
}
`;

const style = document.createElement('style');
style.textContent = slideAnimations;
document.head.appendChild(style);

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Alt + 1-8 for quick access to tools
    if (e.altKey && e.key >= '1' && e.key <= '8') {
        e.preventDefault();
        const toolIndex = parseInt(e.key) - 1;
        const toolCards = document.querySelectorAll('.tool-card');
        if (toolCards[toolIndex]) {
            toolCards[toolIndex].scrollIntoView({ behavior: 'smooth' });
            toolCards[toolIndex].style.outline = '2px solid #667eea';
            setTimeout(() => {
                toolCards[toolIndex].style.outline = 'none';
            }, 2000);
        }
    }
    
    // Alt + M for mascot interaction
    if (e.altKey && e.key === 'm') {
        e.preventDefault();
        mascotClickHandler();
    }
});

// Performance optimization: Debounce mouse move events
let mouseMoveTimeout;
document.addEventListener('mousemove', function(e) {
    clearTimeout(mouseMoveTimeout);
    mouseMoveTimeout = setTimeout(() => handleMouseMove(e), 16); // ~60fps
});

// Add loading states for better UX
function showLoadingState(element) {
    element.classList.add('loading');
    element.style.pointerEvents = 'none';
}

function hideLoadingState(element) {
    element.classList.remove('loading');
    element.style.pointerEvents = 'auto';
}

// Initialize theme toggle (bonus feature)
function initializeTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
        document.body.classList.add('dark-theme');
    }
}

// Add smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').slice(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Add resize handler for responsive adjustments
window.addEventListener('resize', function() {
    // Adjust mascot size on very small screens
    if (window.innerWidth < 480) {
        if (mascotElement) {
            mascotElement.style.transform = 'scale(0.8)';
        }
    } else {
        if (mascotElement) {
            mascotElement.style.transform = 'scale(1)';
        }
    }
});

// Preload assets for better performance
function preloadAssets() {
    const imagesToPreload = [
        // Add any image URLs that need preloading
    ];
    
    imagesToPreload.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', preloadAssets);

// Add service worker registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Service worker registration would go here
        console.log('Ready for service worker registration');
    });
}

// Export functions for potential module use
window.SahayakApp = {
    openModal,
    closeModal,
    showSuccessMessage,
    showErrorMessage,
    mascotClickHandler
};
