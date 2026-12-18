import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useScrollSpy } from './hooks/useScrollSpy';
import { Navbar } from './components/layout/Navbar';
import { Home } from './components/sections/home';
import { Experience } from './components/sections/experience';
import { Projects } from './components/sections/projects';
import { ChatAI } from './components/sections/chatAI';
import { useChat } from './components/sections/chatAI/hooks/useChat';
import { InspectMode } from './components/inspect/InspectMode';
import { describeInspectTarget, type InspectTarget } from './components/inspect/inspectTarget';
import { SECTION_IDS } from './types/section';

export function App() {
  const { t } = useTranslation();
  const { activeTab, scrollContainerRef, registerSection, scrollToSection } = useScrollSpy(SECTION_IDS);
  const chat = useChat();
  const [inspecting, setInspecting] = useState(false);

  // Inspect Mode: jump to the chat and ask for a detailed introduction of the clicked item.
  const handleInspectSelect = (target: InspectTarget) => {
    scrollToSection('chat');
    chat.ask(t(`inspect.prompts.${target.kind}`, { subject: describeInspectTarget(target) }));
  };

  // Started from the chat header: turn Inspect Mode on and go back to the content to pick something.
  const startInspectFromChat = () => {
    setInspecting(true);
    scrollToSection('home');
  };

  return (
    // 修改處：手機版佔滿全螢幕 (p-0)，電腦版才顯示背景邊距 (md:p-4)
    <div className="h-screen w-screen bg-stone-200 flex items-center justify-center md:p-4 overflow-hidden">

      {/* 修改處：手機版拿掉圓角 (rounded-none)，電腦版保留圓角 (md:rounded-3xl) */}
      <div className="w-full max-w-[1440px] h-full md:h-[95vh] bg-stone-100 md:rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col">

        <Navbar tabs={SECTION_IDS} activeTab={activeTab} onTabClick={scrollToSection} />

        <main ref={scrollContainerRef} className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth">
          <Home id="home" ref={registerSection('home')} />
          <Experience id="experience" ref={registerSection('experience')} />
          <Projects id="projects" ref={registerSection('projects')} />
          <ChatAI id="chat" ref={registerSection('chat')} chat={chat} onStartInspect={startInspectFromChat} />
        </main>

      </div>

      {/* 懸浮查詢按鈕：在 ChatAI 區塊時隱藏，避免擋住輸入框（對話框標題列另有入口） */}
      <InspectMode
        active={inspecting}
        onActiveChange={setInspecting}
        onSelect={handleInspectSelect}
        hideButton={activeTab === 'chat'}
      />
    </div>
  );
}
