# Design System

## Home
- Overview
- Supported Brands
- Latest Updates
- Featured Components

---

## Get Started

### Overview
- What is the design system
- Principles
- System architecture

### For Designers
- Figma libraries
- Tokens
- Using brand themes
- Component workflow

### For Developers
- Installation
- Using tokens
- Component usage
- Theming architecture

### Contribution
- Contributing guidelines
- Governance
- Release process

---

## Foundations

### Colour
- Overview
- Core palette
- Semantic colours
- Accessibility
- Brand colour mapping

### Typography
- Overview
- Font families
- Type scale
- Accessibility

### Spacing
- Spacing scale
- Layout spacing
- Token usage

### Grid
- Layout grid
- Responsive behaviour

### Elevation
- Shadow tokens
- Layering rules

### Motion
- Animation principles
- Motion tokens

### Iconography
- Icon library
- Usage rules
- Accessibility

### Layout
- Page structure
- Containers
- Responsive rules

---

## Components

### Inputs
- Button
- Text Field
- Text Area
- Select
- Autocomplete
- Checkbox
- Radio
- Switch
- Slider
- File Upload

### Navigation
- Tabs
- Breadcrumbs
- Pagination
- Side Navigation
- Top Navigation
- Stepper

### Feedback
- Alert
- Toast
- Notification
- Progress Bar
- Progress Stepper
- Skeleton Loader

### Content
- Card
- Accordion
- List
- Divider
- Tooltip

### Overlays
- Modal
- Popover
- Drawer
- Dialog

### Data Display
- Table
- Badge
- Tag
- Bar Graph
- Avatar

### Utilities
- Icon Button
- Button Group
- Spinner
- Back To Top

---

## Patterns

### Forms
- Form layout
- Validation patterns
- Error handling

### Search
- Search patterns
- Autocomplete usage

### Filtering
- Filter panels
- Sort controls

### Navigation
- Page navigation
- Dashboard navigation

### Onboarding
- Account creation
- Stepper flows

### Error Handling
- Error pages
- Inline errors

---

## Brand Themes

### Overview
- Theming architecture
- Token overrides
- Brand layering

### Lexus
- Brand principles
- Colour tokens
- Typography
- Component styling
- Examples

### Toyota
- Brand principles
- Colour tokens
- Typography
- Component styling
- Examples

### Bupa
- Brand principles
- Colour tokens
- Typography
- Component styling
- Examples

### Dulux
- Brand principles
- Colour tokens
- Typography
- Component styling
- Examples

---

## Design Tokens

### Overview
- Token architecture
- Core tokens
- Semantic tokens

### Token Categories
- Colour tokens
- Typography tokens
- Spacing tokens
- Motion tokens
- Elevation tokens

### Brand Tokens
- Lexus tokens
- Toyota tokens
- Bupa tokens
- Dulux tokens

### Implementation
- CSS variables
- JSON tokens
- Platform usage

---

## Accessibility

### Overview
- Accessibility principles

### Colour Contrast
- WCAG guidelines

### Keyboard Navigation
- Focus rules
- Tab order

### Screen Readers
- ARIA usage
- Semantic HTML

### Motion
- Reduced motion guidelines

### Testing
- Tools
- Testing process

---

## Resources

### Design Resources
- Figma libraries
- Icon library
- Templates

### Development Resources
- GitHub repositories
- Component packages
- Token packages

### Documentation
- Contribution guide
- Release notes
- Roadmap

## Standard Component Page Template

Use this for every component page.

Example: components/button.md

# Button

## Overview
Buttons trigger actions in an interface.

Use buttons for actions such as submitting forms, confirming choices, or triggering workflows.

---

## Anatomy

Button components include:

- Container
- Label
- Icon (optional)
- Focus ring

---

## Variants

- Primary
- Secondary
- Tertiary
- Destructive
- Icon button

---

## Sizes

- Small
- Medium
- Large

---

## States

- Default
- Hover
- Focus
- Active
- Disabled
- Loading

---

## Usage Guidelines

### When to Use
- Triggering primary actions
- Confirming user input

### When Not to Use
- Navigation links
- Static information

---

## Accessibility

- Buttons must support keyboard interaction
- Focus states must be visible
- Use accessible labels for icon-only buttons

---

## Brand Variations

### Lexus
Luxury styling with darker palette and refined spacing.

### Toyota
Neutral and functional styling.

### Bupa
Accessible healthcare-focused palette.

### Dulux
Colour-forward styling reflecting brand palette.

---

## Design Tokens

| Token | Description |
|------|-------------|
| button-bg-primary | Primary background |
| button-radius | Border radius |
| button-padding | Internal spacing |

---

## Code

### React

```jsx
<Button variant="primary">Submit</Button>
<button class="btn-primary">Submit</button>

# Related components example
	•	Button Group
	•	Icon Button
	•	Floating Action Button
---

# Recommended Folder Structure (for a docs repo)

```markdown
docs/

  home.md

  get-started/
    overview.md
    designers.md
    developers.md

  foundations/
    colour.md
    typography.md
    spacing.md
    grid.md
    motion.md
    iconography.md

  components/
    button.md
    accordion.md
    modal.md
    tabs.md
    table.md

  patterns/
    forms.md
    search.md
    filtering.md

  themes/
    overview.md
    lexus.md
    toyota.md
    bupa.md
    dulux.md

  tokens/
    overview.md
    colour.md
    typography.md
    spacing.md

  accessibility/
    overview.md
    contrast.md
    keyboard.md

  resources/
    figma.md
    github.md
    roadmap.md