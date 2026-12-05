import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { config } from "@/lib/config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],
  secret: process.env.AUTH_SECRET,
  trustHost: true,
  pages: { signIn: "/admin/login", error: "/admin/login" },
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  callbacks: {
    async signIn({ user, profile }) {
      const email = user.email?.trim().toLowerCase();
      const googleProfile = profile as { email_verified?: boolean } | undefined;
      return Boolean(email && googleProfile?.email_verified === true && config.adminEmails.includes(email));
    },
    async jwt({ token, user }) {
      if (user?.email && config.adminEmails.includes(user.email.toLowerCase())) token.email = user.email.toLowerCase();
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.email) session.user.email = token.email;
      return session;
    },
  },
});
