/* Copyright (c) 2020 Synology Inc. All rights reserved. */

(function(i, b) {
    if (i.setImmediate) {
        return
    }
    var c = 1;
    var o = {};
    var h = false;
    var r = i.document;
    var l;

    function d(s) {
        o[c] = f.apply(b, s);
        return c++
    }

    function f(t) {
        var s = [].slice.call(arguments, 1);
        return function() {
            if (typeof t === "function") {
                t.apply(b, s)
            } else {
                (new Function("" + t))()
            }
        }
    }

    function a(t) {
        if (h) {
            setTimeout(f(a, t), 0)
        } else {
            var s = o[t];
            if (s) {
                h = true;
                try {
                    s()
                } finally {
                    m(t);
                    h = false
                }
            }
        }
    }

    function m(s) {
        delete o[s]
    }

    function g() {
        l = function() {
            var s = d(arguments);
            process.nextTick(f(a, s));
            return s
        }
    }

    function k() {
        if (i.postMessage && !i.importScripts) {
            var t = true;
            var s = i.onmessage;
            i.onmessage = function() {
                t = false
            };
            i.postMessage("", "*");
            i.onmessage = s;
            return t
        }
    }

    function j() {
        var t = "setImmediate$" + Math.random() + "$";
        var s = function(u) {
            if (u.source === i && typeof u.data === "string" && u.data.indexOf(t) === 0) {
                a(+u.data.slice(t.length))
            }
        };
        if (i.addEventListener) {
            i.addEventListener("message", s, false)
        } else {
            i.attachEvent("onmessage", s)
        }
        l = function() {
            var u = d(arguments);
            i.postMessage(t + u, "*");
            return u
        }
    }

    function p() {
        var s = new MessageChannel();
        s.port1.onmessage = function(t) {
            var u = t.data;
            a(u)
        };
        l = function() {
            var t = d(arguments);
            s.port2.postMessage(t);
            return t
        }
    }

    function n() {
        var s = r.documentElement;
        l = function() {
            var u = d(arguments);
            var t = r.createElement("script");
            t.onreadystatechange = function() {
                a(u);
                t.onreadystatechange = null;
                s.removeChild(t);
                t = null
            };
            s.appendChild(t);
            return u
        }
    }

    function q() {
        l = function() {
            var s = d(arguments);
            setTimeout(f(a, s), 0);
            return s
        }
    }
    var e = Object.getPrototypeOf && Object.getPrototypeOf(i);
    e = e && e.setTimeout ? e : i;
    if ({}.toString.call(i.process) === "[object process]") {
        g()
    } else {
        if (k()) {
            j()
        } else {
            if (i.MessageChannel) {
                p()
            } else {
                if (r && "onreadystatechange" in r.createElement("script")) {
                    n()
                } else {
                    q()
                }
            }
        }
    }
    e.setImmediate = l;
    e.clearImmediate = m
}(new Function("return this")()));
(function(i) {
    var a = (typeof setImmediate === "function" && setImmediate) || function(m) {
        setTimeout(m, 1)
    };

    function g(n, m) {
        return function() {
            n.apply(m, arguments)
        }
    }
    var c = Array.isArray || function(m) {
        return Object.prototype.toString.call(m) === "[object Array]"
    };

    function h(m) {
        if (typeof this !== "object") {
            throw new TypeError("Promises must be constructed via new")
        }
        if (typeof m !== "function") {
            throw new TypeError("not a function")
        }
        this._state = null;
        this._value = null;
        this._deferreds = [];
        k(m, g(j, this), g(l, this))
    }

    function d(m) {
        var n = this;
        if (this._state === null) {
            this._deferreds.push(m);
            return
        }
        a(function() {
            var o = n._state ? m.onFulfilled : m.onRejected;
            if (o === null) {
                (n._state ? m.resolve : m.reject)(n._value);
                return
            }
            var p;
            try {
                p = o(n._value)
            } catch (q) {
                m.reject(q);
                return
            }
            m.resolve(p)
        })
    }

    function j(n) {
        try {
            if (n === this) {
                throw new TypeError("A promise cannot be resolved with itself.")
            }
            if (n && (typeof n === "object" || typeof n === "function")) {
                var o = n.then;
                if (typeof o === "function") {
                    k(g(o, n), g(j, this), g(l, this));
                    return
                }
            }
            this._state = true;
            this._value = n;
            e.call(this)
        } catch (m) {
            l.call(this, m)
        }
    }

    function l(m) {
        this._state = false;
        this._value = m;
        e.call(this)
    }

    function e() {
        for (var n = 0, m = this._deferreds.length; n < m; n++) {
            d.call(this, this._deferreds[n])
        }
        this._deferreds = null
    }

    function f(p, m, o, n) {
        this.onFulfilled = typeof p === "function" ? p : null;
        this.onRejected = typeof m === "function" ? m : null;
        this.resolve = o;
        this.reject = n
    }

    function k(p, q, n) {
        var m = false;
        try {
            p(function(r) {
                if (m) {
                    return
                }
                m = true;
                q(r)
            }, function(r) {
                if (m) {
                    return
                }
                m = true;
                n(r)
            })
        } catch (o) {
            if (m) {
                return
            }
            m = true;
            n(o)
        }
    }
    h.prototype["catch"] = function(m) {
        return this.then(null, m)
    };
    h.prototype.then = function(o, m) {
        var n = this;
        return new h(function(q, p) {
            d.call(n, new f(o, m, q, p))
        })
    };
    h.all = function() {
        var m = Array.prototype.slice.call(arguments.length === 1 && c(arguments[0]) ? arguments[0] : arguments);
        return new h(function(r, q) {
            if (m.length === 0) {
                return r([])
            }
            var p = m.length;

            function o(t, v) {
                try {
                    if (v && (typeof v === "object" || typeof v === "function")) {
                        var u = v.then;
                        if (typeof u === "function") {
                            u.call(v, function(w) {
                                o(t, w)
                            }, q);
                            return
                        }
                    }
                    m[t] = v;
                    if (--p === 0) {
                        r(m)
                    }
                } catch (s) {
                    q(s)
                }
            }
            for (var n = 0; n < m.length; n++) {
                o(n, m[n])
            }
        })
    };
    h.resolve = function(m) {
        if (m && typeof m === "object" && m.constructor === h) {
            return m
        }
        return new h(function(n) {
            n(m)
        })
    };
    h.reject = function(m) {
        return new h(function(o, n) {
            n(m)
        })
    };
    h.race = function(m) {
        return new h(function(q, p) {
            for (var o = 0, n = m.length; o < n; o++) {
                m[o].then(q, p)
            }
        })
    };
    h._setImmediateFn = function b(m) {
        a = m
    };
    if (typeof module !== "undefined" && module.exports) {
        module.exports = h
    } else {
        if (!i.Promise) {
            i.Promise = h
        }
    }
})(this);
if (!Element.prototype.matches) {
    Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector
}
if (!Element.prototype.closest) {
    Element.prototype.closest = function(b) {
        var a = this;
        do {
            if (a.matches(b)) {
                return a
            }
            a = a.parentElement || a.parentNode
        } while (a !== null && a.nodeType === 1);
        return null
    }
};