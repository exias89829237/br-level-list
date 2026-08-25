import NextAuth from 'next-auth'
import GithubProvider from 'next-auth/providers/github'
import { NextAuthOptions } from 'next-auth'

export const authOptions: NextAuthOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID || '',
      clientSecret: process.env.GITHUB_SECRET || '',
    }),
  ],
  callbacks: {
    async session({ session, token, user }) {
      // expose GitHub login name on client
      // token.login is set in jwt callback below
      (session as any).user.login = (token as any).login || session.user?.name || null
      return session
    },
    async jwt({ token, account, profile }) {
      // add GitHub login to token so session callback can expose it
      if (profile && (profile as any).login) {
        ;(token as any).login = (profile as any).login
      }
      return token
    },
    async signIn({ user, account, profile }) {
      // allow sign in (could restrict by org, etc.)
      return true
    }
  }
}

export default NextAuth(authOptions)
