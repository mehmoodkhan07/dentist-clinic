import NextAuth, { NextAuthConfig } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import bcrypt from 'bcryptjs';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/models/User';

export const authConfig: NextAuthConfig = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || 'mock-id',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'mock-secret',
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please enter an email and password');
        }

        await connectToDatabase();
        
        // Find user in database, case insensitive email match
        const user = await User.findOne({ email: credentials.email.toString().toLowerCase() });
        
        if (!user) {
          throw new Error('No user found with this email');
        }

        if (!user.isActive) {
          throw new Error('This account has been deactivated');
        }

        // Compare password hashes
        const isValidPassword = await bcrypt.compare(credentials.password.toString(), user.password);

        if (!isValidPassword) {
          throw new Error('Incorrect password');
        }

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        // Fresh login — populate token directly from authorize result
        token.id = user.id;
        token.name = user.name;
        token.role = (user as any).role || 'patient';
        token.image = (user as any).avatar || '';
      } else if (token.id && !account) {
        // Token refresh (subsequent requests) — re-fetch latest user data from DB
        // so that profile updates (name, avatar) are immediately reflected in session
        try {
          await connectToDatabase();
          const dbUser = await User.findById(token.id).select('name avatar role isActive').lean() as any;
          if (dbUser) {
            token.name = dbUser.name;
            token.image = dbUser.avatar || '';
            token.role = dbUser.role;
          }
        } catch {
          // Silently continue with cached token values if DB is unreachable
        }
      }
      
      // Handle Google registration on first Google OAuth login
      if (account?.provider === 'google' && token.email) {
        await connectToDatabase();
        let dbUser = await User.findOne({ email: token.email.toLowerCase() });
        
        if (!dbUser) {
          // Auto-generate safe password for Google registrations
          const salt = await bcrypt.genSalt(10);
          const hashedPassword = await bcrypt.hash(Math.random().toString(36).slice(-10), salt);
          
          dbUser = await User.create({
            name: token.name || 'Google User',
            email: token.email.toLowerCase(),
            password: hashedPassword,
            role: 'patient',
            provider: 'google',
            googleId: account.providerAccountId,
            isActive: true,
            isVerified: true,
          });
        }
        token.id = dbUser._id.toString();
        token.name = dbUser.name;
        token.role = dbUser.role;
        token.image = dbUser.avatar || token.picture || '';
      }
      
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id as string;
        (session.user as any).role = token.role as 'patient' | 'admin';
        // Explicitly sync name and image from the (potentially refreshed) token
        session.user.name = token.name as string;
        session.user.image = token.image as string;
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET || '9a4f6b21c43e7b1a2f6c9d0e1b5a6f23c9e8a7b6c5d4e3f2',
};

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
