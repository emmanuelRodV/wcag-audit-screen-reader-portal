# Contributing to Screen Reader Demo Portal

Thank you for your interest in contributing to the Screen Reader Demo Portal! This project aims to make web accessibility learning engaging and practical. We welcome contributions from developers, designers, accessibility experts, and anyone passionate about inclusive web development.

## 🎯 How to Contribute

### Types of Contributions

1. **New UI Patterns**: Implement additional accessible patterns
2. **Enhanced Simulations**: Improve screen reader simulation features
3. **Documentation**: Add WCAG explanations and examples
4. **Testing**: Expand test coverage and accessibility testing
5. **UI/UX Improvements**: Enhance the learning experience
6. **Bug Fixes**: Report and fix accessibility issues

### Getting Started

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/your-feature-name`
3. **Make your changes** with accessibility in mind
4. **Add tests** for new functionality
5. **Test thoroughly** with accessibility tools
6. **Submit a pull request**

## 🔧 Development Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

### Installation

```bash
# Clone your fork
git clone https://github.com/your-username/screen-reader-demo-portal.git
cd screen-reader-demo-portal

# Install dependencies
npm install

# Start development server
npm run dev
```

### Testing

```bash
# Run all tests
npm test

# Run accessibility tests
npm run test:a11y

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## 🎨 Accessibility Standards

### Core Principles

1. **Semantic HTML First**: Use appropriate HTML elements before ARIA
2. **Keyboard Navigation**: All functionality must work with keyboard
3. **Screen Reader Support**: Proper announcements and focus management
4. **Visual Accessibility**: Sufficient contrast and clear focus indicators
5. **Cognitive Accessibility**: Clear structure and predictable behavior

### WCAG Compliance

- **Level AA**: Primary target for all patterns
- **Level AAA**: Where applicable and beneficial
- **Best Practices**: Beyond minimum compliance for better UX

### Required Testing

Before submitting any changes:

- [ ] **Keyboard Navigation**: Test with Tab, Shift+Tab, Enter, Space, Escape
- [ ] **Screen Reader Testing**: Test with NVDA, VoiceOver, or JAWS
- [ ] **Automated Testing**: Run axe-core tests
- [ ] **Color Contrast**: Verify contrast ratios meet WCAG AA standards
- [ ] **Focus Management**: Ensure logical focus order and visible indicators
- [ ] **High Contrast Mode**: Test with high contrast enabled

## 🧩 Adding New Patterns

### Pattern Structure

1. **Create Pattern Component**: `src/components/patterns/PatternName.tsx`
2. **Add Page Route**: `src/app/pattern-name/page.tsx`
3. **Update WCAG Mapping**: `src/utils/wcag.ts`
4. **Add Tests**: `src/tests/patterns/PatternName.test.tsx`
5. **Add Documentation**: `docs/patterns/pattern-name.md`

### Pattern Requirements

```tsx
// Example pattern structure
interface PatternProps {
  variant: 'good' | 'bad'
  // ... other props
}

export const PatternName: React.FC<PatternProps> = ({ variant, ...props }) => {
  if (variant === 'bad') {
    return <BadImplementation {...props} />
  }
  
  return <GoodImplementation {...props} />
}
```

### WCAG Mapping

```typescript
// Add to src/utils/wcag.ts
export const PATTERN_WCAG_MAPPINGS: Record<string, PatternWCAGMapping> = {
  'pattern-name': {
    pattern: 'Pattern Name',
    criteria: [
      WCAG_CRITERIA['2.1.1'], // Keyboard
      WCAG_CRITERIA['4.1.2'], // Name, Role, Value
      // ... other relevant criteria
    ],
    violations: [
      'Common violation 1',
      'Common violation 2',
    ],
    recommendations: [
      'Recommendation 1',
      'Recommendation 2',
    ]
  }
}
```

## 🧪 Testing Guidelines

### Unit Tests

```tsx
// Example test structure
describe('PatternName Component', () => {
  it('renders accessible implementation', async () => {
    const { container } = render(<PatternName variant="good" />)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('has proper ARIA attributes', () => {
    render(<PatternName variant="good" />)
    expect(screen.getByRole('button')).toHaveAttribute('aria-label')
  })
})
```

### Manual Testing Checklist

- [ ] **Keyboard Navigation**: All interactive elements accessible
- [ ] **Focus Indicators**: Clear visual focus indicators
- [ ] **Screen Reader**: Proper announcements and navigation
- [ ] **Color Contrast**: Sufficient contrast ratios
- [ ] **Responsive Design**: Works on different screen sizes
- [ ] **Performance**: No significant performance impact

## 📝 Documentation

### Code Comments

```tsx
/**
 * Accessible button component with proper ARIA attributes
 * 
 * @param variant - Visual style variant
 * @param disabled - Whether button is disabled
 * @param children - Button content
 */
export const Button: React.FC<ButtonProps> = ({ variant, disabled, children }) => {
  // Implementation with accessibility features
}
```

### Pattern Documentation

Each pattern should include:

1. **Overview**: What the pattern is and when to use it
2. **WCAG Requirements**: Relevant success criteria
3. **Implementation Examples**: Good vs bad code examples
4. **Common Issues**: Typical accessibility problems
5. **Testing Checklist**: Manual testing requirements
6. **Resources**: Links to relevant documentation

## 🐛 Bug Reports

### Reporting Issues

When reporting bugs, please include:

1. **Description**: Clear description of the issue
2. **Steps to Reproduce**: Detailed steps to reproduce
3. **Expected Behavior**: What should happen
4. **Actual Behavior**: What actually happens
5. **Environment**: Browser, OS, screen reader version
6. **Accessibility Impact**: How it affects users with disabilities

### Issue Templates

Use the appropriate issue template:
- 🐛 Bug Report
- ✨ Feature Request
- 📚 Documentation
- 🧪 Test Enhancement

## 🤝 Pull Request Process

### Before Submitting

1. **Test Locally**: Ensure all tests pass
2. **Accessibility Review**: Complete manual accessibility testing
3. **Code Review**: Self-review your changes
4. **Documentation**: Update relevant documentation
5. **Commit Messages**: Use clear, descriptive commit messages

### PR Checklist

- [ ] Code follows project style guidelines
- [ ] Tests added for new functionality
- [ ] Accessibility testing completed
- [ ] Documentation updated
- [ ] No console errors or warnings
- [ ] Responsive design tested
- [ ] Cross-browser compatibility verified

### Review Process

1. **Automated Checks**: CI/CD pipeline runs tests
2. **Accessibility Review**: Automated axe-core testing
3. **Code Review**: Maintainers review code quality
4. **Manual Testing**: Accessibility experts test manually
5. **Approval**: Changes approved and merged

## 🏷️ Labels and Milestones

### Issue Labels

- `accessibility`: Accessibility-related issues
- `bug`: Bug reports
- `enhancement`: Feature requests
- `documentation`: Documentation updates
- `good first issue`: Good for newcomers
- `help wanted`: Needs community help
- `pattern`: UI pattern implementations
- `testing`: Testing-related issues

### Milestones

- `v1.0.0`: Initial release
- `v1.1.0`: Additional patterns
- `v1.2.0`: Enhanced simulations
- `v2.0.0`: Major features

## 📞 Getting Help

### Community Support

- **GitHub Issues**: For bug reports and feature requests
- **GitHub Discussions**: For questions and community chat
- **Documentation**: Check the docs folder for guides

### Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Testing with Screen Readers](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/)

## 🙏 Recognition

Contributors will be recognized in:

- **README.md**: List of contributors
- **Release Notes**: Credit for significant contributions
- **Documentation**: Attribution for pattern implementations

---

Thank you for helping make the web more accessible! Your contributions help developers and designers create better, more inclusive digital experiences. 