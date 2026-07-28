import {
  Trophy,
  Users,
  Shield,
  Target,
  MapPin,
  Crown
} from 'lucide-react'

export const categories = [
  {
    id: 'pickup',
    label: 'Pickup Games',
    icon: Users,
    color: 'from-blue-500/20 to-blue-600/20'
  },
  {
    id: 'tournaments',
    label: 'Tournaments',
    icon: Trophy,
    color: 'from-yellow-500/20 to-yellow-600/20'
  },
  {
    id: 'leagues',
    label: 'Leagues',
    icon: Shield,
    color: 'from-purple-500/20 to-purple-600/20'
  },
  {
    id: 'training',
    label: 'Training',
    icon: Target,
    color: 'from-orange-500/20 to-orange-600/20'
  },
  {
    id: 'fields',
    label: 'Field Rentals',
    icon: MapPin,
    color: 'from-pink-500/20 to-pink-600/20'
  },
  {
    id: 'host',
    label: 'Become Host',
    icon: Crown,
    color: 'from-emerald-500/20 to-emerald-600/20'
  }
]
