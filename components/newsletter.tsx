"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
    }
  }

  return (
    <section className="bg-primary">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold text-primary-foreground sm:text-3xl text-balance">
            Fique por dentro das novidades
          </h2>
          <p className="mt-3 text-primary-foreground/80">
            Cadastre-se para receber ofertas exclusivas e lançamentos em primeira mão.
          </p>

          {isSubmitted ? (
            <div className="mt-8 flex items-center justify-center gap-2 text-primary-foreground">
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">Obrigado por se cadastrar!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Input
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 bg-primary-foreground text-foreground placeholder:text-muted-foreground sm:w-80"
              />
              <Button
                type="submit"
                variant="secondary"
                className="h-12 px-8 font-medium"
              >
                Cadastrar
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
