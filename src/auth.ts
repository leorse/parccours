import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { COMPTE_SIMULE, SIMULATION_DISPONIBLE } from "@/lib/simulation";

// Connexion simulée : déclarée uniquement sous `npm run dev` (cf. lib/simulation.ts).

const simulation = Credentials({
  id: "simulation",
  name: "Simulation (dev)",
  credentials: {},
  authorize: () => (SIMULATION_DISPONIBLE ? { id: COMPTE_SIMULE, name: "Élève de test" } : null),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: SIMULATION_DISPONIBLE ? [Google, simulation] : [Google],
  session: { strategy: "jwt" },
  trustHost: true,
  callbacks: {
    async jwt({ token, account }) {
      // `account` n'est présent qu'au tout premier appel, juste après la connexion.
      // On y capture le `sub` Google (providerAccountId), seul identifiant stable
      // du compte : Auth.js régénère volontairement `user.id` — et donc `token.sub` —
      // à chaque connexion, ce qui créerait une ligne en base par login/appareil.
      if (account?.provider === "simulation") {
        token.googleId = COMPTE_SIMULE;
      } else if (account?.providerAccountId) {
        token.googleId = account.providerAccountId;
      }
      return token;
    },
    async session({ session, token }) {
      // Un jeton simulé n'est jamais accepté hors du mode dev.
      if (session.user && token.googleId && (token.googleId !== COMPTE_SIMULE || SIMULATION_DISPONIBLE)) {
        session.user.id = token.googleId;
      }
      return session;
    },
  },
});
