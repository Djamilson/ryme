'use client'

import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Heart, MapPin, Star } from 'lucide-react'
import Image from 'next/image'

interface ProductCardProps {
  product: {
    id: string
    title: string
    price: number | null
    images?: string[]
    location: string
    user?: {
      name?: string | null
      rating?: number
      reviewCount?: number
    }
    _count?: {
      favorites: number
    }
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product?.images?.[0] ?? '/placeholder.svg'

  const price = typeof product.price === 'number'
  ? `R$ ${product.price.toFixed(2).replace('.', ',')}`
  : product.price
    ? `R$ ${Number(product.price).toFixed(2).replace('.', ',')}`
    : 'Gratuito'


const rating = product.user?.rating ?? 0;
const reviewCount = product.user?.reviewCount ?? 0;
const verified = reviewCount >= 5 && rating >= 4.5;


  const userName = product.user?.name ?? 'Anônimo'

  return (
    <Link href={`/item/${product.id}`}>
      <div className='group bg-card rounded-xl overflow-hidden border border-border hover:border-accent hover:shadow-lg transition-all duration-300 cursor-pointer'>
        <div className='relative aspect-square bg-muted overflow-hidden'>
          <Image
            src={imageUrl}
            alt={product.title}
            fill
            className='object-cover group-hover:scale-105 transition-transform duration-300'
            sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
          />
          <button
            onClick={e => {
              e.preventDefault()
              // Handle favorite
            }}
            className='absolute top-3 right-3 p-2 rounded-full bg-background/90 hover:bg-background transition-colors z-10'
          >
            <Heart className='h-4 w-4 text-foreground hover:text-accent transition-colors' />
          </button>
          {verified && (
            <Badge className='absolute top-3 left-3 bg-success text-white border-0'>
              ✓ Verificado
            </Badge>
          )}
        </div>

        <div className='p-4'>
          <h3 className='font-semibold text-foreground group-hover:text-accent transition-colors line-clamp-2 mb-2'>
            {product.title}
          </h3>

          <div className='text-2xl font-bold text-accent mb-3'>{price}</div>

          <div className='flex items-center gap-1 text-xs text-muted-foreground mb-3'>
            <MapPin className='h-3 w-3' />
            <span className='line-clamp-1'>{product.location}</span>
          </div>

          <div className='flex items-center justify-between pt-3 border-t border-border'>
            <div className='flex items-center gap-2'>
              <div className='h-6 w-6 rounded-full bg-accent/20'></div>
              <span className='text-xs font-medium text-foreground line-clamp-1'>
                {userName}
              </span>
            </div>
            {rating > 0 && (
              <div className='flex items-center gap-1'>
                <Star className='h-3 w-3 fill-orangermy text-orangermy' />
                <span className='text-xs font-semibold text-foreground'>
                  {rating.toFixed(1)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
