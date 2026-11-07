/**
 * UI 껍데기(섹션 제목, 라벨, 버튼 등) 문자열 카탈로그.
 *
 * 프로젝트·경력처럼 구조가 있는 콘텐츠는 이 파일이 아니라 각 데이터 파일에서
 * 필드 단위로 {ko, en} (LocalizedText) 를 들고 있습니다. @Utils/i18n 참고.
 */
export interface ITranslations {
    nav: {
        home: string;
        profile: string;
        career: string;
        project: string;
        skill: string;
    };
    hero: {
        kicker: string;
        desc: string;
        ctaProject: string;
    };
    stats: {
        years: string;
        projects: string;
        searchPrograms: string;
        refunds: string;
    };
    language: {
        /** 셀렉트 박스에 노출되는 언어 이름 — 현재 언어 기준으로 표기합니다. */
        ko: string;
        en: string;
        select: string;
        current: string;
    };
    profile: {
        eyebrow: string;
        title: string[];
        subtitle: string;
        factCareer: string;
        factEducation: string;
        factCurrent: string;
        factScope: string;
        careerValue: string;
        careerNote: string;
        educationValue: string;
        educationNote: string;
        currentValue: string;
        currentNote: string;
        scopeValue: string;
        scopeNote: string;
        certLabel: string;
        certificates: string[];
        /** 머리글 바로 아래에 붙는 역할·기술 태그 */
        tags: string[];
        /** 섹션 안의 하위 블록 — 어떻게 일하는가 (DevOps 도식이 왜 있는지 알려 줍니다) */
        howEyebrow: string;
        howTitle: string;
        capabilities: { title: string; desc: string }[];
        /** DevOps 인피니티 다이어그램의 단계명 — Dev 루프 4개, Ops 루프 4개. */
        devopsFlow: { dev: string[]; ops: string[] };
        devopsCaption: string;
        devopsLoop: string;
    };
    experience: {
        eyebrow: string;
        title: string[];
        subtitle: string;
        corporate: string;
        freelance: string;
        countSuffix: string;
        features: string;
        projects: string;
        start: string;
        end: string;
        joined: string;
        left: string;
        ongoing: string;
        maintaining: string;
        period: string;
        jumpBadge: string;
        logoAlt: string;
    };
    project: {
        eyebrow: string;
        title: string[];
        subtitle: string;
        keyAchievements: string;
        /** 메인 카드 겉면의 세 줄 라벨 */
        storyProblem: string;
        storyAction: string;
        storyResult: string;
        techStack: string;
        close: string;
        prev: string;
        next: string;
        tableOfContents: string;
    };
    skill: {
        eyebrow: string;
        title: string[];
        subtitle: string;
        groups: Record<'backend' | 'product' | 'data' | 'infra' | 'integration', { title: string; summary: string }>;
        contexts: Record<
            'naviServer' | 'biometricsApi' | 'routeClient' | 'libraryApp' | 'phpMaintenance' | 'portfolio' |
            'naviData' | 'libraryData' | 'bookTracking' | 'archive' | 'ordaDeploy' | 'ordaMonitoring' |
            'alm' | 'biometricsMessaging' | 'robotPoc',
            { label: string; desc: string }
        >;
    };
    badge: {
        twinkle: string;
        modalTitle: string;
        modalDesc: string[];
    };
    space: {
        title: string;
        desc: string[];
        loading: string;
        loadingTips: string[];
        guide: {
            name: string;
            next: string;
            starLabel: string;
            intro: string[];
            complete: string[];
        };
    };
    error: {
        badge: string;
        title: string;
        titleAccent: string;
        desc: string;
        home: string;
        space: string;
    };
    /** /files — 키로 여는 문서함 */
    files: {
        badge: string;
        title: string;
        titleAccent: string;
        desc: string;
        keyLabel: string;
        keyPlaceholder: string;
        show: string;
        hide: string;
        note: string;
        size: string;
        updated: string;
        download: string;
        working: string;
        done: string;
        emptyKey: string;
        wrongKey: string;
        failed: string;
    };
}

const translations: Record<'ko' | 'en', ITranslations> = {
    ko: {
        nav: {
            home: 'Home',
            profile: 'Profile',
            career: 'Experience',
            project: 'Projects',
            skill: 'Skills',
        },
        hero: {
            kicker: 'Backend Engineer',
            desc: '위치 기반 서비스 오르다의 백엔드 설계와 서버 운영, PG 결제·환급 연동을 맡았습니다. 2026-10-01 장애에 대응했고, 후속 조치는 부하 재현으로 검증하지 않았습니다. 당시 포트폴리오에 기록한 도서 검색 과제에서는 미들웨어를 걷어 유지보수 프로그램을 3개에서 1개로 줄였습니다.',
            ctaProject: '프로젝트 보기',
        },
        stats: {
            years: 'YEARS · 2026-11 기준 정규직 경력 합산',
            projects: '참여 프로젝트 · 당시 포트폴리오의 이전 직장 9건 + 현 직장 2건',
            searchPrograms: '도서 검색 유지보수 프로그램 · 당시 포트폴리오의 2021.01–02 과제 기록',
            refunds: '오르다 환급 · 2026-09-22 상용 첫 회차, 미션 3개 대사 · PG 전건 성공, 대상·처리 수 일치',
        },
        language: {
            ko: 'Korean',
            en: 'English',
            select: '언어 선택',
            current: '현재 언어',
        },
        profile: {
            eyebrow: 'Profile',
            /* [0] 은 역할, 강조되는 이름은 config 의 프로필에서 가져옵니다. */
            title: ['백엔드 엔지니어'],
            subtitle: '내비게이션 회사에서 위치 기반 서비스의 서버 설계와 운영을 맡고 있습니다.',
            factCareer: '경력',
            factEducation: '학력',
            factCurrent: '현재',
            factScope: '도메인',
            careerValue: '만 5년',
            careerNote: '2026-11 기준 · 정규직 경력 합산',
            educationValue: '컴퓨터공학 학사',
            educationNote: '4년제 학사 학위',
            currentValue: '아이나비시스템즈',
            currentNote: 'Backend Engineer · 주임 연구원',
            scopeValue: '내비게이션 · 위치 기반',
            scopeNote: '내비 서버 유지보수 참여 · 스탬프 위치 인증 · 내비 로그 통계',
            certLabel: 'Certifications',
            certificates: ['리눅스마스터 2급', 'SQL 개발자', '정보처리기사'],
            tags: ['Backend Engineer', 'DevOps', '아키텍처 설계', 'Spring', 'Kotlin', 'AWS'],
            howEyebrow: 'How Do I Work',
            howTitle: '설계·배포·운영에서 맡은 일',
            capabilities: [
                {title: '설계와 개선 결정', desc: '오르다 서버·인프라 설계와 운영을 맡습니다. 성능 작업에서는 제가 결정·배포하고, Claude Code가 분석·구현·측정했습니다.'},
                {title: '집계 구조 설계', desc: '내비 통계 서버에서 AIR·Toyota 모듈을 나누고, 도메인 포트와 BigQuery·MySQL 접근 구현을 분리했습니다.'},
                {title: '개발 배포 자동화', desc: '오르다 개발 배포에 Docker·Jenkins를 사용합니다. 상용은 JAR를 올린 뒤 한 대씩 수동으로 재기동합니다.'},
                {title: '운영 관측', desc: '오르다의 Prometheus·Grafana 지표로 장애를 분석합니다. 규칙의 발화 상태는 대시보드에서 확인하며, Alertmanager가 없어 메트릭 알림은 발송하지 않습니다.'},
            ],
            devopsFlow: {
                dev: ['설계', '개발', '빌드', '테스트'],
                ops: ['배포', '운영', '관측', '개선'],
            },
            devopsCaption: '설계에서 개선으로 순환하는 DevOps 흐름',
            devopsLoop: '관측에서 얻은 지표를 다시 설계로 되돌리는 지속 개선 루프',
        },
        experience: {
            eyebrow: 'Experience',
            title: ['회사·프로젝트별로 정리한', '담당 업무'],
            subtitle: '정규직과 프리랜서를 넘나들며 맡았던 회사·프로젝트별 핵심 역할을 시간순으로 정리했습니다.',
            corporate: 'Corporate Experience',
            freelance: 'Freelance & Contract Projects',
            countSuffix: '개',
            features: 'Features',
            projects: 'Projects',
            start: '시작',
            end: '완료',
            joined: '입사',
            left: '퇴사',
            ongoing: '재직중',
            maintaining: '유지보수중',
            period: '기간',
            jumpBadge: 'Projects에서 보기 ↓',
            logoAlt: '로고',
        },
        project: {
            eyebrow: 'Projects',
            title: ['프로젝트별로 정리한', '역할과 성과'],
            subtitle: '문제 → 한 일 → 결과로 적었습니다. 카드를 누르면 구현 방식과 판단 이유, 검증한 범위를 확인할 수 있습니다.',
            keyAchievements: 'Key Achievements',
            storyProblem: '문제',
            storyAction: '한 일',
            storyResult: '결과',
            techStack: 'Tech Stack',
            close: '프로젝트 상세 닫기',
            prev: '이전 프로젝트',
            next: '다음 프로젝트',
            tableOfContents: '프로젝트 상세 목차',
        },
        skill: {
            eyebrow: 'Skills',
            title: ['프로젝트로 보는', '기술 경험'],
            subtitle: '업무에서 쓴 기술과 개발 브랜치·PoC·개인 프로젝트의 경험 범위를 함께 적었습니다.',
            groups: {
                backend: {title: 'Backend', summary: '통계 서버·생체인증 API 개발과 오르다 경로 호출의 후속 구현입니다.'},
                product: {title: 'Web / App', summary: '도서관 앱 개선, PHP 사이트 유지보수와 개인 포트폴리오 작업입니다.'},
                data: {title: 'Data / Batch', summary: '통계 집계, 도서 조회·동기화와 보관 기록 파기 구성입니다.'},
                infra: {title: 'Infra / Operation', summary: '개발 배포·상용 수동 절차·관측과 도구 연동 경험을 구분했습니다.'},
                integration: {title: 'Integration / PoC', summary: '생체인증 통신과 로봇 제어 연결 — 본인 이력서·당시 포트폴리오에 기록한 경험입니다.'},
            },
            contexts: {
                naviServer: {label: '내비 통계', desc: 'Kotlin·Spring Boot로 통합통계 서버를 개발했습니다. Gradle로 빌드를 구성했습니다.'},
                biometricsApi: {label: '생체인증 API', desc: '서버 API와 관리자 대시보드를 구현했습니다. JPA·QueryDSL 사용은 이 서버의 코드로 확인했습니다.'},
                routeClient: {label: '오르다 경로 호출', desc: 'WebFlux의 WebClient·코루틴으로 외부 호출을 전환한 구현입니다 — 아직 개발 브랜치. 실제 경로 엔진을 대상으로 검증하지 않았고 응답 시간 단축도 입증하지 않았습니다.'},
                libraryApp: {label: '도서관 앱', desc: '웹뷰·화면 분기·추천 메뉴를 개선했습니다. 당시 포트폴리오에 기록한 경험이며 앱 소스는 재검증하지 못했습니다.'},
                phpMaintenance: {label: '사이트 유지보수', desc: '새생명선교회 PHP 사이트의 코드 분리·예외 기록·오류 수정에 참여했습니다. 공용 계정의 개인별 기여와 변경의 배포 여부는 미확인입니다.'},
                portfolio: {label: '개인 프로젝트', desc: '이 포트폴리오의 화면을 구성하는 기술입니다. 이 항목은 개인 프로젝트 경험으로 한정했습니다.'},
                naviData: {label: '내비 통계', desc: 'BigQuery 조회·MySQL 집계 저장·정기 실행과 대시보드 캐시를 구현했습니다. 원격 main의 코드로 확인한 범위입니다.'},
                libraryData: {label: '도서관 조회', desc: '검색페이지는 PostgreSQL, 앱은 MS-SQL을 사용했습니다. Spring MVC·MyBatis 사용은 당시 포트폴리오 기준이며 소스는 재검증하지 못했습니다.'},
                bookTracking: {label: '도서 위치 추적', desc: 'MongoDB 기반 관리 기능과 정기 동기화 배치를 구현했습니다. 이 과제에서 사용한 경험으로 한정했습니다.'},
                archive: {label: '분리보관소', desc: '오르다 보관 기록 파기 서비스의 Quartz 구성입니다. 상용 사용 여부는 확인하지 못했습니다.'},
                ordaDeploy: {label: '오르다 배포', desc: 'AWS 서버 운영을 맡았습니다. Docker·Jenkins는 개발 배포에 사용하고, 상용은 JAR 업로드 뒤 한 대씩 수동 재기동합니다.'},
                ordaMonitoring: {label: '오르다 관측', desc: '서버 지표 수집과 대시보드를 구성했습니다. 규칙의 발화 상태는 확인하지만 Alertmanager가 없어 메트릭 알림은 발송하지 않습니다.'},
                alm: {label: 'ALM 도구', desc: 'KIC 인턴 때 Linux 서버 구성과 도구 연동을 맡았다고 당시 포트폴리오에 기록했습니다. 산출물은 확인하지 못했습니다.'},
                biometricsMessaging: {label: '생체인증 통신', desc: '장비 Socket 연동과 ActiveMQ 비동기 이벤트·WebSocket 화면 갱신을 다뤘습니다. 소스와 성능 효과는 재검증하지 않았습니다.'},
                robotPoc: {label: '로봇 PoC', desc: 'ROS Bridge 기반 Java 라이브러리와 Vert.x 이벤트 처리로 이동·충전 제어를 연결했습니다. PoC 경험이며 상용 출시는 확인하지 않았습니다.'},
            },
        },
            badge: {
                twinkle: 'Twinkle Space',
                modalTitle: 'Twinkle Space',
                modalDesc: [
                    'Twinkle Space는 Three.js로 만든 미니 SF 도시를 캐릭터가 직접 걸어 다니며 탐험하는 공간입니다.',
                    'WASD나 화살표 키, 화면의 조이스틱으로 이동하고, Shift로 달리고, Space로 점프할 수 있어요.',
                    '반짝이는 표식이 보이는 건물은 안으로 들어가 내부까지 둘러볼 수 있습니다.'
                ],
            },
            space: {
                title: 'Twinkle Space',
                desc: [
                    'Three.js 엔진으로 만든 미니 SF 도시를 자유롭게 걸어 다니는 공간입니다.',
                    'WASD/화살표 키나 조이스틱으로 이동하고, Shift로 달리고, Space로 점프해보세요.',
                    '반짝이는 표식이 있는 건물은 안으로 들어가 내부까지 탐험할 수 있습니다.'
                ],
                loading: '로딩중',
                loadingTips: [
                    'Tip. W A S D 또는 화살표 키로 이동할 수 있어요.',
                    'Tip. Shift를 누르거나 조이스틱을 끝까지 밀면 달릴 수 있어요.',
                    'Tip. Space 또는 점프 버튼으로 뛰어오를 수 있어요.',
                    'Tip. 벽에 붙어 앞으로 계속 밀면 벽을 타고 올라갈 수 있어요.',
                    'Tip. 벽에 매달린 채 Space를 누르면 벽을 차고 뛰어내려요.',
                    'Tip. 하늘로 솟은 파란 빛기둥 아래에 별 조각이 있어요.',
                    'Tip. 벽 너머로 보이는 빛기둥은 건물 안에 있다는 뜻 — 입구로 들어가 보세요.'
                ],
                guide: {
                    name: '별이',
                    next: '클릭 / Enter',
                    starLabel: '별 조각',
                    intro: [
                        '안녕? 👋 Twinkle Space에 온 걸 환영해!',
                        '나는 이 도시의 길잡이 별, 별이야. 도시 여기저기에 별 조각 {count}개가 흩어져 있어.',
                        '하늘로 솟은 파란 빛기둥을 따라가 봐. 그 아래에 별 조각이 있어!',
                        '몇 개는 건물 안에 숨어 있어. 벽을 뚫고 보이는 빛기둥이 그거야 — 입구를 찾아서 들어가면 돼. 그럼 잘 부탁해! ✨'
                    ],
                    complete: [
                        '우와… 별 조각을 전부 모았어! 🎉',
                        '고마워, 덕분에 도시가 한층 더 반짝이게 됐어.',
                        '이제 마음껏 도시를 둘러봐. 건물 안에도 볼거리가 숨어 있을지 몰라! ✨'
                    ]
                }
            },
            error: {
                badge: 'Error 404',
                title: '길을 잃은',
                titleAccent: '페이지',
                desc: '찾으시는 주소가 사라졌거나, 처음부터 없던 페이지예요. 홈으로 돌아가거나 우주를 한 바퀴 걸어보세요.',
                home: '홈으로 돌아가기',
                space: 'Twinkle Space 둘러보기',
            },
            files: {
                badge: 'Files',
                title: '키로 여는',
                titleAccent: '문서함',
                desc: '이력서와 포트폴리오는 암호화된 채 실려 있습니다. 전달받은 키를 넣으면 이 기기 안에서 풀려 내려받아집니다 — 키는 어디로도 보내지 않습니다.',
                keyLabel: '키',
                keyPlaceholder: '전달받은 키를 입력하세요',
                show: '키 보이기',
                hide: '키 숨기기',
                note: '복호화는 브라우저 안에서만 일어납니다. 키가 틀리면 파일은 열리지 않습니다.',
                size: '크기',
                updated: '갱신',
                download: '내려받기',
                working: '여는 중…',
                done: '내려받았습니다',
                emptyKey: '먼저 키를 입력하세요.',
                wrongKey: '키가 맞지 않습니다.',
                failed: '파일을 가져오지 못했습니다. 잠시 뒤 다시 시도해 주세요.',
            },
        },
    en: {
        nav: {
            home: 'Home',
            profile: 'Profile',
            career: 'Experience',
            project: 'Projects',
            skill: 'Skills',
        },
        hero: {
            kicker: 'Backend Engineer',
            desc: 'I am responsible for backend design, server operations and payment/refund integration for ORDA, a location-based service. I responded to the October 1, 2026 outage; the follow-up changes have not been validated by reproducing its load. My earlier portfolio records the library search upgrade: I removed the middleware, reducing the programs to maintain from three to one.',
            ctaProject: 'View Projects',
        },
        stats: {
            years: 'YEARS · combined full-time roles as of Nov 2026',
            projects: 'PROJECTS CONTRIBUTED TO · 9 at my former employer, listed in my earlier portfolio, plus 2 at my current employer',
            searchPrograms: 'Library search programs to maintain · Jan–Feb 2021 project, per my earlier portfolio',
            refunds: 'ORDA refunds · first production round, 3 missions, 2026-09-22 · all PG responses successful; expected/processed counts matched',
        },
        language: {
            ko: 'Korean',
            en: 'English',
            select: 'Select language',
            current: 'Current language',
        },
        profile: {
            eyebrow: 'Profile',
            /* [0] 은 역할, 강조되는 이름은 config 의 프로필에서 가져옵니다. */
            title: ['Backend Engineer'],
            subtitle: 'Responsible for server design and operations for a location-based service at a navigation company.',
            factCareer: 'Experience',
            factEducation: 'Education',
            factCurrent: 'Current',
            factScope: 'Domain',
            careerValue: '5+ years',
            careerNote: 'Combined full-time roles · Nov 2026',
            educationValue: 'B.S. in Computer Science',
            educationNote: "Four-year bachelor's degree",
            currentValue: 'INAVI Systems',
            currentNote: 'Backend Engineer · Associate Researcher',
            scopeValue: 'Navigation · location-based',
            scopeNote: 'Navigation server maintenance contributions · stamp location verification · navigation log statistics',
            certLabel: 'Certifications',
            certificates: ['Linux Master Level 2', 'SQL Developer (SQLD)', 'Engineer Information Processing'],
            tags: ['Backend Engineer', 'DevOps', 'Architecture', 'Spring', 'Kotlin', 'AWS'],
            howEyebrow: 'How Do I Work',
            howTitle: 'My work in design, deployment and operations',
            capabilities: [
                {title: 'Design and Improvement Decisions', desc: 'I own ORDA server and infrastructure design and operations. For performance work, I made decisions and deployed; Claude Code analyzed, implemented and measured.'},
                {title: 'Aggregation Design', desc: 'In the navigation statistics server, I separated AIR and Toyota modules and kept domain ports separate from BigQuery and MySQL access implementations.'},
                {title: 'Development Delivery', desc: 'Docker and Jenkins support ORDA development deployments. In production, I upload the JAR and manually restart servers one at a time.'},
                {title: 'Observability', desc: 'I use ORDA metrics in Prometheus and Grafana to investigate incidents. Firing rules are visible on the dashboard; metric notifications are not sent because Alertmanager is not configured.'},
            ],
            devopsFlow: {
                dev: ['Design', 'Code', 'Build', 'Test'],
                ops: ['Deploy', 'Operate', 'Monitor', 'Improve'],
            },
            devopsCaption: 'The DevOps loop running from design through improvement',
            devopsLoop: 'A continuous improvement loop that feeds observed metrics back into design',
        },
        experience: {
            eyebrow: 'Career',
            title: ['My responsibilities,', 'by company and project'],
            subtitle: 'The core roles I held at each company and project, across full-time and freelance work, in chronological order.',
            corporate: 'Corporate Experience',
            freelance: 'Freelance & Contract Projects',
            countSuffix: '',
            features: 'Features',
            projects: 'Projects',
            start: 'Start',
            end: 'End',
            joined: 'Joined',
            left: 'Left',
            ongoing: 'Current',
            maintaining: 'Maintaining',
            period: 'Period',
            jumpBadge: 'See in Projects ↓',
            logoAlt: 'logo',
        },
        project: {
            eyebrow: 'Projects',
            title: ['Roles and results,', 'by project'],
            subtitle: 'Each project follows problem → what I did → result. Open a card for implementation details, decisions and the scope of verification.',
            keyAchievements: 'Key Achievements',
            storyProblem: 'Problem',
            storyAction: 'What I did',
            storyResult: 'Result',
            techStack: 'Tech Stack',
            close: 'Close project details',
            prev: 'Previous project',
            next: 'Next project',
            tableOfContents: 'Project detail contents',
        },
        skill: {
            eyebrow: 'Skills',
            title: ['Technical experience,', 'by project'],
            subtitle: 'Each technology is tied to its use at work, on a development branch, in a proof of concept or in a personal project.',
            groups: {
                backend: {title: 'Backend', summary: 'Analytics and biometrics APIs, plus development work on ORDA’s outbound route calls.'},
                product: {title: 'Web / App', summary: 'Library app improvements, PHP site maintenance and this personal portfolio.'},
                data: {title: 'Data / Batch', summary: 'Analytics aggregation, library queries and synchronization, and retention cleanup.'},
                infra: {title: 'Infra / Operation', summary: 'Development deployment, manual production procedures, monitoring and tool integration.'},
                integration: {title: 'Integration / PoC', summary: 'Biometric device communication and robot controls — experience recorded in my résumé and earlier portfolio.'},
            },
            contexts: {
                naviServer: {label: 'Navi analytics', desc: 'Built the integrated analytics server with Kotlin and Spring Boot, using Gradle for builds.'},
                biometricsApi: {label: 'Biometrics API', desc: 'Implemented server APIs and an admin dashboard. JPA and QueryDSL usage is confirmed in this server’s code.'},
                routeClient: {label: 'ORDA route calls', desc: 'Outbound calls were changed to WebFlux’s WebClient with coroutines — development branch only. Not tested against the route engine, with no demonstrated latency gain.'},
                libraryApp: {label: 'Library app', desc: 'Improved WebView behavior, screen flow and recommendation menus. Recorded in my earlier portfolio; the app source has not been reverified.'},
                phpMaintenance: {label: 'Site maintenance', desc: 'Contributed to code separation, exception logging and bug fixes on the New Life Mission PHP site. Individual contributions under the shared account and deployment of the changes remain unverified.'},
                portfolio: {label: 'Personal project', desc: 'These technologies power this portfolio’s interface. This entry covers personal project experience.'},
                naviData: {label: 'Navi analytics', desc: 'Implemented BigQuery reads, MySQL aggregate storage, scheduled jobs and dashboard caching. This scope is confirmed in the remote main branch.'},
                libraryData: {label: 'Library queries', desc: 'The search page used PostgreSQL; the app used MS-SQL. Spring MVC and MyBatis usage is recorded in my earlier portfolio; the source has not been reverified.'},
                bookTracking: {label: 'Book tracking', desc: 'Built MongoDB-backed admin features and scheduled synchronization. My MongoDB experience is specific to this project.'},
                archive: {label: 'Archive service', desc: 'Quartz configuration for ORDA’s retention cleanup service. Production use has not been verified.'},
                ordaDeploy: {label: 'ORDA deployment', desc: 'Responsible for AWS server operations. Docker and Jenkins support development deployments; production uses JAR uploads and manual restarts, one server at a time.'},
                ordaMonitoring: {label: 'ORDA monitoring', desc: 'Set up server metric collection and dashboards. Rule firing states are visible, but no metric notifications are sent because Alertmanager is not configured.'},
                alm: {label: 'ALM tools', desc: 'My earlier portfolio records Linux server setup and tool integration during my KIC internship. The deliverables have not been verified.'},
                biometricsMessaging: {label: 'Biometric devices', desc: 'Worked on Socket device integration, asynchronous ActiveMQ events and WebSocket screen updates. Source code and performance effects have not been independently verified.'},
                robotPoc: {label: 'Robot PoC', desc: 'Connected movement and charging controls through a ROS Bridge Java library and Vert.x event handling. This was a proof of concept; a production release has not been verified.'},
            },
        },
            badge: {
                twinkle: 'Twinkle Space',
                modalTitle: 'Twinkle Space',
                modalDesc: [
                    'Twinkle Space is a miniature sci-fi city built with Three.js that you walk around and explore in person.',
                    'Move with WASD or the arrow keys (or the on-screen joystick), hold Shift to run, and press Space to jump.',
                    'Buildings marked with a glowing beacon can be entered — walk inside to look around.'
                ],
            },
            space: {
                title: 'Twinkle Space',
                desc: [
                    'A miniature sci-fi city built with the Three.js engine, free to walk around.',
                    'Move with WASD/arrow keys or the joystick, hold Shift to run, and press Space to jump.',
                    'Buildings marked with a glowing beacon can be entered and explored inside.'
                ],
                loading: 'Loading...',
                loadingTips: [
                    'Tip. Move with W A S D or the arrow keys.',
                    'Tip. Hold Shift or push the joystick all the way to run.',
                    'Tip. Press Space or the jump button to leap.',
                    'Tip. Push into a wall and keep holding forward to climb it.',
                    'Tip. While hanging on a wall, press Space to kick off it.',
                    'Tip. A star shard waits under every blue beam rising into the sky.',
                    'Tip. A beam visible through a wall means the shard is indoors — find the entrance and step in.'
                ],
                guide: {
                    name: 'Byeol',
                    next: 'Click / Enter',
                    starLabel: 'Star shards',
                    intro: [
                        'Hi there! 👋 Welcome to Twinkle Space!',
                        "I'm Byeol, the guide star of this city. {count} star shards are scattered around town.",
                        'Follow the blue beams of light rising into the sky — a shard waits under each one!',
                        'A few are hidden indoors. Those are the beams you can see through walls — find the entrance and walk right in. Good luck! ✨'
                    ],
                    complete: [
                        'Wow… you found every single star shard! 🎉',
                        'Thank you — the city shines a little brighter because of you.',
                        'Feel free to keep exploring. Who knows what else is hiding inside the buildings! ✨'
                    ]
                }
            },
            error: {
                badge: 'Error 404',
                title: 'This page went',
                titleAccent: 'off the map',
                desc: "The address you're looking for has moved, or never existed. Head back home — or take a walk through space instead.",
                home: 'Back to home',
                space: 'Explore Twinkle Space',
            },
            files: {
                badge: 'Files',
                title: 'Documents behind',
                titleAccent: 'a key',
                desc: 'The résumé and portfolio are stored encrypted. Enter the key you were given and they are decrypted on this device and downloaded — the key never leaves your browser.',
                keyLabel: 'Key',
                keyPlaceholder: 'Enter the key you were given',
                show: 'Show key',
                hide: 'Hide key',
                note: 'Decryption happens only in your browser. With the wrong key, nothing opens.',
                size: 'Size',
                updated: 'Updated',
                download: 'Download',
                working: 'Opening…',
                done: 'Downloaded',
                emptyKey: 'Enter the key first.',
                wrongKey: 'That key does not match.',
                failed: 'Could not fetch the file. Please try again shortly.',
            },
        },
};

export default translations;
