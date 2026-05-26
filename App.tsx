import React, { useState } from "react";
import type { PageId, FullSet, Subject, CardRow, HistoryItem, QuizAttempt, ResultLabel } from "./types";
import { NAV, initialSets, initialHistory, initialQuizHistory } from "./data";
import { QuizModal, ReviewModal } from "./components/Modals";
import { Dashboard } from "./pages/Dashboard";
import { GenerateCards } from "./pages/GenerateCards";
import { CreateCards } from "./pages/CreateCards";
import { MyFlashcards } from "./pages/MyFlashcards";
import { TakeQuiz } from "./pages/TakeQuiz";
import { StudyHistory } from "./pages/StudyHistory";
import { ProgressPage } from "./pages/ProgressPage";

export default function App(): JSX.Element {
  const [page, setPage] = useState<PageId>("dashboard");
  const [collapsed, setCollapsed] = useState<boolean>(false);
  
  // Interactive Local States
  const [sets, setSets] = useState<FullSet[]>(initialSets);
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>(initialHistory);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>(initialQuizHistory);

  // Active Modals
  const [activeQuizSet, setActiveQuizSet] = useState<FullSet | null>(null);
  const [activeReviewSet, setActiveReviewSet] = useState<FullSet | null>(null);

  // Helper function to get current timestamp string
  const getCurrentTimeStr = () => {
    const d = new Date();
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ", " + 
           d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  };

  // Callback to handle generated sets
  const handleGenerateSet = (setName: string, subject: Subject, cards: CardRow[]) => {
    const subjectColors: Record<Subject, string> = {
      General: "#495057", Biology: "#6C63FF", History: "#22B8CF",
      Mathematics: "#845EF7", Language: "#20C997", Physics: "#FF922B", Chemistry: "#E64980"
    };
    const subjectIcons: Record<Subject, string> = {
      General: "📚", Biology: "🚀", History: "🌍",
      Mathematics: "∫", Language: "ES", Physics: "⚡", Chemistry: "🧬"
    };

    const newSet: FullSet = {
      name: setName,
      cards: cards.length,
      reviewed: "Just now",
      mastery: 0,
      icon: subjectIcons[subject] || "📚",
      category: subject,
      color: subjectColors[subject] || "#339AF0",
      mastered: 0,
      cardItems: cards
    };

    setSets(prev => [newSet, ...prev]);
    setHistoryItems(prev => [
      { action: `Generated ${cards.length} flashcards from study notes: "${setName}"`, time: "Just now", type: "generate" },
      ...prev
    ]);
    setPage("flashcards");
  };

  // Callback to handle manually created sets
  const handleSaveManualSet = (setName: string, subject: Subject, cards: CardRow[]) => {
    const subjectColors: Record<Subject, string> = {
      General: "#868E96", Biology: "#6C63FF", History: "#22B8CF",
      Mathematics: "#845EF7", Language: "#20C997", Physics: "#FF922B", Chemistry: "#E64980"
    };
    const subjectIcons: Record<Subject, string> = {
      General: "📝", Biology: "🚀", History: "🌍",
      Mathematics: "∫", Language: "ES", Physics: "⚡", Chemistry: "🧬"
    };

    const newSet: FullSet = {
      name: setName,
      cards: cards.length,
      reviewed: "Just now",
      mastery: 0,
      icon: subjectIcons[subject] || "📝",
      category: subject,
      color: subjectColors[subject] || "#339AF0",
      mastered: 0,
      cardItems: cards
    };

    setSets(prev => [newSet, ...prev]);
    setHistoryItems(prev => [
      { action: `Manually created flashcard set "${setName}" (${cards.length} cards)`, time: "Just now", type: "review" },
      ...prev
    ]);
    setPage("flashcards");
  };

  // Callback to update state after a quiz
  const handleFinishQuiz = (setName: string, scorePercent: number, totalCards: number) => {
    const set = sets.find(s => s.name === setName);
    if (!set) return;

    const correctCount = Math.round((scorePercent / 100) * totalCards);
    const resultLabel: ResultLabel = scorePercent >= 85 ? "Excellent" : scorePercent >= 60 ? "Good" : "Needs Review";

    const newQuizAttempt: QuizAttempt = {
      set: setName,
      subject: set.category,
      score: scorePercent,
      total: totalCards,
      result: resultLabel,
      date: getCurrentTimeStr(),
      duration: "1 min",
      icon: set.icon,
      color: set.color
    };

    setQuizAttempts(prev => [newQuizAttempt, ...prev]);
    
    setHistoryItems(prev => [
      { action: `Completed quiz on "${setName}" — scored ${scorePercent}% (${correctCount}/${totalCards})`, time: "Just now", type: "quiz" },
      ...prev
    ]);

    setSets(prev => prev.map(s => {
      if (s.name === setName) {
        const updatedMastery = s.mastery === 0 ? scorePercent : Math.round((s.mastery + scorePercent) / 2);
        return {
          ...s,
          mastery: updatedMastery,
          reviewed: "Just now",
          mastered: correctCount
        };
      }
      return s;
    }));
  };

  // Callback to update state after review session
  const handleFinishReview = (setName: string, masteredCount: number) => {
    const set = sets.find(s => s.name === setName);
    if (!set) return;

    const total = set.cardItems.length;
    const masteryPercentage = Math.round((masteredCount / total) * 100);

    setHistoryItems(prev => [
      { action: `Reviewed "${setName}" deck — mastered ${masteredCount} of ${total} cards`, time: "Just now", type: "review" },
      ...prev
    ]);

    setSets(prev => prev.map(s => {
      if (s.name === setName) {
        return {
          ...s,
          reviewed: "Just now",
          mastered: masteredCount,
          mastery: masteryPercentage
        };
      }
      return s;
    }));
  };

  // Router matching PageId to dynamic JSX elements
  const pages: Record<PageId, JSX.Element> = {
    dashboard:  <Dashboard onNav={setPage} sets={sets} quizHistory={quizAttempts} onStartQuiz={setActiveQuizSet} />,
    generate:   <GenerateCards onGenerateSet={handleGenerateSet} />,
    create:     <CreateCards onSaveManualSet={handleSaveManualSet} />,
    flashcards: <MyFlashcards sets={sets} onReviewSet={setActiveReviewSet} onStartQuiz={setActiveQuizSet} onNav={setPage} />,
    quiz:       <TakeQuiz sets={sets} onStartQuiz={setActiveQuizSet} />,
    history:    <StudyHistory historyItems={historyItems} quizHistory={quizAttempts} sets={sets} />,
    progress:   <ProgressPage quizHistory={quizAttempts} sets={sets} />,
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: "#F8F9FA", fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif" }}>
      
      {/* ── Dynamic CSS Injection using style block ── */}
      <style>{`
        /* Scrollbar customizing */
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: #E9ECEF;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #CED4DA;
        }

        /* Hover States & Transitions */
        .page-container {
          animation: fadeIn 0.3s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .interactive-card {
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .interactive-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06) !important;
          border-color: #339AF0 !important;
        }

        .sidebar-nav-item {
          transition: all 0.15s ease;
        }
        .sidebar-nav-item:hover {
          background: rgba(255, 255, 255, 0.04) !important;
          color: #CED4DA !important;
        }

        .btn-primary {
          transition: all 0.15s ease;
        }
        .btn-primary:hover {
          filter: brightness(0.95);
          box-shadow: 0 4px 12px rgba(51, 154, 240, 0.25);
        }
        .btn-primary:active {
          transform: scale(0.98);
        }

        .add-card-dash-btn {
          transition: all 0.15s ease;
        }
        .add-card-dash-btn:hover {
          background: #E7F5FF !important;
          border-color: #339AF0 !important;
          color: #339AF0 !important;
        }

        .dashed-upload-box {
          transition: all 0.15s ease;
        }
        .dashed-upload-box:hover {
          border-color: #339AF0 !important;
          background: #F1F3F5 !important;
        }

        /* Modal Overlays & Animations */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(26, 27, 46, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: overlayFadeIn 0.25s ease;
        }
        @keyframes overlayFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .modal-content {
          background: #fff;
          border-radius: 20px;
          padding: 32px;
          width: 90%;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          animation: modalSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes modalSlideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        /* Flipping Cards classes */
        .flip-card {
          perspective: 1000px;
          width: 100%;
          height: 280px;
          cursor: pointer;
        }
        .flip-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          text-align: center;
          transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          transform-style: preserve-3d;
        }
        .flip-card.flipped .flip-card-inner {
          transform: rotateY(180deg);
        }
        .flip-card-front, .flip-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          border-radius: 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 32px;
          box-sizing: border-box;
          box-shadow: 0 4px 16px rgba(0,0,0,0.04);
          border: 1px solid #E9ECEF;
        }
        .flip-card-front {
          background-color: #ffffff;
          color: #212529;
        }
        .flip-card-back {
          background-color: #FAFAFA;
          color: #212529;
          transform: rotateY(180deg);
        }

        /* Quiz card items interactive features */
        .quiz-card-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06) !important;
        }
        .quiz-card-item:hover .quiz-play-btn {
          background: currentColor;
        }
        .quiz-card-item:hover .quiz-play-btn span {
          color: #fff !important;
        }

        .quiz-option-hover:hover {
          background: #F8F9FA !important;
          border-color: #ADB5BD !important;
        }

        .spinner {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

      {/* ── Sidebar ── */}
      <div style={{ width: collapsed ? 64 : 200, background: "#1A1B2E", display: "flex", flexDirection: "column", transition: "width 0.2s", flexShrink: 0, position: "relative" }}>
        {/* Logo */}
        <div style={{ padding: collapsed ? "20px 0" : "20px 20px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ width: 30, height: 30, background: "#339AF0", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, color: "#fff", flexShrink: 0, marginLeft: collapsed ? 17 : 0 }}>F</div>
          {!collapsed && <span style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Flashcard</span>}
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed((v) => !v)}
          style={{ position: "absolute", top: 22, right: -12, width: 24, height: 24, background: "#fff", border: "1px solid #DEE2E6", borderRadius: "50%", cursor: "pointer", fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10 }}
        >
          {collapsed ? "›" : "‹"}
        </button>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "16px 0" }}>
          {NAV.map((n) => (
            <div
              key={n.id}
              onClick={() => setPage(n.id)}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding:       collapsed ? "10px 0"   : "10px 20px",
                justifyContent: collapsed ? "center"  : "flex-start",
                cursor: "pointer",
                background:  page === n.id ? "rgba(51,154,240,0.15)" : "transparent",
                borderLeft:  page === n.id ? "3px solid #339AF0"     : "3px solid transparent",
                borderRadius: collapsed ? 0 : "0 8px 8px 0",
                marginRight:  collapsed ? 0 : 12,
                transition: "all 0.15s",
                color: page === n.id ? "#339AF0" : "#868E96",
              }}
              className="sidebar-nav-item"
            >
              <span style={{ fontSize: 16, flexShrink: 0 }}>{n.icon}</span>
              {!collapsed && <span style={{ fontSize: 13, fontWeight: page === n.id ? 600 : 400 }}>{n.label}</span>}
            </div>
          ))}
        </nav>

        {/* User Profile */}
        <div style={{ padding: collapsed ? "16px 0" : "16px 20px", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", gap: 10, justifyContent: collapsed ? "center" : "flex-start" }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#339AF0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff", flexShrink: 0 }}>M</div>
          {!collapsed && (
            <div>
              <div style={{ color: "#fff",    fontSize: 13, fontWeight: 600 }}>Maria Santos</div>
              <div style={{ color: "#868E96", fontSize: 11 }}>Student</div>
            </div>
          )}
        </div>
        {!collapsed && (
          <div style={{ padding: "8px 20px 16px", color: "#868E96", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
            ⬡ Log Out
          </div>
        )}
      </div>

      {/* ── Main Panel ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Topbar */}
        <div style={{ height: 56, background: "#fff", borderBottom: "1px solid #F1F3F5", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", flexShrink: 0 }}>
          <span style={{ fontWeight: 600, fontSize: 16, color: "#212529" }}>
            {NAV.find((n) => n.id === page)?.label}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button 
              onClick={() => setPage("generate")}
              className="btn-primary"
              style={{ padding: "8px 16px", background: "#339AF0", color: "#fff", border: "none", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}
            >
              ✦ Generate
            </button>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: "#339AF0", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>M</div>
          </div>
        </div>

        {/* Page Content Panel */}
        <div style={{ flex: 1, overflowY: "auto" }}>
          {pages[page]}
        </div>
      </div>

      {/* ── Active Modals Render ── */}
      {activeQuizSet && (
        <QuizModal 
          set={activeQuizSet} 
          onClose={() => setActiveQuizSet(null)} 
          onFinishQuiz={handleFinishQuiz}
        />
      )}

      {activeReviewSet && (
        <ReviewModal 
          set={activeReviewSet} 
          onClose={() => setActiveReviewSet(null)} 
          onFinishReview={handleFinishReview}
        />
      )}
    </div>
  );
}
