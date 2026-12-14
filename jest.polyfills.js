// jsdom leaves these out, and the AWS SDK needs them as soon as it loads
const { TextEncoder, TextDecoder } = require("node:util");
const { ReadableStream } = require("node:stream/web");

Object.assign(globalThis, { TextEncoder, TextDecoder, ReadableStream });
