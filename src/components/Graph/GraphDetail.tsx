import { X } from 'lucide-react'
import type { GraphNode } from '../../types'

interface GraphDetailProps {
  node: GraphNode | null
  onClose: () => void
}

export function GraphDetail({ node, onClose }: GraphDetailProps) {
  return (
    <div className={`absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] z-20 transition-transform duration-300 ${node ? 'translate-y-0' : 'translate-y-full'}`}>
      <button onClick={onClose} className="absolute top-3 right-4 w-7 h-7 flex items-center justify-center rounded-md bg-gray-100 hover:bg-gray-200 transition-colors">
        <X size={16} className="text-gray-500" />
      </button>
      {node && (
        <div className="px-6 py-5 flex items-start gap-8">
          <div>
            <h3 className="text-base font-semibold">{node.name}</h3>
            <div className="text-xs text-gray-500 mt-0.5">№{node.num} от {node.year} г.</div>
          </div>
          <div className="flex gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold">{node.links}</div>
              <div className="text-[11px] text-gray-500">Связей</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{node.amendments}</div>
              <div className="text-[11px] text-gray-500">Поправок</div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold ${node.conflicts > 0 ? 'text-red-500' : ''}`}>{node.conflicts}</div>
              <div className="text-[11px] text-gray-500">Противоречий</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
