import React, {ReactNode} from 'react';
import {
    SiAmazonec2,
    SiAmazonrds,
    SiAmazonroute53,
    SiAmazons3,
    SiAndroid,
    SiApple,
    SiAwslambda,
    SiDocker,
    SiElasticstack,
    SiGooglebigquery,
    SiGooglecloud,
    SiGrafana,
    SiHarbor,
    SiJenkins,
    SiMysql,
    SiPrometheus,
    SiSlack,
    SiSpringboot,
} from 'react-icons/si';
import {
    FaBell,
    FaBook,
    FaClockRotateLeft,
    FaCodeBranch,
    FaCube,
    FaDatabase,
    FaDesktop,
    FaGaugeHigh,
    FaLayerGroup,
    FaMobileScreenButton,
    FaServer,
    FaShieldHalved,
    FaTableColumns,
    FaTowerBroadcast,
    FaUsers,
} from 'react-icons/fa6';
import {LocalizedText, useLocale} from '@Utils/i18n';

export type DiagramTone = 'blue' | 'violet' | 'green' | 'amber' | 'rose' | 'neutral';

export interface IDiagramNode {
    /** 제품·서비스 고유명사는 번역하지 않으므로 문자열도 허용합니다. */
    label: LocalizedText | string;
    sub?: LocalizedText;
    icon?: ReactNode;
    tone?: DiagramTone;
}

export interface IDiagramTier {
    label: string;
    caption?: LocalizedText;
    tone?: DiagramTone;
    nodes: IDiagramNode[];
}

const DiagramNode = ({node}: { node: IDiagramNode }) => {
    const {t} = useLocale();
    return (
        <div className={`dgm-node tone-${node.tone || 'neutral'}`}>
            {node.icon ? <span className="dgm-node-icon">{node.icon}</span> : null}
            <span className="dgm-node-text">
                <strong>{t(node.label)}</strong>
                {node.sub ? <span>{t(node.sub)}</span> : null}
            </span>
        </div>
    );
};

/**
 * 계층형(Tier) 구조 다이어그램.
 * 상위 티어에서 하위 티어로 데이터가 흐르는 아키텍처 표현에 사용합니다.
 */
export const TierDiagram = ({tiers, caption}: { tiers: IDiagramTier[]; caption?: LocalizedText }) => {
    const {t} = useLocale();
    return (
        <figure className="dgm dgm-tier-diagram">
            <div className="dgm-tier-stack">
                {tiers.map((tier, index) => (
                    <React.Fragment key={tier.label}>
                        <div className={`dgm-tier tone-${tier.tone || 'neutral'}`}>
                            <div className="dgm-tier-head">
                                <span className="dgm-tier-label">{tier.label}</span>
                                {tier.caption ? <span className="dgm-tier-caption">{t(tier.caption)}</span> : null}
                            </div>
                            <div className="dgm-node-row">
                                {tier.nodes.map((node) => (
                                    <DiagramNode key={tier.label + t(node.label)} node={node}/>
                                ))}
                            </div>
                        </div>
                        {index < tiers.length - 1 ? <span className="dgm-tier-arrow" aria-hidden="true"/> : null}
                    </React.Fragment>
                ))}
            </div>
            {caption ? <figcaption className="dgm-caption">{t(caption)}</figcaption> : null}
        </figure>
    );
};

/**
 * 좌 → 우로 이어지는 파이프라인 다이어그램.
 * 빌드/배포, 데이터 수집 같은 순차 처리 흐름 표현에 사용합니다.
 */
export const PipelineDiagram = ({stages, caption}: { stages: IDiagramNode[]; caption?: LocalizedText }) => {
    const {t} = useLocale();
    return (
        <figure className="dgm dgm-pipeline-diagram">
            <ol className="dgm-pipeline">
                {stages.map((stage, index) => (
                    <li key={t(stage.label)} className={`dgm-stage tone-${stage.tone || 'neutral'}`}>
                        <span className="dgm-stage-index">{String(index + 1).padStart(2, '0')}</span>
                        {stage.icon ? <span className="dgm-node-icon">{stage.icon}</span> : null}
                        <strong className="dgm-stage-label">{t(stage.label)}</strong>
                        {stage.sub ? <span className="dgm-stage-sub">{t(stage.sub)}</span> : null}
                    </li>
                ))}
            </ol>
            {caption ? <figcaption className="dgm-caption">{t(caption)}</figcaption> : null}
        </figure>
    );
};

/* ==========================================================================
   생성 리소스 — 스크린샷이 없는 프로젝트를 위한 아키텍처 다이어그램
   ========================================================================== */

/** 오르다: AWS 클라우드 인프라 토폴로지 */
export const AwsTopologyDiagram = () => (
    <TierDiagram
        caption={{
            ko: 'NLB·WAS TLS 구성은 2026-10-31 상용 2대에서 확인. 기본 2대·11-01 임시 4대 — 2026-11-08 근거 기준 원복 완료 미확인',
            en: 'NLB routing and TLS at the app servers were verified on two production servers on 2026-10-31. Baseline: two instances; temporarily four on 11-01. Return to baseline is unconfirmed as of the 2026-11-08 evidence review',
        }}
        tiers={[
            {
                label: 'Edge',
                caption: {ko: '도메인 · 트래픽 분배', en: 'Domain · traffic distribution'},
                tone: 'violet',
                nodes: [
                    {label: 'Route 53', sub: {ko: 'DNS / 도메인', en: 'DNS / domains'}, icon: <SiAmazonroute53/>, tone: 'violet'},
                    {label: 'NLB', sub: {ko: 'L4 트래픽 전달', en: 'Layer 4 forwarding'}, icon: <FaTowerBroadcast/>, tone: 'violet'},
                ],
            },
            {
                label: 'Application',
                caption: {ko: '상용 JAR · 개발 Docker', en: 'Production JAR · development Docker'},
                tone: 'blue',
                nodes: [
                    {label: 'EC2', sub: {ko: '기본 2대 · 임시 증설 이력은 아래', en: 'Baseline: two · scaling history below'}, icon: <SiAmazonec2/>, tone: 'blue'},
                    {label: 'Spring Boot', sub: {ko: 'Kotlin API · TLS 처리', en: 'Kotlin API · TLS termination'}, icon: <SiSpringboot/>, tone: 'blue'},
                    {label: 'Lambda', sub: {ko: '비동기 후처리', en: 'Async post-processing'}, icon: <SiAwslambda/>, tone: 'blue'},
                ],
            },
            {
                label: 'Data',
                caption: {ko: '영속 계층 · 정적 자산', en: 'Persistence · static assets'},
                tone: 'green',
                nodes: [
                    {label: 'RDS', sub: {ko: '트랜잭션 DB', en: 'Transactional DB'}, icon: <SiAmazonrds/>, tone: 'green'},
                    {label: 'S3', sub: {ko: '이미지 · 스탬프 자산', en: 'Image & stamp assets'}, icon: <SiAmazons3/>, tone: 'green'},
                ],
            },
        ]}
    />
);

/** 상용 수동 절차를 개발 자동 배포의 다음 단계처럼 잇지 않습니다. */
export const CicdPipelineDiagram = () => (
    <PipelineDiagram
        caption={{
            ko: '개발 서버 자동 배포 흐름. 상용은 별도로 JAR를 올리고 사람이 한 대씩 교체·재기동 — 롤링 배포 스크립트는 아직 없다',
            en: 'Automated development delivery. Production follows a separate process: upload the JAR, then manually replace it and restart one server at a time — no rolling deployment script yet',
        }}
        stages={[
            {label: 'Commit', sub: {ko: '브랜치 전략 기반 형상 관리', en: 'Branch-strategy source control'}, icon: <FaCodeBranch/>, tone: 'neutral'},
            {label: 'Jenkins', sub: {ko: '빌드 · 테스트 자동 트리거', en: 'Automated build & test triggers'}, icon: <SiJenkins/>, tone: 'blue'},
            {label: 'Docker', sub: {ko: '이미지 빌드 · 태깅', en: 'Image build & tagging'}, icon: <SiDocker/>, tone: 'blue'},
            {label: 'Harbor', sub: {ko: '사설 레지스트리 적재', en: 'Private registry push'}, icon: <SiHarbor/>, tone: 'violet'},
            {label: 'Deploy', sub: {ko: '개발 서버 SSH 배포', en: 'SSH deployment to development'}, icon: <SiAmazonec2/>, tone: 'green'},
        ]}
    />
);

/** 오르다: 로그 수집 · 관측 체계 */
export const ObservabilityDiagram = () => (
    <TierDiagram
        caption={{ko: 'Logstash 로그 · Prometheus · Grafana 관측 체계', en: 'Observability stack on Logstash logs, Prometheus and Grafana'}}
        tiers={[
            {
                label: 'Collect',
                caption: {ko: '로그 · 메트릭 수집', en: 'Log & metric collection'},
                tone: 'blue',
                nodes: [
                    {label: 'Logstash', sub: {ko: '예외 로그 파일 · 시간 롤링', en: 'Exception log files, hourly rolling'}, icon: <SiElasticstack/>, tone: 'blue'},
                    {label: 'Micrometer', sub: {ko: 'HTTP · JVM · Hikari 메트릭', en: 'HTTP, JVM and Hikari metrics'}, icon: <FaGaugeHigh/>, tone: 'blue'},
                ],
            },
            {
                label: 'Store & Rule',
                caption: {ko: '시계열 저장 · 임계치 판정', en: 'Time-series storage · threshold rules'},
                tone: 'amber',
                nodes: [
                    {label: 'Prometheus', sub: {ko: '15초 수집 · 규칙 4종', en: '15s scrape, four rules'}, icon: <SiPrometheus/>, tone: 'amber'},
                ],
            },
            {
                label: 'Observe',
                caption: {ko: '시각화 · 선제 통보', en: 'Visualization · proactive alerting'},
                tone: 'green',
                nodes: [
                    {label: 'Grafana', sub: {ko: 'HTTP · JVM · Hikari · 로그', en: 'HTTP, JVM, Hikari and logs'}, icon: <SiGrafana/>, tone: 'green'},
                    {label: 'Slack', sub: {ko: '예외 로그 채널', en: 'Exception log channel'}, icon: <SiSlack/>, tone: 'green'},
                    {label: 'On-call', sub: {ko: 'p99 스크립트 · 원인 추적', en: 'p99 script & root cause'}, icon: <FaBell/>, tone: 'green'},
                ],
            },
        ]}
    />
);

/** 통합통계: 도메인 분리(DDD) 구조 */
/* 근거: navi.md §0·§1.1·§2 — server-united-navi-stats 4d2c45a · 7b91866 · 00dc6ca · 09646a5 · 2bb439d · 197308d */
export const DomainContextDiagram = () => (
    <TierDiagram
        caption={{
            ko: '헥사고날 계층 위의 AIR · Toyota 모듈 — MCP·실행 기록·화면 재작성은 Claude와 공동 구현한 로컬 개발 브랜치, 원격 반영·배포 미확인',
            en: 'AIR and Toyota modules on hexagonal layers — MCP, run history and the UI rewrite were co-developed with Claude on a local development branch; remote integration and deployment are unverified',
        }}
        tiers={[
            {
                label: 'System modules',
                caption: {ko: '시스템마다 모듈 하나', en: 'One module per system'},
                tone: 'blue',
                nodes: [
                    {
                        label: {ko: '아이나비 에어', en: 'iNavi AIR'},
                        sub: {ko: '일간 9 · 월간 2 잡', en: '9 daily, 2 monthly jobs'},
                        icon: <FaMobileScreenButton/>,
                        tone: 'blue',
                    },
                    {
                        label: 'Toyota',
                        sub: {ko: '일간 9 · 월간 2 잡', en: '9 daily, 2 monthly jobs'},
                        icon: <FaCube/>,
                        tone: 'blue',
                    },
                    {
                        label: {ko: 'batch · center · mcp', en: 'batch · center · mcp'},
                        sub: {ko: '러너 · 운영 대시보드 / MCP는 개발 브랜치', en: 'Runner, ops dashboard / MCP on development branch'},
                        icon: <FaServer/>,
                        tone: 'blue',
                    },
                ],
            },
            {
                label: 'Domain · Application',
                caption: {ko: '포트와 데이터 접근 구현의 분리', en: 'Ports separated from data access implementations'},
                tone: 'amber',
                nodes: [
                    {
                        label: {ko: '도메인 디렉터리 6', en: '6 domain directories'},
                        sub: {ko: 'rank는 포트만 — 구현·잡 없음', en: 'rank: ports only — no implementation or jobs'},
                        icon: <FaLayerGroup/>,
                        tone: 'amber',
                    },
                    {
                        label: {ko: '청크 동기화', en: 'Chunked sync'},
                        sub: {ko: '6개월 읽기 · 500행 쓰기', en: '6-month reads, 500-row writes'},
                        icon: <FaClockRotateLeft/>,
                        tone: 'amber',
                    },
                ],
            },
            {
                label: 'Infrastructure',
                caption: {ko: '어댑터', en: 'Adapters'},
                tone: 'green',
                nodes: [
                    {label: 'BigQuery', sub: {ko: '시스템별 클라이언트 · Reader', en: 'Per-system client & Readers'}, icon: <SiGooglebigquery/>, tone: 'green'},
                    {label: 'MySQL', sub: {ko: 'JPA · air / toyota 스키마', en: 'JPA · air / toyota schemas'}, icon: <SiMysql/>, tone: 'green'},
                    {label: 'Grafana', sub: {ko: '대시보드 4', en: '4 dashboards'}, icon: <SiGrafana/>, tone: 'green'},
                ],
            },
        ]}
    />
);

/** 통합통계: 로그 수집 → 지표 표출 파이프라인 */
export const StatisticsPipelineDiagram = () => (
    <PipelineDiagram
        caption={{
            ko: '원시 로그 인입부터 경영 지표 표출까지의 데이터 흐름',
            en: 'Data flow from raw log ingestion to business metric reporting',
        }}
        stages={[
            {
                label: {ko: '서비스 로그', en: 'Service logs'},
                sub: {ko: '다수 내비게이션 서비스 인입', en: 'Ingested from multiple navigation services'},
                icon: <FaUsers/>,
                tone: 'neutral',
            },
            {
                label: {ko: 'GCP 적재', en: 'Load into GCP'},
                sub: {ko: 'BigQuery 일 단위 파티션', en: 'BigQuery daily partitions'},
                icon: <SiGooglecloud/>,
                tone: 'blue',
            },
            {
                label: {ko: '정기 배치', en: 'Scheduled batch'},
                sub: {ko: '@Scheduled 잡 22개', en: '22 @Scheduled jobs'},
                icon: <FaClockRotateLeft/>,
                tone: 'amber',
            },
            {
                label: {ko: '통계 적재', en: 'Statistics store'},
                sub: {ko: 'MySQL 집계 테이블 엔진', en: 'MySQL aggregate table engine'},
                icon: <SiMysql/>,
                tone: 'violet',
            },
            {
                label: {ko: '지표 표출', en: 'Metric reporting'},
                sub: {ko: 'Grafana 대시보드 시각화', en: 'Grafana dashboard visualization'},
                icon: <FaTableColumns/>,
                tone: 'green',
            },
        ]}
    />
);

/* 근거: navi.md §1.2·§1.3·§1.4·§2 — air 76fde0b · 9ea9e41 · de5db1f; server-routelib2 298e661; server-toyota-hbnavi 60d1494 · fe7ce92 · 7cfbc62 */
export const OperationScopeDiagram = () => (
    <TierDiagram
        caption={{ko: 'AIR·Toyota 서버 유지보수 참여 — 배포·릴리즈 담당 범위 미확인', en: 'Maintenance contributions to AIR and Toyota — deployment and release responsibilities are unverified'}}
        tiers={[
            {
                label: 'Service',
                caption: {ko: '유지보수에 참여한 서비스', en: 'Services I helped maintain'},
                tone: 'blue',
                nodes: [
                    {
                        label: {ko: '아이나비 에어', en: 'INAVI AIR'},
                        sub: {ko: '탐색 규격 · 로그 API', en: 'Routing protocols · log APIs'},
                        icon: <FaMobileScreenButton/>,
                        tone: 'blue',
                    },
                    {
                        label: 'Toyota',
                        sub: {ko: '로그 적재 · 헬스체크', en: 'Log loading · health checks'},
                        icon: <FaCube/>,
                        tone: 'blue',
                    },
                ],
            },
            {
                label: 'Contribution',
                caption: {ko: '확인된 유지보수 기여', en: 'Documented maintenance contributions'},
                tone: 'violet',
                nodes: [
                    {
                        label: {ko: '규격 연동', en: 'Protocol integration'},
                        sub: {ko: '탐색 · 로그 API', en: 'Routing · log APIs'},
                        icon: <SiSpringboot/>,
                        tone: 'violet',
                    },
                    {
                        label: {ko: '오류 수정', en: 'Bug fixes'},
                        sub: {ko: '패킷 플래그 · 길찾기', en: 'Packet flags · routing'},
                        icon: <FaShieldHalved/>,
                        tone: 'violet',
                    },
                    {
                        label: {ko: '헬스체크 개선', en: 'Health checks'},
                        sub: {ko: '동료와 함께 개선', en: 'Improved with a colleague'},
                        icon: <FaShieldHalved/>,
                        tone: 'violet',
                    },
                ],
            },
        ]}
    />
);

/** 스마트도서관: 기기 ↔ 중앙 서버 ↔ 채널 구조 */
export const SmartLibraryTopologyDiagram = () => (
    <TierDiagram
        caption={{
            ko: '무인 기기 · 중앙 서버 · 서비스 채널 연결 구조',
            en: 'How kiosks, the central server and service channels connect',
        }}
        tiers={[
            {
                label: 'Device',
                caption: {ko: '현장 무인 대출 · 반납 기기', en: 'On-site self-service kiosks'},
                tone: 'blue',
                nodes: [
                    {
                        label: {ko: '무인 기기', en: 'Kiosk'},
                        sub: {ko: '지하철역 등 물리 분산 설치', en: 'Distributed across subway stations'},
                        icon: <FaBook/>,
                        tone: 'blue',
                    },
                    {
                        label: {ko: '로컬 DB', en: 'Local DB'},
                        sub: {ko: '기기별 대출 이력 보관', en: 'Per-device loan history'},
                        icon: <FaDatabase/>,
                        tone: 'blue',
                    },
                ],
            },
            {
                label: 'Central',
                caption: {ko: '중앙 서버 · 외부 연계', en: 'Central server & external integrations'},
                tone: 'violet',
                nodes: [
                    {
                        label: {ko: '동기화 API', en: 'Sync API'},
                        sub: {ko: 'HTTPS 이벤트 수신', en: 'Receives events over HTTPS'},
                        icon: <FaServer/>,
                        tone: 'violet',
                    },
                    {
                        label: {ko: '라우팅 계층', en: 'Routing layer'},
                        sub: {ko: '다중 기기 DB 동적 조회', en: 'Dynamic multi-device DB queries'},
                        icon: <FaLayerGroup/>,
                        tone: 'violet',
                    },
                    {
                        label: {ko: '외부 도서 API', en: 'External book APIs'},
                        sub: {ko: '카카오 · 인터파크 · 정보나루', en: 'Kakao · Interpark · Data4Library'},
                        icon: <FaCube/>,
                        tone: 'violet',
                    },
                ],
            },
            {
                label: 'Channel',
                caption: {ko: '이용자 · 운영자 접점', en: 'User & operator touchpoints'},
                tone: 'green',
                nodes: [
                    {
                        label: {ko: '검색 웹앱', en: 'Search web app'},
                        sub: {ko: '통합 도서 검색', en: 'Unified book search'},
                        icon: <FaDesktop/>,
                        tone: 'green',
                    },
                    {label: 'Android', sub: {ko: 'Play Store 배포', en: 'Play Store release'}, icon: <SiAndroid/>, tone: 'green'},
                    {label: 'iOS', sub: {ko: 'App Store 배포', en: 'App Store release'}, icon: <SiApple/>, tone: 'green'},
                ],
            },
        ]}
    />
);
