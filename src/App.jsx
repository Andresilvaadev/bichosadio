import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import TourFeature from './components/TourFeature.jsx'
import ServiceGrid from './components/ServiceGrid.jsx'
import ChannelList from './components/ChannelList.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="app">
      <Hero />
      <Marquee />
      <TourFeature />
      <main className="content">
        <ServiceGrid />
        <ChannelList />
      </main>
      <Footer />
    </div>
  )
}
