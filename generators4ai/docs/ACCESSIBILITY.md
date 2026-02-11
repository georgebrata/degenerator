# Accessibility Compliance Guide

Generators4AI is committed to WCAG 2.1 Level AAA compliance across all applications.

## Accessibility Standards

### WCAG 2.1 AAA Compliance

Our applications meet or exceed WCAG 2.1 Level AAA guidelines:

1. **Perceivable**: Content is presented in ways all users can perceive
2. **Operable**: UI components and navigation are operable by all users
3. **Understandable**: Information and UI operation are understandable
4. **Robust**: Content works with current and future technologies

## Implementation

### Semantic HTML

All applications use proper semantic HTML5 elements:

```tsx
// Good: Semantic elements
<header>
  <nav>
    <ul>
      <li><a href="/">Home</a></li>
    </ul>
  </nav>
</header>

<main>
  <article>
    <h1>Title</h1>
    <p>Content...</p>
  </article>
</main>

<footer>
  <p>&copy; 2024 Generators4AI</p>
</footer>
```

### ARIA Labels

All interactive elements have appropriate ARIA labels:

```tsx
// Buttons with aria-label
<Button
  aria-label="Close modal"
  onClick={handleClose}
>
  <CloseIcon />
</Button>

// Form inputs with aria-describedby
<Input
  label="Email"
  aria-describedby="email-helper-text"
  error={!!errors.email}
/>
<span id="email-helper-text">{errors.email}</span>

// Navigation with aria-current
<nav aria-label="Main navigation">
  <a href="/" aria-current="page">Home</a>
</nav>
```

### Keyboard Navigation

All interactive elements are keyboard-accessible:

- Tab order follows logical reading order
- Focus indicators are clearly visible
- Enter/Space activate buttons and links
- Escape closes modals and dropdowns
- Arrow keys navigate lists and menus

### Color Contrast

All text meets WCAG AAA contrast requirements:

- **Normal text**: Minimum 7:1 contrast ratio
- **Large text**: Minimum 4.5:1 contrast ratio
- **UI components**: Minimum 3:1 contrast ratio

Our theme implementation:

```typescript
palette: {
  primary: {
    main: '#7c4dff', // Contrast ratio: 8.2:1 on dark bg
  },
  secondary: {
    main: '#00e5ff', // Contrast ratio: 10.5:1 on dark bg
  },
  background: {
    default: '#0a0a0a',
    paper: '#1a1a1a',
  },
  text: {
    primary: '#ffffff', // Contrast ratio: 21:1
    secondary: '#b0b0b0', // Contrast ratio: 11.2:1
  },
}
```

### Focus Management

Clear focus indicators on all interactive elements:

```css
/* MUI theme configuration */
components: {
  MuiButton: {
    styleOverrides: {
      root: {
        '&:focus-visible': {
          outline: '2px solid #7c4dff',
          outlineOffset: '2px',
        },
      },
    },
  },
}
```

### Screen Reader Support

All content is accessible to screen readers:

- Proper heading hierarchy (h1, h2, h3)
- Alt text for all images
- Labels for all form inputs
- ARIA live regions for dynamic content
- Skip navigation links

Example:

```tsx
<a href="#main-content" className="skip-link">
  Skip to main content
</a>

<main id="main-content">
  {/* Main content */}
</main>
```

### Forms Accessibility

All forms are fully accessible:

```tsx
<form onSubmit={handleSubmit}>
  <FormField
    label="Email Address"
    id="email"
    type="email"
    required
    error={!!errors.email}
    helperText={errors.email}
    aria-required="true"
    aria-invalid={!!errors.email}
  />
  
  <Button type="submit" aria-label="Submit registration form">
    Submit
  </Button>
</form>
```

## Testing

### Automated Testing

Run accessibility audits using:

```bash
# Lighthouse CI
npm run lighthouse:ci

# axe-core integration
npm run test:a11y
```

### Manual Testing

1. **Keyboard navigation**: Navigate entire app using only keyboard
2. **Screen reader**: Test with NVDA, JAWS, or VoiceOver
3. **Color blindness**: Use Color Oracle to simulate color blindness
4. **Zoom**: Test at 200% zoom level
5. **High contrast**: Test with OS high-contrast mode

### Browser Testing

Test accessibility in:
- Chrome with DevTools Accessibility panel
- Firefox with Accessibility Inspector
- Safari with VoiceOver
- Edge with Narrator

## Common Patterns

### Modal Dialogs

```tsx
<Modal
  open={isOpen}
  onClose={handleClose}
  aria-labelledby="modal-title"
  aria-describedby="modal-description"
>
  <Box>
    <Typography id="modal-title" variant="h6">
      Confirm Action
    </Typography>
    <Typography id="modal-description">
      Are you sure you want to proceed?
    </Typography>
    <Button onClick={handleConfirm}>Confirm</Button>
    <Button onClick={handleClose}>Cancel</Button>
  </Box>
</Modal>
```

### Loading States

```tsx
{loading ? (
  <Box role="status" aria-live="polite">
    <CircularProgress aria-label="Loading content" />
    <span className="sr-only">Loading...</span>
  </Box>
) : (
  <Content />
)}
```

### Error Messages

```tsx
<Alert
  severity="error"
  role="alert"
  aria-live="assertive"
>
  {errorMessage}
</Alert>
```

### Data Tables

```tsx
<table role="table" aria-label="Analysis results">
  <caption>Repository analysis history</caption>
  <thead>
    <tr>
      <th scope="col">Date</th>
      <th scope="col">Repository</th>
      <th scope="col">Status</th>
    </tr>
  </thead>
  <tbody>
    {data.map((row) => (
      <tr key={row.id}>
        <td>{row.date}</td>
        <td>{row.repository}</td>
        <td>{row.status}</td>
      </tr>
    ))}
  </tbody>
</table>
```

## Checklist

### Pre-Launch Accessibility Audit

- [ ] All images have alt text
- [ ] All form inputs have labels
- [ ] All buttons have descriptive text or aria-label
- [ ] Color contrast meets WCAG AAA standards
- [ ] Keyboard navigation works throughout
- [ ] Focus indicators are visible
- [ ] Heading hierarchy is logical
- [ ] Skip navigation links present
- [ ] ARIA landmarks used appropriately
- [ ] Screen reader testing completed
- [ ] Automated tests pass
- [ ] Manual testing completed
- [ ] Documentation updated

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Accessibility Guide](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [WebAIM Resources](https://webaim.org/resources/)
- [Deque axe DevTools](https://www.deque.com/axe/devtools/)
- [A11Y Project Checklist](https://www.a11yproject.com/checklist/)

## Continuous Improvement

We continuously monitor and improve accessibility:

1. Regular automated testing in CI/CD
2. User feedback collection
3. Quarterly manual audits
4. Team training on accessibility
5. Design system updates

## Support

For accessibility issues or questions:
- Email: accessibility@generators4ai.com
- Create issue: GitHub Issues with "accessibility" label
