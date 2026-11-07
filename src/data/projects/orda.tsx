import {SiDocker, SiKotlin} from "react-icons/si";
import {
    FaCloud,
    FaCreditCard,
    FaGaugeHigh,
    FaMapLocationDot,
    FaRocket,
    FaTowerObservation,
    FaTriangleExclamation,
    FaUsers,
} from "react-icons/fa6";
import {
    AwsTopologyDiagram,
    CicdPipelineDiagram,
    ObservabilityDiagram,
} from "@Components/project/diagram";
import type {IProject} from "./types";

/* 근거: orda.md 서두·§0·§1.3·§1.6·§2·§3.3·§5, older.md §2-1 · server-orda-stamp fe3a124b · d35d5dff · 9805eea0 */
const orda: IProject = {
    id: 'orda',
    title: {ko: '아이나비 스탬프 오르다', en: 'INAVI Stamp ORDA'},
    period: {ko: '2024.12 - 현재', en: '2024.12 - Present'},
    role: {ko: 'Backend Engineer · 서버 설계·운영', en: 'Backend Engineer · server design and operations'},
    summary: {
        ko: '위치 기반 스탬프·미션 서비스 — 서버·인프라 설계와 운영을 맡고, 생존미션의 결제·환급·상금 출금을 연결했습니다.',
        en: 'A location-based stamp and mission service. I own server and infrastructure design and operations, and integrated entry-fee payments, refunds and prize payouts for Survival Mission.',
    },
    metrics: [
        {value: '42', label: {ko: '환급 대사 — 2026-09-22 상용 첫 회차 · 미션 3개. PG 전건 성공·대상/처리 수 일치', en: 'Refunds reconciled — 2026-09-22, first production round, 3 missions. All PG responses successful; expected/processed counts matched'}},
        {value: '7 → 4', label: {ko: '스탬프북 요청당 SQL — 상용 판 20261029 코드 테스트, 응답시간 실측 아님', en: 'Stamp-book SQL per request — code tests for production release 20261029, not measured latency'}},
    ],
    impact: [
        {
            ko: '생존미션 결제·환급·상금 출금 연동 — 2026-09-22 상용 첫 회차 미션 3개의 환급 42건을 대사해 PG 전건 성공·대상/처리 수 일치를 확인',
            en: 'Integrated payments, refunds and prize payouts for Survival Mission — reconciliation of 42 refunds across 3 missions in the first production round on 2026-09-22 confirmed successful PG responses and matching expected/processed counts',
        },
        {
            ko: '회원 무관 조회를 캐시로 분리 — 20261029 상용 판 코드 테스트에서 요청당 SQL은 스탬프북 7 → 4, 생존 상세 로그인 8 → 4·비로그인 5 → 0. 운영 응답시간 실측은 아니다',
            en: 'Separated member-independent reads into caches — code tests for production release 20261029 counted SQL statements per request: stamp book 7 → 4; survival detail 8 → 4 signed in and 5 → 0 signed out. These are query counts, not production latency measurements',
        },
        {
            ko: '성능 개선의 결정·배포는 제가, 분석·구현·측정은 Claude Code가 담당 — 2026-10-01 장애 부하 재현은 검증하지 않았다',
            en: 'For performance work, I made decisions and deployed; Claude Code handled analysis, implementation and measurement — the 2026-10-01 incident load has not been reproduced',
        },
        {
            ko: '서버 운영 — 개발은 Jenkins 파이프라인으로 배포하고, 상용은 JAR 업로드 후 사람이 한 대씩 재기동',
            en: 'Server operations — the Jenkins pipeline deploys to development; production uses JAR uploads followed by manual restarts, one server at a time',
        },
    ],
    story: {
        problem: {
            ko: '참가비 결제부터 미션 종료 뒤 환급·출금까지 이어야 했다. 미션 오픈 때는 반복 조회가 DB에 몰렸다.',
            en: 'Entry-fee payments needed to connect to refunds and payouts after the mission. At mission launch, repeated reads put pressure on the database.',
        },
        action: {
            ko: '결제 흐름을 연동하고 회원 무관 조회를 캐시로 분리했다. 성능 개선은 제가 결정·배포하고 Claude Code가 분석·구현·측정했다.',
            en: 'Integrated the payment flow and separated member-independent reads into caches. For performance work, I made decisions and deployed; Claude Code analyzed, implemented and measured.',
        },
        result: {
            ko: '환급은 상용 첫 회차 대사로, SQL 감소는 상용 판 코드 테스트로 확인했다. SQL 수는 운영 응답시간 실측과 다르며 장애 부하 재현은 검증하지 않았다.',
            en: 'Refunds were reconciled for the first production round; code tests for the production release verified fewer SQL statements. Query counts do not measure production latency, and the incident load has not been reproduced.',
        },
    },
    stacks: ['Kotlin', 'Spring Boot', 'MyBatis', 'MySQL · RDS', 'Caffeine', 'AWS', 'Prometheus · Grafana'],
    icon: <SiKotlin/>,
    chapters: [
        {
            /* 근거: orda.md 서두·§0·§1.6·§2·§3.3·§5, older.md §2-1 · server-orda-stamp d39c6501(로컬 dev/main 기준) · fe3a124b(상용 태그 기준) · d35d5dff · 9805eea0 */
            id: 'overview',
            label: {ko: '개요', en: 'Overview'},
            title: {ko: '프로젝트 개요와 담당 범위', en: 'Project overview and my scope'},
            icon: <FaRocket/>,
            lead: {
                ko: '스탬프·미션 서비스의 서버·인프라 설계와 운영을 맡았습니다. 결제 연동과 요청당 조회 구조를 개선했습니다.',
                en: 'I own server and infrastructure design and operations for the stamp and mission service. My work includes payment integration and improvements to per-request database reads.',
            },
            blocks: [
                {
                    kind: 'bullets',
                    items: [
                        {
                            text: {
                                ko: '생존미션의 결제 흐름 연결',
                                en: 'Integrated the Survival Mission payment flow'
                            },
                            children: [
                                {
                                    ko: '참가비 결제·환급·상금 출금과 예금주 조회를 연동했습니다',
                                    en: 'Connected entry-fee payments, refunds, prize payouts and account-holder checks',
                                },
                            ],
                        },
                        {
                            text: {ko: '조회 개선의 결정과 배포', en: 'Query improvements — decisions and deployment'},
                            children: [
                                {
                                    ko: '회원 무관 조회를 캐시로 분리했습니다. 개선의 결정·배포는 제가, 분석·구현·측정은 Claude Code가 맡았습니다',
                                    en: 'Separated member-independent reads into caches. I made decisions and deployed; Claude Code handled analysis, implementation and measurement'
                                },
                                {
                                    ko: '요청당 SQL 수는 상용 판 코드 테스트로 확인했습니다. 장애 부하 재현은 검증하지 않았습니다',
                                    en: 'Code tests for the production release verified SQL counts per request. The incident load has not been reproduced'
                                },
                            ],
                        },
                        {
                            text: {ko: '서버 배포와 관측 운영', en: 'Managed server deployments and observability'},
                            children: [
                                {
                                    ko: '개발 서버는 배포 파이프라인을 사용하고, 상용은 JAR 업로드 뒤 사람이 한 대씩 재기동합니다',
                                    en: 'Development uses a deployment pipeline. Production requires a JAR upload and manual restarts, one server at a time',
                                },
                                {
                                    ko: 'Prometheus·Grafana로 상용 지표를 수집·확인합니다. 메트릭 알림 발송은 아직 구성하지 않았습니다',
                                    en: 'Prometheus and Grafana collect and display production metrics. Metric notification delivery is not yet configured'
                                },
                            ],
                        },
                    ],
                },
            ],
            aside: [
                {
                    kind: 'note',
                    title: {ko: '커밋 집계와 구현 역할', en: 'Commit authorship and implementation roles'},
                    desc: {
                        ko: '2026-11-08 로컬 server-orda-stamp의 dev/main 전체 이력에서 본인 작성자로 집계된 커밋은 1,965건 중 1,903건입니다(병합 포함). 미배포 변경도 포함한 작성자 집계이며, 직접 구현량을 뜻하지 않습니다. 성능 개선의 결정·배포는 제가, 분석·구현·측정은 Claude Code가 맡았습니다.',
                        en: 'On 2026-11-08, 1,903 of 1,965 commits in the full local dev/main history of server-orda-stamp were attributed to me, including merges. The count includes undeployed changes and does not measure how much code I wrote myself. For performance work, I made decisions and deployed; Claude Code handled analysis, implementation and measurement.',
                    },
                },
            ],
        },
        {
            /* 근거: server-orda-stamp — StampEarnRule.kt · StampMapper.kt · RewardMapper.kt · TourMapper.kt · RewardApplyTxService.kt · TourStartService.kt · StampEarnConcurrencyTests.kt */
            /* 근거: 테스트·구조 집계 및 배치 검증 범위 정리 — orda.md §0·§1.5·§3.2·§5·§7 · server-orda-stamp d39c6501(로컬 dev/main 기준) */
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
                                    ko: '스탬프 중복: FOR UPDATE + UQ_MEMBER_TOUR_STAMP 이중 방어',
                                    en: 'Duplicate stamps: FOR UPDATE plus UQ_MEMBER_TOUR_STAMP',
                                },
                                {
                                    ko: '지갑 출금: 행 잠금 + balance ≥ amount 조건. 생존미션 배치의 선점 방식과 검증 범위는 운영 장에 설명했습니다',
                                    en: 'Wallet withdrawals: row lock plus a balance ≥ amount guard. The Operations chapter explains how Survival Mission batches claim execution rights and what has been checked',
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
                    kind: 'note',
                    title: {ko: '테스트 결과의 집계 범위', en: 'Scope of the test-result count'},
                    desc: {
                        ko: '로컬 dev/main의 테스트 결과 파일 738개를 합쳐 총 2,513건·실패 0·건너뜀 1을 확인했습니다. 마지막 파일 수정 시각은 2026-11-06 18:07이며, 미배포 변경을 포함한 개발 브랜치의 결과입니다. 실행 옵션과 제외 태그는 확인하지 못했습니다. 일지마다 집계 기준이 달라 이전 건수와 증가율로 비교하지 않습니다.',
                        en: 'The 738 test-result files from local dev/main contain 2,513 tests, with 0 failures and 1 skipped. The latest file modification was on 2026-11-06 at 18:07, and the results include undeployed changes on the development branch. Run options and excluded tags are unverified. Earlier journal counts use different criteria, so they are not used to calculate growth.',
                    },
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
                    label: {ko: '결제 확정 설계 — 노티와 거래조회 · 복구 스케줄러별 상용 태그 포함 여부 미확인', en: 'Payment confirmation design — notifications and inquiries; production-tag inclusion is unverified for individual recovery schedulers'},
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
                                    ko: '배치 설계에서는 미완료 환급의 재시도와 환급 후 누락된 장부 기록을 별도 스케줄러로 나눴습니다. 각 복구 경로의 상용 태그 포함 여부는 확인하지 못했습니다',
                                    en: 'The batch design separates retries for incomplete refunds from completion of missing ledger entries after a refund. Inclusion of each recovery path in the production tag is unverified',
                                },
                            ],
                        },
                        {
                            text: {ko: '출금 — 예금주 조회와 지급대행', en: 'Payouts — account-holder check and transfer'},
                            children: [
                                {
                                    ko: '송금 전에 예금주를 조회하고, 이름이 맞지 않거나 조회에 실패하면 송금을 막습니다. 송금 요청 뒤 결과조회 스케줄러로 상태를 확인하는 설계이며, 이 경로의 상용 태그 포함 여부는 확인하지 못했습니다',
                                    en: 'Transfers are blocked if the account-holder check fails or the name does not match. The design uses a scheduler to check status after a transfer request; inclusion of this path in the production tag is unverified',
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
            /* 근거: orda.md §0·§1.3·§1.5·§1.7·§5·§7 · server-orda-stamp d39c6501(로컬 dev/main 기준) · fe3a124b(상용 태그 기준) */
            id: 'operation',
            label: {ko: '운영', en: 'Operations'},
            title: {ko: '생존미션 — 배치 선점·재시도와 결과 대사', en: 'Survival Mission — batch claims, retries and reconciliation'},
            icon: <FaMapLocationDot/>,
            lead: {
                ko: '참가자 확정·판정·환급을 이어 가려면, 실행할 서버를 고르는 일과 미완료 작업을 다시 처리하는 일을 나눠야 했습니다. 배치 설계와 점검 기록으로 그 흐름을 설명하고, 상용 결과는 날짜가 확인된 재시도·환급 대사 사례로 한정합니다.',
                en: 'Participant confirmation, outcome decisions and refunds required separate mechanisms for claiming work and retrying incomplete steps. The flow below describes the batch design and review records; production results are limited to the dated retry and refund-reconciliation cases.',
            },
            blocks: [
                {
                    kind: 'flow',
                    label: {ko: '배치 설계와 대사 흐름 — 선점·복구 경로별 상용 태그 포함 여부 미확인', en: 'Batch design and reconciliation — production-tag inclusion is unverified for individual claim and recovery paths'},
                    steps: [
                        {
                            title: {ko: '선점 — DB 시계로 실행권 판단', en: 'Claim — use the database clock'},
                            desc: {
                                ko: '한 서버에만 배치를 켜 두면 그 서버가 멈출 때 전환·판정·환급도 멈춥니다. 이를 피하려고 DB 행의 만료 시각을 조건부 UPDATE로 확인해 실행권을 얻는 구조로 바꿨습니다. 실행 주체는 기동마다 구분하고, 시간 판단은 DB 시계로 맞춥니다.',
                                en: 'Enabling batches on only one server makes transitions, outcome decisions and refunds depend on that server. The replacement design claims a database row through an expiry-checked conditional UPDATE. Each process start gets a distinct holder identity, and expiry uses the database clock.',
                            },
                        },
                        {
                            title: {ko: '재시도 — 끊긴 단계별로 복구', en: 'Retry — recover each incomplete step'},
                            desc: {
                                ko: '결제 확인과 미완료 환급은 별도 스케줄러가 다시 확인·처리하도록 나눴습니다. 환급이 끝나고 장부 기록만 빠진 경우에는 기록을 이어 씁니다. 처리 단계에 따라 복구할 일을 구분한 설계입니다.',
                                en: 'Separate schedulers recheck payment confirmation and retry incomplete refunds. When a refund is complete but its ledger entry is missing, another path completes the record. Recovery work depends on which step is incomplete.',
                            },
                        },
                        {
                            title: {ko: '대사 — 외부 응답과 내부 결과 비교', en: 'Reconcile — compare external and internal results'},
                            desc: {
                                ko: '첫 회차 운영 기록에서는 PG 응답, 환급 대상·처리 수, 상태 전환의 반영 여부를 대조했습니다. 재시도 성공 기록과 실제 환급 결과는 각각 확인했습니다.',
                                en: 'First-round operations records compare PG responses, expected and processed refund counts, and whether state transitions were applied. Retry outcomes and actual refund results were checked separately.',
                            },
                        },
                    ],
                },
                {
                    kind: 'metrics',
                    label: {ko: '첫 회차 환급 대사', en: 'First-round refund reconciliation'},
                    items: [
                        {value: '42', label: {ko: '환급 — 2026-09-22 상용 첫 회차 · 미션 3개 대사, PG 전건 성공·대상/처리 수 일치', en: 'Refunds — first production round, 3 missions, 2026-09-22; all PG responses successful, expected/processed counts matched'}},
                    ],
                },
                {
                    kind: 'bullets',
                    items: [
                        {
                            text: {ko: '선점 확인과 잡별 멱등성 검증은 범위가 다르다', en: 'Checking the claim guard does not verify every job’s idempotency'},
                            children: [
                                {
                                    ko: '2026년 9월 체크인에는 실제 MySQL을 사용하는 두 인스턴스 테스트가 기록돼 있습니다. 테스트 환경의 세부와 전체 시나리오는 이 근거만으로 확인하지 못했습니다',
                                    en: 'The September 2026 check-in records a two-instance test using MySQL. The available evidence does not establish the detailed test environment or full scenario coverage',
                                },
                                {
                                    ko: '2026-10-30 WAS를 2대에서 4대로 임시 증설할 때, 당시 스케줄러 25종이 모두 선점 가드를 거치도록 연결돼 있음을 확인했습니다. 경로 점검이며, 각 잡을 반복 실행해도 결과가 중복 반영되지 않는지 재검증한 것은 아닙니다',
                                    en: 'During the temporary WAS expansion from 2 to 4 servers on 2026-10-30, a review confirmed that all 25 schedulers checked were routed through the claim guard. This checked code paths; it did not revalidate that repeated execution of each job leaves results unchanged',
                                },
                            ],
                        },
                        {
                            text: {ko: '탈락 판정 — 실패 뒤 재실행 기회를 둔다', en: 'Elimination decisions — allow another attempt after failure'},
                            children: [
                                {
                                    ko: '2026-10-01 작업 기록에는 하루 한 번이던 탈락 판정에 시간 단위 재시도를 추가하고, 완료한 배치는 선점 전에 제외한 변경이 남아 있습니다. 이 변경만의 복구 성공률은 확인하지 못했습니다',
                                    en: 'The 2026-10-01 work record documents hourly retries added to the once-daily elimination job, with completed batches excluded before claiming. A recovery success rate attributable to this change is unverified',
                                },
                            ],
                        },
                        {
                            text: {ko: '재시도 성공과 실패 원인 기록은 별개', en: 'A successful retry does not explain the initial failure'},
                            children: [
                                {
                                    ko: '2026-09-15 상용 첫 회차에서 참가자 확정이 첫 시도에 실패한 미션은 1분 뒤 재시도에서 성공했습니다',
                                    en: 'In the first production round on 2026-09-15, missions whose initial participant-confirmation attempt failed succeeded on a retry one minute later',
                                },
                                {
                                    ko: '실패 사유는 DB에 남지 않았습니다. 재시도 성공 기록만으로 원인까지 확인한 것은 아닙니다',
                                    en: 'The database did not retain the failure reason. The successful retry establishes recovery in those cases, not the cause of the initial failure',
                                },
                            ],
                        },
                    ],
                },
            ],
            aside: [
                {
                    kind: 'note',
                    title: {ko: '구현·점검과 상용 결과를 나눈다', en: 'Separate design reviews from production results'},
                    desc: {
                        ko: '배치 명세와 점검 기록은 선점·복구 구조의 근거입니다. 각 경로가 상용 태그 20261029에 포함됐는지는 이 근거만으로 확인하지 못했습니다. 선점 가드 점검과 첫 회차 대사로 모든 장애 상황의 복구를 검증한 것은 아닙니다.',
                        en: 'The batch specification and review records support the claim and recovery design. They do not confirm whether each path is included in production tag 20261029. Guard checks and first-round reconciliation do not establish recovery from every failure scenario.',
                    },
                },
                {
                    kind: 'note',
                    title: {ko: '확인한 범위와 남은 집계', en: 'What is verified and what remains uncounted'},
                    desc: {
                        ko: '2026-11-08 근거 확인 기준, 회원·누적 참여·운영 투어 수의 집계 시점과 기준은 확인하지 못했습니다. 첫 회차 환급 대사 결과로 서비스 전체의 처리 성공률을 검증한 것은 아닙니다.',
                        en: 'As of the 2026-11-08 evidence review, the dates and definitions behind member, cumulative participation and active-tour counts were unconfirmed. First-round refund reconciliation does not establish a service-wide success rate.',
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
                ko: '2026-03-01 09:00, 미션 오픈과 동시에 접속이 분당 700회 이상으로 뛰며 RDS 가 포화됐습니다. 원인은 트래픽 자체가 아니라 메인 화면의 투어 목록 쿼리였습니다.',
                en: 'At 09:00 on 2026-03-01 a mission opened and requests jumped past 700 per minute, saturating RDS. The real cause was not the traffic but the tour-list query on the main screen.',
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
            /* 근거: orda.md 서두·§0·§2(API 응답·걸음수 로그 관측·이벤트 DB 왕복·JAR·로컬 기동·응답 대조·측정 한계)·§3.1·§4·§5·§7 · server-orda-stamp fe3a124b · d35d5dff · 9805eea0 · c9b52024 · a1aa48e2 · b63f136e · 5e17b794 · 24ce221b · 0a6aad02 · 8a4d50f4 · e1ea3dba */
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
                            text: {ko: '캐시 갱신 방식도 바꾼다', en: 'Changing how caches refresh'},
                            children: [
                                {
                                    ko: 'Caffeine refreshAfterWrite를 적용했다 — 20261029 상용 판에 포함된 변경이다. 배포 뒤의 응답 관측은 아래에 표본별로 적었다',
                                    en: 'The Caffeine refreshAfterWrite change is included in production release 20261029. The response-time observations below are reported by sample',
                                },
                                {
                                    ko: '캐시 적중률은 측정하지 않았다. 갱신 방식 변경만으로 응답시간이 얼마나 줄었는지는 검증하지 않았다',
                                    en: 'Cache hit rate was not measured. The latency reduction attributable to the refresh change alone has not been verified',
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
                    kind: 'bullets',
                    items: [
                        {
                            text: {ko: '메인 API /main — 날짜별 서버 시간 관측', en: 'Main API /main — server timings by date'},
                            children: [
                                {
                                    ko: '상용 1·2호기 로그에서 각 날짜의 09시 1시간을 집계했다. 서버 내부 시간으로, 네트워크와 앱 렌더링은 포함하지 않는다',
                                    en: 'Each sample covers the hour starting at 09:00 in logs from production servers 1 and 2. These are server-side timings; network transit and app rendering are excluded',
                                },
                                {
                                    ko: '2026-10-01(목) · 9/16 판 · 7,698건 — 평균 101.4ms · p99 212ms',
                                    en: '2026-10-01 (Thu) · September 16 build · 7,698 requests — mean 101.4ms · p99 212ms',
                                },
                                {
                                    ko: '2026-10-30(금) · 10/29 판 · 693건 — 평균 14.7ms · p99 38ms',
                                    en: '2026-10-30 (Fri) · October 29 build · 693 requests — mean 14.7ms · p99 38ms',
                                },
                                {
                                    ko: '10/01은 호출이 평소의 5~11배였고, 중간의 10/13 배포에는 커밋 79개가 함께 들어갔다. 요일·호출량·코드가 함께 달라 각 변경의 몫을 분리하지 못했다 — 동일 조건의 개선율은 검증하지 않았다',
                                    en: 'October 1 had 5–11 times the usual call volume, and the intervening October 13 deployment bundled 79 commits. Weekday, traffic and code all differed, so the contribution of each change could not be isolated. No improvement rate under matched conditions has been verified',
                                },
                            ],
                        },
                    ],
                },
                {
                    kind: 'bullets',
                    items: [
                        {
                            text: {ko: '투어 상세 — 캐시 갱신 변경과 응답 관측', en: 'Tour detail — cache refresh changes and observed timings'},
                            children: [
                                {
                                    ko: 'refreshAfterWrite가 포함된 10/29 배포를 사이에 둔 관측이다. 상용 1·2호기의 각 날짜 09시 1시간 로그를 집계했다. 서버 내부 시간이며 네트워크·앱 렌더링은 포함하지 않는다',
                                    en: 'These samples bracket the October 29 deployment containing refreshAfterWrite. Each covers the hour starting at 09:00 in logs from production servers 1 and 2. Timings exclude network transit and app rendering',
                                },
                                {
                                    ko: '2026-10-29(목) · 320건 — 평균 27.7ms · p90 32ms',
                                    en: '2026-10-29 (Thu) · 320 requests — mean 27.7ms · p90 32ms',
                                },
                                {
                                    ko: '2026-10-30(금) · 436건 — 평균 11.8ms · p90 22ms',
                                    en: '2026-10-30 (Fri) · 436 requests — mean 11.8ms · p90 22ms',
                                },
                                {
                                    ko: '캐시와 무관한 step/sync의 평균도 같은 관측 구간에서 짧아졌다. 여러 API에 영향을 준 공통 요인을 배제하지 못했다 — 통제 실험이 아니며, 캐시 변경만의 효과는 검증하지 않았다',
                                    en: 'Mean timings also fell for step/sync, which is unrelated to this cache change, in the same observation windows. Common factors affecting both endpoints could not be ruled out. This was not a controlled experiment, and the effect of the cache change alone has not been verified',
                                },
                            ],
                        },
                    ],
                },
                {
                    kind: 'bullets',
                    items: [
                        {
                            text: {ko: '걸음수 큐 — 로그 기록량과 소비 간격 관측', en: 'Step queue — observed log volume and consumption intervals'},
                            children: [
                                {
                                    ko: '로그를 발원지별로 나눠 운동 이벤트 리스너의 반복 처리를 확인했다. 기록량은 동기화 1건당 로그 줄 수와 크기로 집계했다',
                                    en: 'Breaking down logs by source exposed repeated work in the exercise-event listener. Log volume was measured as lines and bytes per synchronization',
                                },
                                {
                                    ko: '2026-10-29 14시 1시간 · 상용 1호기 · 동기화 117,535건 — 건당 12.6줄 · 2.65KB',
                                    en: '2026-10-29, one hour from 14:00 · production server 1 · 117,535 synchronizations — 12.6 lines and 2.65KB per synchronization',
                                },
                                {
                                    ko: '2026-10-30 09시 1시간 · 상용 1·2호기 · 서버별 동기화 약 12만 건 — 건당 1.57줄 · 0.44KB',
                                    en: '2026-10-30, one hour from 09:00 · production servers 1 and 2 · about 120,000 synchronizations per server — 1.57 lines and 0.44KB per synchronization',
                                },
                                {
                                    ko: '같은 표본의 큐 소비 간격 p99 — 10/29 1호기 58ms, 10/30 1호기 38ms·2호기 37ms. 같은 스레드의 연속 항목 사이 간격이며, 큐 대기시간이나 반영 지연의 측정값은 아니다',
                                    en: 'In those samples, p99 queue consumption intervals were 58ms on server 1 on October 29, and 38ms on server 1 and 37ms on server 2 on October 30. This measures the interval between consecutive items on one thread, not queue wait or time until an update takes effect',
                                },
                                {
                                    ko: '날짜·시간대·서버 구성이 다른 관측이다. 동일 조건의 감소율은 검증하지 않았고, 로그 기록기의 CPU 사용량도 측정하지 않았다',
                                    en: 'The dates, hours and sampled servers differ. No reduction under matched conditions has been verified, and the CPU cost of logging was not measured',
                                },
                            ],
                        },
                    ],
                },
                {
                    kind: 'bullets',
                    items: [
                        {
                            text: {ko: '운동 이벤트 DB 왕복 — 코드 경로·단위 테스트로 확인', en: 'Exercise-event DB round trips — checked in code and unit tests'},
                            children: [
                                {
                                    ko: '2026-10-29 개선 기록의 이벤트당 DB 왕복은 기존 13~14회에서 완주자 경로 1회·스탬프가 없는 경로 2회로 줄었다. 코드 경로와 단위 테스트의 호출 수이며, 상용에서 센 값은 아니다',
                                    en: 'The October 29, 2026 improvement record reports DB round trips per event reduced from 13–14 to 1 for participants who had already finished and 2 when no stamp was present. These counts come from code paths and unit tests, not production measurements',
                                },
                                {
                                    ko: '이 변경이 상용 태그 20261029에 포함됐는지는 근거에서 확인하지 못했다. 코드 검증 결과로만 남기며, 변경만의 DB 쿼리율·CPU 감소는 측정하지 않았다',
                                    en: 'The evidence does not confirm whether this change is included in production tag 20261029. It is reported only as a code verification result; reductions in DB query rate or CPU attributable to the change were not measured',
                                },
                            ],
                        },
                    ],
                },
                {
                    kind: 'bullets',
                    items: [
                        {
                            text: {ko: 'step/sync — 평균과 p99 밖에 남은 지연', en: 'step/sync — delays beyond the mean and p99'},
                            children: [
                                {
                                    ko: '상용 로그의 각 날짜 09시 관측분 · 각각 약 24만 요청을 집계했다. 서버 내부 시간으로, 네트워크와 앱 렌더링은 포함하지 않는다',
                                    en: 'The production-log samples were taken at 09:00 on each date, with about 240,000 requests each. Timings are server-side; network transit and app rendering are excluded',
                                },
                                {
                                    ko: '2026-10-01 — 평균 4.96ms · p99 13ms · 200ms 초과 68건(0.03%)',
                                    en: '2026-10-01 — mean 4.96ms · p99 13ms · 68 requests over 200ms (0.03%)',
                                },
                                {
                                    ko: '2026-10-30 — 평균 3.74ms · p99 6ms · 200ms 초과 456건(0.19%)',
                                    en: '2026-10-30 — mean 3.74ms · p99 6ms · 456 requests over 200ms (0.19%)',
                                },
                                {
                                    ko: '평균과 p99가 낮은 표본에서도 200ms 초과 요청은 더 많았다. 원인은 확정하지 못했다. 날짜가 다른 관측으로 로그·DB 변경만의 효과를 분리하지 못했고, 부하 시험도 하지 않았다 — 큐 적체와 긴 지연의 해소는 검증하지 않았다',
                                    en: 'The sample with the lower mean and p99 still had more requests over 200ms. The cause remains unconfirmed. Observations from different dates do not isolate the effects of log and DB changes, and no load test was run. Resolution of queue backlog and long delays has not been verified',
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
                {
                    kind: 'bullets',
                    items: [
                        {
                            text: {ko: '실행 JAR 정리 — 크기와 응답을 함께 확인한다', en: 'Trimming the executable JAR — checking size and responses'},
                            children: [
                                {
                                    ko: '쓰지 않는 JPA·Firebase 의존성을 제거하고 테스트 원본이 실행 JAR에 섞이지 않게 했다. 의존성을 걷어도 API 응답은 유지되어야 했다',
                                    en: 'Removed unused JPA and Firebase dependencies and kept test sources out of the executable JAR. Removing dependencies still required preserving API responses',
                                },
                                {
                                    ko: '2026-10-12 빌드 정리 기록 — 실행 JAR 200.8MB → 의존성 정리 후 142.5MB → JPA 스타터까지 제거한 뒤 116.7MB. 두 단계의 의존성 변경은 20261013 배포 태그에 포함돼 있다',
                                    en: 'The 2026-10-12 build record shows a 200.8MB executable JAR, reduced to 142.5MB after dependency cleanup and then to 116.7MB after removing the JPA starter. Both dependency changes are included in release tag 20261013',
                                },
                                {
                                    ko: '같은 날 JAR 정리 때 응답 대조 도구로 API 11종·3,065건의 응답이 같음을 확인했다. 대조 환경과 표본 선정 기준은 근거에서 확인하지 못했다 — 이 표본의 응답 대조를 운영 부하 성능 검증으로 세지 않는다',
                                    en: 'During the JAR cleanup that day, a comparison tool found matching responses across 3,065 cases covering 11 APIs. The evidence does not specify the comparison environment or sample selection. These response checks do not establish performance under production load',
                                },
                                {
                                    ko: '116.7MB는 당시 정리 결과다. 2026-11-06 18:06의 로컬 개발 브랜치 빌드는 약 120MB이며 미배포 기능을 포함한다 — 현재 상용 JAR의 크기로 쓰지 않는다',
                                    en: '116.7MB is the result of that cleanup. The local development-branch build from 2026-11-06 at 18:06 was about 120MB and included unreleased features; it is not a measurement of the current production JAR',
                                },
                            ],
                        },
                    ],
                },
                {
                    kind: 'bullets',
                    items: [
                        {
                            text: {ko: '기동 시간 — 로컬 실행 방식별 실험', en: 'Startup time — local experiments by launch method'},
                            children: [
                                {
                                    ko: '2026-10-16 로컬 실험 기록 — fat JAR 실행 4.9초 · 압축 해제 후 실행 3.7초 · 압축 해제와 AppCDS 적용 2.85초. 실행 방식별 측정이며, JAR 의존성 제거만의 효과는 분리해 검증하지 않았다',
                                    en: 'Local experiments recorded on 2026-10-16 measured 4.9s for a fat JAR, 3.7s for an extracted JAR and 2.85s for an extracted JAR with AppCDS. These compare launch methods; they do not isolate the effect of removing JAR dependencies',
                                },
                                {
                                    ko: '반복 횟수와 로컬 장비 사양은 근거에서 확인하지 못했다. 서버 적용 효과도 측정하지 않았다 — 상용 기동 시간이나 배포 중단 시간의 개선으로 쓰지 않는다',
                                    en: 'The evidence does not specify repeat counts or local hardware. The effect on servers was not measured, so these results do not establish faster production startup or shorter deployment downtime',
                                },
                            ],
                        },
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
                            ko: 'Jenkins 기반 개발 서버 배포 파이프라인 — 상용은 별도 수동 배포',
                            en: 'Jenkins pipeline for development deployments — production is deployed manually in a separate process'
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
                                    ko: '테스트 → Qodana 정적 분석 → 이미지 빌드 → 레지스트리 푸시 → 개발 서버 SSH 배포',
                                    en: 'Tests → Qodana static analysis → image build → registry push → SSH deployment to the development server'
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
};

export default orda;
