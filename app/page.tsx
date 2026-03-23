import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductGrid } from "@/components/product-grid"
import { Newsletter } from "@/components/newsletter"
import { categories, getFeaturedProducts, products } from "@/lib/data"

export default function HomePage() {
  const featuredProducts = getFeaturedProducts()

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-card to-background">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="max-w-xl">
                <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                  Nova Coleção 2026
                </span>
                <h1 className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
                  Produtos premium para um estilo de vida único
                </h1>
                <p className="mt-6 text-lg text-muted-foreground">
                  Descubra produtos cuidadosamente selecionados com design excepcional e qualidade incomparável. Eleve sua experiência.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button size="lg" className="h-12 px-8" asChild>
                    <Link href="/products">
                      Ver Produtos
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" className="h-12 px-8" asChild>
                    <Link href="/products?category=eletronicos">
                      Eletrônicos
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="relative hidden lg:block">
                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
                <div className="relative grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                      <Image
                        src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop"
                        alt="Fone de ouvido premium"
                        width={400}
                        height={400}
                        className="aspect-square object-cover"
                      />
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                      <Image
                        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop"
                        alt="Smartwatch moderno"
                        width={400}
                        height={300}
                        className="aspect-[4/3] object-cover"
                      />
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                      <Image
                        src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=300&fit=crop"
                        alt="Bolsa de couro"
                        width={400}
                        height={300}
                        className="aspect-[4/3] object-cover"
                      />
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                      <Image
                        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop"
                        alt="Tênis esportivo"
                        width={400}
                        height={400}
                        className="aspect-square object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                  Produtos em Destaque
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Os produtos mais populares selecionados para você
                </p>
              </div>
              <Link
                href="/products"
                className="hidden items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors sm:flex"
              >
                Ver todos
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10">
              <ProductGrid products={featuredProducts} />
            </div>
            <div className="mt-8 text-center sm:hidden">
              <Button variant="outline" asChild>
                <Link href="/products">Ver todos os produtos</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="bg-card py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                Explore por Categoria
              </h2>
              <p className="mt-2 text-muted-foreground">
                Encontre exatamente o que você procura
              </p>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/products?category=${category.slug}`}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-background"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.name}
                      width={400}
                      height={300}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5">
                    <h3 className="text-lg font-semibold text-background">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-sm text-background/80">
                      {category.productCount} produtos
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* All Products Preview */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                  Todos os Produtos
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Nossa seleção completa de produtos
                </p>
              </div>
              <Link
                href="/products"
                className="hidden items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors sm:flex"
              >
                Ver catálogo completo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10">
              <ProductGrid products={products.slice(0, 8)} />
            </div>
            <div className="mt-10 text-center">
              <Button size="lg" asChild>
                <Link href="/products">
                  Ver Catálogo Completo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <Newsletter />
      </main>

      <Footer />
    </div>
  )
}
