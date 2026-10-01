'use client';

import { useState } from 'react';
import { Overview } from '../components/overview';
import { Accounts } from '../components/accounts';
import { Insights } from '../components/insights';
import { Transactions } from '../components/transactions';
import { Icon } from '../components/icon';

const nav = [
  { id: 'overview', label: '오버뷰', icon: 'grid' },
  { id: 'accounts', label: '내 자산', icon: 'wallet' },
  { id: 'transactions', label: '지출·거래', icon: 'card' },
  { id: 'invest', label: '투자 현황', icon: 'chart' },
  { id: 'insights', label: '인사이트', icon: 'spark' },
];

export default function Home() {
  const [active, setActive] = useState('overview');
  const [notice, setNotice] = useState(false);
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><Icon name="orbit" /></span><span>asset<span>orbit</span></span></div>
        <div className="profile"><div className="avatar">MJ</div><div><strong>민지님</strong><small>나의 자산 우주</small></div><Icon name="chevron" /></div>
        <nav className="nav-list" aria-label="주요 메뉴">
          {nav.map(item => <button key={item.id} className={`nav-item ${active === item.id ? 'active' : ''}`} onClick={() => setActive(item.id)}><Icon name={item.icon} /><span>{item.label}</span>{item.id === 'insights' && <i className="nav-dot" />}</button>)}
        </nav>
        <div className="sidebar-bottom"><div className="orbit-tip"><span className="tip-stars">✦</span><strong>이번 달의 궤도</strong><p>고정비를 4% 줄이면<br />목표까지 2개월 빨라져요.</p><button onClick={() => setActive('insights')}>자세히 보기 <Icon name="arrow" /></button></div><button className="settings"><Icon name="settings" /> 설정</button></div>
      </aside>
      <section className="content">
        <header className="topbar"><div><p className="eyebrow">THURSDAY, OCTOBER 1, 2026</p><h1>{active === 'overview' ? '좋은 저녁이에요, 민지님' : nav.find(n => n.id === active)?.label}</h1></div><div className="top-actions"><button className="icon-button" aria-label="알림" onClick={() => setNotice(!notice)}><Icon name="bell" /><span className="notification-dot" /></button><button className="add-button" onClick={() => setNotice(true)}><Icon name="plus" /> 자산 추가</button></div></header>
        {notice && <div className="notice" role="status"><Icon name="spark" /><span>연동 전에는 샘플 데이터로 둘러볼 수 있어요. 자산 추가를 눌러 첫 궤도를 만들어보세요.</span><button onClick={() => setNotice(false)}>×</button></div>}
        {active === 'overview' && <Overview onNavigate={setActive} />}
        {active === 'accounts' && <Accounts />}
        {active === 'transactions' && <Transactions />}
        {active === 'invest' && <Overview onNavigate={setActive} investmentsOnly />}
        {active === 'insights' && <Insights />}
      </section>
    </main>
  );
}
