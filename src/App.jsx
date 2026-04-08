import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import FeaturesSection from './sections/FeaturesSection'
import BeforeAfterSection from './sections/BeforeAfterSection'
import FooterSection from './sections/FooterSection'
import './App.css'

const imageModules = import.meta.glob('./assets/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const imageEntries = Object.entries(imageModules).map(([path, url]) => ({
  path: path.toLowerCase(),
  url,
}))

const pickImage = (keywords) =>
  imageEntries.find((entry) => keywords.every((keyword) => entry.path.includes(keyword)))?.url

const heroImage = imageModules['./assets/garage-hero.png'] ?? null
const beforeImage = pickImage(['before']) ?? pickImage(['inainte']) ?? null
const afterImage = pickImage(['after']) ?? pickImage(['dupa']) ?? null

function App() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <HeroSection heroImage={heroImage} />
        <FeaturesSection />
        <BeforeAfterSection beforeImage={beforeImage} afterImage={afterImage} />
      </main>
      <FooterSection />
    </div>
  )
}

export default App
