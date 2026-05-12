# Demosite.com

A modern, fully-responsive website showcasing products and services with integrated chat support functionality.

## Features

- **Responsive Design** — Mobile-first layout that works seamlessly across all devices
- **Product Showcase** — Dynamic product filtering by category with smooth animations
- **Services Section** — Detailed service offerings with icons and descriptions
- **FAQ Accordion** — Expandable FAQ section with smooth collapse/expand animations
- **Contact Form** — Full contact form with email validation and success messages
- **Newsletter Signup** — Email newsletter subscription with confirmation messages
- **Chat Widget** — Integrated real-time chat widget powered by DemoChat
- **Smooth Navigation** — Sticky navigation bar with active link highlighting and mobile hamburger menu

## Project Structure

```
Demo_site/
├── index.html          # Homepage
├── about.html          # About Us page
├── contact.html        # Contact page
├── faq.html            # FAQ page
├── products.html       # Products page with filtering
├── services.html       # Services page
├── css/
│   └── styles.css      # Main stylesheet
├── js/
│   └── main.js         # Core JavaScript functionality
├── widget/
│   └── demo-widget.js  # Chat widget implementation
└── README.md           # This file
```

## Setup & Usage

### Basic Setup

1. Clone or download this repository
2. Open any HTML file in a web browser
3. No build process or dependencies required — everything runs with vanilla HTML, CSS, and JavaScript

### Features

#### Navigation
- Hamburger menu for mobile devices
- Sticky navigation bar with scroll shadow effect
- Active link highlighting for current page

#### Product Filtering
- Click category tabs to filter products
- Smooth fade animations during filtering
- "All" category shows all products

#### Contact Form
- Full form validation
- Success message display with auto-hide
- Form auto-clears after submission

#### Newsletter
- Email input with validation
- Subscription confirmation
- Auto-hide success message

#### Chat Widget
- Integrated on all pages
- Customizable primary color and agent name
- Session-based conversation history
- Typing indicators and error handling
- Mobile-responsive widget design

## Chat Widget Integration

The chat widget is powered by `demo-widget.js` and is initialized on all pages with the following configuration:

```javascript
DemoChat.init({
  apiUrl: "https://noxsz9e8n2.execute-api.us-east-1.amazonaws.com",
  primaryColor: "#2563eb",
  agentName: "Demo Assistant",
  greetingMessage: "Hi! Welcome to Demosite. How can we help?"
});
```

The widget:
- Appears as a fixed button in the bottom-right corner
- Opens an animated panel with conversation history
- Communicates with the API endpoint: `{apiUrl}/prod/demosite`
- Maintains session state across interactions
- Displays typing indicators while awaiting responses

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Colors
Primary brand color is defined in the chat widget initialization:
```javascript
primaryColor: "#2563eb"  // Blue
```

### Agent Name
Customize the chat widget agent name:
```javascript
agentName: "Demo Assistant"
```

### Greeting Message
Customize the initial greeting:
```javascript
greetingMessage: "Hi! Welcome to Demosite. How can we help?"
```

## Technologies Used

- **HTML5** — Semantic markup
- **CSS3** — Flexbox, Grid, animations
- **Vanilla JavaScript** — No frameworks, pure ES5+ compatible code
- **AWS S3** — Widget script hosting
- **AWS API Gateway** — Chat API endpoint

## File Descriptions

- **index.html** — Main landing page with hero section, featured products, testimonials, and newsletter signup
- **about.html** — Company information and team details
- **contact.html** — Contact form and company contact information
- **faq.html** — Expandable FAQ items covering common questions
- **products.html** — Full product catalog with category filtering
- **services.html** — Service offerings and descriptions
- **css/styles.css** — All styling including layout, colors, animations, and responsive design
- **js/main.js** — JavaScript for navigation, accordions, filtering, forms, and smooth scrolling
- **widget/demo-widget.js** — Vanilla JS chat widget implementation

## License

© 2025 Demosite.com. All rights reserved.
