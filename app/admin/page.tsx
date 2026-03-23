"use client"

import { DollarSign, ShoppingCart, Package, AlertTriangle, Eye } from "lucide-react"
import { StatCard } from "@/components/admin/stat-card"
import { AdminTable } from "@/components/admin/admin-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  orders,
  products,
  formatPrice,
  getTotalSales,
  getTodayOrders,
  getLowStockProducts,
  Order
} from "@/lib/data"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { redirect } from "next/navigation"
import { useSession } from "next-auth/react"

const statusConfig: Record<Order["status"], { label: string; className: string }> = {
  pending: { label: "Pendente", className: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  processing: { label: "Processando", className: "bg-blue-100 text-blue-800 border-blue-200" },
  shipped: { label: "Enviado", className: "bg-purple-100 text-purple-800 border-purple-200" },
  delivered: { label: "Entregue", className: "bg-green-100 text-green-800 border-green-200" },
  cancelled: { label: "Cancelado", className: "bg-red-100 text-red-800 border-red-200" },
}

export default function AdminDashboard() {
  const totalSales = getTotalSales()
  const todayOrders = getTodayOrders()
  const lowStockProducts = getLowStockProducts(10)
  const recentOrders = [...orders].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  ).slice(0, 5)

  const orderColumns = [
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
  ]

  const { data: session, status } = useSession()

  if (status === "loading") {
    return <p>Carregando...</p>
  }

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Visão geral da sua loja
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total de Vendas"
          value={formatPrice(totalSales)}
          description="Vendas totais realizadas"
          icon={DollarSign}
          trend={{ value: 12.5, isPositive: true }}
        />
        <StatCard
          title="Pedidos Hoje"
          value={todayOrders.length}
          description="Novos pedidos hoje"
          icon={ShoppingCart}
          trend={{ value: 8.2, isPositive: true }}
        />
        <StatCard
          title="Total de Produtos"
          value={products.length}
          description="Produtos cadastrados"
          icon={Package}
        />
        <StatCard
          title="Estoque Baixo"
          value={lowStockProducts.length}
          description="Produtos com estoque baixo"
          icon={AlertTriangle}
          className={lowStockProducts.length > 0 ? "border-yellow-200" : ""}
        />
      </div>

      {/* Recent Orders */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Pedidos Recentes</h2>
            <p className="text-sm text-muted-foreground">Últimos 5 pedidos realizados</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/admin/orders">Ver Todos</Link>
          </Button>
        </div>
        <AdminTable columns={orderColumns} data={recentOrders} />
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <div>
                <h2 className="text-xl font-semibold text-foreground">Alerta de Estoque Baixo</h2>
                <p className="text-sm text-muted-foreground">
                  Produtos com menos de 10 unidades em estoque
                </p>
              </div>
            </div>
            <Button variant="outline" asChild>
              <Link href="/admin/products">Gerenciar Produtos</Link>
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {lowStockProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-4 rounded-lg border border-yellow-200 bg-yellow-50 p-4"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-12 w-12 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{product.name}</p>
                  <p className="text-sm text-yellow-700">
                    Apenas {product.stock} unidades restantes
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
