module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[project]/src/components/MotionSync.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MotionSync",
    ()=>MotionSync
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/client/store.ts [app-ssr] (ecmascript)");
"use client";
;
;
function MotionSync() {
    const [settings] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSettings"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        document.documentElement.dataset.motion = settings.motion;
    }, [
        settings.motion
    ]);
    return null;
}
}),
"[project]/src/lib/client/store.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_PROFILE",
    ()=>DEFAULT_PROFILE,
    "DEFAULT_SETTINGS",
    ()=>DEFAULT_SETTINGS,
    "api",
    ()=>api,
    "getClientId",
    ()=>getClientId,
    "useProfile",
    ()=>useProfile,
    "useSettings",
    ()=>useSettings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/game/rules.ts [app-ssr] (ecmascript)");
"use client";
;
;
const DEFAULT_PROFILE = {
    name: "Player",
    avatar: "S-gold"
};
const DEFAULT_SETTINGS = {
    motion: "full",
    aiSpeed: "normal",
    confirmPlay: false,
    difficulty: "medium",
    rules: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_RULES"]
};
const KEYS = {
    profile: "italy.profile",
    settings: "italy.settings",
    cid: "italy.clientId"
};
const EVT = "italy-store";
function read(key, fallback) {
    if ("TURBOPACK compile-time truthy", 1) return fallback;
    //TURBOPACK unreachable
    ;
}
function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent(EVT, {
        detail: key
    }));
}
function getClientId() {
    let id = localStorage.getItem(KEYS.cid);
    if (!id || !/^[a-zA-Z0-9-]{8,64}$/.test(id)) {
        id = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
        localStorage.setItem(KEYS.cid, id);
    }
    return id;
}
function useStored(key, fallback) {
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(fallback);
    const [loaded, setLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setValue(read(key, fallback));
        setLoaded(true);
        const h = (e)=>{
            if (e.detail === key) setValue(read(key, fallback));
        };
        window.addEventListener(EVT, h);
        return ()=>window.removeEventListener(EVT, h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        key
    ]);
    const set = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((v)=>write(key, v), [
        key
    ]);
    return [
        value,
        set,
        loaded
    ];
}
function useProfile() {
    return useStored(KEYS.profile, DEFAULT_PROFILE);
}
function useSettings() {
    const [s, set, loaded] = useStored(KEYS.settings, DEFAULT_SETTINGS);
    const merged = {
        ...DEFAULT_SETTINGS,
        ...s,
        rules: {
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_RULES"],
            ...s.rules ?? {}
        }
    };
    return [
        merged,
        set,
        loaded
    ];
}
async function api(path, init) {
    const res = await fetch(path, {
        ...init,
        method: init?.method ?? (init?.json !== undefined ? "POST" : "GET"),
        headers: {
            "content-type": "application/json",
            "x-client-id": getClientId(),
            ...init?.headers ?? {}
        },
        body: init?.json !== undefined ? JSON.stringify(init.json) : init?.body,
        cache: "no-store"
    });
    const data = await res.json().catch(()=>({}));
    if (!res.ok) throw new Error(data.error ?? `Request failed (${res.status})`);
    return data;
}
}),
"[project]/src/lib/game/rules.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEAL_PATTERN",
    ()=>DEAL_PATTERN,
    "DEFAULT_RULES",
    ()=>DEFAULT_RULES,
    "TOTAL_TRICKS",
    ()=>TOTAL_TRICKS,
    "normalizeRules",
    ()=>normalizeRules
]);
const DEFAULT_RULES = {
    targetScore: 42,
    minBidStage1: 7,
    minBidStage2: 10,
    minSingleHand: 10,
    singleHandBonus: 3,
    singleHandFailIncludesBonus: false,
    opponentTargetMode: "complement",
    opponentFixedTarget: 5,
    trumpCardMode: "reserve-return",
    firstLead: "left-of-dealer"
};
const TOTAL_TRICKS = 13;
const DEAL_PATTERN = [
    5,
    4,
    4
];
function normalizeRules(input) {
    const r = {
        ...DEFAULT_RULES,
        ...input ?? {}
    };
    return {
        ...DEFAULT_RULES,
        opponentTargetMode: r.opponentTargetMode === "fixed" ? "fixed" : "complement",
        trumpCardMode: r.trumpCardMode === "playable-indicator" ? "playable-indicator" : "reserve-return",
        firstLead: r.firstLead === "caller" ? "caller" : "left-of-dealer"
    };
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__18f8im_tibfth._.js.map