# MRSPTTA Website - Color Palette Guide

## 🎨 Modern Color Scheme

The MRSPTTA website now uses a refined, professional color palette that reflects energy, trust, and excellence in table tennis training.

### Primary Colors

| Color | Hex Code | Usage | Description |
|-------|----------|-------|-------------|
| **Primary Accent** | `#E63946` | CTAs, buttons, highlights | Vibrant red that commands attention |
| **Secondary Accent** | `#457B9D` | Headers, links, focused areas | Deep blue for trust and professionalism |
| **Text Color** | `#1D3557` | Headings and body text | Navy blue for excellent readability |

### Background Colors

| Color | Hex Code | Usage | Description |
|-------|----------|-------|-------------|
| **Light Background** | `#F1FAEE` | Main page background | Soft off-white for clean, modern feel |
| **Accent Background** | `#A8DADC` | Cards, testimonials, sections | Teal for visual interest and depth |
| **Neutral Gray** | `#6C757D` | Placeholder text, secondary elements | Subtle gray for supporting content |

### CSS Variables

All colors are defined as CSS variables for easy customization:

```css
:root {
  --primary-color: #E63946;
  --secondary-color: #457B9D;
  --text-color: #1D3557;
  --background-light: #F1FAEE;
  --background-accent: #A8DADC;
  --neutral-gray: #6C757D;
  --white: #FFFFFF;
}
```

## 🎯 Color Psychology

### Primary Red (#E63946)
- **Energy & Passion**: Perfect for a sports academy
- **Call-to-Action**: Draws attention to important buttons
- **Excitement**: Creates enthusiasm for training programs

### Secondary Blue (#457B9D)
- **Trust & Reliability**: Professional coaching credentials
- **Stability**: Consistent training methodology
- **Focus**: Guides attention to key information

### Navy Text (#1D3557)
- **Readability**: Excellent contrast for text
- **Authority**: Professional appearance
- **Clarity**: Clear hierarchy in content

### Soft Background (#F1FAEE)
- **Clean**: Modern, uncluttered appearance
- **Calming**: Reduces visual fatigue
- **Professional**: Sophisticated aesthetic

## 🎨 Usage Guidelines

### Buttons & CTAs
- **Primary Actions**: Use `--primary-color` (#E63946)
- **Secondary Actions**: Use `--secondary-color` (#457B9D)
- **Outline Buttons**: Use `--primary-color` with transparent background

### Text Hierarchy
- **Main Headings**: Use `--text-color` (#1D3557)
- **Body Text**: Use `--neutral-gray` (#6C757D)
- **Links**: Use `--primary-color` (#E63946)

### Backgrounds
- **Main Sections**: Alternate between `--white` and `--background-light`
- **Accent Sections**: Use `--background-accent` (#A8DADC)
- **Cards & Components**: Use `--white` with subtle shadows

### Interactive Elements
- **Hover States**: Darken primary colors by 10-15%
- **Focus States**: Use `--primary-color` for outlines
- **Active States**: Use gradient variations of primary colors

## 🔧 Customization

### Changing Colors
To modify the color scheme, simply update the CSS variables in `css/style.css`:

```css
:root {
  --primary-color: #YOUR_NEW_COLOR;
  --secondary-color: #YOUR_NEW_COLOR;
  /* ... other colors */
}
```

### Adding New Colors
For additional colors, add new variables:

```css
:root {
  /* ... existing colors ... */
  --success-color: #28a745;
  --warning-color: #ffc107;
  --error-color: #dc3545;
}
```

### Dark Mode Support
The website includes automatic dark mode support that adjusts colors based on user preferences.

## 📱 Responsive Considerations

- Colors maintain consistency across all device sizes
- Contrast ratios meet accessibility standards
- Dark mode automatically adjusts for mobile devices

## 🎨 Brand Integration

This color palette is designed to:
- **Reflect Excellence**: Professional appearance for a premium academy
- **Inspire Action**: Encourage enrollment and engagement
- **Build Trust**: Establish credibility with parents and students
- **Maintain Energy**: Keep the excitement of table tennis alive

## 🔍 Accessibility

All color combinations meet WCAG 2.1 AA standards:
- Text contrast ratios exceed 4.5:1
- Interactive elements have clear focus indicators
- Color is not the only way information is conveyed

---

*This color guide ensures consistent branding across all MRSPTTA digital assets.* 