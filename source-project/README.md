# Screen Reader Demo Portal

An interactive educational platform for learning web accessibility through hands-on examples. Compare accessible (good) vs inaccessible (bad) implementations in real-time with screen reader simulation and WCAG guidance.

## 🎯 Project Goals

- **Educational**: Help developers and designers understand accessibility through practical examples
- **Interactive**: Real-time comparison between good and bad implementations
- **Comprehensive**: Cover major UI patterns with WCAG success criteria mapping
- **Hands-on**: Experience accessibility issues firsthand through simulation tools

## ✨ Features

### 🎮 Interactive Pattern Playground
- **Toggle between Good/Bad**: Switch between accessible and inaccessible implementations
- **Real-time Feedback**: See and hear the differences immediately
- **Pattern Coverage**: Modal, Accordion, Tabs, Forms, Navigation, Carousel

### 🗣️ Screen Reader Simulation
- **Web Speech API**: Simulate screen reader announcements
- **Focus Tracking**: Visualize keyboard navigation paths
- **Accessibility Tree**: View computed accessibility information

### 🎨 Accessibility Inspector
- **ARIA Visualization**: Highlight ARIA roles and attributes
- **Focus Indicators**: Show tab order and focus management
- **WCAG Mapping**: Link patterns to specific success criteria

### 🌙 Emulation Modes
- **Dark Mode**: Toggle between light and dark themes
- **High Contrast**: Enhanced contrast for visual accessibility
- **Color Blindness**: Simulate different types of color vision deficiency

### 📊 WCAG Integration
- **Success Criteria**: Detailed mapping for each pattern
- **Violation Examples**: Common accessibility issues demonstrated
- **Remediation Steps**: Clear guidance for fixing problems

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS (Dark mode + High contrast support)
- **Accessibility**: axe-core, React Aria, Headless UI
- **State Management**: Zustand with persistence
- **Testing**: Jest + Testing Library + jest-axe
- **Speech**: Web Speech API for TTS simulation

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd screen-reader-demo-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run accessibility tests
npm run test:a11y

# Run tests with coverage
npm run test:coverage
```

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── [pattern]/         # Dynamic pattern routes
│   ├── layout.tsx         # Root layout with accessibility
│   └── page.tsx           # Homepage with navigation
├── components/
│   ├── common/            # Reusable UI primitives
│   ├── patterns/          # Pattern implementations
│   ├── simulations/       # Screen reader simulation
│   └── accessibility-inspector/  # A11y debugging tools
├── context/               # Global state management
├── utils/                 # Utility functions
│   ├── accessibility.ts   # axe-core integration
│   ├── speech.ts          # Web Speech API utilities
│   ├── focus.ts           # Focus tracking
│   └── wcag.ts            # WCAG mapping
└── tests/                 # Test files
    ├── patterns/          # Pattern-specific tests
    └── a11y/              # Accessibility tests
```

## 🎯 Accessibility Philosophy

### Core Principles

1. **Progressive Enhancement**: Start with semantic HTML, enhance with ARIA
2. **Keyboard First**: All functionality must work with keyboard navigation
3. **Screen Reader Friendly**: Proper announcements and focus management
4. **Visual Accessibility**: Sufficient contrast, clear focus indicators
5. **Cognitive Accessibility**: Clear structure, predictable behavior

### WCAG Compliance

- **Level AA**: Primary target for all patterns
- **Level AAA**: Where applicable and beneficial
- **Best Practices**: Beyond minimum compliance for better UX

## 🧩 Pattern Implementation

### Modal Dialog
- **Good**: Focus trap, ARIA attributes, escape key, return focus
- **Bad**: No focus management, missing ARIA, poor keyboard support

### Accordion
- **Good**: aria-expanded, heading structure, keyboard navigation
- **Bad**: No state announcements, missing semantic structure

### Tabs
- **Good**: role="tab", aria-selected, arrow key navigation
- **Bad**: No ARIA roles, poor keyboard support

### Forms
- **Good**: Labels, fieldset, error announcements, required indicators
- **Bad**: Missing labels, no error handling, poor validation

## 🔧 Development Guidelines

### Code Style
- **TypeScript**: Strict type checking enabled
- **ESLint**: Accessibility-focused rules
- **Prettier**: Consistent formatting
- **Semantic HTML**: Use appropriate elements and attributes

### Accessibility Standards
- **ARIA**: Use when semantic HTML isn't sufficient
- **Focus Management**: Logical tab order, visible focus indicators
- **Screen Readers**: Test with NVDA, VoiceOver, JAWS
- **Keyboard Navigation**: All interactive elements accessible

### Testing Requirements
- **Unit Tests**: Component behavior and accessibility
- **Integration Tests**: Pattern interactions
- **Accessibility Tests**: axe-core automated testing
- **Manual Testing**: Keyboard navigation, screen reader testing

## 🤝 Contributing

### Getting Started
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-pattern`
3. Make your changes with accessibility in mind
4. Add tests for new functionality
5. Submit a pull request

### Contribution Areas
- **New Patterns**: Implement additional UI patterns
- **Enhanced Simulations**: Improve screen reader simulation
- **Documentation**: Add WCAG explanations and examples
- **Testing**: Expand test coverage and accessibility testing
- **UI/UX**: Improve the learning experience

### Accessibility Testing
Before submitting:
- [ ] Test with keyboard navigation only
- [ ] Test with screen reader (NVDA, VoiceOver, JAWS)
- [ ] Run axe-core automated tests
- [ ] Verify color contrast ratios
- [ ] Test with high contrast mode

## 📚 Learning Resources

### WCAG Guidelines
- [WCAG 2.1 Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [Web Accessibility Tutorials](https://www.w3.org/WAI/tutorials/)

### Testing Tools
- [axe DevTools](https://dequeuniversity.com/rules/axe/)
- [NVDA Screen Reader](https://www.nvaccess.org/about-nvda/)
- [VoiceOver (macOS/iOS)](https://www.apple.com/accessibility/vision/)
- [JAWS Screen Reader](https://www.freedomscientific.com/products/software/jaws/)

### Development Tools
- [React Aria](https://react-spectrum.adobe.com/react-aria/)
- [Headless UI](https://headlessui.com/)
- [Radix UI](https://www.radix-ui.com/)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Web Accessibility Initiative (WAI)](https://www.w3.org/WAI/) for WCAG guidelines
- [Deque Systems](https://www.deque.com/) for axe-core
- [Adobe](https://www.adobe.com/) for React Aria
- The accessibility community for continuous feedback and improvements

## 📞 Support

- **Issues**: Report bugs and feature requests on GitHub
- **Discussions**: Join community discussions about accessibility
- **Documentation**: Check the docs folder for detailed guides

---

**Remember**: Accessibility is not a feature—it's a fundamental requirement for inclusive web development. This portal aims to make learning accessibility engaging, practical, and impactful.
