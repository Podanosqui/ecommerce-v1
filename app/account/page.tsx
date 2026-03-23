"use client"

import { useSession, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { User, LogOut } from "lucide-react"

export default function AccountPage() {
    const { data: session } = useSession()

    if (!session) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p>Você precisa estar logado.</p>
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-4xl px-6 py-12">

            <h1 className="text-3xl font-semibold mb-8">
                Minha Conta
            </h1>

            <div className="rounded-xl border border-border bg-card p-6 space-y-4">

                <div className="flex items-center gap-3">
                    <User className="h-6 w-6" />

                    <div>
                        <p className="font-medium">
                            {session.user?.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                            {session.user?.email}
                        </p>
                    </div>
                </div>

                <Button
                    variant="destructive"
                    className="mt-4"
                    onClick={() => signOut()}
                >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sair da conta
                </Button>

            </div>

        </div>
    )
}