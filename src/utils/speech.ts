// Pure browser Web Speech API helper (no external API keys or backend required)
export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(
  text: string,
  options?: { rate?: number; onEnd?: () => void; onError?: () => void }
): void {
  if (!isSpeechSupported()) {
    options?.onError?.();
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  const jvOrId =
    voices.find((v) => v.lang.toLowerCase().startsWith('jv')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('id'));
  if (jvOrId) {
    utterance.voice = jvOrId;
    utterance.lang = jvOrId.lang;
  } else {
    utterance.lang = 'id-ID';
  }
  utterance.rate = options?.rate ?? 0.92;
  utterance.pitch = 1.05;

  if (options?.onEnd) {
    utterance.onend = options.onEnd;
  }
  if (options?.onError) {
    utterance.onerror = options.onError;
  }

  window.speechSynthesis.speak(utterance);
}
