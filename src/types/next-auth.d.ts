import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name: string;
      usuario: string;
      rol: "ADMIN" | "USUARIO";
      sucursalId: number | null;
      sucursalNombre: string | null;
    };
  }

  interface User {
    id: string;
    name: string;
    usuario: string;
    rol: "ADMIN" | "USUARIO";
    sucursalId: number | null;
    sucursalNombre: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    name: string;
    usuario: string;
    rol: "ADMIN" | "USUARIO";
    sucursalId: number | null;
    sucursalNombre: string | null;
  }
}