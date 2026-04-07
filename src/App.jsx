import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import FeaturesSection from './sections/FeaturesSection'
import BeforeAfterSection from './sections/BeforeAfterSection'
import CTASection from './sections/CTASection'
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

const heroImage = pickImage(['garage']) ?? pickImage(['hero']) ?? null
const scrubberImage = pickImage(['scrubber']) ?? pickImage(['machine']) ?? null
const beforeImage = pickImage(['before']) ?? pickImage(['inainte']) ?? null
const afterImage = pickImage(['after']) ?? pickImage(['dupa']) ?? null

function App() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <HeroSection heroImage={heroImage} scrubberImage={scrubberImage} />
        <FeaturesSection />
        <BeforeAfterSection beforeImage={beforeImage} afterImage={afterImage} />
        <CTASection />
      </main>
      <FooterSection />
    </div>
  )
}

export default App
