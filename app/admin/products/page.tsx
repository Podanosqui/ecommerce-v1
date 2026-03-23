"use client"

import { useState } from "react"
import { Plus, Pencil, Trash2, Search } from "lucide-react"
import { AdminTable } from "@/components/admin/admin-table"
import { ProductForm } from "@/components/admin/product-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { products as initialProducts, Product, formatPrice } from "@/lib/data"
import { cn } from "@/lib/utils"

export default function ProductsPage() {
  const [productsList, setProductsList] = useState<Product[]>(initialProducts)
  const [searchQuery, setSearchQuery] = useState("")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | undefined>()
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null)

  const filteredProducts = productsList.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSaveProduct = (productData: Partial<Product>) => {
    if (editingProduct) {
      setProductsList((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id ? { ...p, ...productData } : p
        )
      )
    } else {
      const newProduct: Product = {
        id: String(Date.now()),
        name: productData.name || "",
        description: productData.description || "",
        price: productData.price || 0,
        originalPrice: productData.originalPrice,
        image: productData.image || "",
        images: [productData.image || ""],
        category: productData.category || "",
        rating: 0,
        reviewCount: 0,
        stock: productData.stock || 0,
      }
      setProductsList((prev) => [...prev, newProduct])
    }
    setEditingProduct(undefined)
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setIsFormOpen(true)
  }

  const handleDeleteProduct = () => {
    if (deletingProduct) {
      setProductsList((prev) => prev.filter((p) => p.id !== deletingProduct.id))
      setDeletingProduct(null)
    }
  }

  const columns = [
    {
      key: "image",
      header: "Imagem",
      cell: (product: Product) => (
        <img
          src={product.image}
          alt={product.name}
          className="h-12 w-12 rounded-lg object-cover"
        />
      ),
      className: "w-16",
    },
    {
      key: "name",
      header: "Nome",
      cell: (product: Product) => (
        <div className="max-w-xs">
          <p className="font-medium text-foreground truncate">{product.name}</p>
          <p className="text-xs text-muted-foreground truncate">
            {product.description.slice(0, 60)}...
          </p>
        </div>
      ),
    },
    {
      key: "category",
      header: "Categoria",
      cell: (product: Product) => (
        <Badge variant="secondary">{product.category}</Badge>
      ),
    },
    {
      key: "price",
      header: "Preço",
      cell: (product: Product) => (
        <div>
          <p className="font-medium text-foreground">{formatPrice(product.price)}</p>
          {product.originalPrice && (
            <p className="text-xs text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </p>
          )}
        </div>
      ),
    },
    {
      key: "stock",
      header: "Estoque",
      cell: (product: Product) => (
        <span
          className={cn(
            "font-medium",
            product.stock <= 10 ? "text-yellow-600" : "text-foreground"
          )}
        >
          {product.stock}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Ações",
      cell: (product: Product) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleEditProduct(product)}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive"
            onClick={() => setDeletingProduct(product)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
      className: "w-24",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Produtos</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie os produtos da sua loja
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingProduct(undefined)
            setIsFormOpen(true)
          }}
        >
          <Plus className="h-4 w-4 mr-2" />
          Novo Produto
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar produtos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span>{filteredProducts.length} produtos encontrados</span>
      </div>

      {/* Table */}
      <AdminTable
        columns={columns}
        data={filteredProducts}
        emptyMessage="Nenhum produto encontrado"
      />

      {/* Product Form Modal */}
      <ProductForm
        product={editingProduct}
        open={isFormOpen}
        onOpenChange={(open) => {
          setIsFormOpen(open)
          if (!open) setEditingProduct(undefined)
        }}
        onSave={handleSaveProduct}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletingProduct} onOpenChange={() => setDeletingProduct(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir Produto</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir o produto "{deletingProduct?.name}"?
              Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteProduct}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
