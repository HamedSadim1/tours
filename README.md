# 🌍 Tours App

A modern, interactive React application showcasing beautiful travel destinations with smooth animations and responsive design.

![React](https://img.shields.io/badge/React-19.2.4-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-blue.svg)
![Vite](https://img.shields.io/badge/Vite-7.3.1-purple.svg)
![CSS3](https://img.shields.io/badge/CSS3-100%25-orange.svg)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

## ✨ Features

- **🎨 Modern UI/UX**: Clean, responsive design with smooth animations
- **📱 Mobile-First**: Fully responsive across all devices
- **⚡ Fast Performance**: Built with Vite for lightning-fast development
- **🎭 Interactive Animations**: Fade-in effects and removal animations
- **♿ Accessibility**: ARIA labels and keyboard navigation support
- **🔄 Dynamic Content**: Expandable tour descriptions and interactive removal
- **🎯 TypeScript**: Full type safety for robust development

## 🚀 Live Demo

[View Live Demo](https://your-demo-link.com) _(Replace with actual deployment link)_

## 🛠️ Technologies Used

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: CSS3 with CSS Variables
- **Icons**: Pure CSS (no external libraries)
- **State Management**: React Hooks
- **Code Quality**: ESLint

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/tours-app.git
   cd tours-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

## 🎮 Usage

### Viewing Tours

- Browse through beautiful tour destinations
- Click "Read More" to expand tour descriptions
- Click "Show Less" to collapse descriptions

### Removing Tours

- Click the "Not Interested" button to remove a tour
- Enjoy the smooth fade-out animation
- Use the "Refresh" button to restore all tours when none remain

### Responsive Design

- The app automatically adapts to different screen sizes
- Optimized for mobile, tablet, and desktop viewing

## 📁 Project Structure

```
tours-app/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Loading.tsx      # Loading component
│   │   ├── Tour.tsx         # Individual tour card
│   │   └── Tours.tsx        # Tours list container
│   ├── hooks/
│   │   └── useTours.ts      # Custom hook for tours logic
│   ├── data/
│   │   └── tours.json       # Tour data
│   ├── types/
│   │   └── index.ts         # TypeScript interfaces
│   ├── App.css
│   ├── App.tsx              # Main app component
│   ├── index.css            # Global styles
│   ├── main.tsx             # App entry point
│   └── vite-env.d.ts
├── .eslintrc.cjs
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## 🎨 Design Features

### Animations

- **Fade-in**: Tours appear with a smooth entrance animation
- **Removal**: Tours fade out gracefully when removed
- **Hover Effects**: Interactive button hover states

### Color Scheme

- Primary: Blue tones for buttons and accents
- Neutral: Clean grays and whites for content
- Semantic: Red for removal actions

### Typography

- Modern font stack with system fonts
- Responsive text sizing
- Proper contrast ratios for accessibility

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Add TypeScript types for new features
- Test on multiple screen sizes
- Ensure accessibility compliance

## 📄 License

This project is licensed under the MIT License.

- 📄 [View LICENSE file](LICENSE)
- 🔗 [MIT License Details](https://opensource.org/licenses/MIT)

**Copyright (c) 2026 HamedSadim1**

## 🙏 Acknowledgments

- Original design inspiration from various travel websites
- Built with modern React patterns and best practices
- Special thanks to the React and Vite communities

## 📞 Contact

- **Author**: Hamed Sadim
- **Email**: Hamid.Sadim@outlook.com
- **GitHub**: [HamedSadim1](https://github.com/HamedSadim1)
- **LinkedIn**: [LinkedIn Profile](https://www.linkedin.com/in/hamed-sadim-79a69a231/)

---

_Made with ❤️ using React & TypeScript_
