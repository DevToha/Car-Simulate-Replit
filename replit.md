# Car Driving Simulator

## Overview

This is a 3D car driving simulator built with React Three Fiber, featuring real-time physics, collision detection, and an interactive 3D environment. The application combines a modern React frontend with a minimal Express backend, designed for an immersive driving experience with keyboard controls and realistic car physics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built using React with TypeScript and React Three Fiber for 3D graphics. The architecture follows a component-based design with the following key patterns:

- **3D Rendering**: React Three Fiber provides the WebGL rendering engine with Three.js integration
- **Component Structure**: Modular 3D components (Car, Environment, Obstacles) that compose the driving simulator
- **State Management**: Zustand stores for game state and audio management with subscription-based updates
- **Physics System**: Custom collision detection using AABB (Axis-Aligned Bounding Box) algorithms
- **Input Handling**: Keyboard controls via @react-three/drei with WASD and arrow key support
- **UI Framework**: Radix UI components with Tailwind CSS for styling and responsive design

### Backend Architecture
The backend uses a minimal Express.js server with the following design decisions:

- **Development-First Approach**: Vite integration for hot reloading during development
- **Storage Abstraction**: Interface-based storage system (currently in-memory) that can be easily swapped for database implementations
- **Route Organization**: Centralized route registration with API prefix pattern
- **Error Handling**: Standardized error middleware for consistent API responses

### Data Storage Solutions
The application uses a hybrid storage approach:

- **In-Memory Storage**: Current implementation uses a Map-based storage class for user data
- **Database Ready**: Drizzle ORM configured for PostgreSQL with schema definitions in place
- **Migration Support**: Database migration system configured but not yet utilized

### Authentication and Authorization
Basic user schema is defined but authentication is not currently implemented:

- **User Schema**: Username/password structure prepared for future authentication
- **Session Ready**: Connect-pg-simple included for session management when needed

### Game Engine Architecture
The 3D simulator implements custom game systems:

- **Physics Engine**: Custom car physics with acceleration, friction, and turning mechanics
- **Collision System**: Real-time AABB collision detection for obstacles and boundaries
- **Camera System**: Third-person camera that follows the car with configurable positioning
- **Audio System**: Zustand-managed audio with background music and sound effects

## External Dependencies

### Core Frameworks
- **React Three Fiber**: 3D scene management and WebGL rendering
- **React**: Frontend framework with TypeScript support
- **Express**: Minimal backend server
- **Vite**: Build tool and development server

### Database and ORM
- **Drizzle ORM**: Type-safe PostgreSQL ORM with migration support
- **@neondatabase/serverless**: Serverless PostgreSQL connection driver

### UI and Styling
- **Radix UI**: Headless component library for accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for UI elements

### State Management
- **Zustand**: Lightweight state management for game state and audio
- **TanStack Query**: Server state management (configured but not actively used)

### Development Tools
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind integration

### 3D Graphics Libraries
- **Three.js**: 3D graphics library (via React Three Fiber)
- **@react-three/drei**: Helper components and utilities for Three.js
- **@react-three/postprocessing**: Post-processing effects for enhanced visuals

The architecture prioritizes modularity and developer experience, with clear separation between 3D simulation logic, UI components, and backend services. The storage layer is designed to be easily upgraded from in-memory to persistent database storage when scaling requirements emerge.