import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: {},
                password: {},
            },
            async authorize(credentials) {
                if (
                    credentials?.email === "poda" &&
                    credentials?.password === "123"
                ) {
                    return {
                        id: "1",
                        name: "Poda",
                        email: "admin@loja.com",
                    }
                }

                return null
            },
        }),
    ],

    pages: {
        signIn: "/login",
    },
})

export { handler as GET, handler as POST }