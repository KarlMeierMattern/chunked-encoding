# Chunked Encoding over TCP

A learning project demonstrating HTTP chunked transfer encoding.

## What is Chunked Encoding?

Chunked transfer encoding allows a server to send data to a client without knowing the total content length in advance. Each chunk is sent with its size in hexadecimal, followed by CRLF, then the data, then another CRLF.

Format: `[size in hex]\r\n[data]\r\n`

Example:

```
5\r\n
Hello\r\n
6\r\n
 world\r\n
0\r\n
\r\n
```

## Flow

Consumer requests data  
↓  
Readable stream calls `_read()`  
↓  
Implement `_read()` to provide data  
↓  
Call `this.push(token)` to add to buffer  
↓  
Stream makes data available to the consumer

## Project Structure

- `src/server.js` - HTTP server that streams chunks
- `src/LLMResponseStream.js` - Custom Readable stream simulating LLM token generation
- `src/client.js` - Client that reads the chunked response

## Usage

1. Start the server:

```bash
npm start
```

2. In another terminal, run the client:

```bash
npm run client
```

Or visit `http://localhost:3000/stream-llm` in your browser to see the stream.

## How It Works

1. **Server**: Creates a Readable stream that pushes tokens one by one
2. **Node.js**: Automatically wraps each chunk with chunked encoding headers
3. **Client**: Reads chunks as they arrive, decoding the raw bytes

The browser/Node.js fetch API automatically handles the chunked encoding protocol, stripping the size headers and CRLF separators, giving you just the raw data bytes.
