import TopBars from './components/TopBars.jsx'
import Hero from './components/Hero.jsx'
import Featured from './components/Featured.jsx'
import Menu from './components/Menu.jsx'
import Guide from './components/Guide.jsx'
import Days from './components/Days.jsx'
import Access from './components/Access.jsx'
import Instagram from './components/Instagram.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <TopBars />
      <Hero />
      <main>
        <Featured />
        <Menu />
        <Guide />
        <Days />
        <Access />
        <Instagram />
      </main>
      <Footer />
    </>
  )
}
