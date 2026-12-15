module.exports = [
"[project]/src/app/single/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SinglePlayerPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/cards.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$game$2f$GameTable$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/game/GameTable.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$ai$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/game/ai.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/game/engine.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/game/rules.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/client/store.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
const SAVE_KEY = "italy.sp.game";
const AI_SEATS = [
    {
        name: "Marco",
        avatar: "S-ivory",
        isBot: true,
        connected: true
    },
    {
        name: "Giulia",
        avatar: "H-ruby",
        isBot: true,
        connected: true
    },
    {
        name: "Luca",
        avatar: "C-emerald",
        isBot: true,
        connected: true
    }
];
const SPEED = {
    slow: 1500,
    normal: 950,
    fast: 450
};
function SinglePlayerPage() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [profile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useProfile"])();
    const [settings, setSettings, loaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSettings"])();
    const [game, setGame] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [saved, setSaved] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [difficulty, setDifficulty] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            const raw = localStorage.getItem(SAVE_KEY);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            if (raw) setSaved(JSON.parse(raw));
        } catch  {
            localStorage.removeItem(SAVE_KEY);
        }
    }, []);
    const diff = difficulty ?? settings.difficulty;
    const start = ()=>{
        setSettings({
            ...settings,
            difficulty: diff
        });
        const state = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createGame"])([
            profile.name || "You",
            AI_SEATS[0].name,
            AI_SEATS[1].name,
            AI_SEATS[2].name
        ], (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["normalizeRules"])(settings.rules));
        setGame({
            state,
            difficulty: diff
        });
    };
    // persist
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!game) return;
        if (game.state.phase === "gameOver" && game.recorded) localStorage.removeItem(SAVE_KEY);
        else localStorage.setItem(SAVE_KEY, JSON.stringify(game));
    }, [
        game
    ]);
    // AI + timed transitions
    const gameRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(game);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        gameRef.current = game;
    }, [
        game
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!game) return;
        const st = game.state;
        let timer;
        const fastMotion = settings.motion !== "full";
        if (st.phase === "play" && st.trick.winner !== null) {
            timer = setTimeout(()=>{
                setGame((g)=>g && g.state.seq === st.seq ? {
                        ...g,
                        state: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["applyAction"])(g.state, null, {
                            type: "collect"
                        })
                    } : g);
            }, fastMotion ? 900 : 1500);
        } else if (st.phase === "gameOver" && !game.recorded) {
            const won = st.winner === 0;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$client$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["api"])("/api/history", {
                json: {
                    difficulty: game.difficulty,
                    won,
                    teamScore: st.scores[0],
                    oppScore: st.scores[1],
                    rounds: st.round,
                    partner: st.names[2]
                }
            }).catch(()=>undefined);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setGame({
                ...game,
                recorded: true
            });
        } else {
            const actor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getActor"])(st);
            if (actor !== null && actor !== 0) {
                const delay = SPEED[settings.aiSpeed] * (st.phase === "play" ? 1 : 1.15) + Math.random() * 250;
                timer = setTimeout(()=>{
                    const cur = gameRef.current;
                    if (!cur || cur.state.seq !== st.seq) return;
                    const a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$ai$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["aiDecide"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getView"])(cur.state, actor), cur.difficulty);
                    if (!a) return;
                    try {
                        const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["applyAction"])(cur.state, actor, a);
                        setGame({
                            ...cur,
                            state: next
                        });
                    } catch (e) {
                        console.error("AI action rejected", e);
                    }
                }, delay);
            }
        }
        return ()=>clearTimeout(timer);
    }, [
        game,
        settings.aiSpeed,
        settings.motion
    ]);
    const onAction = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (a)=>{
        const cur = gameRef.current;
        if (!cur) return;
        const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["applyAction"])(cur.state, a.type === "nextRound" ? null : 0, a); // throws GameError on illegal move
        setGame({
            ...cur,
            state: next
        });
    }, []);
    if (game) {
        const seats = [
            {
                name: game.state.names[0],
                avatar: profile.avatar,
                isBot: false,
                connected: true
            },
            ...AI_SEATS
        ];
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$game$2f$GameTable$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GameTable"], {
            view: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getView"])(game.state, 0),
            seats: seats,
            onAction: onAction,
            confirmPlay: settings.confirmPlay,
            mode: "single",
            subtitle: `Round ${game.state.round} · ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$ai$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DIFFICULTY_INFO"][game.difficulty].label}`,
            onExit: ()=>{
                if (game.state.phase === "gameOver" || confirm("Leave the table? Your game is saved and can be resumed.")) router.push("/");
            },
            onPlayAgain: ()=>{
                localStorage.removeItem(SAVE_KEY);
                setSaved(null);
                setGame(null);
            },
            playAgainLabel: "New match"
        }, void 0, false, {
            fileName: "[project]/src/app/single/page.tsx",
            lineNumber: 113,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative min-h-dvh overflow-x-hidden bg-ink",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-cover bg-center opacity-25",
                style: {
                    backgroundImage: "url(/images/hero.jpg)"
                }
            }, void 0, false, {
                fileName: "[project]/src/app/single/page.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/85 to-ink"
            }, void 0, false, {
                fileName: "[project]/src/app/single/page.tsx",
                lineNumber: 136,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative mx-auto max-w-4xl px-4 py-6 sm:px-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                className: "btn-ghost rounded-full px-4 py-2 text-sm",
                                children: "← Menu"
                            }, void 0, false, {
                                fileName: "[project]/src/app/single/page.tsx",
                                lineNumber: 139,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-display text-xl tracking-[0.35em] text-gold",
                                children: "ITALY"
                            }, void 0, false, {
                                fileName: "[project]/src/app/single/page.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-[82px]"
                            }, void 0, false, {
                                fileName: "[project]/src/app/single/page.tsx",
                                lineNumber: 143,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/single/page.tsx",
                        lineNumber: 138,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-8 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "eyebrow text-gold",
                                children: "Single Player"
                            }, void 0, false, {
                                fileName: "[project]/src/app/single/page.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "mt-1 font-serif text-4xl font-semibold sm:text-5xl",
                                children: "Take your seat"
                            }, void 0, false, {
                                fileName: "[project]/src/app/single/page.tsx",
                                lineNumber: 148,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mx-auto mt-2 max-w-lg text-sm text-mist",
                                children: "You and Giulia (Team A) face Marco and Luca (Team B). First team to 42 points wins."
                            }, void 0, false, {
                                fileName: "[project]/src/app/single/page.tsx",
                                lineNumber: 149,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/single/page.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    saved && saved.state.phase !== "gameOver" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "panel anim-fade-up mx-auto mt-6 flex max-w-xl flex-col items-center gap-3 rounded-2xl p-4 sm:flex-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 text-center sm:text-left",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "eyebrow text-gold",
                                        children: "Match in progress"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/single/page.tsx",
                                        lineNumber: 155,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "font-serif text-lg",
                                        children: [
                                            "Round ",
                                            saved.state.round,
                                            " · ",
                                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$ai$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DIFFICULTY_INFO"][saved.difficulty].label,
                                            " · ",
                                            saved.state.scores[0],
                                            " – ",
                                            saved.state.scores[1]
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/single/page.tsx",
                                        lineNumber: 156,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/single/page.tsx",
                                lineNumber: 154,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setGame(saved),
                                className: "btn-gold rounded-xl px-6 py-3 text-sm font-bold uppercase tracking-[0.15em]",
                                children: "Resume"
                            }, void 0, false, {
                                fileName: "[project]/src/app/single/page.tsx",
                                lineNumber: 160,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/single/page.tsx",
                        lineNumber: 153,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-8 grid gap-3 sm:grid-cols-2",
                        children: Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$ai$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DIFFICULTY_INFO"]).map((d, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setDifficulty(d),
                                className: `panel group rounded-2xl p-5 text-left transition ${diff === d ? "!border-gold shadow-[0_0_0_3px_rgba(214,180,106,.15)]" : "hover:!border-gold/40"}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-display text-lg tracking-[0.15em]",
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$ai$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DIFFICULTY_INFO"][d].label
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/single/page.tsx",
                                                lineNumber: 174,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "flex gap-1",
                                                children: [
                                                    0,
                                                    1,
                                                    2,
                                                    3
                                                ].map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: `h-1.5 w-4 rounded-full ${k <= i ? "bg-gold" : "bg-ivory/15"}`
                                                    }, k, false, {
                                                        fileName: "[project]/src/app/single/page.tsx",
                                                        lineNumber: 177,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/single/page.tsx",
                                                lineNumber: 175,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/single/page.tsx",
                                        lineNumber: 173,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-2 text-sm text-mist",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$ai$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DIFFICULTY_INFO"][d].blurb
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/single/page.tsx",
                                        lineNumber: 181,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, d, true, {
                                fileName: "[project]/src/app/single/page.tsx",
                                lineNumber: 168,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/single/page.tsx",
                        lineNumber: 166,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "panel mx-auto mt-6 flex max-w-xl items-center justify-center gap-4 rounded-2xl p-4",
                        children: [
                            {
                                name: profile.name,
                                avatar: profile.avatar,
                                t: "A"
                            },
                            {
                                ...AI_SEATS[1],
                                t: "A"
                            },
                            {
                                ...AI_SEATS[0],
                                t: "B"
                            },
                            {
                                ...AI_SEATS[2],
                                t: "B"
                            }
                        ].map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Avatar"], {
                                        avatar: p.avatar,
                                        size: 42,
                                        className: "mx-auto"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/single/page.tsx",
                                        lineNumber: 189,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-1 max-w-[70px] truncate text-xs",
                                        children: p.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/single/page.tsx",
                                        lineNumber: 190,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `text-[10px] ${p.t === "A" ? "text-gold" : "text-mist"}`,
                                        children: [
                                            "Team ",
                                            p.t
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/single/page.tsx",
                                        lineNumber: 191,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/src/app/single/page.tsx",
                                lineNumber: 188,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/single/page.tsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mx-auto mt-6 max-w-xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                disabled: !loaded,
                                onClick: start,
                                className: "btn-gold h-14 w-full rounded-2xl font-display text-lg font-bold tracking-[0.2em]",
                                children: saved && saved.state.phase !== "gameOver" ? "Start new match" : "Deal the cards"
                            }, void 0, false, {
                                fileName: "[project]/src/app/single/page.tsx",
                                lineNumber: 197,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 text-center text-xs text-mist",
                                children: [
                                    "Rule variants and AI speed can be changed in",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/settings",
                                        className: "text-gold underline-offset-4 hover:underline",
                                        children: "Settings"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/single/page.tsx",
                                        lineNumber: 202,
                                        columnNumber: 13
                                    }, this),
                                    "."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/single/page.tsx",
                                lineNumber: 200,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/single/page.tsx",
                        lineNumber: 196,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/single/page.tsx",
                lineNumber: 137,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/single/page.tsx",
        lineNumber: 134,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/HowToPlayContent.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HowToPlayContent",
    ()=>HowToPlayContent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/game/rules.ts [app-ssr] (ecmascript)");
;
;
function Section({ n, title, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "border-b border-ivory/10 py-4 last:border-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-baseline gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-display text-sm text-gold",
                        children: n
                    }, void 0, false, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 8,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-serif text-xl font-semibold",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 9,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/HowToPlayContent.tsx",
                lineNumber: 7,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 space-y-1.5 pl-7 text-sm leading-relaxed text-ivory/80",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/HowToPlayContent.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/HowToPlayContent.tsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
function HowToPlayContent({ compact = false }) {
    const r = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_RULES"];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: compact ? "text-sm" : "",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                n: "I",
                title: "Players & Teams",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Four players, two teams. ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                className: "text-gold",
                                children: "Team A"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HowToPlayContent.tsx",
                                lineNumber: 21,
                                columnNumber: 37
                            }, this),
                            ": seats 1 & 3. ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Team B"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HowToPlayContent.tsx",
                                lineNumber: 21,
                                columnNumber: 87
                            }, this),
                            ": seats 2 & 4. Partners sit opposite each other."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Standard 52-card deck. Ranking: A > K > Q > J > 10 > 9 … > 2."
                    }, void 0, false, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/HowToPlayContent.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                n: "II",
                title: "Three-stage deal & calling",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Stage 1 — 5 cards each."
                            }, void 0, false, {
                                fileName: "[project]/src/components/HowToPlayContent.tsx",
                                lineNumber: 25,
                                columnNumber: 12
                            }, this),
                            " Individual calling, minimum ",
                            r.minBidStage1,
                            ". Raise or PASS. If the first three players pass, the fourth player must call (PASS is disabled)."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "The Stage 1 winner chooses a ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                className: "text-gold",
                                children: "physical Trump card"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HowToPlayContent.tsx",
                                lineNumber: 26,
                                columnNumber: 41
                            }, this),
                            " from their hand (see below)."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Stage 2 — 4 more cards (9 each)."
                            }, void 0, false, {
                                fileName: "[project]/src/components/HowToPlayContent.tsx",
                                lineNumber: 27,
                                columnNumber: 12
                            }, this),
                            " Team calling, minimum ",
                            r.minBidStage2,
                            ". Either teammate may raise for their team; the other team may raise or PASS. When the opposing team has passed, the call is final. If the contract changes hands, the new caller chooses the Trump card and the old one returns to its owner."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Stage 3 — final 4 cards (13 each)."
                            }, void 0, false, {
                                fileName: "[project]/src/components/HowToPlayContent.tsx",
                                lineNumber: 28,
                                columnNumber: 12
                            }, this),
                            " Single Hand opportunity, minimum ",
                            r.minSingleHand,
                            ". Only the declarer's own tricks count. Success earns the call plus ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: [
                                    r.singleHandBonus,
                                    " bonus points"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/HowToPlayContent.tsx",
                                lineNumber: 28,
                                columnNumber: 177
                            }, this),
                            "."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/HowToPlayContent.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                n: "III",
                title: "The hidden Trump card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "The caller taps one card from their hand and presses ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "SET TRUMP"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HowToPlayContent.tsx",
                                lineNumber: 31,
                                columnNumber: 65
                            }, this),
                            ". It is placed face down in the Trump Area — its suit becomes Trump for the whole round, and nobody else can see it."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Trump is revealed the first time it is needed: when a player who cannot follow the leading suit presses ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "REVEAL TRUMP"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HowToPlayContent.tsx",
                                lineNumber: 32,
                                columnNumber: 116
                            }, this),
                            ". Before the reveal, no card has trump power."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "The indicator card is held in reserve: on reveal it returns to the caller's hand, so every player still plays exactly 13 cards over 13 tricks. (If the caller has no other card left, it is revealed automatically.)"
                    }, void 0, false, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/HowToPlayContent.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                n: "IV",
                title: "Playing tricks",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Follow the leading suit if you can. If you cannot, play any card — trumping is optional, and overtrumping is optional too."
                    }, void 0, false, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "The highest Trump wins the trick; otherwise the highest card of the leading suit wins. The trick winner leads next."
                    }, void 0, false, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/HowToPlayContent.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Section, {
                n: "V",
                title: "Scoring",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Callers who win at least their call score ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "+call"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HowToPlayContent.tsx",
                                lineNumber: 40,
                                columnNumber: 54
                            }, this),
                            "; otherwise ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "−call"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HowToPlayContent.tsx",
                                lineNumber: 40,
                                columnNumber: 78
                            }, this),
                            ". Example: a call of 8 → 8+ tricks = +8, fewer = −8."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Defenders must win at least ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "13 − call"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HowToPlayContent.tsx",
                                lineNumber: 41,
                                columnNumber: 40
                            }, this),
                            " tricks (5 against a call of 8): success = +that number, failure = −that number."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Single Hand success: call + ",
                            r.singleHandBonus,
                            ". First team to ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                className: "text-gold",
                                children: [
                                    r.targetScore,
                                    " points"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/HowToPlayContent.tsx",
                                lineNumber: 42,
                                columnNumber: 75
                            }, this),
                            " wins the match."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HowToPlayContent.tsx",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/HowToPlayContent.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/HowToPlayContent.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/cards.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AVATAR_TONES",
    ()=>AVATAR_TONES,
    "Avatar",
    ()=>Avatar,
    "CardBack",
    ()=>CardBack,
    "PlayingCard",
    ()=>PlayingCard,
    "SuitIcon",
    ()=>SuitIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/game/cards.ts [app-ssr] (ecmascript)");
;
;
function SuitIcon({ suit, className, style }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 100 100",
        className: className,
        style: style,
        "aria-hidden": true,
        fill: "currentColor",
        children: [
            suit === "H" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M50 90 C22 68 5 51 5 31 C5 16 16 6 29 6 C39 6 46 12 50 21 C54 12 61 6 71 6 C84 6 95 16 95 31 C95 51 78 68 50 90 Z"
            }, void 0, false, {
                fileName: "[project]/src/components/cards.tsx",
                lineNumber: 9,
                columnNumber: 9
            }, this),
            suit === "D" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M50 3 L86 50 L50 97 L14 50 Z"
            }, void 0, false, {
                fileName: "[project]/src/components/cards.tsx",
                lineNumber: 11,
                columnNumber: 24
            }, this),
            suit === "S" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M50 4 C40 22 6 38 6 61 C6 75 17 84 29 84 C38 84 44 80 47 75 C46 84 42 90 34 96 L66 96 C58 90 54 84 53 75 C56 80 62 84 71 84 C83 84 94 75 94 61 C94 38 60 22 50 4 Z"
            }, void 0, false, {
                fileName: "[project]/src/components/cards.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this),
            suit === "C" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "50",
                        cy: "28",
                        r: "20"
                    }, void 0, false, {
                        fileName: "[project]/src/components/cards.tsx",
                        lineNumber: 17,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "27",
                        cy: "58",
                        r: "20"
                    }, void 0, false, {
                        fileName: "[project]/src/components/cards.tsx",
                        lineNumber: 18,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "73",
                        cy: "58",
                        r: "20"
                    }, void 0, false, {
                        fileName: "[project]/src/components/cards.tsx",
                        lineNumber: 19,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M42 45 L58 45 L58 62 L42 62 Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/cards.tsx",
                        lineNumber: 20,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M46 58 C46 76 42 86 33 96 L67 96 C58 86 54 76 54 58 Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/cards.tsx",
                        lineNumber: 21,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/cards.tsx",
                lineNumber: 16,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/cards.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
/* Standard pip layouts: [x%, y%, flipped] */ const PIPS = {
    2: [
        [
            50,
            20
        ],
        [
            50,
            80,
            true
        ]
    ],
    3: [
        [
            50,
            20
        ],
        [
            50,
            50
        ],
        [
            50,
            80,
            true
        ]
    ],
    4: [
        [
            32,
            20
        ],
        [
            68,
            20
        ],
        [
            32,
            80,
            true
        ],
        [
            68,
            80,
            true
        ]
    ],
    5: [
        [
            32,
            20
        ],
        [
            68,
            20
        ],
        [
            50,
            50
        ],
        [
            32,
            80,
            true
        ],
        [
            68,
            80,
            true
        ]
    ],
    6: [
        [
            32,
            20
        ],
        [
            68,
            20
        ],
        [
            32,
            50
        ],
        [
            68,
            50
        ],
        [
            32,
            80,
            true
        ],
        [
            68,
            80,
            true
        ]
    ],
    7: [
        [
            32,
            20
        ],
        [
            68,
            20
        ],
        [
            50,
            35
        ],
        [
            32,
            50
        ],
        [
            68,
            50
        ],
        [
            32,
            80,
            true
        ],
        [
            68,
            80,
            true
        ]
    ],
    8: [
        [
            32,
            20
        ],
        [
            68,
            20
        ],
        [
            50,
            35
        ],
        [
            32,
            50
        ],
        [
            68,
            50
        ],
        [
            50,
            65,
            true
        ],
        [
            32,
            80,
            true
        ],
        [
            68,
            80,
            true
        ]
    ],
    9: [
        [
            32,
            19
        ],
        [
            68,
            19
        ],
        [
            32,
            39.5
        ],
        [
            68,
            39.5
        ],
        [
            50,
            50
        ],
        [
            32,
            60.5,
            true
        ],
        [
            68,
            60.5,
            true
        ],
        [
            32,
            81,
            true
        ],
        [
            68,
            81,
            true
        ]
    ],
    10: [
        [
            32,
            19
        ],
        [
            68,
            19
        ],
        [
            50,
            30
        ],
        [
            32,
            39.5
        ],
        [
            68,
            39.5
        ],
        [
            32,
            60.5,
            true
        ],
        [
            68,
            60.5,
            true
        ],
        [
            50,
            70,
            true
        ],
        [
            32,
            81,
            true
        ],
        [
            68,
            81,
            true
        ]
    ]
};
function Crown() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 40 16",
        className: "crown",
        fill: "currentColor",
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M2 14 L5 3 L13 10 L20 1 L27 10 L35 3 L38 14 Z"
        }, void 0, false, {
            fileName: "[project]/src/components/cards.tsx",
            lineNumber: 44,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/cards.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
function PlayingCard({ card, width, className = "", style }) {
    const red = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isRed"])(card.suit);
    const label = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rankLabel"])(card.rank);
    const st = {
        ...width !== undefined ? {
            "--cw": typeof width === "number" ? `${width}px` : width
        } : {},
        ...style
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `pcard ${red ? "red" : ""} ${className}`,
        style: st,
        "aria-label": `${label} of ${card.suit}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "idx tl",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/src/components/cards.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SuitIcon, {
                        suit: card.suit
                    }, void 0, false, {
                        fileName: "[project]/src/components/cards.tsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/cards.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "idx br",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/src/components/cards.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SuitIcon, {
                        suit: card.suit
                    }, void 0, false, {
                        fileName: "[project]/src/components/cards.tsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/cards.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            card.rank === 14 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SuitIcon, {
                    suit: card.suit,
                    className: "ace"
                }, void 0, false, {
                    fileName: "[project]/src/components/cards.tsx",
                    lineNumber: 75,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/cards.tsx",
                lineNumber: 74,
                columnNumber: 9
            }, this),
            card.rank >= 11 && card.rank <= 13 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "court",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Crown, {}, void 0, false, {
                        fileName: "[project]/src/components/cards.tsx",
                        lineNumber: 80,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "letter",
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/src/components/cards.tsx",
                        lineNumber: 81,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SuitIcon, {
                        suit: card.suit
                    }, void 0, false, {
                        fileName: "[project]/src/components/cards.tsx",
                        lineNumber: 82,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/cards.tsx",
                lineNumber: 79,
                columnNumber: 9
            }, this),
            card.rank <= 10 && PIPS[card.rank].map(([x, y, f], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SuitIcon, {
                    suit: card.suit,
                    className: `pip ${f ? "flip" : ""}`,
                    style: {
                        left: `${x}%`,
                        top: `${y}%`
                    }
                }, i, false, {
                    fileName: "[project]/src/components/cards.tsx",
                    lineNumber: 87,
                    columnNumber: 11
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/cards.tsx",
        lineNumber: 64,
        columnNumber: 5
    }, this);
}
function CardBack({ width, className = "", style }) {
    const st = {
        ...width !== undefined ? {
            "--cw": typeof width === "number" ? `${width}px` : width
        } : {},
        ...style
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `pcard back ${className}`,
        style: st,
        "aria-label": "Face-down card",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "medal",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "I"
            }, void 0, false, {
                fileName: "[project]/src/components/cards.tsx",
                lineNumber: 98,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/cards.tsx",
            lineNumber: 97,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/cards.tsx",
        lineNumber: 96,
        columnNumber: 5
    }, this);
}
const TONES = {
    gold: {
        bg: "linear-gradient(160deg,#2a2416,#14110a)",
        fg: "#D6B46A",
        ring: "rgba(214,180,106,.6)"
    },
    ivory: {
        bg: "linear-gradient(160deg,#2b2b29,#151514)",
        fg: "#F5F0E6",
        ring: "rgba(245,240,230,.45)"
    },
    ruby: {
        bg: "linear-gradient(160deg,#3a1518,#1c0a0c)",
        fg: "#E06A70",
        ring: "rgba(224,106,112,.5)"
    },
    emerald: {
        bg: "linear-gradient(160deg,#123d32,#0a2019)",
        fg: "#7FD1B0",
        ring: "rgba(127,209,176,.5)"
    },
    sapphire: {
        bg: "linear-gradient(160deg,#16243d,#0b121f)",
        fg: "#8FB3F0",
        ring: "rgba(143,179,240,.5)"
    },
    onyx: {
        bg: "linear-gradient(160deg,#1f252c,#0d1014)",
        fg: "#A6AFB8",
        ring: "rgba(166,175,184,.45)"
    }
};
const AVATAR_TONES = Object.keys(TONES);
function Avatar({ avatar, size = 44, className = "" }) {
    const [suit, tone] = (avatar || "S-gold").split("-");
    const t = TONES[tone] ?? TONES.gold;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `grid place-items-center rounded-full shrink-0 ${className}`,
        style: {
            width: size,
            height: size,
            background: t.bg,
            boxShadow: `inset 0 0 0 1px ${t.ring}, 0 4px 14px rgba(0,0,0,.45)`,
            color: t.fg
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SuitIcon, {
            suit: [
                "S",
                "H",
                "D",
                "C"
            ].includes(suit) ? suit : "S",
            style: {
                width: size * 0.46,
                height: size * 0.46
            }
        }, void 0, false, {
            fileName: "[project]/src/components/cards.tsx",
            lineNumber: 122,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/cards.tsx",
        lineNumber: 118,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/game/GameTable.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GameTable",
    ()=>GameTable,
    "LockIcon",
    ()=>LockIcon,
    "Modal",
    ()=>Modal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/cards.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HowToPlayContent$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/HowToPlayContent.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/game/cards.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$game$2f$useHandLayout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/game/useHandLayout.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
const POS = [
    "bottom",
    "left",
    "top",
    "right"
];
const teamOf = (s)=>s % 2;
const TEAM_LABEL = [
    "Team A",
    "Team B"
];
function GameTable(props) {
    const { view, seats, onAction, confirmPlay, mode } = props;
    const me = view.seat;
    const posOf = (s)=>POS[(s - me + 4) % 4];
    const seatAt = (p)=>(me + POS.indexOf(p)) % 4;
    const name = (s)=>seats[s]?.name ?? view.names[s];
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [localError, setLocalError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [drawer, setDrawer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [help, setHelp] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // reset selection when the phase / turn changes
    const phaseKey = `${view.phase}-${view.turn}-${view.trick.plays.length}-${view.round}`;
    const [lastKey, setLastKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(phaseKey);
    if (lastKey !== phaseKey) {
        setLastKey(phaseKey);
        setSelected(null);
    }
    const act = async (a)=>{
        if (busy) return;
        setBusy(true);
        setLocalError(null);
        try {
            await onAction(a);
        } catch (e) {
            setLocalError(e instanceof Error ? e.message : "Action failed");
        } finally{
            setBusy(false);
        }
    };
    const myTurn = view.turn === me;
    const legalPlays = new Set(view.legal.play?.cards ?? []);
    const selectingTrump = view.legal.selectTrump;
    const onCardClick = (c)=>{
        if (busy) return;
        if (selectingTrump) {
            setSelected((s)=>s === c.id ? null : c.id);
            return;
        }
        if (view.legal.play && legalPlays.has(c.id)) {
            if (confirmPlay && selected !== c.id) {
                setSelected(c.id);
                return;
            }
            void act({
                type: "play",
                cardId: c.id
            });
        } else if (view.legal.play) {
            setLocalError(view.legal.play.mustFollow ? `You must follow ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUIT_NAME"][view.trick.plays[0].card.suit]}.` : "That card can't be played.");
        }
    };
    /* ---------- toasts from the log ---------- */ const [toasts, setToasts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const lastLogId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(view.log.at(-1)?.id ?? 0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fresh = view.log.filter((l)=>l.id > lastLogId.current);
        if (!fresh.length) return;
        lastLogId.current = fresh[fresh.length - 1].id;
        const shown = fresh.filter((l)=>l.kind !== "info" || fresh.length === 1).slice(-2);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setToasts((t)=>[
                ...t,
                ...shown.map((l)=>({
                        id: l.id,
                        text: l.text,
                        kind: l.kind
                    }))
            ].slice(-3));
        const ids = shown.map((s)=>s.id);
        const timer = setTimeout(()=>setToasts((t)=>t.filter((x)=>!ids.includes(x.id))), 3200);
        return ()=>clearTimeout(timer);
    }, [
        view.log
    ]);
    const error = localError ?? props.error ?? null;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!localError) return;
        const t = setTimeout(()=>setLocalError(null), 3500);
        return ()=>clearTimeout(t);
    }, [
        localError
    ]);
    const trumpSuitPublic = view.trump?.revealed && view.trump.card ? view.trump.card.suit : null;
    const remaining = 13 - view.completedTricks.length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-dvh flex-col overflow-hidden bg-ink text-ivory",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TopBar, {
                view: view,
                name: name,
                onExit: props.onExit,
                onHelp: ()=>setHelp(true),
                onInfo: ()=>setDrawer(true),
                connection: props.connection,
                subtitle: props.subtitle
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 119,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative flex min-h-0 flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "relative min-h-0 flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "felt absolute inset-x-[3%] bottom-[4%] top-[14%] rounded-[40px] sm:inset-x-[7%] md:top-[9%] md:bottom-[9%] md:rounded-[50%/42%]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 132,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute left-[2%] top-[2%] z-20 sm:left-[2%] sm:top-[3%]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TrumpArea, {
                                    view: view,
                                    name: name,
                                    onPlayIndicator: (id)=>act({
                                            type: "play",
                                            cardId: id
                                        })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 136,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 135,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute right-[2%] top-[2%] z-20 sm:right-[2%] sm:top-[3%]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ContractBadge, {
                                    view: view,
                                    name: name,
                                    remaining: remaining
                                }, void 0, false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 141,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 140,
                                columnNumber: 11
                            }, this),
                            [
                                "top",
                                "left",
                                "right"
                            ].map((p)=>{
                                const s = seatAt(p);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SeatPlate, {
                                    pos: p,
                                    seat: s,
                                    view: view,
                                    info: seats[s],
                                    name: name(s)
                                }, p, false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 147,
                                    columnNumber: 20
                                }, this);
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TrickArea, {
                                view: view,
                                posOf: posOf,
                                name: name
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 151,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pointer-events-none absolute inset-x-0 top-[22%] z-30 flex flex-col items-center gap-2 px-4 md:top-[26%]",
                                children: toasts.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `anim-fade-up max-w-md rounded-full border px-4 py-1.5 text-center text-xs shadow-xl backdrop-blur sm:text-sm ${t.kind === "reveal" || t.kind === "trump" ? "border-gold/60 bg-[#1a160d]/90 text-gold" : t.kind === "pass" ? "border-ivory/20 bg-ink-2/90 text-mist" : "border-gold/20 bg-ink-2/90 text-ivory"}`,
                                        children: t.text
                                    }, t.id, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 156,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 154,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-x-0 bottom-2 z-40 flex justify-center px-2 sm:bottom-4",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ActionDock, {
                                    view: view,
                                    name: name,
                                    busy: busy,
                                    selected: selected,
                                    trumpSuitPublic: trumpSuitPublic,
                                    onAction: act
                                }, void 0, false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 173,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 172,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "scroll-thin hidden w-[300px] shrink-0 flex-col gap-3 overflow-y-auto border-l border-gold/10 bg-ink-2/60 p-3 xl:flex",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SidePanel, {
                            view: view,
                            name: name
                        }, void 0, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 186,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 185,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(HandDock, {
                view: view,
                info: seats[me],
                name: name(me),
                selected: selected,
                onCardClick: onCardClick,
                myTurn: myTurn,
                selectingTrump: selectingTrump,
                legalPlays: legalPlays,
                error: error
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 191,
                columnNumber: 7
            }, this),
            drawer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-[70] flex justify-end bg-black/60 xl:hidden",
                onClick: ()=>setDrawer(false),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "scroll-thin anim-fade flex h-full w-[min(340px,90vw)] flex-col gap-3 overflow-y-auto bg-ink-2 p-3",
                    onClick: (e)=>e.stopPropagation(),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "eyebrow",
                                    children: "Match details"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 208,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "btn-ghost rounded-lg px-3 py-1 text-sm",
                                    onClick: ()=>setDrawer(false),
                                    children: "Close"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 209,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 207,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SidePanel, {
                            view: view,
                            name: name
                        }, void 0, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 213,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/game/GameTable.tsx",
                    lineNumber: 206,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 205,
                columnNumber: 9
            }, this),
            help && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Modal, {
                onClose: ()=>setHelp(false),
                title: "How to Play",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "scroll-thin max-h-[65vh] overflow-y-auto pr-2",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HowToPlayContent$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HowToPlayContent"], {
                        compact: true
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 221,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/game/GameTable.tsx",
                    lineNumber: 220,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 219,
                columnNumber: 9
            }, this),
            view.phase === "roundEnd" && view.lastResult && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RoundResultModal, {
                view: view,
                name: name,
                mode: mode,
                busy: busy,
                onNext: ()=>act({
                        type: "nextRound"
                    })
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 227,
                columnNumber: 9
            }, this),
            view.phase === "gameOver" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(GameOverModal, {
                view: view,
                name: name,
                onExit: props.onExit,
                onPlayAgain: props.onPlayAgain,
                playAgainLabel: props.playAgainLabel
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 230,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 118,
        columnNumber: 5
    }, this);
}
/* =================================================================== TOP BAR */ function TopBar({ view, name, onExit, onHelp, onInfo, connection, subtitle }) {
    const myTeam = teamOf(view.seat);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "relative z-50 flex h-14 shrink-0 items-center gap-2 border-b border-gold/10 bg-ink-2/80 px-3 backdrop-blur sm:h-16 sm:px-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: onExit,
                className: "btn-ghost grid h-9 w-9 place-items-center rounded-full text-sm",
                "aria-label": "Leave table",
                title: "Leave table",
                children: "←"
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 258,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hidden min-w-0 sm:block",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "font-display text-lg leading-none tracking-[0.3em] text-gold",
                        children: "ITALY"
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 262,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-1 truncate text-[10px] uppercase tracking-[0.2em] text-mist",
                        children: subtitle ?? `Round ${view.round}`
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 263,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 261,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto flex items-center gap-2 sm:gap-4",
                children: [
                    [
                        0,
                        1
                    ].map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `flex items-center gap-2 rounded-xl border px-2.5 py-1 sm:px-3 ${t === myTeam ? "border-gold/40 bg-gold/5" : "border-ivory/10 bg-ink/40"}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-left leading-tight",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `text-[9px] uppercase tracking-[0.18em] sm:text-[10px] ${t === myTeam ? "text-gold" : "text-mist"}`,
                                            children: [
                                                TEAM_LABEL[t],
                                                t === myTeam ? " · You" : ""
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/game/GameTable.tsx",
                                            lineNumber: 269,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "hidden max-w-[150px] truncate text-[11px] text-mist md:block",
                                            children: [
                                                name(t),
                                                " & ",
                                                name(t + 2)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/game/GameTable.tsx",
                                            lineNumber: 273,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 268,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "anim-pop font-serif text-2xl font-bold tabular-nums sm:text-3xl",
                                    children: view.scores[t]
                                }, view.scores[t], false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 277,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, t, true, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 267,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hidden text-[10px] uppercase tracking-[0.18em] text-mist lg:block",
                        children: [
                            "to ",
                            view.config.targetScore
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 282,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 265,
                columnNumber: 7
            }, this),
            connection && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `hidden items-center gap-1.5 text-[11px] sm:flex ${connection === "online" ? "text-emerald-300/80" : "text-amber-300"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `h-2 w-2 rounded-full ${connection === "online" ? "bg-emerald-400" : "animate-pulse bg-amber-400"}`
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 286,
                        columnNumber: 11
                    }, this),
                    connection === "online" ? "Connected" : "Reconnecting…"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 285,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: onHelp,
                className: "btn-ghost grid h-9 w-9 place-items-center rounded-full text-sm",
                "aria-label": "How to play",
                title: "How to play",
                children: "?"
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 290,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: onInfo,
                className: "btn-ghost h-9 rounded-full px-3 text-xs xl:hidden",
                "aria-label": "Match details",
                children: "Details"
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 293,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 257,
        columnNumber: 5
    }, this);
}
/* =================================================================== SEATS */ function lastBidOf(view, seat) {
    if (![
        "bid1",
        "bid2",
        "bid3"
    ].includes(view.phase)) return null;
    const evs = view.bidding.history.filter((e)=>e.seat === seat && e.stage === view.bidding.stage);
    const e = evs.at(-1);
    if (!e) return null;
    if (e.kind === "pass") return "PASS";
    return view.bidding.stage === 3 ? `SINGLE ${e.value}` : String(e.value);
}
function SeatPlate({ pos, seat, view, info, name }) {
    const turn = view.turn === seat;
    const team = teamOf(seat);
    const partner = team === teamOf(view.seat);
    const bid = lastBidOf(view, seat);
    const count = view.handCounts[seat];
    const holdsTrump = view.trump?.holder === seat && !view.trump.revealed;
    const isCaller = view.contract?.bidder === seat && view.phase !== "bid1";
    const selecting = view.phase === "trump" && view.trumpSelector === seat;
    const placement = {
        top: "left-1/2 top-[17%] -translate-x-1/2 md:top-[2%]",
        left: "left-[1%] top-[35%] -translate-y-1/2 sm:left-[2%] md:top-[46%]",
        right: "right-[1%] top-[35%] -translate-y-1/2 sm:right-[2%] md:top-[46%]",
        bottom: ""
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `absolute z-20 flex flex-col items-center ${placement[pos]}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `relative flex items-center gap-2 rounded-2xl border bg-ink-2/90 py-1.5 pl-1.5 pr-3 shadow-xl backdrop-blur ${turn ? "turn-ring border-gold/70" : "border-ivory/10"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Avatar"], {
                                avatar: info?.avatar ?? "S-onyx",
                                size: 36
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 332,
                                columnNumber: 11
                            }, this),
                            info && !info.connected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-ink-2 bg-red-500",
                                title: "Disconnected"
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 333,
                                columnNumber: 39
                            }, this),
                            view.dealer === seat && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "absolute -left-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-ivory text-[9px] font-bold text-ink",
                                title: "Dealer",
                                children: "D"
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 335,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 331,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0 leading-tight",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "max-w-[78px] truncate text-[13px] font-semibold sm:max-w-[120px]",
                                        children: name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 342,
                                        columnNumber: 13
                                    }, this),
                                    info?.isBot && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rounded bg-ivory/10 px-1 text-[8px] uppercase tracking-wider text-mist",
                                        children: "AI"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 343,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 341,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1.5 text-[10px] text-mist",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `rounded px-1 font-semibold ${team === 0 ? "bg-gold/15 text-gold" : "bg-ivory/10 text-ivory/80"}`,
                                        children: team === 0 ? "A" : "B"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 346,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: partner ? "Partner" : "Opponent"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 347,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden sm:inline",
                                        children: [
                                            "· ",
                                            count,
                                            " cards"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 348,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 345,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 340,
                        columnNumber: 9
                    }, this),
                    view.phase === "play" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ml-1 text-center leading-none",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "font-serif text-lg font-bold tabular-nums",
                                children: view.tricksWon[seat]
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 353,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[8px] uppercase tracking-wider text-mist",
                                children: "tricks"
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 354,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 352,
                        columnNumber: 11
                    }, this),
                    bid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `anim-fade-up absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider shadow-lg ${bid === "PASS" ? "border border-ivory/30 bg-ink text-mist line-through decoration-1" : "bg-gold text-ink"}`,
                        children: bid
                    }, bid, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 358,
                        columnNumber: 11
                    }, this),
                    selecting && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/50 bg-ink px-2 py-0.5 text-[10px] text-gold",
                        children: "Choosing trump…"
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 368,
                        columnNumber: 11
                    }, this),
                    (holdsTrump || isCaller) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "absolute -right-2 -top-2 flex gap-1",
                        children: [
                            isCaller && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "rounded-full bg-gold px-1.5 py-0.5 text-[9px] font-bold text-ink",
                                title: "Contract holder",
                                children: [
                                    view.contract?.singleHand ? "SH" : "C",
                                    " ",
                                    view.contract?.value
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 373,
                                columnNumber: 15
                            }, this),
                            holdsTrump && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grid h-5 w-5 place-items-center rounded-full border border-gold/60 bg-ink",
                                title: "Holds the hidden trump card",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LockIcon, {
                                    className: "h-3 w-3 text-gold"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 379,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 378,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 371,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 330,
                columnNumber: 7
            }, this),
            count > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `mt-2 hidden md:flex ${pos === "top" ? "" : "flex-col"}`,
                children: Array.from({
                    length: Math.min(count, 13)
                }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardBack"], {
                        width: pos === "top" ? 30 : 34,
                        style: pos === "top" ? {
                            marginLeft: i ? -20 : 0
                        } : {
                            marginTop: i ? -42 : 0,
                            transform: "rotate(90deg) translateX(0)"
                        }
                    }, i, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 389,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 387,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 329,
        columnNumber: 5
    }, this);
}
function LockIcon({ className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: className,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "5",
                y: "11",
                width: "14",
                height: "10",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 404,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 11V7a4 4 0 0 1 8 0v4"
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 405,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 403,
        columnNumber: 5
    }, this);
}
/* =================================================================== TRUMP AREA */ function TrumpArea({ view, name, onPlayIndicator }) {
    const t = view.trump;
    const mine = t?.holder === view.seat;
    const w = "clamp(44px, 7vw, 70px)";
    const playable = !!(t?.card && mine && view.legal.play?.cards.includes(t.card.id));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-2.5 rounded-2xl border border-gold/20 bg-ink/70 p-2 pr-3 shadow-xl backdrop-blur",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative",
                style: {
                    width: w,
                    aspectRatio: "5/7"
                },
                children: [
                    !t && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid h-full w-full place-items-center rounded-md border border-dashed border-gold/30 text-center text-[8px] uppercase tracking-widest text-gold/50",
                        children: "Trump"
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 421,
                        columnNumber: 11
                    }, this),
                    t && !t.revealed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "anim-trump-place relative h-full w-full",
                        children: mine && t.card ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            disabled: !playable,
                            onClick: ()=>playable && onPlayIndicator(t.card.id),
                            className: `relative block h-full w-full ${playable ? "cursor-pointer" : "cursor-default"}`,
                            title: playable ? "Play your trump indicator card" : "Your hidden trump card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PlayingCard"], {
                                    card: t.card,
                                    width: w,
                                    className: "opacity-60 saturate-50"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 434,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "absolute inset-0 grid place-items-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "grid h-6 w-6 place-items-center rounded-full border border-gold/70 bg-ink/90",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LockIcon, {
                                            className: "h-3.5 w-3.5 text-gold"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/game/GameTable.tsx",
                                            lineNumber: 437,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 436,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 435,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 428,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardBack"], {
                                    width: w
                                }, void 0, false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 443,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "absolute -bottom-1.5 -right-1.5 grid h-5 w-5 place-items-center rounded-full border border-gold/60 bg-ink",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LockIcon, {
                                        className: "h-3 w-3 text-gold"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 445,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 444,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 442,
                            columnNumber: 15
                        }, this)
                    }, `hidden-${t.holder}-${view.round}`, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 426,
                        columnNumber: 11
                    }, this),
                    t && t.revealed && t.card && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "anim-flip h-full w-full",
                        children: t.returned || t.played ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `grid h-full w-full place-items-center rounded-md border border-gold/50 bg-ivory/95 ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isRed"])(t.card.suit) ? "text-[#b3262f]" : "text-ink"}`,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SuitIcon"], {
                                suit: t.card.suit,
                                className: "h-1/2 w-1/2"
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 455,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 454,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            disabled: !playable,
                            onClick: ()=>playable && onPlayIndicator(t.card.id),
                            className: "block h-full w-full",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PlayingCard"], {
                                card: t.card,
                                width: w
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 459,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 458,
                            columnNumber: 15
                        }, this)
                    }, "revealed", false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 452,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 419,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-[96px] leading-tight sm:max-w-[118px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "eyebrow !text-[9px] !tracking-[0.22em] text-gold",
                        children: "Trump"
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 466,
                        columnNumber: 9
                    }, this),
                    !t && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-1 text-[11px] text-mist",
                        children: view.phase === "trump" ? `${name(view.trumpSelector ?? 0)} is choosing` : "Not set"
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 467,
                        columnNumber: 16
                    }, this),
                    t && !t.revealed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1 font-serif text-base font-semibold",
                                children: mine && t.card ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUIT_NAME"][t.card.suit] : "Hidden"
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 470,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[10px] text-mist",
                                children: mine ? "Hidden from others" : `Set by ${name(t.holder)}`
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 471,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 469,
                        columnNumber: 11
                    }, this),
                    t && t.revealed && t.card && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `mt-1 font-serif text-base font-semibold ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isRed"])(t.card.suit) ? "text-[#e0757a]" : "text-ivory"}`,
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUIT_NAME"][t.card.suit]
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 476,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[10px] text-mist",
                                children: [
                                    "Revealed",
                                    t.revealedBy !== null ? ` by ${name(t.revealedBy)}` : ""
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 477,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 475,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 465,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 418,
        columnNumber: 5
    }, this);
}
/* =================================================================== CONTRACT */ function ContractBadge({ view, name, remaining }) {
    const c = view.contract;
    const stageLabel = {
        bid1: "Stage 1 · Calling",
        trump: "Trump selection",
        bid2: "Stage 2 · Team call",
        bid3: "Stage 3 · Single Hand",
        play: "Playing",
        roundEnd: "Round over",
        gameOver: "Match over"
    };
    const callerTeam = c ? teamOf(c.bidder) : null;
    const teamTricks = [
        view.tricksWon[0] + view.tricksWon[2],
        view.tricksWon[1] + view.tricksWon[3]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-w-[120px] rounded-2xl border border-gold/20 bg-ink/70 px-3 py-2 text-right shadow-xl backdrop-blur",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "eyebrow !text-[9px] !tracking-[0.22em]",
                children: stageLabel[view.phase]
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 494,
                columnNumber: 7
            }, this),
            c ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-0.5 flex items-baseline justify-end gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-serif text-2xl font-bold leading-none text-gold",
                                children: c.value
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 498,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[10px] uppercase tracking-wider text-mist",
                                children: c.singleHand ? "Single hand" : "Call"
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 499,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 497,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-[140px] truncate text-[11px] text-ivory/80",
                        children: [
                            name(c.bidder),
                            " · ",
                            TEAM_LABEL[callerTeam]
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 501,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 496,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-1 text-[11px] text-mist",
                children: "No call yet"
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 506,
                columnNumber: 9
            }, this),
            view.phase === "play" && c && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-1.5 border-t border-ivory/10 pt-1.5 text-[11px] tabular-nums text-mist",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            "A ",
                            teamTricks[0],
                            " · B ",
                            teamTricks[1]
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 510,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            remaining,
                            " tricks left"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 513,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 509,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 493,
        columnNumber: 5
    }, this);
}
/* =================================================================== TRICK */ function TrickArea({ view, posOf, name }) {
    const plays = view.trick.plays;
    const winner = view.trick.winner;
    const style = {
        "--tcw": "clamp(58px, 8.5vw, 96px)"
    };
    const slot = {
        bottom: "left-1/2 bottom-0 -translate-x-1/2",
        top: "left-1/2 top-0 -translate-x-1/2",
        left: "left-0 top-1/2 -translate-y-1/2",
        right: "right-0 top-1/2 -translate-y-1/2"
    };
    const rot = {
        bottom: 2,
        top: -3,
        left: -8,
        right: 7
    };
    if (view.phase !== "play") return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "absolute left-1/2 top-[50%] z-10 -translate-x-1/2 -translate-y-1/2 md:top-[48%]",
        style: style,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative",
            style: {
                width: "calc(var(--tcw) * 3.1)",
                height: "calc(var(--tcw) * 2.75)"
            },
            children: [
                plays.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute inset-0 grid place-items-center text-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[10px] uppercase tracking-[0.25em] text-gold/40",
                        children: [
                            "Trick ",
                            view.completedTricks.length + 1,
                            " / 13",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1 normal-case tracking-normal text-ivory/40",
                                children: view.turn !== null ? `${name(view.turn)} leads` : ""
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 541,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 539,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/game/GameTable.tsx",
                    lineNumber: 538,
                    columnNumber: 11
                }, this),
                plays.map((p, i)=>{
                    const pos = posOf(p.seat);
                    const isWinner = winner === p.seat;
                    const anim = winner !== null ? `collect-${posOf(winner)}` : `play-${pos}`;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `absolute ${slot[pos]}`,
                        style: {
                            zIndex: i + 1
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: anim,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    transform: `rotate(${rot[pos]}deg)`
                                },
                                className: "relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PlayingCard"], {
                                        card: p.card,
                                        width: "var(--tcw)",
                                        style: isWinner ? {
                                            boxShadow: "0 0 0 2px #D6B46A, 0 0 24px rgba(214,180,106,.45)"
                                        } : undefined
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 553,
                                        columnNumber: 19
                                    }, this),
                                    p.trumpPower && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "absolute -right-1.5 -top-1.5 rounded-full bg-gold px-1.5 text-[8px] font-bold uppercase text-ink",
                                        children: "Trump"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 559,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 552,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 551,
                            columnNumber: 15
                        }, this)
                    }, p.card.id, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 550,
                        columnNumber: 13
                    }, this);
                }),
                winner !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "anim-fade-up absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-gold/60 bg-ink/90 px-3 py-1 text-xs font-semibold text-gold shadow-xl",
                    children: [
                        name(winner),
                        " wins"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/game/GameTable.tsx",
                    lineNumber: 567,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/game/GameTable.tsx",
            lineNumber: 536,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 535,
        columnNumber: 5
    }, this);
}
/* =================================================================== ACTION DOCK */ function ActionDock({ view, name, busy, selected, trumpSuitPublic, onAction }) {
    if ([
        "bid1",
        "bid2",
        "bid3"
    ].includes(view.phase)) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(BiddingPanel, {
        view: view,
        name: name,
        busy: busy,
        onAction: onAction
    }, void 0, false, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 593,
        columnNumber: 61
    }, this);
    if (view.phase === "trump") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TrumpSelectPanel, {
        view: view,
        name: name,
        busy: busy,
        selected: selected,
        onAction: onAction
    }, void 0, false, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 594,
        columnNumber: 38
    }, this);
    if (view.phase === "play") {
        const opt = view.legal.play;
        const lead = view.trick.plays[0]?.card.suit;
        if (!opt) {
            if (view.trick.winner !== null || view.turn === null) return null;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-full border border-ivory/10 bg-ink-2/85 px-4 py-1.5 text-xs text-mist backdrop-blur",
                children: [
                    "Waiting for ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-ivory",
                        children: name(view.turn)
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 602,
                        columnNumber: 23
                    }, this),
                    "…"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 601,
                columnNumber: 9
            }, this);
        }
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "anim-fade-up flex max-w-[95vw] flex-wrap items-center justify-center gap-2 rounded-2xl border border-gold/50 bg-ink-2/95 px-4 py-2 shadow-2xl backdrop-blur",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "h-2 w-2 animate-pulse rounded-full bg-gold"
                }, void 0, false, {
                    fileName: "[project]/src/components/game/GameTable.tsx",
                    lineNumber: 608,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-sm",
                    children: [
                        !lead && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: "Your lead — play any card"
                        }, void 0, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 610,
                            columnNumber: 21
                        }, this),
                        lead && opt.mustFollow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                "Follow suit: ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isRed"])(lead) ? "text-[#e0757a]" : "",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUIT_NAME"][lead]
                                }, void 0, false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 613,
                                    columnNumber: 28
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 612,
                            columnNumber: 13
                        }, this),
                        lead && !opt.mustFollow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                "No ",
                                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUIT_NAME"][lead],
                                " — play any card",
                                trumpSuitPublic ? " (trumping is optional)" : opt.canReveal ? " or call for Trump" : ""
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 617,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/game/GameTable.tsx",
                    lineNumber: 609,
                    columnNumber: 9
                }, this),
                opt.canReveal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    disabled: busy,
                    onClick: ()=>onAction({
                            type: "reveal"
                        }),
                    className: "btn-gold flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold uppercase tracking-wider",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LockIcon, {
                            className: "h-3.5 w-3.5"
                        }, void 0, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 625,
                            columnNumber: 13
                        }, this),
                        " Reveal Trump"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/game/GameTable.tsx",
                    lineNumber: 624,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/game/GameTable.tsx",
            lineNumber: 607,
            columnNumber: 7
        }, this);
    }
    return null;
}
function BiddingPanel({ view, name, busy, onAction }) {
    const opt = view.legal.bid;
    const b = view.bidding;
    const stage = b.stage;
    const [choice, setChoice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const min = opt?.min ?? 0;
    const value = choice !== null && choice >= min ? choice : min;
    const titles = {
        1: "Individual Call",
        2: "Team Call",
        3: "Single Hand"
    };
    const desc = {
        1: `5 cards each. Call how many tricks your team will win (min ${view.config.minBidStage1}). The winner picks the trump card.`,
        2: `9 cards each. Either teammate may raise for the team (min ${view.config.minBidStage2}). If the opponents pass, the call is final.`,
        3: `13 cards each. Declare a Single Hand: only your own tricks count. Success earns the call +${view.config.singleHandBonus}.`
    }[stage];
    const highestLabel = stage === 3 ? b.single ? `${b.single.value} · ${name(b.single.seat)} (single)` : view.contract ? `${view.contract.value} · ${name(view.contract.bidder)}` : "—" : b.highest !== null ? `${b.highest} · ${name(b.holder)}` : "None yet";
    const minDisplay = opt ? opt.canBid ? opt.min : "—" : stage === 1 ? Math.max(view.config.minBidStage1, (b.highest ?? 0) + 1) : stage === 2 ? Math.max(view.config.minBidStage2, (b.highest ?? 0) + 1) : view.config.minSingleHand;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `panel anim-fade-up w-[min(560px,96vw)] rounded-2xl p-3 sm:p-4 ${opt ? "!border-gold/60" : ""}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start justify-between gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "eyebrow !text-[9px] text-gold",
                                children: [
                                    "Stage ",
                                    stage,
                                    " of 3 · ",
                                    titles[stage]
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 665,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-0.5 font-serif text-xl font-semibold leading-tight sm:text-2xl",
                                children: opt ? stage === 3 ? "Single Hand?" : "Your call" : `${name(view.turn ?? 0)} is deciding…`
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 666,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 664,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-1.5 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                                label: "Highest",
                                value: highestLabel,
                                wide: true
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 671,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Stat, {
                                label: "Minimum",
                                value: String(minDisplay)
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 672,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 670,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 663,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-1.5 hidden text-xs leading-snug text-mist sm:block",
                children: desc
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 675,
                columnNumber: 7
            }, this),
            opt ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    opt.canBid ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3 flex flex-wrap gap-1.5",
                        children: Array.from({
                            length: opt.max - opt.min + 1
                        }, (_, i)=>opt.min + i).map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setChoice(n),
                                className: `h-10 min-w-10 flex-1 rounded-lg border font-serif text-lg font-bold transition sm:h-11 ${value === n ? "border-gold bg-gold text-ink shadow-[0_0_0_3px_rgba(214,180,106,.2)]" : "border-gold/30 text-ivory hover:border-gold/70"}`,
                                children: n
                            }, n, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 682,
                                columnNumber: 17
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 680,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 rounded-lg bg-ink/50 px-3 py-2 text-xs text-mist",
                        children: "No higher call is possible — you can only pass."
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 694,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3 grid grid-cols-2 gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                disabled: busy || !opt.canPass,
                                onClick: ()=>onAction({
                                        type: "pass"
                                    }),
                                className: "btn-pass h-12 rounded-xl text-sm font-bold uppercase tracking-[0.2em]",
                                title: opt.forcedReason ?? "Pass",
                                children: stage === 3 ? "No · Pass" : "Pass"
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 697,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                disabled: busy || !opt.canBid,
                                onClick: ()=>onAction({
                                        type: "bid",
                                        value
                                    }),
                                className: "btn-gold h-12 rounded-xl text-sm font-bold uppercase tracking-[0.14em]",
                                children: stage === 3 ? `Single Hand ${value}` : stage === 2 ? `Team call ${value}` : `Call ${value}`
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 705,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 696,
                        columnNumber: 11
                    }, this),
                    opt.forcedReason && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-center text-xs text-amber-300/90",
                        children: [
                            "⚠ ",
                            opt.forcedReason,
                            " PASS is disabled."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 713,
                        columnNumber: 32
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 678,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-3 flex items-center gap-2 text-xs text-mist",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(BidTrail, {
                    view: view,
                    name: name
                }, void 0, false, {
                    fileName: "[project]/src/components/game/GameTable.tsx",
                    lineNumber: 717,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 716,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 662,
        columnNumber: 5
    }, this);
}
function BidTrail({ view, name }) {
    const evs = view.bidding.history.filter((e)=>e.stage === view.bidding.stage);
    if (!evs.length) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        children: "Waiting for the first call. Pass and call buttons appear on your turn."
    }, void 0, false, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 726,
        columnNumber: 27
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-wrap gap-1.5",
        children: evs.slice(-6).map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `rounded-full px-2 py-0.5 ${e.kind === "pass" ? "bg-ivory/5 text-mist" : "bg-gold/15 text-gold"}`,
                children: [
                    name(e.seat),
                    ": ",
                    e.kind === "pass" ? "Pass" : e.value
                ]
            }, i, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 730,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 728,
        columnNumber: 5
    }, this);
}
function Stat({ label, value, wide }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `rounded-lg border border-ivory/10 bg-ink/60 px-2 py-1 ${wide ? "min-w-[92px] max-w-[150px]" : "min-w-[56px]"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-[8px] uppercase tracking-[0.2em] text-mist",
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 741,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "truncate font-serif text-sm font-bold text-ivory",
                children: value
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 742,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 740,
        columnNumber: 5
    }, this);
}
function TrumpSelectPanel({ view, name, busy, selected, onAction }) {
    const mine = view.legal.selectTrump;
    const card = view.hand.find((c)=>c.id === selected) ?? null;
    if (!mine) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "panel anim-fade-up flex items-center gap-3 rounded-2xl px-4 py-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardBack"], {
                    width: 34
                }, void 0, false, {
                    fileName: "[project]/src/components/game/GameTable.tsx",
                    lineNumber: 753,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "eyebrow !text-[9px] text-gold",
                            children: "Trump selection"
                        }, void 0, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 755,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "font-serif text-lg",
                            children: [
                                name(view.trumpSelector ?? 0),
                                " is choosing a trump card…"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 756,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-xs text-mist",
                            children: "It will be placed face down. Its suit stays secret until Trump is first needed."
                        }, void 0, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 757,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/game/GameTable.tsx",
                    lineNumber: 754,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/game/GameTable.tsx",
            lineNumber: 752,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "panel anim-fade-up w-[min(560px,96vw)] rounded-2xl !border-gold/60 p-3 sm:p-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative shrink-0",
                        style: {
                            width: 52
                        },
                        children: card ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PlayingCard"], {
                            card: card,
                            width: 52,
                            className: "anim-fade"
                        }, card.id, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 766,
                            columnNumber: 19
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid aspect-[5/7] w-[52px] place-items-center rounded-md border border-dashed border-gold/50 text-xl text-gold/60",
                            children: "?"
                        }, void 0, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 766,
                            columnNumber: 96
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 765,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0 flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "eyebrow !text-[9px] text-gold",
                                children: "You won the call · Choose your Trump card"
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 769,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "font-serif text-lg leading-tight sm:text-xl",
                                children: card ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cardLongName"])(card),
                                        " → ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isRed"])(card.suit) ? "text-[#e0757a]" : "",
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUIT_NAME"][card.suit]
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/game/GameTable.tsx",
                                            lineNumber: 773,
                                            columnNumber: 40
                                        }, this),
                                        " become Trump"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 772,
                                    columnNumber: 15
                                }, this) : "Tap a card in your hand below"
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 770,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-[11px] leading-snug text-mist",
                                children: [
                                    "The card is placed face down in the Trump Area and hidden from everyone.",
                                    " ",
                                    view.config.trumpCardMode === "reserve-return" ? "It returns to your hand when Trump is revealed." : "You may play it from the Trump Area later."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 779,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 768,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 764,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                disabled: !card || busy,
                onClick: ()=>card && onAction({
                        type: "selectTrump",
                        cardId: card.id
                    }),
                className: "btn-gold mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold uppercase tracking-[0.2em]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LockIcon, {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 790,
                        columnNumber: 9
                    }, this),
                    " ",
                    card ? "Set Trump" : "Select a card first"
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 785,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 763,
        columnNumber: 5
    }, this);
}
/* =================================================================== HAND */ function HandDock({ view, info, name, selected, onCardClick, myTurn, selectingTrump, legalPlays, error }) {
    const [ref, width] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$game$2f$useHandLayout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useElementWidth"])();
    const hand = view.hand;
    const g = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$game$2f$useHandLayout$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["handGeometry"])(width, hand.length);
    const playing = !!view.legal.play;
    // staggered deal animation for newly received cards
    const seen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        round: -1,
        ids: new Set()
    });
    const delays = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (seen.current.round !== view.round) seen.current = {
            round: view.round,
            ids: new Set()
        };
        const d = {};
        let k = 0;
        for (const c of hand){
            if (!seen.current.ids.has(c.id)) {
                d[c.id] = k++ * 70;
                seen.current.ids.add(c.id);
            }
        }
        return d;
    }, [
        hand,
        view.round
    ]);
    const [delayMap, setDelayMap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDelayMap((m)=>({
                ...m,
                ...delays
            }));
    }, [
        delays
    ]);
    const bid = lastBidOf(view, view.seat);
    const team = teamOf(view.seat);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `relative shrink-0 border-t bg-gradient-to-b from-ink-2 to-ink px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 transition-colors ${myTurn ? "border-gold/50" : "border-gold/10"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto flex max-w-[1200px] items-center gap-2 px-1 pb-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 ${myTurn ? "turn-ring border-gold/70" : "border-ivory/10"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Avatar"], {
                                avatar: info?.avatar ?? "S-gold",
                                size: 28
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 851,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "max-w-[90px] truncate text-xs font-semibold",
                                children: name
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 852,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `rounded px-1 text-[10px] font-semibold ${team === 0 ? "bg-gold/15 text-gold" : "bg-ivory/10 text-ivory/80"}`,
                                children: team === 0 ? "A" : "B"
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 853,
                                columnNumber: 11
                            }, this),
                            view.dealer === view.seat && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grid h-4 w-4 place-items-center rounded-full bg-ivory text-[9px] font-bold text-ink",
                                children: "D"
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 854,
                                columnNumber: 41
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 850,
                        columnNumber: 9
                    }, this),
                    view.phase === "play" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs text-mist",
                        children: [
                            "Tricks: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                className: "text-ivory",
                                children: view.tricksWon[view.seat]
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 856,
                                columnNumber: 79
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 856,
                        columnNumber: 35
                    }, this),
                    bid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `rounded-full px-2 py-0.5 text-[10px] font-bold ${bid === "PASS" ? "bg-ivory/10 text-mist" : "bg-gold text-ink"}`,
                        children: bid
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 857,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ml-auto text-right text-[11px] text-mist",
                        children: myTurn ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-semibold text-gold",
                            children: selectingTrump ? "Select your trump card" : playing ? "Your turn" : "Your call"
                        }, void 0, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 860,
                            columnNumber: 13
                        }, this) : `${hand.length} cards`
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 858,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 849,
                columnNumber: 7
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "anim-fade-up absolute -top-10 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border border-red-400/40 bg-[#2a1214] px-4 py-1.5 text-xs text-red-200 shadow-xl",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 869,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: ref,
                className: "relative mx-auto w-full max-w-[1200px]",
                style: {
                    height: g.height + 18
                },
                children: [
                    hand.map((c, i)=>{
                        const canPlay = playing && legalPlays.has(c.id);
                        const clickable = selectingTrump || canPlay;
                        const dim = playing && !canPlay;
                        const isSel = selected === c.id;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>onCardClick(c),
                            className: `hand-card absolute bottom-1 ${clickable ? "playable cursor-pointer" : "cursor-default"} ${isSel ? "selected" : ""} ${dim ? "dim" : ""}`,
                            style: {
                                left: g.start + i * g.step,
                                zIndex: i + 1
                            },
                            "aria-label": (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cardLongName"])(c),
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "anim-deal",
                                style: {
                                    animationDelay: `calc(${delayMap[c.id] ?? delays[c.id] ?? 0}ms * var(--m))`
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PlayingCard"], {
                                    card: c,
                                    width: g.cardW
                                }, void 0, false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 886,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 885,
                                columnNumber: 15
                            }, this)
                        }, c.id, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 878,
                            columnNumber: 13
                        }, this);
                    }),
                    hand.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid h-full place-items-center text-xs text-mist",
                        children: "No cards in hand"
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 891,
                        columnNumber: 31
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 871,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 848,
        columnNumber: 5
    }, this);
}
/* =================================================================== SIDE PANEL */ function SidePanel({ view, name }) {
    const myTeam = teamOf(view.seat);
    const c = view.contract;
    const teamTricks = [
        view.tricksWon[0] + view.tricksWon[2],
        view.tricksWon[1] + view.tricksWon[3]
    ];
    const target = view.config.targetScore;
    const oppTarget = c ? view.config.opponentTargetMode === "fixed" ? view.config.opponentFixedTarget : 13 - c.value : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel rounded-2xl p-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "eyebrow mb-2 text-gold",
                        children: [
                            "Scoreboard · first to ",
                            target
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 908,
                        columnNumber: 9
                    }, this),
                    [
                        0,
                        1
                    ].map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-2 last:mb-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-baseline justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-sm",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: t === 0 ? "text-gold" : "text-ivory",
                                                    children: TEAM_LABEL[t]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                                    lineNumber: 913,
                                                    columnNumber: 17
                                                }, this),
                                                t === myTeam && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "ml-1 text-[10px] text-mist",
                                                    children: "(you)"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                                    lineNumber: 914,
                                                    columnNumber: 34
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-[11px] text-mist",
                                                    children: [
                                                        name(t),
                                                        " & ",
                                                        name(t + 2)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                                    lineNumber: 915,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/game/GameTable.tsx",
                                            lineNumber: 912,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "anim-pop font-serif text-3xl font-bold tabular-nums",
                                            children: view.scores[t]
                                        }, view.scores[t], false, {
                                            fileName: "[project]/src/components/game/GameTable.tsx",
                                            lineNumber: 919,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 911,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-1 h-1.5 overflow-hidden rounded-full bg-ivory/10",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `h-full rounded-full transition-all duration-700 ${t === 0 ? "bg-gold" : "bg-ivory/70"}`,
                                        style: {
                                            width: `${Math.max(0, Math.min(100, view.scores[t] / target * 100))}%`
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 924,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/game/GameTable.tsx",
                                    lineNumber: 923,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, t, true, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 910,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 907,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel rounded-2xl p-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "eyebrow mb-2 text-gold",
                        children: [
                            "Round ",
                            view.round
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 931,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                        k: "Dealer",
                        v: name(view.dealer)
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 932,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                        k: "Contract",
                        v: c ? `${c.value}${c.singleHand ? " · Single Hand" : ""} — ${name(c.bidder)}` : "—"
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 933,
                        columnNumber: 9
                    }, this),
                    c && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                k: `${TEAM_LABEL[teamOf(c.bidder)]} (callers)`,
                                v: `${c.singleHand ? view.tricksWon[c.bidder] : teamTricks[teamOf(c.bidder)]} / ${c.value}`
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 936,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                                k: `${TEAM_LABEL[1 - teamOf(c.bidder)]} (defenders)`,
                                v: `${teamTricks[1 - teamOf(c.bidder)]} / ${oppTarget}`
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 937,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 935,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                        k: "Tricks remaining",
                        v: String(13 - view.completedTricks.length)
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 940,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Row, {
                        k: "Trump",
                        v: view.trump ? view.trump.revealed && view.trump.card ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUIT_NAME"][view.trump.card.suit] : view.trump.card ? `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUIT_NAME"][view.trump.card.suit]} (hidden)` : "Hidden" : "Not set"
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 941,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 930,
                columnNumber: 7
            }, this),
            view.completedTricks.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel rounded-2xl p-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "eyebrow mb-2 text-gold",
                        children: [
                            "Last trick · won by ",
                            name(view.completedTricks.at(-1).winner)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 946,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-1.5",
                        children: view.completedTricks.at(-1).plays.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cards$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PlayingCard"], {
                                        card: p.card,
                                        width: 46
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 950,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-0.5 max-w-[46px] truncate text-[9px] text-mist",
                                        children: name(p.seat)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 951,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, p.card.id, true, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 949,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 947,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 945,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel flex min-h-[160px] flex-1 flex-col rounded-2xl p-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "eyebrow mb-2 text-gold",
                        children: "Table log"
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 959,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "scroll-thin flex max-h-[300px] flex-1 flex-col-reverse gap-1 overflow-y-auto text-xs",
                        children: view.log.slice().reverse().map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `leading-snug ${l.kind === "reveal" || l.kind === "trump" ? "text-gold" : l.kind === "pass" ? "text-mist" : l.kind === "score" ? "font-semibold text-ivory" : "text-ivory/80"}`,
                                children: l.text
                            }, l.id, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 965,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 960,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 958,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 906,
        columnNumber: 5
    }, this);
}
function Row({ k, v }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-baseline justify-between gap-3 border-b border-ivory/5 py-1 text-xs last:border-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-mist",
                children: k
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 978,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-right font-medium tabular-nums",
                children: v
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 979,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 977,
        columnNumber: 5
    }, this);
}
function Modal({ title, children, onClose, wide }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[80] grid place-items-center bg-black/70 p-3 backdrop-blur-sm",
        onClick: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `panel anim-fade-up w-full rounded-3xl p-5 sm:p-7 ${wide ? "max-w-2xl" : "max-w-lg"}`,
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-4 flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "font-display text-xl tracking-[0.15em] text-gold",
                            children: title
                        }, void 0, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 991,
                            columnNumber: 11
                        }, this),
                        onClose && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onClose,
                            className: "btn-ghost rounded-full px-3 py-1 text-sm",
                            children: "Close"
                        }, void 0, false, {
                            fileName: "[project]/src/components/game/GameTable.tsx",
                            lineNumber: 993,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/game/GameTable.tsx",
                    lineNumber: 990,
                    columnNumber: 9
                }, this),
                children
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/game/GameTable.tsx",
            lineNumber: 989,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 988,
        columnNumber: 5
    }, this);
}
function RoundResultModal({ view, name, mode, busy, onNext }) {
    const r = view.lastResult;
    const myTeam = teamOf(view.seat);
    const cols = [
        {
            team: r.callerTeam,
            role: r.contract.singleHand ? `Single Hand · ${name(r.contract.bidder)}` : "Callers",
            tricks: r.callerTricks,
            target: r.callerTarget,
            ok: r.callerSuccess,
            pts: r.callerPoints
        },
        {
            team: r.oppTeam,
            role: "Defenders",
            tricks: r.oppTricks,
            target: r.oppTarget,
            ok: r.oppSuccess,
            pts: r.oppPoints
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Modal, {
        title: `Round ${r.round} Complete`,
        wide: true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "-mt-2 mb-4 text-sm text-mist",
                children: [
                    name(r.contract.bidder),
                    " ",
                    r.contract.singleHand ? "played a Single Hand of" : "called",
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: "text-ivory",
                        children: r.contract.value
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 1014,
                        columnNumber: 98
                    }, this),
                    "."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 1013,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-3 sm:grid-cols-2",
                children: cols.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `rounded-2xl border p-4 ${c.ok ? "border-gold/40 bg-gold/5" : "border-red-400/30 bg-red-500/5"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "eyebrow",
                                children: c.role
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 1019,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-1 font-serif text-xl",
                                children: [
                                    TEAM_LABEL[c.team],
                                    " ",
                                    c.team === myTeam && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm text-mist",
                                        children: "(you)"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 1021,
                                        columnNumber: 58
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 1020,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 flex items-end justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xs text-mist",
                                                children: "Tricks / target"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/game/GameTable.tsx",
                                                lineNumber: 1025,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "font-serif text-3xl font-bold tabular-nums",
                                                children: [
                                                    c.tricks,
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-lg text-mist",
                                                        children: [
                                                            " / ",
                                                            c.target
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                                        lineNumber: 1028,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/game/GameTable.tsx",
                                                lineNumber: 1026,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 1024,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `font-serif text-3xl font-bold ${c.pts >= 0 ? "text-gold" : "text-red-300"}`,
                                        children: [
                                            c.pts >= 0 ? "+" : "",
                                            c.pts
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 1031,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 1023,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `mt-2 text-xs font-semibold uppercase tracking-wider ${c.ok ? "text-gold" : "text-red-300"}`,
                                children: [
                                    c.ok ? "Made it" : "Fell short",
                                    c.ok && r.contract.singleHand && c.role !== "Defenders" ? ` · +${view.config.singleHandBonus} bonus` : ""
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 1036,
                                columnNumber: 13
                            }, this)
                        ]
                    }, c.role, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 1018,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 1016,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-4 flex items-center justify-center gap-6 rounded-2xl bg-ink/50 py-3",
                children: [
                    0,
                    1
                ].map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "eyebrow",
                                children: TEAM_LABEL[t]
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 1046,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "font-serif text-3xl font-bold tabular-nums",
                                children: view.scores[t]
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 1047,
                                columnNumber: 13
                            }, this)
                        ]
                    }, t, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 1045,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 1043,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                disabled: busy,
                onClick: onNext,
                className: "btn-gold mt-5 h-12 w-full rounded-xl text-sm font-bold uppercase tracking-[0.2em]",
                children: "Deal next round"
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 1051,
                columnNumber: 7
            }, this),
            mode === "multi" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-2 text-center text-[11px] text-mist",
                children: "Any player can deal. The next round starts automatically in a few seconds."
            }, void 0, false, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 1054,
                columnNumber: 28
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 1012,
        columnNumber: 5
    }, this);
}
function GameOverModal({ view, name, onExit, onPlayAgain, playAgainLabel }) {
    const won = view.winner === teamOf(view.seat);
    const w = view.winner ?? 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[90] grid place-items-center overflow-hidden bg-black/80 p-4 backdrop-blur",
        children: [
            won && Array.from({
                length: 36
            }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "confetti",
                    style: {
                        left: `${i * 37 % 100}%`,
                        background: i % 3 === 0 ? "#F5F0E6" : "#D6B46A",
                        animationDuration: `${4 + i % 5}s`,
                        animationDelay: `${i % 7 * 0.4}s`,
                        opacity: 0.8
                    }
                }, i, false, {
                    fileName: "[project]/src/components/game/GameTable.tsx",
                    lineNumber: 1066,
                    columnNumber: 11
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "panel anim-fade-up relative w-full max-w-md rounded-3xl p-7 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "eyebrow",
                        children: [
                            "Match complete · Round ",
                            view.round
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 1079,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: `mt-2 font-display text-4xl tracking-[0.12em] sm:text-5xl ${won ? "gold-text" : "text-ivory"}`,
                        children: won ? "Victory" : "Defeat"
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 1080,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hairline my-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 1081,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-mist",
                        children: [
                            TEAM_LABEL[w],
                            " — ",
                            name(w),
                            " & ",
                            name(w + 2),
                            " — reached ",
                            view.config.targetScore,
                            "."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 1082,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "my-5 flex items-center justify-center gap-8",
                        children: [
                            0,
                            1
                        ].map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `eyebrow ${t === w ? "text-gold" : ""}`,
                                        children: TEAM_LABEL[t]
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 1088,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `font-serif text-5xl font-bold tabular-nums ${t === w ? "text-gold" : ""}`,
                                        children: view.scores[t]
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/game/GameTable.tsx",
                                        lineNumber: 1089,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, t, true, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 1087,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 1085,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-2 sm:grid-cols-2",
                        children: [
                            onPlayAgain && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onPlayAgain,
                                className: "btn-gold h-12 rounded-xl text-sm font-bold uppercase tracking-[0.15em]",
                                children: playAgainLabel ?? "Play again"
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 1095,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onExit,
                                className: `btn-ghost h-12 rounded-xl text-sm font-bold uppercase tracking-[0.15em] ${onPlayAgain ? "" : "sm:col-span-2"}`,
                                children: "Main menu"
                            }, void 0, false, {
                                fileName: "[project]/src/components/game/GameTable.tsx",
                                lineNumber: 1099,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 1093,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/history",
                        className: "mt-4 inline-block text-xs text-mist underline-offset-4 hover:text-gold hover:underline",
                        children: "View match history"
                    }, void 0, false, {
                        fileName: "[project]/src/components/game/GameTable.tsx",
                        lineNumber: 1103,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/game/GameTable.tsx",
                lineNumber: 1078,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/game/GameTable.tsx",
        lineNumber: 1063,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/game/useHandLayout.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "handGeometry",
    ()=>handGeometry,
    "useElementWidth",
    ()=>useElementWidth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
function useElementWidth() {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [width, setWidth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = ref.current;
        if (!el) return;
        const ro = new ResizeObserver((entries)=>{
            for (const e of entries)setWidth(e.contentRect.width);
        });
        ro.observe(el);
        setWidth(el.getBoundingClientRect().width);
        return ()=>ro.disconnect();
    }, []);
    return [
        ref,
        width
    ];
}
function handGeometry(width, n) {
    const W = Math.max(260, width);
    const cardW = W < 640 ? Math.max(56, Math.min(80, W / 4.5)) : Math.min(112, Math.max(86, W / 10.5));
    const step = n > 1 ? Math.min(cardW * 0.74, (W - cardW - 8) / (n - 1)) : 0;
    const total = cardW + step * Math.max(0, n - 1);
    const start = (W - total) / 2;
    return {
        cardW,
        step,
        start,
        height: cardW * 1.4
    };
}
}),
"[project]/src/lib/game/ai.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DIFFICULTY_INFO",
    ()=>DIFFICULTY_INFO,
    "aiDecide",
    ()=>aiDecide,
    "handStrength",
    ()=>handStrength
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/game/cards.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/game/engine.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$scoring$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/game/scoring.ts [app-ssr] (ecmascript)");
;
;
/* ------------------------------------------------------------------ helpers */ function gauss() {
    let u = 0;
    let v = 0;
    while(u === 0)u = Math.random();
    while(v === 0)v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
function bySuit(cards) {
    const r = {
        S: [],
        H: [],
        D: [],
        C: []
    };
    for (const c of cards)r[c.suit].push(c);
    for (const s of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUITS"])r[s].sort((a, b)=>b.rank - a.rank);
    return r;
}
function handStrength(cards) {
    const g = bySuit(cards);
    let side = 0;
    let bestSuit = "S";
    let bestScore = -1;
    let bestBonus = 0;
    for (const s of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUITS"]){
        const cs = g[s];
        const len = cs.length;
        let hcp = 0;
        for (const c of cs){
            if (c.rank === 14) hcp += 1;
            else if (c.rank === 13) hcp += len >= 2 ? 0.8 : 0.35;
            else if (c.rank === 12) hcp += len >= 3 ? 0.5 : 0.15;
            else if (c.rank === 11) hcp += len >= 4 ? 0.25 : 0;
        }
        side += hcp;
        const trumpBonus = Math.max(0, len - 2) * 0.85 + (len >= 3 ? 0.2 : 0);
        const suitScore = len * 1.2 + hcp;
        if (suitScore > bestScore) {
            bestScore = suitScore;
            bestSuit = s;
            bestBonus = trumpBonus;
        }
    }
    return {
        tricks: side + bestBonus,
        bestSuit
    };
}
function own13(cards) {
    const n = Math.max(1, cards.length);
    return Math.min(13, handStrength(cards).tricks * (13 / n) * (n < 13 ? 0.82 : 1));
}
const NOISE = {
    easy: 1.8,
    medium: 0.9,
    hard: 0.4,
    expert: 0.15
};
/* ------------------------------------------------------------------ bidding */ function decideBid(v, d) {
    const opt = v.legal.bid;
    const hand = v.hand;
    const me = v.seat;
    const partner = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["partnerOf"])(me);
    const b = v.bidding;
    const noise = gauss() * NOISE[d];
    if (opt.stage === 3) {
        if (!opt.canBid || d === "easy") return {
            type: "pass"
        };
        const est = own13(hand) + noise * 0.5;
        const margin = d === "medium" ? 1.2 : d === "hard" ? 0.6 : 0.3;
        return est >= opt.min + margin ? {
            type: "bid",
            value: opt.min
        } : {
            type: "pass"
        };
    }
    if (!opt.canBid) return {
        type: "pass"
    };
    if (!opt.canPass) return {
        type: "bid",
        value: opt.min
    };
    const partnerBid = b.history.some((e)=>e.seat === partner && e.kind === "bid");
    const partnerSupport = 2.6 + (d === "hard" || d === "expert" ? partnerBid ? 1.2 : 0 : 0);
    const est = own13(hand) + partnerSupport + noise;
    const holderIsPartner = b.holder !== null && b.holder === partner;
    if (holderIsPartner && d !== "easy") {
        // don't steal partner's call unless clearly stronger
        if (est < opt.min + 2) return {
            type: "pass"
        };
    }
    const margin = d === "easy" ? -0.3 : d === "medium" ? 0 : 0.25;
    if (est >= opt.min + margin) {
        const value = d === "easy" && Math.random() < 0.25 ? Math.min(opt.max, opt.min + 1) : opt.min;
        return {
            type: "bid",
            value
        };
    }
    return {
        type: "pass"
    };
}
function decideTrump(v, d) {
    const hand = v.hand;
    let suit;
    if (d === "easy") {
        const g = bySuit(hand);
        const maxLen = Math.max(...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUITS"].map((s)=>g[s].length));
        const opts = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUITS"].filter((s)=>g[s].length === maxLen);
        suit = opts[Math.floor(Math.random() * opts.length)];
    } else {
        suit = handStrength(hand).bestSuit;
    }
    const cs = hand.filter((c)=>c.suit === suit).sort((a, b)=>a.rank - b.rank);
    const pick = cs[0] ?? hand[0];
    return {
        type: "selectTrump",
        cardId: pick.id
    };
}
function buildCtx(v, d) {
    const seen = new Set();
    const voids = [
        new Set(),
        new Set(),
        new Set(),
        new Set()
    ];
    const remember = d === "hard" || d === "expert";
    const tricks = remember ? v.completedTricks : [];
    for (const t of tricks){
        for (const p of t.plays)seen.add(p.card.id);
        const lead = t.plays[0].card.suit;
        for (const p of t.plays)if (p.card.suit !== lead) voids[p.seat].add(lead);
    }
    for (const p of v.trick.plays)seen.add(p.card.id);
    if (v.trick.plays.length) {
        const lead = v.trick.plays[0].card.suit;
        for (const p of v.trick.plays)if (p.card.suit !== lead) voids[p.seat].add(lead);
    }
    return {
        v,
        d,
        me: v.seat,
        partner: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["partnerOf"])(v.seat),
        trumpKnown: v.trump?.card?.suit ?? null,
        trumpActive: v.trump?.revealed && v.trump.card ? v.trump.card.suit : null,
        seen,
        voids
    };
}
function isBoss(ctx, card, hand) {
    for(let r = card.rank + 1; r <= 14; r++){
        const known = ctx.seen.has(cardKey(card.suit, r)) || hand.some((c)=>c.suit === card.suit && c.rank === r);
        if (!known) return false;
    }
    return true;
}
function cardKey(s, r) {
    const label = r <= 10 ? String(r) : ({
        11: "J",
        12: "Q",
        13: "K",
        14: "A"
    })[r];
    return `${label}${s}`;
}
function wouldWin(ctx, plays, card) {
    const trumpPower = !!ctx.trumpActive && card.suit === ctx.trumpActive;
    const sim = [
        ...plays,
        {
            seat: ctx.me,
            card,
            trumpPower
        }
    ];
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["trickWinner"])(sim) === ctx.me;
}
function cheapness(ctx, c) {
    return (ctx.trumpKnown && c.suit === ctx.trumpKnown ? 100 : 0) + c.rank;
}
function lowest(ctx, cards, hand) {
    const g = bySuit(hand);
    return cards.slice().sort((a, b)=>{
        const d = cheapness(ctx, a) - cheapness(ctx, b);
        if (d !== 0) return d;
        // hard+: shed from shorter suits first to create voids
        return ctx.d === "hard" || ctx.d === "expert" ? g[a.suit].length - g[b.suit].length : 0;
    })[0];
}
function chooseLead(ctx, cards, hand) {
    const { d } = ctx;
    if (d === "easy") return cards[Math.floor(Math.random() * cards.length)];
    const g = bySuit(cards);
    const nonTrump = cards.filter((c)=>c.suit !== ctx.trumpKnown);
    const pool = nonTrump.length ? nonTrump : cards;
    if (d === "medium") {
        const ace = pool.find((c)=>c.rank === 14);
        if (ace) return ace;
    } else {
        // draw trumps when we are strong in them and trump is open
        if (ctx.trumpActive) {
            const myTrumps = g[ctx.trumpActive];
            if (myTrumps.length >= 3 && isBoss(ctx, myTrumps[0], hand)) return myTrumps[0];
        }
        const bosses = pool.filter((c)=>isBoss(ctx, c, hand));
        // avoid leading into an opponent's known void when trump is active
        const safe = bosses.filter((c)=>!ctx.trumpActive || ![
                1,
                3
            ].some((o)=>ctx.voids[(ctx.me + o) % 4].has(c.suit)));
        if (safe.length) return safe.sort((a, b)=>g[b.suit].length - g[a.suit].length)[0];
    }
    // lowest card from longest suit
    const longest = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUITS"].filter((s)=>s !== ctx.trumpKnown || !nonTrump.length).filter((s)=>g[s].length).sort((a, b)=>g[b].length - g[a].length)[0];
    const suitCards = g[longest] ?? pool;
    return suitCards[suitCards.length - 1] ?? pool[0];
}
function chooseFollow(ctx, cards, hand) {
    const { d, v } = ctx;
    if (d === "easy" && Math.random() < 0.55) return cards[Math.floor(Math.random() * cards.length)];
    const plays = v.trick.plays;
    const curWinner = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["trickWinner"])(plays);
    const curWinPlay = plays.find((p)=>p.seat === curWinner);
    const isLast = plays.length === 3;
    const partnerWinning = curWinner === ctx.partner;
    if (partnerWinning) {
        const safe = isLast || d === "medium" || d === "easy" || curWinPlay.trumpPower || isBoss(ctx, curWinPlay.card, hand);
        if (safe) return lowest(ctx, cards, hand);
    }
    const winners = cards.filter((c)=>wouldWin(ctx, plays, c)).sort((a, b)=>cheapness(ctx, a) - cheapness(ctx, b));
    if (winners.length) {
        if (isLast) return winners[0];
        if (d === "medium") return winners[winners.length - 1].suit === winners[0].suit ? winners[winners.length - 1] : winners[0];
        const boss = winners.find((c)=>isBoss(ctx, c, hand));
        if (boss) return boss;
        const ledSuit = plays[0].card.suit;
        const sameSuit = winners.filter((c)=>c.suit === ledSuit);
        // ruff cheaply; otherwise contest with the strongest card of the led suit
        if (!sameSuit.length) return winners[0];
        return sameSuit[sameSuit.length - 1];
    }
    return lowest(ctx, cards, hand);
}
function decideReveal(ctx) {
    const { d, v } = ctx;
    if (d === "easy") return Math.random() < 0.5;
    const plays = v.trick.plays;
    const w = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["trickWinner"])(plays);
    const wPlay = plays.find((p)=>p.seat === w);
    if (w === ctx.partner) {
        if (d === "medium") return false;
        if (plays.length === 3 || isBoss(ctx, wPlay.card, v.hand)) return false;
    }
    return true;
}
function heuristicPlay(v, d) {
    const opt = v.legal.play;
    const ctx = buildCtx(v, d);
    if (opt.canReveal && decideReveal(ctx)) return {
        type: "reveal"
    };
    const all = [
        ...v.hand
    ];
    if (v.trump && v.trump.card && v.trump.holder === v.seat && !v.trump.returned && !v.trump.played) all.push(v.trump.card);
    const cards = all.filter((c)=>opt.cards.includes(c.id));
    if (cards.length === 1) return {
        type: "play",
        cardId: cards[0].id
    };
    const card = v.trick.plays.length === 0 ? chooseLead(ctx, cards, all) : chooseFollow(ctx, cards, all);
    return {
        type: "play",
        cardId: card.id
    };
}
/* ------------------------------------------------------------------ expert: determinized Monte Carlo */ function sampleWorld(v) {
    const me = v.seat;
    const known = new Set(v.hand.map((c)=>c.id));
    for (const t of v.completedTricks)for (const p of t.plays)known.add(p.card.id);
    for (const p of v.trick.plays)known.add(p.card.id);
    const t = v.trump;
    const reserveHidden = t && !t.returned && !t.played; // indicator sits in the area
    if (t?.card && reserveHidden) known.add(t.card.id);
    // revealed & returned: card is in holder's hand
    const pinned = [
        [],
        [],
        [],
        []
    ];
    if (t?.card && t.returned && t.holder !== me) {
        const inHolder = !v.completedTricks.some((tr)=>tr.plays.some((p)=>p.card.id === t.card.id)) && !v.trick.plays.some((p)=>p.card.id === t.card.id);
        if (inHolder) {
            pinned[t.holder].push(t.card);
            known.add(t.card.id);
        }
    }
    const unknown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createDeck"])().filter((c)=>!known.has(c.id));
    const ctx = buildCtx(v, "expert");
    const need = v.handCounts.map((n, s)=>s === me ? 0 : n - pinned[s].length);
    const needIndicator = !!(t && reserveHidden && !t.card); // hidden indicator owned by someone else
    for(let attempt = 0; attempt < 12; attempt++){
        const pool = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shuffle"])(unknown);
        let indicator = null;
        if (needIndicator) indicator = pool.pop() ?? null;
        const hands = [
            [],
            [],
            [],
            []
        ];
        let ok = true;
        for (const c of pool){
            const cands = [
                0,
                1,
                2,
                3
            ].filter((s)=>s !== me && hands[s].length < need[s] && (attempt > 8 || !ctx.voids[s].has(c.suit)));
            if (!cands.length) {
                ok = false;
                break;
            }
            // prefer the seat with most remaining need
            cands.sort((a, b)=>need[b] - hands[b].length - (need[a] - hands[a].length));
            hands[cands[Math.random() < 0.7 ? 0 : Math.floor(Math.random() * cands.length)]].push(c);
        }
        if (!ok) continue;
        hands[me] = v.hand.slice();
        for (const s of [
            0,
            1,
            2,
            3
        ])hands[s].push(...pinned[s]);
        const trump = t && (t.card || indicator) ? {
            holder: t.holder,
            card: t.card ?? indicator,
            revealed: t.revealed,
            revealedBy: t.revealedBy,
            returned: t.returned,
            played: t.played
        } : null;
        const st = {
            config: v.config,
            names: v.names,
            phase: v.phase,
            round: v.round,
            dealer: v.dealer,
            deck: [],
            hands,
            bidding: v.bidding,
            contract: v.contract,
            trump,
            trumpSelector: null,
            trumpStage: null,
            turn: v.turn,
            trick: {
                ...v.trick,
                plays: v.trick.plays.slice()
            },
            completedTricks: v.completedTricks.slice(),
            tricksWon: v.tricksWon.slice(),
            scores: [
                v.scores[0],
                v.scores[1]
            ],
            history: [],
            lastResult: null,
            winner: null,
            log: [],
            logSeq: 0,
            seq: 0,
            lastActionAt: 0
        };
        return st;
    }
    return null;
}
function rollout(st, me) {
    let guard = 0;
    while(st.phase === "play" && guard++ < 200){
        if (st.trick.winner !== null) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["applyActionMut"])(st, null, {
                type: "collect"
            });
            continue;
        }
        const actor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getActor"])(st);
        if (actor === null) break;
        const a = heuristicPlay((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getView"])(st, actor), "hard");
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["applyActionMut"])(st, actor, a);
    }
    const c = st.contract;
    if (c?.singleHand && c.bidder === me) return st.tricksWon[me];
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$scoring$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["teamOf"])(me);
    return st.tricksWon[t] + st.tricksWon[t + 2];
}
function expertPlay(v) {
    const opt = v.legal.play;
    const all = [
        ...v.hand
    ];
    if (v.trump?.card && v.trump.holder === v.seat && !v.trump.returned && !v.trump.played) all.push(v.trump.card);
    const cards = all.filter((c)=>opt.cards.includes(c.id));
    const candidates = cards.map((c)=>({
            type: "play",
            cardId: c.id
        }));
    if (opt.canReveal) candidates.push({
        type: "reveal"
    });
    if (candidates.length === 1) return candidates[0];
    const samples = candidates.length > 8 ? 14 : 22;
    const totals = new Array(candidates.length).fill(0);
    let used = 0;
    for(let i = 0; i < samples; i++){
        const world = sampleWorld(v);
        if (!world) continue;
        used++;
        candidates.forEach((cand, idx)=>{
            const st = structuredClone(world);
            try {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["applyActionMut"])(st, v.seat, cand);
                if (cand.type === "reveal") {
                    const a = heuristicPlay((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getView"])(st, v.seat), "hard");
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["applyActionMut"])(st, v.seat, a);
                }
                totals[idx] += rollout(st, v.seat);
            } catch  {
                totals[idx] -= 100;
            }
        });
    }
    if (!used) return heuristicPlay(v, "hard");
    let best = 0;
    for(let i = 1; i < candidates.length; i++)if (totals[i] > totals[best]) best = i;
    return candidates[best];
}
function aiDecide(v, d) {
    if (v.phase === "roundEnd" || v.phase === "gameOver") return null;
    if (v.legal.bid) return decideBid(v, d);
    if (v.legal.selectTrump) return decideTrump(v, d);
    if (v.legal.play) {
        if (d === "expert") return expertPlay(v);
        return heuristicPlay(v, d);
    }
    return null;
}
const DIFFICULTY_INFO = {
    easy: {
        label: "Easy",
        blurb: "Relaxed opponents. Loose calls, frequent random plays, no card memory."
    },
    medium: {
        label: "Medium",
        blurb: "Solid fundamentals: follows partner, wins cheaply, sensible calls."
    },
    hard: {
        label: "Hard",
        blurb: "Remembers every card, tracks voids, plays boss cards and draws trump."
    },
    expert: {
        label: "Expert",
        blurb: "Simulates possible hidden hands (Monte-Carlo) to find the best play."
    }
};
}),
"[project]/src/lib/game/cards.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RANKS",
    ()=>RANKS,
    "SUITS",
    ()=>SUITS,
    "SUIT_GLYPH",
    ()=>SUIT_GLYPH,
    "SUIT_NAME",
    ()=>SUIT_NAME,
    "cardLabel",
    ()=>cardLabel,
    "cardLongName",
    ()=>cardLongName,
    "createDeck",
    ()=>createDeck,
    "isRed",
    ()=>isRed,
    "makeCard",
    ()=>makeCard,
    "rankLabel",
    ()=>rankLabel,
    "rankName",
    ()=>rankName,
    "shuffle",
    ()=>shuffle,
    "sortHand",
    ()=>sortHand
]);
const SUITS = [
    "S",
    "H",
    "C",
    "D"
];
const RANKS = [
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14
];
const SUIT_NAME = {
    S: "Spades",
    H: "Hearts",
    D: "Diamonds",
    C: "Clubs"
};
const SUIT_GLYPH = {
    S: "♠\uFE0E",
    H: "♥\uFE0E",
    D: "♦\uFE0E",
    C: "♣\uFE0E"
};
function rankLabel(rank) {
    if (rank <= 10) return String(rank);
    return ({
        11: "J",
        12: "Q",
        13: "K",
        14: "A"
    })[rank];
}
function rankName(rank) {
    if (rank <= 10) return String(rank);
    return ({
        11: "Jack",
        12: "Queen",
        13: "King",
        14: "Ace"
    })[rank];
}
function isRed(suit) {
    return suit === "H" || suit === "D";
}
function makeCard(suit, rank) {
    return {
        id: `${rankLabel(rank)}${suit}`,
        suit,
        rank
    };
}
function createDeck() {
    const deck = [];
    for (const s of SUITS)for (const r of RANKS)deck.push(makeCard(s, r));
    return deck;
}
function shuffle(input, rng = Math.random) {
    const a = input.slice();
    for(let i = a.length - 1; i > 0; i--){
        const j = Math.floor(rng() * (i + 1));
        [a[i], a[j]] = [
            a[j],
            a[i]
        ];
    }
    return a;
}
const SUIT_ORDER = {
    S: 0,
    H: 1,
    C: 2,
    D: 3
};
function sortHand(cards) {
    return cards.slice().sort((a, b)=>SUIT_ORDER[a.suit] - SUIT_ORDER[b.suit] || b.rank - a.rank);
}
function cardLabel(c) {
    return `${rankLabel(c.rank)}${SUIT_GLYPH[c.suit]}`;
}
function cardLongName(c) {
    return `${rankName(c.rank)} of ${SUIT_NAME[c.suit]}`;
}
}),
"[project]/src/lib/game/engine.ts [app-ssr] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GameError",
    ()=>GameError,
    "SEATS",
    ()=>SEATS,
    "applyAction",
    ()=>applyAction,
    "applyActionMut",
    ()=>applyActionMut,
    "bidOptions",
    ()=>bidOptions,
    "createGame",
    ()=>createGame,
    "getActor",
    ()=>getActor,
    "getView",
    ()=>getView,
    "nextSeat",
    ()=>nextSeat,
    "partnerOf",
    ()=>partnerOf,
    "playOptions",
    ()=>playOptions,
    "playableCards",
    ()=>playableCards,
    "trickWinner",
    ()=>trickWinner,
    "trumpSuitIfRevealed",
    ()=>trumpSuitIfRevealed
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/game/cards.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/game/rules.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$scoring$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/game/scoring.ts [app-ssr] (ecmascript)");
;
;
;
;
class GameError extends Error {
}
const nextSeat = (s, n = 1)=>((s + n) % 4 + 4) % 4;
const partnerOf = (s)=>nextSeat(s, 2);
const SEATS = [
    0,
    1,
    2,
    3
];
function emptyBidding(stage) {
    return {
        stage,
        highest: null,
        holder: null,
        passed: [
            false,
            false,
            false,
            false
        ],
        acted: [
            false,
            false,
            false,
            false
        ],
        single: null,
        history: []
    };
}
function addLog(st, text, kind, seat) {
    st.logSeq += 1;
    st.log.push({
        id: st.logSeq,
        text,
        kind,
        seat
    });
    if (st.log.length > 80) st.log.splice(0, st.log.length - 80);
}
function createGame(names, config = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_RULES"], dealer = Math.floor(Math.random() * 4), rng = Math.random) {
    const st = {
        config,
        names: names.slice(0, 4),
        phase: "bid1",
        round: 0,
        dealer,
        deck: [],
        hands: [
            [],
            [],
            [],
            []
        ],
        bidding: emptyBidding(1),
        contract: null,
        trump: null,
        trumpSelector: null,
        trumpStage: null,
        turn: null,
        trick: {
            leader: nextSeat(dealer),
            plays: [],
            winner: null,
            completedAt: null
        },
        completedTricks: [],
        tricksWon: [
            0,
            0,
            0,
            0
        ],
        scores: [
            0,
            0
        ],
        history: [],
        lastResult: null,
        winner: null,
        log: [],
        logSeq: 0,
        seq: 0,
        lastActionAt: Date.now()
    };
    startRound(st, rng);
    return st;
}
function startRound(st, rng = Math.random) {
    st.round += 1;
    st.deck = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["shuffle"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createDeck"])(), rng);
    st.hands = [
        [],
        [],
        [],
        []
    ];
    st.bidding = emptyBidding(1);
    st.contract = null;
    st.trump = null;
    st.trumpSelector = null;
    st.trumpStage = null;
    st.trick = {
        leader: nextSeat(st.dealer),
        plays: [],
        winner: null,
        completedAt: null
    };
    st.completedTricks = [];
    st.tricksWon = [
        0,
        0,
        0,
        0
    ];
    st.lastResult = null;
    st.phase = "bid1";
    addLog(st, `Round ${st.round} — ${st.names[st.dealer]} deals 5 cards each.`, "deal");
    deal(st, 5);
    st.turn = nextSeat(st.dealer);
}
function deal(st, n) {
    for(let i = 1; i <= 4; i++){
        const seat = nextSeat(st.dealer, i);
        const cards = st.deck.splice(0, n);
        if (cards.length !== n) throw new GameError("Deck exhausted");
        st.hands[seat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sortHand"])([
            ...st.hands[seat],
            ...cards
        ]);
    }
}
function getActor(st) {
    switch(st.phase){
        case "bid1":
        case "bid2":
        case "bid3":
            return st.turn;
        case "trump":
            return st.trumpSelector;
        case "play":
            return st.trick.winner === null ? st.turn : null;
        default:
            return null;
    }
}
function bidOptions(st, seat) {
    if (!(st.phase === "bid1" || st.phase === "bid2" || st.phase === "bid3")) return null;
    if (st.turn !== seat) return null;
    const b = st.bidding;
    const cfg = st.config;
    let min;
    let canPass = true;
    let forcedReason = null;
    if (st.phase === "bid1") {
        min = Math.max(cfg.minBidStage1, (b.highest ?? 0) + 1);
        const passes = b.passed.filter(Boolean).length;
        if (b.highest === null && passes === 3) {
            canPass = false;
            forcedReason = "The first three players passed — you must make a call.";
        }
    } else if (st.phase === "bid2") {
        min = Math.max(cfg.minBidStage2, (b.highest ?? 0) + 1);
    } else {
        min = Math.max(cfg.minSingleHand, st.contract?.value ?? 0, (b.single?.value ?? 0) + 1);
    }
    const max = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TOTAL_TRICKS"];
    return {
        stage: b.stage,
        min,
        max,
        canBid: min <= max,
        canPass,
        forcedReason
    };
}
function playableCards(st, seat) {
    const hand = st.hands[seat];
    const t = st.trump;
    if (st.config.trumpCardMode === "playable-indicator" && t && t.holder === seat && !t.played && !t.returned) {
        return [
            ...hand,
            t.card
        ];
    }
    return hand;
}
function playOptions(st, seat) {
    if (st.phase !== "play" || st.turn !== seat || st.trick.winner !== null) return null;
    const cards = playableCards(st, seat);
    const lead = st.trick.plays[0]?.card.suit;
    let legal = cards;
    let mustFollow = false;
    if (lead) {
        const follow = cards.filter((c)=>c.suit === lead);
        if (follow.length) {
            legal = follow;
            mustFollow = true;
        }
    }
    const canReveal = !!(st.trump && !st.trump.revealed && lead && !mustFollow);
    return {
        cards: legal.map((c)=>c.id),
        canReveal,
        mustFollow
    };
}
function trumpSuitIfRevealed(st) {
    return st.trump && st.trump.revealed && st.trump.card ? st.trump.card.suit : null;
}
function trickWinner(plays) {
    const lead = plays[0].card.suit;
    const trumps = plays.filter((p)=>p.trumpPower);
    const pool = trumps.length ? trumps : plays.filter((p)=>p.card.suit === lead);
    let best = pool[0];
    for (const p of pool)if (p.card.rank > best.card.rank) best = p;
    return best.seat;
}
function revealTrump(st, by, auto = false) {
    const t = st.trump;
    if (!t || t.revealed) return;
    t.revealed = true;
    t.revealedBy = by;
    if (st.config.trumpCardMode === "reserve-return") {
        t.returned = true;
        st.hands[t.holder] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sortHand"])([
            ...st.hands[t.holder],
            t.card
        ]);
    }
    addLog(st, auto ? `Trump revealed automatically: ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUIT_NAME"][t.card.suit]} (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cardLongName"])(t.card)}).` : `${st.names[by]} called for Trump — ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SUIT_NAME"][t.card.suit]} is Trump! (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cardLongName"])(t.card)})`, "reveal", by);
}
/** reserve-return safety net: holder with an empty hand must get the indicator back. */ function ensurePlayable(st) {
    if (st.phase !== "play" || st.turn === null) return;
    const t = st.trump;
    if (t && !t.revealed && t.holder === st.turn && playableCards(st, st.turn).length === 0) {
        revealTrump(st, st.turn, true);
    }
}
function startStage2(st) {
    deal(st, 4);
    addLog(st, "Second deal — 4 more cards each. Team calling begins (minimum 10).", "deal");
    const c = st.contract;
    st.bidding = {
        ...emptyBidding(2),
        highest: c.value,
        holder: c.bidder,
        history: st.bidding.history
    };
    if (c.value >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TOTAL_TRICKS"]) {
        startStage3(st);
        return;
    }
    st.phase = "bid2";
    st.turn = nextEligible2(st, c.bidder);
    if (st.turn === null) startStage3(st);
}
function nextEligible2(st, from) {
    for(let i = 1; i <= 4; i++){
        const s = nextSeat(from, i);
        if (!st.bidding.passed[s] && s !== st.bidding.holder) return s;
    }
    return null;
}
function startStage3(st) {
    deal(st, 4);
    addLog(st, "Final deal — everyone holds 13 cards. Single Hand opportunity (minimum 10).", "deal");
    st.bidding = {
        ...emptyBidding(3),
        highest: st.contract.value,
        holder: st.contract.bidder,
        history: st.bidding.history
    };
    st.phase = "bid3";
    st.turn = nextSeat(st.dealer);
}
function startPlay(st) {
    st.phase = "play";
    const leader = st.config.firstLead === "caller" ? st.contract.bidder : nextSeat(st.dealer);
    st.trick = {
        leader,
        plays: [],
        winner: null,
        completedAt: null
    };
    st.turn = leader;
    const c = st.contract;
    addLog(st, `${st.names[c.bidder]}${c.singleHand ? " plays a SINGLE HAND of" : "'s team must win"} ${c.value} tricks. ${st.names[leader]} leads.`, "info");
    ensurePlayable(st);
}
function requireTrumpSelection(st, seat, stage) {
    if (st.trump && st.trump.holder !== seat) {
        // previous indicator returns to its owner's hand
        const old = st.trump;
        st.hands[old.holder] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$cards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["sortHand"])([
            ...st.hands[old.holder],
            old.card
        ]);
        addLog(st, `${st.names[old.holder]}'s hidden trump card returns to their hand.`, "trump", old.holder);
        st.trump = null;
    }
    if (st.trump && st.trump.holder === seat) return false;
    st.phase = "trump";
    st.trumpSelector = seat;
    st.trumpStage = stage;
    st.turn = seat;
    return true;
}
function afterTrumpSet(st) {
    const stage = st.trumpStage;
    st.trumpSelector = null;
    st.trumpStage = null;
    if (stage === 1) startStage2(st);
    else if (stage === 2) startStage3(st);
    else startPlay(st);
}
function endBid1(st) {
    const b = st.bidding;
    st.contract = {
        bidder: b.holder,
        value: b.highest,
        singleHand: false
    };
    addLog(st, `${st.names[b.holder]} wins the first call with ${b.highest}. Choose a trump card.`, "bid", b.holder);
    requireTrumpSelection(st, b.holder, 1);
}
function endBid2(st) {
    const b = st.bidding;
    st.contract = {
        bidder: b.holder,
        value: b.highest,
        singleHand: false
    };
    addLog(st, `Team call final: ${st.names[b.holder]}'s team at ${b.highest}.`, "bid", b.holder);
    if (!requireTrumpSelection(st, b.holder, 2)) startStage3(st);
}
function endBid3(st) {
    const s = st.bidding.single;
    if (s) {
        st.contract = {
            bidder: s.seat,
            value: s.value,
            singleHand: true
        };
        addLog(st, `${st.names[s.seat]} plays a SINGLE HAND of ${s.value}!`, "bid", s.seat);
        if (requireTrumpSelection(st, s.seat, 3)) return;
    }
    startPlay(st);
}
function applyBid(st, seat, action) {
    const opts = bidOptions(st, seat);
    if (!opts) throw new GameError("It is not your turn to call.");
    const b = st.bidding;
    if (action.type === "pass") {
        if (!opts.canPass) throw new GameError(opts.forcedReason ?? "You cannot pass now.");
        b.passed[seat] = true;
        b.acted[seat] = true;
        b.history.push({
            seat,
            stage: b.stage,
            kind: "pass"
        });
        addLog(st, `${st.names[seat]} passes.`, "pass", seat);
    } else {
        const v = Math.floor(action.value);
        if (!opts.canBid || v < opts.min || v > opts.max) throw new GameError(`Call must be between ${opts.min} and ${opts.max}.`);
        b.acted[seat] = true;
        b.history.push({
            seat,
            stage: b.stage,
            kind: "bid",
            value: v
        });
        if (st.phase === "bid3") {
            b.single = {
                seat,
                value: v
            };
            addLog(st, `${st.names[seat]} declares SINGLE HAND — ${v}!`, "bid", seat);
        } else {
            b.highest = v;
            b.holder = seat;
            if (st.phase === "bid2") st.contract = {
                bidder: seat,
                value: v,
                singleHand: false
            };
            addLog(st, `${st.names[seat]} calls ${v}${st.phase === "bid2" ? " for the team" : ""}.`, "bid", seat);
        }
    }
    if (st.phase === "bid1") {
        if (b.highest !== null && (b.highest >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TOTAL_TRICKS"] || SEATS.every((s)=>s === b.holder || b.passed[s]))) {
            endBid1(st);
            return;
        }
        for(let i = 1; i <= 4; i++){
            const s = nextSeat(seat, i);
            if (!b.passed[s]) {
                st.turn = s;
                return;
            }
        }
    } else if (st.phase === "bid2") {
        const holderTeam = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$scoring$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["teamOf"])(b.holder);
        const oppsPassed = SEATS.filter((s)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$scoring$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["teamOf"])(s) !== holderTeam).every((s)=>b.passed[s]);
        if (oppsPassed || b.highest >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TOTAL_TRICKS"]) {
            endBid2(st);
            return;
        }
        const n = nextEligible2(st, seat);
        if (n === null) endBid2(st);
        else st.turn = n;
    } else {
        if (b.acted.every(Boolean)) {
            endBid3(st);
            return;
        }
        st.turn = nextSeat(seat);
    }
}
function applySelectTrump(st, seat, cardId) {
    if (st.phase !== "trump" || st.trumpSelector !== seat) throw new GameError("You are not selecting trump.");
    const idx = st.hands[seat].findIndex((c)=>c.id === cardId);
    if (idx < 0) throw new GameError("That card is not in your hand.");
    const [card] = st.hands[seat].splice(idx, 1);
    st.trump = {
        holder: seat,
        card,
        revealed: false,
        revealedBy: null,
        returned: false,
        played: false
    };
    addLog(st, `${st.names[seat]} places a trump card face down.`, "trump", seat);
    afterTrumpSet(st);
}
function applyPlay(st, seat, cardId) {
    const opts = playOptions(st, seat);
    if (!opts) throw new GameError("It is not your turn to play.");
    if (!opts.cards.includes(cardId)) {
        throw new GameError(opts.mustFollow ? "You must follow the leading suit." : "That card cannot be played.");
    }
    const t = st.trump;
    let card;
    if (t && !t.returned && !t.played && t.holder === seat && t.card.id === cardId) {
        // playable-indicator mode: playing the face-down card reveals trump
        if (!t.revealed) revealTrump(st, seat);
        t.played = true;
        card = t.card;
    } else {
        const idx = st.hands[seat].findIndex((c)=>c.id === cardId);
        [card] = st.hands[seat].splice(idx, 1);
    }
    const trumpPower = !!(st.trump && st.trump.revealed && st.trump.card.suit === card.suit);
    st.trick.plays.push({
        seat,
        card,
        trumpPower
    });
    if (st.trick.plays.length === 4) {
        const w = trickWinner(st.trick.plays);
        st.trick.winner = w;
        st.trick.completedAt = Date.now();
        st.turn = null;
        addLog(st, `${st.names[w]} wins trick ${st.completedTricks.length + 1}.`, "trick", w);
    } else {
        st.turn = nextSeat(seat);
        ensurePlayable(st);
    }
}
function applyReveal(st, seat) {
    const opts = playOptions(st, seat);
    if (!opts) throw new GameError("It is not your turn.");
    if (!opts.canReveal) throw new GameError("You may only call for Trump when you cannot follow the leading suit.");
    revealTrump(st, seat);
}
function applyCollect(st) {
    if (st.phase !== "play" || st.trick.winner === null) throw new GameError("No trick to collect.");
    const w = st.trick.winner;
    st.tricksWon[w] += 1;
    st.completedTricks.push({
        leader: st.trick.leader,
        plays: st.trick.plays,
        winner: w
    });
    if (st.completedTricks.length >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TOTAL_TRICKS"]) {
        finishRound(st);
        return;
    }
    st.trick = {
        leader: w,
        plays: [],
        winner: null,
        completedAt: null
    };
    st.turn = w;
    ensurePlayable(st);
}
function finishRound(st) {
    const res = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$scoring$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["scoreRound"])(st.round, st.contract, st.tricksWon, st.config);
    st.scores = [
        st.scores[0] + res.deltas[0],
        st.scores[1] + res.deltas[1]
    ];
    st.lastResult = res;
    st.history.push(res);
    st.turn = null;
    addLog(st, `Round ${st.round}: Team A ${res.deltas[0] >= 0 ? "+" : ""}${res.deltas[0]}, Team B ${res.deltas[1] >= 0 ? "+" : ""}${res.deltas[1]}.`, "score");
    const w = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$scoring$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["matchWinner"])(st.scores, st.config.targetScore, res.callerTeam);
    if (w !== null) {
        st.winner = w;
        st.phase = "gameOver";
        addLog(st, `Team ${w === 0 ? "A" : "B"} wins the match!`, "score");
    } else {
        st.phase = "roundEnd";
    }
}
function applyActionMut(st, seat, action, rng) {
    switch(action.type){
        case "bid":
        case "pass":
            applyBid(st, seat, action);
            break;
        case "selectTrump":
            applySelectTrump(st, seat, action.cardId);
            break;
        case "play":
            applyPlay(st, seat, action.cardId);
            break;
        case "reveal":
            applyReveal(st, seat);
            break;
        case "collect":
            applyCollect(st);
            break;
        case "nextRound":
            if (st.phase !== "roundEnd") throw new GameError("Round is not over.");
            st.dealer = nextSeat(st.dealer);
            startRound(st, rng);
            break;
        default:
            throw new GameError("Unknown action");
    }
    st.seq += 1;
    st.lastActionAt = Date.now();
}
function applyAction(st, seat, action) {
    const copy = structuredClone(st);
    applyActionMut(copy, seat, action);
    return copy;
}
function getView(st, seat) {
    const t = st.trump;
    return {
        seat,
        names: st.names,
        phase: st.phase,
        round: st.round,
        dealer: st.dealer,
        hand: st.hands[seat],
        handCounts: st.hands.map((h)=>h.length),
        bidding: st.bidding,
        contract: st.contract,
        trump: t ? {
            holder: t.holder,
            revealed: t.revealed,
            revealedBy: t.revealedBy,
            returned: t.returned,
            played: t.played,
            card: t.revealed || t.holder === seat ? t.card : null
        } : null,
        trumpSelector: st.trumpSelector,
        trumpStage: st.trumpStage,
        turn: getActor(st),
        trick: st.trick,
        completedTricks: st.completedTricks,
        tricksWon: st.tricksWon,
        scores: st.scores,
        history: st.history,
        lastResult: st.lastResult,
        winner: st.winner,
        log: st.log.slice(-40),
        config: st.config,
        legal: {
            bid: bidOptions(st, seat),
            play: playOptions(st, seat),
            selectTrump: st.phase === "trump" && st.trumpSelector === seat
        },
        seq: st.seq
    };
}
}),
"[project]/src/lib/game/scoring.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "matchWinner",
    ()=>matchWinner,
    "opponentTarget",
    ()=>opponentTarget,
    "scoreRound",
    ()=>scoreRound,
    "teamOf",
    ()=>teamOf
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/game/rules.ts [app-ssr] (ecmascript)");
;
const teamOf = (s)=>s % 2;
function opponentTarget(value, config) {
    if (config.opponentTargetMode === "fixed") return config.opponentFixedTarget;
    return Math.max(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2f$rules$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TOTAL_TRICKS"] - value);
}
function scoreRound(round, contract, tricksWon, config) {
    const callerTeam = teamOf(contract.bidder);
    const oppTeam = 1 - callerTeam;
    const teamTricks = [
        tricksWon[0] + tricksWon[2],
        tricksWon[1] + tricksWon[3]
    ];
    const callerTricks = contract.singleHand ? tricksWon[contract.bidder] : teamTricks[callerTeam];
    const callerTarget = contract.value;
    const callerSuccess = callerTricks >= callerTarget;
    let callerPoints;
    if (callerSuccess) {
        callerPoints = callerTarget + (contract.singleHand ? config.singleHandBonus : 0);
    } else {
        callerPoints = -(callerTarget + (contract.singleHand && config.singleHandFailIncludesBonus ? config.singleHandBonus : 0));
    }
    const oppTricks = teamTricks[oppTeam];
    const oppTarget = opponentTarget(contract.value, config);
    const oppSuccess = oppTricks >= oppTarget;
    const oppPoints = oppSuccess ? oppTarget : -oppTarget;
    const deltas = [
        0,
        0
    ];
    deltas[callerTeam] += callerPoints;
    deltas[oppTeam] += oppPoints;
    return {
        round,
        contract,
        callerTeam,
        callerTricks,
        callerTarget,
        callerSuccess,
        callerPoints,
        oppTeam,
        oppTricks,
        oppTarget,
        oppSuccess,
        oppPoints,
        deltas,
        teamTricks
    };
}
function matchWinner(scores, target, callerTeam) {
    const a = scores[0] >= target;
    const b = scores[1] >= target;
    if (!a && !b) return null;
    if (a && !b) return 0;
    if (b && !a) return 1;
    if (scores[0] === scores[1]) return callerTeam;
    return scores[0] > scores[1] ? 0 : 1;
}
}),
];

//# sourceMappingURL=src_0qlu04v828luk._.js.map