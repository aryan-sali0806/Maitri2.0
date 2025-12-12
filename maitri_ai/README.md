# Maitri Wellbeing Assistant

Maitri is an AI-powered assistant designed to monitor the psychological and physical well-being of astronauts during long-duration space missions. It provides real-time analysis and a conversational support system to help maintain mission readiness and crew health.

## Key Features

- **Real-time Video Analysis**: Captures video feed to analyze the user's emotional state (e.g., Happy, Stressed, Fatigued) and physical posture (e.g., Upright, Slumped).
- **Voice-to-Voice Support**: A conversational AI companion, "Maitri," that users can talk to for psychological support. It uses speech-to-text and text-to-speech for a natural conversational flow.
- **Automated Report Generation**: Synthesizes analysis data into a structured "Astronaut's Report" for monitoring and review.
- **Modern & Responsive UI**: Built with a clean and intuitive interface that works across different devices.

## Technology Stack

This project is built with a modern, type-safe, and efficient technology stack:

- **Framework**: **Next.js** (App Router)
- **Language**: **TypeScript**
- **UI Library**: **React**
- **AI Integration**: **Genkit** (for connecting to Google's Generative AI models)
- **Styling**: **Tailwind CSS**
- **UI Components**: **ShadCN UI**
- **Icons**: **Lucide React**

## Getting Started

To get the project up and running on your local machine, follow these steps.

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or higher recommended)
- [npm](https://www.npmjs.com/) or a compatible package manager

### 1. Set Up Environment Variables

The application uses Genkit to connect to Google's AI services, which requires an API key.

1.  Create a file named `.env` in the root of the project.
2.  Add your Google AI API key to the `.env` file:
    ```
    GEMINI_API_KEY=YOUR_API_KEY_HERE
    ```
    You can obtain an API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

### 2. Install Dependencies

Open your terminal in the project's root directory and run the following command to install the necessary packages:

```bash
npm install
```

### 3. Run the Development Server

To start the application in development mode, run:

```bash
npm run dev
```

This will start the Next.js development server, typically on `http://localhost:9002`. You can now open this URL in your browser to see the application.
