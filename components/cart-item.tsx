"use client"

import Image from "next/image"
import Link from "next/link"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { QuantitySelector } from "@/components/quantity-selector"
import { type CartItem as CartItemType, useCart } from "@/lib/cart-context"
import { formatPrice } from "@/lib/data"

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart()
  const { product, quantity } = item

  return (
    <div className="flex gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/20 hover:shadow-sm">
      {/* Product Image */}
      <Link
        href={`/products/${product.id}`}
        className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform hover:scale-105"
          sizes="96px"
        />
      </Link>

      {/* Product Details */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <Link
            href={`/products/${product.id}`}
            className="text-sm font-medium text-foreground transition-colors hover:text-primary line-clamp-2"
          >
            {product.name}
          </Link>
          <p className="mt-1 text-xs text-muted-foreground">{product.category}</p>
        </div>

        <div className="flex items-center justify-between">
          <QuantitySelector
            quantity={quantity}
            onQuantityChange={(newQuantity) => updateQuantity(product.id, newQuantity)}
            max={product.stock}
            min={1}
          />
          <div className="text-right">
            <p className="text-sm font-semibold text-foreground">
              {formatPrice(product.price * quantity)}
            </p>
            {quantity > 1 && (
              <p className="text-xs text-muted-foreground">
                {formatPrice(product.price)} cada
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Remove Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => removeItem(product.id)}
        className="h-8 w-8 flex-shrink-0 text-muted-foreground hover:text-destructive"
      >
        <Trash2 className="h-4 w-4" />
        <span className="sr-only">Remover item</span>
      </Button>
    </div>
  )
}

export function CartItemSkeleton() {
  return (
    <div className="flex gap-4 rounded-xl border border-border bg-card p-4">
      <div className="h-24 w-24 flex-shrink-0 animate-pulse rounded-lg bg-muted" />
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
          <div className="mt-2 h-3 w-1/4 animate-pulse rounded bg-muted" />
        </div>
        <div className="flex items-center justify-between">
          <div className="h-10 w-32 animate-pulse rounded bg-muted" />
          <div className="h-5 w-20 animate-pulse rounded bg-muted" />
        </div>
      </div>
    </div>
  )
}
