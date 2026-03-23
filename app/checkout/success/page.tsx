import Link from "next/link"
import { CheckCircle2, Package, ArrowRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export default function CheckoutSuccessPage() {
  // Generate a random order number
  const orderNumber = `ORD-${Math.random().toString(36).substring(2, 8).toUpperCase()}`

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center sm:px-6 lg:px-8">
        {/* Success Icon */}
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-12 w-12 text-green-600" />
        </div>

        {/* Success Message */}
        <h1 className="mt-8 text-3xl font-bold tracking-tight text-foreground">
          Pedido Confirmado!
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Obrigado pela sua compra. Seu pedido foi processado com sucesso.
        </p>

        {/* Order Number */}
        <div className="mt-8 rounded-xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">Número do Pedido</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{orderNumber}</p>
        </div>

        {/* Order Details */}
        <div className="mt-8 w-full rounded-xl border border-border bg-card p-6 text-left">
          <h2 className="text-lg font-semibold text-foreground">
            Próximos Passos
          </h2>
          <ul className="mt-4 space-y-4">
            <li className="flex gap-4">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                1
              </div>
              <div>
                <p className="font-medium text-foreground">
                  Confirmação por E-mail
                </p>
                <p className="text-sm text-muted-foreground">
                  Você receberá um e-mail com os detalhes do seu pedido
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                2
              </div>
              <div>
                <p className="font-medium text-foreground">Preparação</p>
                <p className="text-sm text-muted-foreground">
                  Estamos preparando seu pedido para envio
                </p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                3
              </div>
              <div>
                <p className="font-medium text-foreground">Rastreamento</p>
                <p className="text-sm text-muted-foreground">
                  Enviaremos o código de rastreamento assim que o pedido for
                  despachado
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Estimated Delivery */}
        <div className="mt-8 flex items-center gap-4 rounded-xl border border-border bg-card p-6">
          <Package className="h-10 w-10 text-primary" />
          <div className="text-left">
            <p className="text-sm text-muted-foreground">Previsão de Entrega</p>
            <p className="text-lg font-semibold text-foreground">
              {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString(
                "pt-BR",
                {
                  day: "numeric",
                  month: "long",
                }
              )}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/products">
              Continuar Comprando
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/">Voltar ao Início</Link>
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  )
}
