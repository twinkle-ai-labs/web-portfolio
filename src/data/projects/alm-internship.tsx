import {
    FaCodeBranch,
    FaImages,
    FaLightbulb,
    FaListCheck,
    FaRocket,
    FaUsers,
} from "react-icons/fa6";

import type {IProject} from "./types";

import AlmChangeRequestImg from '@Images/alm_internship_change_request.png';
import AlmPullRequestImg from '@Images/alm_internship_pull_request.png';
import AlmDashboardImg from '@Images/alm_internship_dashboard.png';

/* 근거: Internship 저장소 src/content(requirements · build · solutions · demo · lessons · company), Presentation 의 발표 셋 · 구축 문서 · 요구 명세, 포트폴리오 career.tsx 의 kic */
const almInternship: IProject = {
    id: 'alm-internship',
    title: {ko: '요구사항에 맞춘 ALM 시스템 구축', en: 'Building an ALM system to a requirements spec'},
    period: {ko: '2019.09 - 2019.12', en: '2019.09 - 2019.12'},
    role: {ko: 'Atlassian 솔루션 지원 인턴', en: 'Atlassian Solutions Support Intern'},
    summary: {
        ko: '인턴 최종 과제로 요구 명세 아홉 줄을 받아 Jira, Confluence, Bitbucket, Crowd를 엮은 ALM 시스템을 세우고, 역할별로 시연했습니다.',
        en: 'For my internship final project, I built an ALM system linking Jira, Confluence, Bitbucket and Crowd to a nine-line requirements spec, then demonstrated it role by role.',
    },
    metrics: [
        {
            value: '9',
            label: {
                ko: '요구 명세 줄 · 8줄은 설정으로 구현 · 평가 제외인 배포 실패 롤백 1줄은 구현하지 않음',
                en: 'Requirement lines · 8 met through configuration · the rollback-on-failure line, excluded from evaluation, was not built',
            },
        },
        {
            value: '5',
            label: {
                ko: '시연한 역할 · 최종 발표에서 계정을 바꿔 가며 변경 요청 하나를 배포 확인까지',
                en: 'Roles demonstrated · in the final presentation, one change request taken through to deployment confirmation by switching accounts',
            },
        },
        {
            value: '4',
            label: {
                ko: '연동한 Atlassian 제품 · Jira, Confluence, Bitbucket, Crowd',
                en: 'Atlassian products connected · Jira, Confluence, Bitbucket and Crowd',
            },
        },
        {
            value: '10',
            label: {
                ko: '맞춤 워크플로 상태 · 최종 발표의 워크플로 그림 기준',
                en: 'Custom workflow states · per the workflow diagram in the final presentation',
            },
        },
    ],
    impact: [
        {
            ko: '요구 명세 9줄 중 평가 제외 1줄을 뺀 8줄을 역할·워크플로·브랜치·다단 선택·대시보드로 구현',
            en: 'Met 8 of the 9 requirement lines, all but the one excluded from evaluation, through roles, a workflow, a branch model, a cascading select and a dashboard',
        },
        {
            ko: 'Crowd 계정 9개·그룹 5개로 역할마다 들어갈 제품을 나눔 · 현업 담당자에게는 Bitbucket을 열지 않음',
            en: 'Used 9 Crowd accounts in 5 groups to set which products each role could enter; business requesters had no Bitbucket access',
        },
        {
            ko: 'master 병합이 리뷰어 2명의 승인과 리뷰 Task 완료로만 열리게 브랜치 권한과 승인 조건 설정',
            en: 'Set branch permissions and approval conditions so that master opened only after both reviewers approved and every review task was resolved',
        },
        {
            ko: '변경 요청서의 칸마다 필수가 되는 단계를 정하고 ScriptRunner와 JSIncluder로 제어',
            en: 'Defined the stage at which each change request field became required, enforced with ScriptRunner and JSIncluder',
        },
        {
            ko: '최종 발표에서 역할 다섯의 순서로 변경 요청 하나를 정의서에서 배포 확인까지 시연',
            en: 'In the final presentation, took one change request from the requirements page to deployment confirmation in the order of the five roles',
        },
    ],
    story: {
        problem: {
            ko: '과제의 요구 명세가 그린 회사는 현업의 변경 요청을 관리하지 못해, 요청이 정확히 반영됐는지 추적하기 어려웠다.',
            en: 'In the scenario set by the spec, a company could not manage change requests from its business teams, so it was hard to track whether a request had been applied correctly.',
        },
        action: {
            ko: 'Jira를 중심으로 역할·워크플로·2단 브랜치·변경 요청서·다단 선택·대시보드를 세우고 네 제품을 한 흐름으로 이었다.',
            en: 'Centered on Jira, I set up roles, a workflow, a two-level branch model, a change request form, a cascading select and a dashboard, joining the four products into one flow.',
        },
        result: {
            ko: '최종 발표에서 역할 다섯의 순서로 변경 요청 하나를 배포 확인까지 시연했다. 평가 제외인 자동 롤백은 구현하지 않았고, 평가 결과는 남은 기록에 없다.',
            en: 'In the final presentation I took one change request through to deployment confirmation, role by role. The automatic rollback, excluded from evaluation, was not built, and the surviving records do not include the evaluation result.',
        },
    },
    stacks: ['Jira Software', 'Confluence', 'Bitbucket', 'Crowd', 'ScriptRunner', 'JSIncluder'],
    icon: <FaCodeBranch/>,
    chapters: [
        /* 근거: Internship 저장소 src/content/company.ts · assignment.ts · materials.ts, 요구 명세의 개발 환경 · 현 문제점 · 목표 */
        {
            id: 'overview',
            label: {ko: '개요', en: 'Overview'},
            title: {ko: '발표 세 번, 마지막은 ALM 시스템 구축', en: 'Three presentations, ending with an ALM system build'},
            icon: <FaRocket/>,
            lead: {
                ko: 'Atlassian 파트너사 KIC Consulting의 ALM 팀에서 인턴으로 일했습니다. 두 번의 발표로 제품과 관리자 기능을 익히고, 최종 과제로 요구 명세에 맞춘 ALM 시스템을 세워 시연했습니다.',
                en: 'I interned on the ALM team at KIC Consulting, an Atlassian partner. Two presentations covered the products and their admin functions; for the final project I built an ALM system to a requirements spec and demonstrated it.',
            },
            blocks: [
                {
                    kind: 'flow',
                    label: {ko: '세 번의 발표', en: 'Three presentations'},
                    steps: [
                        {
                            title: {ko: '1차 · Atlassian 제품 소개', en: 'First · Atlassian products'},
                            desc: {
                                ko: 'ALM과 DevOps, 그리고 Jira, Confluence, Bitbucket, Crowd가 저마다 맡는 일',
                                en: 'ALM and DevOps, and what Jira, Confluence, Bitbucket and Crowd each handle',
                            },
                        },
                        {
                            title: {ko: '2차 · 제품별 관리자 기능', en: 'Second · Admin functions by product'},
                            desc: {
                                ko: '제품마다의 관리자 기능과 권한, 그리고 ScriptRunner, JSIncluder, eazyBI, draw.io 같은 써드파티 앱',
                                en: 'Each product’s admin functions and permissions, plus third-party apps such as ScriptRunner, JSIncluder, eazyBI and draw.io',
                            },
                        },
                        {
                            title: {ko: '최종 · ALM 시스템 구축', en: 'Final · ALM system build'},
                            desc: {
                                ko: 'DEMO 프로젝트의 설정·워크플로·대시보드·역할, 그리고 역할별 시연',
                                en: 'Settings, workflow, dashboard and roles for the DEMO project, followed by a role-by-role demo',
                            },
                        },
                    ],
                },
                {
                    kind: 'bullets',
                    items: [
                        {
                            text: {ko: '최종 과제가 출발한 상황 · 요구 명세의 세 줄', en: 'Where the final project started · three lines from the spec'},
                            children: [
                                {
                                    ko: '지금: Java 기반 홈페이지를 운영하고, 쓰는 자동화 솔루션이 없다',
                                    en: 'Today: a Java-based website in operation, with no automation tools in use',
                                },
                                {
                                    ko: '문제: 현업의 변경 요청이 관리되지 않고, 요청이 정확히 반영됐는지 추적하기 어렵다',
                                    en: 'Problem: change requests from business teams go unmanaged, and it is hard to track whether they were applied correctly',
                                },
                                {
                                    ko: '목표: 요구사항 수집·분석 → 형상·변경 관리 → 빌드·배포 프로세스를 자동화 솔루션으로 세운다',
                                    en: 'Goal: use automation tools to set up a process running from requirements gathering and analysis, through configuration and change management, to build and deployment',
                                },
                            ],
                        },
                    ],
                },
            ],
            aside: [
                {
                    kind: 'note',
                    title: {ko: '확인 범위', en: 'Evidence limits'},
                    desc: {
                        ko: '발표 자료 세 벌, 구축 문서, 요구 명세, 시연 화면에 남은 것만 옮겼습니다. 회사의 상황은 과제의 요구 명세가 정한 것이고, 시스템은 시연용 환경에 세웠습니다. 운영에 쓰인 기록과 평가 결과는 남아 있지 않습니다.',
                        en: 'This page draws only on the three slide decks, the build document, the requirements spec and the demo screens. The company situation was set by the project spec, and the system ran in a demo environment. There is no record of production use or of the evaluation result.',
                    },
                },
            ],
        },
        /* 근거: Internship 저장소 src/content/requirements.ts, Presentation/2019_Final_Requirements.xlsx, 구축 문서의 요구 표 */
        {
            id: 'requirements',
            label: {ko: '요구 명세', en: 'Requirements'},
            title: {ko: '요구 명세 아홉 줄과 각 줄을 푼 자리', en: 'Nine requirement lines and where each was met'},
            icon: <FaListCheck/>,
            lead: {
                ko: '평가 기준으로 받은 요구 명세(2019 Final Requirements)는 아홉 줄이었습니다. 여덟 줄은 구축에서 푼 자리가 있고, 배포 실패 롤백 한 줄은 평가에서 제외됐습니다.',
                en: 'The requirements spec used for evaluation (2019 Final Requirements) had nine lines. Eight were met in the build; the line on rolling back a failed deployment was excluded from evaluation.',
            },
            blocks: [
                {
                    kind: 'bullets',
                    items: [
                        {
                            text: {ko: '1. 역할과 인원', en: '1. Roles and headcount'},
                            children: [
                                {
                                    ko: '현업 담당자 2, 유지보수 관리자 1, 유지보수 담당자 2, 리뷰 담당자 2, 배포 담당자 1',
                                    en: '2 business requesters, 1 maintenance manager, 2 maintenance developers, 2 reviewers, 1 deployer',
                                },
                                {ko: '푼 자리: Crowd 계정·그룹과 Jira 프로젝트 역할', en: 'Met by: Crowd accounts and groups, and Jira project roles'},
                            ],
                        },
                        {
                            text: {ko: '2. 변경 요청의 흐름', en: '2. Change request flow'},
                            children: [
                                {
                                    ko: '현업 담당자가 문서로 요청하면 유지보수 관리자가 분석해 담당자를 정하고, 담당자는 소스를 고친 뒤 리뷰를 요청한다',
                                    en: 'A business requester submits a written request; the maintenance manager analyzes it and assigns a developer, who changes the source and requests a review',
                                },
                                {
                                    ko: '바이너리를 배포 담당자에게 넘겨 운영에 반영하는 단계는 명세에서 제외됐다',
                                    en: 'Handing the binary to the deployer for release to production was excluded from the spec',
                                },
                                {ko: '푼 자리: 맞춤 워크플로', en: 'Met by: a custom workflow'},
                            ],
                        },
                        {
                            text: {ko: '3. 2단 브랜치', en: '3. Two-level branching'},
                            children: [
                                {
                                    ko: 'master(운영)와 이슈 브랜치의 2단. 유지보수 담당자는 master를 직접 고칠 수 없고, 리뷰 담당자의 통제로만 반영된다',
                                    en: 'master (production) and issue branches only. Maintenance developers cannot change master directly; changes reach it only under reviewer control',
                                },
                                {ko: '푼 자리: Bitbucket 브랜치 모델', en: 'Met by: the Bitbucket branching model'},
                            ],
                        },
                        {
                            text: {ko: '4. 리뷰어 두 명의 승인', en: '4. Approval from both reviewers'},
                            children: [
                                {
                                    ko: '두 리뷰 담당자가 모두 승인해야 master에 병합된다. 리뷰 결과는 Task로 남기고, 모든 Task가 끝나야 한다',
                                    en: 'Both reviewers must approve before a merge into master. Review findings are left as tasks, and every task must be resolved',
                                },
                                {
                                    ko: '푼 자리: Pull Request 승인 조건과 리뷰 Task(버그 확인·보안 취약점 확인)',
                                    en: 'Met by: pull request approval conditions and review tasks (bug check, security vulnerability check)',
                                },
                            ],
                        },
                        {
                            text: {ko: '5. 대·중·소 분류', en: '5. Three-level classification'},
                            children: [
                                {
                                    ko: '변경 요청서에서 변경 대상 솔루션을 고른다. 대분류를 고르면 그 아래 값만 남고, 소분류는 여럿 고를 수 있다',
                                    en: 'The change request form picks the target solution. Choosing a top-level category leaves only the values under it, and several bottom-level values can be chosen',
                                },
                                {
                                    ko: '푼 자리: Multi-Level Cascading Select와 Elements Connect',
                                    en: 'Met by: Multi-Level Cascading Select and Elements Connect',
                                },
                            ],
                        },
                        {
                            text: {ko: '6. 통합 대시보드', en: '6. Unified dashboard'},
                            children: [
                                {
                                    ko: '담당자별 변경 요청 할당, 기간별 commit, 변경 대상 솔루션별 변경 요청',
                                    en: 'Change requests assigned per person, commits over time, and change requests per target solution',
                                },
                                {ko: '푼 자리: DEMO 대시보드', en: 'Met by: the DEMO dashboard'},
                            ],
                        },
                        {
                            text: {ko: '7. 조회', en: '7. Queries'},
                            children: [
                                {
                                    ko: 'My ToDo List, 변경 대상 솔루션별 변경 요청 내역',
                                    en: 'My ToDo List, and change requests per target solution',
                                },
                                {ko: '푼 자리: 대시보드의 필터 가젯', en: 'Met by: filter gadgets on the dashboard'},
                            ],
                        },
                        {
                            text: {ko: '8. 배포 실패 롤백 · 평가 제외', en: '8. Rollback on failed deployment · excluded from evaluation'},
                            children: [
                                {
                                    ko: '배포가 실패하면 이전의 안정된 상태로 자동으로 돌아가는 롤백 절차',
                                    en: 'A procedure that automatically returns to the last stable state when a deployment fails',
                                },
                                {
                                    ko: '구축 문서에 롤백 절차는 없다. 워크플로의 배포 실패 전이는 이슈를 변경 작업중 상태로 되돌린다',
                                    en: 'The build document has no rollback procedure. The workflow’s Deployment Failed transition moves the issue back to the in-progress state',
                                },
                            ],
                        },
                        {
                            text: {ko: '9. 역할별 전이', en: '9. Transitions by role'},
                            children: [
                                {ko: '역할에 따라 전이(Transition)를 보이거나 숨긴다', en: 'Show or hide workflow transitions depending on role'},
                                {ko: '푼 자리: 워크플로', en: 'Met by: the workflow'},
                            ],
                        },
                    ],
                },
            ],
            aside: [
                {
                    kind: 'metrics',
                    label: {ko: '명세와 구축', en: 'Spec and build'},
                    items: [
                        {
                            value: '8 / 9',
                            label: {ko: '구축에서 푼 요구 명세 줄', en: 'Requirement lines met in the build'},
                            delta: {ko: '남은 1줄은 평가 제외', en: 'The remaining line was excluded from evaluation'},
                        },
                    ],
                },
                {
                    kind: 'note',
                    title: {ko: '서식과 필드 제어', en: 'Form and field control'},
                    desc: {
                        ko: '아홉 줄 밖에, 명세는 변경 요청서의 서식과 칸마다의 제약도 정했습니다. 필드 제어는 ScriptRunner와 JSIncluder를 둘 다 써서 만들라는 조건이었습니다.',
                        en: 'Beyond the nine lines, the spec also defined the change request form and the constraints on each field. Field control had to use both ScriptRunner and JSIncluder.',
                    },
                },
            ],
        },
        /* 근거: Internship 저장소 src/content/solutions.ts · build.ts · roles.ts · workflow.ts, 구축 문서, 최종 발표 */
        {
            id: 'build',
            label: {ko: '만든 것', en: 'What I built'},
            title: {ko: '변경 요청 하나가 네 제품을 지나는 길', en: 'The path one change request takes through four products'},
            icon: <FaCodeBranch/>,
            lead: {
                ko: '요구 명세를 Jira 중심의 한 흐름으로 옮겼습니다. 변경 요청은 Confluence의 정의서에서 시작해 Jira 이슈가 되고, Bitbucket에서 브랜치와 리뷰를 거쳐 Jira의 배포 확인으로 끝납니다. 네 단계의 계정은 Crowd 한 곳에서 관리합니다.',
                en: 'I turned the spec into one flow centered on Jira. A change request starts as a requirements page in Confluence, becomes a Jira issue, goes through a branch and review in Bitbucket, and ends with deployment confirmation back in Jira. Crowd manages the accounts for every step.',
            },
            blocks: [
                {
                    kind: 'flow',
                    label: {ko: '흐름', en: 'Flow'},
                    steps: [
                        {
                            title: {ko: 'Confluence · 요구사항 정의', en: 'Confluence · Defining the requirement'},
                            desc: {
                                ko: '현업 담당자가 요구사항 정의서 템플릿에 바꾸고 싶은 것을 적고 담당자를 태그한다. 요구사항 ID는 REQ-YYYYMM-일련번호',
                                en: 'A business requester fills in the requirements template with the change they want and tags the person in charge. Requirement IDs follow REQ-YYYYMM-serial',
                            },
                        },
                        {
                            title: {ko: 'Jira · 변경 요청과 워크플로', en: 'Jira · Change request and workflow'},
                            desc: {
                                ko: '정의서를 변경 요청서 이슈로 만들고, 할당 → 작업 → 리뷰 → 배포의 길을 걷게 한다',
                                en: 'The page becomes a Change Request issue that moves through assignment, work, review and deployment',
                            },
                        },
                        {
                            title: {ko: 'Bitbucket · 개발과 코드 리뷰', en: 'Bitbucket · Development and code review'},
                            desc: {
                                ko: '이슈마다 브랜치를 만들어 고치고, 리뷰어 두 명이 승인해야 master에 들어간다',
                                en: 'Each issue gets its own branch, and a change reaches master only after both reviewers approve',
                            },
                        },
                        {
                            title: {ko: 'Jira · 빌드와 배포 확인', en: 'Jira · Build and deployment check'},
                            desc: {
                                ko: '빌드를 확인하고, 배포가 성공하면 배포 확인, 실패하면 작업 단계로 되돌린다',
                                en: 'The build is checked; a successful deployment is confirmed, and a failed one sends the issue back to the work stage',
                            },
                        },
                    ],
                },
                {
                    kind: 'bullets',
                    items: [
                        {
                            text: {ko: '역할과 계정 · 요구 1', en: 'Roles and accounts · requirement 1'},
                            children: [
                                {
                                    ko: 'Crowd에 계정 9개: 역할 다섯의 계정 8개와 시스템 관리자 admin',
                                    en: '9 Crowd accounts: 8 for the five roles plus the admin account',
                                },
                                {
                                    ko: '역할마다 그룹(Reporters, Maintenancers, Developers, Reviewers, Deployers)을 두고, Jira 프로젝트 역할에 사람을 붙임',
                                    en: 'One group per role (Reporters, Maintenancers, Developers, Reviewers, Deployers), with people mapped to Jira project roles',
                                },
                                {
                                    ko: 'Bitbucket 사용자 그룹에서는 Reporters를 뺌. 소스에 손댈 일이 없는 현업 담당자에게 저장소를 열지 않았다',
                                    en: 'Reporters were left out of the Bitbucket user group, so business requesters, who had no reason to touch source code, had no repository access',
                                },
                            ],
                        },
                        {
                            text: {ko: '워크플로 · 요구 2·9', en: 'Workflow · requirements 2 and 9'},
                            children: [
                                {
                                    ko: '상태 10개의 맞춤 워크플로(DEMO Workflow). 요청 유형이 단순 문의면 답변으로 끝나고, 나머지는 할당 → 작업 → 리뷰 → 배포를 지난다',
                                    en: 'A custom workflow (DEMO Workflow) with 10 states. A simple inquiry ends with an answer; every other request type goes through assignment, work, review and deployment',
                                },
                                {
                                    ko: '되돌아가는 길: 담당자 재할당 요청은 첫 상태로, 배포 실패는 변경 작업중 상태로',
                                    en: 'Paths back: a reassignment request returns to the first state, and a failed deployment returns to in-progress',
                                },
                                {
                                    ko: 'Bitbucket에서 이슈 브랜치를 만들면 변경 작업 시작 전이가 저절로 일어난다',
                                    en: 'Creating an issue branch in Bitbucket triggers the Start Change transition automatically',
                                },
                                {
                                    ko: '배포는 빌드 완료가 확인된 경우에만 할 수 있다',
                                    en: 'Deployment is allowed only after the build is confirmed complete',
                                },
                            ],
                        },
                        {
                            text: {ko: '브랜치와 리뷰 · 요구 3·4', en: 'Branches and review · requirements 3 and 4'},
                            children: [
                                {
                                    ko: 'Bitbucket 브랜치 모델을 master(운영)와 이슈 브랜치의 2단으로 줄임. 유지보수 담당자는 master에 직접 올릴 수 없다',
                                    en: 'Reduced the Bitbucket branching model to two levels, master (production) and issue branches. Maintenance developers cannot push to master directly',
                                },
                                {
                                    ko: '리뷰어 두 명이 모두 승인하고 리뷰 Task가 모두 끝나야 병합된다',
                                    en: 'A merge requires approval from both reviewers and every review task resolved',
                                },
                            ],
                        },
                        {
                            text: {ko: '변경 요청서', en: 'Change request form'},
                            children: [
                                {
                                    ko: '요구 명세의 변경요청서 서식을 Jira 화면 DEMO: Change Request로 옮김',
                                    en: 'Rebuilt the spec’s change request form as the Jira screen DEMO: Change Request',
                                },
                                {
                                    ko: '칸마다 필수가 되는 때를 정함: 개발 소요 공수는 리뷰 요청 때, 검토 의견은 리뷰 완료 때 필수이고 그 밖에는 읽기 전용',
                                    en: 'Each field has a stage at which it becomes required: development effort at review request, review comments at review completion, read-only otherwise',
                                },
                                {
                                    ko: '총 공수는 개발 소요 공수와 검토 공수의 합으로 자동 계산',
                                    en: 'Total effort is calculated automatically as development effort plus review effort',
                                },
                                {
                                    ko: '필드 제어는 명세가 정한 대로 ScriptRunner와 JSIncluder를 함께 씀',
                                    en: 'Field control used both ScriptRunner and JSIncluder, as the spec required',
                                },
                            ],
                        },
                        {
                            text: {ko: '다단 선택 · 요구 5', en: 'Cascading select · requirement 5'},
                            children: [
                                {
                                    ko: '벤더 → 기능 구분 → 제품명. 벤더를 고르면 그 아래 값만 남고, 제품명은 여럿 고를 수 있다',
                                    en: 'Vendor → function → product. Picking a vendor leaves only the values under it, and several products can be selected',
                                },
                                {
                                    ko: 'Multi-Level Cascading Select로 다단 선택 필드를 만들고, Elements Connect로 새 사용자 정의 필드를 붙임',
                                    en: 'Built the multi-level field with Multi-Level Cascading Select and added a new custom field with Elements Connect',
                                },
                            ],
                        },
                        {
                            text: {ko: '대시보드 · 요구 6·7', en: 'Dashboard · requirements 6 and 7'},
                            children: [
                                {
                                    ko: '솔루션별 변경 요청, 담당자별 할당, 날짜별 commit과 Pull Request를 한 화면에 모음',
                                    en: 'Brought change requests per solution, assignments per person, and commits and pull requests by date onto one screen',
                                },
                                {
                                    ko: '조회는 My ToDo List와 나에게 할당된 이슈 필터로',
                                    en: 'Queries covered by the My ToDo List and Assigned to Me filters',
                                },
                            ],
                        },
                    ],
                },
            ],
            aside: [
                {
                    kind: 'note',
                    title: {ko: '더한 앱', en: 'Add-on apps'},
                    desc: {
                        ko: '기본 기능으로 닿지 않는 자리에 써드파티 앱을 더했습니다. 필드 제어에는 ScriptRunner와 JSIncluder, 다단 선택에는 Multi-Level Cascading Select와 Elements Connect를 썼습니다.',
                        en: 'Where built-in features fell short, I added third-party apps: ScriptRunner and JSIncluder for field control, and Multi-Level Cascading Select and Elements Connect for the cascading select.',
                    },
                },
            ],
        },
        /* 근거: Internship 저장소 public/shots 의 시연 화면 세 장, src/content/site.ts 의 대시보드 설명 */
        {
            id: 'screens',
            label: {ko: '시연 화면', en: 'Demo screens'},
            title: {ko: '시연 환경의 DEMO 프로젝트', en: 'The DEMO project in the demo environment'},
            icon: <FaImages/>,
            lead: {
                ko: '최종 시연 때의 화면입니다. 2019년 12월의 Jira와 Bitbucket입니다.',
                en: 'Screens from the time of the final demo: Jira and Bitbucket in December 2019.',
            },
            blocks: [
                {
                    kind: 'media',
                    media: {
                        src: AlmChangeRequestImg,
                        alt: {
                            ko: 'Jira의 변경 요청서 이슈 화면. 변경 요청서 탭에 요청번호 CH-11, 요청유형 기능변경, 개발 소요 공수와 총 공수가 보인다',
                            en: 'Jira change request issue screen showing request number CH-11, request type Feature Change, development effort and total effort on the Change Request tab',
                        },
                        caption: {
                            ko: 'Jira 변경 요청서 DEMO-11 · 상태 리뷰 요청됨 · 검토자 두 명 지정, 브랜치 하나 연결',
                            en: 'Jira change request DEMO-11 · status Review Requested · two reviewers named, one branch linked',
                        },
                        frame: 'light',
                        size: 'full',
                    },
                },
                {
                    kind: 'media',
                    media: {
                        src: AlmPullRequestImg,
                        alt: {
                            ko: 'Bitbucket의 Pull Request 화면. issue 브랜치에서 master로 가는 DEMO-6, reviewer 1과 reviewer 2의 승인, All tasks resolved가 보인다',
                            en: 'Bitbucket pull request screen for DEMO-6 from an issue branch to master, showing approvals from reviewer 1 and reviewer 2 and All tasks resolved',
                        },
                        caption: {
                            ko: 'Bitbucket Pull Request DEMO-6 · 리뷰어 2명 승인, 모든 Task 완료 · 충돌을 풀어야 병합할 수 있는 상태',
                            en: 'Bitbucket pull request DEMO-6 · approved by both reviewers, all tasks resolved · conflicts still to resolve before it can merge',
                        },
                        frame: 'light',
                        size: 'full',
                    },
                },
                {
                    kind: 'media',
                    media: {
                        src: AlmDashboardImg,
                        alt: {
                            ko: 'Jira 대시보드 화면. 솔루션별 변경 요청 원형 차트, Pull Request 현황 표, 날짜별 commit 선 차트, My ToDo List와 나에게 할당된 이슈 목록이 보인다',
                            en: 'Jira dashboard with a pie chart of change requests per solution, a pull request table, a line chart of commits by date, and the My ToDo List and Assigned to Me lists',
                        },
                        caption: {
                            ko: 'DEMO 대시보드 · Jira Software 8.5 · 위의 이슈 통계 가젯 둘은 이 화면에서 데이터가 없다',
                            en: 'DEMO dashboard · Jira Software 8.5 · the two issue-statistics gadgets at the top show no data in this capture',
                        },
                        frame: 'light',
                        size: 'full',
                    },
                },
            ],
        },
        /* 근거: Internship 저장소 src/content/demo.ts, 최종 발표의 역할별 시연, 구축 문서의 Flow Description */
        {
            id: 'demo',
            label: {ko: '역할별 시연', en: 'Role demo'},
            title: {ko: '계정을 바꿔 가며 변경 요청 하나를 끝까지', en: 'One change request, start to finish, switching accounts'},
            icon: <FaUsers/>,
            lead: {
                ko: '최종 발표에서 시연한 순서입니다. 역할마다 계정을 바꿔 가며 현업 담당자의 정의서에서 배포 확인까지 변경 요청 하나를 옮겼습니다.',
                en: 'The order of the final presentation’s demo. Switching accounts for each role, I carried one change request from the business requester’s page to deployment confirmation.',
            },
            blocks: [
                {
                    kind: 'flow',
                    label: {ko: '다섯 걸음', en: 'Five steps'},
                    steps: [
                        {
                            title: {ko: '현업 담당자 · Confluence', en: 'Business requester · Confluence'},
                            desc: {
                                ko: '요구사항 정의서 템플릿으로 요청을 적고, 이해관계자 칸에 담당자를 태그한다',
                                en: 'Writes the request with the requirements template and tags the person in charge in the stakeholders field',
                            },
                        },
                        {
                            title: {ko: '유지보수 관리자 · Jira', en: 'Maintenance manager · Jira'},
                            desc: {
                                ko: '알림으로 받은 정의서를 분석해 변경 요청서 이슈를 만들고, 담당자 할당 전이로 개발 담당자를 지정한다',
                                en: 'Reviews the page from the notification, creates a Change Request issue and names a developer through the Assign transition',
                            },
                        },
                        {
                            title: {ko: '유지보수 담당자 · Bitbucket', en: 'Maintenance developer · Bitbucket'},
                            desc: {
                                ko: 'My ToDo List에서 이슈를 골라 이슈 브랜치를 만든다. 이때 이슈가 변경 작업중으로 넘어간다. 고친 뒤 Pull Request를 열어 리뷰를 요청한다',
                                en: 'Picks the issue from My ToDo List and creates an issue branch, which moves the issue to in-progress. After the fix, opens a pull request and requests a review',
                            },
                        },
                        {
                            title: {ko: '리뷰 담당자 · Bitbucket·Jira', en: 'Reviewer · Bitbucket and Jira'},
                            desc: {
                                ko: 'Pull Request를 검토해 결과를 Task로 남긴다. 개발 담당자가 Task를 끝내고 두 리뷰어가 모두 승인하면, 충돌을 푼 뒤 master에 병합된다. Jira에 검토 시간·날짜·의견을 적고 리뷰를 완료한다',
                                en: 'Reviews the pull request and leaves findings as tasks. Once the developer resolves the tasks and both reviewers approve, conflicts are resolved and the change is merged into master. The reviewer logs review time, date and comments in Jira and completes the review',
                            },
                        },
                        {
                            title: {ko: '빌드·배포 담당자 · Jira', en: 'Deployer · Jira'},
                            desc: {
                                ko: '배포 요청을 받아 빌드하고 상태를 갱신한다. 배포가 성공하면 배포 확인, 실패하면 배포 실패로 이슈를 작업 단계로 되돌린다',
                                en: 'Builds on a deployment request and updates the status. A successful deployment is confirmed; a failure sends the issue back to the work stage',
                            },
                        },
                    ],
                },
            ],
            aside: [
                {
                    kind: 'note',
                    title: {ko: '시연의 대상', en: 'What the demo changed'},
                    desc: {
                        ko: '시연을 위해 리눅스에 올린 데모 사이트였습니다. 요청은 이랬습니다: 제품 설명은 있지만 사진이 없어 어떤 모습인지 알기 어렵다, 제품마다 사진을 붙여 달라.',
                        en: 'A demo site hosted on Linux for the presentation. The request read: the products are described but have no photos, so it is hard to tell what they look like; please add a photo for each product.',
                    },
                },
            ],
        },
        /* 근거: Internship 저장소 src/content/lessons.ts */
        {
            id: 'lessons',
            label: {ko: '배운 것', en: 'Lessons'},
            title: {ko: '배운 것 여덟', en: 'Eight lessons'},
            icon: <FaLightbulb/>,
            lead: {
                ko: '최종 과제를 하며 익힌 것입니다. 발표·구축 문서·요구 명세·시연 화면이 보여 주는 것만 적었습니다.',
                en: 'What I learned on the final project, limited to what the slides, build document, spec and demo screens show.',
            },
            blocks: [
                {
                    kind: 'bullets',
                    items: [
                        {
                            text: {ko: '요구 한 줄은 여러 곳의 설정으로 흩어진다', en: 'One requirement line spreads across many settings'},
                            children: [
                                {
                                    ko: '리뷰어 둘이 모두 승인해야 병합한다는 한 줄이 Bitbucket 브랜치 모델, Pull Request 승인 조건, 리뷰 Task, Jira의 리뷰 완료 전이로 나뉘어 들어갔다. 줄마다 어디로 흩어졌는지 따라가 두어야 빠뜨린 것이 보인다',
                                    en: 'The one line requiring both reviewers’ approval before a merge ended up split across the Bitbucket branching model, pull request approval conditions, review tasks and the Review Done transition in Jira. Tracing where each line went is how gaps show up',
                                },
                            ],
                        },
                        {
                            text: {ko: '권한은 사람이 아니라 역할에 준다', en: 'Grant permissions to roles, not people'},
                            children: [
                                {
                                    ko: '계정 아홉을 하나씩 만지지 않고 Crowd 그룹으로 역할을 묶어 제품마다 들어갈 곳을 정했다. 소스에 손댈 일이 없는 현업 담당자에게는 Bitbucket을 열지 않았다',
                                    en: 'Rather than adjusting nine accounts one by one, I grouped roles in Crowd and set which products each group could enter. Business requesters, who had no reason to touch source code, got no Bitbucket access',
                                },
                            ],
                        },
                        {
                            text: {ko: '흐름을 먼저 그리고, 도구는 그다음에 맞춘다', en: 'Draw the flow first, then fit the tools'},
                            children: [
                                {
                                    ko: '현업 → 관리자 → 담당자 → 리뷰 → 배포라는 일의 순서를 먼저 상태와 전이로 그렸다. 곧게 가는 길만으로는 실제 일이 담기지 않아, 단순 문의처럼 갈라지는 길과 담당자 재할당 요청·배포 실패처럼 되돌아가는 길을 더했다',
                                    en: 'I first drew the order of work (requester, manager, developer, review, deployment) as states and transitions. A straight path could not hold the real work, so I added a branch for simple inquiries and paths back for reassignment requests and failed deployments',
                                },
                            ],
                        },
                        {
                            text: {ko: '약속은 도구가 지키게 한다', en: 'Let the tools enforce the rules'},
                            children: [
                                {
                                    ko: 'master에 직접 올리지 않는다, 두 명이 승인해야 병합한다는 약속을 말로 정해 두지 않고 브랜치 권한과 승인 조건으로 막았다. 리뷰 결과도 끝내야 하는 Task로 남게 했다',
                                    en: 'Instead of relying on an agreement that no one pushes to master and that merges need two approvals, I enforced both with branch permissions and approval conditions. Review findings, too, became tasks that had to be resolved',
                                },
                            ],
                        },
                        {
                            text: {ko: '서식은 단계마다 다르게 묻는다', en: 'A form asks different things at each stage'},
                            children: [
                                {
                                    ko: '개발 소요 공수는 리뷰 요청 때, 검토 의견은 리뷰 완료 때 필수가 되고 그 밖에는 읽기 전용이다. 총 공수는 사람이 적지 않고 계산된다. 칸마다 언제 필수인지를 정하는 것이 서식 설계였고, 그 검사는 ScriptRunner와 JSIncluder가 맡았다',
                                    en: 'Development effort becomes required at review request and review comments at review completion; otherwise both are read-only. Total effort is calculated, not typed. Deciding when each field is required was the form design, and ScriptRunner and JSIncluder ran the checks',
                                },
                            ],
                        },
                        {
                            text: {ko: '기본 기능이 모자라면 확장으로 메운다', en: 'Fill gaps in built-in features with extensions'},
                            children: [
                                {
                                    ko: '대분류를 고르면 그 아래 값만 남는 선택은 Jira의 기본 선택 필드로 풀리지 않았다. Multi-Level Cascading Select로 다단 선택을 만들고, Elements Connect로 새 사용자 정의 필드를 붙였다',
                                    en: 'A select where choosing a top-level category leaves only the values under it could not be built with Jira’s standard select field. I built it with Multi-Level Cascading Select and added a new custom field with Elements Connect',
                                },
                            ],
                        },
                        {
                            text: {ko: '추적은 눈에 보여야 추적이다', en: 'Tracking has to be visible'},
                            children: [
                                {
                                    ko: '출발점의 문제가 어디까지 반영됐는지 모른다는 것이었으니, 솔루션별 요청, 담당자별 할당, 날짜별 commit과 Pull Request를 대시보드 하나에 모았다. 이슈의 REST 응답에도 Pull Request 수와 병합 상태가 담겨 오는 것을 확인했다',
                                    en: 'The starting problem was not knowing how far a request had been applied, so I brought requests per solution, assignments per person, and commits and pull requests by date onto one dashboard. I also confirmed that an issue’s REST response carries its pull request count and merge status',
                                },
                            ],
                        },
                        {
                            text: {ko: '시연은 쓰는 사람의 눈으로 짠다', en: 'Plan a demo from the user’s side'},
                            children: [
                                {
                                    ko: '최종 발표를 기능 목록이 아니라 역할의 순서로 짜, 계정을 바꿔 가며 변경 요청 하나를 정의서에서 배포 확인까지 옮겼다',
                                    en: 'I organized the final presentation by the order of roles rather than by features, switching accounts to carry one change request from the requirements page to deployment confirmation',
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
};

export default almInternship;
