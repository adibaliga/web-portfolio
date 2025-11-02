# Testing Guide

This portfolio project includes comprehensive testing setup with Jest, Cypress, and Storybook.

## Jest - Unit Testing

Jest is configured for unit and component testing.

### Running Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Writing Tests

Create test files with `.test.ts` or `.test.tsx` extension in:
- `__tests__/` directory
- Next to the component files (e.g., `Component.test.tsx`)

### Example Test

```typescript
import { render, screen } from '@testing-library/react'
import MyComponent from '@/components/MyComponent'

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />)
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })
})
```

## Cypress - E2E Testing

Cypress is configured for end-to-end testing.

### Running Cypress

```bash
# Open Cypress UI
npm run cypress:open

# Run Cypress headless
npm run cypress:run
```

### Test Files

E2E tests are located in `cypress/e2e/`

### Example E2E Test

```typescript
describe('Homepage', () => {
  it('should load successfully', () => {
    cy.visit('/')
    cy.contains('Adithya Baliga B').should('be.visible')
  })
})
```

## Storybook - Component Development

Storybook is configured for component development and documentation.

### Running Storybook

```bash
# Start Storybook dev server
npm run storybook

# Build static Storybook
npm run build-storybook
```

Storybook will be available at `http://localhost:6006`

### Writing Stories

Create story files with `.stories.tsx` extension next to your components.

### Example Story

```typescript
import type { Meta, StoryObj } from '@storybook/react'
import MyComponent from './MyComponent'

const meta: Meta<typeof MyComponent> = {
  title: 'Components/MyComponent',
  component: MyComponent,
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
```

## Test Coverage

Coverage reports are generated in the `coverage/` directory when running `npm run test:coverage`.

## CI/CD Integration

All tests can be integrated into CI/CD pipelines:

```yaml
# Example GitHub Actions
- run: npm run test
- run: npm run cypress:run
- run: npm run build-storybook
```

