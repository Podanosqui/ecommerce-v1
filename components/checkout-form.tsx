"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CreditCard, Truck, User, MapPin, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useCart } from "@/lib/cart-context"
import { formatPrice } from "@/lib/data"

const shippingOptions = [
  {
    id: "standard",
    name: "Entrega Padrão",
    description: "5-7 dias úteis",
    price: 0,
  },
  {
    id: "express",
    name: "Entrega Expressa",
    description: "2-3 dias úteis",
    price: 29.90,
  },
  {
    id: "same-day",
    name: "Entrega no Mesmo Dia",
    description: "Receba hoje",
    price: 49.90,
  },
]

export function CheckoutForm() {
  const router = useRouter()
  const { items, subtotal, clearCart } = useCart()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedShipping, setSelectedShipping] = useState("standard")
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
    zipCode: "",
  })

  const shippingCost = shippingOptions.find((o) => o.id === selectedShipping)?.price || 0
  const total = subtotal + shippingCost

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    clearCart()
    router.push("/checkout/success")
  }

  if (items.length === 0) {
    return null
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Customer Information */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <User className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Informações Pessoais
            </h3>
            <p className="text-sm text-muted-foreground">
              Dados para contato e entrega
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="firstName">Nome</Label>
            <Input
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              placeholder="Seu nome"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName">Sobrenome</Label>
            <Input
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              placeholder="Seu sobrenome"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="seu@email.com"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Telefone</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="(00) 00000-0000"
              required
            />
          </div>
        </div>
      </div>

      {/* Shipping Address */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <MapPin className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Endereço de Entrega
            </h3>
            <p className="text-sm text-muted-foreground">
              Onde você deseja receber seu pedido
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="zipCode">CEP</Label>
            <Input
              id="zipCode"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleInputChange}
              placeholder="00000-000"
              className="sm:max-w-[200px]"
              required
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="address">Endereço</Label>
            <Input
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Rua, Avenida, etc."
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="number">Número</Label>
            <Input
              id="number"
              name="number"
              value={formData.number}
              onChange={handleInputChange}
              placeholder="123"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="complement">Complemento</Label>
            <Input
              id="complement"
              name="complement"
              value={formData.complement}
              onChange={handleInputChange}
              placeholder="Apto, Bloco, etc."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="neighborhood">Bairro</Label>
            <Input
              id="neighborhood"
              name="neighborhood"
              value={formData.neighborhood}
              onChange={handleInputChange}
              placeholder="Seu bairro"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="city">Cidade</Label>
            <Input
              id="city"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              placeholder="Sua cidade"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="state">Estado</Label>
            <Input
              id="state"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              placeholder="UF"
              maxLength={2}
              required
            />
          </div>
        </div>
      </div>

      {/* Shipping Options */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Truck className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Opções de Entrega
            </h3>
            <p className="text-sm text-muted-foreground">
              Escolha como deseja receber
            </p>
          </div>
        </div>

        <RadioGroup
          value={selectedShipping}
          onValueChange={setSelectedShipping}
          className="mt-6 space-y-3"
        >
          {shippingOptions.map((option) => (
            <label
              key={option.id}
              htmlFor={option.id}
              className={`flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-all hover:border-primary/50 ${
                selectedShipping === option.id
                  ? "border-primary bg-primary/5"
                  : "border-border"
              }`}
            >
              <div className="flex items-center gap-3">
                <RadioGroupItem value={option.id} id={option.id} />
                <div>
                  <p className="font-medium text-foreground">{option.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {option.description}
                  </p>
                </div>
              </div>
              <span className="font-semibold text-foreground">
                {option.price === 0 ? "Grátis" : formatPrice(option.price)}
              </span>
            </label>
          ))}
        </RadioGroup>
      </div>

      {/* Payment Placeholder */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <CreditCard className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Pagamento</h3>
            <p className="text-sm text-muted-foreground">
              Informações de pagamento
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-dashed border-border bg-muted/50 p-8 text-center">
          <CreditCard className="mx-auto h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-sm text-muted-foreground">
            Integração com gateway de pagamento
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Stripe, PagSeguro, MercadoPago, etc.
          </p>
        </div>
      </div>

      {/* Order Summary Mobile */}
      <div className="rounded-xl border border-border bg-card p-6 lg:hidden">
        <h3 className="text-lg font-semibold text-foreground">
          Resumo do Pedido
        </h3>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Frete</span>
            <span className="font-medium">
              {shippingCost === 0 ? "Grátis" : formatPrice(shippingCost)}
            </span>
          </div>
          <div className="flex justify-between border-t border-border pt-2">
            <span className="font-semibold">Total</span>
            <span className="text-lg font-bold">{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            Processando...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Check className="h-5 w-5" />
            Confirmar Pedido - {formatPrice(total)}
          </span>
        )}
      </Button>
    </form>
  )
}
