'use client'

import React from 'react'
import { Disclosure } from '@headlessui/react'
import { cn } from '@/utils/cn'

interface AccordionProps {
  variant?: 'good' | 'bad'
}

export const Accordion: React.FC<AccordionProps> = ({ variant = 'good' }) => {
  if (variant === 'bad') {
    // Inaccessible accordion – no aria-expanded, no heading semantics
    return (
      <div className="space-y-2">
        <div className="border rounded">
          <div className="bg-gray-200 p-2 cursor-pointer">
            Section 1
          </div>
          <div className="p-2 hidden">Hidden content</div>
        </div>
        <div className="border rounded">
          <div className="bg-gray-200 p-2 cursor-pointer">Section 2</div>
          <div className="p-2 hidden">Hidden content</div>
        </div>
      </div>
    )
  }

  // Accessible accordion using Headless UI Disclosure
  return (
    <div className="w-full max-w-md mx-auto rounded-2xl bg-white dark:bg-gray-800 p-2 space-y-2">
      {[1, 2, 3].map((num) => (
        <Disclosure key={num} as="div" className="">
          {({ open }) => (
            <>
              <Disclosure.Button
                className={cn(
                  'flex w-full justify-between rounded-lg bg-blue-100 dark:bg-blue-900/40 px-4 py-2 text-left text-sm font-medium text-blue-900 dark:text-blue-100 hover:bg-blue-200 focus:outline-none focus-visible:ring focus-visible:ring-blue-500 focus-visible:ring-opacity-75'
                )}
              >
                <span>Section {num}</span>
                <span aria-hidden>{open ? '−' : '+'}</span>
              </Disclosure.Button>
              <Disclosure.Panel className="px-4 pt-4 pb-2 text-sm text-gray-700 dark:text-gray-300">
                Accessible accordion content for section {num}.
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      ))}
    </div>
  )
} 