# SSE Stock Ticker

A simple Server-Sent Events (SSE) demo that streams live stock price updates from an Express server to a browser client.

## Features

- Express-based SSE endpoint at `/stock-ticker`
- Client page served from `public/index.html`
- Real-time simulated stock price updates every 2 seconds
- Automatic SSE reconnect support in the browser

## Project Structure

- `server.js` - Express server and SSE stream logic
- `package.json` - Project dependencies and start script
- `index.html` - Browser client that connects to the SSE endpoint

## Requirements

- Node.js 18+ (or compatible)

## Installation

1. Open a terminal in the project directory.
2. Install dependencies:

```bash
npm install
```

## Running the App

Start the server with:

```bash
npm start
```

Then open your browser at:

```text
http://localhost:3000/
```

## How It Works

- The browser uses `EventSource` to connect to `http://localhost:3000/stock-ticker`.
- The server responds with `Content-Type: text/event-stream` and sends SSE messages every 2 seconds.
- Each SSE message contains JSON data for a simulated stock price update.
- When the connection closes, the server clears the interval and stops sending updates.

## Notes

- The endpoint is designed for demo use and simulates stock prices using random fluctuations.
- Adjust the update interval or payload format in `server.js` to match your own use case.
