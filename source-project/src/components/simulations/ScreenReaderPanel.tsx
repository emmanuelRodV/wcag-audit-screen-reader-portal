'use client'

import React, { useState, useEffect } from 'react'
import { cn } from '@/utils/cn'
import { Button } from '@/components/common/Button'
import { Toggle } from '@/components/common/Toggle'
import { useSpeechSimulation } from '@/context/A11yContext'
import { speechSimulator } from '@/utils/speech'

interface ScreenReaderPanelProps {
  className?: string
}

export const ScreenReaderPanel: React.FC<ScreenReaderPanelProps> = ({ className }) => {
  const { speechEnabled, setSpeechEnabled, speechRate, setSpeechRate } = useSpeechSimulation()
  const [output, setOutput] = useState<string[]>([])

  useEffect(() => {
    if (speechEnabled) {
      speechSimulator.enable()
    } else {
      speechSimulator.disable()
    }
  }, [speechEnabled])

  const handleClearOutput = () => {
    setOutput([])
  }

  const handleTestSpeech = () => {
    const testText = "This is a test of the screen reader simulation"
    setOutput(prev => [...prev, `${new Date().toLocaleTimeString()}: ${testText}`])
    speechSimulator.speak(testText, { rate: speechRate })
  }

  return (
    <div className={cn('bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4', className)}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Screen Reader Simulation</h2>
        <Toggle
          label="Enable Speech"
          checked={speechEnabled}
          onChange={setSpeechEnabled}
          variant="switch"
        />
      </div>

      {speechEnabled && (
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">
            Speech Rate: {speechRate}x
          </label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={speechRate}
            onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      )}

      <div className="mb-4">
        <h3 className="text-md font-medium mb-2">Screen Reader Output</h3>
        <div className="h-32 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-600 rounded p-3 overflow-y-auto font-mono text-sm">
          {output.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400">
              No output yet. Test the speech synthesis.
            </p>
          ) : (
            output.map((line, index) => (
              <div key={index} className="mb-1">{line}</div>
            ))
          )}
        </div>
        <div className="mt-2 flex space-x-2">
          <Button variant="secondary" size="sm" onClick={handleTestSpeech}>
            Test Speech
          </Button>
          <Button variant="secondary" size="sm" onClick={handleClearOutput}>
            Clear Output
          </Button>
        </div>
      </div>
    </div>
  )
} 