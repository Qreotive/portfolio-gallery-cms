import * as jose from 'jose';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_fallback_key_for_development_only';
const encodedSecret = new TextEncoder().encode(JWT_SECRET);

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
