# Image Style Dialog

A standalone Next.js app exposing a reusable **ImageStyleDialog** component — a searchable, animated picker for browsing and selecting image styles with live hover previews.

Extracted from the Brew app and packaged as a clean, atomic foundation with mock data included.

## What's included

```
components/
  image-style-dialog/
    image-style-dialog.tsx   # Main component
    types.ts                 # ImageStyleItem + props
    index.ts                 # Barrel export
  ui/
    dialog.tsx               # Radix dialog primitives
    input.tsx                # Search input
  demo/
    image-style-dialog-demo.tsx
lib/
  mock-data.ts               # 7 sample image styles
  utils.ts                   # cn() helper
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the live demo.

## Usage in another app

Copy the `components/image-style-dialog/`, `components/ui/`, and `lib/` folders into your project, then install peer dependencies:

```bash
npm install framer-motion lucide-react @radix-ui/react-dialog clsx tailwind-merge
```

Configure Next.js image domains for your image URLs:

```ts
// next.config.ts
images: {
  remotePatterns: [
    { protocol: 'https', hostname: 'your-cdn.example.com' },
  ],
},
```

### Basic example

```tsx
'use client';

import { useState } from 'react';
import { ImageStyleDialog } from '@/components/image-style-dialog';
import { mockImageStyleItems } from '@/lib/mock-data';

export function StylePicker() {
  const [selected, setSelected] = useState('');

  return (
    <ImageStyleDialog
      items={mockImageStyleItems}
      onSubmit={setSelected}
      createStyleHref="/image-styles/new"
    >
      <button type="button">
        {selected || 'Select image style'}
      </button>
    </ImageStyleDialog>
  );
}
```

## Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `children` | `ReactNode` | Yes | Trigger element that opens the dialog |
| `items` | `ImageStyleItem[]` | Yes | Styles to display in the list |
| `onSubmit` | `(name: string) => void` | Yes | Called when a style is selected |
| `createStyleHref` | `string` | No | Link shown when search returns no results |

### ImageStyleItem shape

```ts
interface ImageStyleItem {
  id?: string;
  name: string;
  description: string;
  imageUrl: string;      // fallback thumbnail
  images?: string[];     // up to 4 preview images for the grid
}
```

## Mock data

`lib/mock-data.ts` contains 7 styles sourced from Brew's default style profiles:

- Corporate Blue Confidence
- Quantum Ripple Forge
- Sunnyform Graphic
- Heatcore Interface
- Blackframe Precision
- Sun-Soaked Mediterranean Minimalism
- Psyche in Pink

Each entry includes 4 preview images hosted on Vercel Blob Storage.

## Features

- Searchable style list with animated entries
- Hover-to-preview with a 2×2 image grid
- Framer Motion transitions on open and preview change
- Accessible Radix dialog with screen-reader title
- Optional "Create new style" link for empty search results
- Fully typed with exported `ImageStyleItem` interface

## Origin

This component was originally built for the Brew email platform (`Brew-Next-App/components/images/image-style-dialog.tsx`) and adapted here as a standalone, app-agnostic package.
# image-dialog
