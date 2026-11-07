import type {ReactNode} from "react";
import type {LocalizedText} from "@Utils/i18n";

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
