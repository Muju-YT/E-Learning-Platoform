/**
 * Cryptographic utilities for password hashing and JWT token simulation.
 */

/**
 * Hashes a password using SHA-256 with Web Crypto API.
 * Since Web Crypto is async, this returns a Promise.
 */
export async function hashPassword(password) {
  const msgUint8 = new TextEncoder().encode(password);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

/**
 * Generates a base64-encoded simulated JWT token.
 * Struct: header.payload.signature
 */
export function generateJWT(user) {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = btoa(JSON.stringify({
    id: user.id,
    email: user.email,
    username: user.username,
    role: user.role,
    exp: Date.now() + 24 * 60 * 60 * 1000 // 24 Hours Expiry
  }));
  const signature = btoa(`${user.id}.${user.role}.edu_secret_key`);
  return `${header}.${payload}.${signature}`;
}

/**
 * Decodes a simulated JWT token and checks if expired.
 */
export function decodeJWT(token) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payload = JSON.parse(atob(parts[1]));
    
    // Check expiration
    if (payload.exp < Date.now()) {
      return null;
    }
    return payload;
  } catch (e) {
    return null;
  }
}
