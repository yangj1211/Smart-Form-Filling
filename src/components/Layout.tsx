import { useState } from 'react'
import Sidebar from './Sidebar'
import MainContent from './MainContent'

type MenuItem = 'upload' | 'fill'

function Layout() {
  const [activeMenu, setActiveMenu] = useState<MenuItem>('upload')

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeMenu={activeMenu} onMenuChange={setActiveMenu} />
      <MainContent activeMenu={activeMenu} />
    </div>
  )
}

export default Layout

