"use client"

import { useState } from "react"
import { Eye, Search, Filter } from "lucide-react"
import { AdminTable } from "@/components/admin/admin-table"
import { OrderDetails } from "@/components/admin/order-details"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { orders as initialOrders, Order, formatPrice } from "@/lib/data"
import { cn } from "@/lib/utils"

const statusConfig: Record<Order["status"], { label: string; className: string }> = {
  pending: { label: "Pendente", className: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  processing: { label: "Processando", className: "bg-blue-100 text-blue-800 border-blue-200" },
  shipped: { label: "Enviado", className: "bg-purple-100 text-purple-800 border-purple-200" },
  delivered: { label: "Entregue", className: "bg-green-100 text-green-800 border-green-200" },
  cancelled: { label: "Cancelado", className: "bg-red-100 text-red-800 border-red-200" },
}

export default function OrdersPage() {
  const [ordersList, setOrdersList] = useState<Order[]>(initialOrders)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  const filteredOrders = ordersList
    .filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customer.email.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === "all" || order.status === statusFilter
      return matchesSearch && matchesStatus
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order)
    setIsDetailsOpen(true)
  }

  const handleUpdateStatus = (orderId: string, newStatus: Order["status"]) => {
    setOrdersList((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    )
    setSelectedOrder((prev) =>
      prev && prev.id === orderId ? { ...prev, status: newStatus } : prev
    )
  }

  const columns = [
    {
      key: "id",
      header: "Pedido",
      cell: (order: Order) => (
        <span className="font-medium text-foreground">{order.id}</span>
      ),
    },
    {
      key: "customer",
      header: "Cliente",
      cell: (order: Order) => (
        <div>
          <p className="font-medium text-foreground">{order.customer.name}</p>
          <p className="text-xs text-muted-foreground">{order.customer.email}</p>
        </div>
      ),
    },
    {
      key: "items",
      header: "Itens",
      cell: (order: Order) => (
        <span className="text-muted-foreground">
          {order.items.reduce((acc, item) => acc + item.quantity, 0)} itens
        </span>
      ),
    },
    {
      key: "total",
      header: "Total",
      cell: (order: Order) => (
        <span className="font-medium text-foreground">{formatPrice(order.total)}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (order: Order) => {
        const status = statusConfig[order.status]
        return (
          <Badge className={cn("border", status.className)}>
            {status.label}
          </Badge>
        )
      },
    },
    {
      key: "date",
      header: "Data",
      cell: (order: Order) => (
        <span className="text-muted-foreground">
          {new Date(order.date).toLocaleDateString("pt-BR")}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Ações",
      cell: (order: Order) => (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleViewDetails(order)}
        >
          <Eye className="h-4 w-4" />
        </Button>
      ),
      className: "w-16",
    },
  ]

  // Calculate stats
  const stats = {
    total: ordersList.length,
    pending: ordersList.filter((o) => o.status === "pending").length,
    processing: ordersList.filter((o) => o.status === "processing").length,
    shipped: ordersList.filter((o) => o.status === "shipped").length,
    delivered: ordersList.filter((o) => o.status === "delivered").length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Pedidos</h1>
        <p className="text-muted-foreground mt-1">
          Gerencie os pedidos da sua loja
        </p>
      </div>

      {/* Quick Stats */}
      <div className="flex flex-wrap gap-3">
        <Badge variant="outline" className="px-3 py-1.5">
          Total: {stats.total}
        </Badge>
        <Badge className={cn("border px-3 py-1.5", statusConfig.pending.className)}>
          Pendentes: {stats.pending}
        </Badge>
        <Badge className={cn("border px-3 py-1.5", statusConfig.processing.className)}>
          Processando: {stats.processing}
        </Badge>
        <Badge className={cn("border px-3 py-1.5", statusConfig.shipped.className)}>
          Enviados: {stats.shipped}
        </Badge>
        <Badge className={cn("border px-3 py-1.5", statusConfig.delivered.className)}>
          Entregues: {stats.delivered}
        </Badge>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por ID, cliente ou email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filtrar por status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os Status</SelectItem>
            <SelectItem value="pending">Pendente</SelectItem>
            <SelectItem value="processing">Processando</SelectItem>
            <SelectItem value="shipped">Enviado</SelectItem>
            <SelectItem value="delivered">Entregue</SelectItem>
            <SelectItem value="cancelled">Cancelado</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Results count */}
      <div className="text-sm text-muted-foreground">
        {filteredOrders.length} pedidos encontrados
      </div>

      {/* Table */}
      <AdminTable
        columns={columns}
        data={filteredOrders}
        emptyMessage="Nenhum pedido encontrado"
      />

      {/* Order Details Modal */}
      <OrderDetails
        order={selectedOrder}
        open={isDetailsOpen}
        onOpenChange={setIsDetailsOpen}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  )
}
