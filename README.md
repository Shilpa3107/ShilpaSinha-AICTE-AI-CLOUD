# Zenith Chat: Your Personal AI Mental Health Companion

Zenith Chat is a web-based application designed to be a supportive and empathetic companion on your mental health journey. It leverages the power of Google's Gemini AI to provide a safe space for users to express their feelings, receive understanding responses, and get access to tailored relaxation techniques.

## ✨ Features

*   **Empathetic AI Chatbot:** Engage in a conversation with Zenith, an AI designed to understand and respond to your emotional state.
*   **Mood Detection:** The AI analyzes your messages to identify your mood (e.g., happy, sad, anxious) and tailors its responses accordingly.
*   **Personalized Relaxation Tips:** Receive suggestions for relaxation exercises, such as deep breathing or guided meditation, based on your current mood and stress level.
*   **Modern & Responsive UI:** A clean, beautiful, and intuitive chat interface that works seamlessly on both desktop and mobile devices.
*   **Secure & Private:** Your conversations are processed securely. The current version does not store chat history, ensuring your privacy.

## 🚀 Technology Stack

This project is built with a modern, full-stack TypeScript architecture.

### Frontend

*   **Framework:** [Next.js](https://nextjs.org/) (with React)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
*   **Icons:** [Lucide React](https://lucide.dev/)

### Backend & AI

*   **Backend Environment:** [Next.js App Router](https://nextjs.org/docs/app)
*   **AI Orchestration:** [Genkit](https://firebase.google.com/docs/genkit)
*   **AI Model:** [Google Gemini 2.5 Flash](https://deepmind.google/technologies/gemini/)
*   **Client-Server Communication:** [Next.js Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)

## ⚙️ Getting Started

### Prerequisites

*   Node.js (v18 or later)
*   npm or yarn

### 1. Set Up Your Environment

Create a `.env` file in the root of the project and add your Google Gemini API key:

```
GEMINI_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your actual API key from Google AI Studio.

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:9002](http://localhost:9002).

## 🔧 How It Works

1.  **Frontend Interaction:** The user types a message in the chat interface built with Next.js and ShadCN UI components.
2.  **Server Action:** The message is sent to a secure **Next.js Server Action**. This prevents the API key from being exposed in the browser.
3.  **Genkit Flow:** The Server Action calls a **Genkit flow**. Genkit orchestrates the interaction with the AI model.
    *   It first sends the user's message to a prompt designed to detect the user's mood.
    *   Based on the detected mood, it calls another prompt to generate an empathetic and relevant response.
4.  **Gemini Model:** Genkit sends the formatted prompt to the **Google Gemini** model, which generates the text.
5.  **Response to UI:** The response flows back through Genkit and the Server Action to the frontend, where it is displayed in the chat window.

This entire process happens in real-time, providing a seamless conversational experience.
