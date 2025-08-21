'use client'

import React from 'react'
import { NavigationMenuPattern } from '@/components/patterns/NavigationMenu'
import { Toggle } from '@/components/common/Toggle'
import { useViewMode } from '@/context/A11yContext'

export default function NavigationPage(){
 const {viewMode,setViewMode}=useViewMode()
 return (
  <div className="max-w-lg mx-auto p-6 space-y-4">
   <h1 className="text-3xl font-bold">Navigation Menu Pattern</h1>
   <Toggle label="Show Bad Example" checked={viewMode==='bad'} onChange={c=>setViewMode(c?'bad':'good')} variant="switch" />
   <NavigationMenuPattern variant={viewMode} />
   <section className="space-y-3">
    <h2 className="text-xl font-semibold">What makes this navigation accessible?</h2>
    <ul className="list-disc ml-6">
      <li>Wrapped in a semantic <code>&lt;nav&gt;</code> landmark with <code>aria-label</code> so assistive technologies announce it and users can jump to it quickly.</li>
      <li>Includes a keyboard-accessible “Skip to content” link that becomes visible on focus, letting keyboard and screen-reader users bypass repeated navigation links.</li>
      <li>Navigation items are organised in an unordered list for correct structural semantics.</li>
      <li>Visible focus indicators and hover styles help users who rely on vision or focus order.</li>
    </ul>
    <h2 className="text-xl font-semibold">Common problems in the bad example</h2>
    <ul className="list-disc ml-6">
      <li>No landmark – screen-reader users can’t quickly locate the navigation region.</li>
      <li>No skip link – keyboard users must tab through every link on every page.</li>
      <li>No focus styles – it’s hard to tell which link is currently active via keyboard.</li>
    </ul>
   </section>
  </div>
 )
} 