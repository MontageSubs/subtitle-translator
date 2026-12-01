type BodyEncoding = "gzip" | "json";

export interface EncodedText {
  encoding: BodyEncoding;
  data: ArrayBuffer | string;
}

const supportsGzip = (): boolean => typeof CompressionStream !== "undefined" && typeof DecompressionStream !== "undefined";

async function transform(bytes: BlobPart, stream: CompressionStream | DecompressionStream): Promise<ArrayBuffer> {
  return new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer();
}

export async function encodeText(text: string): Promise<EncodedText> {
  return supportsGzip() ? { encoding: "gzip", data: await transform(text, new CompressionStream("gzip")) } : { encoding: "json", data: text };
}

export async function decodeText({ encoding, data }: EncodedText): Promise<string> {
  return encoding === "gzip" ? new TextDecoder().decode(await transform(data as ArrayBuffer, new DecompressionStream("gzip"))) : (data as string);
}
