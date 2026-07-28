import { useState } from 'react'
import Nav from './sections/Nav'
import Hero from './sections/Hero'
import QuickCategories from './sections/QuickCategories'
import FeaturedEvents from './sections/FeaturedEvents'
import UpcomingMatches from './sections/UpcomingMatches'
import StatsBand from './sections/StatsBand'
import AIRecommendations from './sections/AIRecommendations'
import InteractiveMap from './sections/InteractiveMap'
import CommunityFeed from './sections/CommunityFeed'
import Leaderboards from './sections/Leaderboards'
import TournamentSpotlight from './sections/TournamentSpotlight'
import ChatPreview from './sections/ChatPreview'
import FieldRentals from './sections/FieldRentals'
import MobileAppPromo from './sections/MobileAppPromo'
import SponsorsMarquee from './sections/SponsorsMarquee'
import Footer from './sections/Footer'

function App() {
  const [searchFilters, setSearchFilters] = useState(null)
  const [categoryFilter, setCategoryFilter] = useState(null)

  return (
    <div className="bg-navy-950 text-white min-h-screen">
      <Nav />
      <Hero onSearch={setSearchFilters} onCategoryFilter={setCategoryFilter} />
      <QuickCategories onCategorySelect={setCategoryFilter} />
      <FeaturedEvents searchFilters={searchFilters} categoryFilter={categoryFilter} />
      <UpcomingMatches />
      <StatsBand />
      <AIRecommendations />
      <InteractiveMap />
      <CommunityFeed />
      <Leaderboards />
      <TournamentSpotlight />
      <ChatPreview />
      <FieldRentals />
      <MobileAppPromo />
      <SponsorsMarquee />
      <Footer />
    </div>
  )
}

export default App
