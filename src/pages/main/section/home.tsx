import React from "react";
import {useSelector} from "react-redux";
import config from "@Data/config";
import {RootState} from "@Store/index";
import translations from "@Data/i18n";
import {FaArrowDown, FaGithub} from "react-icons/fa6";
import {Button} from "@mui/material";
import CountUp from "@Pages/main/components/countup";
import HeroConsole from "@Pages/main/components/console";

const HomeSection = () => {
    const language = useSelector((state: RootState) => state.language.value) as 'ko' | 'en';
    const t = translations[language];

    return (
        <section id="s_home" className="section hero-dark">
            <div className="hero-stars">
                {[...Array(40)].map((_, i) => (
                    <div
                        key={i}
                        className="hero-star"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            width: `${Math.random() * 2 + 0.5}px`,
                            height: `${Math.random() * 2 + 0.5}px`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${Math.random() * 4 + 3}s`
                        }}
                    />
                ))}
            </div>
            <div className="hero-shell">
                <div className="hero-copy">
                    <div className="hero-kicker">{t.hero.kicker}</div>
                    <h1 className="hero-title">
                        {/* 인사말은 언어마다 문장 구조가 달라 이름만 갈아끼울 수 없습니다 */}
                        {language === 'ko' ? (
                            <>안녕하세요,<br/><em>{config.profile.name.ko}</em>입니다.</>
                        ) : (
                            <>Hello I'm<br/><em>{config.profile.name.en}</em></>
                        )}
                    </h1>
                    <p className="hero-desc">
                        {t.hero.desc}
                    </p>
                    <div className="hero-actions">
                        <Button
                            className="hero-primary"
                            onClick={() => {
                                const next = document.getElementById('s_project');
                                if (next != null) {
                                    next.scrollIntoView({behavior: 'smooth', block: 'start'});
                                }
                            }}
                        >
                            {t.hero.ctaProject}
                            <FaArrowDown/>
                        </Button>
                        <a className="hero-secondary" href="https://github.com/twinkle-ai-labs" target="_blank"
                           rel="noreferrer">
                            <FaGithub/>
                            GitHub
                        </a>
                    </div>
                </div>
                <div className="hero-visual">
                    <HeroConsole/>
                </div>
            </div>
            <div className="stats-bar">
                <div className="stats-bar-inner">
                    <div className="stats-bar-item">
                        <strong><CountUp value={5}/><span>+</span></strong>
                        <p>{t.stats.years}</p>
                    </div>
                    <div className="stats-bar-item">
                        {/* 근거: older.md §2-4·§2-6 · S3 slide 4 */}
                        <strong><CountUp value={11}/></strong>
                        <p>{t.stats.projects}</p>
                    </div>
                    <div className="stats-bar-item">
                        <strong>3 → 1</strong>
                        <p>{t.stats.searchPrograms}</p>
                    </div>
                    <div className="stats-bar-item">
                        <strong>42</strong>
                        <p>{t.stats.refunds}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};


export default HomeSection;
