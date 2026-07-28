import { useState } from 'react'
import clsx from 'clsx'

export default function Tabs({ tabs, defaultTab = 0 }) {
  const [activeTab, setActiveTab] = useState(defaultTab)

  return (
    <div>
      <div className="flex gap-2 border-b border-white/10 mb-6">
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTab(idx)}
            className={clsx(
              'px-4 py-3 font-medium text-sm transition-colors relative',
              activeTab === idx
                ? 'text-brand-green'
                : 'text-text-secondary hover:text-white'
            )}
          >
            {tab.label}
            {activeTab === idx && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-green" />
            )}
          </button>
        ))}
      </div>
      <div>{tabs[activeTab].content}</div>
    </div>
  )
}
