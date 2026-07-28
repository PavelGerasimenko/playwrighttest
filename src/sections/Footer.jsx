import { useState } from 'react'
import { Send, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'
import Container from '../components/layout/Container'
import Button from '../components/ui/Button'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <footer className="bg-navy-950 border-t border-white/10">
      <Container>
        {/* Main Footer */}
        <div className="py-16 md:py-20 grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand-green flex items-center justify-center text-navy-950 font-bold">
                ⚽
              </div>
              <span className="font-bold text-lg">SoccerHub</span>
            </div>
            <p className="text-text-secondary text-sm">
              Your game. Your community. Anywhere in the USA.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Find Games</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tournaments</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Leagues</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Field Rentals</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-navy-800/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-text-secondary focus:outline-none focus:border-brand-green/50 transition-colors"
                  required
                />
                <Button variant="primary" size="sm" type="submit">
                  <Send size={16} />
                </Button>
              </div>
              {subscribed && (
                <p className="text-brand-green text-xs font-semibold">
                  Subscribed! Check your email.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-secondary text-sm">
            © 2026 SoccerHub. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
              <button
                key={idx}
                className="p-2 hover:bg-navy-800/50 rounded-lg transition-colors"
              >
                <Icon size={18} className="text-text-secondary hover:text-brand-green" />
              </button>
            ))}
          </div>

          {/* Language/Region */}
          <div className="flex gap-4 text-text-secondary text-sm">
            <select className="bg-transparent border-0 focus:outline-none cursor-pointer hover:text-white transition-colors">
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
            <select className="bg-transparent border-0 focus:outline-none cursor-pointer hover:text-white transition-colors">
              <option>USA</option>
              <option>Canada</option>
              <option>Mexico</option>
            </select>
          </div>
        </div>
      </Container>
    </footer>
  )
}
