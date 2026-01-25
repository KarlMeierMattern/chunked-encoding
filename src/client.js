/**
 * Client that demonstrates reading a chunked transfer encoded response.
 * This code would run in a browser or a Node.js environment that supports fetch API.
 */
async function fetchStreamedResponse() {
  try {
    const response = await fetch("http://localhost:3000/stream-llm");

    if (!response.body) {
      console.error("Response body is null");
      return;
    }

    // Get a JS ReadableStream reader
    // Enables us to read the stream chunk by chunk
    const reader = response.body.getReader();

    // Decodes the raw bytes into a string
    const decoder = new TextDecoder("utf-8");
    let result = "";

    while (true) {
      // Read chunks as they arrive over the raw TCP connection
      const { done, value } = await reader.read();

      // 'value' is a Uint8Array (raw bytes from the buffer)
      // The browser's networking stack automatically stripped the hex size/CRLF

      const chunkText = decoder.decode(value, { stream: true });
      result += chunkText;

      // Log the cumulative response so far
      console.log("Received chunk:", chunkText);
      console.log("Total response so far:", result);

      if (done) {
        console.log("Stream complete.");
        break;
      }
    }
  } catch (error) {
    console.error("Error fetching stream:", error);
  }
}

// Run this function after starting the Node.js server
fetchStreamedResponse();
