"use client";

// Read aloud (Hør) behind one interface (spec 2): the browser's Web Speech API now, a provider like ElevenLabs later
// without touching the lesson UI. Sentences are spoken one at a time, so the UI can highlight the one being read.

export interface TextToSpeechProvider {
  readonly available: boolean;
  /** Speaks the sentences from `from`; onSentence fires as each one starts, onEnd when all are done or stopped. */
  speak(sentences: string[], opts: { from: number; rate: number; onSentence: (i: number) => void; onEnd: (finished: boolean) => void }): void;
  pause(): void;
  resume(): void;
  stop(): void;
}

function danishVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  return voices.find((v) => v.lang === "da-DK") ?? voices.find((v) => v.lang.toLowerCase().startsWith("da"));
}

export function webSpeechProvider(): TextToSpeechProvider {
  const ok = typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  let run = 0;
  return {
    available: ok,
    speak(sentences, { from, rate, onSentence, onEnd }) {
      if (!ok) return onEnd(false);
      const synth = window.speechSynthesis;
      synth.cancel();
      const me = ++run;
      const say = (i: number) => {
        if (me !== run) return;
        if (i >= sentences.length) return onEnd(true);
        const u = new SpeechSynthesisUtterance(sentences[i]);
        u.lang = "da-DK";
        const v = danishVoice();
        if (v) u.voice = v;
        u.rate = rate;
        u.onstart = () => me === run && onSentence(i);
        u.onend = () => say(i + 1);
        u.onerror = (e) => {
          if (e.error !== "interrupted" && e.error !== "canceled") say(i + 1);
        };
        synth.speak(u);
      };
      say(from);
    },
    pause: () => ok && window.speechSynthesis.pause(),
    resume: () => ok && window.speechSynthesis.resume(),
    stop() {
      run++;
      if (ok) window.speechSynthesis.cancel();
    },
  };
}
