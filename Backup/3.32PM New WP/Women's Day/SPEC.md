# Women's Day Celebration Website - RPP Infra Projects Limited

## Project Overview
- **Project Name:** Women's Day Celebration Website
- **Type:** Single-page corporate event website
- **Core Functionality:** Celebrating women's achievements and contributions at RPP Infra Projects Limited
- **Target Users:** Internal employees, management, and event attendees

## UI/UX Specification

### Layout Structure
- **Sections:** 9 full-screen sections with smooth scroll navigation
- **Navigation:** Fixed header with section indicators
- **Responsive:** Optimized for large projector screens (16:9, 21:9) and standard displays

### Visual Design

#### Color Palette
- **Primary:** `#6B2F8C` (Premium Purple)
- **Secondary:** `#D4A5B9` (Dusty Rose)
- **Accent Gold:** `#D4AF37` (Metallic Gold)
- **Accent Pink:** `#FF69B4` (Hot Pink)
- **Background Dark:** `#1A0A2E` (Deep Purple)
- **Background Light:** `#FDF5F8` (Soft Pink White)
- **Text Primary:** `#FFFFFF`
- **Text Secondary:** `#E8D4E4`

#### Typography
- **Headings:** 'Playfair Display', serif - elegant and sophisticated
- **Body:** 'Raleway', sans-serif - clean and modern
- **Accent:** 'Great Vibes', cursive - for decorative elements

#### Spacing System
- Section padding: 100px vertical, 5% horizontal
- Card gaps: 30px
- Element margins: 20px base unit

#### Visual Effects
- Glassmorphism cards with `backdrop-filter: blur(20px)`
- Soft gold glow effects using box-shadow
- Gradient overlays on backgrounds
- Particle/sparkle animations for celebration sections

### Components

1. **Navigation Bar**
   - Fixed position, transparent initially
   - Becomes solid on scroll
   - Section dots indicator
   - Smooth scroll to sections

2. **Hero Section**
   - Full viewport background image
   - Centered title with gold accent
   - Animated scroll indicator
   - Gradient overlay for readability

3. **Timeline Cards**
   - Vertical timeline with alternating sides
   - Glassmorphism style
   - Icon badges for each year
   - Fade-in animation on scroll

4. **Quote Carousel**
   - Auto-rotating quotes (5s interval)
   - Manual navigation dots
   - Smooth fade transitions

5. **Heroine Cards**
   - Grid layout (4 columns)
   - Image with gradient overlay
   - Quote below image
   - Hover: scale up, glow effect

6. **Employee Cards (Women of RPP)**
   - 5x2 grid layout
   - 3D flip animation on hover
   - Front: placeholder avatar + name
   - Back: role + appreciation message

7. **Gift Section**
   - Sparkle particle animation
   - Gift box icons
   - Celebration text

8. **Symbolic Animation**
   - Golden wings/bird rising animation
   - CSS keyframe animation
   - Glow trail effect

9. **Gallery**
   - Masonry-style grid
   - Lightbox on click
   - Navigation arrows

10. **Appreciation Section**
    - Centered message
    - Elegant typography
    - Decorative elements

11. **Footer**
    - Simple, elegant
    - Company branding

## Functionality Specification

### Core Features
1. Smooth scroll navigation between sections
2. Scroll-triggered animations (Intersection Observer)
3. Auto-rotating quotes carousel
4. 3D flip cards for employee section
5. Lightbox gallery
6. Particle/sparkle effects
7. Responsive design (mobile, tablet, desktop, projector)

### User Interactions
- Click navigation dots → smooth scroll to section
- Hover employee cards → 3D flip reveal
- Click gallery images → lightbox open
- Auto-scroll through quotes

### Animations
- Fade-in-up for section content
- Parallax effect on hero
- Floating particles in celebration sections
- Rising golden wings in symbol section
- Staggered animations for card grids

## Acceptance Criteria
1. All 9 sections render correctly
2. Smooth scrolling works between all sections
3. Employee cards flip on hover with smooth 3D effect
4. Quotes rotate automatically
5. Gallery lightbox functions properly
6. All animations are smooth (60fps target)
7. Responsive on all screen sizes
8. No console errors
9. Loads without external image dependencies (using placeholders)
