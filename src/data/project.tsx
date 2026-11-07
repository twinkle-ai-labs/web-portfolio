import type {IProject} from "./projects/types";
import orda from "./projects/orda";
import navigationStatistics from "./projects/navigation-statistics";
import smartLibrary from "./projects/smart-library";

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
    smartLibrary,
];

export default projects;
