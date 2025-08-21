'use client'

import React from 'react'
import { CarouselPattern } from '@/components/patterns/Carousel'
import { Toggle } from '@/components/common/Toggle'
import { useViewMode } from '@/context/A11yContext'

export default function CarouselPage(){
 const {viewMode,setViewMode}=useViewMode()
 return (
   <div className="max-w-lg mx-auto p-6 space-y-4">
     <h1 className="text-3xl font-bold">Carousel Pattern</h1>
     <Toggle label="Show Bad Example" checked={viewMode==='bad'} onChange={c=>setViewMode(c?'bad':'good')} variant="switch" />
     <CarouselPattern variant={viewMode} />
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">Accessible carousel features</h2>
      <ul className="list-disc ml-6">
        <li>Manual controls (Prev/Next buttons) with descriptive <code>aria-label</code> attributes.</li>
        <li>Descriptive <code>alt</code> text including slide position (e.g., “Slide 2 of 3”).</li>
        <li>Slide changes announced in a live region (<code>aria-live=&quot;polite&quot;</code>).</li>
        <li>Arrow-key navigation (Left/Right) and focusable carousel region.</li>
        <li>Dot indicators show progress and allow direct navigation.</li>
      </ul>
      <h2 className="text-xl font-semibold">Issues in the bad example</h2>
      <ul className="list-disc ml-6">
        <li>Auto-rotates every 2 seconds, giving users no control.</li>
        <li>No controls or indicators to navigate or pause.</li>
        <li>Missing <code>alt</code> text so images are silent to screen readers.</li>
        <li>No announcement of slide changes – context is lost.</li>
      </ul>
    </section>
   </div>
 )
} 