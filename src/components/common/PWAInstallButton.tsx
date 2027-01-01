import React, { useState } from 'react';
import { Download, Share, Smartphone } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';

interface Props {
  variant?: 'card' | 'compact';
}

export const PWAInstallButton: React.FC<Props> = ({ variant = 'card' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    if (variant === 'compact') return null;
    return (
      <div className="rounded-xl bg-[#EEF4E7] border border-[#C5D9B1] px-4 py-3 text-sm text-[#2C4620]">
        이미 홈 화면에 추가된 앱 모드로 사용하고 있어요.
      </div>
    );
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`flex items-center justify-center gap-2 rounded-xl bg-[#35302B] text-[#FFFDF8] font-semibold transition-colors hover:bg-[#4A433C] whitespace-nowrap shrink-0 ${
          variant === 'compact'
            ? 'min-h-[40px] px-3.5 py-2 text-xs'
            : 'min-h-[48px] w-full px-5 py-3 text-sm'
        }`}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>홈 화면에 앱으로 추가하기</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className={`flex items-center justify-center gap-2 rounded-xl border border-[#D8CEBC] bg-[#FAF7F0] text-[#35302B] font-medium transition-colors hover:bg-[#F0E9DC] whitespace-nowrap shrink-0 ${
          variant === 'compact'
            ? 'min-h-[40px] px-3.5 py-2 text-xs'
            : 'min-h-[48px] w-full px-5 py-3 text-sm'
        }`}
      >
        <Smartphone className="w-4 h-4 shrink-0" />
        <span>{isIOS ? '아이폰·아이패드 홈 화면 추가 방법' : '홈 화면에 추가하는 방법 보기'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#35302B]/40 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-[#FFFDF8] border border-[#E6DFD2] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-lg font-bold text-[#35302B]">
              스마트폰 홈 화면에 추가하기
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#544C44]">
              <div>
                <p className="font-semibold text-[#35302B]">아이폰 · 아이패드 (Safari)</p>
                <p className="mt-1 flex items-center gap-1 flex-wrap">
                  1. 브라우저 아래 <Share className="w-4 h-4 inline text-[#317096]" /> <strong>공유</strong> 버튼을 눌러요.
                </p>
                <p className="mt-0.5">
                  2. <strong>홈 화면에 추가</strong>를 선택하고 오른쪽 위 <strong>추가</strong>를 눌러요.
                </p>
              </div>
              <div className="pt-3 border-t border-[#EFE9DD]">
                <p className="font-semibold text-[#35302B]">안드로이드 (Chrome · 삼성 인터넷)</p>
                <p className="mt-1">1. 브라우저 오른쪽 위 메뉴(⋮)를 눌러요.</p>
                <p className="mt-0.5">
                  2. <strong>홈 화면에 추가</strong> 또는 <strong>앱 설치</strong>를 눌러요.
                </p>
              </div>
              <p className="pt-2 text-xs text-[#8A8177]">
                추가한 뒤에는 인터넷이 잠시 끊겨도 지도 자료와 기록을 앱처럼 편하게 열어 볼 수 있어요.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 min-h-[44px] w-full rounded-xl bg-[#35302B] text-sm font-semibold text-[#FFFDF8] hover:bg-[#4A433C] transition-colors"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </>
  );
};
