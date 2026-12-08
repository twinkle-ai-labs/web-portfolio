import React from 'react';
import ReactDOM from 'react-dom/client';
import 'tippy.js/dist/tippy.css';
import '@Fonts/notokr/notokr.css'
import '@Fonts/default.css'
import '@Style/transition.css';
import '@Style/style.css';
import '@Style/dark.css';
import '@Style/mobile.css';
import reportWebVitals from './reportWebVitals';
import {Provider} from "react-redux";
import {store} from "@Store/index";

import RouteMetadata from "./components/RouteMetadata";

const MainApp = React.lazy(() => import("@Pages/main"));
const SpaceApp = React.lazy(() => import("@Pages/space"));
const ErrorApp = React.lazy(() => import("@Pages/error"));
const FilesApp = React.lazy(() => import("@Pages/files"));

import {createBrowserRouter, RouterProvider, useLocation,} from "react-router-dom";
import * as process from "process";
import GlobalModal from "@Components/modal/global";
import SpaceLoading from "@Pages/space/components/SpaceLoading";

const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
);
const Root = () => {
    return (
        <div className="app-loading-screen" role="status" aria-live="polite">
            <div className="app-loading-card">
                <span className="app-loading-mark">HJ</span>
                <div className="app-loading-body">
                    <span className="app-loading-text">Loading...</span>
                    <span className="app-loading-bar" aria-hidden="true">
                        <i/>
                    </span>
                </div>
            </div>
        </div>
    )
}

// Stand-in for the brief moment the Space page's own JS chunk is still downloading. It renders
// the exact same component the page itself uses, so the handoff between the two is invisible —
// the player perceives a single continuous loading screen rather than one loader replacing another.
const SpaceRoot = () => <SpaceLoading/>;

const GA_MEASUREMENT_ID = 'G-12M0W1PBET';

declare global {
    interface Window {
        gtag?: (...args: any[]) => void;
        /** 우리 계측의 핑 — template/index.html 이 단다 */
        __twinkleBeacon?: () => void;
    }
}

/**
 * 경로마다 우리 계측과 GA4 에 페이지뷰를 한 장씩 보낸다.
 *
 * 1. 첫 장도 여기서 보낸다 - `template/index.html` 의 config 가 `send_page_view: false` 다.
 * 2. GA4 에는 page_view 사건으로 보낸다 - config 를 다시 부르면 페이지뷰가 서지 않아 조회 수가 늘 0 이었다.
 * 3. 우리 계측은 gtag 가 없어도(차단돼도) 간다.
 */
const AnalyticsTracker = () => {
    const location = useLocation();

    React.useEffect(() => {
        window.__twinkleBeacon?.();
        window.gtag?.('event', 'page_view', {
            send_to: GA_MEASUREMENT_ID,
            page_location: window.location.href,
            page_path: location.pathname + location.search + location.hash,
        });
    }, [location]);

    return null;
};

const AppShell = ({children, fallback = <Root/>}: { children: React.ReactNode, fallback?: React.ReactNode }) => {
    return (
        <React.Suspense fallback={fallback}>
            <RouteMetadata/>
            <AnalyticsTracker/>
            {children}
        </React.Suspense>
    );
};

const routes = [
    {
        path: "/",
        element: <AppShell><MainApp/></AppShell>,
    },
    {
        path: "space",
        element: <AppShell fallback={<SpaceRoot/>}><SpaceApp/></AppShell>,
    },
    {
        path: "files",
        element: <AppShell><FilesApp/></AppShell>,
    },
    {
        path: "*",
        element: <AppShell><ErrorApp/></AppShell>,
    },
]

const router = createBrowserRouter(routes, {
    basename: process.env.PUBLIC_URL,
    future: {
        v7_fetcherPersist: true,
    },
});
const app = (
    <React.StrictMode>
        <Provider store={store}>
            <RouterProvider router={router} fallbackElement={<Root/>}/>
            <GlobalModal/>
        </Provider>
    </React.StrictMode>
);

if (process.env.NODE_ENV === 'development') {
    import('./dev/root').then(({default: DevRoot}) => root.render(<DevRoot>{app}</DevRoot>));
} else {
    root.render(app);
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
