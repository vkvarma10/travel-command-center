# GoEasy - Smart Travel Companion

GoEasy is a web application designed to help first-time travelers plan their trips with ease. It features an AI-powered travel assistant, smart packing lists, and ticket discovery.

## Features

- **Smart Trip Planning**: Create detailed trip plans with budget and type preferences.
- **AI Travel Assistant**: Chat with a virtual guide for personalized advice (powered by OpenAI).
- **Intelligent Packing Lists**: Get packing suggestions based on destination weather and trip type.
- **Ticket Discovery**: Search for flights, trains, and buses (Mock integration).
- **Local Exploration**: Discover nearby parks, food spots, and attractions.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB (Mongoose)
- **Authentication**: NextAuth.js
- **AI**: OpenAI API

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB instance (local or Atlas)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/goeasy.git
   cd goeasy
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Copy `.env.example` to `.env.local` and update the values.
   ```bash
   cp .env.example .env.local
   ```
   
   Required variables:
   - `MONGODB_URI`: Your MongoDB connection string.
   - `NEXTAUTH_SECRET`: A random string for session encryption.
   - `NEXTAUTH_URL`: `http://localhost:3000` (for local dev).
   - `OPENAI_API_KEY`: Your OpenAI API key (optional, falls back to mock).

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `src/app`: Next.js App Router pages and API routes.
- `src/components`: Reusable UI components.
- `src/lib`: Utilities and database connection.
- `src/models`: Mongoose data models.
- `src/services`: Business logic and mock services.
- `src/types`: TypeScript definitions.

## License

MIT
