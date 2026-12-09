# Ada Roadmap

Ada is a React/Vite app that generates learning roadmaps with Groq. The Node
server keeps the Groq API key off the browser and serves the built frontend.

## Run locally

1. Copy `.env.example` to `.env` and set `GROQ_API_KEY` to your Groq API key.
   Do not prefix it with `VITE_`; Vite variables with that prefix are exposed
   in the browser bundle.
2. Install dependencies with `npm install`.
3. Run `npm start` in one terminal.
4. Run `npm run dev` in another terminal and open the URL Vite prints.

The Vite development server proxies `/api` requests to the Node server on port
3000. The backend also serves the production build when running on Render.

## Deploy to Render

This repository includes a Render Blueprint in `render.yaml`. In Render, create
a new Blueprint from the repository and enter your `GROQ_API_KEY` when prompted.
Render builds the Vite app and starts the Node server in one web service.

You can also create a Node Web Service manually with:

- Build command: `npm install && npm run build`
- Start command: `npm start`
- Environment variable: `GROQ_API_KEY` (set its value in Render, not in source)

The Groq endpoint is public, so consider adding request rate limiting and
monitoring Groq usage before sharing the deployed app widely.
