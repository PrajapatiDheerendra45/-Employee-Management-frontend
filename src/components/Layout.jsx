import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import HamburgerMenu from './HamburgerMenu'
import TopNav from './TopNav'

function Layout({ children }) {
  const { token } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  if (!token) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav onMenuClick={() => setIsMenuOpen(!isMenuOpen)} />
      <div className="flex pt-16">
        <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        <main className="flex-1 p-6 lg:ml-64">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout

