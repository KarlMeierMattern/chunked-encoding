import express from "express";
import { LLMResponseStream } from "./LLMResponseStream.js";

const PORT = 3000;
const app = express();

/**
 * HTTP Server that demonstrates chunked transfer encoding.
 * When a client requests /stream-llm, it streams tokens one by one.
 */
app.get("/stream-llm", (req, res) => {
  // Set the header to confirm we are using chunked encoding via HTTP 1.1
  // (Node.js sets Transfer-Encoding: chunked automatically for us when we stream)
  res.setHeader("Content-Type", "text/plain");
  res.setHeader("Connection", "keep-alive");

  // Create an instance of our data stream
  const llmStream = new LLMResponseStream();

  // Connects the Readable stream to the HTTP writable response stream.
  // Node.js handles wrapping each 'push()' event with the hex length and CRLF separators
  llmStream.pipe(res);

  // Simulate delay so you can watch the stream in the browser
  // This is necessary because Node groups small chunks unless flushed
  // The actual implementation would happen instantly as tokens arrive
  setInterval(() => {}, 1000);
});

app.get("/", (req, res) => {
  res.send("Go to /stream-llm");
});

app
  .listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(
      `Visit http://localhost:${PORT}/stream-llm to see chunked encoding in action`,
    );
  })
  .on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(
        `Port ${PORT} is already in use. Kill the process or use a different port.`,
      );
      console.error(`To find and kill: lsof -ti:${PORT} | xargs kill -9`);
    } else {
      console.error("Server error:", err);
    }
    process.exit(1);
  });
