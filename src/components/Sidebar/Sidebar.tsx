import {
  Scale,
  MessageSquare,
  FileCheck,
  GitBranch,
  Settings,
  Database,
} from 'lucide-react'
import type { Screen } from '../../types'

interface SidebarProps {
  activeScreen: Screen
  onScreenChange: (screen: Screen) => void
}

const tools = [
  { id: 'chat' as const, icon: MessageSquare, label: 'Анализ НПА' },
  { id: 'compliance' as const, icon: FileCheck, label: 'Compliance' },
  { id: 'graph' as const, icon: GitBranch, label: 'Граф связей', badge: '3' },
]

const historyGroups = [
  {
    date: 'Сегодня',
    items: [
      'Поправка: продажа алкоголя после 23:00',
      'Анализ Закона о рекламе, ст.13',
    ],
  },
  {
    date: 'Вчера',
    items: [
      'Сравнение НК РК и ПК РК',
      'Проверка NDA на соответствие',
      'Противоречия в Земельном кодексе',
    ],
  },
  {
    date: '25 марта',
    items: ['Анализ Трудового кодекса, ст.52'],
  },
]

export function Sidebar({ activeScreen, onScreenChange }: SidebarProps) {
  return (
    <aside className="flex h-screen w-[260px] min-w-[260px] flex-col bg-[#0F1117] border-r border-white/[0.06]">
      {/* Logo */}
      <div className="flex items-center gap-2.5 border-b border-white/[0.06] px-5 py-4">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-lg"
          style={{ background: 'linear-gradient(135deg, #2D5F8B, #1E3A5F)' }}
        >
          <Scale className="h-[18px] w-[18px] text-white" />
        </div>
        <span className="text-lg font-bold text-white tracking-tight">LexKZ</span>
        <span className="ml-auto rounded bg-[#2D5F8B] px-1.5 py-0.5 text-[10px] font-semibold text-white">
          AI
        </span>
      </div>

      {/* Tools */}
      <div className="px-3 pt-4 pb-2">
        <div className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-gray-600">
          Инструменты
        </div>
        <nav className="flex flex-col gap-0.5">
          {tools.map((tool) => {
            const active = activeScreen === tool.id
            const Icon = tool.icon
            return (
              <button
                key={tool.id}
                onClick={() => onScreenChange(tool.id)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition-colors ${
                  active
                    ? 'bg-[#232738] text-gray-200'
                    : 'text-gray-400 hover:bg-[#1A1D27] hover:text-gray-300'
                }`}
              >
                <Icon className="h-[18px] w-[18px] shrink-0" />
                <span className="flex-1 truncate">{tool.label}</span>
                {tool.badge && (
                  <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-600 px-1.5 text-[10px] font-semibold text-white">
                    {tool.badge}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
      </div>

      {/* History */}
      <div className="flex min-h-0 flex-1 flex-col px-3 pt-3">
        <div className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-gray-600">
          История
        </div>
        <div className="flex-1 overflow-y-auto">
          {historyGroups.map((group) => (
            <div key={group.date} className="mb-2">
              <div className="px-2 pb-1 text-[11px] font-medium text-gray-600">
                {group.date}
              </div>
              {group.items.map((item, i) => (
                <div
                  key={i}
                  className="truncate rounded-md px-2 py-1.5 text-[12px] text-gray-500 cursor-pointer hover:bg-[#1A1D27] hover:text-gray-400 transition-colors"
                >
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/[0.06] px-3 py-3 flex flex-col gap-0.5">
        <div className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] text-gray-500 cursor-pointer hover:bg-[#1A1D27] hover:text-gray-400 transition-colors">
          <Settings className="h-4 w-4 shrink-0" />
          Настройки
        </div>
        <div className="flex items-center gap-2.5 px-3 py-2 text-[12px] text-gray-600">
          <Database className="h-4 w-4 shrink-0" />
          База знаний: 847 НПА
        </div>
      </div>
    </aside>
  )
}
