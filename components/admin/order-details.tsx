"use client"

import { Package, MapPin, User, Calendar, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Order, formatPrice } from "@/lib/data"
import { cn } from "@/lib/utils"

interface OrderDetailsProps {
  order: Order | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpdateStatus: (orderId: string, status: Order["status"]) => void
}

const statusConfig: Record<Order["status"], { label: string; className: string }> = {
  pending: { label: "Pendente", className: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  processing: { label: "Processando", className: "bg-blue-100 text-blue-800 border-blue-200" },
  shipped: { label: "Enviado", className: "bg-purple-100 text-purple-800 border-purple-200" },
  delivered: { label: "Entregue", className: "bg-green-100 text-green-800 border-green-200" },
  cancelled: { label: "Cancelado", className: "bg-red-100 text-red-800 border-red-200" },
}

export function OrderDetails({ order, open, onOpenChange, onUpdateStatus }: OrderDetailsProps) {
  if (!order) return null

  const status = statusConfig[order.status]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold">
              Pedido {order.id}
            </DialogTitle>
            <Badge className={cn("border", status.className)}>
              {status.label}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          {/* Customer Info */}
          <div className="rounded-lg border border-border p-4">
            <div className="flex items-center gap-2 mb-3">
              <User className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-foreground">Cliente</h3>
            </div>
            <p className="text-foreground">{order.customer.name}</p>
            <p className="text-sm text-muted-foreground">{order.customer.email}</p>
          </div>

          {/* Shipping Address */}
          <div className="rounded-lg border border-border p-4">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-foreground">Endereço de Entrega</h3>
            </div>
            <p className="text-foreground">{order.shippingAddress.street}</p>
            <p className="text-sm text-muted-foreground">
              {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zipCode}
            </p>
          </div>

          {/* Order Items */}
          <div className="rounded-lg border border-border p-4">
            <div className="flex items-center gap-2 mb-3">
              <Package className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-foreground">Itens do Pedido</h3>
            </div>
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <div>
                    <p className="font-medium text-foreground">{item.productName}</p>
                    <p className="text-sm text-muted-foreground">
                      Qtd: {item.quantity} x {formatPrice(item.price)}
                    </p>
                  </div>
                  <p className="font-medium text-foreground">
                    {formatPrice(item.quantity * item.price)}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between pt-3 mt-3 border-t border-border">
              <p className="font-semibold text-foreground">Total</p>
              <p className="text-lg font-bold text-primary">{formatPrice(order.total)}</p>
            </div>
          </div>

          {/* Order Date */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>
              Pedido realizado em {new Date(order.date).toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>

          {/* Update Status */}
          <div className="rounded-lg border border-border p-4">
            <h3 className="font-semibold text-foreground mb-3">Atualizar Status</h3>
            <div className="flex gap-3">
              <Select
                value={order.status}
                onValueChange={(value) => onUpdateStatus(order.id, value as Order["status"])}
              >
                <SelectTrigger className="flex-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pendente</SelectItem>
                  <SelectItem value="processing">Processando</SelectItem>
                  <SelectItem value="shipped">Enviado</SelectItem>
                  <SelectItem value="delivered">Entregue</SelectItem>
                  <SelectItem value="cancelled">Cancelado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-border">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Fechar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
