"use client"

import Link from "next/link"
import { useState } from "react"
import { Search, ShoppingCart, User, Menu, X, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/lib/cart-context"
import { ThemeToggle } from "@/components/theme-toggle"
import { signIn, signOut, useSession } from "next-auth/react"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const { totalItems } = useCart()
  const { data: session } = useSession()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">S</span>
          </div>
          <span className="text-xl font-semibold text-foreground">Store</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground">
            Início
          </Link>

          <Link href="/products" className="text-sm font-medium text-muted-foreground hover:text-foreground">
            Produtos
          </Link>

          <Link href="/products?category=eletronicos" className="text-sm font-medium text-muted-foreground hover:text-foreground">
            Eletrônicos
          </Link>

          <Link href="/products?category=vestuario" className="text-sm font-medium text-muted-foreground hover:text-foreground">
            Vestuário
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">

          {/* Search */}
          {isSearchOpen ? (
            <div className="flex items-center gap-2">
              <Input
                type="search"
                placeholder="Buscar produtos..."
                className="w-64"
                autoFocus
              />
              <Button
                variant="ghost"
                size="icon"
                className="hover:cursor-pointer"
                onClick={() => setIsSearchOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              className="hover:cursor-pointer"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search className="h-5 w-5" />
            </Button>
          )}

          {/* USER AREA */}
          {session ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-sm">
                  Olá, {session.user?.name || "Admin"}
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">

                <DropdownMenuItem asChild>
                  <Link href="/account">
                    Minha Conta
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link href="/admin">
                    Painel Admin
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => signOut()}
                  className="text-red-500"
                >
                  Sair
                </DropdownMenuItem>

              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              className="hover:cursor-pointer"
              onClick={() => signIn(undefined, { callbackUrl: "/" })}
            >
              <User className="h-5 w-5" />
            </Button>
          )}

          <ThemeToggle />

          {/* CART */}
          <Button variant="ghost" size="icon" className="relative" asChild>
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5" />

              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}

            </Link>
          </Button>

        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">

          <Button variant="ghost" size="icon" className="relative" asChild>
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5" />

              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}

            </Link>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>

        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-border bg-card md:hidden">
          <div className="space-y-1 px-4 py-4">

            <Input
              type="search"
              placeholder="Buscar produtos..."
              className="mb-4"
            />

            <Link
              href="/"
              className="block rounded-lg px-3 py-2 text-base font-medium hover:bg-accent"
              onClick={() => setIsMenuOpen(false)}
            >
              Início
            </Link>

            <Link
              href="/products"
              className="block rounded-lg px-3 py-2 text-base font-medium hover:bg-accent"
              onClick={() => setIsMenuOpen(false)}
            >
              Produtos
            </Link>

            <div className="flex items-center justify-between border-t border-border pt-4">

              {session ? (
                <Button
                  variant="ghost"
                  className="justify-start gap-2"
                  onClick={() => signOut()}
                >
                  <LogOut className="h-5 w-5" />
                  Logout
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  className="justify-start gap-2"
                  onClick={() => signIn()}
                >
                  <User className="h-5 w-5" />
                  Login
                </Button>
              )}

              <ThemeToggle />

            </div>

          </div>
        </div>
      )}
    </header>
  )
}