import { Outlet } from 'react-router-dom'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function PublicLayout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[200] rounded-full bg-saffron-500 px-5 py-3 font-semibold text-night-950 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
