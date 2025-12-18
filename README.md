# Dynamic Image Slider

A fully responsive, feature-rich image slider built with vanilla JavaScript and CSS. This project demonstrates a clean UI with smooth transitions, touch gestures, and dynamic aesthetic changes.

## Features

- **Responsive Layout**: Adapts seamlessly to different screen sizes, with specific adjustments for mobile devices.
- **Touch Swipe Support**: Users can swipe left or right on touch-enabled devices to navigate slides.
- **Auto-Play & Pause**: The slider advances automatically every 3 seconds. It pauses when the user hovers over the slider and resumes when the mouse leaves.
- **Interactive Navigation**:
  - Previous and Next buttons.
  - Clickable navigation dots at the bottom.
- **Dynamic Visuals**:
  - Smooth opacity transitions between slides.
  - The main heading color cycles through a predefined palette (Purple, Pink, Green, Amber, Cyan, Violet) in sync with the slides.
  - Modern linear gradient background and drop shadows for depth.
  - Interactive hover effects on navigation buttons.
  - Glowing, scaled active state for navigation dots.
- **Remote Images**: Fetches high-quality random images from [Lorem Picsum](https://picsum.photos).

## Technologies Used

- **HTML5**
- **CSS3** (Flexbox, CSS Transitions, Media Queries)
- **JavaScript** (ES6+, DOM Manipulation, Event Listeners)

## Installation & Usage

1. **Clone or Download** the repository to your local machine.
2. Ensure you have the standard file structure:
   - `index.html`
   - `style.css`
   - `script.js`
3. **Open `index.html`** in your preferred web browser. No build step or server is required.

## Configuration

- **Changing Images**: Edit the `images` array in `script.js` to add or remove image URLs.
- **Adjusting Speed**: Modify the `3000` (milliseconds) value in the `startAutoPlay` function within `script.js` to change the auto-play interval.
- **Theme Colors**: Update the `headingColors` array in `script.js` to customize the text color cycle.

## License

This project is free to use for educational and personal purposes.# Image-Slider
