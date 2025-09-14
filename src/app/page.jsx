import React from 'react'
import HeroSection from '@/components/Home/HeroSection'
import RecentlyAdded from '@/components/Home/RecentlyAdded'
import FeaturedProduct from '@/components/Home/FeaturedProduct'
import Loading from './loading'

export default function Home() {
  return (
    <div>
      
      <HeroSection/>
      <FeaturedProduct/>
      <RecentlyAdded/>
      
    </div>
  )
}
