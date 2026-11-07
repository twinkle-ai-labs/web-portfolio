import {
    FaGaugeHigh,
    FaLayerGroup,
    FaMobileScreenButton,
    FaRocket,
} from "react-icons/fa6";

import {SmartLibraryTopologyDiagram} from "@Components/project/diagram";
import type {IProject} from "./projects/types";
import orda from "./projects/orda";
import navigationStatistics from "./projects/navigation-statistics";

import SmartLibraryDeviceImg from '@Images/smart_library.png';
import SmartLibraryAppImg from '@Images/smart_library_app.png';
import SmartLibrarySearchImg from '@Images/smart_library_search.png';
import SmartLibrarySearchBeforeImg from '@Images/smart_library_search_before.png';
import SmartLibrarySearchAfterImg from '@Images/smart_library_search_after.png';
import SmartLibraryArtilleryBeforeImg from '@Images/smart_library_search_artillery_before.png';
import SmartLibraryArtilleryAfterImg from '@Images/smart_library_search_artillery_after.png';

export type {
    IProjectMedia,
    IProjectBullet,
    IProjectStep,
    IProjectMetric,
    ProjectBlock,
    IProjectStory,
    IProjectChapter,
    IProject,
} from "./projects/types";

/* ==========================================================================
   프로젝트 데이터
   ========================================================================== */

const projects: IProject[] = [
    orda,
    navigationStatistics,
    {
        id: 'smart-library',
        title: {ko: '스마트도서관 검색·앱 고도화', en: 'Smart Library search and app upgrades'},
        period: {ko: '2021.01 - 2022.06', en: '2021.01 - 2022.06'},
        role: {ko: 'Full-Stack Engineer', en: 'Full-Stack Engineer'},
        summary: {
            ko: '검색과 앱을 각각 1인 과제로 담당 — 검색 미들웨어를 걷고 앱의 화면 분기·웹뷰 로딩을 정리했습니다.',
            en: 'I was the sole developer on each upgrade — removing search middleware and refining the app’s navigation and loading screens.',
        },
        metrics: [
            {
                value: '3 → 1',
                label: {
                    ko: '검색 유지보수 프로그램 · 당시 포트폴리오의 2021.01–02 과제 기록',
                    en: 'Search programs to maintain · Jan–Feb 2021 project, per my earlier portfolio',
                },
            },
            {
                value: '93ms',
                label: {
                    ko: '검색 p99 · Artillery 평균 100 req/s · 총 6,000 vusers · 측정 시점·서버 환경 미확인',
                    en: 'Search p99 · Artillery avg. 100 req/s · 6,000 total vusers · test date and server environment unknown',
                },
            },
            {
                value: '2',
                label: {
                    ko: '앱 배포 스토어 · 이력서·당시 포트폴리오 기준 · 출시일·현재 등록 상태 미확인',
                    en: 'Stores released to · per my resume and earlier portfolio · release dates and current listings unverified',
                },
            },
        ],
        impact: [
            {
                ko: '검색 — 구조·종속성·보안성 검토 후 RoutingDataSource로 기기 DB 직접 조회',
                en: 'Search — reviewed architecture, dependencies and security, then used RoutingDataSource to query kiosk databases directly',
            },
            {
                ko: '앱 — 화면 분기·추천 메뉴 통합, 웹뷰 로딩에 스플래시 적용',
                en: 'App — consolidated screens and recommendation menus; added a splash screen during WebView loading',
            },
        ],
        story: {
            problem: {
                ko: '검색은 소켓 통신에서 실패·지연이 발생했다. 앱은 기존 개발자 퇴사 후 유지보수가 어려웠다.',
                en: 'Socket communication caused search failures and delays. The app was hard to maintain after its previous developer left.',
            },
            action: {
                ko: '검색은 검토 후 기기 DB 직접 조회로 전환했다. 앱은 익숙한 스택으로 옮기고 화면·웹뷰 처리를 정리했다.',
                en: 'After reviewing the search architecture, I switched to direct kiosk DB queries. I moved the app to a familiar stack and simplified its screens and WebView handling.',
            },
            result: {
                ko: '당시 포트폴리오 기준 검색 유지보수 프로그램 3 → 1. 같은 부하의 검색 성능 개선율과 앱 동선 단축률은 검증하지 않았다.',
                en: 'Search programs to maintain: 3 → 1, per my earlier portfolio. Performance gains at matched load and reductions in app navigation steps remain unverified.',
            },
        },
        stacks: ['Java', 'Spring MVC', 'MyBatis', 'PostgreSQL · MS-SQL', 'Kotlin · Swift'],
        icon: <FaMobileScreenButton/>,
        thumbnail: {
            src: SmartLibraryDeviceImg,
            alt: {ko: '스마트도서관 무인 대출·반납 기기', en: 'Smart Library self-service loan kiosk'},
            frame: 'plain',
        },
        chapters: [
            /* 근거: older.md §1-1·§1-2·§1-3·§1-4 · S1 · S3 slide 6–9 */
            {
                id: 'overview',
                label: {ko: '개요', en: 'Overview'},
                title: {ko: '검색페이지와 앱 — 과제별로 맡은 일', en: 'My work on the search page and app'},
                icon: <FaRocket/>,
                lead: {
                    ko: '검색페이지와 모바일 앱 고도화를 각각 1인 과제로 맡았습니다. 관리자페이지와 도서 관련 부가 애플리케이션도 개발했습니다.',
                    en: 'I was the sole developer for the search-page upgrade and, separately, the mobile app upgrade. I also developed the admin page and supporting book applications.',
                },
                blocks: [
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '검색페이지 — 조회 경로 단순화', en: 'Search page — simplifying the query path'},
                                children: [
                                    {
                                        ko: '미들웨어 제거 가능성을 구조·종속성·보안성 관점에서 검토',
                                        en: 'Reviewed the architecture, dependencies and security to assess whether the middleware could be removed'
                                    },
                                    {
                                        ko: '기기 DB 직접 조회로 전환 — 당시 포트폴리오의 2021.01–02 과제 기록 기준 유지보수 프로그램 3 → 1',
                                        en: 'Switched to direct kiosk DB queries — search programs to maintain: 3 → 1, per the January–February 2021 project in my earlier portfolio'
                                    },
                                ],
                            },
                            {
                                text: {ko: '모바일 앱 — 유지보수할 기술 구성 정리', en: 'Mobile app — updating the stack for maintenance'},
                                children: [
                                    {
                                        ko: '기존 개발자 퇴사로 유지보수가 어려워져 주로 쓰던 기술로 전환',
                                        en: 'After the previous developer left, moved the app to a familiar stack to support ongoing maintenance'
                                    },
                                    {
                                        ko: 'Java·Spring MVC 기반 웹앱과 Kotlin·Swift 네이티브 영역의 화면·웹뷰 처리 개선',
                                        en: 'Improved screens and WebView handling across the Java/Spring MVC web app and Kotlin/Swift native components'
                                    },
                                    {
                                        ko: 'Play Store·App Store 배포는 이력서·당시 포트폴리오 기준 — 출시일·현재 등록 상태는 미확인',
                                        en: 'Play Store and App Store releases are documented in my resume and earlier portfolio — release dates and current listings remain unverified'
                                    },
                                ],
                            },
                            {
                                text: {ko: '부가 애플리케이션 개발', en: 'Supporting applications'},
                                children: [
                                    {
                                        ko: '관리자페이지·스케줄러 API·도서 상세정보 배치와 API 개발',
                                        en: 'Developed the admin page, scheduler API, and book-detail batch processing and API'
                                    },
                                    {
                                        ko: '타사 연계용 도서 검색 API와 납품용 검색페이지 개발',
                                        en: 'Developed a book-search API for third-party integration and a search page for customer installations'
                                    },
                                ],
                            },
                        ],
                    },
                ],
                aside: [
                    {
                        kind: 'metrics',
                        label: {ko: '성과와 관측', en: 'Outcomes and observations'},
                        items: [
                            {
                                value: '93ms',
                                label: {ko: '검색 p99 · Artillery 관측', en: 'Search p99 · Artillery observation'},
                                delta: {
                                    ko: '평균 100 req/s · 총 6,000 vusers · 측정 시점·서버 환경 미확인',
                                    en: 'Avg. 100 req/s · 6,000 total vusers · test date and server environment unknown',
                                },
                            },
                        ],
                    },
                ],
            },
            /* 근거: older.md §1-1·§1-2·§1-3·§4 · S1 · S3 slide 7·9 */
            {
                id: 'platform',
                label: {ko: '조회 구조', en: 'Query path'},
                title: {ko: '검색페이지에서 기기 DB까지', en: 'From the search page to kiosk databases'},
                icon: <FaLayerGroup/>,
                lead: {
                    ko: '하나의 검색페이지가 여러 기기의 DB를 조회하도록 연결했습니다. 아래 도식은 검색페이지 고도화에서 바꾼 조회 경로입니다.',
                    en: 'I connected one search page to multiple kiosk databases. The diagram shows the query path introduced in the search-page upgrade.',
                },
                blocks: [
                    {
                        kind: 'media',
                        media: {
                            node: <SmartLibraryTopologyDiagram/>,
                            alt: {
                                ko: '검색페이지에서 RoutingDataSource를 거쳐 기기 DB로 직접 연결하는 도식',
                                en: 'Search page connecting directly to kiosk databases through RoutingDataSource',
                            },
                            frame: 'plain',
                            size: 'full',
                        },
                    },
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '검색페이지의 기술 구성', en: 'Search-page stack'},
                                children: [{ko: 'Spring MVC·MyBatis·PostgreSQL — RoutingDataSource로 실행 중 조회할 DB 선택', en: 'Spring MVC, MyBatis and PostgreSQL — RoutingDataSource selects the database at runtime'}],
                            },
                            {
                                text: {ko: '별도 앱 과제의 기술 구성', en: 'Stack for the separate app upgrade'},
                                children: [{ko: 'Java·Spring MVC·JSP·MyBatis·MS-SQL, Android는 Kotlin·iOS는 Swift', en: 'Java, Spring MVC, JSP, MyBatis and MS-SQL, with Kotlin for Android and Swift for iOS'}],
                            },
                        ],
                    },
                    {
                        kind: 'note',
                        title: {ko: '확인 범위', en: 'Evidence limits'},
                        desc: {
                            ko: '구조와 기술 구성은 당시 작성한 포트폴리오의 과제별 기록을 따릅니다. 소스 코드를 확보하지 못해 구현 세부는 다시 검증하지 않았습니다. JPA 사용 범위는 자료가 엇갈려 확인하지 못했습니다.',
                            en: 'The architecture and stacks follow the project records in my portfolio from that period. The source code was unavailable, so implementation details have not been reverified. The documents disagree on JPA usage, and its scope remains unconfirmed.',
                        },
                    },
                ],
            },
            /* 근거: older.md §1-1·§1-3·§1-4 · S1 · S3 slide 7·8 */
            {
                id: 'app',
                label: {ko: '모바일 앱', en: 'Mobile app'},
                title: {ko: '하이브리드 앱 — 화면과 웹뷰 개선', en: 'Hybrid app — screen flow and WebView improvements'},
                icon: <FaMobileScreenButton/>,
                lead: {
                    ko: '앱 고도화를 1인 과제로 맡았습니다. 불필요한 화면 분기를 걷고, 웹뷰 로딩 화면과 네이티브 영역의 화면 처리를 다듬었습니다.',
                    en: 'I was the sole developer for the app upgrade. I removed unnecessary screen branches and improved the WebView loading screen and native UI handling.',
                },
                blocks: [
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '화면 분기와 도서 추천 메뉴 정리', en: 'Simplifying screen flows and book recommendations'},
                                children: [
                                    {ko: '불필요하게 나뉜 화면을 합쳐 탐색 흐름 정리', en: 'Consolidated unnecessarily separate screens to simplify navigation'},
                                    {
                                        ko: '인기 대출도서 메뉴를 도서 추천 기능에 합치고, 상세 화면에 유사도서 추천 제공',
                                        en: 'Folded the popular-loans menu into book recommendations and offered similar titles on the book-detail screen'
                                    },
                                ],
                            },
                            {
                                text: {ko: '웹뷰 로딩과 네이티브 화면 처리 개선', en: 'Improving WebView loading and native UI handling'},
                                children: [
                                    {
                                        ko: '웹뷰 로딩 중 흰 화면이 보이는 구간에 스플래시 화면 적용',
                                        en: 'Added a splash screen to cover the blank white screen during WebView loading'
                                    },
                                    {
                                        ko: '전체 화면 표시·스와이프 제스처·알림 창 처리 개선',
                                        en: 'Improved full-screen display, swipe gestures and alert dialogs'
                                    },
                                ],
                            },
                            {
                                text: {ko: '앱 배포 경험', en: 'App release experience'},
                                children: [
                                    {
                                        ko: 'Google Play Store·Apple App Store 배포 — 이력서와 당시 포트폴리오에 기록한 경험이며, 출시일·현재 등록 상태는 확인하지 않았다',
                                        en: 'Released to the Google Play Store and Apple App Store, as documented in my resume and earlier portfolio. Release dates and current listings have not been verified'
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        kind: 'note',
                        title: {ko: '확인 범위', en: 'Evidence limits'},
                        desc: {
                            ko: '화면·웹뷰 변경은 당시 포트폴리오의 기록을 따릅니다. 소스 코드를 확보하지 못해 구현 세부는 다시 검증하지 않았습니다. 동선 단계 수와 단축률도 검증하지 않았습니다.',
                            en: 'The screen and WebView changes follow my portfolio records from that period. The source code was unavailable, so implementation details have not been reverified. Navigation step counts and the percentage reduction have not been verified either.',
                        },
                    },
                ],
                aside: [
                    {
                        kind: 'media',
                        media: {
                            src: SmartLibraryAppImg,
                            alt: {ko: '스마트도서관 모바일 하이브리드 앱 UI', en: 'Smart Library hybrid mobile app UI'},
                            caption: {ko: '모바일 하이브리드 앱 UI 목업', en: 'Hybrid mobile app UI mockup'},
                            frame: 'card',
                        },
                    },
                ],
            },
            /* 근거: older.md §1-1·§1-2·§1-3·§1-4 · S3 slide 9 · S5 (portfolio 측정 이미지) */
            {
                id: 'search',
                label: {ko: '검색 성능', en: 'Search performance'},
                title: {ko: '검색 — 미들웨어 제거와 부하 측정', en: 'Search — middleware removal and load measurements'},
                icon: <FaGaugeHigh/>,
                lead: {
                    ko: '소켓 미들웨어를 걷고 기기 DB에 직접 연결했습니다. 남아 있는 부하 측정 기록은 조건별로 나누어 적었습니다.',
                    en: 'I removed the socket middleware and routed directly to kiosk databases. The available load-test records are presented separately with their conditions.',
                },
                blocks: [
                    {
                        kind: 'star',
                        steps: [
                            {
                                step: 'S',
                                label: 'Situation',
                                items: [
                                    {
                                        text: {
                                            ko: '분산 기기 도서 목록 통합 조회 필요',
                                            en: 'A unified view over books spread across kiosks was needed'
                                        },
                                        children: [
                                            {
                                                ko: '관할지별로 물리 분산된 스마트도서관 기기 DB 조회',
                                                en: 'Kiosk databases were physically distributed by jurisdiction'
                                            },
                                            {
                                                ko: '이용자는 하나의 검색 화면에서 전체 도서 목록 확인 필요',
                                                en: 'Users expected the full catalog on one search screen'
                                            },
                                        ],
                                    },
                                ],
                            },
                            {
                                step: 'T',
                                label: 'Task & Problem',
                                media: {
                                    src: SmartLibrarySearchBeforeImg,
                                    alt: {
                                        ko: '기존 3-Tier 소켓 미들웨어 구조도',
                                        en: 'Diagram of the legacy three-tier socket middleware'
                                    },
                                    caption: {
                                        ko: '기존 3-Tier 소켓 미들웨어 구조 (Gandalf / Frodo)',
                                        en: 'Legacy three-tier socket middleware (Gandalf / Frodo)'
                                    },
                                    frame: 'light',
                                },
                                items: [
                                    {
                                        text: {
                                            ko: '3-Tier 소켓 미들웨어 병목 발생',
                                            en: 'The three-tier socket middleware was the bottleneck'
                                        },
                                        children: [
                                            {
                                                ko: '서버 미들웨어(Gandalf)와 클라이언트 미들웨어(Frodo)를 거쳐 기기 DB 조회',
                                                en: 'Kiosk DB queries went through server middleware (Gandalf) and client middleware (Frodo)'
                                            },
                                            {
                                                ko: '소켓 통신에서 검색 실패·지연이 발생했고, 콘솔 창을 닫으면 프로그램도 종료',
                                                en: 'Socket communication caused search failures and delays; closing the console window also stopped the program'
                                            },
                                        ],
                                    },
                                ],
                            },
                            {
                                step: 'A',
                                label: 'Action',
                                media: {
                                    src: SmartLibrarySearchAfterImg,
                                    alt: {ko: '미들웨어 제거 후 기기 DB 직접 조회 구조도', en: 'Direct kiosk DB queries after middleware removal'},
                                    caption: {
                                        ko: '미들웨어 제거 후 — RoutingDataSource로 기기 DB 직접 조회',
                                        en: 'After middleware removal — direct kiosk DB queries via RoutingDataSource',
                                    },
                                    frame: 'light',
                                },
                                items: [
                                    {
                                        text: {ko: '기기 DB 직접 라우팅 적용', en: 'Routed straight to the kiosk databases'},
                                        children: [
                                            {
                                                ko: '구조·종속성·보안성을 검토해 미들웨어 제거 가능성을 확인',
                                                en: 'Reviewed the architecture, dependencies and security to establish whether the middleware could be removed'
                                            },
                                            {
                                                ko: 'Spring RoutingDataSource 기반 동적 DB 라우팅 구현',
                                                en: 'Implemented dynamic DB routing with Spring RoutingDataSource'
                                            },
                                            {
                                                ko: '미들웨어를 거치지 않고 서버에서 각 기기 DB로 직접 연결',
                                                en: 'The server connects to each kiosk DB directly, bypassing middleware'
                                            },
                                        ],
                                    },
                                ],
                            },
                            {
                                step: 'R',
                                label: 'Result',
                                items: [
                                    {
                                        text: {ko: '운영 · 배포 구조 단순화', en: 'Simpler operations and deployment'},
                                        children: [
                                            {
                                                ko: '검색 경로에서 Gandalf·Frodo 미들웨어 제거',
                                                en: 'Removed Gandalf and Frodo from the search path'
                                            },
                                            {
                                                ko: '당시 포트폴리오의 2021.01–02 과제 기록 기준 — 검색 유지보수 프로그램 3 → 1',
                                                en: 'Search programs to maintain: 3 → 1, per the January–February 2021 project in my earlier portfolio'
                                            },
                                            {
                                                ko: '2021.01–02 검색페이지 고도화 기록 — 배포 단위 2 + N → 1, N은 연결할 기기 수',
                                                en: 'The January–February 2021 search-page upgrade record lists deployment units as 2 + N → 1, where N is the number of connected kiosks'
                                            },
                                        ],
                                    },
                                    {
                                        text: {ko: '부하별 측정 기록', en: 'Measurements under different loads'},
                                        children: [
                                            {
                                                ko: 'Artillery 기록은 요청률과 총 가상 사용자 수가 달라 각각의 조건으로 아래에 제시',
                                                en: 'The Artillery records below have different request rates and total virtual-user counts'
                                            },
                                            {
                                                ko: '측정 시점·서버 환경은 확인하지 못했고, 동일 부하의 성능 개선율은 검증하지 않음',
                                                en: 'Test dates and server environments are unknown; a performance gain at matched load has not been verified'
                                            },
                                        ],
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        kind: 'media',
                        media: {
                            src: SmartLibraryArtilleryBeforeImg,
                            alt: {
                                ko: 'Artillery 검색 부하 측정 — 평균 5 req/s',
                                en: 'Artillery search load test — average 5 req/s',
                            },
                            caption: {
                                ko: 'Artillery — p99 7.5s · 평균 요청률 5 req/s · 총 가상 사용자 300명. 측정 시점·서버 환경 미확인.',
                                en: 'Artillery — p99 7.5s · average request rate 5 req/s · 300 total virtual users. Test date and server environment unknown.',
                            },
                            frame: 'light',
                        },
                    },
                    {
                        kind: 'media',
                        media: {
                            src: SmartLibraryArtilleryAfterImg,
                            alt: {
                                ko: 'Artillery 검색 부하 측정 — 평균 100 req/s',
                                en: 'Artillery search load test — average 100 req/s',
                            },
                            caption: {
                                ko: 'Artillery — p99 93ms · 평균 요청률 100 req/s · 총 가상 사용자 6,000명. 측정 시점·서버 환경 미확인.',
                                en: 'Artillery — p99 93ms · average request rate 100 req/s · 6,000 total virtual users. Test date and server environment unknown.',
                            },
                            frame: 'light',
                        },
                    },
                    {
                        kind: 'note',
                        title: {ko: '측정 기록의 한계', en: 'Limits of these measurements'},
                        desc: {
                            ko: '두 기록은 부하 조건이 다르고 측정 시점·서버 환경도 확인되지 않았습니다. 같은 부하·환경의 개선율과 운영 중 응답시간은 이 자료로 검증하지 못했습니다. 요청률은 req/s, 총 가상 사용자 수는 vusers로 구분하며 동시 접속자 수로 해석하지 않습니다.',
                            en: 'The runs used different loads, and their dates and server environments are unknown. These records do not verify a gain under matched load and environment, or production latency. Request rate (req/s) and total virtual users (vusers) are separate measures; neither is a concurrent-user count.',
                        },
                    },
                ],
                aside: [
                    {
                        kind: 'media',
                        media: {
                            src: SmartLibrarySearchImg,
                            alt: {ko: '도서 검색 페이지 UI', en: 'Book search page UI'},
                            caption: {
                                ko: '다중 기기 DB 연동 도서 검색 웹앱',
                                en: 'Search web app querying multiple kiosk databases'
                            },
                            frame: 'card',
                        },
                    },
                ],
            },
        ],
    },
];


export default projects;
