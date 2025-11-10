import { useState } from 'react'
import {
  FileArchive,
  FileSpreadsheet,
  FileText,
  Link2,
  FileEdit,
  FileType,
  File,
  Table,
} from 'lucide-react'

type SidePanelTab = 'smartFill' | 'reference'

interface DataTypeOption {
  id: string
  label: string
}

type DataSourceType = 'pdf' | 'docx' | 'xlsx' | 'zip' | 'table'

interface DataSourceItem {
  id: string
  name: string
  type: DataSourceType
}

interface ReferenceItem {
  id: string
  title: string
  source: string
  updatedAt: string
  type: DataSourceType
}

const DATA_TYPE_OPTIONS: DataTypeOption[] = [
  { id: 'company', label: '企业基本信息' },
  { id: 'resume', label: '候选人简历信息' },
  { id: 'finance', label: '财务与发票信息' },
]

const DATA_SOURCES: DataSourceItem[] = [
  { id: 'spec-pdf', name: '招标文件-技术规格书.pdf', type: 'pdf' },
  { id: 'commerce-doc', name: '招标文件-商务条款.docx', type: 'docx' },
  { id: 'solution-doc', name: '招标文件-技术方案.docx', type: 'docx' },
  { id: 'template-doc', name: '投标文件-自动填表模板.docx', type: 'docx' },
  { id: 'credential-pdf', name: '附件-公司资质证书.pdf', type: 'pdf' },
  { id: 'clause-pdf', name: '投标文件-商务条款.pdf', type: 'pdf' },
  { id: 'material-doc', name: '投标文件-资格材料.docx', type: 'docx' },
  { id: 'demo-pdf', name: '投标文件-智能填表示例.pdf', type: 'pdf' },
  { id: 'evidence-zip', name: '附件-项目业绩证明.zip', type: 'zip' },
  { id: 'customer-table', name: 'DB表-客户基本信息表', type: 'table' },
  { id: 'order-table', name: 'DB表-合同订单明细', type: 'table' },
  { id: 'finance-table', name: 'DB表-财务发票记录', type: 'table' },
]

const REFERENCE_ITEMS: ReferenceItem[] = [
  {
    id: 'ref-1',
    title: 'AI 招标智能填表示例节选',
    source: '招标文件-智能填表示例.pdf',
    updatedAt: '2025-08-16 14:30',
    type: 'pdf',
  },
  {
    id: 'ref-2',
    title: '企业资质及认证信息',
    source: '附件-公司资质证书.pdf',
    updatedAt: '2025-08-12 19:04',
    type: 'pdf',
  },
  {
    id: 'ref-3',
    title: '商务条款重点说明',
    source: '招标文件-商务条款.docx',
    updatedAt: '2025-08-11 09:55',
    type: 'docx',
  },
]

/**
 * 根据文件类型渲染对应的图标。
 *
 * @param fileType 文件类型
 * @returns JSX 元素
 */
function renderFileIcon(fileType: DataSourceType) {
  switch (fileType) {
    case 'pdf':
      return <FileType className="h-4 w-4 text-red-500" aria-hidden="true" />
    case 'docx':
      return <FileEdit className="h-4 w-4 text-blue-500" aria-hidden="true" />
    case 'xlsx':
      return (
        <FileSpreadsheet className="h-4 w-4 text-green-500" aria-hidden="true" />
      )
    case 'zip':
      return <FileArchive className="h-4 w-4 text-amber-500" aria-hidden="true" />
    case 'table':
      return (
        <Table className="h-4 w-4 text-purple-500" aria-hidden="true" />
      )
    default:
      return <File className="h-4 w-4 text-gray-400" aria-hidden="true" />
  }
}

/**
 * 根据文件类型返回 Lucide 图标组件。
 *
 * @param fileType 文件类型
 * @returns JSX 元素
 */
function getReferenceIcon(fileType: DataSourceType) {
  switch (fileType) {
    case 'pdf':
      return <FileText className="h-4 w-4 text-red-500" aria-hidden="true" />
    case 'docx':
      return <FileEdit className="h-4 w-4 text-blue-500" aria-hidden="true" />
    case 'xlsx':
      return (
        <FileSpreadsheet className="h-4 w-4 text-green-500" aria-hidden="true" />
      )
    case 'zip':
      return <FileArchive className="h-4 w-4 text-amber-500" aria-hidden="true" />
    default:
      return <FileText className="h-4 w-4 text-gray-400" aria-hidden="true" />
  }
}

/**
 * 右侧功能栏组件，包含“智能填表”和“引用来源”两个标签页。
 *
 * @returns JSX 元素
 */
function SidePanel() {
  const [activeTab, setActiveTab] = useState<SidePanelTab>('smartFill')
  const [selectedDataTypes, setSelectedDataTypes] = useState<string[]>(
    DATA_TYPE_OPTIONS.map((option) => option.id)
  )
  const [selectedSources, setSelectedSources] = useState<string[]>(
    DATA_SOURCES.map((item) => item.id)
  )

  const selectedCount = selectedSources.length
  const isAllSelected = selectedCount === DATA_SOURCES.length

  /**
   * 切换单个数据源的勾选状态。
   *
   * @param sourceId 数据源 ID
   */
  const toggleSource = (sourceId: string) => {
    setSelectedSources((prev) =>
      prev.includes(sourceId)
        ? prev.filter((id) => id !== sourceId)
        : [...prev, sourceId]
    )
  }

  /**
   * 切换所有数据源的勾选状态。
   */
  const toggleSelectAll = () => {
    setSelectedSources(isAllSelected ? [] : DATA_SOURCES.map((item) => item.id))
  }

  return (
    <aside className="flex h-full flex-col">
      <div className="flex border-b border-gray-200">
        {[
          { id: 'smartFill', label: '智能填表' },
          { id: 'reference', label: '引用来源' },
        ].map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as SidePanelTab)}
              className={`flex-1 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-blue-500'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'smartFill' ? (
          <div className="flex h-full flex-col">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700">选择数据类型</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {DATA_TYPE_OPTIONS.map((option) => {
                    const isActive = selectedDataTypes.includes(option.id)
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() =>
                          setSelectedDataTypes((prev) =>
                            prev.includes(option.id)
                              ? prev.filter((id) => id !== option.id)
                              : [...prev, option.id]
                          )
                        }
                        className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                          isActive
                            ? 'border-blue-500 bg-blue-50 text-blue-600'
                            : 'border-gray-200 text-gray-600 hover:border-blue-200 hover:text-blue-600'
                        }`}
                      >
                        {option.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-700">选择数据来源</p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center rounded border border-blue-500 bg-blue-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-600 transition-colors"
                    >
                      添加已有数据
                    </button>
                    <button
                      type="button"
                      className="inline-flex items-center justify-center rounded border border-blue-500 px-3 py-1.5 text-xs font-medium text-blue-500 hover:bg-blue-50 transition-colors"
                    >
                      接入新数据
                    </button>
                  </div>
                </div>
                <div className="rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between border-b border-gray-200 px-4 py-2">
                    <label className="flex items-center gap-2 text-sm text-gray-600">
                      <input
                        type="checkbox"
                        checked={isAllSelected}
                        onChange={toggleSelectAll}
                        className="h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                      />
                      全选
                    </label>
                    <span className="text-xs font-medium text-blue-500">
                      已选 {selectedCount} 个数据源
                    </span>
                  </div>
                  <ul className="max-h-96 overflow-y-auto py-2">
                    {DATA_SOURCES.map((item) => {
                      const checked = selectedSources.includes(item.id)
                      return (
                        <li
                          key={item.id}
                          className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-blue-50"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSource(item.id)}
                            className="h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                          />
                          {renderFileIcon(item.type)}
                          <span className="truncate">{item.name}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-auto space-y-3 pt-6">
              <button
                type="button"
                className="w-full rounded-lg bg-blue-500 py-2.5 text-sm font-medium text-white hover:bg-blue-600 transition-colors"
              >
                开始智能填表
              </button>
              
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm font-medium text-gray-700">引用来源</p>
            <ul className="space-y-3">
              {REFERENCE_ITEMS.map((item) => (
                <li
                  key={item.id}
                  className="rounded-lg border border-gray-200 px-4 py-3 shadow-sm hover:border-blue-200 hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-2 text-sm font-medium text-gray-800">
                    {getReferenceIcon(item.type)}
                    <span className="truncate">{item.title}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                    <Link2 className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    <span className="truncate">{item.source}</span>
                  </div>
                  <p className="mt-1 text-xs text-gray-400">
                    更新于 {item.updatedAt}
                  </p>
                </li>
              ))}
            </ul>
            <p className="text-xs text-gray-400">
              引用来源将同步展示在生成的文档中，确保数据可追溯。
            </p>
          </div>
        )}
      </div>
    </aside>
  )
}

export default SidePanel

