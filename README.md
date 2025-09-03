# Sahayak - Educational AI Assistant Interface

A modern, clean, and interactive web interface for an educational AI assistant designed to help both students and teachers with various learning and teaching tasks.

## Features

### 🎨 Design
- **Modern Purple & White Theme**: Clean gradient backgrounds with professional styling
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations**: Engaging micro-interactions and transitions throughout
- **Accessible**: Keyboard navigation and focus states for better usability

### 🤖 Interactive Mascot
- **Animated Teacher Character**: Friendly mascot in the center of the screen
- **Eye Tracking**: Eyes and pupils follow your cursor movement
- **Natural Animations**: Blinking, waving hands, head tilts, and floating motion
- **Interactive Speech**: Click the mascot to trigger animations and speech bubbles
- **Random Behaviors**: Periodic head tilts and changing speech messages

### 📚 Student Tools

#### 1. Smart Notes Generator
- Upload or paste notes for AI-powered summarization
- Generate summaries and highlight key points
- Download processed notes as PDF
- Drag & drop file upload support

#### 2. Assignment Helper
- Input assignment topics and questions
- Get AI-generated hints and suggestions
- Generate draft responses
- Plagiarism checking capabilities

#### 3. Study Schedule Planner
- Interactive calendar with drag-and-drop functionality
- AI-recommended optimal study times
- Visual study session planning
- Daily/weekly/monthly views

#### 4. Resource Recommender
- Search for educational resources (books, videos, papers)
- Advanced filtering by type, level, and pricing
- Curated recommendations based on learning needs
- Export resource lists

### 👨‍🏫 Teacher Tools

#### 1. Lesson Plan Creator
- Structured form for lesson planning
- AI-generated lesson content and activities
- PDF export and presentation slide generation
- Learning outcome tracking

#### 2. Student Progress Tracker
- Comprehensive dashboard with student performance metrics
- Filter by class and subject
- Visual progress indicators and charts
- Export functionality for reports

#### 3. Analytics Dashboard
- Interactive charts showing performance trends
- Class participation metrics
- Engagement insights with visual data
- Time-based filtering options

#### 4. AI Teaching Methods
- Library of innovative teaching strategies
- Filter by methodology tags (Gamification, Project-based, etc.)
- Interactive activity suggestions
- Bookmark favorite methods

## Technical Implementation

### Files Structure
```
sahayak/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling with animations
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

### Technologies Used
- **HTML5**: Semantic structure with accessibility features
- **CSS3**: Advanced animations, gradients, and responsive design
- **Vanilla JavaScript**: Interactive functionality without external dependencies
- **Font Awesome**: Icon library for consistent iconography
- **Google Fonts**: Inter font family for modern typography

### Key Features Implementation

#### Mascot Animations
- **Eye Tracking**: Mathematical calculations for realistic pupil movement
- **Blinking Animation**: Periodic CSS keyframe animation
- **Floating Motion**: Continuous up-down movement
- **Wave Gestures**: Alternating arm movements
- **Head Tilts**: Random rotation animations

#### Interactive Elements
- **Modal System**: Overlay windows for detailed tool interfaces
- **Form Handling**: Dynamic form submission with loading states
- **File Upload**: Drag & drop with visual feedback
- **Search Functionality**: Real-time search with loading indicators
- **Calendar Interface**: Interactive date selection with visual feedback

#### Responsive Design
- **Grid Layout**: CSS Grid for flexible column arrangement
- **Mobile-First**: Progressive enhancement for larger screens
- **Touch-Friendly**: Appropriate sizing for mobile interactions
- **Performance**: Optimized animations and debounced events

## Usage Instructions

### Getting Started
1. Open `index.html` in a modern web browser
2. The interface will load with the animated mascot in the center
3. Use the left column for student tools and right column for teacher tools

### Navigation
- **Mouse Interaction**: Move your cursor to see the mascot's eyes follow
- **Keyboard Shortcuts**: 
  - `Alt + 1-8`: Quick access to tool cards
  - `Alt + M`: Interact with mascot
  - `Escape`: Close any open modal
- **Touch Support**: Full touch interface for mobile devices

### Tool Usage
1. Click any tool card to access its functionality
2. Use the primary action buttons to start main tasks
3. Secondary buttons provide additional options
4. Modal windows provide detailed interfaces for complex tasks

### File Uploads
- Click upload areas or drag files directly
- Supported formats: .txt, .pdf, .doc, .docx
- Visual feedback during upload and processing

### Calendar Planning
- Click dates to select study sessions
- Pre-populated study days shown in purple
- Hover effects and smooth transitions

## Customization

### Color Theme
The interface uses CSS custom properties for easy theming:
- Primary: `#667eea` (Purple Blue)
- Secondary: `#764ba2` (Deep Purple)
- Background: Linear gradient between primary colors
- Text: Various shades of gray for hierarchy

### Animations
All animations can be customized in the CSS:
- Mascot floating: `float` animation (3s duration)
- Eye blinking: `blink` animation (4s interval)
- Arm waving: `wave-left` and `wave-right` animations
- Card hover effects: Transform and shadow transitions

### Content
- Speech messages can be modified in the `speechMessages` array
- Tool descriptions and functionality can be updated in HTML
- Sample data can be replaced with real API connections

## Performance Optimizations

- **Debounced Events**: Mouse movements optimized for 60fps
- **Intersection Observer**: Scroll-triggered animations
- **CSS Transitions**: Hardware-accelerated animations
- **Lazy Loading**: Modal content loaded on demand
- **Responsive Images**: Scalable vector icons

## Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Future Enhancements
- Dark mode toggle
- PWA capabilities with service worker
- Real AI backend integration
- Advanced chart libraries (Chart.js, D3.js)
- Internationalization support
- Voice interaction capabilities

## Development
To extend functionality:
1. Add new tool cards to the HTML structure
2. Implement corresponding modal content
3. Add JavaScript event handlers
4. Style with consistent CSS patterns

For production deployment:
- Minify CSS and JavaScript files
- Optimize images and fonts
- Implement proper error handling
- Add security measures for file uploads
- Connect to real AI services and databases

---

**Sahayak** - Making education more interactive and engaging through AI-powered assistance.
