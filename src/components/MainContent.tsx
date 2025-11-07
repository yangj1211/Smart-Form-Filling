type MenuItem = 'upload' | 'fill'

interface MainContentProps {
  activeMenu: MenuItem
}

function MainContent({ activeMenu }: MainContentProps) {
  const getTitle = () => {
    switch (activeMenu) {
      case 'upload':
        return '上传文件'
      case 'fill':
        return '智能填表'
      default:
        return ''
    }
  }

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* 标题栏 */}
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-800">{getTitle()}</h2>
      </div>

      {/* 内容区域 - 初始为空白 */}
      <div className="flex-1 p-6">
        {/* 空白内容区域，后续可以在这里添加具体功能 */}
      </div>
    </div>
  )
}

export default MainContent

