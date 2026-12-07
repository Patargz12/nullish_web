import { createFileRoute } from '@tanstack/react-router'

import { Hero } from '../components/sections/Hero'
import { About } from '../components/sections/About'
import { Products } from '../components/sections/Products'
import { Faq } from '../components/sections/Faq'
import { UploaderNote } from '../components/sections/UploaderNote'
import { Contact } from '../components/sections/Contact'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Products />
      <Faq />
      <UploaderNote />
      <Contact />
    </>
  )
}
