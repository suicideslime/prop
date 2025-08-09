(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [72],
    {
        137: (e, t, a) => {
            "use strict";
            a.d(t, { A: () => n });
            var r = a(748),
                o = {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: 24,
                    height: 24,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 2,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                };
            let s = (e) =>
                    e
                        .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
                        .toLowerCase()
                        .trim(),
                n = (e, t) => {
                    let a = (0, r.forwardRef)((a, n) => {
                        let {
                            color: l = "currentColor",
                            size: d = 24,
                            strokeWidth: i = 2,
                            absoluteStrokeWidth: u,
                            className: c = "",
                            children: m,
                            ...h
                        } = a;
                        return (0, r.createElement)(
                            "svg",
                            {
                                ref: n,
                                ...o,
                                width: d,
                                height: d,
                                stroke: l,
                                strokeWidth: u
                                    ? (24 * Number(i)) / Number(d)
                                    : i,
                                className: [
                                    "lucide",
                                    "lucide-".concat(s(e)),
                                    c,
                                ].join(" "),
                                ...h,
                            },
                            [
                                ...t.map((e) => {
                                    let [t, a] = e;
                                    return (0, r.createElement)(t, a);
                                }),
                                ...(Array.isArray(m) ? m : [m]),
                            ]
                        );
                    });
                    return (a.displayName = "".concat(e)), a;
                };
        },
        2833: (e, t, a) => {
            "use strict";
            a.d(t, { A: () => i, AuthProvider: () => d });
            var r = a(1696),
                o = a(748),
                s = a(6830),
                n = a(8943);
            let l = (0, o.createContext)(void 0);
            function d(e) {
                let { children: t } = e,
                    [a, d] = (0, o.useState)(null),
                    [i, u] = (0, o.useState)(!0),
                    [c, m] = (0, o.useState)(null),
                    [h, p] = (0, o.useState)(!1),
                    f = (0, s.useRouter)();
                (0, o.useEffect)(() => {
                    g();
                }, []);
                let g = async () => {
                        try {
                            let e = localStorage.getItem("token");
                            if (!e) return;
                            n.y.setAuthToken(e);
                            let t = await n.y.getCurrentUser();
                            t ? (d(t), p(!0)) : (n.y.setAuthToken(null), p(!1));
                        } catch (e) {
                            console.error("Auth check error:", e),
                                localStorage.removeItem("token"),
                                n.y.setAuthToken(null),
                                p(!1);
                        } finally {
                            u(!1);
                        }
                    },
                    y = async (e, t) => {
                        try {
                            let a = await n.y.login(e, t);
                            d(a.user), p(!0);
                        } catch (e) {
                            var a, r;
                            throw (
                                (console.error("Login error:", e),
                                Error(
                                    (null == (r = e.response) ||
                                    null == (a = r.data)
                                        ? void 0
                                        : a.message) ||
                                        e.message ||
                                        "Login failed. Please try again."
                                ))
                            );
                        }
                    },
                    x = async (e, t, a, r) => {
                        try {
                            let o = await n.y.signup({
                                name: e,
                                email: t,
                                password: a,
                                role: r,
                            });
                            d(o.user), p(!0);
                        } catch (e) {
                            var o, s;
                            throw Error(
                                (null == (s = e.response) ||
                                null == (o = s.data)
                                    ? void 0
                                    : o.message) ||
                                    e.message ||
                                    "Registration failed. Please try again."
                            );
                        }
                    },
                    w = async () => {
                        try {
                            await n.y.logout();
                        } catch (e) {
                            console.error("Logout error:", e);
                        } finally {
                            d(null), p(!1), f.push("/login");
                        }
                    },
                    v = async (e) => {
                        try {
                            m(null);
                            let t = await n.y.updateProfile(e);
                            d(t);
                        } catch (r) {
                            var t, a;
                            let e =
                                (null == (a = r.response) ||
                                null == (t = a.data)
                                    ? void 0
                                    : t.message) ||
                                r.message ||
                                "Failed to update profile.";
                            throw (m(e), Error(e));
                        }
                    },
                    k = async (e, t) => {
                        try {
                            m(null), await n.y.changePassword(e, t);
                        } catch (t) {
                            var a, r;
                            let e =
                                (null == (r = t.response) ||
                                null == (a = r.data)
                                    ? void 0
                                    : a.message) ||
                                t.message ||
                                "Failed to change password.";
                            throw (m(e), Error(e));
                        }
                    };
                return (0, r.jsx)(l.Provider, {
                    value: {
                        user: a,
                        loading: i,
                        error: c,
                        login: y,
                        signup: x,
                        logout: w,
                        updateProfile: v,
                        changePassword: k,
                        isLoggedIn: h,
                    },
                    children: t,
                });
            }
            function i() {
                let e = (0, o.useContext)(l);
                if (void 0 === e)
                    throw Error("useAuth must be used within an AuthProvider");
                return e;
            }
        },
        4473: (e, t, a) => {
            "use strict";
            Object.defineProperty(t, "__esModule", { value: !0 }),
                Object.defineProperty(t, "useMergedRef", {
                    enumerable: !0,
                    get: function () {
                        return o;
                    },
                });
            let r = a(748);
            function o(e, t) {
                let a = (0, r.useRef)(null),
                    o = (0, r.useRef)(null);
                return (0, r.useCallback)(
                    (r) => {
                        if (null === r) {
                            let e = a.current;
                            e && ((a.current = null), e());
                            let t = o.current;
                            t && ((o.current = null), t());
                        } else
                            e && (a.current = s(e, r)),
                                t && (o.current = s(t, r));
                    },
                    [e, t]
                );
            }
            function s(e, t) {
                if ("function" != typeof e)
                    return (
                        (e.current = t),
                        () => {
                            e.current = null;
                        }
                    );
                {
                    let a = e(t);
                    return "function" == typeof a ? a : () => e(null);
                }
            }
            ("function" == typeof t.default ||
                ("object" == typeof t.default && null !== t.default)) &&
                void 0 === t.default.__esModule &&
                (Object.defineProperty(t.default, "__esModule", { value: !0 }),
                Object.assign(t.default, t),
                (e.exports = t.default));
        },
        4913: (e, t, a) => {
            Promise.resolve().then(a.bind(a, 9170));
        },
        6439: (e, t, a) => {
            "use strict";
            a.d(t, { A: () => r });
            let r = (0, a(137).A)("Building2", [
                [
                    "path",
                    {
                        d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",
                        key: "1b4qmf",
                    },
                ],
                [
                    "path",
                    {
                        d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",
                        key: "i71pzd",
                    },
                ],
                [
                    "path",
                    {
                        d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",
                        key: "10jefs",
                    },
                ],
                ["path", { d: "M10 6h4", key: "1itunk" }],
                ["path", { d: "M10 10h4", key: "tcdvrf" }],
                ["path", { d: "M10 14h4", key: "kelpxr" }],
                ["path", { d: "M10 18h4", key: "1ulq68" }],
            ]);
        },
        6830: (e, t, a) => {
            "use strict";
            var r = a(4306);
            a.o(r, "useParams") &&
                a.d(t, {
                    useParams: function () {
                        return r.useParams;
                    },
                }),
                a.o(r, "useRouter") &&
                    a.d(t, {
                        useRouter: function () {
                            return r.useRouter;
                        },
                    }),
                a.o(r, "useSearchParams") &&
                    a.d(t, {
                        useSearchParams: function () {
                            return r.useSearchParams;
                        },
                    });
        },
        7458: (e, t, a) => {
            "use strict";
            function r() {
                for (var e, t, a = 0, r = "", o = arguments.length; a < o; a++)
                    (e = arguments[a]) &&
                        (t = (function e(t) {
                            var a,
                                r,
                                o = "";
                            if ("string" == typeof t || "number" == typeof t)
                                o += t;
                            else if ("object" == typeof t)
                                if (Array.isArray(t)) {
                                    var s = t.length;
                                    for (a = 0; a < s; a++)
                                        t[a] &&
                                            (r = e(t[a])) &&
                                            (o && (o += " "), (o += r));
                                } else
                                    for (r in t)
                                        t[r] && (o && (o += " "), (o += r));
                            return o;
                        })(e)) &&
                        (r && (r += " "), (r += t));
                return r;
            }
            a.d(t, { $: () => r, A: () => o });
            let o = r;
        },
        8538: (e, t, a) => {
            "use strict";
            a.d(t, { F: () => s });
            var r = a(3967);
            let o = "http://localhost:3002/api",
                s = r.A.create({
                    baseURL: o,
                    headers: { "Content-Type": "application/json" },
                });
            console.log("API Base URL:", o),
                s.interceptors.request.use(
                    (e) => {
                        let t = localStorage.getItem("token");
                        return (
                            t &&
                                (e.headers.Authorization = "Bearer ".concat(t)),
                            e
                        );
                    },
                    (e) => Promise.reject(e)
                ),
                s.interceptors.response.use(
                    (e) => e,
                    async (e) => {
                        var t;
                        let a = e.config;
                        if (
                            (null == (t = e.response) ? void 0 : t.status) ===
                                401 &&
                            !a._retry
                        ) {
                            a._retry = !0;
                            try {
                                let { token: e } = (
                                    await s.post("/auth/refresh-token")
                                ).data;
                                return (
                                    localStorage.setItem("token", e),
                                    (a.headers.Authorization = "Bearer ".concat(
                                        e
                                    )),
                                    s(a)
                                );
                            } catch (e) {
                                return (
                                    localStorage.removeItem("token"),
                                    (window.location.href = "/login"),
                                    Promise.reject(e)
                                );
                            }
                        }
                        return Promise.reject(e);
                    }
                );
        },
        8943: (e, t, a) => {
            "use strict";
            a.d(t, { y: () => o });
            var r = a(8538);
            let o = {
                async login(e, t) {
                    try {
                        let a = await r.F.post("/auth/login", {
                            email: e,
                            password: t,
                        });
                        return (
                            a.data.data.token &&
                                (localStorage.setItem(
                                    "token",
                                    a.data.data.token
                                ),
                                (r.F.defaults.headers.common.Authorization =
                                    "Bearer ".concat(a.data.token))),
                            {
                                user: {
                                    id: a.data.data.user.id,
                                    name: a.data.data.user.full_name,
                                    email: a.data.data.user.email,
                                    role: a.data.data.user.role,
                                    createdAt: new Date().toISOString(),
                                    updatedAt: new Date().toISOString(),
                                },
                                token: a.data.token,
                            }
                        );
                    } catch (e) {
                        var a;
                        throw (
                            (console.error(
                                "Login error (frontend):",
                                (null == e || null == (a = e.response)
                                    ? void 0
                                    : a.data) || e
                            ),
                            e)
                        );
                    }
                },
                async signup(e) {
                    try {
                        let t = await r.F.post("/auth/register", {
                            full_name: e.name,
                            email: e.email,
                            password: e.password,
                            role: e.role,
                        });
                        return (
                            console.log("Signup response:", t.data),
                            t.data.data.token &&
                                (localStorage.setItem(
                                    "token",
                                    t.data.data.token
                                ),
                                (r.F.defaults.headers.common.Authorization =
                                    "Bearer ".concat(t.data.token))),
                            {
                                user: {
                                    id: t.data.data.user.id,
                                    name:
                                        t.data.data.user.full_name ||
                                        t.data.user.name,
                                    email: t.data.data.user.email,
                                    role: t.data.data.user.role,
                                    createdAt: new Date().toISOString(),
                                    updatedAt: new Date().toISOString(),
                                },
                                token: t.data.token,
                            }
                        );
                    } catch (e) {
                        var t;
                        throw (
                            (console.error(
                                "Register error:",
                                (null == e || null == (t = e.response)
                                    ? void 0
                                    : t.data) || e
                            ),
                            e)
                        );
                    }
                },
                async logout() {
                    try {
                        await r.F.post("/auth/logout");
                    } finally {
                        localStorage.removeItem("token"),
                            delete r.F.defaults.headers.common.Authorization;
                    }
                },
                async getCurrentUser() {
                    try {
                        var e, t, a, o, s, n, l;
                        if (!localStorage.getItem("token")) return null;
                        let d = await r.F.get("/auth/me");
                        return {
                            id:
                                (null == (e = d.data.data) ? void 0 : e.id) ||
                                d.data.id,
                            name:
                                (null == (t = d.data.data)
                                    ? void 0
                                    : t.full_name) ||
                                d.data.full_name ||
                                d.data.name,
                            email:
                                (null == (a = d.data.data)
                                    ? void 0
                                    : a.email) || d.data.email,
                            role:
                                (null == (o = d.data.data) ? void 0 : o.role) ||
                                d.data.role,
                            phone:
                                (null == (s = d.data.data)
                                    ? void 0
                                    : s.phone_number) || d.data.phone_number,
                            createdAt:
                                (null == (n = d.data.data)
                                    ? void 0
                                    : n.created_at) ||
                                d.data.created_at ||
                                new Date().toISOString(),
                            updatedAt:
                                (null == (l = d.data.data)
                                    ? void 0
                                    : l.updated_at) ||
                                d.data.updated_at ||
                                new Date().toISOString(),
                        };
                    } catch (e) {
                        return (
                            console.error("Get current user error:", e), null
                        );
                    }
                },
                async updateProfile(e) {
                    let t = await r.F.patch("/auth/profile", e);
                    return {
                        id: t.data.id,
                        name: t.data.full_name || t.data.name,
                        email: t.data.email,
                        role: t.data.role,
                        phone: t.data.phone_number,
                        createdAt:
                            t.data.created_at || new Date().toISOString(),
                        updatedAt:
                            t.data.updated_at || new Date().toISOString(),
                    };
                },
                async changePassword(e, t) {
                    await r.F.post("/auth/change-password", {
                        currentPassword: e,
                        newPassword: t,
                    });
                },
                async verifyEmail(e) {
                    await r.F.post("/auth/verify-email", { token: e });
                },
                async resendVerificationEmail() {
                    await r.F.post("/auth/resend-verification");
                },
                async forgotPassword(e) {
                    await r.F.post("/auth/forgot-password", { email: e });
                },
                async resetPassword(e, t) {
                    await r.F.post("/auth/reset-password", {
                        token: e,
                        password: t,
                    });
                },
                async socialLogin(e, t) {
                    let a = await r.F.post("/auth/".concat(e), { token: t });
                    return (
                        localStorage.setItem("token", a.data.token),
                        (r.F.defaults.headers.common.Authorization =
                            "Bearer ".concat(a.data.token)),
                        {
                            id: a.data.user.id,
                            name: a.data.user.full_name || a.data.user.name,
                            email: a.data.user.email,
                            role: a.data.user.role,
                            createdAt: new Date().toISOString(),
                            updatedAt: new Date().toISOString(),
                        }
                    );
                },
                setAuthToken(e) {
                    e
                        ? (r.F.defaults.headers.common.Authorization =
                              "Bearer ".concat(e))
                        : delete r.F.defaults.headers.common.Authorization;
                },
            };
        },
        9112: (e, t, a) => {
            "use strict";
            a.d(t, { A: () => r });
            let r = (0, a(137).A)("Search", [
                ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
                ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }],
            ]);
        },
        9170: (e, t, a) => {
            "use strict";
            a.r(t), a.d(t, { default: () => m });
            var r = a(1696),
                o = a(8408),
                s = a(748),
                n = a(717),
                l = a.n(n),
                d = a(2833),
                i = a(9112),
                u = a(6439),
                c = a(6830);
            function m() {
                let { login: e, loading: t, error: a, user: n } = (0, d.A)(),
                    [m, h] = (0, s.useState)(!1),
                    p = (0, c.useRouter)(),
                    [f, g] = (0, s.useState)({ email: "", password: "" });
                (0, s.useEffect)(() => {
                    n && p.push("/home");
                }, [n]);
                let y = async (t) => {
                        t.preventDefault(), h(!0);
                        try {
                            await e(f.email, f.password),
                                o.oR.success("User verified"),
                                p.push("/home");
                        } catch (e) {
                            console.log(e, "rr"),
                                o.oR.error(null == e ? void 0 : e.message);
                        } finally {
                            h(!1);
                        }
                    },
                    x = (e) => {
                        let { name: t, value: a } = e.target;
                        g((e) => ({ ...e, [t]: a }));
                    };
                return (0, r.jsxs)("div", {
                    className:
                        "min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8",
                    children: [
                        (0, r.jsx)("div", {
                            className: "sm:mx-auto sm:w-full sm:max-w-md",
                            children: (0, r.jsxs)("div", {
                                className: "text-center",
                                children: [
                                    (0, r.jsx)("h2", {
                                        className:
                                            "text-3xl font-extrabold text-gray-900 mb-2",
                                        children: "Welcome Back",
                                    }),
                                    (0, r.jsx)("p", {
                                        className: "text-sm text-gray-600",
                                        children:
                                            "Sign in to your Propitious Home Finder account",
                                    }),
                                ],
                            }),
                        }),
                        (0, r.jsx)("div", {
                            className: "mt-8 sm:mx-auto sm:w-full sm:max-w-md",
                            children: (0, r.jsxs)("div", {
                                className:
                                    "bg-white py-8 px-4 shadow-xl rounded-lg sm:px-10",
                                children: [
                                    (0, r.jsxs)("form", {
                                        className: "space-y-6",
                                        onSubmit: y,
                                        children: [
                                            a &&
                                                (0, r.jsx)("div", {
                                                    className:
                                                        "bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md",
                                                    children: a,
                                                }),
                                            (0, r.jsxs)("div", {
                                                children: [
                                                    (0, r.jsx)("label", {
                                                        htmlFor: "email",
                                                        className:
                                                            "block text-sm font-medium text-gray-700",
                                                        children:
                                                            "Email address",
                                                    }),
                                                    (0, r.jsx)("div", {
                                                        className: "mt-1",
                                                        children: (0, r.jsx)(
                                                            "input",
                                                            {
                                                                id: "email",
                                                                name: "email",
                                                                type: "email",
                                                                autoComplete:
                                                                    "email",
                                                                required: !0,
                                                                value: f.email,
                                                                onChange: x,
                                                                className:
                                                                    "appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500",
                                                                placeholder:
                                                                    "Enter your email address",
                                                            }
                                                        ),
                                                    }),
                                                ],
                                            }),
                                            (0, r.jsxs)("div", {
                                                children: [
                                                    (0, r.jsx)("label", {
                                                        htmlFor: "password",
                                                        className:
                                                            "block text-sm font-medium text-gray-700",
                                                        children: "Password",
                                                    }),
                                                    (0, r.jsx)("div", {
                                                        className: "mt-1",
                                                        children: (0, r.jsx)(
                                                            "input",
                                                            {
                                                                id: "password",
                                                                name: "password",
                                                                type: "password",
                                                                autoComplete:
                                                                    "current-password",
                                                                required: !0,
                                                                value: f.password,
                                                                onChange: x,
                                                                className:
                                                                    "appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500",
                                                                placeholder:
                                                                    "Enter your password",
                                                            }
                                                        ),
                                                    }),
                                                ],
                                            }),
                                            (0, r.jsx)("div", {
                                                className:
                                                    "flex items-center justify-between",
                                                children: (0, r.jsx)("div", {
                                                    className: "text-sm",
                                                    children: (0, r.jsx)(l(), {
                                                        href: "/forgot-password",
                                                        className:
                                                            "text-xs text-indigo-600 hover:text-indigo-500",
                                                        children:
                                                            "Forgot password?",
                                                    }),
                                                }),
                                            }),
                                            (0, r.jsx)("div", {
                                                children: (0, r.jsx)("button", {
                                                    type: "submit",
                                                    disabled: m,
                                                    className:
                                                        "w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed",
                                                    children: m
                                                        ? "Signing in..."
                                                        : "Sign in",
                                                }),
                                            }),
                                            (0, r.jsx)("div", {
                                                className: "text-center",
                                                children: (0, r.jsxs)("p", {
                                                    className:
                                                        "text-sm text-gray-600",
                                                    children: [
                                                        "Don't have an account?",
                                                        " ",
                                                        (0, r.jsx)(l(), {
                                                            href: "/signup",
                                                            className:
                                                                "font-medium text-indigo-600 hover:text-indigo-500",
                                                            children:
                                                                "Create one here",
                                                        }),
                                                    ],
                                                }),
                                            }),
                                        ],
                                    }),
                                    (0, r.jsxs)("div", {
                                        className:
                                            "mt-6 pt-6 border-t border-gray-200",
                                        children: [
                                            (0, r.jsx)("p", {
                                                className:
                                                    "text-xs text-gray-500 text-center mb-3",
                                                children:
                                                    "Whether you're looking for a home or listing your property",
                                            }),
                                            (0, r.jsxs)("div", {
                                                className:
                                                    "flex justify-center space-x-4",
                                                children: [
                                                    (0, r.jsxs)("div", {
                                                        className:
                                                            "flex items-center text-xs text-gray-600",
                                                        children: [
                                                            (0, r.jsx)(i.A, {
                                                                className:
                                                                    "w-3 h-3 mr-1",
                                                            }),
                                                            (0, r.jsx)("span", {
                                                                children:
                                                                    "Tenants",
                                                            }),
                                                        ],
                                                    }),
                                                    (0, r.jsxs)("div", {
                                                        className:
                                                            "flex items-center text-xs text-gray-600",
                                                        children: [
                                                            (0, r.jsx)(u.A, {
                                                                className:
                                                                    "w-3 h-3 mr-1",
                                                            }),
                                                            (0, r.jsx)("span", {
                                                                children:
                                                                    "Hosts",
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        }),
                    ],
                });
            }
        },
    },
    (e) => {
        var t = (t) => e((e.s = t));
        e.O(0, [3967, 8408, 717, 8826, 5575, 7358], () => t(4913)),
            (_N_E = e.O());
    },
]);
