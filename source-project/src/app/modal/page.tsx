'use client'

import React, { useState } from 'react'
import { Modal } from '@/components/patterns/Modal'
import { Button } from '@/components/common/Button'
import { Toggle } from '@/components/common/Toggle'
import { useViewMode } from '@/context/A11yContext'
import { getWCAGCriteriaForPattern, getWCAGViolationsForPattern, getWCAGRecommendationsForPattern } from '@/utils/wcag'

export default function ModalPage() {
  const { viewMode, setViewMode } = useViewMode()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isBadModalOpen, setIsBadModalOpen] = useState(false)

  const wcagCriteria = getWCAGCriteriaForPattern('modal')
  const violations = getWCAGViolationsForPattern('modal')
  const recommendations = getWCAGRecommendationsForPattern('modal')

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Modal Dialog Pattern</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
          Learn about accessible modal dialogs with proper focus management, ARIA attributes, and keyboard navigation.
        </p>
        
        <div className="flex items-center space-x-4 mb-6">
          <Toggle
            label="Show Bad Example"
            checked={viewMode === 'bad'}
            onChange={(checked) => setViewMode(checked ? 'bad' : 'good')}
            variant="switch"
          />
          <span className="text-sm text-gray-500">
            {viewMode === 'good' ? '✅ Accessible Implementation' : '❌ Inaccessible Implementation'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Interactive Demo</h2>
          <div className="space-y-4">
            <Button
              variant="primary"
              onClick={() => viewMode === 'good' ? setIsModalOpen(true) : setIsBadModalOpen(true)}
            >
              {viewMode === 'good' ? 'Open Accessible Modal' : 'Open Inaccessible Modal'}
            </Button>
            
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h3 className="font-medium mb-2">Instructions:</h3>
              <ul className="text-sm space-y-1">
                <li>• Click the button to open the modal</li>
                <li>• Try navigating with Tab key</li>
                <li>• Press Escape to close</li>
                <li>• Notice focus management differences</li>
              </ul>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">WCAG Success Criteria</h2>
          <div className="space-y-3">
            {wcagCriteria.map((criterion) => (
              <div key={criterion.id} className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium">{criterion.id}: {criterion.name}</span>
                  <span className={`px-2 py-1 text-xs rounded ${
                    criterion.level === 'A' ? 'bg-green-100 text-green-800' :
                    criterion.level === 'AA' ? 'bg-blue-100 text-blue-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    Level {criterion.level}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {criterion.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Common Violations</h2>
          <ul className="space-y-2">
            {violations.map((violation, index) => (
              <li key={index} className="flex items-start">
                <span className="text-red-500 mr-2 mt-1">❌</span>
                <span className="text-sm">{violation}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Recommendations</h2>
          <ul className="space-y-2">
            {recommendations.map((recommendation, index) => (
              <li key={index} className="flex items-start">
                <span className="text-green-500 mr-2 mt-1">✅</span>
                <span className="text-sm">{recommendation}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Good Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Accessible Modal Example"
        variant="good"
      >
        <p className="mb-4">
          This is an accessible modal dialog. Notice how:
        </p>
        <ul className="list-disc list-inside space-y-2 mb-4">
          <li>Focus is trapped within the modal</li>
          <li>Escape key closes the modal</li>
          <li>Proper ARIA attributes are used</li>
          <li>Focus returns to the trigger button when closed</li>
        </ul>
        <p>
          Try navigating with Tab and Shift+Tab to experience the focus management.
        </p>
      </Modal>

      {/* Bad Modal */}
      <Modal
        isOpen={isBadModalOpen}
        onClose={() => setIsBadModalOpen(false)}
        title="Inaccessible Modal Example"
        variant="bad"
      >
        <p className="mb-4">
          This is an inaccessible modal dialog. Notice the problems:
        </p>
        <ul className="list-disc list-inside space-y-2 mb-4">
          <li>No focus management</li>
          <li>Missing ARIA attributes</li>
          <li>Poor keyboard support</li>
          <li>No screen reader announcements</li>
        </ul>
        <p>
          This demonstrates common accessibility issues in modal implementations.
        </p>
      </Modal>
    </div>
  )
} 