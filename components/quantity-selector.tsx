"use client"

import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

interface QuantitySelectorProps {
  quantity: number
  onQuantityChange: (quantity: number) => void
  max?: number
  min?: number
}

export function QuantitySelector({
  quantity,
  onQuantityChange,
  max = 99,
  min = 1,
}: QuantitySelectorProps) {
  const decrease = () => {
    if (quantity > min) {
      onQuantityChange(quantity - 1)
    }
  }

  const increase = () => {
    if (quantity < max) {
      onQuantityChange(quantity + 1)
    }
  }

  return (
    <div className="flex items-center gap-3">
      <Button
        variant="outline"
        size="icon"
        onClick={decrease}
        disabled={quantity <= min}
        className="h-10 w-10 rounded-lg"
      >
        <Minus className="h-4 w-4" />
        <span className="sr-only">Diminuir quantidade</span>
      </Button>
      <span className="w-12 text-center text-lg font-medium tabular-nums">
        {quantity}
      </span>
      <Button
        variant="outline"
        size="icon"
        onClick={increase}
        disabled={quantity >= max}
        className="h-10 w-10 rounded-lg"
      >
        <Plus className="h-4 w-4" />
        <span className="sr-only">Aumentar quantidade</span>
      </Button>
    </div>
  )
}
