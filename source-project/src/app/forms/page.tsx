'use client'

import React from 'react'
import { FormsPattern } from '@/components/patterns/Forms'
import { Toggle } from '@/components/common/Toggle'
import { useViewMode } from '@/context/A11yContext'
import { getWCAGCriteriaForPattern,getWCAGViolationsForPattern,getWCAGRecommendationsForPattern } from '@/utils/wcag'

export default function FormsPage(){
 const {viewMode,setViewMode}=useViewMode()
 const wcag=getWCAGCriteriaForPattern('forms')
 const violations=getWCAGViolationsForPattern('forms')
 const recs=getWCAGRecommendationsForPattern('forms')
 return (
   <div className="max-w-5xl mx-auto p-6 space-y-6">
     <h1 className="text-3xl font-bold">Forms Pattern</h1>
     <Toggle label="Show Bad Example" checked={viewMode==='bad'} onChange={c=>setViewMode(c?'bad':'good')} variant="switch" />
     <FormsPattern variant={viewMode} />
     <section className="space-y-3">
      <h2 className="text-xl font-semibold">Why the accessible version is better</h2>
      <ul className="list-disc ml-6">
        <li>Each input has a corresponding <code>&lt;label&gt;</code> linked via <code>htmlFor</code>, so screen readers announce purpose.</li>
        <li>Required fields use the <code>required</code> attribute, letting browsers and assistive tech convey necessity.</li>
        <li>Form is given an off-screen heading via <code>aria-labelledby</code> so its purpose is announced.</li>
        <li>Meaningful error messaging can be added inside a live region (<code>role=&quot;alert&quot;</code>) for inline validation.</li>
      </ul>
      <h2 className="text-xl font-semibold">Problems with the bad example</h2>
      <ul className="list-disc ml-6">
        <li>Relies on placeholders instead of labels – placeholders disappear on entry and aren’t announced by all screen readers.</li>
        <li>No grouping or instructions, making purpose unclear.</li>
        <li>Missing <code>required</code> attribute – users may submit incomplete data unknowingly.</li>
      </ul>
    </section>
     <section><h2 className="text-xl font-semibold">WCAG Success Criteria</h2><ul>{wcag.map(c=><li key={c.id}>{c.id} - {c.name}</li>)}</ul></section>
     <section className="grid md:grid-cols-2 gap-4"><div><h3 className="font-semibold">Violations</h3><ul className="list-disc ml-4">{violations.map(v=><li key={v}>{v}</li>)}</ul></div><div><h3 className="font-semibold">Recommendations</h3><ul className="list-disc ml-4">{recs.map(r=><li key={r}>{r}</li>)}</ul></div></section>
   </div>
 )
} 