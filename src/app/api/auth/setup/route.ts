import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { hashPassword } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    // Only allow setup if NO users exist in the system for security
    const userCount = await prisma.user.count();
    
    if (userCount > 0) {
      return NextResponse.json({ error: 'Setup already completed. Users exist.' }, { status: 403 });
    }

    const { email, password } = await request.json();

    if (!email || !password || password.length < 6) {
      return NextResponse.json({ error: 'Invalid email or password (min 6 chars)' }, { status: 400 });
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      }
    });

    // Create default SiteSettings if they don't exist
    const settingsCount = await prisma.siteSettings.count();
    if (settingsCount === 0) {
      await prisma.siteSettings.create({
        data: {
          id: 'global'
        }
      });
    }

    return NextResponse.json({ success: true, message: 'Admin user created successfully' });
  } catch (error) {
    console.error('Setup error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
