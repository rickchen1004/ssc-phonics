/** 播放單字。先停掉上一個聲音。 */
let ctx: AudioContext | undefined;
let current: AudioBufferSourceNode | undefined;
const cache = new Map<string, Promise<ArrayBuffer>>();

function fetchBytes(url: string) {
  let bytes = cache.get(url);
  if (!bytes) {
    bytes = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.arrayBuffer();
    });
    bytes.catch(() => cache.delete(url));
    cache.set(url, bytes);
  }
  return bytes;
}

export const preload = (urls: string[]) => { urls.forEach((u) => { void fetchBytes(u); }); };

export async function play(url: string, onError: (message: string) => void) {
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    const buffer = await ctx.decodeAudioData((await fetchBytes(url)).slice(0));
    current?.stop();
    current = ctx.createBufferSource();
    current.buffer = buffer;
    current.connect(ctx.destination);
    current.start();
  } catch (e) {
    cache.delete(url);
    onError(`播放失敗（${(e as Error).name}）。請改用 Chrome 或 Safari 開啟。`);
  }
}
