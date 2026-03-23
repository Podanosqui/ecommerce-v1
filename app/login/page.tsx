"use client"

import { signIn } from "next-auth/react"
import { useState } from "react"
import Link from "next/link"

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const handleLogin = async () => {
        setLoading(true)

        await signIn("credentials", {
            email,
            password,
            callbackUrl: "/",
        })

        setLoading(false)
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#0f172a] to-[#020617] px-6">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg shadow-xl">

                <div className="mb-6 text-center">
                    <h1 className="text-2xl font-semibold text-white">
                        Entrar na conta
                    </h1>
                    {/* <p className="text-sm text-gray-400 mt-2">
                        Acesse o painel administrativo
                    </p> */}
                </div>

                <div className="space-y-4">

                    <input
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Email"
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Senha"
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button
                        onClick={handleLogin}
                        disabled={loading}
                        className="w-full rounded-lg bg-blue-600 py-2 font-medium text-white transition hover:bg-blue-500 disabled:opacity-50"
                    >
                        {loading ? "Entrando..." : "Entrar"}
                    </button>

                </div>

                <div className="mt-6 text-center text-sm text-gray-400">
                    <Link
                        href="/"
                        className="hover:text-white transition"
                    >
                        ← Voltar para loja
                    </Link>
                </div>

            </div>
        </div>
    )
}