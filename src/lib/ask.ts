/** Lets any button on the page put a question into the assistant's input. */
const EVENT = "lotus:ask";

export function askAssistant(question: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: question }));
}

export function onAsk(handler: (question: string) => void): () => void {
  const listener = (event: Event) => handler((event as CustomEvent<string>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
