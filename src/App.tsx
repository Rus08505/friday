import React, { useState } from 'react';
import { HomeScreen } from './screens/HomeScreen';
import { TasksScreen } from './screens/TasksScreen';
import { HabitsScreen } from './screens/HabitsScreen';
import { FinanceScreen } from './screens/FinanceScreen';
import { IdeasScreen } from './screens/IdeasScreen';
import { OverviewScreen } from './screens/OverviewScreen';

type TabId = 'home' | 'tasks' | 'habits' | 'finance' | 'ideas' | 'overview';

export const App: React.FC = () => {
  const [tab, setTab] = useState<TabId>('home');

  return (
    <div className="app-shell">
      <header className="app-topbar">
        <div className="app-logo">
          <div className="app-logo-row">
            <img src="/friday/logo-friday.png" alt="Friday logo" />
            <div className="app-title">FRIDAY</div>
          </div>
          <div className="app-subtitle">Твоя спокойная личная панель</div>
        </div>
      </header>
      <main className="app-content">
        {tab === 'home' && <HomeScreen />}
        {tab === 'tasks' && <TasksScreen />}
        {tab === 'habits' && <HabitsScreen />}
        {tab === 'finance' && <FinanceScreen />}
        {tab === 'ideas' && <IdeasScreen />}
        {tab === 'overview' && <OverviewScreen />}
      </main>
      <nav className="bottom-nav">
        <button className={tab === 'home' ? 'active' : ''} onClick={() => setTab('home')}>
          <span className="icon">🏠</span>Главная
        </button>
        <button className={tab === 'tasks' ? 'active' : ''} onClick={() => setTab('tasks')}>
          <span className="icon">✅</span>Задачи
        </button>
        <button className={tab === 'habits' ? 'active' : ''} onClick={() => setTab('habits')}>
          <span className="icon">🌱</span>Привычки
        </button>
        <button className={tab === 'finance' ? 'active' : ''} onClick={() => setTab('finance')}>
          <span className="icon">💰</span>Финансы
        </button>
        <button className={tab === 'ideas' ? 'active' : ''} onClick={() => setTab('ideas')}>
          <span className="icon">💡</span>Идеи
        </button>
        <button className={tab === 'overview' ? 'active' : ''} onClick={() => setTab('overview')}>
          <span className="icon">📊</span>Обзор
        </button>
      </nav>
    </div>
  );
};