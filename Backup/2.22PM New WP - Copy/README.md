# Women's Day Celebration Website

A modern, elegant website for celebrating International Women's Day at RPP Infra Projects Limited.

## Project Structure

```
Women's Day/
├── index.html          # Main HTML file
├── SPEC.md             # Design specification
├── README.md           # This file
├── css/
│   └── style.css       # All styles
├── js/
│   └── main.js         # JavaScript functionality
└── assets/             # Images and media (optional)
```

## Features

- **9 Full-Screen Sections**: Hero, Timeline, Quotes, Heroines, Women of RPP, Gifts, Symbol, Gallery, Appreciation
- **Smooth Scrolling**: Between all sections with scroll-snap
- **Interactive Elements**:
  - 3D flip cards for employee profiles
  - Auto-rotating inspirational quotes
  - Lightbox gallery with photo upload capability
  - Sparkle animations
- **Responsive Design**: Optimized for large projector screens and all devices

## How to Run

### Option 1: Open Directly
Simply open `index.html` in any modern web browser:
```
Double-click index.html
```

### Option 2: Using VS Code Live Server
1. Open the project in VS Code
2. Install the "Live Server" extension
3. Right-click `index.html` and select "Open with Live Server"

### Option 3: Using Python
```bash
# Python 3
python -m http.server 8000

# Then open http://localhost:8000 in browser
```

### Option 4: Using Node.js
```bash
# Install http-server
npm install -g http-server

# Run
http-server .

# Then open the URL shown in terminal
```

## Customization

### Adding Employee Photos
Replace the SVG avatars in the "Women of RPP" section with actual photos:

1. Add photos to the `assets/` folder
2. Update the HTML to use `<img>` tags or update the CSS to reference actual photos

### Adding Gallery Photos
1. Click on any gallery placeholder
2. Click "Upload Photo" to select images from your computer
3. Photos are stored in the browser session only

### Changing Colors
All colors are defined in `:root` at the top of `css/style.css`:
- `--primary`: Main purple (#6B2F8C)
- `--accent-gold`: Gold (#D4AF37)
- `--secondary`: Dusty rose (#D4A5B9)

### Modifying Content
All text content is in `index.html` - simply edit the HTML to customize:
- Employee names and roles
- Quote texts
- Timeline events

## Browser Support

Works best in:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Tips for Projector Display

- The site is optimized for 16:9 and 21:9 aspect ratios
- Use full-screen mode (F11 in most browsers)
- The site works well with high-resolution displays

## Adding Event Photos Later

1. **Option A - Replace Placeholders**:
   - Edit `index.html` and replace the placeholder URLs in the gallery section with actual image paths
   - Place your photos in the `assets/` folder

2. **Option B - Interactive Upload**:
   - During the event, click on gallery frames to upload photos directly
   - Photos will display in the lightbox

3. **Option C - Add via Code**:
   - Open `index.html`
   - Find the gallery section
   - Replace `gallery-placeholder` divs with actual images:
   ```html
   <div class="gallery-item" style="background-image: url('assets/your-photo.jpg');"></div>
   ```

## License

Internal use only - RPP Infra Projects Limited
