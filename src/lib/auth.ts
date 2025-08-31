import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { PrismaClient } from "@/generated/prisma";
 
const prisma = new PrismaClient();
export const auth = betterAuth({
  trustedOrigins: ['http://26.131.255.105:3000'],
    database: prismaAdapter(prisma, {
        provider: "postgresql", 
    }),
    socialProviders: {
      spotify: { 
            clientId: process.env.SPOTIFY_CLIENT_ID as string, 
            clientSecret: process.env.SPOTIFY_CLIENT_SECRET as string, 
            scope: ["user-top-read", "user-modify-playback-state", "user-read-playback-state"]
        }, 
      // google: {
      //   clientId: process.env.GOOGLE_CLIENT_ID as string,
      //   clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      // }
    }
});