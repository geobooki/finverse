'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, MoonStar } from 'lucide-react';
import { constellations, constellationStart, constellationState } from '../lib/constellations';

interface ConstellationWidgetProps { count: number; celebrate: boolean }

export function ConstellationWidget({ count, celebrate }: ConstellationWidgetProps) {
  const current = constellationState(count);
  const [selected, setSelected] = useState(current.index);
  const lastUnlocked = Math.min(current.index + (count >= current.end ? 1 : 0), constellations.length - 1);
  const index = Math.min(selected, lastUnlocked);
  const constellation = constellations[index];
  const start = constellationStart(index);
  const progress = Math.max(0, Math.min(count - start, constellation.stars.length));
  const complete = progress === constellation.stars.length;
  const isCelebrating = celebrate && index === current.index && complete;
  return <section className={`universe card${isCelebrating ? ' celebration' : ''}`}>
    <div className="card-title"><div><span className="section-kicker">MY UNIVERSE · {index + 1} / {constellations.length}</span><h2>{constellation.name}</h2></div><span className="planet-icon"><MoonStar size={18}/></span></div>
    <p className="muted constellation-english">{constellation.english}</p>
    <svg className="star-map" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" role="img" aria-label={`${constellation.name} 별 ${constellation.stars.length}개 중 ${progress}개`}>
      {constellation.lines.map(([from,to],i) => <line key={`line-${i}`} x1={constellation.stars[from][0]} y1={constellation.stars[from][1]} x2={constellation.stars[to][0]} y2={constellation.stars[to][1]} className={from < progress && to < progress ? 'star-path lit' : 'star-path'}/>)}
      {constellation.stars.map(([x,y],i) => <g key={i} className={i < progress ? 'map-star lit' : 'map-star'}><circle className="star-halo" cx={x} cy={y} r="4"/><circle className="star-core" cx={x} cy={y} r="1.55"/></g>)}
    </svg>
    <div className="progress-title"><span>{complete ? (index === 0 ? '첫 번째 별자리 완성!' : `${constellation.name} 완성!`) : '조금씩 빛나는 중'}</span><strong>{progress} <small>/ {constellation.stars.length}</small></strong></div>
    <div className="progress"><span style={{width:`${progress / constellation.stars.length * 100}%`}}/></div>
    <p className="constellation-description">{constellation.description}</p>
    <p className="universe-foot">별자리의 주요 별을 보기 쉽게 단순화한 모습이에요.</p>
    {isCelebrating && <p className="celebration-message" role="status">새로운 별자리를 완성했어요! ✨</p>}
    <div className="constellation-nav"><button type="button" className="text-button" onClick={() => setSelected(index-1)} disabled={index === 0}><ChevronLeft size={15}/> 이전 별자리</button><span>{index + 1} / {constellations.length}</span><button type="button" className="text-button" onClick={() => setSelected(index+1)} disabled={index >= lastUnlocked}>다음 별자리 <ChevronRight size={15}/></button></div>
    {index === constellations.length - 1 && complete && <p className="universe-foot">모든 별자리를 완성했어요. 계속 기록해 나만의 우주를 채워보세요.</p>}
  </section>;
}
