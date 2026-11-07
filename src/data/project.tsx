import {
    FaChartLine,
    FaDatabase,
    FaDiagramProject,
    FaGaugeHigh,
    FaLayerGroup,
    FaMapLocationDot,
    FaMobileScreenButton,
    FaRocket,
    FaTableColumns,
} from "react-icons/fa6";

import {
    DomainContextDiagram,
    OperationScopeDiagram,
    SmartLibraryTopologyDiagram,
    StatisticsPipelineDiagram,
} from "@Components/project/diagram";
import type {IProject} from "./projects/types";
import orda from "./projects/orda";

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
    /* 근거: navi.md §0·§1.1·§1.3·§2·§5 — server-united-navi-stats 00dc6ca · 7b91866 · 09646a5 · 2bb439d · 197308d; server-toyota-hbnavi 60d1494; air 9ea9e41 · 76fde0b · de5db1f */
    {
        id: 'navigation-statistics',
        title: {ko: '내비게이션 서버 유지보수 & 통합통계 시스템', en: 'Navigation server maintenance & unified statistics system'},
        period: {ko: '2025.01 - 현재', en: '2025.01 - Present'},
        role: {ko: 'Backend Engineer · 통계 Owner', en: 'Backend Engineer · stats owner'},
        summary: {
            ko: 'AIR·Toyota 통계 서버를 설계하고 총계·CTR·재탐색을 정기 집계로 옮겼습니다.',
            en: 'Designed the AIR and Toyota statistics server and moved totals, click-through rates and rerouting metrics into scheduled aggregation.',
        },
        metrics: [
            {value: '22', label: {ko: '정기 집계 잡 — 원격 main 코드 기준', en: 'Scheduled jobs — counted in remote main code'}},
            {value: '4', label: {ko: 'Grafana 대시보드 — 원격 main · AIR·Toyota × 일간·월간', en: 'Grafana dashboards — remote main · daily and monthly for AIR and Toyota'}},
            {value: '35', label: {ko: 'BigQuery 원천 테이블 — 원격 main 쿼리 · 3 데이터셋', en: 'BigQuery source tables — referenced by remote main queries · 3 datasets'}},
            {value: '2', label: {ko: '유지보수 참여 서비스 (AIR · Toyota)', en: 'Services I helped maintain (AIR · Toyota)'}},
        ],
        impact: [
            {
                ko: '총계·CTR·재탐색을 Kotlin 잡으로 이관 — 원격 main의 집계 잡 22개가 MySQL 집계 테이블 22개로 연결',
                en: 'Ported totals, click-through rates and rerouting metrics to Kotlin jobs — remote main contains 22 scheduled jobs feeding 22 MySQL aggregate tables',
            },
            {
                ko: 'Toyota API 로그의 파일 → GCS → BigQuery 적재 경로 구축 — 새벽 예약 실행·날짜 지정 재적재',
                en: 'Built the Toyota API log path from files through GCS into BigQuery, with nightly loading and reloads for a specified date',
            },
            {
                ko: 'AIR·Toyota 서버 유지보수 참여 — 탐색 규격 대응·로그 API 연동·길찾기 오류 수정',
                en: 'Contributed to AIR and Toyota server maintenance — routing protocol updates, log API integration and a routing bug fix',
            },
            {
                ko: 'MCP 도구 6개·배치 실행 기록·운영 화면 재작성은 Claude와 공동 구현 — 아직 로컬 개발 브랜치, 원격 반영·배포 미확인',
                en: 'Co-developed 6 MCP tools, batch run history and an ops UI rewrite with Claude — still on a local development branch; remote integration and deployment are unverified',
            },
        ],
        story: {
            problem: {
                ko: 'AIR·Toyota 로그가 별도 BigQuery 프로젝트에 나뉘어 있었다.',
                en: 'AIR and Toyota logs were held in separate BigQuery projects.',
            },
            action: {
                ko: '서비스별 Kotlin 집계 잡을 두고 BigQuery → MySQL → Grafana를 연결했다.',
                en: 'Built Kotlin aggregation jobs for each service, connecting BigQuery to MySQL and Grafana.',
            },
            result: {
                ko: '일간 집계·월간 재적재를 매일 예약 실행하도록 구현했다 — 원격 main 기준. 수작업 감소·유지보수 비용 절감·의사결정 시간 단축은 검증하지 않았다.',
                en: 'Remote main schedules daily aggregation and monthly reloads to run every day. Reductions in manual work, maintenance costs and decision-making time are unverified.',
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
                    ko: 'AIR·Toyota 로그의 집계·저장·조회 경로를 구현했습니다. 아래 집계 구조의 수는 원격 main 코드 기준입니다.',
                    en: 'Built the aggregation, storage and reporting path for AIR and Toyota logs. The counts below describe the implementation on remote main.',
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
                                    ko: '원격 main 코드 기준, AIR 일간 9개(06:10) · Toyota 일간 9개(06:30) · 월간 4개(07:00). 월간 잡은 매일 어제가 속한 달 전체를 다시 적재해 늦게 온 로그를 반영하도록 했습니다. 배치 실행 기록은 개발 브랜치의 추가 구현입니다 — 원격 반영·배포 미확인.',
                                    en: 'Remote main defines nine AIR daily jobs (06:10), nine Toyota daily jobs (06:30) and four monthly jobs (07:00). Each day, the monthly jobs reload the month containing the previous day to include late logs. Batch run history is an addition on the development branch — remote integration and deployment are unverified.',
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
                /* 근거: navi.md §0·§1.1·§2·§5 — server-united-navi-stats 904683b · 3ba96cb · 8320b45 · 0700693 · 7b91866 · 80ed1de · 339ce93 · fc328f9 · dce3f41 · 00dc6ca · e518800 */
                id: 'result',
                label: {ko: '성과', en: 'Outcome'},
                title: {ko: '정기 집계로 옮긴 범위', en: 'What moved into scheduled aggregation'},
                icon: <FaTableColumns/>,
                blocks: [
                    {
                        kind: 'bullets',
                        items: [
                            {
                                text: {ko: '매일 실행하는 집계 — 원격 main 코드 기준', en: 'Daily aggregation — implemented on remote main'},
                                children: [
                                    {
                                        ko: 'AIR 일간 9개는 06:10, Toyota 일간 9개는 06:30, 월간 4개는 07:00에 실행하도록 구성했다 — @Scheduled 잡 22개',
                                        en: 'Configured 22 @Scheduled jobs: nine AIR daily jobs at 06:10, nine Toyota daily jobs at 06:30 and four monthly jobs at 07:00'
                                    },
                                    {
                                        ko: '월간 잡도 매일 실행해 어제가 속한 달 전체를 다시 적재하도록 했다 — 늦게 들어온 로그를 집계에 반영하기 위해서다',
                                        en: 'Monthly jobs also run every day, reloading the month containing the previous day so late-arriving logs can enter the aggregates'
                                    },
                                ],
                            },
                            {
                                text: {ko: '저장된 집계 조회 — 원격 main 기준', en: 'Reporting from stored aggregates — remote main'},
                                children: [
                                    {
                                        ko: 'MySQL 집계 테이블은 22개다. 저장된 집계를 Grafana 대시보드 4개에서 조회하도록 구성했다 — AIR·Toyota 각각 일간·월간',
                                        en: 'The implementation has 22 MySQL aggregate tables. Built four Grafana dashboards to query stored aggregates — daily and monthly views for AIR and Toyota'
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
                        ],
                    },
                    {
                        kind: 'note',
                        title: {ko: '검증하지 않은 효과', en: 'Effects not verified'},
                        desc: {
                            ko: '수작업 감소량·유지보수 비용·의사결정 시간의 전후 측정값은 없습니다. 확인한 성과는 정기 집계와 조회 경로의 구현까지입니다. 비용 절감이나 속도 개선은 검증하지 않았습니다.',
                            en: 'There are no before-and-after measurements of manual effort, maintenance costs or decision-making time. The evidence establishes the scheduled aggregation and reporting implementation. Cost savings and speed improvements are unverified.',
                        },
                    },
                ],
            },
        ],
    },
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
