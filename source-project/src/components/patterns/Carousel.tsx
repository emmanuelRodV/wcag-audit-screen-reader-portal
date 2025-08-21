'use client'

import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/common/Button'
import { cn } from '@/utils/cn'

interface CarouselProps { variant?: 'good' | 'bad' }

export const CarouselPattern: React.FC<CarouselProps> = ({ variant = 'good' }) => {
  const [index, setIndex] = React.useState(0)
  const images = [
    { src: 'https://picsum.photos/id/1018/400/200', alt: 'A lush green field bordered by trees' },
    { src: 'https://picsum.photos/id/1025/400/200', alt: 'A small dog wrapped in a blanket' },
    { src: 'https://picsum.photos/id/1039/400/200', alt: 'A cascading waterfall in a forest' }
  ] as const

  const next = () => setIndex((i) => (i + 1) % images.length)
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length)

  // auto-rotation only when variant is "bad"
  React.useEffect(() => {
    if (variant !== 'bad') return
    const id = setInterval(() => {
      setIndex(i => (i + 1) % images.length)
    }, 2000)
    return () => clearInterval(id)
  }, [variant, images.length])

  if (variant === 'bad') {
    return <img src={images[index].src} alt="" />
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') prev()
  }

  return (
    <div
      className="w-full max-w-md mx-auto"
      role="region"
      aria-roledescription="carousel"
      aria-label="Image Carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="relative">
        <Image
          src={images[index].src}
          alt={`${images[index].alt} (Slide ${index + 1} of ${images.length})`}
          width={400}
          height={200}
          className="rounded"
          priority
        />
        <div className="flex justify-between mt-2">
          <Button size="sm" onClick={prev} aria-label="Previous slide">Prev</Button>
          <Button size="sm" onClick={next} aria-label="Next slide">Next</Button>
        </div>
        {/* Slide indicators */}
        <div className="flex justify-center mt-3 space-x-2" aria-label="Slide indicators">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-pressed={index === i}
              className={cn('w-3 h-3 rounded-full', index === i ? 'bg-blue-600' : 'bg-gray-300')}
            />
          ))}
        </div>
        {/* Live region for screen readers */}
        <p aria-live="polite" className="sr-only">
          {images[index].alt} — slide {index + 1} of {images.length}
        </p>
      </div>
    </div>
  )
} 