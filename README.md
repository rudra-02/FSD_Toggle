# Light/Dark Mode Toggle Project

A stylish web application that demonstrates a light/dark mode toggle feature using HTML, CSS, and JavaScript, featuring beautiful animations and visual effects.

## Features

- Toggle between light and dark themes with a large, centered button
- Animated sun and moon that move across the screen when toggled
- Interactive hover and click effects
- Responsive design that works on mobile and desktop
- Persistent theme preference using localStorage
- Smooth transitions and animations
- Font Awesome icons for sun and moon

## Technologies Used

- HTML5
- CSS3 (with CSS Variables)
- JavaScript (ES6+)
- Font Awesome for icons

## How It Works

The application uses:

1. **HTML** for the structure and content
2. **CSS** with CSS variables to define theme colors and handle styling
3. **JavaScript** to toggle between themes, control animations, and save user preferences

### Animation Explained (In Simple Terms)

#### The Sun/Moon Animation

The sun and moon animation works like this:

1. **Starting Position**: When in light mode, a sun icon appears at the top of the screen
2. **Floating Effect**: The sun gently floats up and down to create a lively feel
3. **When You Toggle**: 
   - The sun slides to the left and rotates away
   - At the same time, the moon slides in from the right
   - This creates the effect of the sun "setting" and the moon "rising"
4. **Hover Effect**: When you hover over the sun or moon, it slightly rotates and gets bigger

#### The Toggle Button Animation

1. **The Button**: The toggle is a large button with a sliding circle (the "toggle ball")
2. **When Clicked**: 
   - The circle slides smoothly from left to right (or right to left)
   - It uses a "bounce" effect (like a ball bouncing) to make it feel more natural
3. **Hover Effect**: When you hover over the toggle:
   - The circle gently pulses (gets slightly bigger and smaller)
   - In dark mode, it also glows with a soft yellow light
4. **Click Effect**: When clicked, the entire toggle slightly shrinks to give feedback

#### Background Changes

The background uses a smooth gradient that changes from light blue tones to dark blue tones when toggled, with a gentle fade transition between them.

When a user toggles the switch, JavaScript adds or removes the "dark-mode" class from the body element, which triggers all these animations and style changes. The user's preference is saved in localStorage so it persists between page reloads.

## Usage

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Click the toggle switch in the header to switch between light and dark modes

## Project Structure

```
├── index.html      # Main HTML document
├── styles.css      # CSS styles for the application
├── script.js       # JavaScript for theme toggling functionality
└── README.md       # Project documentation
```

## Future Enhancements

- Add more theme options beyond just light and dark
- Implement automatic theme switching based on user's system preferences
- Add more interactive elements that respond to theme changes
- Create additional animations like stars appearing in dark mode
- Add sound effects for toggle interactions

## Created For

Full Stack Development Course Project