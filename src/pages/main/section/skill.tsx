import React from 'react';
import translations from '@Data/i18n';
import {useLocale} from '@Utils/i18n';

/** 기술명은 한 벌로 두고, 사용 맥락은 번역의 키로 연결해 순서를 바꿔도 설명이 어긋나지 않게 합니다. */
const skillGroups = [
    {
        id: 'backend',
        sections: [
            /* 근거: navi.md §1.1 · server-united-navi-stats 904683b·00dc6ca */
            {id: 'naviServer', items: ['Kotlin', 'Spring Boot', 'Gradle']},
            /* 근거: older.md §3·§5 · S7 BiometricsAPI */
            {id: 'biometricsApi', items: ['Java', 'Spring Boot', 'Spring Security', 'JPA / QueryDSL', 'Maven']},
            /* 근거: orda.md §0·§3.4 · server-orda-stamp 457a87f0·4572b50c */
            {id: 'routeClient', items: ['Spring WebFlux / WebClient', 'Kotlin Coroutines']},
        ],
    },
    {
        id: 'product',
        sections: [
            /* 근거: older.md §1-1·§1-3·§1-4 · S3 슬라이드 7·8 */
            {id: 'libraryApp', items: ['Kotlin (Android)', 'Swift (iOS)', 'JSP', 'jQuery', 'Bootstrap']},
            /* 근거: older.md §2-3·§3 · S8 newlife2/legacy */
            {id: 'phpMaintenance', items: ['PHP']},
            /* 근거: older.md §5-1 · portfolio */
            {id: 'portfolio', items: ['React', 'TypeScript']},
        ],
    },
    {
        id: 'data',
        sections: [
            /* 근거: navi.md §1.1·§2 · server-united-navi-stats 00dc6ca */
            {id: 'naviData', items: ['BigQuery', 'MySQL', 'Spring @Scheduled', 'Caffeine']},
            /* 근거: older.md §1-1·§1-4 · S3 슬라이드 7·9 */
            {id: 'libraryData', items: ['Spring MVC', 'MyBatis', 'PostgreSQL', 'MS-SQL']},
            /* 근거: older.md §3·§5-2 · S6 EzScanAPI */
            {id: 'bookTracking', items: ['MongoDB', 'Spring @Scheduled']},
            /* 근거: orda.md §0·§3.8 · server-orda-stamp-archive 8c09f01(근거 확인 판) */
            {id: 'archive', items: ['Quartz']},
        ],
    },
    {
        id: 'infra',
        sections: [
            /* 근거: orda.md §3.3·§5 · server-orda-stamp d39c6501(근거 확인 판), older.md §2-1 */
            {id: 'ordaDeploy', items: ['AWS EC2', 'Amazon RDS', 'Docker', 'Jenkins']},
            {id: 'ordaMonitoring', items: ['Prometheus', 'Grafana']},
            /* 근거: older.md §2-5·§3 · S3 슬라이드 13 */
            {id: 'alm', items: ['Linux', 'Jira', 'Confluence', 'Bitbucket', 'Crowd']},
        ],
    },
    {
        id: 'integration',
        sections: [
            /* 근거: older.md §2-4·§3 · S1·S2, S3 슬라이드 10~12 */
            {id: 'biometricsMessaging', items: ['ActiveMQ', 'WebSocket', 'Socket']},
            {id: 'robotPoc', items: ['ROS Bridge', 'Java', 'Vert.x', 'Socket.io']},
        ],
    },
] as const;

const SkillSection = () => {
    const {language} = useLocale();
    const t = translations[language].skill;

    return (
        <section id="s_skill" className="section skill-section">
            <div className="section-head">
                <p className="section-eyebrow">{t.eyebrow}</p>
                <h2 className="section-title">{t.title[0]}<br className="mobile"/> <em>{t.title[1]}</em></h2>
                <p className="section-subtitle">{t.subtitle}</p>
            </div>
            <div className="section-content">
                <div className="skill-matrix">
                    {skillGroups.map((group) => (
                        <article className="skill-row" key={group.id}>
                            <div className="skill-row-copy">
                                <h3>{t.groups[group.id].title}</h3>
                                <p>{t.groups[group.id].summary}</p>
                            </div>
                            <div className="skill-section-list">
                                {group.sections.map((section) => (
                                    <div className="skill-category" key={section.id}>
                                        <div className="skill-category-label">{t.contexts[section.id].label}</div>
                                        <div>
                                            <ul className="skill-tags">
                                                {section.items.map((skill) => (
                                                    <li key={skill}>{skill}</li>
                                                ))}
                                            </ul>
                                            <p>{t.contexts[section.id].desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SkillSection;
