# DevStudio — Elite Developer Collective Website

A stunning, award-worthy agency website built with React + Vite + Tailwind CSS.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Design System

- **Primary Color**: `#C6FF00` (Electric Lime)
- **Accent Color**: `#FF4D00` (Hot Orange)
- **Background**: `#070709` (Near Black)
- **Text**: `#F0EDE6` (Warm Cream)
- **Fonts**: Syne (display) + DM Sans (body) + DM Mono (code/labels)

## 📁 Project Structure

```
src/
├── components/
│   ├── Cursor.jsx          # Custom animated cursor
│   ├── Navbar.jsx          # Sticky navigation with mobile menu
│   ├── Hero.jsx            # Full-screen hero with animated typography
│   ├── Marquee.jsx         # Tech stack ticker strip
│   ├── About.jsx           # Company story + stats
│   ├── Team.jsx            # Team member cards (6 members)
│   ├── Services.jsx        # Services list with hover interactions
│   ├── Work.jsx            # Portfolio grid with category filters
│   ├── Testimonials.jsx    # Client testimonials
│   ├── Process.jsx         # 4-step process + final CTA
│   ├── Contact.jsx         # Contact form with validation
│   └── Footer.jsx          # Full footer with links
├── data/
│   └── index.js            # All content data (team, projects, services)
├── App.jsx
├── main.jsx
└── index.css               # Global styles, animations, custom cursor
```

## ✏️ Customization

### Update Team Members
Edit `src/data/index.js` → `team` array. Each member has:
- `name`, `role`, `company`, `avatar` (2 letters), `color`
- `bio`, `skills`, `github`, `linkedin`, `projects` count

### Add/Edit Projects
Edit `src/data/index.js` → `projects` array. Set `liveUrl` to your actual hosted URLs.

### Update Contact Info
Edit `src/components/Contact.jsx` → contact info section

### Brand Name
Search and replace "DevStudio" with your actual company name throughout.

## 🌟 Features

- ✅ Custom animated cursor with lag effect
- ✅ Grain/noise texture overlay for depth
- ✅ Responsive mobile menu
- ✅ Hero with staggered text animations
- ✅ Infinite marquee tech stack ticker
- ✅ Team cards with skill tags
- ✅ Interactive services list
- ✅ Filterable portfolio grid
- ✅ Client testimonials
- ✅ Step-by-step process section
- ✅ Contact form with success state
- ✅ Full responsive design (mobile → desktop)
- ✅ Custom scrollbar styled in lime
- ✅ CSS selection highlight in lime

## 📦 Dependencies

- React 18
- Vite 4
- Tailwind CSS 3
- Lucide React (icons)
- Google Fonts: Syne, DM Sans, DM Mono
