import type { Response } from 'express';

export type TextChunk = {
  type: 'text-delta' | 'text-start' | 'text-end';
  id: string;
  delta?: string;
};

export type DataChunk = {
  type: `data-${string}`; // requires `data-` prefix when sending data parts
  data: Record<string, any>;
};
const encoder = new TextEncoder();

export function writeStream(response: Response, chunk: TextChunk | DataChunk) {
  response.write(encoder.encode(`data:${JSON.stringify(chunk)}\n\n`));
}
