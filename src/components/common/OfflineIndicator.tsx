import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 rounded-xl bg-[#5E4409] px-4 py-2 text-xs font-medium text-[#FFFDF8] shadow-md whitespace-nowrap">
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>오프라인 상태 · 저장된 자료로 이용 중이에요</span>
    </div>
  );
};
