import React, { useState } from 'react';
import { ImageDown, Download } from 'lucide-react';

interface ChartExportButtonProps {
  onExportPng: () => Promise<void> | void;
  onExportSvg?: () => void;
  disabled?: boolean;
}

export const ChartExportButton: React.FC<ChartExportButtonProps> = ({
  onExportPng,
  onExportSvg,
  disabled = false
}) => {
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPng = async () => {
    if (isExporting || disabled) return;
    setIsExporting(true);
    try {
      await onExportPng();
    } finally {
      // 少しだけ待ってから完了表示を戻す
      setTimeout(() => setIsExporting(false), 500);
    }
  };

  const handleExportSvg = () => {
    if (disabled || !onExportSvg) return;
    onExportSvg();
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleExportPng}
        disabled={disabled || isExporting}
        className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-white text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-indigo-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        title="画像をPNG形式で保存"
      >
        <ImageDown size={14} className={isExporting ? "animate-pulse" : ""} />
        {isExporting ? '保存中...' : 'PNG保存'}
      </button>
      
      {onExportSvg && (
        <button
          onClick={handleExportSvg}
          disabled={disabled}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-white text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-indigo-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          title="画像をSVG形式で保存（ベクター）"
        >
          <Download size={14} />
          SVG保存
        </button>
      )}
    </div>
  );
};
