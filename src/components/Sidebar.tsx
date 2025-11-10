import { FileText, Database, User, Menu } from 'lucide-react'

type MenuItem = 'upload' | 'fill'

interface SidebarProps {
  activeMenu: MenuItem
  onMenuChange: (menu: MenuItem) => void
}

function Sidebar({ activeMenu, onMenuChange }: SidebarProps) {
  const menuItems = [
    {
      id: 'upload' as MenuItem,
      label: '智能填表',
      icon: FileText,
    },
    {
      id: 'fill' as MenuItem,
      label: '数据管理',
      icon: Database,
    },
  ]

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* 标题区域 */}
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-800">智能填表助手</h1>
      </div>

      {/* 导航菜单 */}
      <nav className="flex-1 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeMenu === item.id
          return (
            <button
              key={item.id}
              onClick={() => onMenuChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* 用户信息 */}
      <div className="p-4 border-t border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
            <User className="w-4 h-4 text-gray-600" />
          </div>
          <span className="text-sm text-gray-700">用户</span>
        </div>
        <button className="p-1 hover:bg-gray-100 rounded">
          <Menu className="w-4 h-4 text-gray-600" />
        </button>
      </div>
    </div>
  )
}

export default Sidebar

