'use client'

import React from 'react'
import { Accordion } from '@/components/patterns/Accordion'
import { Toggle } from '@/components/common/Toggle'
import { useViewMode } from '@/context/A11yContext'
import { getWCAGCriteriaForPattern, getWCAGViolationsForPattern, getWCAGRecommendationsForPattern } from '@/utils/wcag'

export default function AccordionPage() {
  const { viewMode, setViewMode } = useViewMode()
  const wcag = getWCAGCriteriaForPattern('accordion')
  const violations = getWCAGViolationsForPattern('accordion')
  const recs = getWCAGRecommendationsForPattern('accordion')

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Accordion Pattern</h1>
      <Toggle label="Show Bad Example" checked={viewMode === 'bad'} onChange={(c)=>setViewMode(c?'bad':'good')} variant="switch" />
      <Accordion variant={viewMode} />
      <section>
        <h2 className="text-xl font-semibold mb-2">WCAG Success Criteria</h2>
        <ul className="space-y-2">
          {wcag.map(c=> (<li key={c.id}>{c.id} - {c.name} (Level {c.level})</li>))}
        </ul>
      </section>
      <section className="grid md:grid-cols-2 gap-4">
        <div>
          <h3 className="font-semibold mb-2">Common Violations</h3>
          <ul className="list-disc list-inside text-red-600">
            {violations.map(v=> <li key={v}>{v}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Recommendations</h3>
          <ul className="list-disc list-inside text-green-600">
            {recs.map(r=> <li key={r}>{r}</li>)}
          </ul>
        </div>
      </section>
    </div>
  )
} 