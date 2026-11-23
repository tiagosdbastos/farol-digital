import * as Speech from 'expo-speech';

/**
 * Serviço de leitura em voz alta em pt-BR (RNF-005 / RF-008).
 * Usa ritmo levemente pausado para facilitar compreensão pelo público idoso.
 */
export const speechService = {
  speak(text: string, onDone?: () => void) {
    Speech.stop();
    Speech.speak(text, {
      language: 'pt-BR',
      rate: 0.9,
      pitch: 1.0,
      onDone,
      onStopped: onDone,
      onError: onDone,
    });
  },

  stop() {
    Speech.stop();
  },
};
