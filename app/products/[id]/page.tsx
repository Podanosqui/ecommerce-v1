"use client"

import { use, useState } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Star, Truck, Shield, RotateCcw, ShoppingCart, Check, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductGallery } from "@/components/product-gallery"
import { ProductGrid } from "@/components/product-grid"
import { QuantitySelector } from "@/components/quantity-selector"
import { getProductById, getRelatedProducts, formatPrice } from "@/lib/data"
import { useCart } from "@/lib/cart-context"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params)
  const product = getProductById(id)
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)

  if (!product) {
    notFound()
  }

  const relatedProducts = getRelatedProducts(id, 4)

  const hasDiscount = product.originalPrice && product.originalPrice > product.price
  const discountPercentage = hasDiscount
    ? Math.round((1 - product.price / product.originalPrice!) * 100)
    : 0

  const handleAddToCart = () => {
    addItem(product, quantity)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Início
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/products" className="hover:text-foreground transition-colors">
              Produtos
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">{product.name}</span>
          </nav>

          {/* Product Details */}
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Gallery */}
            <ProductGallery images={product.images} productName={product.name} />

            {/* Info */}
            <div className="flex flex-col">
              {/* Category */}
              <Link
                href={`/products?category=${product.category.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
                className="text-sm font-medium text-primary hover:underline"
              >
                {product.category}
              </Link>

              {/* Title */}
              <h1 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl text-balance">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="mt-4 flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-muted text-muted"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-foreground">
                  {product.rating}
                </span>
                <span className="text-sm text-muted-foreground">
                  ({product.reviewCount} avaliações)
                </span>
              </div>

              {/* Price */}
              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-3xl font-semibold text-foreground">
                  {formatPrice(product.price)}
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-lg text-muted-foreground line-through">
                      {formatPrice(product.originalPrice!)}
                    </span>
                    <span className="rounded-full bg-destructive px-2.5 py-1 text-xs font-medium text-destructive-foreground">
                      -{discountPercentage}%
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="mt-6 text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              {/* Stock Status */}
              <div className="mt-6">
                {product.stock > 10 ? (
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <Check className="h-4 w-4" />
                    <span>Em estoque</span>
                  </div>
                ) : product.stock > 0 ? (
                  <div className="flex items-center gap-2 text-sm text-yellow-600">
                    <Check className="h-4 w-4" />
                    <span>Apenas {product.stock} unidades restantes</span>
                  </div>
                ) : (
                  <div className="text-sm text-destructive">Fora de estoque</div>
                )}
              </div>

              {/* Quantity and Add to Cart */}
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <QuantitySelector
                  quantity={quantity}
                  onQuantityChange={setQuantity}
                  max={product.stock}
                />
                <Button
                  size="lg"
                  className="h-12 flex-1 sm:max-w-xs"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0 || isAdded}
                >
                  {isAdded ? (
                    <>
                      <Check className="mr-2 h-5 w-5" />
                      Adicionado!
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="mr-2 h-5 w-5" />
                      Adicionar ao Carrinho
                    </>
                  )}
                </Button>
              </div>

              {/* Features */}
              <div className="mt-10 grid gap-4 border-t border-border pt-10 sm:grid-cols-3">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <Truck className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground">
                      Frete Grátis
                    </h4>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Para pedidos acima de R$ 299
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground">
                      Garantia
                    </h4>
                    <p className="mt-1 text-xs text-muted-foreground">
                      12 meses de garantia
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <RotateCcw className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground">
                      Devolução
                    </h4>
                    <p className="mt-1 text-xs text-muted-foreground">
                      30 dias para trocar
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-20">
              <h2 className="text-2xl font-semibold text-foreground">
                Produtos Relacionados
              </h2>
              <p className="mt-2 text-muted-foreground">
                Você também pode gostar
              </p>
              <div className="mt-8">
                <ProductGrid products={relatedProducts} />
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
