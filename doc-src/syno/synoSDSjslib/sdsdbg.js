/* Copyright (c) 2020 Synology Inc. All rights reserved. */

! function() {
    function t(t) {
        var e, n, s = {},
            o = t.split("&");
        for (e = 0; e < o.length; ++e) s[(n = o[e].split("="))[0]] = decodeURIComponent(n[1]);
        return s
    }
    Array.prototype.indexOf || (Array.prototype.indexOf = function(t, e) {
        if (null === this) throw new TypeError;
        var n = Object(this),
            s = n.length >>> 0;
        if (0 === s) return -1;
        if (e = Number(e), isNaN(e) ? e = 0 : 0 !== e && isFinite(e) && (e = (e > 0 ? 1 : -1) * Math.floor(Math.abs(e))), e > s) return -1;
        for (var o = e >= 0 ? e : Math.max(s - Math.abs(e), 0); o < s; o++)
            if (o in n && n[o] === t) return o;
        return -1
    });
    var e, n = function() {
            var e = document.currentScript;
            if (!e && document.querySelector && (e = document.querySelector('script[src*="sdsdbg.js?')), !e) {
                var n = e.src,
                    s = n.lastIndexOf("?");
                if (-1 !== s) return t(n.substr(s + 1))
            }
            return {}
        }(),
        s = "true" === n.keep_prototype_js,
        o = {
            Prototype: "scripts/prototype-1.7.3/DebugJSFileList.js",
            EXT: "scripts/ext-3/DebugJSFileList.js",
            Vue: "scripts/vue/DebugJSFileList.js",
            SynoVueComponents: "scripts/syno-vue-components/DebugJSFileList.js",
            SDSVendor: "synoSDSjslib/js/vendor/JSFileList.js",
            SDS: "synoSDSjslib/js/nodejs/JSFileList.js",
            Desktop: "webman/sds/JSFileList.js",
            Login: "webman/login/js/JSFileList.js",
            SDSCommon: "webman/sds/Common/JSFileList.js"
        },
        r = [o.EXT, o.Vue, o.SynoVueComponents, o.SDSVendor, o.SDS, o.SDSCommon, o.Login, o.Desktop],
        i = void 0 !== t(location.search.substr(1)).skip_jsfilelist,
        u = !1,
        a = [],
        c = "async" in document.scripts[0];
    e = {
        Prototype: ["scripts/ext-3/ux/ux-syno-polyfill.js", "scripts/prototype-1.7.3/prototype.js"],
        EXT: ["scripts/ext-3/adapter/ext/ext-base.js", "scripts/ext-3/ext-all.js", "scripts/ext-3/ux/ux-all.js", "scripts/scrollbar/flexcroll.js"],
        Vue: ["scripts/vue/vue.js", "scripts/vuex/vuex.js", "scripts/vue-router/vue-router.js"],
        SynoVueComponents: ["scripts/syno-vue-components/syno-vue-components.min.js"],
        SDSVendor: ["synoSDSjslib/vendor.js"],
        SDS: ["synoSDSjslib/sds.js"],
        SDSCommon: ["webman/sds-common.js"],
        Desktop: ["webman/desktop.js", "webman/desktop/dist/dsm.desktop.bundle.js"],
        Login: ["webman/login-vue.js", "webman/login-init.js"]
    }, s && r.unshift(o.Prototype);
    var p = [];

    function l(t, e, n) {
        var s = document.createElement("script");

        function o(o) {
            "function" == typeof e && e.call(n || window, o, t), s.onerror = null, s.onreadystatechange ? s.onreadystatechange = null : s.onload = null
        }
        s.type = "text/javascript", s.onerror = function() {
            o(!1)
        }, c ? (s.async = !1, s.src = t, s.onload = function() {
            o(!0)
        }, document.head.appendChild(s)) : (s.onreadystatechange = function() {
            for (; p[0] && "loaded" === p[0].readyState;) {
                var t = p.shift();
                document.getElementsByTagName("head")[0].appendChild(t)
            }
            var e = this.readyState;
            e && "complete" !== e || o(!0)
        }, p.push(s), s.src = t)
    }

    function S(t, e, n) {
        var s, o = [],
            r = 0;

        function i(s, i) {
            r++, s || o.push(i), r !== t.length || "function" == typeof e && e.call(n || window, 0 === o.length, o)
        }
        for (s = 0; s < t.length; s++) l(t[s], i, this)
    }

    function d(t, s) {
        t || (a = s.concat()),
            function() {
                if (u) return;
                u = !0;
                var t = ["EXT", "Vue", "SynoVueComponents", "SDSVendor", "SDS", "SDSCommon", "Desktop", "Login"];
                "true" === n.keep_prototype_js && t.unshift("Prototype");
                for (var s = [], r = 0; r < t.length; r++) {
                    var i = t[r],
                        c = i + "FileList";
                    p = o[i], -1 !== a.indexOf(p) && (SYNO.SDS.DebugInitiator[c] = e[i]), s = s.concat(SYNO.SDS.DebugInitiator[c])
                }
                var p;
                S(s, f, this)
            }()
    }

    function f() {}! function(t, e) {
        var n, s, o = e.split(".");
        for (s = 0; s < o.length; ++s) void 0 === t[n = o[s]] && (t[n] = {}), t = t[n]
    }(window, "SYNO.SDS.DebugInitiator"), i ? d(!1, r) : S(r, d, this)
}();