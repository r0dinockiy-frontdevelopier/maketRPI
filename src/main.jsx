import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const sections = [
  { id: 'studio', label: 'Студия', title: <>Вдохновение<br />в каждой детали</>, description: 'Откройте новые направления и познакомьтесь с тем, что мы подготовили для вас.' },
  { id: 'projects', label: 'Проекты', title: 'Наши проекты', description: 'Здесь появятся проекты, над которыми мы работаем.' },
  { id: 'approach', label: 'Подход', title: 'Наш подход', description: 'От первой идеи до результата — внимание к каждой детали.' },
  { id: 'team', label: 'Команда', title: 'Наша команда', description: 'Здесь вы сможете познакомиться с нашей командой.' },
  { id: 'notes', label: 'Заметки', title: 'Наши заметки', description: 'Здесь появятся идеи, истории и новости студии.' },
  { id: 'contact', label: 'Написать', title: 'Давайте знакомиться', description: 'Здесь будет информация для связи с нами.' },
];

function App() {
  const [active, setActive] = useState(() => sections.some((section) => section.id === window.location.hash.slice(1)) ? window.location.hash.slice(1) : 'studio');
  useEffect(() => {
    const syncHash = () => setActive(sections.some((section) => section.id === window.location.hash.slice(1)) ? window.location.hash.slice(1) : 'studio');
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);
  const current = sections.find((section) => section.id === active);

  return (
    <div className="page">
      <header className="header">
        <a className="logo" href="#studio" onClick={() => setActive('studio')}>STUDIO №7</a>
        <nav className="navigation" aria-label="Основная навигация">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'page' : undefined} onClick={() => setActive(id)}>{label}</a>
          ))}
        </nav>
        <a className="button header-button" href="#contact" onClick={() => setActive('contact')}>Начать</a>
      </header>
      <main>
        <section className="hero" aria-live="polite">
          <div className="hero-copy">
            <p className="eyebrow">ПРОСТРАНСТВО ДЛЯ НОВОГО</p>
            <h1>{current.title}</h1>
            <p className="description">{current.description}</p>
            <a className="button catalog-button" href="#projects" onClick={() => setActive('projects')}>Открыть каталог</a>
          </div>
          <div className="art-frame" aria-hidden="true"><div className="art-panel"><div className="circle circle-large" /><div className="circle circle-small" /></div></div>
        </section>
        <div className="features" aria-label="Этапы работы">
          {['Идея', 'Подход', 'Результат'].map((label, index) => <div className="feature" key={label}><span>0{index + 1}</span><strong>{label}</strong></div>)}
        </div>
      </main>
      <footer>ВАРИАНТ 08 / 30</footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);

