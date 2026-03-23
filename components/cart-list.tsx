"use client"

import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CartItem, CartItemSkeleton } from "@/components/cart-item"
import { useCart } from "@/lib/cart-context"

interface CartListProps {
  isLoading?: boolean
}

export function CartList({ isLoading = false }: CartListProps) {
  const { items, clearCart } = useCart()

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <CartItemSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <ShoppingBag className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="mt-4 text-lg font-medium text-foreground">
          Seu carrinho está vazio
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Adicione produtos para começar suas compras
        </p>
        <Button asChild className="mt-6">
          <Link href="/products">Ver Produtos</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">
          Itens do Carrinho ({items.length})
        </h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearCart}
          className="text-muted-foreground hover:text-destructive"
        >
          Limpar Carrinho
        </Button>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <CartItem key={item.product.id} item={item} />
        ))}
      </div>
    </div>
  )
}
