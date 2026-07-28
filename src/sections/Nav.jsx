import { useState } from 'react'
import { Menu, X, MapPin, Bell, Search, MessageSquare, User } from 'lucide-react'
import Button from '../components/ui/Button'
import GlassCard from '../components/ui/GlassCard'
import Container from '../components/layout/Container'
import clsx from 'clsx'

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = ['Home', 'Games', 'Tournaments', 'Leagues', 'Fields', 'Community', 'How It Works']

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-navy-950/30 border-b border-white/5">
      <Container className="py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-brand-green flex items-center justify-center font-bold text-navy-950">
              ⚽
            </div>
            <span className="font-bold text-xl hidden sm:inline">SoccerHub</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-text-secondary hover:text-white transition-colors text-sm font-medium"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center gap-2 text-text-secondary hover:text-white text-sm">
              <MapPin size={18} />
              <span>Los Angeles</span>
            </button>

            <button className="p-2 hover:bg-navy-800/50 rounded-lg transition-colors">
              <Bell size={20} />
            </button>

            <button className="p-2 hover:bg-navy-800/50 rounded-lg transition-colors hidden sm:block">
              <Search size={20} />
            </button>

            <button className="p-2 hover:bg-navy-800/50 rounded-lg transition-colors hidden sm:block">
              <MessageSquare size={20} />
            </button>

            <button className="p-2 hover:bg-navy-800/50 rounded-lg transition-colors">
              <User size={20} />
            </button>

            <div className="hidden sm:flex gap-2">
              <Button variant="ghost" size="sm">Join</Button>
              <Button variant="primary" size="sm">Sign In</Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-navy-800/50 rounded-lg transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="mt-4 space-y-3 md:hidden">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="block px-3 py-2 rounded-lg text-text-secondary hover:text-white hover:bg-navy-800/30 transition-colors"
              >
                {item}
              </a>
            ))}
            <div className="pt-3 border-t border-white/10 flex gap-2">
              <Button variant="ghost" size="sm" className="flex-1">Join</Button>
              <Button variant="primary" size="sm" className="flex-1">Sign In</Button>
            </div>
          </div>
        )}
      </Container>
    </nav>
  )
}
