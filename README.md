# Payload Constructor

A visual drag-and-drop payload generator built with React, TypeScript, and Vite. This application allows users to create complex JSON payloads through an intuitive interface, supporting both static values and dynamic data generation.

## Overview

Payload Constructor is a web-based tool designed for developers, testers, and API designers who need to create structured JSON payloads quickly and efficiently. The application provides a visual canvas where users can drag and drop different data types to build complex nested structures.

## Features

- **Visual Drag-and-Drop Interface**: Intuitive component palette with drag-and-drop functionality
- **Multiple Data Types**: Support for strings, numbers, booleans, objects, arrays, and dynamic values
- **Dynamic Value Generation**: Built-in generators for UUIDs, device information, and cryptographic keys
- **Nested Structure Support**: Create complex nested objects and arrays
- **Real-time Configuration**: Configure component properties through a dedicated panel
- **Live Preview**: Generate and preview the final JSON payload
- **Responsive Design**: Modern dark theme with responsive layout

## Architecture

### Technology Stack

- **Frontend Framework**: React 19.1.1 with TypeScript
- **Build Tool**: Vite 7.1.2
- **Styling**: Tailwind CSS 4.1.12
- **Development**: TypeScript 5.8.3 with strict type checking

### Project Structure

```
payload-constructor/
├── public/                 # Static assets
├── src/
│   ├── App.tsx            # Main application component
│   ├── main.tsx           # Application entry point
│   ├── App.css            # Component-specific styles
│   ├── index.css          # Global styles and Tailwind imports
│   ├── vite-env.d.ts      # Vite environment type definitions
│   └── assets/
│       └── react.svg      # React logo asset
├── dist/                  # Production build output
├── node_modules/          # Dependencies
├── index.html             # HTML template
├── package.json           # Project configuration and dependencies
├── tsconfig.json          # TypeScript configuration
├── tsconfig.app.json      # TypeScript app-specific configuration
├── tsconfig.node.json     # TypeScript Node.js configuration
├── vite.config.ts         # Vite build configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
├── eslint.config.js       # ESLint configuration
└── .gitignore            # Git ignore patterns
```

## How It Works

### Core Components

1. **PayloadComponent Interface**: Defines the structure of each payload element
   - `id`: Unique identifier
   - `type`: Data type (string, number, boolean, object, array, uuid, device info, keys)
   - `key`: Property name in the final JSON
   - `value`: Static value (for non-dynamic types)
   - `children`: Nested components (for objects and arrays)

2. **Component Palette** (Left Panel):
   - Draggable components for each supported data type
   - Basic types: string, number, boolean
   - Container types: object, array
   - Dynamic types: UUID, device model, platform, version, user-agent, public/private keys

3. **Designer Canvas** (Center Panel):
   - Drop zone for building payload structure
   - Visual representation of the payload hierarchy
   - Interactive component selection and deletion
   - Support for nested drag-and-drop within containers

4. **Configuration Panel** (Right Panel):
   - Property editor for selected components
   - Key/value input fields
   - Type-specific input controls
   - Dynamic value indicators

### Dynamic Value Generators

The application includes several built-in generators for dynamic content:

- **UUID Generator**: Creates RFC 4122 compliant UUIDs
- **Device Information**: Simulated mobile device data
  - Model: "iPhone 15 Pro"
  - Platform: "iOS" 
  - Version: "17.4.1"
  - User-Agent: Mobile Safari string
- **Cryptographic Keys**: Static placeholder keys for demonstration
  - Public Key: RSA public key format
  - Private Key: RSA private key format

### Payload Generation Process

1. **Structure Building**: Users drag components from the palette to the canvas
2. **Configuration**: Select components to edit properties via the configuration panel
3. **Nesting**: Drop components into object/array containers for hierarchical structures
4. **Generation**: Click "Generate Payload" to create the final JSON output
5. **Processing**: The app recursively processes the component tree:
   - Resolves dynamic values using generator functions
   - Builds nested objects and arrays
   - Outputs structured JSON with proper formatting

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm, yarn, or pnpm package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd payload-constructor
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production (TypeScript compilation + Vite build)
- `npm run lint` - Run ESLint for code quality checks
- `npm run preview` - Preview production build locally

## Usage

1. **Create Components**: Drag data type components from the left palette to the canvas
2. **Configure Properties**: Click on components to select and edit their properties in the right panel
3. **Build Structure**: Drag components into object/array containers to create nested structures
4. **Generate Payload**: Click the "Generate Payload" button to create and preview the final JSON
5. **Copy/Use**: The generated payload is displayed in a modal and logged to the console

## Development

### Code Structure

The main application logic is contained in `App.tsx`:
- State management using React hooks
- Drag-and-drop event handlers
- Component rendering and selection logic
- Payload generation algorithm
- UI layout and styling with Tailwind classes

### Key Functions

- `handleDragStart()` / `handleDrop()`: Manage drag-and-drop operations
- `renderComponent()`: Recursive component rendering with nested support
- `generateFinalPayload()`: Converts component tree to JSON payload
- `updateComponentInPayload()` / `removeComponentFromPayload()`: Tree manipulation utilities

### Styling

The application uses Tailwind CSS with a dark theme:
- Primary colors: Indigo (600/700) for accents and buttons
- Background: Gray scale (950/900/800) for panels and components
- Text: White/gray combinations for contrast
- Interactive states: Hover and focus transitions

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes following the existing code style
4. Run linting and type checking (`npm run lint`)
5. Build and test your changes (`npm run build`)
6. Commit your changes (`git commit -m 'Add amazing feature'`)
7. Push to the branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Security Note

This tool is intended for legitimate development and testing purposes. The dynamic value generators produce sample/placeholder data and should not be used to generate actual cryptographic keys or sensitive information for production systems.