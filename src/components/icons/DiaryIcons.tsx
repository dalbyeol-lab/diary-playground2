import React from 'react';
import type { AreaId, DiaryTypeId } from '../../types/diary';

interface IconProps {
  className?: string;
  dimmed?: boolean;
}

const STROKE = '#3C352E';

export const AreaIcon: React.FC<{ areaId: AreaId; className?: string }> = ({
  areaId,
  className = 'w-5 h-5',
}) => {
  switch (areaId) {
    case 'experience':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 26V14" stroke="#4D7737" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M16 16C16 10.5 11.5 7 6.5 7C6.5 12.5 10.2 16 16 16Z"
            fill="#B7D69F"
            stroke="#3C5E2A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M16 13C16 8.5 20 5.5 25.5 5.5C25.5 10.5 21.8 13.5 16 13Z"
            fill="#98C47B"
            stroke="#3C5E2A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M11 26H21" stroke="#3C5E2A" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'discovery':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="8" fill="#B8DDF0" stroke="#255A7A" strokeWidth="2.2" />
          <path d="M10.8 11.5C11.8 10.2 13.4 9.5 15 9.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <path d="M20 20L26.5 26.5" stroke="#255A7A" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'thinking':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 9.5C7 7.6 8.6 6 10.5 6H21.5C23.4 6 25 7.6 25 9.5V17.5C25 19.4 23.4 21 21.5 21H14.5L9.5 25.5V21H10.5C8.6 21 7 19.4 7 17.5V9.5Z"
            fill="#F7E092"
            stroke="#7A5B0E"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="12.2" cy="13.5" r="1.4" fill="#7A5B0E" />
          <circle cx="16" cy="13.5" r="1.4" fill="#7A5B0E" />
          <circle cx="19.8" cy="13.5" r="1.4" fill="#7A5B0E" />
        </svg>
      );
    case 'expression':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 6C10 6 5.5 10.3 5.5 15.8C5.5 21.1 9.8 25.5 15.5 25.5C17.2 25.5 18.5 24.4 18.5 22.9C18.5 21.9 18 21.2 17.5 20.6C17.1 20.1 17.4 19.3 18.1 19.3H21C24 19.3 26.5 17 26.5 14C26.5 9.4 21.8 6 16 6Z"
            fill="#D8C2EB"
            stroke="#593A78"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="11" cy="14" r="1.9" fill="#9EC398" />
          <circle cx="15.2" cy="10.8" r="1.9" fill="#F2CE6B" />
          <circle cx="20.4" cy="12.5" r="1.9" fill="#91C4E3" />
          <circle cx="11.8" cy="19.6" r="1.9" fill="#E89BA0" />
        </svg>
      );
  }
};

export const DiaryTypeIcon: React.FC<{ id: DiaryTypeId } & IconProps> = ({
  id,
  className = 'w-10 h-10',
  dimmed = false,
}) => {
  const wrapClass = `${className} ${dimmed ? 'grayscale opacity-45' : ''} transition-all duration-200`;

  switch (id) {
    case 'life': // 생활일기: 햇살이 비치는 작은 집과 창문
      return (
        <svg viewBox="0 0 48 48" fill="none" className={wrapClass} aria-hidden="true">
          <circle cx="34" cy="13" r="6" fill="#F6D984" stroke={STROKE} strokeWidth="2.2" />
          <path d="M10 24L22 14L34 24V38H10V24Z" fill="#FFFDF8" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M7 25L22 12.5L37 25" stroke="#6F9A58" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 25L22 12.5L37 25" stroke={STROKE} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="18" y="27" width="8" height="11" rx="1.5" fill="#BBD6A3" stroke={STROKE} strokeWidth="2" />
          <circle cx="23.5" cy="33" r="1" fill={STROKE} />
        </svg>
      );

    case 'experience': // 체험일기: 바람 타고 나는 꼬리 달린 연
      return (
        <svg viewBox="0 0 48 48" fill="none" className={wrapClass} aria-hidden="true">
          <path d="M24 31C22 36 28 38 25 43" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M24 7L35 19L24 31L13 19L24 7Z" fill="#C7DFB0" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M24 7L35 19L24 19V7Z" fill="#8EBC70" stroke={STROKE} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M13 19H35M24 7V31" stroke={STROKE} strokeWidth="1.8" />
          <circle cx="31" cy="35" r="2.2" fill="#F2CE6B" stroke={STROKE} strokeWidth="1.5" />
          <circle cx="20" cy="39" r="2" fill="#E89BA0" stroke={STROKE} strokeWidth="1.5" />
        </svg>
      );

    case 'travel': // 기행일기: 작은 여행 가방과 나침반 핀
      return (
        <svg viewBox="0 0 48 48" fill="none" className={wrapClass} aria-hidden="true">
          <path d="M18 16V12.5C18 11.1 19.1 10 20.5 10H27.5C28.9 10 30 11.1 30 12.5V16" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
          <rect x="8" y="16" width="32" height="22" rx="4" fill="#CBE1B7" stroke={STROKE} strokeWidth="2.2" />
          <line x1="16" y1="16" x2="16" y2="38" stroke={STROKE} strokeWidth="2" />
          <line x1="32" y1="16" x2="32" y2="38" stroke={STROKE} strokeWidth="2" />
          <path d="M24 22C21.8 22 20 23.8 20 26C20 29 24 33 24 33C24 33 28 29 28 26C28 23.8 26.2 22 24 22Z" fill="#FFFDF8" stroke={STROKE} strokeWidth="1.9" strokeLinejoin="round" />
          <circle cx="24" cy="25.8" r="1.5" fill="#527A3C" />
        </svg>
      );

    case 'observation': // 관찰일기: 나뭇잎 위 돋보기
      return (
        <svg viewBox="0 0 48 48" fill="none" className={wrapClass} aria-hidden="true">
          <path d="M13 30C12 22 18 15 27 14C28 22 22 29 13 30Z" fill="#B7D69F" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
          <path d="M13.5 29.5L23.5 18.5" stroke={STROKE} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="22" cy="21" r="11" fill="#CBE6F5" fillOpacity="0.65" stroke={STROKE} strokeWidth="2.4" />
          <path d="M17.5 16.5C18.8 15 20.8 14.3 22.8 14.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M30 29L39 38" stroke="#317096" strokeWidth="5.2" strokeLinecap="round" />
          <path d="M30 29L39 38" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'explanation': // 설명일기: 차례가 적힌 안내 메모판
      return (
        <svg viewBox="0 0 48 48" fill="none" className={wrapClass} aria-hidden="true">
          <rect x="11" y="10" width="26" height="30" rx="3.5" fill="#FFFDF8" stroke={STROKE} strokeWidth="2.2" />
          <rect x="18" y="7" width="12" height="6" rx="2" fill="#9BC9E3" stroke={STROKE} strokeWidth="2" />
          <circle cx="17" cy="20" r="2" fill="#317096" />
          <line x1="22" y1="20" x2="31" y2="20" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="17" cy="27" r="2" fill="#317096" />
          <line x1="22" y1="27" x2="31" y2="27" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="17" cy="34" r="2" fill="#9BC9E3" stroke={STROKE} strokeWidth="1.2" />
          <line x1="22" y1="34" x2="29" y2="34" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'study': // 학습일기: 반짝이는 전구와 펼쳐진 공책
      return (
        <svg viewBox="0 0 48 48" fill="none" className={wrapClass} aria-hidden="true">
          <path d="M24 8C19 8 15 12 15 17C15 20.5 17 23 19.2 24.8V28H28.8V24.8C31 23 33 20.5 33 17C33 12 29 8 24 8Z" fill="#F8E49D" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="19.5" y1="31" x2="28.5" y2="31" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M10 38C10 35 12.5 34 16 34H24V40H16C12.5 40 10 39.5 10 38Z" fill="#B5D8EC" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
          <path d="M38 38C38 35 35.5 34 32 34H24V40H32C35.5 40 38 39.5 38 38Z" fill="#9BC9E3" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
          <path d="M21 17L24 20L27 17" stroke={STROKE} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'reading': // 독서일기: 책갈피가 꽂힌 포근한 책 두 권
      return (
        <svg viewBox="0 0 48 48" fill="none" className={wrapClass} aria-hidden="true">
          <rect x="9" y="25" width="30" height="12" rx="2.5" fill="#9BC9E3" stroke={STROKE} strokeWidth="2.2" />
          <path d="M14 25V37" stroke={STROKE} strokeWidth="1.8" />
          <rect x="12" y="13" width="25" height="12" rx="2.5" fill="#FFFDF8" stroke={STROKE} strokeWidth="2.2" />
          <path d="M17 13V25" stroke={STROKE} strokeWidth="1.8" />
          <path d="M29 13V22L31.5 20L34 22V13" fill="#E89BA0" stroke={STROKE} strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="20" y1="31" x2="33" y2="31" stroke="#FFFDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'opinion': // 주장일기: 생각을 외치는 친근한 확성기
      return (
        <svg viewBox="0 0 48 48" fill="none" className={wrapClass} aria-hidden="true">
          <path d="M15 27L18 37H23L20.5 27" fill="#E8CC70" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
          <path d="M10 21C10 19.3 11.3 18 13 18H19L33 11V33L19 26H13C11.3 26 10 24.7 10 23V21Z" fill="#F8E29B" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M19 18V26" stroke={STROKE} strokeWidth="2" />
          <path d="M37 16L40 14M38 22H42M37 28L40 30" stroke="#9A7214" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'news': // 기사일기: 작은 기자 수첩과 마이크
      return (
        <svg viewBox="0 0 48 48" fill="none" className={wrapClass} aria-hidden="true">
          <rect x="9" y="12" width="23" height="27" rx="3" fill="#FFFDF8" stroke={STROKE} strokeWidth="2.2" />
          <rect x="13" y="16" width="15" height="6" rx="1.2" fill="#F7DF8D" stroke={STROKE} strokeWidth="1.6" />
          <line x1="13" y1="27" x2="28" y2="27" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
          <line x1="13" y1="32" x2="24" y2="32" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
          <circle cx="35" cy="18" r="5.5" fill="#F2CE6B" stroke={STROKE} strokeWidth="2.2" />
          <path d="M35 23.5V35" stroke={STROKE} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="31.5" y1="18" x2="38.5" y2="18" stroke={STROKE} strokeWidth="1.6" />
        </svg>
      );

    case 'nie': // NIE 일기: 접힌 신문과 사진 칸
      return (
        <svg viewBox="0 0 48 48" fill="none" className={wrapClass} aria-hidden="true">
          <path d="M34 15H39C40.1 15 41 15.9 41 17V34C41 36.2 39.2 38 37 38H34" fill="#F1DDA0" stroke={STROKE} strokeWidth="2.1" strokeLinejoin="round" />
          <rect x="7" y="11" width="28" height="27" rx="2.5" fill="#FFFDF8" stroke={STROKE} strokeWidth="2.2" />
          <line x1="12" y1="17" x2="30" y2="17" stroke="#9A7214" strokeWidth="3" strokeLinecap="round" />
          <rect x="12" y="21" width="9" height="9" rx="1.2" fill="#F7E39F" stroke={STROKE} strokeWidth="1.8" />
          <line x1="24" y1="22.5" x2="30" y2="22.5" stroke={STROKE} strokeWidth="1.9" strokeLinecap="round" />
          <line x1="24" y1="27.5" x2="30" y2="27.5" stroke={STROKE} strokeWidth="1.9" strokeLinecap="round" />
          <line x1="12" y1="33.5" x2="30" y2="33.5" stroke={STROKE} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case 'description': // 묘사일기: 파스텔 팔레트와 붓
      return (
        <svg viewBox="0 0 48 48" fill="none" className={wrapClass} aria-hidden="true">
          <path
            d="M23 9C13.8 9 7 15.4 7 23.6C7 31.6 13.5 38 22 38C24.8 38 26.8 36.4 26.8 34C26.8 32.5 26 31.4 25.3 30.5C24.7 29.7 25.2 28.5 26.2 28.5H30.5C35.2 28.5 39 25.1 39 20.6C39 14 31.8 9 23 9Z"
            fill="#E3D3F2"
            stroke={STROKE}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="15.5" cy="21" r="2.7" fill="#9EC398" stroke={STROKE} strokeWidth="1.4" />
          <circle cx="22" cy="15.8" r="2.7" fill="#F2CE6B" stroke={STROKE} strokeWidth="1.4" />
          <circle cx="30" cy="18.2" r="2.7" fill="#91C4E3" stroke={STROKE} strokeWidth="1.4" />
          <circle cx="17" cy="29.5" r="2.7" fill="#E89BA0" stroke={STROKE} strokeWidth="1.4" />
          <path d="M31 35L41 25" stroke="#8C64A8" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M29 37L32 34" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'letter': // 편지일기: 작은 하트 스티커가 붙은 봉투
      return (
        <svg viewBox="0 0 48 48" fill="none" className={wrapClass} aria-hidden="true">
          <rect x="7" y="13" width="34" height="23" rx="3.5" fill="#EDE3F6" stroke={STROKE} strokeWidth="2.2" />
          <path d="M8.5 15L24 26.5L39.5 15" stroke={STROKE} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M24 30.8C24 30.8 19.2 27.6 19.2 24.4C19.2 22.8 20.4 21.6 21.9 21.6C22.9 21.6 23.6 22.1 24 22.8C24.4 22.1 25.1 21.6 26.1 21.6C27.6 21.6 28.8 22.8 28.8 24.4C28.8 27.6 24 30.8 24 30.8Z"
            fill="#E39BB0"
            stroke={STROKE}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'story': // 동화일기: 펼쳐진 동화책과 초승달
      return (
        <svg viewBox="0 0 48 48" fill="none" className={wrapClass} aria-hidden="true">
          <path d="M27.5 10C24 10 21.2 12.6 21 16C22.2 15.2 23.7 15 25.2 15.4C27.7 16.1 29.2 18.6 28.6 21.1C31.2 20.3 33 17.8 33 14.9C33 12.2 30.6 10 27.5 10Z" fill="#F6D984" stroke={STROKE} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M7 22C7 20.3 8.3 19 10 19H21C22.7 19 24 20.3 24 22V38C24 36.6 22.7 35.5 21 35.5H10C8.3 35.5 7 34.4 7 33V22Z" fill="#FFFDF8" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M41 22C41 20.3 39.7 19 38 19H27C25.3 19 24 20.3 24 22V38C24 36.6 25.3 35.5 27 35.5H38C39.7 35.5 41 34.4 41 33V22Z" fill="#E3D3F2" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="12" y1="26" x2="19" y2="26" stroke={STROKE} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="12" y1="30.5" x2="18" y2="30.5" stroke={STROKE} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="29" y1="26" x2="36" y2="26" stroke={STROKE} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="29" y1="30.5" x2="34" y2="30.5" stroke={STROKE} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'poem': // 동시일기: 깃털 펜과 둥실 뜬 구름
      return (
        <svg viewBox="0 0 48 48" fill="none" className={wrapClass} aria-hidden="true">
          <path d="M12 31C9 31 7 29 7 26.5C7 24.3 8.6 22.5 10.7 22.2C11.4 19.3 14 17.2 17.1 17.2C20.7 17.2 23.6 20 23.7 23.6C25.7 23.9 27.2 25.6 27.2 27.6C27.2 29.5 25.7 31 23.7 31H12Z" fill="#EAE0F4" stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
          <path d="M23 36C27 28 32 18 39 10C40 16 37 24 30 30L23 36Z" fill="#C9B0DF" stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M19 40L24 35L35 16" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
          <circle cx="37" cy="33" r="2" fill="#F2CE6B" stroke={STROKE} strokeWidth="1.5" />
          <circle cx="14" cy="38" r="1.6" fill="#C9B0DF" stroke={STROKE} strokeWidth="1.3" />
        </svg>
      );
  }
};
