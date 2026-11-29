export async function settleWithin(task: Promise<unknown>, limitMs: number): Promise<void> {
  let timer: number | null = null;
  const expiry = new Promise<void>((resolve) => (timer = setTimeout(resolve, limitMs)));
  try {
    await Promise.race([task.then(() => undefined, () => undefined), expiry]);
  } finally {
    clearTimeout(timer);
  }
}
