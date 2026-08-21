export const authConfig = {
  pages: {
    signIn: "/login",
  },

  callbacks: {
    authorized({ auth, request }: any) {
      const isLoggedIn = !!auth?.user;
      const pathname = request.nextUrl.pathname;

      if (pathname === "/login") {
        return true;
      }

      return isLoggedIn;
    },
  },

  providers: [],
};