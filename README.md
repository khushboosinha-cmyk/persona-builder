# Persona Builder

A beautiful, interactive web application for creating user personas with live preview functionality.

## Features

- ✨ Real-time preview of persona cards as you type
- 📝 Comprehensive form with fields for name, age, role, goals, frustrations, and image
- 🎨 Modern, gradient-based UI design
- 📱 Fully responsive layout
- 🚀 Built with React and Vite for fast performance

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. Fill out the form on the left side with persona details:
   - **Name**: The persona's full name
   - **Age**: Their age
   - **Role**: Their job title or position
   - **Image URL**: A link to their profile picture
   - **Goals**: What they want to achieve
   - **Frustrations**: Their pain points and challenges

2. Watch as the persona card on the right updates in real-time!

3. The preview includes a professional card layout with:
   - Profile image (circular with gradient border)
   - Name and role prominently displayed
   - Organized sections for goals and frustrations
   - Beautiful visual indicators

## Technology Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features (Grid, Flexbox, animations)
- **Google Fonts (Inter)** - Typography

## Project Structure

```
persona-builder/
├── src/
│   ├── components/
│   │   ├── PersonaForm.jsx
│   │   ├── PersonaForm.css
│   │   ├── PersonaCard.jsx
│   │   └── PersonaCard.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## License

MIT


