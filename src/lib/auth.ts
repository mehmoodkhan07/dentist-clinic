import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import bcrypt from 'bcryptjs';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/models/User';
import { authConfig } from './auth.config';

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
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
        
        const user = await User.findOne({ email: credentials.email.toString().toLowerCase() });
        
        if (!user) {
          throw new Error('No user found with this email');
        }

        if (!user.isActive) {
          throw new Error('This account has been deactivated');
        }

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
    ...authConfig.callbacks,
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.role = (user as any).role || 'patient';
        token.image = (user as any).avatar || '';
      } else if (token.id && !account) {
        try {
          await connectToDatabase();
          const dbUser = await User.findById(token.id).select('name avatar role isActive').lean() as any;
          if (dbUser) {
            token.name = dbUser.name;
            token.image = dbUser.avatar || '';
            token.role = dbUser.role;
          }
        } catch {
          // Silently continue
        }
      }
      
      if (account?.provider === 'google' && token.email) {
        await connectToDatabase();
        let dbUser = await User.findOne({ email: token.email.toLowerCase() });
        
        if (!dbUser) {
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
  },
});
