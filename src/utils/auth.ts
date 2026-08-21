import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

import prisma from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credenciales",

      credentials: {
        usuario: {
          label: "Usuario",
          type: "text",
        },
        password: {
          label: "Contraseña",
          type: "password",
        },
      },

      async authorize(credentials) {
        if (!credentials?.usuario || !credentials?.password) {
          return null;
        }

        const usuario = await prisma.usuario.findUnique({
          where: {
            usuario: credentials.usuario,
          },
          include: {
            sucursal: true,
          },
        });

        // Usuario no existe
        if (!usuario) {
          return null;
        }

        // Usuario desactivado
        if (!usuario.estatus) {
          return null;
        }

        // Comprobar contraseña
        const passwordCorrecta = await bcrypt.compare(
          credentials.password,
          usuario.password
        );

        if (!passwordCorrecta) {
          return null;
        }

        // Usuario autenticado correctamente
        return {
          id: String(usuario.id),
          name: usuario.nombre,
          usuario: usuario.usuario,
          rol: usuario.rol,
          sucursalId: usuario.sucursalId,
          sucursalNombre: usuario.sucursal?.name ?? null,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/login",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.usuario = user.usuario;
        token.rol = user.rol;
        token.sucursalId = user.sucursalId;
        token.sucursalNombre = user.sucursalNombre;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.usuario = token.usuario;
        session.user.rol = token.rol;
        session.user.sucursalId = token.sucursalId;
        session.user.sucursalNombre = token.sucursalNombre;
      }

      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};