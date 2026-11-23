import * as Crypto from 'expo-crypto';

/**
 * Gera hash SHA-256 do PIN de 4 dígitos para armazenamento local seguro (RNF-002).
 * Inclui um salt fixo de aplicação para evitar rainbow tables simples.
 */
export async function hashPin(pin: string): Promise<string> {
  const salted = `farol-digital-pin::${pin.trim()}`;
  return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, salted);
}

export async function verifyPin(pin: string, storedHash: string): Promise<boolean> {
  const candidate = await hashPin(pin);
  return candidate === storedHash;
}
