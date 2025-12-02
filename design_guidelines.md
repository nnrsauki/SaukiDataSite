# SAUKI DATA - iOS-Style Design Guidelines

## Design Philosophy
Ultra-minimalist, ultra-premium iOS-style interface following Apple Human Interface Guidelines. Calm, soft, professional, subtle, and sophisticated aesthetic with zero clutter and maximum breathing room.

## Color Palette
**Primary Neutrals:**
- Pure White: #FFFFFF
- Light Gray: #F7F7F8
- Medium Gray: #EDEDED
- Border Gray: #DADADA
- Dark Gray: #C7C7C7
- Soft Border: #D0D0D0

**Optional Accent:**
- Muted Blue-Gray: #A7B3C8 (use sparingly)

**Constraints:**
- No bright colors
- No saturated colors
- No harsh contrasts
- No heavy gradients (only super-light, almost invisible gradients)

## Typography
**Font Stack:** -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text"

**Hierarchy:**
- Hero Title: Large, semi-bold, maximum breathing space
- Subheading: iOS caption style, thin weight
- Body Text: Regular weight, generous line-height
- All text: Thin/regular weights with large letter-spacing

## Visual Treatment

### Glassmorphism (Core Design Language)
- Transparent glass panels: backdrop-filter blur(20-30px)
- Panel opacity: 0.4-0.6
- Very soft shadows: 0 4px 12px rgba(0,0,0,0.08)
- Rounded corners: 16px-28px throughout

### Icons & Graphics
- Thin iOS-style line icons (SVG, 1.5px stroke weight)
- No dense symbols
- Maximum simplicity

### Spacing & Layout
- Premium spacing, padding, and margins throughout
- Everything must breathe
- Calm visual rhythm
- Zero dense layouts

## Component Design

### Navigation Bar
- Blurred glass effect
- Logo: top-left (logo.png - 400×400 neutral minimal placeholder)
- Text links: Home, Buy Data, Contact, Subscribe
- Minimal, ultra-thin aesthetic

### Buttons
**Primary Style:**
- Ultra-soft hover highlight
- Subtle ripple effect on click
- Thin borders (#D0D0D0)
- 1-2px hover lift
- Rounded corners (16-28px)

**Hero CTA:**
- Central placement
- Soft, calm appearance
- Clear visual hierarchy

### Cards (Product Categories)
- Four soft, blurred iOS-cards with thin borders
- Categories: MTN Products, Airtel Products, Glo Products, Current Offers
- 1-2px hover lift animation
- Soft outline
- Premium spacing between cards

### Input Fields
- iOS-style soft inputs
- Thin borders
- Minimal placeholders
- Clean, uncluttered appearance

### Modals (iOS Bottom Sheets)
**Style:**
- Slide-up from bottom animation
- Glassmorphic background blur
- Rounded top corners (28px)
- Subtle shadow
- Smooth open/close transitions (200-350ms ease-out)

**Types:**
1. Product plan selection modals
2. Payment instruction sheet
3. Order form sheet
4. Order preview summary

## Animation Philosophy
**Strict Constraints:**
- All animations: 200-350ms duration
- Easing: ease-out only
- Extremely subtle movements
- Smooth page transitions: opacity + translateY
- No intense animations
- No particle effects
- No loud movements

## Page Structure

### 1. Homepage/Hero Section
- Very light neutral gradient or extremely soft radial glow background
- Large hero text: "Sauki Data Links"
- Subheading: "Cheapest & Fastest Data in Nigeria"
- Single central CTA button
- Maximum breathing space

### 2. Buy Data Section
Four category cards leading to modals with pricing:
- **MTN:** 1GB (₦500), 2GB (₦1,000), 5GB (₦2,000), 10GB (₦4,000)
- **Airtel:** 10GB (₦4,000), 25GB (₦10,000)
- **Glo:** 1GB (₦500), 5GB (₦2,500), 10GB (₦4,000)
- **Current Offers:** Special promotions

### 3. Contact Section
Soft neutral cards with thin icons:
- WhatsApp/Phone (click-to-chat)
- Email (mailto link)
- Social: @SaukiDataLinks
- Minimalistic, harmonized typography

### 4. Subscribe Section
- Single soft iOS input field
- Button opens WhatsApp with pre-filled message
- Note: "Please save our number 08164135836 to receive alerts"

### 5. Footer
- Light divider line
- Calm text: "Powered by Sauki Data Links Inc. • Developed by Abdallah Nangere © 2025"

## Interactive Elements

### Payment Flow
1. Plan selection → Payment instructions modal (Account: 8164135836, Opay/Sterling Bank, Abdullahi Adam Usman)
2. Copy account number button (with toast notification)
3. "I Have Paid" → Order form
4. Order form (auto-filled product, name, Nigerian phone validation)
5. Preview order → WhatsApp redirect

### Toast Notifications
- Subtle, iOS-style
- Brief appearance
- Soft fade-in/fade-out
- Minimal design

## Responsive Behavior
- Optimized for iOS devices
- Smooth transitions between breakpoints
- Maintain premium spacing across all sizes
- Cards stack gracefully on mobile

## Images
**Logo:** Minimal, neutral 400×400px placeholder with "SAUKI DATA" branding - simple, clean design matching the ultra-minimalist aesthetic

**Hero Background:** Very light neutral gradient or extremely soft radial glow - NO complex imagery, maintaining the calm iOS aesthetic