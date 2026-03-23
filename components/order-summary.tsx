"use client"

import Link from "next/link"
import { Truck, Shield, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/lib/cart-context"
import { formatPrice } from "@/lib/data"

interface OrderSummaryProps {
  showCheckoutButton?: boolean
  showCoupon?: boolean
  shippingCost?: number
}

export function OrderSummary({
  showCheckoutButton = true,
  showCoupon = true,
  shippingCost = 0,
}: OrderSummaryProps) {
  const { items, subtotal, totalItems } = useCart()

  const discount = 0 // Placeholder for coupon discount
  const total = subtotal + shippingCost - discount

  if (items.length === 0) {
    return null
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="text-lg font-semibold text-foreground">Resumo do Pedido</h3>

      {/* Coupon Input */}
      {showCoupon && (
        <div className="mt-4">
          <label
            htmlFor="coupon"
            className="flex items-center gap-2 text-sm font-medium text-foreground"
          >
            <Tag className="h-4 w-4" />
            Cupom de Desconto
          </label>
          <div className="mt-2 flex gap-2">
            <Input
              id="coupon"
              placeholder="Digite o código"
              className="flex-1"
            />
            <Button variant="outline">Aplicar</Button>
          </div>
        </div>
      )}

      {/* Summary Details */}
      <div className="mt-6 space-y-3 border-t border-border pt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Subtotal ({totalItems} {totalItems === 1 ? "item" : "itens"})
          </span>
          <span className="font-medium text-foreground">{formatPrice(subtotal)}</span>
        </div>
        {shippingCost > 0 ? (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Frete</span>
            <span className="font-medium text-foreground">
              {formatPrice(shippingCost)}
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Frete</span>
            <span className="font-medium text-green-600">Grátis</span>
          </div>
        )}
        {discount > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Desconto</span>
            <span className="font-medium text-green-600">
              -{formatPrice(discount)}
            </span>
          </div>
        )}
      </div>

      {/* Total */}
      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
        <span className="text-base font-semibold text-foreground">Total</span>
        <span className="text-xl font-bold text-foreground">{formatPrice(total)}</span>
      </div>

      {/* Checkout Button */}
      {showCheckoutButton && (
        <Button asChild className="mt-6 w-full" size="lg">
          <Link href="/checkout">Finalizar Compra</Link>
        </Button>
      )}

      {/* Trust Badges */}
      <div className="mt-6 space-y-3 border-t border-border pt-4">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Truck className="h-4 w-4 flex-shrink-0" />
          <span>Frete grátis para compras acima de R$ 299</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Shield className="h-4 w-4 flex-shrink-0" />
          <span>Pagamento 100% seguro</span>
        </div>
      </div>
    </div>
  )
}

export function OrderSummarySkeleton() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="h-6 w-40 animate-pulse rounded bg-muted" />
      <div className="mt-6 space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="h-4 w-24 animate-pulse rounded bg-muted" />
            <div className="h-4 w-16 animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>
      <div className="mt-4 border-t border-border pt-4">
        <div className="flex items-center justify-between">
          <div className="h-5 w-12 animate-pulse rounded bg-muted" />
          <div className="h-6 w-24 animate-pulse rounded bg-muted" />
        </div>
      </div>
      <div className="mt-6 h-12 w-full animate-pulse rounded-lg bg-muted" />
    </div>
  )
}
