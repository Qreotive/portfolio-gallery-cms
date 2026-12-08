import * as jose from 'jose';

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret && process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET is not set');
  }
  return new TextEncoder().encode(secret || 'development_only_secret');
}

export async function createSessionCookie(userId: string, email: string): Promise<string> {
  const jwt = await new jose.SignJWT({ id: userId, email })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSecret());
    
  return jwt;
}

export async function verifySessionCookie(token: string) {
  try {
    const { payload } = await jose.jwtVerify(token, getSecret());
    return payload;
  } catch (err) {
    return null;
  }
}
