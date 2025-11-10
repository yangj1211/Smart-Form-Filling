import { useState } from 'react'
import Sidebar from './Sidebar'
import MainContent from './MainContent'
import SidePanel from './SidePanel'

type MenuItem = 'upload' | 'fill'

function Layout() {
  const [activeMenu, setActiveMenu] = useState<MenuItem>('upload')
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false)
  const [editingDocumentId, setEditingDocumentId] = useState<string | null>(null)

  const handleMenuChange = (menu: MenuItem) => {
    setActiveMenu(menu)
    if (menu === 'fill') {
      setEditingDocumentId(null)
      setIsSidePanelOpen(false)
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeMenu={activeMenu} onMenuChange={handleMenuChange} />
      <MainContent
        activeMenu={activeMenu}
        onDocumentOpen={(docId) => {
          setEditingDocumentId(docId)
          setIsSidePanelOpen(true)
        }}
        onDocumentClose={() => {
          setEditingDocumentId(null)
          setIsSidePanelOpen(false)
        }}
      />
      {isSidePanelOpen && editingDocumentId ? (
        <div className="w-[360px] border-l border-gray-200 bg-white shadow-lg">
          <SidePanel />
        </div>
      ) : null}
    </div>
  )
}

export default Layout

