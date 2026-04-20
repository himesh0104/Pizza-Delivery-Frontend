import HeroSection from '../sections/HeroSection'
import StorySection from '../sections/StorySection'
import MenuSection from '../sections/MenuSection'
import SignatureDish from '../sections/SignatureDish'
import ExperienceSection from '../sections/ExperienceSection'
import GallerySection from '../sections/GallerySection'

export default function HomePage({ onAddToCart }) {
  return (
    <>
      <HeroSection />
      <StorySection />
      <SignatureDish />
      <MenuSection onAddToCart={onAddToCart} />
      <ExperienceSection />
      <GallerySection />
    </>
  )
}
