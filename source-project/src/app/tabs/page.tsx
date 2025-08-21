'use client'

import React from 'react'
import { TabsPattern } from '@/components/patterns/TabsPattern'
import { Toggle } from '@/components/common/Toggle'
import { useViewMode } from '@/context/A11yContext'
import { getWCAGCriteriaForPattern, getWCAGViolationsForPattern, getWCAGRecommendationsForPattern } from '@/utils/wcag'

export default function TabsDemoPage(){
  const {viewMode,setViewMode}=useViewMode()
  const wcag=getWCAGCriteriaForPattern('tabs')
  const violations=getWCAGViolationsForPattern('tabs')
  const recs=getWCAGRecommendationsForPattern('tabs')
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Tabs Pattern</h1>
      <Toggle label="Show Bad Example" checked={viewMode==='bad'} onChange={c=>setViewMode(c?'bad':'good')} variant="switch" />
      <TabsPattern variant={viewMode} />
      <section>
        <h2 className="text-xl font-semibold mb-2">WCAG Success Criteria</h2>
        <ul>{wcag.map(c=><li key={c.id}>{c.id} - {c.name}</li>)}</ul>
      </section>
      <section className="grid md:grid-cols-2 gap-4">
        <div><h3 className="font-semibold">Violations</h3><ul className="list-disc ml-4">{violations.map(v=><li key={v}>{v}</li>)}</ul></div>
        <div><h3 className="font-semibold">Recommendations</h3><ul className="list-disc ml-4">{recs.map(r=><li key={r}>{r}</li>)}</ul></div>
      </section>
    </div>
  )
} 