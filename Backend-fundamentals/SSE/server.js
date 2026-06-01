// server.js
const express = require("express");
const app = express();
const PORT = 3000;
const cors = require("cors");
app.use(cors());

// Serve static files (like your HTML/JS client)
app.use(express.static("public"));

app.get("/stock-ticker", (req, res) => {
  // 1. Set mandatory headers for SSE
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });

  // 2. Send an initial event
  res.write('data: {"message": "Connected to Stock Ticker stream"}\n\n');

  // 3. Simulate real-time stock price updates every 2 seconds
  let price = 150.0;
  const intervalId = setInterval(() => {
    // Randomly fluctuate price
    price += (Math.random() - 0.5) * 2;

    // Format the SSE data payload.
    // It MUST start with 'data: ' and end with two newline characters '\n\n'
    const payload = JSON.stringify({ stock: "AAPL", price: price.toFixed(2) });
    res.write(`data: ${payload}\n\n`);
  }, 2000);

  // 4. Clean up when the client disconnects
  req.on("close", () => {
    console.log("Client disconnected from stream.");
    clearInterval(intervalId);
  });
});

app.listen(PORT, () =>
  console.log(`SSE Server running on http://localhost:${PORT}`)
);
