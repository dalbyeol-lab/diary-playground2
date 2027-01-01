import { useEffect, useMemo, useState } from 'react';
import { OfflineIndicator } from './components/common/OfflineIndicator';
import { ProfileSwitcherModal } from './components/common/ProfileSwitcherModal';
import { CalendarView } from './components/calendar/CalendarView';
import { CollectionView } from './components/collection/CollectionView';
import { DiaryDetailView } from './components/detail/DiaryDetailView';
import { HomeView } from './components/home/HomeView';
import { AppHeader } from './components/layout/AppHeader';
import { BottomNav } from './components/layout/BottomNav';
import { SettingsView } from './components/settings/SettingsView';
import { TopicPickerView } from './components/topics/TopicPickerView';
import { generateId, loadStorage, saveStorage } from './services/storage';
import type {
  AppStorageData,
  DiaryTypeId,
  GradeLevel,
  NavTab,
  SelectedTopicContext,
} from './types/diary';

interface DetailState {
  diaryTypeId: DiaryTypeId;
  topicContext: SelectedTopicContext | null;
  returnTab: NavTab;
  returnHomeMode: 'main' | 'genre-list';
}

export default function App() {
  const [data, setData] = useState<AppStorageData>(() => loadStorage());
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [homeMode, setHomeMode] = useState<'main' | 'genre-list'>('main');
  const [detail, setDetail] = useState<DetailState | null>(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  useEffect(() => {
    saveStorage(data);
  }, [data]);

  const activeProfile = useMemo(
    () => data.profiles.find((p) => p.id === data.activeProfileId) ?? null,
    [data.profiles, data.activeProfileId]
  );

  const profileRecords = useMemo(() => {
    if (!activeProfile) return [];
    return data.records.filter((r) => r.profileId === activeProfile.id);
  }, [data.records, activeProfile]);

  const exploredCount = useMemo(
    () => new Set(profileRecords.map((r) => r.diaryTypeId)).size,
    [profileRecords]
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectTab = (tab: NavTab) => {
    setDetail(null);
    setActiveTab(tab);
    if (tab === 'home') {
      setHomeMode('main');
    }
    scrollToTop();
  };

  const openDetail = (
    diaryTypeId: DiaryTypeId,
    topicContext: SelectedTopicContext | null = null,
    returnTab: NavTab = activeTab
  ) => {
    setDetail({
      diaryTypeId,
      topicContext,
      returnTab,
      returnHomeMode: homeMode,
    });
    scrollToTop();
  };

  const handleBackFromDetail = () => {
    if (!detail) return;
    setActiveTab(detail.returnTab);
    if (detail.returnTab === 'home') {
      setHomeMode(detail.returnHomeMode);
    }
    setDetail(null);
    scrollToTop();
  };

  // Profile & Record mutations (purely localStorage)
  const handleAddProfile = (name: string, grade: GradeLevel) => {
    const newProfile = {
      id: generateId('prof'),
      name,
      grade,
      createdAt: new Date().toISOString(),
    };
    setData((prev) => ({
      ...prev,
      profiles: [...prev.profiles, newProfile],
      activeProfileId: newProfile.id,
    }));
  };

  const handleUpdateProfile = (id: string, name: string, grade: GradeLevel) => {
    setData((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === id ? { ...p, name, grade } : p)),
    }));
  };

  const handleDeleteProfile = (id: string) => {
    setData((prev) => {
      const nextProfiles = prev.profiles.filter((p) => p.id !== id);
      const nextRecords = prev.records.filter((r) => r.profileId !== id);
      const nextActive =
        prev.activeProfileId === id ? nextProfiles[0]?.id ?? null : prev.activeProfileId;
      return {
        ...prev,
        profiles: nextProfiles,
        records: nextRecords,
        activeProfileId: nextActive,
      };
    });
  };

  const handleSelectProfile = (id: string | null) => {
    setData((prev) => ({ ...prev, activeProfileId: id }));
  };

  const handleAddRecord = (diaryTypeId: DiaryTypeId, date: string) => {
    if (!activeProfile) return;
    const rec = {
      id: generateId('rec'),
      profileId: activeProfile.id,
      date,
      diaryTypeId,
      createdAt: new Date().toISOString(),
    };
    setData((prev) => ({
      ...prev,
      records: [...prev.records, rec],
    }));
  };

  const handleUpdateRecord = (recordId: string, diaryTypeId: DiaryTypeId, date: string) => {
    setData((prev) => ({
      ...prev,
      records: prev.records.map((r) =>
        r.id === recordId ? { ...r, diaryTypeId, date } : r
      ),
    }));
  };

  const handleDeleteRecord = (recordId: string) => {
    setData((prev) => ({
      ...prev,
      records: prev.records.filter((r) => r.id !== recordId),
    }));
  };

  const handleRestoreBackup = (restored: AppStorageData) => {
    setData(restored);
  };

  const handleResetAllRecords = () => {
    setData((prev) => ({ ...prev, records: [] }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader
        activeProfile={activeProfile}
        onGoHome={() => handleSelectTab('home')}
        onOpenProfileSwitcher={() => setProfileModalOpen(true)}
      />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6 pt-5 sm:pt-8 pb-28">
        {detail ? (
          <DiaryDetailView
            diaryTypeId={detail.diaryTypeId}
            topicContext={detail.topicContext}
            activeProfile={activeProfile}
            profileRecords={profileRecords}
            onBack={handleBackFromDetail}
            onAddRecord={handleAddRecord}
            onGoSettings={() => handleSelectTab('settings')}
            onOpenOtherDiary={(nextId) => openDetail(nextId, null, detail.returnTab)}
          />
        ) : activeTab === 'home' ? (
          <HomeView
            mode={homeMode}
            activeProfile={activeProfile}
            totalRecordCount={profileRecords.length}
            exploredCount={exploredCount}
            onEnterGenreList={() => {
              setHomeMode('genre-list');
              scrollToTop();
            }}
            onBackToMain={() => {
              setHomeMode('main');
              scrollToTop();
            }}
            onSelectDiaryType={(id) => openDetail(id, null, 'home')}
            onGoTopics={() => handleSelectTab('topics')}
            onGoCalendar={() => handleSelectTab('calendar')}
            onGoCollection={() => handleSelectTab('collection')}
          />
        ) : activeTab === 'topics' ? (
          <TopicPickerView
            onSelectDiaryWithTopic={(id, context) => openDetail(id, context, 'topics')}
          />
        ) : activeTab === 'calendar' ? (
          <CalendarView
            activeProfile={activeProfile}
            profileRecords={profileRecords}
            onAddRecord={handleAddRecord}
            onUpdateRecord={handleUpdateRecord}
            onDeleteRecord={handleDeleteRecord}
            onGoSettings={() => handleSelectTab('settings')}
            onOpenDiaryType={(id) => openDetail(id, null, 'calendar')}
          />
        ) : activeTab === 'collection' ? (
          <CollectionView
            activeProfile={activeProfile}
            profileRecords={profileRecords}
            onOpenDiaryType={(id) => openDetail(id, null, 'collection')}
            onGoSettings={() => handleSelectTab('settings')}
          />
        ) : (
          <SettingsView
            data={data}
            onAddProfile={handleAddProfile}
            onUpdateProfile={handleUpdateProfile}
            onDeleteProfile={handleDeleteProfile}
            onSelectProfile={handleSelectProfile}
            onRestoreBackup={handleRestoreBackup}
            onResetAllRecords={handleResetAllRecords}
          />
        )}
      </main>

      <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
      <OfflineIndicator />

      <ProfileSwitcherModal
        open={profileModalOpen}
        profiles={data.profiles}
        activeProfileId={data.activeProfileId}
        onSelect={handleSelectProfile}
        onGoManage={() => handleSelectTab('settings')}
        onClose={() => setProfileModalOpen(false)}
      />
    </div>
  );
}
