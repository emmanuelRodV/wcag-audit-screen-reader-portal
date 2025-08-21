'use client'

import React from 'react'
import { cn } from '@/utils/cn'

interface ToggleProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label: string
  description?: string
  onChange?: (checked: boolean) => void
  variant?: 'default' | 'switch'
}

export const Toggle = React.forwardRef<HTMLInputElement, ToggleProps>(
  ({ 
    className, 
    label, 
    description, 
    onChange, 
    variant = 'default',
    id,
    ...props 
  }, ref) => {
    const inputId = id || `toggle-${Math.random().toString(36).substr(2, 9)}`
    const descriptionId = `${inputId}-description`

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(event.target.checked)
    }

    if (variant === 'switch') {
      return (
        <div className={cn('flex items-center', className)}>
          <button
            type="button"
            role="switch"
            aria-checked={props.checked}
            aria-labelledby={inputId}
            aria-describedby={description ? descriptionId : undefined}
            className={cn(
              'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
              props.checked ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'
            )}
            onClick={() => onChange?.(!props.checked)}
            disabled={props.disabled}
          >
            <span
              className={cn(
                'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                props.checked ? 'translate-x-6' : 'translate-x-1'
              )}
            />
          </button>
          <div className="ml-3">
            <label 
              id={inputId}
              className="text-sm font-medium text-gray-900 dark:text-gray-100 cursor-pointer"
              onClick={() => onChange?.(!props.checked)}
            >
              {label}
            </label>
            {description && (
              <p id={descriptionId} className="text-sm text-gray-500 dark:text-gray-400">
                {description}
              </p>
            )}
          </div>
        </div>
      )
    }

    return (
      <div className={cn('flex items-center', className)}>
        <input
          ref={ref}
          type="checkbox"
          id={inputId}
          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          onChange={handleChange}
          aria-describedby={description ? descriptionId : undefined}
          {...props}
        />
        <div className="ml-3">
          <label 
            htmlFor={inputId}
            className="text-sm font-medium text-gray-900 dark:text-gray-100 cursor-pointer"
          >
            {label}
          </label>
          {description && (
            <p id={descriptionId} className="text-sm text-gray-500 dark:text-gray-400">
              {description}
            </p>
          )}
        </div>
      </div>
    )
  }
)

Toggle.displayName = 'Toggle' 