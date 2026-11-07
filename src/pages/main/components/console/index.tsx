import React, {useEffect, useRef, useState} from "react";

interface ILogLine {
    /** 어느 프로젝트의 사실인가 — 가짜 시각 대신 출처를 적습니다. */
    tag: 'lib' | 'orda' | 'navi';
    level: 'INFO' | 'WARN' | 'DEPLOY';
    text: string;
}

/**
 * 여기 적힌 줄은 전부 아래 프로젝트 카드 안에 근거가 있는 사실입니다.
 * 2026-10-14 까지는 «12/12 instances» «4.2M rows» 처럼 어디에도 없는 숫자가 실제 로그처럼 흐르고 있었다 —
 * 첫 화면에서 가장 구체적으로 보이는 값이 근거 없는 값이면 나머지 숫자까지 믿을 수 없게 된다.
 */
const LOG_LINES: ILogLine[] = [
    {tag: 'orda', level: 'WARN', text: '2026-10-01 00:10 KST mission launch · connection pool exhaustion · incident load not reproduced'},
    {tag: 'orda', level: 'INFO', text: 'stamp-book SQL per request 7 → 4 · code tests for production release 20261029 · not measured latency'},
    {tag: 'orda', level: 'INFO', text: '2026-11-01 00:10 mission launch · peak ~700 req/s · RDS writer CPU max 19.4% · temporary scale-up: 4 WAS, writer 8 vCPU · not a load test'},
    {tag: 'orda', level: 'INFO', text: '2026-09-22 prod · round 1, 3 missions · 42 refunds: all PG success, counts matched'},
    {tag: 'orda', level: 'DEPLOY', text: 'dev: Docker + Jenkins deployment · prod: JAR upload → manual restart, one server at a time'},
    {tag: 'navi', level: 'INFO', text: 'remote main code · AIR + Toyota · 35 BigQuery source tables → 22 @Scheduled jobs → 22 MySQL aggregate tables → 4 Grafana dashboards'},
    {tag: 'lib', level: 'INFO', text: 'Artillery · search p99 7.5s · avg. 5 req/s · 300 total vusers · test date/server environment unknown'},
    {tag: 'lib', level: 'INFO', text: 'Artillery · search p99 93ms · avg. 100 req/s · 6,000 total vusers · test date/server environment unknown · no matched-load comparison'},
    {tag: 'lib', level: 'DEPLOY', text: 'hybrid app · Play Store + App Store releases per resume/portfolio · release dates/current listings unverified'},
];

const LEVEL_CLASS: Record<ILogLine['level'], string> = {
    INFO: 'log-info',
    WARN: 'log-warn',
    DEPLOY: 'log-deploy',
};

const LINE_INTERVAL_MS = 1100;
const RESTART_DELAY_MS = 2600;

const HeroConsole = () => {
    const [visibleCount, setVisibleCount] = useState(0);
    const bodyRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const delay = visibleCount === LOG_LINES.length ? RESTART_DELAY_MS : LINE_INTERVAL_MS;
        const timer = setTimeout(() => {
            setVisibleCount((count) => (count >= LOG_LINES.length ? 0 : count + 1));
        }, delay);
        return () => clearTimeout(timer);
    }, [visibleCount]);

    useEffect(() => {
        bodyRef.current?.scrollTo({top: bodyRef.current.scrollHeight});
    }, [visibleCount]);

    return (
        <div className="hero-console">
            <div className="hero-console-head">
                <span className="hero-console-dot" aria-hidden="true"></span>
                <span className="hero-console-title">hj ~ cat highlights.log</span>
                <span className="hero-console-uptime">2020 → now</span>
            </div>

            <div className="hero-console-body" ref={bodyRef}>
                {LOG_LINES.slice(0, visibleCount).map((line, index) => (
                    <p className="hero-console-line" key={index}>
                        <span className="log-tag">{line.tag}</span>
                        <span className={`log-level ${LEVEL_CLASS[line.level]}`}>{line.level}</span>
                        <span className="log-text">{line.text}</span>
                    </p>
                ))}
                <p className="hero-console-line">
                    <span className="hero-console-cursor" aria-hidden="true"></span>
                </p>
            </div>

            <div className="hero-console-metrics">
                <div>
                    <strong>3 → 1</strong>
                    <span>lib search programs to maintain · Jan–Feb 2021 project, per earlier portfolio</span>
                </div>
                <div>
                    <strong>42</strong>
                    <span>orda refunds · 2026-09-22 prod, round 1, 3 missions · all PG success; counts matched</span>
                </div>
                <div>
                    <strong>7 → 4</strong>
                    <span>orda stamp-book SQL/request · release 20261029 code tests · not measured latency</span>
                </div>
            </div>
        </div>
    );
};

export default HeroConsole;
