# Modal Dialog Pattern

## Overview

Modal dialogs are overlay windows that appear on top of the main content, requiring user interaction before returning to the underlying page. They are commonly used for confirmations, forms, and detailed information display.

## Accessibility Requirements

### WCAG Success Criteria

- **2.1.1 Keyboard (Level A)**: All functionality must be operable through a keyboard interface
- **2.1.2 No Keyboard Trap (Level A)**: Focus must not be trapped within the modal
- **2.4.3 Focus Order (Level A)**: Focus must move in a logical order
- **2.4.7 Focus Visible (Level AA)**: Keyboard focus must be visible
- **3.2.1 On Focus (Level A)**: Focus changes must not trigger context changes
- **4.1.2 Name, Role, Value (Level A)**: Modal must have proper ARIA attributes

### ARIA Attributes

```html
<!-- Good Implementation -->
<div role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-description">
  <h2 id="modal-title">Modal Title</h2>
  <div id="modal-description">
    Modal content
  </div>
</div>
```

### Keyboard Navigation

- **Tab**: Move between focusable elements within modal
- **Shift + Tab**: Move backwards through focusable elements
- **Escape**: Close modal and return focus to trigger
- **Enter/Space**: Activate buttons and controls

## Implementation Examples

### Good Implementation

```tsx
const AccessibleModal = ({ isOpen, onClose, title, children }) => {
  const modalRef = useRef(null)
  const previousFocus = useRef(null)

  useEffect(() => {
    if (isOpen) {
      previousFocus.current = document.activeElement
      // Focus first focusable element
      const firstFocusable = modalRef.current?.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
      firstFocusable?.focus()
    } else {
      previousFocus.current?.focus()
    }
  }, [isOpen])

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      onClose()
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      onKeyDown={handleKeyDown}
      ref={modalRef}
    >
      <h2 id="modal-title">{title}</h2>
      <div id="modal-description">{children}</div>
      <button onClick={onClose} aria-label="Close modal">×</button>
    </div>
  )
}
```

### Bad Implementation

```tsx
const InaccessibleModal = ({ isOpen, onClose, title, children }) => {
  // Missing ARIA attributes
  // No focus management
  // No keyboard support
  return (
    <div className="modal">
      <h2>{title}</h2>
      <div>{children}</div>
      <button onClick={onClose}>×</button>
    </div>
  )
}
```

## Common Issues

1. **Focus Not Trapped**: Focus can escape the modal
2. **No Escape Key**: Users cannot close modal with keyboard
3. **Missing ARIA**: Screen readers don't announce modal properly
4. **Focus Not Returned**: Focus doesn't return to trigger element
5. **No Backdrop Click**: Users expect to close by clicking outside

## Testing Checklist

- [ ] Modal opens with keyboard (Enter/Space on trigger)
- [ ] Focus is trapped within modal
- [ ] Escape key closes modal
- [ ] Focus returns to trigger when closed
- [ ] Screen reader announces modal properly
- [ ] All interactive elements are keyboard accessible
- [ ] Modal has proper ARIA attributes
- [ ] Modal is announced to screen readers

## Resources

- [ARIA Dialog Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [WCAG 2.1 Success Criteria](https://www.w3.org/WAI/WCAG21/quickref/)
- [Focus Management Best Practices](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) 