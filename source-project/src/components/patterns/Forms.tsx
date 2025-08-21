'use client'

import React from 'react'
import { Button } from '@/components/common/Button'

interface FormsProps {
  variant?: 'good' | 'bad'
}

export const FormsPattern: React.FC<FormsProps> = ({ variant = 'good' }) => {
  if (variant === 'bad') {
    return (
      <form className="space-y-4">
        {/* Missing labels and fieldset */}
        <input type="text" placeholder="Name" className="border p-2 w-full" />
        <input type="email" placeholder="Email" className="border p-2 w-full" />
        <Button type="submit">Submit</Button>
      </form>
    )
  }

  return (
    <form className="space-y-4" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="sr-only">Contact form</h2>
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-1">Name <span aria-hidden className="text-red-600">*</span></label>
        <input id="name" name="name" required className="border p-2 w-full" />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">Email <span aria-hidden className="text-red-600">*</span></label>
        <input id="email" type="email" name="email" required className="border p-2 w-full" />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-1">Message</label>
        <textarea id="message" name="message" className="border p-2 w-full" rows={4}></textarea>
      </div>
      <Button type="submit">Submit</Button>
    </form>
  )
} 