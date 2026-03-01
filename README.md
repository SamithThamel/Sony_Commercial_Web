# Sony WH-1000XM5 Scrollytelling Experience

A premium, interactive scrollytelling web experience showcasing the Sony WH-1000XM5 wireless headphones. Built with HTML, CSS, and Vanilla JavaScript.

## Features

- **High-Performance Canvas Rendering**: Uses a 240-frame image sequence rendered on an HTML5 `<canvas>` for silky-smooth animations.
- **Spring Physics Engine**: Custom-built semi-implicit Euler integration handles scroll velocity to create a weighted, luxurious feel (stiffness: 100, damping: 30) when navigating frames.
- **Glassmorphism UI**: High-end styling with frosted glass backdrop filters for elegant text overlays.
- **Cinematic Typography**: Uses modern web fonts (Syncopate & Inter) and dynamic metallic gradient text clipping.
- **Responsive Design**: Adapts dynamically from ultra-wide desktops down to mobile screens using `object-fit: contain`.
- **Preloader**: Features a custom calibration loading bar while the 240 high-resolution frames are precached into memory.

## Setup & Execution

Since the project uses an image sequence and basic web technologies, no build step is required! 

1. **Obtain the Image Sequence** 
   Ensure you have a folder named `Images` in the root directory containing 240 ordered frames named:
   - `ezgif-frame-001.jpg`
   - `ezgif-frame-002.jpg`
   - ...
   - `ezgif-frame-240.jpg`

2. **Run Locally**
   Simply open the `index.html` file in any modern web browser to view the experience. 
   
   *Tip: For the absolute best performance during development, it is recommended to run a local web server (like VS Code's Live Server extension, or `python -m http.server`) rather than opening the raw file path.*

## File Structure

- `index.html`: The main structural layout including the navigation header, cinematic hero title, canvas container, and scrollytelling "beats".
- `style.css`: Contains the premium styling, glassmorphism UI variables, animations for the scroll indicator, and media queries.
- `script.js`: Handles image preloading, scroll event listeners, easing functions for the text panels, and the core physics integration loop for the canvas drawing.

## Technologies Used
- HTML5
- Vanilla CSS3 (Custom Properties, Flexbox, Keyframes, Backdrop Filters)
- Vanilla ES6 JavaScript (RequestAnimationFrame logic, Array manipulation)
