import {ReactNode} from "react";
import {LazyLoadImage} from "react-lazy-load-image-component";
import {LocalizedText} from "@Utils/i18n";

import NicomLogo from '@Images/company_nicom.svg'
import KicLogo from '@Images/company_kic.png'
import FillaDesignLogo from '@Images/company_filladesign.png'

import OrdaLogo from '@Images/project_orda.png'
import NaviStatsLogo from '@Images/logo_inavi.png'
import SmartLibraryLogo from '@Images/project_smart_library.png'

import NlmImg from '@Images/og_nlm.png'

export interface ICareerProject {
    label: LocalizedText;
    /** 외부 사이트로 나가는 링크 */
    url?: string;
    /** 썸네일 이미지. 생략하면 project_default.svg 가 대신 들어갑니다. */
    image?: string;
    /** Projects 섹션의 해당 카드로 이동 */
    projectId?: string;
}

export interface ICareer {
    id: string;
    name: LocalizedText;
    period?: Date[];
    periodText?: LocalizedText;
    link?: string;
    logo?: ReactNode | undefined;
    logoColor?: string;
    dotColor?: 'inherit' | 'grey' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' | undefined
    type?: LocalizedText;
    company?: boolean;
    isFreelance?: boolean;
    isOngoing?: boolean;
    position: LocalizedText;
    features?: LocalizedText[];
    projects?: ICareerProject[];
}

const EmploymentType = {
    fullTime: {ko: '정규직', en: 'Full-time'},
    contractFreelance: {ko: '프리랜서', en: 'Contract · Freelance'},
    freelance: {ko: '프리랜서', en: 'Freelance'},
    intern: {ko: '인턴', en: 'Internship'},
};

const careers: ICareer[] = [
    {
        id: 'inavi',
        name: {ko: '아이나비시스템즈 (Inavi Systems)', en: 'INAVI Systems'},
        company: true,
        type: EmploymentType.fullTime,
        period: [new Date('2024.12.16'), new Date()],
        link: 'https://www.inavisystems.com/',
        dotColor: 'info',
        position: {ko: 'Backend Engineer · 주임 연구원', en: 'Backend Engineer · Associate Researcher'},
        features: [
            {
                ko: '오르다 서버·인프라 설계와 운영 담당 — 생존미션 결제·환급 연동, 회원 무관 조회의 캐시 분리',
                en: 'Own ORDA server and infrastructure design and operations — Survival Mission payment and refund integration; caching for member-independent reads',
            },
            {
                ko: '오르다 AWS 인프라 운영 — 개발은 Jenkins로 배포, 상용은 JAR 업로드 뒤 수동 순차 재기동',
                en: 'Operated ORDA infrastructure on AWS — Jenkins deploys to development; production uses JAR uploads and manual restarts, one server at a time',
            },
            {
                ko: 'AIR·Toyota 서버 유지보수 참여와 BigQuery 기반 통합통계 서버 설계·개발 병행',
                en: 'Contributed to AIR and Toyota server maintenance while designing and building a BigQuery-based unified statistics server',
            },
            {
                ko: '오르다 Prometheus·Grafana 관측 체계 구성과 장애 대응 — 메트릭 알림 발송은 미구축',
                en: 'Set up Prometheus and Grafana for ORDA observability and handled incidents — metric notification delivery remains unconfigured',
            },
            /* 근거: 출원번호통지서 및 출원서(참조번호 DP20260444). 출원은 접수일 뿐 등록이 아니다 —
               심사를 거쳐 특허결정이 나야 등록이므로, 등록되기 전에는 「출원」으로만 적는다. */
            {
                ko: '특허 출원 — 「목표 운동량 기반 등산 지원 장치 및 방법」 발명자 (출원번호 10-2026-0155891, 2026-08-19). 심사 청구 단계이며 아직 등록되지 않았다',
                en: 'Patent application — named inventor of "Apparatus and Method for Hiking Support Based on Target Exercise Volume" (KR application 10-2026-0155891, filed 2026-08-19). Examination has been requested; the patent has not been granted',
            },
        ],
        projects: [
            {label: {ko: '아이나비 스탬프 오르다', en: 'INAVI Stamp ORDA'}, projectId: 'orda', image: OrdaLogo},
            {
                label: {ko: '내비게이션 서버 유지보수 & 통합통계 시스템', en: 'Navigation server maintenance & unified statistics system'},
                projectId: 'navigation-statistics',
                image: NaviStatsLogo,
            },
        ],
    },
    /* 근거: older.md §2-2·§4 · S4(독립 근거 아님) */
    {
        id: 'filladesign',
        name: {ko: '필러 디자인 (FillaDesign)', en: 'FillaDesign'},
        company: true,
        isFreelance: true,
        type: EmploymentType.contractFreelance,
        period: [new Date('2024.02.01'), new Date('2024.02.29')],
        periodText: {ko: '단기 계약 프로젝트', en: 'Short-term contract'},
        link: 'http://www.pillardesign.co.kr/',
        dotColor: 'primary',
        logo: (<LazyLoadImage src={FillaDesignLogo} alt={"FillaDesign"} title={"FillaDesign"}/>),
        logoColor: '#060606',
        position: {ko: 'Core Web Publisher', en: 'Core Web Publisher'},
        features: [
            {
                ko: '홈페이지 퍼블리싱·관리 — 기존 경력기술서에 적힌 업무이며, 별도 산출물로 확인하지 않았다',
                en: 'Website publishing and maintenance — listed in my existing career summary; not independently verified against project deliverables',
            },
            {
                ko: '공식 영문명·계약 기간·직함은 아직 확인하지 않았다',
                en: 'The official English company name, contract dates and job title remain unverified',
            },
        ],
    },
    /* 근거: older.md §2-3·§3 · S8(newlife2/legacy) */
    {
        id: 'newlifemission',
        name: {ko: '새생명선교회', en: 'The New Life Mission'},
        company: true,
        isFreelance: true,
        isOngoing: true,
        type: EmploymentType.freelance,
        period: [new Date('2023.11.22'), new Date()],
        dotColor: 'primary',
        position: {ko: 'Web Maintenance / Security & SEO Engineer', en: 'Web Maintenance / Security & SEO Engineer'},
        features: [
            {
                ko: 'PHP 콘텐츠 사이트 유지보수 참여 — 소스의 언어 폴더 기준 27개 언어',
                en: 'Contributed to PHP content-site maintenance — 27 languages, counted by language directories in the source',
            },
            {
                ko: 'CSRF 검사·관리자 권한·키 교체 가능한 개인정보 암호화 정비',
                en: 'Worked on CSRF checks, admin permissions and personal-data encryption that supports key rotation',
            },
            {
                ko: '화면에 섞인 SQL을 서비스 계층으로 분리하고 DTO 도입',
                en: 'Moved SQL out of page code into a service layer and introduced DTOs',
            },
            {
                ko: '기록 없이 넘기던 예외 처리 23곳에 로그 추가 — 2026-08-27 코드 변경 기록 기준',
                en: 'Added logging at 23 exception-handling sites that previously discarded errors — recorded in code changes dated 2026-08-27',
            },
            {
                ko: '회원 아이디 중복 확인 오류를 수정하고 사이트맵 생성 이력을 관리하도록 변경',
                en: 'Fixed a username availability-check bug and added tracking of sitemap generation history',
            },
            {
                ko: '코드 변경 기록으로 확인한 범위 — 공용 계정 이력이라 개인별 기여를 구분하지 못했고, 사이트별 담당 범위·배포 여부도 확인하지 않았다',
                en: 'These changes are supported by code history — shared accounts prevent individual attribution; responsibilities for each site and deployment status remain unverified',
            },
        ],
        projects: [
            {
                label: {ko: '새생명선교회 메인사이트', en: 'The New Life Mission'},
                url: 'https://bjnewlife.org/en/',
                image: NlmImg,
            },
            {
                label: {ko: '새생명선교회 북카페', en: 'The NLM Book Cafe'},
                url: 'https://www.nlmbookcafe.com/en/',
                image: NlmImg,
            },
        ],
    },
    /* 근거: older.md §2-4·§3·§4 · S1·S2 · S3 slide 4·7·9–12 · S6 */
    {
        id: 'nicom',
        name: {ko: '(주) 앤로보틱스 (前 나이콤)', en: 'NRobotics (formerly NICOM)'},
        company: true,
        type: EmploymentType.fullTime,
        period: [new Date('2020.07.13'), new Date('2023.11.17')],
        link: 'https://nrobotics.co.kr/',
        dotColor: 'primary',
        logo: (<LazyLoadImage src={NicomLogo} alt={"NRobotics (formerly NICOM)"} title={"NRobotics (formerly NICOM)"}/>),
        logoColor: '#fff',
        position: {ko: 'Full-Stack Engineer · 대리', en: 'Full-Stack Engineer · Assistant Manager'},
        features: [
            {
                ko: 'B2B 솔루션의 관리자·서버·미들웨어 개발에 참여 — 기존 포트폴리오에 담당 역할이 기록된 9개 과제 기준',
                en: 'Contributed to admin applications, server APIs and middleware for B2B solutions — nine projects with documented roles in my earlier portfolio',
            },
            {
                ko: '도서 위치 추적 — Spring Boot·MongoDB 서버 프로젝트 초기 구성과 관리 기능 개발. 코드 기준 도서 상태·안테나·통계를 30분마다 동기화하는 배치 구현',
                en: 'Book location tracking — initialized the Spring Boot server project with MongoDB and built admin features. The code schedules synchronization of book status, antennas and statistics every 30 minutes',
            },
            {
                ko: '얼굴인식 — 본인 포트폴리오 기준 2인 과제에서 얼굴 등록 관리자 담당. 사용자 관리와 장비 동기화를 분리하고 ActiveMQ 비동기 이벤트·WebSocket으로 화면 갱신 — 소스와 성능 효과는 재검증하지 않았다',
                en: 'Face recognition — my earlier portfolio records a two-person project, with me responsible for the face-registration admin interface. Separated user management from device synchronization using asynchronous ActiveMQ events and WebSocket updates — source code and performance effects have not been independently verified',
            },
            {
                ko: '생체인증 — 지문·지정맥 장비의 Socket 연동과 지정맥 등록·인증 REST API 개발. 본인 이력서에 기록된 범위',
                en: 'Biometrics — integrated fingerprint and finger-vein devices over sockets and developed REST APIs for finger-vein enrollment and authentication, as documented in my résumé',
            },
            {
                ko: '스마트도서관 검색페이지·앱 고도화를 각각 1인 개발 과제로 담당. Play Store·App Store 배포는 본인 자료 기준 — 출시일·현재 등록 상태 미확인',
                en: 'Sole developer for the Smart Library search-page upgrade and, separately, the app upgrade. Play Store and App Store releases are documented in my own records — release dates and current listings remain unverified',
            },
            {
                ko: '안내이송로봇 PoC — ROS Bridge 기반 Java 라이브러리와 Vert.x 이벤트 처리로 이동·충전 제어 연결. 본인 이력서·포트폴리오 기준이며 상용 출시는 확인하지 않았다',
                en: 'Guide and transport robot PoC — built a ROS Bridge Java library and used Vert.x event handling to connect movement and charging controls. Documented in my résumé and earlier portfolio; a production release has not been verified',
            },
        ],
        projects: [
            {
                label: {ko: '스마트도서관 검색·앱 고도화', en: 'Smart Library search and app upgrades'},
                projectId: 'smart-library',
                image: SmartLibraryLogo,
            },
            {
                label: {
                    ko: '도서 위치 추적 — 서버·관리 기능·동기화 배치',
                    en: 'Book location tracking — server, admin features and sync jobs',
                },
            },
            {
                label: {
                    ko: '생체인증 출입통제 — 얼굴 등록 관리자·지문·지정맥 연동',
                    en: 'Biometric access control — face-registration admin and fingerprint/finger-vein integration',
                },
            },
            {
                label: {
                    ko: '안내이송로봇 PoC — Java 미들웨어',
                    en: 'Guide and transport robot PoC — Java middleware',
                },
            },
        ],
    },
    /* 근거: older.md §2-5·§3 · S3 slide 3·13 */
    {
        id: 'kic',
        name: {ko: '(주) KIC Consulting', en: 'KIC Consulting'},
        company: true,
        type: EmploymentType.intern,
        period: [new Date('2019.09.01'), new Date('2019.12.31')],
        link: 'https://kicco.com/',
        dotColor: 'secondary',
        logo: (<LazyLoadImage src={KicLogo} alt={"KIC Consulting"} title={"KIC Consulting"}/>),
        logoColor: '#333',
        position: {ko: 'Atlassian 솔루션 지원', en: 'Atlassian Solutions Support'},
        features: [
            {
                ko: 'ALM 기술 지원 — Jira·Confluence·Bitbucket·Crowd 서버 연동과 SSO 구성',
                en: 'Provided ALM technical support — connected Jira, Confluence, Bitbucket and Crowd servers and configured single sign-on (SSO)',
            },
            {
                ko: 'VMware 가상 환경에서 Linux(CentOS·Ubuntu) 서버 구성',
                en: 'Set up Linux servers using CentOS and Ubuntu in a VMware virtual environment',
            },
            {
                ko: '요구 명세 아홉 줄에 맞춰 Jira 워크플로 · 브랜치 권한 · 변경 요청서 · 대시보드를 세우고 역할별로 시연',
                en: 'Built the Jira workflow, branch permissions, change-request form and dashboard to a nine-line requirements spec, and demoed it role by role',
            },
        ],
        projects: [
            {label: {ko: '요구사항에 맞춘 ALM 시스템 구축', en: 'Building an ALM system to a requirements spec'}, projectId: 'alm-internship'},
        ],
    },
]
export default careers;
