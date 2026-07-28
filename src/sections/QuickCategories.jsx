import { useState } from 'react'
import Section from '../components/layout/Section'
import Container from '../components/layout/Container'
import { categories } from '../data/categories'
import clsx from 'clsx'

export default function QuickCategories({ onCategorySelect }) {
  const [selected, setSelected] = useState(null)

  const handleSelect = (categoryId) => {
    setSelected(categoryId)
    onCategorySelect?.(categoryId)
  }

  return (
    <Section tone="light">
      <Container>
        <h2 className="text-section font-bold mb-8 text-center">Explore by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => {
            const Icon = cat.icon
            return (
              <button
                key={cat.id}
                onClick={() => handleSelect(cat.id)}
                className={clsx(
                  'glass-card p-6 flex flex-col items-center justify-center gap-3 rounded-xl transition-all duration-200',
                  selected === cat.id && 'ring-2 ring-brand-green bg-brand-green/5'
                )}
              >
                <Icon className="w-8 h-8" color={selected === cat.id ? '#34C759' : '#FFFFFF'} />
                <span className="text-sm font-semibold text-center">{cat.label}</span>
              </button>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
