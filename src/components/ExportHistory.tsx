import { History, Trash2, Calendar, Layout, Image } from 'lucide-react';
import { usePodcastStore } from '../store/usePodcastStore';
import { ExportRecord, TEMPLATE_NAMES, SIZE_NAMES } from '../types';
import { formatDate } from '../lib/utils';

function ExportRecordItem({ record }: { record: ExportRecord }) {
  const { removeExportRecord } = usePodcastStore();

  return (
    <div className="p-4 bg-zinc-800/50 rounded-xl border border-zinc-700 hover:border-zinc-600 transition-colors group">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-white truncate">
            {record.podcastName}
            {record.episode && (
              <span className="text-zinc-500 ml-2">· {record.episode}</span>
            )}
          </h4>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 text-zinc-400">
              <Layout className="w-3.5 h-3.5" />
              <span>{TEMPLATE_NAMES[record.template]}</span>
            </div>
            <div className="flex items-center gap-1.5 text-zinc-400">
              <Image className="w-3.5 h-3.5" />
              <span>{SIZE_NAMES[record.size]}</span>
            </div>
            <div className="flex items-center gap-1.5 text-zinc-500">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formatDate(record.exportedAt)}</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => removeExportRecord(record.id)}
          className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
          title="删除记录"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function ExportHistory() {
  const { exportHistory, clearExportHistory } = usePodcastStore();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
          <History className="w-4 h-4" />
          导出历史
          {exportHistory.length > 0 && (
            <span className="ml-1 px-2 py-0.5 text-xs bg-purple-500/20 text-purple-300 rounded-full">
              {exportHistory.length}
            </span>
          )}
        </h3>
        {exportHistory.length > 0 && (
          <button
            onClick={clearExportHistory}
            className="text-xs text-zinc-500 hover:text-red-400 transition-colors"
          >
            清空全部
          </button>
        )}
      </div>

      {exportHistory.length === 0 ? (
        <div className="py-8 text-center">
          <div className="w-12 h-12 mx-auto mb-3 bg-zinc-800 rounded-full flex items-center justify-center">
            <History className="w-6 h-6 text-zinc-600" />
          </div>
          <p className="text-sm text-zinc-500">暂无导出记录</p>
          <p className="text-xs text-zinc-600 mt-1">导出图片后会自动记录在这里</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
          {exportHistory.map((record) => (
            <ExportRecordItem key={record.id} record={record} />
          ))}
        </div>
      )}
    </div>
  );
}
