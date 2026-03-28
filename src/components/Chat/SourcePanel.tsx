import { X, MapPin, Paperclip } from 'lucide-react'
import { sources } from '../../lib/data'

interface SourcePanelProps {
  sourceId: number | null
  onClose: () => void
}

export function SourcePanel({ sourceId, onClose }: SourcePanelProps) {
  const src = sourceId !== null ? sources[sourceId] : null

  return (
    <div className={`border-l border-gray-200 bg-white transition-all duration-300 shrink-0 overflow-hidden ${src ? 'w-[360px]' : 'w-0'}`}>
      {src && (
        <div className="w-[360px] p-5 overflow-y-auto h-full">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-semibold">Источник [{sourceId}]</h3>
            <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-md bg-gray-100 hover:bg-gray-200 transition-colors">
              <X size={16} className="text-gray-500" />
            </button>
          </div>

          <h4 className="text-sm font-semibold mb-2">{src.title}</h4>

          <div className="flex flex-col gap-1 mb-4">
            {src.meta.map((m, i) => (
              <span key={i} className="flex items-center gap-1.5 text-xs text-gray-500">
                <MapPin size={12} className="shrink-0" /> {m}
              </span>
            ))}
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3.5 mb-4 font-mono text-xs leading-relaxed whitespace-pre-wrap">
            {src.text}
          </div>

          <div>
            <h4 className="text-[13px] font-semibold text-gray-500 mb-2">Связанные НПА</h4>
            {src.related.map((r, i) => (
              <div key={i} className="flex items-center gap-1.5 py-1.5 px-2 rounded-md text-xs cursor-pointer hover:bg-gray-50 transition-colors">
                <Paperclip size={12} className="shrink-0 text-gray-400" /> {r}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
