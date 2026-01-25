import { Readable } from 'stream';

/**
 * Custom Readable stream that simulates an LLM generating tokens over time.
 * Each token is pushed as a chunk, demonstrating chunked transfer encoding.
 */
export class LLMResponseStream extends Readable {
    constructor(options) {
        super(options);
        this.tokens = ["Hello", ", ", "world", "!", "\n", "The", " LLM", " stream", " is", " done", "."];
        this.index = 0;
    }

    _read() {
        if (this.index < this.tokens.length) {
            const token = this.tokens[this.index++];
            console.log(`Pushing token: ${token}`);
            // Push raw bytes into the internal buffer
            this.push(token); 
        } else {
            // Signal the end of the stream (sends the '0\r\n\r\n' final chunk over HTTP)
            this.push(null); 
        }
    }
}
