import * as jose from 'jose';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_fallback_key_for_development_only';
const encodedSecret = new TextEncoder().encode(JWT_SECRET);

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSessionCookie(userId: string, email: string): Promise<string> {
  const jwt = await new jose.SignJWT({ id: userId, email })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(encodedSecret);
    
  return jwt;
}

export async function verifySessionCookie(token: string) {
  try {
    const { payload } = await jose.jwtVerify(token, encodedSecret);
    return payload;
  } catch (err) {
    return null;
  }
}
