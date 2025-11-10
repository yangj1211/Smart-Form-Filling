import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Download, FileSpreadsheet, FileText, Pen, Trash2 } from 'lucide-react'

type MenuItem = 'upload' | 'fill'

type DocumentType = 'doc' | 'excel'

interface DocumentItem {
  id: string
  fileName: string
  type: DocumentType
  lastEdited: string
  size: string
}

interface MainContentProps {
  activeMenu: MenuItem
  onDocumentOpen: (docId: string) => void
  onDocumentClose: () => void
}

interface WordEditorProps {
  file: DocumentItem
}

interface ExcelEditorProps {
  file: DocumentItem
}

type ExcelGrid = string[][]

const documents: DocumentItem[] = [
  {
    id: '1',
    fileName: 'XX项目申报表.docx',
    type: 'doc',
    lastEdited: '09-21 20:38',
    size: '126 KB',
  },
  {
    id: '2',
    fileName: '候选人信息表.xlsx',
    type: 'excel',
    lastEdited: '09-12 14:05',
    size: '42.7 KB',
  },
  {
    id: '3',
    fileName: '发票数据整理表.xlsx',
    type: 'excel',
    lastEdited: '09-03 09:18',
    size: '198 KB',
  },
  {
    id: '4',
    fileName: '企业基本信息表.docx',
    type: 'doc',
    lastEdited: '08-29 16:42',
    size: '89 KB',
  },
  {
    id: '5',
    fileName: '客户需求调研表.xlsx',
    type: 'excel',
    lastEdited: '08-21 10:11',
    size: '312 KB',
  },
  {
    id: '6',
    fileName: '智能体部署评估报告.docx',
    type: 'doc',
    lastEdited: '08-09 18:07',
    size: '1.2 MB',
  },
  {
    id: '7',
    fileName: '会议纪要统计表.xlsx',
    type: 'excel',
    lastEdited: '07-30 12:31',
    size: '76.5 KB',
  },
  {
    id: '8',
    fileName: '供应商资质审核表.docx',
    type: 'doc',
    lastEdited: '07-18 08:56',
    size: '54 KB',
  },
  {
    id: '9',
    fileName: '产品功能验收清单.xlsx',
    type: 'excel',
    lastEdited: '07-04 23:29',
    size: '417 KB',
  },
  {
    id: '10',
    fileName: '风险问题反馈表.docx',
    type: 'doc',
    lastEdited: '06-28 15:17',
    size: '96 KB',
  },
  {
    id: '11',
    fileName: '市场活动投放计划表.xlsx',
    type: 'excel',
    lastEdited: '06-16 15:06',
    size: '235 KB',
  },
  {
    id: '12',
    fileName: '培训签到记录表.docx',
    type: 'doc',
    lastEdited: '06-14 01:13',
    size: '64 KB',
  },
  {
    id: '13',
    fileName: '项目里程碑追踪表.xlsx',
    type: 'excel',
    lastEdited: '04-14 15:50',
    size: '348 KB',
  },
  {
    id: '14',
    fileName: '年度预算审批表.docx',
    type: 'doc',
    lastEdited: '04-01 16:44',
    size: '112 KB',
  },
]

/**
 * 根据菜单标识返回标题。
 *
 * @param menu 菜单标识
 * @returns 对应标题
 */
const getTitle = (menu: MenuItem): string => {
  switch (menu) {
    case 'upload':
      return '智能填表'
    case 'fill':
      return '数据管理'
    default:
      return ''
  }
}

/**
 * 获取文件名（去除扩展名）。
 *
 * @param fileName 含扩展名的文件名
 * @returns 不含扩展名的文件名
 */
const getBaseName = (fileName: string): string =>
  fileName.replace(/\.(docx|xlsx)$/i, '')

/**
 * 创建 Word 模板 HTML 字符串。
 *
 * @param title 文档标题
 * @param summary 摘要信息
 * @param tableHeaders 表头名称
 * @param tableRows 表格示例内容
 * @returns HTML 字符串
 */
const createWordTemplate = (
  title: string,
  summary: string,
  tableHeaders: string[],
  tableRows: string[][]
): string => {
  const headerHtml = tableHeaders
    .map(
      (cell) =>
        `<th style="border:1px solid #CBD5F5;padding:8px;background:#EFF6FF;font-weight:600;text-align:left;">${cell}</th>`
    )
    .join('')
  const bodyHtml = tableRows
    .map((row) => {
      const cells = row
        .map(
          (cell) =>
            `<td style="border:1px solid #E2E8F0;padding:8px;">${cell}</td>`
        )
        .join('')
      return `<tr>${cells}</tr>`
    })
    .join('')

  return `
    <h1 style="font-size:24px;text-align:center;margin-bottom:24px;">${title}</h1>
    <p style="color:#475569;margin-bottom:16px;">${summary}</p>
    <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
      <thead>
        <tr>${headerHtml}</tr>
      </thead>
      <tbody>
        ${bodyHtml}
      </tbody>
    </table>
    <p style="color:#94A3B8;font-size:12px;">请继续补充更多内容，您可以在此处记录备注或审批意见。</p>
  `
}

/**
 * 依据文档名称提供 Word 编辑初始内容。
 *
 * @param fileName 含扩展名的文件名
 * @returns Word 模板 HTML
 */
const getWordTemplate = (fileName: string): string => {
  const baseName = getBaseName(fileName)

  switch (baseName) {
    case 'XX项目申报表':
      return createWordTemplate(
        baseName,
        '用于申报 XX 项目，请详细填写项目背景、立项依据、预算明细等信息。',
        ['项目名称', '负责人', '联系邮箱', '预算金额', '计划完成时间'],
        [
          ['XX 项目示例', '张三', 'zhangsan@example.com', '¥200,000', '2025-12-31'],
          ['——', '——', '——', '——', '——'],
        ]
      )
    case '企业基本信息表':
      return createWordTemplate(
        baseName,
        '用于整理企业主体基础资料，请确认工商信息、联系渠道及主营业务情况。',
        ['企业名称', '统一社会信用代码', '联系人', '联系电话', '主营业务'],
        [
          ['示例科技有限公司', '9131*********', '李四', '138-0000-0000', '智能硬件研发'],
          ['——', '——', '——', '——', '——'],
        ]
      )
    case '智能体部署评估报告':
      return createWordTemplate(
        baseName,
        '用于记录智能体部署评估结果，请补充环境配置、风险评估及资源需求。',
        ['模块', '评估项', '当前状态', '风险等级', '跟进负责人'],
        [
          ['接入层', '接口稳定性', '良好', '低', '王工'],
          ['算法层', '模型精度', '需优化', '中', '赵工'],
        ]
      )
    case '供应商资质审核表':
      return createWordTemplate(
        baseName,
        '适用于供应商准入审核，重点关注资质文件、履约能力及风险评估。',
        ['供应商名称', '资质证书', '有效期', '风险等级', '审核意见'],
        [
          ['杭州示例材料有限公司', 'ISO9001', '2026-05-01', '低', '推荐合作'],
          ['——', '——', '——', '——', '——'],
        ]
      )
    case '风险问题反馈表':
      return createWordTemplate(
        baseName,
        '用于收集项目风险与问题，请描述事件、影响及拟定的解决方案。',
        ['编号', '风险/问题描述', '影响范围', '解决方案', '责任人'],
        [
          ['R-202409-01', '合同评审流程耗时较长', '交付排期', '优化审批节点', '运营部'],
          ['——', '——', '——', '——', '——'],
        ]
      )
    case '培训签到记录表':
      return createWordTemplate(
        baseName,
        '记录培训活动的签到情况，可在下表补充参训人员与反馈。',
        ['姓名', '部门', '签到时间', '是否完成测验', '备注'],
        [
          ['韩梅', '产品部', '09:00', '是', '——'],
          ['刘强', '研发部', '09:02', '否', '需补考'],
        ]
      )
    case '年度预算审批表':
      return createWordTemplate(
        baseName,
        '用于提交年度预算审批，说明各项费用科目与资金需求。',
        ['费用科目', '预算金额', '用途说明', '责任部门', '审批意见'],
        [
          ['市场推广', '¥500,000', '品牌宣传与线下活动', '市场部', '待审批'],
          ['技术投入', '¥800,000', '云资源与模型训练', '研发部', '待审批'],
        ]
      )
    default:
      return createWordTemplate(
        baseName,
        '请补充文档相关说明与数据。',
        ['字段一', '字段二', '字段三', '字段四', '字段五'],
        [
          ['示例数据', '示例数据', '示例数据', '示例数据', '示例数据'],
          ['——', '——', '——', '——', '——'],
        ]
      )
  }
}

/**
 * 依据文档名称提供 Excel 初始网格数据。
 *
 * @param fileName 含扩展名的文件名
 * @returns 二维表格数据
 */
const getExcelTemplate = (fileName: string): ExcelGrid => {
  const baseName = getBaseName(fileName)

  switch (baseName) {
    case '候选人信息表':
      return [
        ['姓名', '应聘岗位', '联系方式', '到岗时间', '状态'],
        ['王一', '前端工程师', '138****0001', '2025-10-01', '面试中'],
        ['张二', '算法工程师', '138****0002', '2025-10-15', '待复试'],
        ['李三', '产品经理', '138****0003', '2025-11-01', '已录用'],
        ['——', '——', '——', '——', '——'],
      ]
    case '发票数据整理表':
      return [
        ['发票号码', '开票日期', '供应商', '金额(¥)', '税率', '报销状态'],
        ['FP20240901001', '2024-09-01', '杭州示例科技', '12,500.00', '13%', '已报销'],
        ['FP20240901018', '2024-09-03', '深圳示例网络', '8,320.00', '6%', '审核中'],
        ['FP20240901030', '2024-09-05', '上海示例数据', '5,700.00', '13%', '待报销'],
        ['——', '——', '——', '——', '——', '——'],
      ]
    case '客户需求调研表':
      return [
        ['客户名称', '需求类型', '预计签约额(¥)', '优先级', '跟进负责人', '计划上线'],
        ['华东能源集团', '智能填表解决方案', '600,000', '高', '张敏', '2025-Q1'],
        ['南方银行', '知识库整合', '450,000', '中', '赵磊', '2025-Q2'],
        ['示例制造', '工单自动化', '280,000', '中', '陈丽', '2024-Q4'],
        ['——', '——', '——', '——', '——', '——'],
      ]
    case '会议纪要统计表':
      return [
        ['会议主题', '会议时间', '主持人', '参会人数', '关键结论', '行动项'],
        ['智能体迭代评审', '2024-07-29 14:00', '王跃', '8', '确认版本节奏', '优化测试流程'],
        ['需求联调会', '2024-07-26 10:00', '刘霞', '12', '锁定需求清单', '提交技术评估'],
        ['客户季度汇报', '2024-07-20 16:00', '何帆', '6', '获得加购意向', '准备报价方案'],
        ['——', '——', '——', '——', '——', '——'],
      ]
    case '产品功能验收清单':
      return [
        ['模块', '功能项', '验收标准', '当前状态', '缺陷编号', '责任人'],
        ['填表引擎', '批量导入', '支持CSV导入', '通过', '-', '马工'],
        ['知识库', 'FAQ 智能推荐', '准确率≥85%', '待验证', 'BUG-309', '周工'],
        ['权限中心', '角色同步', '与IDaaS打通', '通过', '-', '徐工'],
        ['——', '——', '——', '——', '——', '——'],
      ]
    case '市场活动投放计划表':
      return [
        ['活动名称', '渠道', '投放周期', '预算(¥)', '负责人', '目标指标'],
        ['AI 峰会分会场', '线下会议', '2024-10-01~10-03', '200,000', '刘芸', '收集线索≥150'],
        ['行业白皮书发布', '内容营销', '2024-09-15~09-30', '80,000', '李琪', '下载量≥1000'],
        ['公众号广告', '信息流', '2024-09-20~10-20', '120,000', '赵亮', 'CTR≥5%'],
        ['——', '——', '——', '——', '——', '——'],
      ]
    case '项目里程碑追踪表':
      return [
        ['里程碑', '计划完成', '实际完成', '状态', '负责人', '备注'],
        ['项目立项', '2024-04-10', '2024-04-09', '完成', '项目办', ''],
        ['需求冻结', '2024-05-20', '2024-05-23', '完成', '产品部', '延后3天'],
        ['版本上线', '2024-08-01', '-', '进行中', '研发部', '正在回归测试'],
        ['——', '——', '——', '——', '——', '——'],
      ]
    default:
      return [
        ['字段一', '字段二', '字段三', '字段四'],
        ['示例值1', '示例值2', '示例值3', '示例值4'],
        ['——', '——', '——', '——'],
      ]
  }
}

/**
 * 渲染“我的文档”列表。
 *
 * @param onEdit 点击编辑回调
 * @returns 文档列表 JSX
 */
const renderDocumentList = (
  onEdit: (item: DocumentItem) => void
): JSX.Element => (
  <div className="bg-gray-50 border border-gray-200 rounded-xl overflow-hidden">
    <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.7fr)] px-6 py-3 bg-gray-100 text-sm font-medium text-gray-500">
      <span>名称</span>
      <span>最近编辑</span>
      <span>文档大小</span>
      <span>操作</span>
    </div>
    <ul className="divide-y divide-gray-200 bg-white">
      {documents.map((item) => (
        <li
          key={item.id}
          className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.7fr)] px-6 py-4 text-sm text-gray-700 hover:bg-blue-50 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border ${
                item.type === 'excel'
                  ? 'border-green-200 bg-green-50 text-green-600'
                  : 'border-blue-200 bg-blue-50 text-blue-600'
              }`}
            >
              {item.type === 'excel' ? (
                <FileSpreadsheet className="h-4 w-4" />
              ) : (
                <FileText className="h-4 w-4" />
              )}
            </span>
            <span className="truncate">{item.fileName}</span>
          </div>
          <span className="text-gray-500">{item.lastEdited}</span>
          <span className="text-gray-500">{item.size}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-gray-200 text-gray-500 hover:border-amber-200 hover:bg-amber-50 hover:text-amber-600 transition-colors"
              aria-label="编辑文档"
              onClick={() => onEdit(item)}
            >
              <Pen className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-gray-200 text-gray-500 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 transition-colors"
              aria-label="下载文档"
            >
              <Download className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-gray-200 text-gray-500 hover:border-red-200 hover:bg-red-50 hover:text-red-500 transition-colors"
              aria-label="删除文档"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </li>
      ))}
    </ul>
  </div>
)

/**
 * 根据当前菜单渲染内容区域。
 *
 * @param menu 菜单标识
 * @param onEdit 编辑回调
 * @returns 内容区域 JSX
 */
const renderContent = (
  menu: MenuItem,
  onEdit: (item: DocumentItem) => void
): JSX.Element => {
  if (menu === 'upload') {
    return renderDocumentList(onEdit)
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-gray-300 bg-gray-50 text-center text-gray-500">
      <div>
        <p className="text-lg font-medium text-gray-600">数据管理模块建设中</p>
        <p className="mt-1 text-sm text-gray-400">
          当前仅支持“智能填表”中的文档导入与创建功能。
        </p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded border border-blue-500 px-4 py-2 text-sm font-medium text-blue-500 hover:bg-blue-50 transition-colors"
        >
          敬请期待
        </button>
      </div>
    </div>
  )
}

function MainContent({
  activeMenu,
  onDocumentOpen,
  onDocumentClose,
}: MainContentProps) {
  const [editingDocument, setEditingDocument] = useState<DocumentItem | null>(
    null
  )

  const handleEdit = (item: DocumentItem) => {
    setEditingDocument(item)
    onDocumentOpen(item.id)
  }

  const handleBackToList = () => {
    setEditingDocument(null)
    onDocumentClose()
  }

  if (editingDocument) {
    const isWord = editingDocument.type === 'doc'

    return (
      <div className="flex-1 flex flex-col bg-white">
        <div className="border-b border-gray-200 bg-white px-6 py-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleBackToList}
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-gray-300 text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
              aria-label="返回列表"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <h2 className="text-lg font-semibold text-gray-800">
              {editingDocument.fileName}
            </h2>
          </div>
        </div>

        <div className="flex-1 overflow-hidden">
          {isWord ? (
            <WordEditor file={editingDocument} />
          ) : (
            <ExcelEditor file={editingDocument} />
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col bg-white">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-800">
          {getTitle(activeMenu)}
        </h2>
          {activeMenu === 'upload' ? (
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg border border-blue-500 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors"
              >
                导入
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-600 transition-colors"
              >
                创建
              </button>
            </div>
          ) : (
            <div className="h-10" />
          )}
      </div>

      <div className="flex-1 p-6">
        {renderContent(activeMenu, handleEdit)}
      </div>
    </div>
  )
}

/**
 * 内嵌 Word 编辑器组件。
 *
 * @param props 组件属性
 * @returns JSX
 */
function WordEditor({ file }: WordEditorProps) {
  const editorRef = useRef<HTMLDivElement | null>(null)
  const initialContent = useMemo(
    () => getWordTemplate(file.fileName),
    [file.fileName]
  )

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = initialContent
    }
  }, [initialContent])

  const applyFormat = (command: string) => {
    editorRef.current?.focus()
    document.execCommand(command)
  }

  const insertDivider = () => {
    editorRef.current?.focus()
    document.execCommand('insertHTML', false, '<hr />')
  }

  return (
    <div className="flex h-full flex-col">
      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-2 border-b border-gray-200 bg-white px-4 py-2 shadow-sm">
        <button
          type="button"
          className="rounded border border-gray-300 px-3 py-1 text-sm text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
          onClick={() => applyFormat('bold')}
        >
          加粗
        </button>
        <button
          type="button"
          className="rounded border border-gray-300 px-3 py-1 text-sm text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
          onClick={() => applyFormat('italic')}
        >
          斜体
        </button>
        <button
          type="button"
          className="rounded border border-gray-300 px-3 py-1 text-sm text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
          onClick={() => applyFormat('underline')}
        >
          下划线
        </button>
        <button
          type="button"
          className="rounded border border-gray-300 px-3 py-1 text-sm text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
          onClick={() => applyFormat('insertUnorderedList')}
        >
          列表
        </button>
        <button
          type="button"
          className="rounded border border-gray-300 px-3 py-1 text-sm text-gray-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
          onClick={insertDivider}
        >
          分隔线
        </button>
        <span className="ml-auto text-xs text-gray-400">
          文档将自动保存
        </span>
      </div>
      <div className="flex-1 overflow-auto bg-slate-100 p-6">
        <div
          ref={editorRef}
          className="word-editor mx-auto min-h-[720px] max-w-4xl rounded-xl bg-white p-10 shadow-lg focus:outline-none"
          contentEditable
          suppressContentEditableWarning
        />
      </div>
    </div>
  )
}

/**
 * 内嵌 Excel 编辑器组件。
 *
 * @param props 组件属性
 * @returns JSX
 */
function ExcelEditor({ file }: ExcelEditorProps) {
  const [grid, setGrid] = useState<ExcelGrid>(() =>
    getExcelTemplate(file.fileName)
  )

  useEffect(() => {
    setGrid(getExcelTemplate(file.fileName))
  }, [file.fileName])

  const handleCellChange = (
    rowIndex: number,
    columnIndex: number,
    value: string
  ) => {
    setGrid((prev) =>
      prev.map((row, r) =>
        row.map((cell, c) => (r === rowIndex && c === columnIndex ? value : cell))
      )
    )
  }

  return (
    <div className="flex h-full flex-col bg-slate-100 p-6">
      <div className="mx-auto w-full max-w-5xl overflow-auto rounded-xl border border-gray-200 bg-white shadow-lg">
        <table className="w-full border-collapse text-sm">
          <tbody>
            {grid.map((row, rowIndex) => (
              <tr key={`row-${rowIndex}`}>
                {row.map((cell, columnIndex) => (
                  <td
                    key={`cell-${rowIndex}-${columnIndex}`}
                    className={`border border-gray-200 ${
                      rowIndex === 0 ? 'bg-blue-50 font-semibold' : 'bg-white'
                    }`}
                  >
                    <input
                      value={cell}
                      onChange={(event) =>
                        handleCellChange(rowIndex, columnIndex, event.target.value)
                      }
                      className="w-full border-none bg-transparent px-3 py-2 text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-gray-400">表格将自动保存。</p>
    </div>
  )
}

export default MainContent

