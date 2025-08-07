# Study Assistant Web Application

This is a technical study assistant web application built with **Next.js**. The application helps users reinforce and test their understanding of technical subjects such as cloud computing, programming, system design, DevOps, and more. It generates multiple-choice questions based on a given topic, provides real-time feedback, and includes detailed explanations of correct and incorrect answers.

## Features

* **Multiple-choice questions** generation based on user input
* **Instant feedback** on answers with explanations
* Option to **choose the number of questions** to generate (e.g., 5, 10, 15)
* **Detailed explanations** covering correct and incorrect answers
* **Responsiveness** across various screen sizes

## Tech Stack

* **Frontend**: Next.js, React, TypeScript
* **Backend**: API routes in Next.js
* **AI Integration**: Using Gemini API for question generation and answer validation
* **Styling**: Tailwind CSS for responsive design

## Environment Variables

To interact with the AI model, the application requires a **GEMINI\_API\_KEY** for authentication. Follow the instructions below to set up the necessary environment variables.

### Setting up Environment Variables

1. **Create a `.env` file** in the root directory of your project.

2. **Add the following environment variable** in the `.env` file:

   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

   Replace `your_api_key_here` with the actual API key.

3. **Restart the development server** after setting up the environment variables to ensure they are loaded properly.

---

## Getting Started

### Install Dependencies

To get started with the project, first install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Run the Development Server

Start the development server by running:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

### API Routes

The app also includes API routes that are handled by Next.js. For example, you can access the test API route on [http://localhost:3000/api/hello](http://localhost:3000/api/hello).

This endpoint can be edited in `pages/api/hello.ts`. The `pages/api` directory is mapped to `/api/*`.

## Learn More

To learn more about Next.js, take a look at the following resources:

* [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API.
* [Learn Next.js](https://nextjs.org/learn-pages-router) - An interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js).

## Deployment

To deploy the application, you can use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

For more deployment details, check out the [Next.js Deployment Documentation](https://nextjs.org/docs/pages/building-your-application/deploying).