"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CartList } from "@/components/cart-list"
import { OrderSummary } from "@/components/order-summary"

export default function CartPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Continuar Comprando
        </Link>

        {/* Page Header */}
        <div className="mt-6">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Carrinho de Compras
          </h1>
          <p className="mt-2 text-muted-foreground">
            Revise seus itens antes de finalizar a compra
          </p>
        </div>

        {/* Cart Content */}
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <CartList />
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <OrderSummary showCheckoutButton showCoupon />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
