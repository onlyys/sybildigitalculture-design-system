# React Component Library

A React component library built with Vite and TypeScript, styled with design system tokens.

## Installation

```bash
npm install @icewhale/react-component-library
```

## Usage

```tsx
import { Button, Input, NavigationBar, TabBar } from '@icewhale/react-component-library';

function App() {
  return (
    <div>
      <NavigationBar title="My App" />
      <Input placeholder="Enter text" />
      <Button>Click me</Button>
      <TabBar
        tabs={[
          { label: 'Home' },
          { label: 'Profile' },
        ]}
        activeTab={0}
        onTabChange={(index) => console.log(index)}
      />
    </div>
  );
}
```

## Components

- **Button**: Basic button component with variants and sizes.
- **Input**: Text input component.
- **NavigationBar**: Top navigation bar.
- **TabBar**: Bottom tab bar for navigation.

## Publishing

To publish to npm:

```bash
npm run build
npm publish
```

## Tokens

The library uses design system tokens from JSON files in the `tokens/` directory. You can customize the styles by modifying these files.