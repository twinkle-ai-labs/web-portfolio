import {ReactNode} from "react";
import {SiDocker, SiKotlin} from "react-icons/si";
import {
    FaChartLine,
    FaCloud,
    FaCreditCard,
    FaDatabase,
    FaDiagramProject,
    FaGaugeHigh,
    FaLayerGroup,
    FaMapLocationDot,
    FaMobileScreenButton,
    FaRocket,
    FaTableColumns,
    FaTowerObservation,
    FaTriangleExclamation,
    FaUsers,
} from "react-icons/fa6";

import {
    AwsTopologyDiagram,
    CicdPipelineDiagram,
    DomainContextDiagram,
    ObservabilityDiagram,
    OperationScopeDiagram,
    SmartLibraryTopologyDiagram,
    StatisticsPipelineDiagram,
} from "@Components/project/diagram";
import {LocalizedText} from "@Utils/i18n";

import SmartLibraryDeviceImg from '@Images/smart_library.png';
import SmartLibraryAppImg from '@Images/smart_library_app.png';
import SmartLibrarySearchImg from '@Images/smart_library_search.png';
import SmartLibraryArchitectureImg from '@Images/smart_library_architecture.png';
import SmartLibrarySearchBeforeImg from '@Images/smart_library_search_before.png';
import SmartLibrarySearchAfterImg from '@Images/smart_library_search_after.png';
import SmartLibraryArtilleryBeforeImg from '@Images/smart_library_search_artillery_before.png';
import SmartLibraryArtilleryAfterImg from '@Images/smart_library_search_artillery_after.png';

/* ==========================================================================
   블록 모델 — 모든 프로젝트가 동일한 렌더링 경로를 타도록 정의합니다.
   사용자에게 보이는 문자열은 전부 LocalizedText({ko, en}) 입니다.
   ========================================================================== */

/** 이미지 또는 직접 그린 다이어그램 컴포넌트를 함께 담는 미디어 단위. */
export interface IProjectMedia {
    /** 실제 스크린샷이 있을 때 사용합니다. */
    src?: string;
    /** 스크린샷이 없어 다이어그램으로 생성한 경우 사용합니다. */
    node?: ReactNode;
    alt: LocalizedText;
    caption?: LocalizedText;
    /** plain: 여백만, card: 카드 배경, light: 밝은 배경이 필요한 도식/스크린샷 */
    frame?: 'plain' | 'card' | 'light';
    size?: 'sm' | 'md' | 'lg' | 'full';
}

export interface IProjectBullet {
    text: LocalizedText;
    children?: LocalizedText[];
}

export interface IProjectStep {
    title: LocalizedText;
    desc: LocalizedText;
}

export interface IProjectMetric {
    /** 숫자만 있는 값은 번역이 필요 없어 문자열도 허용합니다. */
    value: LocalizedText | string;
    label: LocalizedText;
    /** 지표의 조건 또는 같은 조건에서 확인한 변화량을 덧붙입니다. */
    delta?: LocalizedText | string;
}

export type ProjectBlock =
    | { kind: 'bullets'; items: IProjectBullet[] }
    | { kind: 'flow'; label?: LocalizedText; steps: IProjectStep[] }
    | {
    kind: 'star';
    steps: { step: 'S' | 'T' | 'A' | 'R'; label: string; items: IProjectBullet[]; media?: IProjectMedia }[]
}
    | { kind: 'media'; media: IProjectMedia }
    | {
    kind: 'compare';
    label?: LocalizedText;
    before: { label: string; media: IProjectMedia };
    after: { label: string; media: IProjectMedia };
}
    | { kind: 'metrics'; label?: LocalizedText; items: IProjectMetric[] }
    | { kind: 'note'; title: LocalizedText; desc: LocalizedText };

export interface IProjectStory {
    problem: LocalizedText;
    action: LocalizedText;
    result: LocalizedText;
}

export interface IProjectChapter {
    id: string;
    /** 상단 탭에 노출되는 짧은 라벨 */
    label: LocalizedText;
    title: LocalizedText;
    icon?: ReactNode;
    lead?: LocalizedText;
    blocks: ProjectBlock[];
    /** 우측 고정 열에 붙는 보조 블록 (없으면 단일 열) */
    aside?: ProjectBlock[];
}

export interface IProject {
    id: string;
    title: LocalizedText;
    period: LocalizedText;
    role: LocalizedText;
    summary: LocalizedText;
    /** 모달 헤더의 요약 지표 */
    metrics: IProjectMetric[];
    impact: LocalizedText[];
    /** 메인 카드 겉면 — 무엇이 문제였고, 무엇을 했고, 그래서 무엇이 달라졌나. 기술명은 stacks 에만 둡니다. */
    story: IProjectStory;
    /** 기술명은 고유명사라 번역하지 않습니다. */
    stacks: string[];
    icon: ReactNode;
    /** 모달 헤더 우측에 놓이는 대표 이미지 (있는 경우) */
    thumbnail?: IProjectMedia;
    chapters: IProjectChapter[];
}

/* ==========================================================================
   프로젝트 데이터
   ========================================================================== */

const projects: IProject[] = [
    {
        id: 'orda',
        title: {ko: '아이나비 스탬프 오르다', en: 'INAVI Stamp ORDA'},
        period: {ko: '2024.12 - 현재', en: '2024.12 - Present'},
        role: {ko: 'Backend Engineer · 서버 단독', en: 'Backend Engineer · sole server owner'},
        summary: {
            ko: '내비게이션 회사의 위치 기반 스탬프 · 미션 서비스. 백엔드·인프라 설계를 맡고 2025년 2월부터 운영을 담당하고 있습니다.',
            en: 'A location-based stamp and mission service at a navigation company. I am responsible for backend and infrastructure design and have operated the service since February 2025.',
        },
        metrics: [
            {value: {ko: '7.1만', en: '71K'}, label: {ko: '가입 회원', en: 'Registered members'}},
            {value: {ko: '21.6만', en: '216K'}, label: {ko: '누적 투어 · 미션 참여', en: 'Tour & mission participations'}},
            {value: {ko: '3.6만/월', en: '36K/mo'}, label: {ko: '월 최대 미션 참여', en: 'Peak monthly participants'}},
            {value: '1,903', label: {ko: '단독 커밋 (전체 1,965)', en: 'Own commits (of 1,965)'}},
        ],
        impact: [
            {
                ko: '스탬프 위치 인증 설계 — MySQL ST_Distance_Sphere 반경 판정, 코스 매칭률, NFC·QR 키. 반경·시간·방식은 스탬프마다 데이터로',
                en: 'Designed stamp verification: MySQL ST_Distance_Sphere radius checks, course match rate, NFC and QR keys, with radius, hours and method stored per stamp',
            },
            {
                ko: '동시성 제어 — 선착순 재고는 FOR UPDATE 행 잠금 + 신청 행 분리, 투어 정원은 조건부 UPDATE + 유니크 키, 스탬프 중복은 잠금 + 유니크 키의 이중 방어',
                en: 'Concurrency control: FOR UPDATE on reward stock with separate claim rows, conditional UPDATE plus unique keys for tour capacity, lock plus unique key against duplicate stamps',
            },
            {
                ko: '3 스키마 133 테이블을 MyBatis 로 설계, 컨트롤러 53개 · 엔드포인트 211개, 테스트 2,513건(Testcontainers · 동시성 통합 테스트 포함)',
                en: 'Designed 133 tables across 3 schemas on MyBatis, 53 controllers and 211 endpoints, 2,513 tests including Testcontainers and concurrency integration tests',
            },
            {
                ko: '2026-10-01 00:10 KST 미션 오픈 때 커넥션 풀 소진 — 이후 캐시 적용·잠금 읽기 제거·DB 타임아웃 조정. 성능 개선의 결정·배포는 제가, 분석·구현·측정은 Claude Code가 맡았으며 부하 재현은 검증하지 않았다',
                en: 'Connection pool exhaustion at the 2026-10-01 00:10 KST mission launch led to caching, removal of locking reads and DB timeout changes. I made the performance decisions and deployed; Claude Code analyzed, implemented and measured. The incident load has not been reproduced',
            },
            {
                ko: '2026-11-01 자정 운영 모니터링 관측 — 1시간 42.4만 요청, RDS writer CPU 최대 19.4%. WAS 4대·writer 8 vCPU 임시 증설 중의 값으로, 평소 접근 로그와 집계 방식·서버 사양이 다르며 부하 시험 결과는 아니다',
                en: 'Production monitoring around midnight on 2026-11-01 recorded 424K requests in one hour and RDS writer CPU peaking at 19.4%, during a temporary scale-up to 4 app servers and an 8-vCPU writer. Collection method and capacity differ from the usual access-log baseline; this was not a load test',
            },
            {
                ko: '생존미션에 PG 결제 · 환급 · 상금 출금을 연결 — 2026-09-22 상용 첫 회차 미션 3개의 환급 42건을 대사해 PG 전건 성공과 대상·처리 수 일치를 확인',
                en: 'Connected entry-fee payments, refunds and prize payouts — reconciliation of 42 refunds across 3 missions in the first production round on 2026-09-22 confirmed PG success for every refund and matching expected and processed counts',
            },
            {
                ko: '서버 운영 — 개발은 Jenkins·Harbor 파이프라인으로 배포하고, 상용은 JAR 업로드 후 사람이 한 대씩 재기동',
                en: 'Server operations — the Jenkins and Harbor pipeline deploys to development; production uses JAR uploads followed by manual restarts, one server at a time',
            },
        ],
        story: {
            problem: {
                ko: '서버 인력이 없는 신규 서비스. 위치 인증과 선착순 리워드처럼 틀리면 돈이 나가는 규칙을 맡을 사람이 없었다.',
                en: 'A new service with no server engineer, and nobody to own the rules that cost money when wrong: location verification and first-come rewards.',
            },
            action: {
                ko: '위치 인증·동시성 제어와 서버 운영을 맡았다. 성능 개선에서는 결정·배포를 담당하고, Claude Code가 분석·구현·측정을 맡았다.',
                en: 'Owned location verification, concurrency control and server operations. For performance work, I made decisions and deployed; Claude Code handled analysis, implementation and measurement.',
            },
            result: {
                ko: '20261029 상용 판 기준 테스트에서 요청당 SQL 감소 — 스탬프북 7 → 4, 생존 상세 로그인 8 → 4·비로그인 5 → 0. 운영 응답시간 실측과는 다르며 부하 재현은 검증하지 않았다.',
                en: 'Tests of code in production release 20261029 counted fewer SQL statements per request: stamp book 7 → 4; survival detail 8 → 4 signed in and 5 → 0 signed out. These are query counts, not production latency measurements; load reproduction remains unverified.',
            },
        },
        stacks: ['Kotlin', 'Spring Boot', 'MyBatis', 'MySQL · RDS', 'Caffeine', 'AWS', 'Prometheus · Grafana'],
        icon: <SiKotlin/>,
        chapters: [
            {
                id: 'overview',
                label: {ko: '개요', en: 'Overview'},
                title: {ko: '프로젝트 개요와 담당 범위', en: 'Project overview and my scope'},
                icon: <FaRocket/>,
                lead: {
                    ko: '기획·디자인·모바일·어드민이 동시에 움직이는 환경에서 서버와 인프라를 혼자 책임졌습니다.',
                    en: 'With planning, design, mobile and admin teams all moving at once, I owned the server and infrastructure alone.',
                },
                blocks: [
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {
                                    ko: '스탬프 투어 서비스의 서버 도메인 단독 설계',
                                    en: 'Solo design of the stamp tour service domain'
                                },
                                children: [
                                    {
                                        ko: '스탬프 적립·인증·리워드 등 핵심 비즈니스 도메인 모델링',
                                        en: 'Modeled core domains: stamp collection, verification and rewards',
                                    },
                                    {
                                        ko: '공공기관·지자체 투어와 챌린지 운영을 담을 수 있는 확장 구조 수립',
                                        en: 'Built an extensible structure for public agency and municipal tours and challenges',
                                    },
                                ],
                            },
                            {
                                text: {ko: '인프라 전주기 소유 (Owner)', en: 'Owned the full infrastructure lifecycle'},
                                children: [
                                    {
                                        ko: '개발 서버의 배포 자동화와 상용 서버의 수동 배포·모니터링 운영',
                                        en: 'Automated development deployments and handled manual production deployments and monitoring'
                                    },
                                    {
                                        ko: '초기 MVP 구성에서 성능 안정화 단계까지 단계적으로 확장',
                                        en: 'Scaled progressively from the initial MVP to performance stabilization'
                                    },
                                ],
                            },
                            {
                                text: {ko: '크로스 도메인 협업 주도', en: 'Led cross-domain collaboration'},
                                children: [
                                    {
                                        ko: 'Scrum 기반으로 기획·디자인·모바일·어드민 요구사항을 API 계약으로 정리',
                                        en: 'Turned requirements from planning, design, mobile and admin into API contracts under Scrum',
                                    },
                                    {
                                        ko: '릴리즈 일정에 맞춘 서버 스펙 확정 및 연동 이슈 조율',
                                        en: 'Locked server specs to the release schedule and resolved integration issues'
                                    },
                                ],
                            },
                        ],
                    },
                ],
                aside: [
                    {
                        kind: 'metrics',
                        label: {ko: '운영 지표', en: 'Operating figures'},
                        items: [
                            {value: '70K+', label: {ko: '누적 회원', en: 'Cumulative members'}},
                            {
                                value: {ko: '2024.12~', en: 'Since 2024.12'},
                                label: {ko: '운영 지속', en: 'Still in operation'}
                            },
                        ],
                    },
                    {
                        kind: 'note',
                        title: {ko: '왜 단독 설계였나', en: 'Why I designed it alone'},
                        desc: {
                            ko: '서버 인력이 없던 신규 프로덕트라 아키텍처 결정부터 운영 대응까지 한 사람이 끝까지 책임지는 구조가 필요했습니다.',
                            en: 'It was a new product with no server staff, so one person had to carry it from architecture decisions through day-to-day operations.',
                        },
                    },
                ],
            },
            {
                /* 근거: server-orda-stamp — StampEarnRule.kt · StampMapper.kt · RewardMapper.kt · TourMapper.kt · RewardApplyTxService.kt · TourStartService.kt · StampEarnConcurrencyTests.kt */
                id: 'design',
                label: {ko: '설계', en: 'Design'},
                title: {ko: '위치 인증과 동시성 — 틀리면 돈이 나가는 두 규칙', en: 'Location verification and concurrency — the two rules that cost money when wrong'},
                icon: <FaMapLocationDot/>,
                lead: {
                    ko: '스탬프는 현장에서만 찍혀야 하고, 선착순 리워드는 재고보다 한 장도 더 나가면 안 됩니다. 둘 다 DB 가 마지막 방어선입니다.',
                    en: 'A stamp must only be earned on site, and a first-come reward must never exceed its stock by a single unit. For both, the database is the last line of defense.',
                },
                blocks: [
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '위치 인증 네 가지 — 방식과 임계치는 스탬프마다 데이터로', en: 'Four verification methods, with method and thresholds stored per stamp'},
                                children: [
                                    {
                                        ko: 'GPS: MySQL ST_Distance_Sphere 로 거리를 재고 스탬프별 gps_radius 와 비교. 운영 시간은 자정 넘김까지 SQL CASE 로 판정. 앱 쪽 하버사인은 같은 반지름을 써서 SQL 결과와 맞춘다',
                                        en: 'GPS: distance from MySQL ST_Distance_Sphere against the stamp\'s own gps_radius; operating hours judged in a SQL CASE including past-midnight windows; the app-side haversine uses the same radius so results agree',
                                    },
                                    {
                                        ko: '코스: WGS84 좌표열의 매칭률이 스탬프별 course_rate 이상일 때만. NFC·QR: 등록된 키와 일치해야 하고 QR 키는 유니크',
                                        en: 'Course: WGS84 track match rate must reach the stamp\'s course_rate; NFC and QR: must match the registered key, QR keys unique',
                                    },
                                    {
                                        ko: '다른 투어의 스탬프 ID 로 적립하는 경로를 쿼리 조건으로 막고, 좌표 열에는 SPATIAL INDEX',
                                        en: 'The query itself blocks earning with another tour\'s stamp ID, and the position column carries a SPATIAL INDEX',
                                    },
                                ],
                            },
                            {
                                text: {ko: '동시성 — 잠금 하나로 끝내지 않고 유니크 키를 뒤에 세운다', en: 'Concurrency — never a lock alone; a unique key stands behind it'},
                                children: [
                                    {
                                        ko: '선착순 재고: 재고 행을 FOR UPDATE 로 잠가 remain_cnt 를 깎고, 신청은 복합 PK 행에 ON DUPLICATE KEY 로. 외부 결제 호출은 잠금 밖으로 — claim → 구매 → complete 세 단계',
                                        en: 'First-come stock: lock the stock row with FOR UPDATE and decrement remain_cnt; claims go to a composite-PK row with ON DUPLICATE KEY. External payment calls stay outside the lock — claim → purchase → complete',
                                    },
                                    {
                                        ko: '투어 정원: UPDATE … WHERE total_user_count < limit_cnt 한 문장, 0행이면 롤백. 같은 회원의 중복 참여는 유니크 키의 DuplicateKeyException 으로',
                                        en: 'Tour capacity: a single UPDATE … WHERE total_user_count < limit_cnt, rolled back on zero rows. Duplicate participation by the same member surfaces as a unique-key DuplicateKeyException',
                                    },
                                    {
                                        ko: '스탬프 중복: FOR UPDATE + UQ_MEMBER_TOUR_STAMP 이중 방어. 통합 테스트는 5 스레드가 동시에 찍어 적립 행이 1건임을 확인한다',
                                        en: 'Duplicate stamps: FOR UPDATE plus UQ_MEMBER_TOUR_STAMP. The integration test fires 5 threads at once and asserts exactly one earned row',
                                    },
                                    {
                                        ko: '지갑 출금: 행 잠금 + balance ≥ amount 조건. 다중 인스턴스 배치: 만료 시각과 holder 조건을 건 DB 리스 락 — 두 인스턴스 테스트로 한 쪽만 도는 것을 확인',
                                        en: 'Wallet withdrawals: row lock plus a balance ≥ amount guard. Multi-instance batches: a DB lease lock keyed on expiry and holder — a two-instance test proves only one runs',
                                    },
                                ],
                            },
                        ],
                    },
                ],
                aside: [
                    {
                        kind: 'note',
                        title: {ko: '잠금에서 배운 것', en: 'What the locks taught me'},
                        desc: {
                            ko: '«투어 시작하기»의 FOR UPDATE 읽기는 첫 참여자의 빈 결과에 갭 잠금을 걸어 동시 요청에서 데드락이 났습니다(10/1). 잠금 읽기를 걷고 조건부 UPDATE 와 유니크 키만 남겼습니다 — 빈 결과를 잠그는 것은 아무것도 지키지 않습니다.',
                            en: 'The FOR UPDATE read in "start tour" put a gap lock on a first participant\'s empty result and deadlocked under concurrent requests (10/1). I removed the locking read and kept only the conditional UPDATE and the unique key — locking an empty result protects nothing.',
                        },
                    },
                    {
                        kind: 'metrics',
                        label: {ko: '규모', en: 'Scale'},
                        items: [
                            {value: '133', label: {ko: '테이블 · 3 스키마', en: 'Tables · 3 schemas'}},
                            {value: '211', label: {ko: 'API 엔드포인트', en: 'API endpoints'}},
                            {value: '2,513', label: {ko: '테스트', en: 'Tests'}},
                            {value: '21', label: {ko: 'Caffeine 캐시', en: 'Caffeine caches'}},
                        ],
                    },
                ],
            },
            {
                /* 근거: orda.md §0·§1.1~1.6·§3.2·§5 · server-orda-stamp · fe3a124b · 57c8d6c6 · 3980af9a */
                id: 'payment',
                label: {ko: '결제', en: 'Payments'},
                title: {ko: '생존미션 — 참가비 결제와 상금 출금', en: 'Survival Mission — entry-fee payments and prize payouts'},
                icon: <FaCreditCard/>,
                lead: {
                    ko: '생존미션은 참가비를 카드로 먼저 내고 14일(7일씩 두 주) 동안 주마다 정한 횟수만큼 걷기 스탬프를 채우는 미션입니다. 두 주 모두 채우면 참가비를 환급받고, 탈락자의 참가비에서 카드 수수료를 뺀 금액을 상금으로 나눕니다. 한 주라도 모자라면 탈락입니다. 2026-09-14 상용에 열었고, 헥토파이낸셜 PG 결제 · 환급 · 지급대행(출금) · 예금주 조회를 연동했습니다.',
                    en: 'Members prepay by card and collect the required walking stamps in each of two 7-day weeks. Completing both weeks earns an entry-fee refund and a share of the eliminated members\' fees after card fees; missing either week means elimination. The feature launched on 2026-09-14. I integrated Hecto Financial payments, refunds, payouts and account-holder checks.',
                },
                blocks: [
                    {
                        kind: 'flow',
                        label: {ko: '상용 결제 확정 — 노티와 거래조회', en: 'Production payment confirmation — notifications and inquiries'},
                        steps: [
                            {
                                title: {ko: '노티', en: 'Notification'},
                                desc: {
                                    ko: 'PG 노티를 검증한 뒤 결제를 확정합니다. 신청 상태와 결제 상태를 따로 기록하고, 카드 취소는 PG 취소 응답으로 확정합니다.',
                                    en: 'Payment confirmation follows validation of the PG notification. Application and payment states are tracked separately; card cancellations are confirmed from the PG cancellation response.',
                                },
                            },
                            {
                                title: {ko: '노티 유실 — 거래조회', en: 'Lost notification — inquiry'},
                                desc: {
                                    ko: '노티가 오지 않아 확인중인 결제는 매분 도는 스케줄러가 거래조회로 다시 확인합니다. 조회에 답을 받지 못했다고 결제 실패로 확정하지 않습니다.',
                                    en: 'A scheduler runs every minute to query payments awaiting confirmation when a notification is missing. An unanswered inquiry is not treated as a failed payment.',
                                },
                            },
                            {
                                title: {ko: '창에서 끊긴 결제', en: 'Payments cut off in the window'},
                                desc: {
                                    ko: '결제창에서 이탈한 건은 별도 스케줄러가 거래를 조회합니다. 노티 수신 외에도 승인 여부를 확인할 경로를 뒀습니다.',
                                    en: 'A separate scheduler queries transactions left behind when a member exits the payment window, providing another way to check whether payment was approved.',
                                },
                            },
                        ],
                    },
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '참가비 환급과 상금 지급을 나눈다', en: 'Entry-fee refunds and prize payouts follow separate paths'},
                                children: [
                                    {
                                        ko: '생존자의 참가비는 원결제 카드 승인취소로 환급합니다. 상금은 정산 후 지갑에 적립하고, 본인 계좌로 출금하도록 연결했습니다',
                                        en: 'Survivors receive their entry fee through cancellation of the original card payment. Prizes are credited to a wallet after settlement and can be withdrawn to the member\'s bank account',
                                    },
                                    {
                                        ko: '미완료 환급은 재시도하고, 환급됐지만 장부에 반영되지 않은 건은 별도 스케줄러가 이어 기록합니다',
                                        en: 'Separate schedulers retry incomplete refunds and complete ledger entries when a refund has not yet been recorded',
                                    },
                                ],
                            },
                            {
                                text: {ko: '출금 — 예금주 조회와 지급대행', en: 'Payouts — account-holder check and transfer'},
                                children: [
                                    {
                                        ko: '송금 전에 예금주를 조회하고, 이름이 맞지 않거나 조회에 실패하면 송금을 막습니다. 송금 요청 뒤에는 결과조회 스케줄러로 처리 상태를 확인합니다',
                                        en: 'Transfers are blocked if the account-holder check fails or the name does not match. After a transfer request, a scheduler queries its processing status',
                                    },
                                ],
                            },
                            {
                                text: {ko: '상금 계산 — 건별 반올림을 맞춘다', en: 'Prize calculation — round each transaction'},
                                children: [
                                    {
                                        ko: '2026-08-27~09-04 PG 정산 내역에서 거래별 원 단위 반올림을 확인했습니다. 탈락 7건의 산식 비교에서 합계에 한 번 적용하면 상금 재원이 1원 많아져, 거래별 수수료를 반올림한 뒤 더하도록 고쳤습니다',
                                        en: 'PG settlement records for 2026-08-27 through 09-04 showed fees rounded to the nearest won per transaction. Comparing the formulas for 7 eliminated entries, applying the rate to the total overstated the prize amount by 1 won. I changed the calculation to sum individually rounded fees',
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        kind: 'metrics',
                        label: {ko: '상용 대사와 코드 테스트 — 확인한 범위', en: 'Production reconciliation and code tests — scope of evidence'},
                        items: [
                            {value: '42', label: {ko: '환급 건수 — 2026-09-22 상용 첫 회차 · 미션 3개. PG 전건 성공, 대상·처리 수 일치', en: 'Refunds — first production round, 3 missions, 2026-09-22. PG success for every refund; expected and processed counts matched'}},
                            {value: '24', label: {ko: '노티 검증 테스트 — 2026-11-06 dev/main · 실제 서비스 객체 사용. 상용 거래 건수 아님', en: 'Notification tests — 2026-11-06, dev/main, using a real service instance. A test count, not a production transaction count'}},
                        ],
                    },
                ],
                aside: [
                    {
                        kind: 'note',
                        title: {ko: '아직 개발 브랜치', en: 'Still on the development branch'},
                        desc: {
                            ko: '결제 확정 UPDATE 의 출발 상태를 요청·확인중으로 제한한 보강은 2026-10-31 개발 브랜치에만 있습니다. 확인한 상용 태그 20261029 에는 포함되지 않았습니다.',
                            en: 'The 2026-10-31 change restricting payment-confirmation updates to requested or confirming states is still on the development branch. It is absent from the verified production tag, 20261029.',
                        },
                    },
                    {
                        kind: 'note',
                        title: {ko: '검증한 범위', en: 'What the checks establish'},
                        desc: {
                            ko: '상용 환급 결과는 2026-09-22 대사한 첫 회차 범위입니다. 노티 검증은 개발 브랜치의 코드 테스트입니다. 이 결과만으로 PG 실거래 전 구간이나 모든 장애 상황의 복구를 검증했다고 말할 수는 없습니다.',
                            en: 'The production refund result covers the first round reconciled on 2026-09-22. Notification checks are code tests from the development branch. These results do not establish end-to-end validation with the live PG or recovery from every failure scenario.',
                        },
                    },
                ],
            },
            {
                id: 'operation',
                label: {ko: '운영', en: 'Operations'},
                title: {ko: '투어 · 미션 운영 현황', en: 'Tour and mission operations'},
                icon: <FaMapLocationDot/>,
                lead: {
                    ko: '지자체·공공기관·민간이 각자 다른 규칙으로 여는 투어를 하나의 서버 구조 위에서 운영했습니다.',
                    en: 'Municipalities, public agencies and private partners each open tours with their own rules — all running on one server structure.',
                },
                blocks: [
                    {
                        kind: 'metrics',
                        label: {ko: '운영 현황', en: 'Operations at a glance'},
                        items: [
                            {value: '25', label: {ko: '운영 투어 · 미션', en: 'Tours & missions'}},
                            {value: '9', label: {ko: '주최 기관', en: 'Partner organizations'}},
                            {value: '5', label: {ko: '광역 지자체 권역', en: 'Metropolitan regions'}},
                        ],
                    },
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '지자체 · 공공기관 투어', en: 'Municipal and public agency tours'},
                                children: [
                                    {
                                        ko: '경기관광공사 평화누리길·평화누리 자전거길, 경기둘레길 스탬프투어',
                                        en: 'Gyeonggi Tourism Organization: Peace Nuri trail, Peace Nuri bike route and Gyeonggi Dulle-gil stamp tours'
                                    },
                                    {
                                        ko: '경기도 이천시 도자기 축제, 쌀문화축제, 설봉 둘레길 등 다수 운영',
                                        en: 'Icheon: ceramics festival, rice culture festival and Seolbong trail challenges'
                                    },
                                    {
                                        ko: '경상남도 양산시 낙동강 자전거길·힐링걷기, 국립세종수목원 정원 투어',
                                        en: 'Yangsan Nakdong River routes and the Sejong National Arboretum garden tour'
                                    },
                                ],
                            },
                            {
                                text: {
                                    ko: '화성시 "쓰리 Go" 챌린지 정기 운영',
                                    en: 'Recurring "Three GO" challenge for Hwaseong City'
                                },
                                children: [
                                    {
                                        ko: '화성시 체육회와 월 단위 스포츠DAY 미션을 연속 개설',
                                        en: 'Ran monthly Sports DAY missions with the Hwaseong City Sports Council'
                                    },
                                    {
                                        ko: '만보기·자전거·등산 세 가지 운동 유형과 지역화폐 리워드 연동',
                                        en: 'Supported pedometer, cycling and hiking modes tied to local-currency rewards'
                                    },
                                ],
                            },
                            {
                                text: {
                                    ko: '상시 · 단기 투어를 같은 구조로 수용',
                                    en: 'One structure for both always-on and short-run tours'
                                },
                                children: [
                                    {
                                        ko: '하루짜리 축제 투어부터 2030년까지 열리는 상시 투어까지 동일 스키마로 운영',
                                        en: 'From single-day festival tours to always-on tours scheduled through 2030, all on one schema'
                                    },
                                    {
                                        ko: '주최 기관별 참여 조건과 안내 문구를 데이터로 분리해 서버 배포 없이 개설',
                                        en: 'Kept per-organizer rules and copy as data so new tours open without a server release'
                                    },
                                ],
                            },
                        ],
                    },
                ],
                aside: [
                    {
                        kind: 'note',
                        title: {ko: '설계가 증명된 지점', en: 'Where the design proved itself'},
                        desc: {
                            ko: '주최 기관마다 참여 자격·리워드·기간이 전부 달랐지만, 투어를 데이터로 다루는 구조 덕분에 신규 개설에 서버 코드 변경이 필요하지 않았습니다.',
                            en: 'Every organizer had different eligibility, rewards and durations, yet because tours are handled as data, opening a new one required no server code change.',
                        },
                    },
                ],
            },
            {
                /* 근거: 10/1 장애 — orda.md §2·§3.3·§4·§5 · server-orda-stamp 25f136be */
                id: 'incident',
                label: {ko: '장애', en: 'Incident'},
                title: {ko: '미션 오픈 정각의 접속 급증 — 장애 두 번', en: 'Traffic spikes at mission launch — two outages'},
                icon: <FaTriangleExclamation/>,
                lead: {
                    ko: '2026-03-01 09:00, 화성시 미션 오픈과 동시에 접속이 분당 700회 이상으로 뛰며 RDS 가 포화됐습니다. 원인은 트래픽 자체가 아니라 메인 화면의 투어 목록 쿼리였습니다.',
                    en: 'At 09:00 on 2026-03-01 a Hwaseong mission opened and requests jumped past 700 per minute, saturating RDS. The real cause was not the traffic but the tour-list query on the main screen.',
                },
                blocks: [
                    {
                        kind: 'flow',
                        label: {ko: '타임라인', en: 'Timeline'},
                        steps: [
                            {
                                title: {ko: '09:00 · 발생', en: '09:00 · Onset'},
                                desc: {
                                    ko: '미션 오픈 정각에 초기 접속이 분당 700회 이상으로 급증. 앱 접속 불가, 메인 화면 투어 조회 실패. 영향 예상 대상 3,749명.',
                                    en: 'Initial requests spiked past 700 per minute at launch. The app could not connect and the main screen failed to load tours. An estimated 3,749 users were affected.',
                                },
                            },
                            {
                                title: {ko: '09:19 · 인지와 재기동', en: '09:19 · Detected, restarted'},
                                desc: {
                                    ko: '인지 후 내부 전파와 긴급 재기동. 장애 지속. 09:47 인스턴스 1대 증설, 09:57 에도 지속 — 병목은 WAS 가 아니었습니다.',
                                    en: 'Escalated internally and restarted. Still down. Added an instance at 09:47, still down at 09:57 — the bottleneck was not the app server.',
                                },
                            },
                            {
                                title: {ko: '10:20 · RDS 증설로 복구', en: '10:20 · Recovered by scaling RDS'},
                                desc: {
                                    ko: 'RDS 를 c2m16 → c8m64 로 올려 정상화. 11:30 트래픽이 안정된 뒤 증설한 인스턴스 제거.',
                                    en: 'Scaled RDS from c2m16 to c8m64 and the service recovered. Removed the extra instance at 11:30 once traffic settled.',
                                },
                            },
                            {
                                title: {ko: '03-03 · 원인 쿼리 튜닝', en: '03-03 · Tuned the root-cause query'},
                                desc: {
                                    ko: '투어 목록 조회가 전체 사용자의 참여 이력을 훑고 있었습니다. UV 산정 로직을 고쳐 평균 응답 208ms → 30ms.',
                                    en: 'The tour-list query was scanning every user\'s participation history. Rewrote the UV calculation: average response 208ms → 30ms.',
                                },
                            },
                            {
                                title: {ko: '03-04 · 유입을 고르게', en: '03-04 · Flattening the inflow'},
                                desc: {
                                    ko: '홍보 푸시가 사용자를 한 시각에 모으지 않도록 분할 발송 스케줄링을 넣고, RDS 를 c4m32 로 내렸습니다. 03-05 전체 푸시를 그 위에서 발송.',
                                    en: 'Added scheduled, split push delivery so promotions no longer herd users into one minute, then stepped RDS down to c4m32. Sent the full push on 03-05 over that setup.',
                                },
                            },
                        ],
                    },
                    {
                        kind: 'metrics',
                        label: {ko: '검증', en: 'Verified'},
                        items: [
                            {value: '30ms', label: {ko: '투어 목록 평균 응답', en: 'Tour-list average response'}, delta: '208ms → 30ms'},
                            {value: {ko: '700회/분', en: '700/min'}, label: {ko: '오픈 정각 유입', en: 'Requests at launch'}},
                            {value: 'c4m32', label: {ko: 'RDS 최종 사양', en: 'Final RDS size'}, delta: 'c2m16 → c8m64 → c4m32'},
                            {value: '3,749', label: {ko: '영향 예상 대상', en: 'Users affected'}},
                        ],
                    },
                ],
                aside: [
                    {
                        kind: 'note',
                        title: {ko: '남은 것', en: 'What remained'},
                        desc: {
                            ko: '정합성을 위해 쓰던 FOR UPDATE 를 걷는 작업, 로그 보관 주기 90일 → 30일, 그리고 20~30초 만에 성공하는 쿼리는 알림이 울리지 않는다는 문제 — DB 타임아웃 정책이 뒤따랐습니다.',
                            en: 'Removing the FOR UPDATE used for consistency, cutting log retention from 90 to 30 days, and the fact that a query succeeding in 20–30 seconds never fires an alert — a DB timeout policy followed.',
                        },
                    },
                    {
                        kind: 'note',
                        title: {ko: '두 번째 — 2026-10-01 00:10 KST 미션 오픈', en: 'The second outage — mission launch at 2026-10-01 00:10 KST'},
                        desc: {
                            ko: '자정 걸음 동기화와 00:10 KST 미션 오픈이 겹친 장애입니다. 당시 기록에는 커넥션 획득 실패 599,987건·데드락 15건·동시 요청 4,075건(Tomcat 상한 4,096)이 남았고, 00:13에는 1호기에서 OOM 7건이 기록됐습니다. 이후 회원 무관 조회에 캐시를 적용하고 투어 시작의 잠금 읽기를 제거했으며 DB 타임아웃을 조정했습니다. 성능 개선의 결정·배포는 제가, 분석·구현·측정은 Claude Code가 맡았습니다. 부하 재현 검증은 아직 하지 않았습니다 — 그래서 «검증 완료»라고 적지 않습니다.',
                            en: 'Midnight step synchronization overlapped with the 00:10 KST mission launch. Incident records show 599,987 connection acquisition failures, 15 deadlocks and 4,075 concurrent requests against a Tomcat limit of 4,096; server 1 logged 7 OOM errors at 00:13. Subsequent changes cached member-independent reads, removed locking reads from tour entry and adjusted DB timeouts. I made the performance decisions and deployed; Claude Code analyzed, implemented and measured. The incident load has not been reproduced, so the response is not marked verified.',
                        },
                    },
                ],
            },
            {
                /* 근거: orda.md 서두·§0·§2·§3.1·§4·§5 · server-orda-stamp fe3a124b · d35d5dff · 9805eea0 · c9b52024 · a1aa48e2 · b63f136e · 5e17b794 · 24ce221b */
                id: 'performance',
                label: {ko: '성능', en: 'Performance'},
                title: {ko: '10/1 이후 — 요청마다 돌던 SQL 을 걷다', en: 'After 10/1 — removing the SQL that ran on every request'},
                icon: <FaGaugeHigh/>,
                lead: {
                    ko: '2026-10-01 장애 당시 Performance Insights에서 쓰기 DB의 1위 쿼리는 투어 목록 집계였습니다(초당 98회). 이후 회원과 무관한 조회를 캐시로 옮기고 회원별 값은 SQL로 읽도록 나눴습니다. 성능 개선의 결정·배포는 제가, 분석·구현·측정은 Claude Code가 맡았습니다.',
                    en: 'During the 2026-10-01 outage, Performance Insights showed tour-list aggregation as the writer\'s top SQL query, at 98 calls per second. Subsequent changes cached member-independent reads and kept member-specific data in SQL. I made the performance decisions and deployed; Claude Code handled analysis, implementation and measurement.',
                },
                blocks: [
                    {
                        kind: 'metrics',
                        label: {ko: '요청당 SQL — 20261029 상용 판 코드의 테스트 문장 수, 운영 응답시간 실측과는 다름', en: 'SQL per request — test counts for code in production release 20261029, not production latency measurements'},
                        items: [
                            {value: '4', label: {ko: '스탬프북', en: 'Stamp book'}, delta: '7 → 4'},
                            {value: '4', label: {ko: '생존미션 상세 (로그인)', en: 'Survival detail (signed in)'}, delta: '8 → 4'},
                            {value: '0', label: {ko: '생존미션 상세 (비로그인)', en: 'Survival detail (signed out)'}, delta: '5 → 0'},
                        ],
                    },
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '회원과 무관한 값은 캐시, 회원의 값만 SQL', en: 'Member-independent values in caches, only member data in SQL'},
                                children: [
                                    {
                                        ko: '투어 · 유형별 스탬프 수와 점수는 따로 세어 캐시하고, SQL 은 회원의 참여 · 획득 행만 읽는다',
                                        en: 'Stamp counts and scores per tour and type are counted separately and cached; SQL reads only the member\'s participation and earned rows',
                                    },
                                    {
                                        ko: '지도 반경 조회 — 앱이 늘 반경 1,000km로 요청하던 ST_Contains(ST_Buffer) SQL을 걷고, 전체 스탬프 캐시를 코드에서 거리로 거른다',
                                        en: 'Map radius search — replaced the ST_Contains(ST_Buffer) SQL used for the app\'s fixed 1,000km search radius with distance filtering over the cached stamp list',
                                    },
                                    {
                                        ko: '메인 산 목록의 거리 쿼리와 지역 필터 CTE 는 투어 원본 캐시의 좌표 · 지역 코드로 대신했다',
                                        en: 'The main mountain list\'s distance query and region-filter CTE were replaced by coordinates and region codes from the tour catalog cache',
                                    },
                                ],
                            },
                            {
                                text: {ko: '만료 순간에 몰리지 않게', en: 'No stampede at expiry'},
                                children: [
                                    {
                                        ko: '같은 키에 몰린 요청은 한 번의 적재를 함께 기다린다 (sync 적재 · SharedLoadCaffeineCache)',
                                        en: 'Requests piling onto one key wait on a single load together (sync loading, SharedLoadCaffeineCache)',
                                    },
                                    {
                                        ko: '투어 원본 · 스탬프 집계는 Caffeine refreshAfterWrite — 1초 지난 조회는 옛 값을 바로 받고, 다시 읽기는 데몬 스레드 하나가 뒤에서 한다',
                                        en: 'The tour catalog and stamp aggregates use Caffeine refreshAfterWrite — a read after one second gets the previous value at once while a single daemon thread reloads in the background',
                                    },
                                ],
                            },
                            {
                                text: {ko: '응답 비교와 성능 검증을 나눈다', en: 'Checking responses separately from performance'},
                                children: [
                                    {
                                        ko: '메인 목록은 옛 SQL을 테스트 기준본으로 남겨 새 조회 결과와 대조했다. 이 응답 비교만으로 운영 부하에서의 성능을 검증한 것은 아니다',
                                        en: 'The main list keeps the old SQL as a test baseline for comparing query results. Matching responses does not establish performance under production load',
                                    },
                                    {
                                        ko: '대가 — 어드민이 바꾼 스탬프 · 종목은 캐시 주기만큼 늦게 앱에 보인다',
                                        en: 'The cost — stamp and activity changes made in the admin reach the app only after the cache period',
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        kind: 'metrics',
                        label: {ko: '2026-11-01 자정 운영 모니터링 관측 — WAS 4대·RDS writer 8 vCPU 임시 증설 중. 부하 시험 결과는 아님', en: 'Production monitoring around midnight on 2026-11-01 — temporary scale-up to 4 app servers and an 8-vCPU RDS writer; not a load test'},
                        items: [
                            {value: {ko: '42.4만', en: '424K'}, label: {ko: '자정 구간 1시간 요청', en: 'Requests in the one-hour midnight window'}},
                            {value: {ko: '약 700건/초', en: '~700/s'}, label: {ko: '요청률 최대 (00:10 KST, 1분 평균)', en: 'Peak request rate (00:10 KST, 1-min average)'}},
                            {value: '19.4%', label: {ko: 'RDS writer CPU 최대', en: 'RDS writer CPU peak'}},
                            {value: '61.5%', label: {ko: 'WAS 서버 CPU 최대 (4대 중)', en: 'App server CPU peak (of 4)'}},
                        ],
                    },
                ],
                aside: [
                    {
                        kind: 'note',
                        title: {ko: '견줄 때 조심할 것', en: 'A caution on comparing'},
                        desc: {
                            ko: '11/1은 WAS 4대·RDS writer 8 vCPU로 임시 증설 중이었고, 평소 자정은 WAS 2대의 접근 로그로 집계했습니다. 서버 사양과 집계 방식이 달라 개선 배율로 견주지 않습니다. 코드 변경만의 DB 부하 감소와 캐시 적중률은 측정하지 않았고, 부하 재현도 검증하지 않았습니다. 증설 원복 완료와 원복 뒤 같은 시간대의 재측정은 근거에서 확인하지 못했습니다.',
                            en: 'The 11/1 observations used a temporary scale-up to 4 app servers and an 8-vCPU RDS writer; the usual midnight baseline came from access logs on 2 app servers. Capacity and collection methods differ, so they do not support an improvement ratio. DB load reduction attributable to code changes and cache hit rate were not measured, and the incident load was not reproduced. The evidence does not confirm that capacity was restored or that the same window was measured afterward.',
                        },
                    },
                    {
                        kind: 'note',
                        title: {ko: '아직 세지 않은 것', en: 'Not counted yet'},
                        desc: {
                            ko: '20261029 상용 판 뒤의 리팩토링 — 스탬프북 4 → 3, 비속어 검사 5 → 1, 인덱스를 EXPLAIN으로 묶는 테스트 — 은 2026-11-08 근거 기준 아직 개발 브랜치에만 있습니다. 위 상용 판의 테스트 수치나 운영 관측에 포함하지 않았고, 실제 데이터의 EXPLAIN도 검증하지 않았습니다.',
                            en: 'As of the 2026-11-08 evidence review, refactoring after production release 20261029 — stamp book 4 → 3, profanity checks 5 → 1 and EXPLAIN assertions for indexes — remains on the development branch. It is excluded from the release test counts and production observations above. EXPLAIN against real data has not been verified either.',
                        },
                    },
                ],
            },
            /* 근거: orda.md §0·§3.3·§5 · server-orda-stamp fe3a124b(상용 태그 기준)·fcde3e56(증설 설정) */
            {
                id: 'infra',
                label: {ko: '인프라', en: 'Infra'},
                title: {ko: 'AWS 클라우드 인프라 토폴로지', en: 'AWS cloud infrastructure topology'},
                icon: <FaCloud/>,
                lead: {
                    ko: '상용 API는 NLB를 거쳐 WAS로 요청을 받습니다. 2026-10-31 상용 서버 2대에서 확인한 구성에서는 WAS가 TLS를 처리합니다.',
                    en: 'Production API traffic reaches the app servers through an NLB. In the configuration verified on two production servers on 2026-10-31, TLS terminates at the app servers.',
                },
                blocks: [
                    {
                        kind: 'media',
                        media: {
                            node: <AwsTopologyDiagram/>,
                            alt: {
                                ko: 'AWS 기반 오르다 인프라 토폴로지 다이어그램',
                                en: 'Diagram of the ORDA infrastructure topology on AWS'
                            },
                            frame: 'plain',
                            size: 'full',
                        },
                    },
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: 'Edge — 도메인과 트래픽 진입 정리', en: 'Edge — organizing domains and traffic entry'},
                                children: [
                                    {
                                        ko: 'Route 53으로 서비스 도메인과 환경별 레코드 관리',
                                        en: 'Managed service domains and per-environment records in Route 53'
                                    },
                                    {
                                        ko: 'NLB는 L4 트래픽을 전달하고 WAS가 TLS를 처리 — 2026-10-31 상용 서버 2대에서 확인',
                                        en: 'The NLB forwards Layer 4 traffic; TLS terminates at the app servers — verified on two production servers on 2026-10-31'
                                    },
                                ],
                            },
                            {
                                text: {
                                    ko: 'Application — API 계층',
                                    en: 'Application — the API layer'
                                },
                                children: [
                                    {
                                        ko: '상용 API는 JAR로 실행하고 개발 서버는 Docker 이미지로 실행',
                                        en: 'The production API runs from a JAR; the development server runs a Docker image'
                                    },
                                    {
                                        ko: '이미지 리사이징 등 비동기 후처리는 Lambda로 분리',
                                        en: 'Split async post-processing such as image resizing into Lambda'
                                    },
                                ],
                            },
                            {
                                text: {
                                    ko: 'Data — 영속 계층과 정적 자산 분리',
                                    en: 'Data — separating persistence from static assets'
                                },
                                children: [
                                    {
                                        ko: 'RDS에 트랜잭션 데이터, S3에 스탬프·이미지 자산 적재',
                                        en: 'Transactional data in RDS, stamp and image assets in S3'
                                    },
                                    {
                                        ko: 'RDS 는 Aurora 클러스터 — 3/1 장애 뒤 c2m16 → c4m32, 10/1 뒤 DB 타임아웃 4단계(잠금 10초 < 문장 15초 < 소켓 30초 < 트랜잭션 60초)',
                                        en: 'RDS is an Aurora cluster — c2m16 → c4m32 after the 3/1 outage, four-tier DB timeouts after 10/1 (lock 10s < statement 15s < socket 30s < transaction 60s)'
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        kind: 'note',
                        title: {ko: '기본 구성과 임시 증설', en: 'Baseline capacity and temporary scaling'},
                        desc: {
                            ko: '기본 구성은 상용 EC2 2대입니다. 2026-10-30부터 11-02까지 예정된 임시 증설로 11-01에는 4대에서 관측했습니다. 2026-11-08 근거 확인 시점까지 원복 완료 기록은 확인하지 못했습니다.',
                            en: 'The baseline is two production EC2 instances. A temporary increase scheduled for 2026-10-30 through 11-02 was in place during the 11-01 observations, with four instances. The evidence review on 2026-11-08 found no record confirming a return to baseline.',
                        },
                    },
                ],
            },
            /* 근거: orda.md §0·§5 · server-orda-stamp fe3a124b(상용 태그 기준) · Jenkinsfile·upload.gradle */
            {
                id: 'cicd',
                label: {ko: '배포', en: 'Delivery'},
                title: {ko: '개발 자동 배포 · 상용 수동 배포', en: 'Automated development delivery, manual production deployment'},
                icon: <SiDocker/>,
                lead: {
                    ko: 'Jenkins 파이프라인은 개발 서버 배포까지 이어집니다. 상용 배포 단계는 건너뛰며, JAR 업로드 뒤의 교체·재기동은 사람이 진행합니다.',
                    en: 'The Jenkins pipeline deploys through to the development server and skips production deployment. In production, a person replaces the JAR and restarts each server after upload.',
                },
                blocks: [
                    {
                        kind: 'media',
                        media: {
                            node: <CicdPipelineDiagram/>,
                            alt: {
                                ko: 'Jenkins와 Harbor 기반 개발 서버 배포 파이프라인 — 상용은 별도 수동 배포',
                                en: 'Jenkins and Harbor pipeline for development deployments — production is deployed manually in a separate process'
                            },
                            frame: 'plain',
                            size: 'full',
                        },
                    },
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '개발 — 테스트에서 서버 배포까지', en: 'Development — from tests to deployment'},
                                children: [
                                    {
                                        ko: '테스트 → Qodana 정적 분석 → 이미지 빌드 → Harbor 푸시 → 개발 서버 SSH 배포',
                                        en: 'Tests → Qodana static analysis → image build → Harbor push → SSH deployment to the development server'
                                    },
                                ],
                            },
                            {
                                text: {ko: '상용 — 업로드 뒤 교체·재기동은 수동', en: 'Production — manual replacement and restart after upload'},
                                children: [
                                    {
                                        ko: 'Jenkins의 상용 배포 단계는 건너뛴다. 상용 업로드 작업도 JAR 전송까지만 수행한다',
                                        en: 'Jenkins skips the production deployment stage. The production upload task only transfers the JAR'
                                    },
                                    {
                                        ko: '서버를 한 대씩 멈추고 JAR를 교체한 뒤 재기동한다 — 이 순서를 자동 실행하는 롤링 배포 스크립트는 아직 없다',
                                        en: 'A person stops each server, replaces the JAR and restarts it before moving to the next — no script automates this rolling sequence yet'
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
            /* 근거: orda.md §0·§3.3·§5 · server-orda-stamp d39c6501(근거 확인 판) */
            {
                id: 'observability',
                label: {ko: '관측', en: 'Observability'},
                title: {ko: '관측 도입과 알림 전달의 한계', en: 'Building observability — and the gap in alert delivery'},
                icon: <FaTowerObservation/>,
                lead: {
                    ko: '2026-10-01에는 Prometheus·Grafana를 로컬에 구성했습니다. 운영 기록에서 확인한 상용 수집 시작은 10-30이며, 10-31에는 수집 위치를 WAS 밖 별도 서버로 옮겼습니다.',
                    en: 'Prometheus and Grafana were set up locally on 2026-10-01. Operations records date the start of production collection to October 30 and its move off the app servers to a separate server to October 31.',
                },
                blocks: [
                    {
                        kind: 'media',
                        media: {
                            node: <ObservabilityDiagram/>,
                            alt: {
                                ko: '임시 증설 WAS의 지표 수집, Prometheus 규칙 평가, Grafana 표시와 알림 발송의 한계를 나타낸 도식',
                                en: 'Diagram of metric collection during temporary scale-up, Prometheus rule evaluation, Grafana displays and the gap in alert delivery',
                            },
                            frame: 'plain',
                            size: 'full',
                        },
                    },
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '2026-10-31 구성 기록 — 수집과 보관', en: 'Collection and retention — configuration recorded on 2026-10-31'},
                                children: [
                                    {
                                        ko: '임시 증설 중인 WAS 4대의 지표를 별도 서버에서 수집한다. Prometheus 보관 설정은 60일·용량 상한 10GB다',
                                        en: 'A separate server collects metrics from 4 app servers during temporary scale-up. Prometheus retention is configured for 60 days, with a 10GB size cap'
                                    },
                                    {
                                        ko: 'Grafana 대시보드는 34패널로 구성하고 CPU·메모리·디스크 구획을 맨 위에 둔다',
                                        en: 'The Grafana dashboard has 34 panels, with CPU, memory and disk sections at the top'
                                    },
                                ],
                            },
                            {
                                text: {ko: '2026-10-31 구성 기록 — 알림 규칙 9종', en: '9 alert rules — configuration recorded on 2026-10-31'},
                                children: [
                                    {
                                        ko: '인스턴스 중단·5xx 비율·DB 커넥션 획득 실패·Hikari 대기·GC 후 Old 영역·GC 정지·힙·CPU·디스크를 평가한다',
                                        en: 'The rules cover instance availability, 5xx ratio, DB connection acquisition failures, Hikari waiters, old-generation usage after GC, GC pauses, heap usage, CPU and disk space'
                                    },
                                    {
                                        ko: '5xx 비율은 5분 동안 요청 100건 이상일 때 판정한다. DB 커넥션 획득 실패는 누적 증가를 보고, CPU는 5분 평균 85%를 기준으로 삼는다',
                                        en: 'The 5xx rule requires at least 100 requests over 5 minutes. The DB connection rule checks increases in the failure counter; the CPU rule uses a 5-minute average threshold of 85%'
                                    },
                                    {
                                        ko: 'promtool 규칙 검사 9건을 통과했다 — 이 결과는 장애 감지나 알림 수신까지 검증한 결과가 아니다',
                                        en: 'All 9 rule checks passed in promtool — that result does not establish incident detection or successful notification delivery'
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        kind: 'note',
                        title: {ko: '규칙 평가와 알림 전달은 별개', en: 'Rule evaluation and notification delivery are separate'},
                        desc: {
                            ko: '2026-11-08 근거 확인 기준, Alertmanager는 구성하지 않았습니다. Prometheus 규칙의 발화 상태는 Grafana 표에서 확인하지만, 메트릭 알림을 Slack 등으로 발송하지는 않습니다.',
                            en: 'As of the 2026-11-08 evidence review, Alertmanager was not configured. Firing rules can be checked in a Grafana table, but metric alerts are not sent to Slack or other notification channels.',
                        },
                    },
                    {
                        kind: 'note',
                        title: {ko: '구성 기록의 범위', en: 'Scope of the configuration records'},
                        desc: {
                            ko: '이 구성은 2026-10-30~31 운영 기록 기준이며, 앱 서버의 상용 태그 20261029와 구분합니다. 2026-11-08 근거 확인 시점까지 임시 증설의 원복 완료 기록은 확인하지 못했습니다.',
                            en: 'This configuration is documented in operations records from October 30–31, 2026, separately from the app server release tag 20261029. The evidence review on November 8 found no record confirming that the temporary scale-up had been reverted.',
                        },
                    },
                ],
            },
            /* 근거: orda.md §0·§3.3·§5 · server-orda-stamp fe3a124b(상용 태그 기준) · Jenkinsfile·upload.gradle·ops/monitoring/README.md */
            {
                id: 'result',
                label: {ko: '성과', en: 'Outcome'},
                title: {ko: '운영 성과와 남은 것', en: 'What it achieved and what remains'},
                icon: <FaUsers/>,
                blocks: [
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '성장 속도에 맞춰 구조를 단순하게 유지', en: 'Kept the structure simple as it grew'},
                                children: [
                                    {
                                        ko: '과한 선반영 대신 필요한 시점에 계층을 확장하는 방식 선택',
                                        en: 'Chose to add layers when needed instead of over-engineering upfront'
                                    },
                                    {
                                        ko: '운영 인력이 적어도 이해 가능한 토폴로지 유지',
                                        en: 'Kept a topology a small ops team can still reason about'
                                    },
                                ],
                            },
                            {
                                text: {
                                    ko: '자동화한 범위와 남은 수동 작업',
                                    en: 'What is automated and what still needs an operator'
                                },
                                children: [
                                    {
                                        ko: '개발 서버 배포는 파이프라인으로 연결했다. 상용은 JAR 업로드 뒤 교체·순차 재기동을 사람이 수행한다',
                                        en: 'The pipeline handles development deployments. In production, an operator replaces the uploaded JAR and restarts servers one at a time'
                                    },
                                    {
                                        ko: 'Prometheus 규칙의 발화 상태는 Grafana에서 확인한다. Alertmanager가 없어 메트릭 알림은 발송하지 않는다',
                                        en: 'Firing Prometheus rules are visible in Grafana. Metric notifications are not sent because Alertmanager is not configured'
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        id: 'navigation-statistics',
        title: {ko: '내비게이션 서버 유지보수 & 통합통계 시스템', en: 'Navigation server maintenance & unified statistics system'},
        period: {ko: '2025.01 - 현재', en: '2025.01 - Present'},
        role: {ko: 'Backend Engineer · 통계 Owner', en: 'Backend Engineer · stats owner'},
        summary: {
            ko: 'AIR·Toyota의 총계·CTR·재탐색 통계를 Kotlin 서버의 정기 집계 잡으로 옮겼습니다.',
            en: 'Moved AIR and Toyota totals, click-through rates and rerouting statistics into scheduled jobs on a Kotlin server.',
        },
        metrics: [
            {value: '2', label: {ko: '유지보수 참여 서비스 (AIR · Toyota)', en: 'Services I helped maintain (AIR · Toyota)'}},
            {value: '35', label: {ko: 'BigQuery 원천 테이블 · 3 데이터셋', en: 'BigQuery source tables · 3 datasets'}},
            {value: '22', label: {ko: '@Scheduled 집계 잡 · MySQL 테이블', en: '@Scheduled jobs · MySQL tables'}},
            {value: '4', label: {ko: 'Grafana 대시보드', en: 'Grafana dashboards'}},
        ],
        impact: [
            {
                ko: 'AIR·Toyota 서버 유지보수 참여 — 탐색 규격 대응, 로그 API 연동, 길찾기 오류 수정, 거래 ID 기준 오퍼월 중복지급 차단',
                en: 'Contributed to AIR and Toyota server maintenance — routing protocol updates, log API integration, a routing bug fix and duplicate offerwall payout checks by transaction ID',
            },
            {
                ko: 'Toyota API 로그 → BigQuery 적재 경로 구축 — 응답 AOP 가 JSON 한 줄로 남기고, 새벽 cron 이 GCS 를 거쳐 bq load. 날짜를 주면 재적재',
                en: 'Built the Toyota API log path into BigQuery: a response AOP writes one JSON line per call, a nightly cron loads it through GCS with bq load, and a date argument reloads a day',
            },
            {
                ko: 'Kotlin 통계 서버에 헥사고날 계층과 AIR·Toyota 모듈을 설계 — 도메인 디렉터리 6개 중 rank는 포트만 남아 구현·잡 없음',
                en: 'Designed hexagonal layers and AIR/Toyota modules for the Kotlin statistics server — six domain directories, with only ports remaining in rank and no implementation or jobs',
            },
            {
                ko: '원격 main의 집계 경로 — BigQuery 35 테이블 → @Scheduled 잡 22개 → MySQL 집계 22 테이블 → Grafana 대시보드 4개·운영 대시보드',
                en: 'Aggregation code on remote main: 35 BigQuery tables → 22 @Scheduled jobs → 22 MySQL aggregate tables → 4 Grafana dashboards and an ops dashboard',
            },
            {
                ko: 'MCP 도구 6개·배치 실행 기록·운영 화면 재작성은 Claude와 공동 구현 — 아직 로컬 개발 브랜치, 원격 반영·배포 미확인',
                en: 'Co-developed 6 MCP tools, batch run history and an ops UI rewrite with Claude — still on a local development branch; remote integration and deployment are unverified',
            },
        ],
        story: {
            problem: {
                ko: 'AIR·Toyota 로그가 BigQuery 프로젝트 둘에 흩어져 있었다. 통계 서버에는 Python 수집기 7개가 참고 자료로 남아 있다.',
                en: 'AIR and Toyota logs were spread across two BigQuery projects. The statistics repository retains seven Python collectors as reference code.',
            },
            action: {
                ko: '총계·CTR·재탐색 기능을 Kotlin 집계 잡으로 옮겼다. AIR·Toyota 모듈을 나누고 BigQuery → MySQL → Grafana로 이었다.',
                en: 'Ported totals, click-through rates and rerouting statistics to Kotlin jobs, with separate AIR and Toyota modules connecting BigQuery to MySQL and Grafana.',
            },
            result: {
                ko: '늦은 로그를 반영하는 월간 재적재를 구현했다. 기존 Python 수집기의 운영 중단 여부는 확인하지 않았다. 실행 기록·MCP·날짜 없는 파티션 경보는 Claude와 공동 구현한 로컬 개발 브랜치에 있다 — 원격 반영·배포 미확인.',
                en: 'Implemented monthly reloads to include late logs. Whether the Python collectors were retired from production is unverified. Run history, MCP and undated-partition alerts were co-developed with Claude on a local development branch; remote integration and deployment are unverified.',
            },
        },
        stacks: ['Kotlin', 'Spring Boot', 'BigQuery', 'MySQL', 'Grafana', 'GCP'],
        icon: <FaChartLine/>,
        chapters: [
            {
                /* 근거: navi.md §0·§1·§2·§5 — air 9ea9e41 · 76fde0b · de5db1f; server-toyota-hbnavi fe7ce92 · 7cfbc62; server-united-navi-stats 904683b · 7b91866 · 00dc6ca · e518800 · 09646a5 · 2bb439d · 197308d · efcf999 · 81bc0d9 */
                id: 'overview',
                label: {ko: '개요', en: 'Overview'},
                title: {ko: '내비 유지보수와 통계 서버 개발', en: 'Navigation maintenance and statistics server development'},
                icon: <FaRocket/>,
                lead: {
                    ko: 'AIR·Toyota 서버 유지보수에 참여하며 통합통계 서버를 설계·개발했습니다.',
                    en: 'Contributed to AIR and Toyota server maintenance while designing and building the unified statistics server.',
                },
                blocks: [
                    {
                        kind: 'media',
                        media: {
                            node: <OperationScopeDiagram/>,
                            alt: {
                                ko: 'AIR·Toyota 서버 유지보수 참여 범위 다이어그램',
                                en: 'Diagram of my maintenance contributions to the AIR and Toyota servers'
                            },
                            frame: 'plain',
                            size: 'full',
                        },
                    },
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {
                                    ko: '유지보수 — AIR·Toyota 서버 개발에 참여',
                                    en: 'Maintenance — contributions to the AIR and Toyota servers'
                                },
                                children: [
                                    {
                                        ko: '탐색 규격 대응·로그 API 연동·오류 수정. 배포·릴리즈 담당 범위는 확인하지 않았다',
                                        en: 'Updated routing protocols, integrated log APIs and fixed bugs. Deployment and release responsibilities are unverified',
                                    },
                                    {
                                        ko: 'Toyota 헬스체크 저장소와 상태 판단 로직은 동료와 함께 개선',
                                        en: 'Worked with a colleague on Toyota health-status storage and evaluation'
                                    },
                                ],
                            },
                            {
                                text: {
                                    ko: '신규 — 통합통계 시스템 설계·개발',
                                    en: 'New build — designing the unified statistics system'
                                },
                                children: [
                                    {
                                        ko: '여러 서비스에서 인입되는 로그를 하나의 분석 기반으로 통합',
                                        en: 'Unified logs arriving from several services into a single analytics base'
                                    },
                                    {
                                        ko: '로그 적재·집계·지표 조회를 설계·개발. 2026-09 후속 구현은 Claude와 공동 작업',
                                        en: 'Designed and developed log loading, aggregation and metric reporting; the September 2026 follow-up work was co-developed with Claude'
                                    },
                                ],
                            },
                        ],
                    },
                ],
                aside: [
                    {
                        kind: 'note',
                        title: {ko: '후속 구현 — 아직 개발 브랜치', en: 'Follow-up work — still on a development branch'},
                        desc: {
                            ko: '2026-11-08 근거 확인 기준, 운영 화면 재작성·배치 실행 기록·MCP·날짜 없는 파티션 경보·동기화 순서 변경·Testcontainers 테스트 추가는 로컬 develop에서만 확인했습니다. 해당 후속 커밋에는 모두 Claude 공동저자 표기가 있습니다. 원격 반영·배포와 테스트 실행 결과는 확인하지 않았습니다.',
                            en: 'As of the 2026-11-08 evidence review, the ops UI rewrite, run history, MCP, undated-partition alerts, sync ordering change and added Testcontainers tests were found only on local develop. Every follow-up commit credits Claude as co-author. Remote integration, deployment and test execution results are unverified.',
                        },
                    },
                    {
                        kind: 'note',
                        title: {ko: '수집기에서 옮긴 범위', en: 'Scope of the collector migration'},
                        desc: {
                            ko: '참고용 Python 수집기 7개 중 총계·CTR·재탐색 기능을 Kotlin 잡으로 옮겼습니다. 주간·월간 순위 잡은 구현 후 제거했고, nSDKSearchRate에 대응하는 구현은 확인하지 못했습니다. 기존 Python 수집기의 운영 중단 여부도 확인하지 않았습니다.',
                            en: 'Of the seven Python collectors kept as reference code, totals, click-through rates and rerouting statistics were ported to Kotlin jobs. Weekly and monthly ranking jobs were implemented and later removed; no equivalent implementation was found for nSDKSearchRate. Whether the Python collectors were retired from production is also unverified.',
                        },
                    },
                ],
            },
            {
                /* 근거: navi.md §0·§1.1·§2 — server-united-navi-stats 4d2c45a · 7b91866 · 00dc6ca · e518800 · 09646a5 · 2bb439d · 197308d */
                id: 'domain',
                label: {ko: '구조', en: 'Structure'},
                title: {ko: '헥사고날 계층과 시스템 모듈', en: 'Hexagonal layers and system modules'},
                icon: <FaDiagramProject/>,
                lead: {
                    ko: 'AIR·Toyota는 같은 계층을 쓰되 모듈을 나눴습니다. 도메인의 포트와 BigQuery·MySQL 접근 구현을 분리했습니다.',
                    en: 'AIR and Toyota use separate modules on the same layers. Domain ports are separate from the BigQuery and MySQL access implementations.',
                },
                blocks: [
                    {
                        kind: 'media',
                        media: {
                            node: <DomainContextDiagram/>,
                            alt: {
                                ko: '헥사고날 계층과 AIR · Toyota 시스템 모듈 구조 다이어그램',
                                en: 'Diagram of the hexagonal layers and the AIR and Toyota system modules'
                            },
                            frame: 'plain',
                            size: 'full',
                        },
                    },
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: 'Domain — 디렉터리 6개, rank는 포트만', en: 'Domain — six directories; rank has only ports'},
                                children: [
                                    {
                                        ko: 'lifecycle · map · rank · route · search · service로 나뉜다. rank의 구현과 순위 잡은 제거되어 포트만 남아 있다. 디렉터리 수를 집계 기능 수로 세지 않는다',
                                        en: 'The directories are lifecycle, map, rank, route, search and service. The rank implementation and ranking jobs were removed, leaving only ports. The directory count is not a count of implemented aggregations',
                                    },
                                    {
                                        ko: '경로 도메인의 재탐색 판정은 BigQuery Geography 로 — ST_DISTANCE 가 100m 를 넘고 앞뒤 300초가 떨어진 점을 이탈로 센다. 출퇴근 피크(07–09 · 16–19시)를 따로 가른다',
                                        en: 'Route re-search detection runs on BigQuery Geography: a point counts as a deviation when ST_DISTANCE exceeds 100m with 300s on either side; commute peaks (07–09, 16–19) are split out',
                                    },
                                ],
                            },
                            {
                                text: {ko: 'Application — 청크 동기화와 배치 러너', en: 'Application — chunked sync and the batch runner'},
                                children: [
                                    {
                                        ko: 'BigQuery 는 6개월 단위로 읽고 MySQL 은 500행 청크로 쓴다. 청크 하나가 실패해도 다음 청크로 간다',
                                        en: 'BigQuery is read in six-month windows and MySQL written in 500-row chunks; a failed chunk does not stop the next',
                                    },
                                    {
                                        ko: '개발 브랜치에서 범위 조회·검증을 TRUNCATE 앞으로 옮겼다. 범위 조회 실패 시 기존 데이터를 보존하지만, 비운 뒤 집계 조회가 실패하면 여전히 빈 테이블이 될 수 있다 — 원격 반영·배포 미확인',
                                        en: 'On the development branch, range lookup and validation now precede TRUNCATE. A failed range lookup preserves existing data, but a failed aggregate read after TRUNCATE can still leave an empty table — remote integration and deployment are unverified',
                                    },
                                    {
                                        ko: '배치 실행 기록(batch_run)은 개발 브랜치에 추가했다 — 원격 반영·배포 미확인',
                                        en: 'Batch run history (batch_run) was added on the development branch — remote integration and deployment are unverified',
                                    },
                                ],
                            },
                            {
                                text: {ko: 'Infrastructure · Presentation', en: 'Infrastructure and presentation'},
                                children: [
                                    {
                                        ko: '시스템마다 BigQuery 클라이언트와 Reader 를 따로 두고(서비스 계정이 다르다), 저장은 JPA 로. 일간 테이블의 PK 는 날짜라 재적재가 merge 가 된다',
                                        en: 'Each system has its own BigQuery client and Readers (separate service accounts); persistence is JPA. Daily tables key on the date, so a reload is a merge',
                                    },
                                    {
                                        ko: 'Thymeleaf 운영 대시보드와 Caffeine 1시간 캐시는 원격 main에도 있다. 화면 재작성은 개발 브랜치에만 있다 — 원격 반영·배포 미확인',
                                        en: 'The Thymeleaf ops dashboard and its one-hour Caffeine cache are also on remote main. The UI rewrite is only on the development branch — remote integration and deployment are unverified',
                                    },
                                    {
                                        ko: 'Spring AI MCP 도구 6개는 개발 브랜치에 구현 — 토큰 해시 인증, 현재 사용자 확인(whoami)·목록·조회·요약·동기화 상태·동기화 실행. 원격 반영·배포 미확인',
                                        en: 'Six Spring AI MCP tools were implemented on the development branch with token-hash authentication: identity (whoami), list, read, summary, sync status and run sync. Remote integration and deployment are unverified',
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        kind: 'note',
                        title: {ko: '설계 기준', en: 'The design principle'},
                        desc: {
                            ko: '시스템이 하나 더 늘어도 계층은 늘지 않고 모듈이 하나 는다. 수동 동기화는 compareAndSet 으로 한 번에 하나만 돌고, 겹치면 409 로 답한다.',
                            en: 'One more system adds a module, not a layer. Manual sync runs one at a time behind compareAndSet and answers 409 when it overlaps.',
                        },
                    },
                ],
            },
            {
                /* 근거: navi.md §0·§1.1·§1.3·§2 — server-united-navi-stats 00dc6ca · 09646a5 · 2bb439d · 197308d · efcf999; server-toyota-hbnavi 60d1494 */
                id: 'pipeline',
                label: {ko: '파이프라인', en: 'Pipeline'},
                title: {ko: '로그 수집부터 지표 표출까지', en: 'From log collection to metric reporting'},
                icon: <FaDatabase/>,
                lead: {
                    ko: '원시 데이터 유입에서 경영 지표까지 하나의 선으로 이어지는 파이프라인을 구현했습니다.',
                    en: 'I built a pipeline that runs as one line from raw data intake to business metrics.',
                },
                blocks: [
                    {
                        kind: 'media',
                        media: {
                            node: <StatisticsPipelineDiagram/>,
                            alt: {
                                ko: '로그 수집부터 지표 표출까지의 데이터 파이프라인 다이어그램',
                                en: 'Diagram of the data pipeline from log collection to metric reporting',
                            },
                            frame: 'plain',
                            size: 'full',
                        },
                    },
                    {
                        kind: 'flow',
                        label: {ko: '처리 단계별 설계 포인트', en: 'Design decisions at each stage'},
                        steps: [
                            {
                                title: {ko: '1. 로그 인입 — 원천 35 테이블', en: '1. Log intake — 35 source tables'},
                                desc: {
                                    ko: 'AIR 앱·SDK 로그는 데이터셋 둘(13 + 13 테이블). Toyota 는 API 응답 AOP 가 JSON 한 줄로 남기고 새벽 3:35 cron 이 GCS 를 거쳐 bq load 로 API 로그 테이블에 적재 — 이 경로를 직접 세웠습니다. 나머지 Toyota 8 테이블은 LogAPI 경로로 들어옵니다.',
                                    en: 'AIR app and SDK logs live in two datasets (13 + 13 tables). For Toyota, a response AOP writes one JSON line per call and a 03:35 cron loads it via GCS with bq load into the API log table — a path I built. The other 8 Toyota tables arrive through the LogAPI path.',
                                },
                            },
                            {
                                title: {ko: '2. 파티션 범위 — INFORMATION_SCHEMA', en: '2. Partition range — INFORMATION_SCHEMA'},
                                desc: {
                                    ko: 'INFORMATION_SCHEMA.PARTITIONS의 min/max 날짜로 동기화 범위를 정하고, log_dt BETWEEN으로 파티션만 읽습니다. 날짜 없는 __NULL__ 파티션이 범위를 무너뜨리는 문제의 수정·경보는 개발 브랜치에 구현했습니다 — 원격 반영·배포 미확인.',
                                    en: 'The sync window uses min/max dates from INFORMATION_SCHEMA.PARTITIONS, with log_dt BETWEEN limiting reads to partitions. The fix and alert for __NULL__ partitions disrupting that window are implemented on the development branch — remote integration and deployment are unverified.',
                                },
                            },
                            {
                                title: {ko: '3. @Scheduled 잡 22개', en: '3. 22 @Scheduled jobs'},
                                desc: {
                                    ko: 'AIR 일간 9개(06:10) · Toyota 일간 9개(06:30) · 월간 4개(07:00). 월간 잡은 매일 그 달 전체를 다시 적재해 늦게 온 로그를 반영합니다. 배치 실행 기록은 개발 브랜치의 추가 구현입니다 — 원격 반영·배포 미확인.',
                                    en: 'Nine AIR daily jobs (06:10), nine Toyota daily jobs (06:30), four monthly jobs (07:00). Monthly jobs reload the whole month daily to include late logs. Batch run history is an addition on the development branch — remote integration and deployment are unverified.',
                                },
                            },
                            {
                                title: {ko: '4. MySQL 집계 — air · toyota 스키마', en: '4. MySQL aggregates — air and toyota schemas'},
                                desc: {
                                    ko: '스키마 둘에 집계 테이블 11 + 11. 기간 동기화는 그 기간을 지우고 다시 넣고, 일간 테이블은 날짜가 PK 라 재적재가 merge 입니다.',
                                    en: 'Two schemas with 11 + 11 aggregate tables. A range sync deletes and reinserts that range; daily tables key on the date, so a reload is a merge.',
                                },
                            },
                            {
                                title: {ko: '5. 지표 조회 — MCP는 개발 브랜치', en: '5. Metric reporting — MCP is on the development branch'},
                                desc: {
                                    ko: '원격 main에는 MySQL을 읽는 AIR·Toyota 일간·월간 Grafana 대시보드 4개와 1시간 캐시의 운영 대시보드가 있습니다. 운영 화면 재작성과 MCP 도구 6개는 Claude와 공동 구현한 개발 브랜치에 있습니다 — 원격 반영·배포 미확인.',
                                    en: 'Remote main has four AIR and Toyota daily and monthly Grafana dashboards reading MySQL, plus an ops dashboard with a one-hour cache. The ops UI rewrite and six MCP tools were co-developed with Claude on the development branch — remote integration and deployment are unverified.',
                                },
                            },
                        ],
                    },
                ],
            },
            {
                /* 근거: navi.md §1.2·§1.3·§1.4·§2·§5 — server-routelib2 73c59db · c503b4f · 298e661 · dc4af40; air 9ea9e41 · 76fde0b · 69d88a3 · 8bf37c9 · fb7c041 · 654e5e4 · de5db1f · 4808981; server-toyota-hbnavi 60d1494 · fe7ce92 · 7cfbc62 · bd4f24d · 1d01476; server-united-navi 688cb05 */
                id: 'operations',
                label: {ko: '내비 유지보수', en: 'Maintenance'},
                title: {ko: '탐색 프로토콜 수정과 서버 유지보수', en: 'Routing protocol fixes and server maintenance'},
                icon: <FaMapLocationDot/>,
                lead: {
                    ko: 'AIR·Toyota 서버와 공용 라이브러리의 규격 대응·오류 수정에 참여했습니다. 플래그 오류 수정과 이후의 신규 옵션 추가는 서로 다른 버전의 작업입니다.',
                    en: 'Contributed protocol updates and bug fixes to AIR, Toyota and shared libraries. The flag corrections and the later routing option belong to different protocol versions.',
                },
                blocks: [
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '탐색 프로토콜 — 버전별 변경', en: 'Routing protocol changes by version'},
                                children: [
                                    {
                                        ko: '2025-01, v2.2.6의 시간제 통행 규제 무시 옵션과 v2.2.7의 출발·도착 고속도로 프로젝션 옵션을 공용 패킷 라이브러리에 추가했다',
                                        en: 'In January 2025, added the v2.2.6 option to ignore time-based traffic restrictions and the v2.2.7 highway projection options for departure and arrival to the shared packet library',
                                    },
                                    {
                                        ko: '2025-05-07, 두 버전의 플래그 값을 수정했다 — 10진수 16·32·64에 0x를 붙여 잘못 지정한 0x16·0x32·0x64를 0x10·0x20·0x40으로 바로잡았다',
                                        en: 'On May 7, 2025, corrected flags in both versions. Decimal values 16, 32 and 64 had been written with a hexadecimal prefix as 0x16, 0x32 and 0x64; the correct values were 0x10, 0x20 and 0x40',
                                    },
                                    {
                                        ko: 'v2.2.9 위수지역 회피는 2025-10-23 공용 패킷 라이브러리에 추가하고 11-24 AIR에 반영했다. 이 옵션의 0x40 플래그는 처음부터 맞았다',
                                        en: 'Added v2.2.9 military-zone avoidance to the shared packet library on October 23, 2025 and integrated it into AIR on November 24. Its 0x40 flag was correct from the initial implementation',
                                    },
                                ],
                            },
                            {
                                text: {ko: 'iNavi AIR (Groovy)', en: 'iNavi AIR (Groovy)'},
                                children: [
                                    {
                                        ko: '로그 API 연동(CCTV · 캐시 이벤트), AIR × 오르다 연동 API, 길찾기 버그 수정, 거래 ID 기준 오퍼월 중복지급 차단',
                                        en: 'Integrated log APIs for CCTV and cache events, connected AIR to ORDA, fixed a routing bug, and blocked duplicate offerwall payouts by transaction ID',
                                    },
                                ],
                            },
                            {
                                text: {ko: 'Toyota · 통합', en: 'Toyota and the unified server'},
                                children: [
                                    {
                                        ko: 'Toyota: API 로그 → BigQuery 적재 경로, 헬스체크 저장소(최근 100건 윈도우 · 실패 코드 집계 — 동료와 함께), 경로 탐색 신규 규격 대응, CCTV 처리 리팩토링',
                                        en: 'Toyota: API log path into BigQuery, a health-status store (100-sample window, failure-code tally — with a colleague), the new route-search spec, CCTV processing refactor',
                                    },
                                    {
                                        ko: 'Groovy 내비 에이전트를 Kotlin 으로 옮기는 통합 서버 — SIRE 클라이언트와 통합 검색 API까지, 아직 초기',
                                        en: 'A unified server moving the Groovy navigation agent to Kotlin — SIRE client and unified search API so far, still early',
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
            {
                /* 근거: navi.md §1.1·§2·§5 — server-united-navi-stats 904683b · 3ba96cb · 8320b45 · 0700693 · 7b91866 · 00dc6ca · e518800 */
                id: 'result',
                label: {ko: '성과', en: 'Outcome'},
                title: {ko: '운영 관점에서의 변화', en: 'What changed operationally'},
                icon: <FaTableColumns/>,
                blocks: [
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '수작업 집계 제거', en: 'Manual aggregation eliminated'},
                                children: [
                                    {
                                        ko: '서비스별로 흩어져 있던 로그를 단일 파이프라인으로 통합',
                                        en: 'Logs scattered across services now flow through one pipeline'
                                    },
                                    {
                                        ko: '지표 요청이 올 때마다 반복하던 추출 작업을 자동화로 대체',
                                        en: 'The extraction repeated on every metric request is now automated'
                                    },
                                ],
                            },
                            {
                                text: {ko: '수집기에서 옮긴 기능', en: 'Functions ported from the collectors'},
                                children: [
                                    {
                                        ko: '참고용 Python 수집기 7개 중 총계·CTR·재탐색을 Kotlin 잡으로 옮겼다. 순위 잡은 구현 후 제거했고, nSDKSearchRate 대응 구현은 확인하지 못했다 — 기존 수집기의 운영 중단 여부도 미확인',
                                        en: 'Ported totals, click-through rates and rerouting statistics from the seven reference Python collectors to Kotlin jobs. Ranking jobs were later removed, and no equivalent implementation was found for nSDKSearchRate. Retirement of the original collectors from production is unverified'
                                    },
                                ],
                            },
                            {
                                text: {ko: 'Kotlin 레거시 정리', en: 'Legacy Kotlin cleanup'},
                                children: [
                                    {
                                        ko: '2026-02-26~27, 기존 Kotlin 통계 코드를 legacy 패키지로 먼저 분리했다. 이어 두 커밋으로 통계 로직과 서비스·저장 계층을 차례로 제거했다 — Python 수집기의 운영 중단과는 별개인 코드 정리다',
                                        en: 'On February 26–27, 2026, moved the old Kotlin statistics code into a legacy package, then removed its statistics logic and service/persistence layers in two subsequent commits. This code cleanup does not establish that the Python collectors were retired from production'
                                    },
                                ],
                            },
                            {
                                text: {ko: '남은 것', en: 'What remains'},
                                children: [
                                    {
                                        ko: 'BigQuery 조회 예외가 빈 결과로 바뀌어 «성공 0행»으로 보일 수 있다. 개발 브랜치의 순서 변경은 범위 조회 실패 때 데이터를 보존하는 데 그친다 — TRUNCATE 뒤 집계 조회가 실패하면 빈 테이블이 될 수 있고, 이 한계는 아직 고치지 않았다',
                                        en: 'A BigQuery read exception can become an empty result and appear as "0 rows, success". The development-branch ordering change preserves data when range lookup fails; an aggregate read failure after TRUNCATE can still leave an empty table. This remains unresolved'
                                    },
                                ],
                            },
                            {
                                text: {ko: '의사결정 속도 개선', en: 'Faster decision-making'},
                                children: [
                                    {
                                        ko: '경영 지표를 대시보드에서 상시 확인 가능한 상태로 전환',
                                        en: 'Business metrics became continuously visible on a dashboard'
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
        ],
    },
    {
        id: 'smart-library',
        title: {ko: '스마트도서관 시스템 고도화', en: 'Smart Library system modernization'},
        period: {ko: '2021.01 - 2022.06', en: '2021.01 - 2022.06'},
        role: {ko: 'Full-Stack Engineer', en: 'Full-Stack Engineer'},
        summary: {
            ko: '무인 도서관 기기 · 서버 · 앱을 한 플랫폼으로 묶고 검색 병목을 걷어낸 고도화.',
            en: 'Modernization that tied kiosks, server and app into one platform and removed the search bottleneck.',
        },
        metrics: [
            {value: '3 → 1', label: {ko: '검색 유지보수 프로그램', en: 'Search programs to maintain'}},
            {
                value: '93ms',
                label: {
                    ko: '검색 p99 · Artillery 평균 100 req/s · 총 6,000 vusers · 측정 시점·서버 환경 미확인',
                    en: 'Search p99 · Artillery avg. 100 req/s · 6,000 total vusers · test date and server environment unknown',
                },
            },
            {value: '4 → 2', label: {ko: '도서 조회 단계', en: 'Steps to browse books'}},
            {value: '2 Store', label: {ko: '자체 앱 정식 출시', en: 'Own app officially released'}},
        ],
        impact: [
            {
                ko: '무인 대출·반납 기기와 중앙 서버를 연결하는 스마트도서관 운영 플랫폼 고도화',
                en: 'Modernized the operating platform linking self-service kiosks to the central server',
            },
            {
                ko: '도서 검색, 실시간 동기화, 외부 도서 API 연계를 하나의 서비스 흐름으로 통합',
                en: 'Unified book search, real-time sync and external book APIs into a single service flow',
            },
            {
                ko: '관리자 운영 도구와 모바일 하이브리드 앱을 개선해 현장 운영성과 사용자 접근성 강화',
                en: 'Improved admin tooling and the hybrid mobile app to strengthen field operations and user access',
            },
        ],
        story: {
            problem: {
                ko: '소켓 미들웨어 뒤에서 검색 지연이 발생했다. 연결 유실과 스레드 락이 반복됐고 스택은 Node · Angular · Go 로 갈라져 있었다.',
                en: 'Search was slow behind a socket middleware that kept dropping connections and locking threads; the stack was split across Node, Angular and Go.',
            },
            action: {
                ko: 'Spring RoutingDataSource 로 기기 DB 에 직접 붙여 미들웨어를 걷고, 스택을 Java/Spring 하나로 모으고, 하이브리드 앱을 두 스토어에 출시.',
                en: 'Routed straight to kiosk databases with Spring RoutingDataSource and removed the middleware, unified the stack on Java/Spring, shipped the hybrid app to both stores.',
            },
            result: {
                ko: '검색 유지보수 프로그램 3 → 1, 조회 단계 4 → 2. Artillery 기록은 부하 조건이 달라 동일 부하의 성능 개선율은 검증하지 않았다.',
                en: 'Search programs to maintain: 3 → 1; browsing steps: 4 → 2. The Artillery runs used different loads, so no performance gain at matched load has been verified.',
            },
        },
        stacks: ['Java', 'Spring', 'MyBatis / JPA', 'MS-SQL', 'Android · iOS'],
        icon: <FaMobileScreenButton/>,
        thumbnail: {
            src: SmartLibraryDeviceImg,
            alt: {ko: '스마트도서관 무인 대출·반납 기기', en: 'Smart Library self-service loan kiosk'},
            frame: 'plain',
        },
        chapters: [
            {
                id: 'overview',
                label: {ko: '개요', en: 'Overview'},
                title: {ko: '흩어진 시스템을 하나의 플랫폼으로', en: 'Turning scattered systems into one platform'},
                icon: <FaRocket/>,
                lead: {
                    ko: '기기·서버·관리자 도구·모바일 앱이 따로 놀던 구조를 하나의 운영 흐름으로 묶었습니다.',
                    en: 'Kiosks, server, admin tools and the mobile app had been running apart; I tied them into one operating flow.',
                },
                blocks: [
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '플랫폼 통합', en: 'Platform unification'},
                                children: [
                                    {
                                        ko: '무인 대출·반납 기기와 중앙 서버를 표준 연동 규격으로 연결',
                                        en: 'Connected kiosks to the central server through a standard integration spec'
                                    },
                                    {
                                        ko: '관리자 프로그램에서 현장 상태를 일괄 확인 가능하도록 개선',
                                        en: 'Made field status visible in one place from the admin program'
                                    },
                                ],
                            },
                            {
                                text: {ko: '레거시 스택 정리', en: 'Cleaning up the legacy stack'},
                                children: [
                                    {
                                        ko: 'Node.js, Angular, Go 등 파편화된 스택을 Java/Spring 기반으로 통합',
                                        en: 'Consolidated a fragmented Node.js/Angular/Go stack onto Java/Spring'
                                    },
                                    {
                                        ko: '기술 스택 단일화로 인수인계와 유지보수 난이도 완화',
                                        en: 'A single stack made handover and maintenance markedly easier'
                                    },
                                ],
                            },
                            {
                                text: {ko: '이용자 접점 강화', en: 'Strengthening user touchpoints'},
                                children: [
                                    {
                                        ko: '자체 하이브리드 앱을 Play Store · App Store에 정식 출시',
                                        en: 'Released our own hybrid app on the Play Store and App Store'
                                    },
                                    {
                                        ko: '외부 도서 API를 연계해 검색 결과의 정보량 확대',
                                        en: 'Enriched search results by integrating external book APIs'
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
                            {value: '50%', label: {ko: '도서 조회 동선 단축', en: 'Shorter path to browse books'}},
                        ],
                    },
                ],
            },
            {
                id: 'platform',
                label: {ko: '시스템 구조', en: 'Architecture'},
                title: {ko: '전체 시스템 및 데이터 동기화 흐름', en: 'System structure and data synchronization flow'},
                icon: <FaLayerGroup/>,
                lead: {
                    ko: '물리적으로 분산된 기기의 데이터가 중앙을 거쳐 이용자 화면까지 도달하는 경로입니다.',
                    en: 'How data from physically distributed kiosks travels through the center to the user screen.',
                },
                blocks: [
                    {
                        kind: 'media',
                        media: {
                            node: <SmartLibraryTopologyDiagram/>,
                            alt: {
                                ko: '무인 기기, 중앙 서버, 서비스 채널 연결 구조 다이어그램',
                                en: 'Diagram connecting kiosks, the central server and service channels',
                            },
                            frame: 'plain',
                            size: 'full',
                        },
                    },
                    {
                        kind: 'flow',
                        label: {ko: '실시간 데이터 동기화 플로우', en: 'Real-time synchronization flow'},
                        steps: [
                            {
                                title: {ko: '1. [로컬 기기] 대출 · 반납 발생', en: '1. [Kiosk] A loan or return happens'},
                                desc: {
                                    ko: '지하철역 등에 설치된 물리 기기에서 대출·반납이 발생하면 기기 로컬 DB를 즉시 갱신하고 보관합니다.',
                                    en: 'When a loan or return occurs at a kiosk in a subway station, the local DB updates and stores it immediately.',
                                },
                            },
                            {
                                title: {ko: '2. [스케줄러] 중앙 서버 동기화', en: '2. [Scheduler] Sync to the central server'},
                                desc: {
                                    ko: '기기 내 동기화 데몬이 수집한 이벤트를 중앙 API 수신기로 HTTPS 통신을 통해 전송합니다.',
                                    en: 'A sync daemon on the device sends collected events to the central API receiver over HTTPS.',
                                },
                            },
                            {
                                title: {ko: '3. [외부 API] 도서 메타 수집', en: '3. [External APIs] Gathering book metadata'},
                                desc: {
                                    ko: '중앙 서버가 카카오·인터파크·도서관정보나루 등 외부 검색 API를 제어해 도서 정보를 가공·수렴합니다.',
                                    en: 'The central server calls external search APIs such as Kakao, Interpark and Data4Library to enrich book data.',
                                },
                            },
                            {
                                title: {ko: '4. [웹 · 앱] 실시간 표출', en: '4. [Web & app] Real-time display'},
                                desc: {
                                    ko: '모바일 하이브리드 앱, 백오피스, 도서 검색 페이지에 실시간 도서 정보를 제공합니다.',
                                    en: 'Live book information reaches the hybrid app, the back office and the book search page.',
                                },
                            },
                        ],
                    },
                ],
                aside: [
                    {
                        kind: 'media',
                        media: {
                            src: SmartLibraryArchitectureImg,
                            alt: {ko: '스마트도서관 전체 플랫폼 시스템 아키텍처', en: 'Smart Library full platform system architecture'},
                            caption: {ko: '실제 플랫폼 아키텍처 산출물', en: 'The actual platform architecture deliverable'},
                            frame: 'light',
                        },
                    },
                ],
            },
            {
                id: 'app',
                label: {ko: '모바일 앱', en: 'Mobile app'},
                title: {ko: '고도화 사례 1 — 하이브리드 앱 정식 출시', en: 'Case 1 — Releasing the hybrid app'},
                icon: <FaMobileScreenButton/>,
                lead: {
                    ko: '웹뷰 기반의 한계를 보완해 네이티브에 가까운 사용성을 확보했습니다.',
                    en: 'I compensated for the limits of a WebView shell to get close to native usability.',
                },
                blocks: [
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '자체 하이브리드 앱 정식 출시', en: 'Official release of our own hybrid app'},
                                children: [
                                    {
                                        ko: 'Google Play Store 및 Apple App Store 런칭',
                                        en: 'Launched on the Google Play Store and Apple App Store'
                                    },
                                    {
                                        ko: '모바일 서비스 운영·배포 체계 구축',
                                        en: 'Established a mobile release and operations process'
                                    },
                                ],
                            },
                            {
                                text: {ko: '도서 검색 동선 50% 단축', en: 'Halved the path to search for a book'},
                                children: [
                                    {ko: '불필요한 화면 분기 제거', en: 'Removed unnecessary screen branches'},
                                    {ko: '도서 목록 조회 단계를 4단계에서 2단계로 축소', en: 'Cut browsing from four steps to two'},
                                ],
                            },
                            {
                                text: {ko: '검색 기반 추천 경험 강화', en: 'Stronger search-driven recommendations'},
                                children: [
                                    {
                                        ko: '파편화된 인기도서 메뉴를 인기·연관 도서 추천 엔진으로 결합',
                                        en: 'Merged scattered popular-book menus into a popularity and relatedness engine'
                                    },
                                    {
                                        ko: '검색 컨텍스트 안에서 추천 도서 접근성 개선',
                                        en: 'Made recommendations reachable within the search context'
                                    },
                                ],
                            },
                            {
                                text: {ko: '모바일 앱 사용성 최적화', en: 'Mobile usability tuning'},
                                children: [
                                    {
                                        ko: '웹뷰 로딩 중 흰 화면 깜빡임을 스플래시 동기화로 개선',
                                        en: 'Removed the white flash during WebView load by syncing the splash screen'
                                    },
                                    {
                                        ko: '하이브리드 제스처 브릿지로 네이티브 수준의 인터랙션 제공',
                                        en: 'Delivered native-level interaction through a hybrid gesture bridge'
                                    },
                                ],
                            },
                            {
                                text: {ko: 'iOS 환경 대응 강화', en: 'Better iOS support'},
                                children: [
                                    {
                                        ko: '아이폰 노치 영역 대응 풀스크린 최적화',
                                        en: 'Full-screen optimization around the iPhone notch'
                                    },
                                    {ko: '뒤로가기 스와이프 제스처 브릿지 연동', en: 'Bridged the back-swipe gesture'},
                                ],
                            },
                        ],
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
            /* 근거: older.md §1-1·§1-2·§1-3 · S3 slide 9 · S5 (portfolio 측정 이미지) */
            {
                id: 'search',
                label: {ko: '검색 성능', en: 'Search performance'},
                title: {ko: '고도화 사례 2 — 검색 구조와 부하 측정', en: 'Case 2 — Search architecture and load measurements'},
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
                                                ko: '서버(Gandalf) - 장비(Frodo) 간 양방향 통신 의존',
                                                en: 'Everything depended on bidirectional server (Gandalf) to device (Frodo) traffic'
                                            },
                                            {
                                                ko: '연결 유실, 스레드 락킹, 검색 지연이 반복 발생',
                                                en: 'Dropped connections, thread locking and search latency recurred'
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
                                    alt: {ko: '개선된 1-Tier 라우팅 구조도', en: 'Diagram of the improved single-tier routing'},
                                    caption: {
                                        ko: '개선 후 1-Tier RoutingDataSource 동적 다중 DB 라우팅',
                                        en: 'After: single-tier dynamic multi-DB routing via RoutingDataSource',
                                    },
                                    frame: 'light',
                                },
                                items: [
                                    {
                                        text: {ko: '기기 DB 직접 라우팅 적용', en: 'Routed straight to the kiosk databases'},
                                        children: [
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
                                                ko: 'Gandalf/Frodo 양방향 미들웨어 레이어 제거',
                                                en: 'Removed the bidirectional Gandalf/Frodo middleware layer'
                                            },
                                            {
                                                ko: '검색 기능에서 유지보수할 프로그램을 3개에서 1개로 줄임',
                                                en: 'Reduced the search programs to maintain from three to one'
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
