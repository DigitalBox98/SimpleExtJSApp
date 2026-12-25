/* Copyright (c) 2020 Synology Inc. All rights reserved. */

function _toConsumableArray(t) {
    return _arrayWithoutHoles(t) || _iterableToArray(t) || _nonIterableSpread()
}

function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance")
}

function _iterableToArray(t) {
    if (Symbol.iterator in Object(t) || "[object Arguments]" === Object.prototype.toString.call(t)) return Array.from(t)
}

function _arrayWithoutHoles(t) {
    if (Array.isArray(t)) {
        for (var e = 0, i = new Array(t.length); e < t.length; e++) i[e] = t[e];
        return i
    }
}

function _possibleConstructorReturn(t, e) {
    return !e || "object" !== _typeof(e) && "function" != typeof e ? _assertThisInitialized(t) : e
}

function _assertThisInitialized(t) {
    if (void 0 === t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return t
}

function _getPrototypeOf(t) {
    return (_getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function(t) {
        return t.__proto__ || Object.getPrototypeOf(t)
    })(t)
}

function _inherits(t, e) {
    if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
    t.prototype = Object.create(e && e.prototype, {
        constructor: {
            value: t,
            writable: !0,
            configurable: !0
        }
    }), e && _setPrototypeOf(t, e)
}

function _setPrototypeOf(t, e) {
    return (_setPrototypeOf = Object.setPrototypeOf || function(t, e) {
        return t.__proto__ = e, t
    })(t, e)
}

function _classCallCheck(t, e) {
    if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
}

function _defineProperties(t, e) {
    for (var i = 0; i < e.length; i++) {
        var s = e[i];
        s.enumerable = s.enumerable || !1, s.configurable = !0, "value" in s && (s.writable = !0), Object.defineProperty(t, s.key, s)
    }
}

function _createClass(t, e, i) {
    return e && _defineProperties(t.prototype, e), i && _defineProperties(t, i), t
}

function _defineProperty(t, e, i) {
    return e in t ? Object.defineProperty(t, e, {
        value: i,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : t[e] = i, t
}

function _typeof(t) {
    return (_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
        return typeof t
    } : function(t) {
        return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    })(t)
}

function getModalWindow(t) {
    if (t) {
        if ("ModalWindow" === t.$options.name || "MessageBoxWindow" === t.$options.name || "WizardWindow" === t.$options.name) return t;
        var e = !0,
            i = !1,
            s = void 0;
        try {
            for (var n, o = t.$children[Symbol.iterator](); !(e = (n = o.next()).done); e = !0) {
                var r = getModalWindow(n.value);
                if (r) return r
            }
        } catch (t) {
            i = !0, s = t
        } finally {
            try {
                e || null == o.return || o.return()
            } finally {
                if (i) throw s
            }
        }
    }
}

function inJsdom() {
    return navigator.userAgent.includes("Node.js") || navigator.userAgent.includes("jsdom")
}
var isLowLevelModel;
Ext.namespace("SYNO.SDS.BaseWindow"), 
/**
 * @class SYNO.SDS.AbstractWindow
 * @extends Ext.Window
 * Abstract window class
 *
 */
Ext.define("SYNO.SDS.AbstractWindow", {
    extend: "Ext.Window",
    closeDisabled: !1,
    toolTarget: "toolCt",
    toolCtCls: "x-window-toolCt",
    toolTemplate: new Ext.XTemplate('<div class="x-tool x-tool-{id}" role="option" aria-label="{text}">&#160;</div>'),
    realHeight: void 0,
    realWidth: void 0,
    constructor: function(t) {
        var e = Ext.urlDecode(location.search.substr(1));
        this.enableAlertHeight = e.alertHeight;
        var i = SYNO.SDS.Desktop ? SYNO.SDS.Desktop.getEl() : Ext.getBody();
        t = Ext.apply({
            autoFitDesktopHeight: !1,
            maximizable: !0,
            minimizable: !0,
            closable: !0,
            width: 300,
            height: 300,
            constrain: !1,
            constrainHeader: !0,
            modal: !1,
            renderTo: i,
            manager: SYNO.SDS.WindowMgr
        }, t), SYNO.SDS.AbstractWindow.superclass.constructor.call(this, t), (this.constrain || this.constrainHeader) && this.resizer && (this.resizer.constrainTo = this.container), this.mon(this, "titlechange", this.onWindowTitleChanged, this)
    },
    initEvents: function() {
        if (SYNO.SDS.AbstractWindow.superclass.initEvents.apply(this, arguments), this.resizer) {
            var t = Ext.Resizable.positions;
            for (var e in t) this.resizer[t[e]] && this.mon(this.resizer[t[e]].el, "mousedown", this.toFront, this)
        }
        this.mon(this, "beforeclose", this._onClose, this), this.mon(this, "beforemaximize", this._onBeforeMaximize, this), this.mon(this, "maximize", this._onMaximize, this), this.mon(this, "minimize", this._onMinimize, this), this.mon(this, "restore", this._onRestore, this), this.mon(this, "activate", this._onActivate, this), this.mon(this, "deactivate", this._onDeactivate, this), this.header && this.mon(this.header, "contextmenu", this.onHeaderContextMenu, this)
    },
    _onClose: function() {
        return !this.closeDisabled && this.onClose.apply(this, arguments)
    },
    _onMaximize: function() {
        return this.onMaximize.apply(this, arguments)
    },
    _onBeforeMaximize: function() {
        return this.onBeforeMaximize.apply(this, arguments)
    },
    _onMinimize: function() {
        return this.onMinimize.apply(this, arguments)
    },
    _onRestore: function() {
        return this.onRestore.apply(this, arguments)
    },
    _onActivate: function() {
        return this.onActivate.apply(this, arguments)
    },
    _onDeactivate: function() {
        return this.onDeactivate.apply(this, arguments)
    },
    _onDragWindow: function(t) {
        SYNO.SDS.TaskBar
    },
    _endDragWindow: function(t, e) {
        SYNO.SDS.TaskBar && SYNO.SDS.TaskBar.toggleCollideOverlay(!1)
    },
    onClose: Ext.emptyFn,
    onMaximize: Ext.emptyFn,
    onBeforeMaximize: Ext.emptyFn,
    onMinimize: Ext.emptyFn,
    onRestore: Ext.emptyFn,
    onActivate: Ext.emptyFn,
    onDeactivate: Ext.emptyFn,
    onHeaderContextMenu: function(t) {
        t.preventDefault()
    },
    onShow: function() {
        this.removeClass("syno-window-hide"), delete this.hideForMinimize, this.enableAlertHeight && this.isVisible() && this.getHeight() > 580 && window.alert(String.format("Height: {0}px, Plz contact your PM to adjust UI.", this.getHeight())), this.tryConstrainHeight()
    },
    doConstrain: function() {
        var t, e;
        this.constrainHeader && (t = this.getSize(), (e = this.el.getConstrainToXY(this.container, !0, void 0)) && (e[0] + t.width > this.container.getWidth() && (e[0] = this.container.getWidth() - t.width), this.setPosition(e[0], e[1])), this.tryConstrainHeight())
    },
    tryConstrainHeight: function() {
        if (this.realHeight = this.getHeight(), this.realWidth = this.getWidth(), !0 !== this.isWizard) {
            var t = Ext.getBody().getHeight();
            t < this.minHeight && (t = this.minHeight), this.constrainHeight(t)
        }
    },
    constrainHeight: function(t, e) {
        (this.isVisible() || Ext.isDefined(e)) && this.realHeight > t && (this.setHeight(t), this.heightConstrained = !0)
    },
    disableCloseButton: function() {
        var t = this.toolCt.child(".x-tool.x-tool-close");
        this.closeDisabled = !0, t && t.addClass("disabled")
    },
    enableCloseButton: function() {
        var t = this.toolCt.child(".x-tool.x-tool-close");
        this.closeDisabled = !1, t && t.removeClass("disabled")
    },
    _onCloseAction: function() {
        if (this.closeDisabled) return !1;
        this[this.closeAction].apply(this, arguments)
    },
    beforeDestroy: function() {
        this.onBeforeDestroy(), SYNO.SDS.AbstractWindow.superclass.beforeDestroy.apply(this, arguments)
    },
    setIcon: function(t) {
        this.header && this.header.setStyle("background-image", t ? "url(" + t + ")" : "")
    },
    onBeforeDestroy: function() {
        this.appInstance && this.appInstance.removeInstance(this)
    },
    open: function() {
        return this.opened ? this.onRequest.apply(this, arguments) : (this.opened = !0, this.onOpen.apply(this, arguments))
    },
    onOpen: function() {
        this.minimized ? this.el.hide() : this.show()
    },
    onRequest: function() {
        this.isVisible() ? this.toFront() : this.show()
    },
    onWindowTitleChanged: function(t, e) {
        this.rendered && this.focusEl instanceof Ext.Element && this.focusEl.set({
            "aria-label": Ext.util.Format.stripTags(e)
        })
    },
    getSizeAndPosition: function() {
        var t, e = {};
        return this.maximized || this.hidden ? (this.draggable && this.restorePos ? (e.x = this.restorePos[0], e.y = this.restorePos[1]) : (e.x = this.x, e.y = this.y), this.resizable && (this.restoreSize ? (e.width = this.restoreSize.width, e.height = this.restoreSize.height) : (e.width = this.width, e.height = this.height))) : (t = this.el.origXY || this.getPosition(!1), e.pageX = t[0], e.pageY = t[1], this.resizable && (e.width = this.getWidth(), e.height = this.getHeight())), e
    },
    setResizable: function(t) {
        this.el[t ? "removeClass" : "addClass"]("no-resize")
    },
    getConstrainSize: function() {
        var t = this.getSize();
        return t.width < this.minWidth && (t.width = this.minWidth), t.height < this.minHeight && (t.height = this.minHeight), t
    },
    maximize: function() {
        return this.maximized || (this.fireEvent("beforemaximize", this), this.expand(!1), this.restoreSize = this.getConstrainSize(), this.restorePos = this.getPosition(!0), this.maximizable && (this.tools.maximize.hide(), this.tools.restore.show()), this.maximized = !0, this.el.disableShadow(), this.dd && this.dd.lock(), this.collapsible && this.tools.toggle.hide(), this.el.addClass("x-window-maximized"), this.container.addClass("x-window-maximized-ct"), SYNO.SDS.TaskBar && this.setPosition(0, this.isFullScreen ? 0 : SYNO.SDS.TaskBar.height()), this.fitContainer(), this.fireEvent("maximize", this)), this
    },
    fitContainer: function() {
        var t = this.container.getViewSize(!1);
        SYNO.SDS.TaskBar && !this.isFullScreen ? this.setSize(t.width, t.height - SYNO.SDS.TaskBar.height()) : this.setSize(t.width, t.height)
    },
    setTitle: function(t, e, i) {
        return this.titleEncoded = i, this.title = t, !1 !== i && (t = Ext.util.Format.htmlEncode(t)), this.header && this.headerAsText && this.header.child("span").update(t), e && this.setIconClass(e), this.fireEvent("titlechange", this, this.title), this
    },
    getStateParam: function() {
        var t = {};
        return (this.maximized || this.hidden) && (t.maximized = this.maximized, t.minimized = this.hidden), t
    },
    getToolSelectedEl: function() {
        var t = this.toolCt.dom.getAttribute("aria-activedescendant");
        return t ? Ext.get(t) : null
    },
    selectToolNext: function() {
        var t, e = this.getToolSelectedEl();
        if (!e) return this.toolCt.set({
            "aria-activedescendant": this.toolCt.first().id
        }), void this.toolCt.first().addClass("x-tool-selected");
        for (t = e.next(); t && !t.isVisible();) t = t.next();
        t && (e.removeClass("x-tool-selected"), this.toolCt.set({
            "aria-activedescendant": t.id
        }), t.addClass("x-tool-selected"))
    },
    selectToolPre: function() {
        var t, e = this.getToolSelectedEl();
        if (!e) return this.toolCt.set({
            "aria-activedescendant": this.toolCt.last().id
        }), void this.toolCt.last().addClass("x-tool-selected");
        for (t = e.prev(); t && !t.isVisible();) t = t.prev();
        t && (e.removeClass("x-tool-selected"), this.toolCt.set({
            "aria-activedescendant": t.id
        }), t.addClass("x-tool-selected"))
    },
    onToolCtKenEnter: function() {
        var t = this.getToolSelectedEl();
        t && t.handler.call(this)
    },
    addTool: function() {
        if (this.rendered && !this.toolCt && this.header && (this.elements += ",toolCt", this.toolCt = this.header.createChild({
                cls: "x-window-toolCt"
            }, this.header.first("." + this.headerTextCls, !0)), this.toolCt.setARIA({
                role: "listbox",
                label: _T("desktop", "window_toolbar_list"),
                activedescendant: "false"
            }), this.toolCt.addKeyListener(Ext.EventObject.LEFT, this.selectToolNext, this), this.toolCt.addKeyListener(Ext.EventObject.RIGHT, this.selectToolPre, this), this.toolCt.addKeyListener(Ext.EventObject.DOWN, this.selectToolNext, this), this.toolCt.addKeyListener(Ext.EventObject.UP, this.selectToolPre, this), this.toolCt.addKeyListener(Ext.EventObject.ENTER, this.onToolCtKenEnter, this)), this.callParent(arguments), this.rendered && this.header) {
            var t, e = arguments,
                i = e.length,
                s = this.tools;
            for (t = 0; t < i; t++) {
                var n = e[t];
                s[n.id].handler || (s[n.id].handler = n.handler)
            }
        }
    },
    createGhost: function(t, e, i) {
        var s = document.createElement("div");
        if (s.className = "x-panel-ghost " + (t || ""), this.header && s.appendChild((this.tl || this.el.dom.firstChild).cloneNode(!0)), Ext.fly(s.appendChild(document.createElement("ul"))).setHeight(this.bwrap.getHeight()), s.style.width = this.el.dom.offsetWidth + "px", i ? Ext.getDom(i).appendChild(s) : this.container.dom.appendChild(s), !1 !== e && !1 !== this.el.useShim) {
            var n = new Ext.Layer({
                shadow: !1,
                useDisplay: !0,
                constrain: !1
            }, s);
            return n.show(), n
        }
        return new Ext.Element(s)
    },
    initTools: function() {
        this.minimizable && this.addTool({
            id: "minimize",
            text: _T("desktop", "minimize"),
            handler: this.minimize.createDelegate(this, [])
        }), this.maximizable && (this.addTool({
            id: "maximize",
            text: _T("desktop", "maximize"),
            handler: this.maximize.createDelegate(this, [])
        }), this.addTool({
            id: "restore",
            text: _T("destop", "restore"),
            handler: this.restore.createDelegate(this, []),
            hidden: !0
        })), this.closable && this.addTool({
            id: "close",
            text: _T("common", "close"),
            handler: this._onCloseAction.createDelegate(this, [])
        })
    },
    openVueWindow: function(t, e) {
        var i, s, n;
        Ext.isString(t) ? i = Ext.getClassByName(t) : i = t;
        if (i._isVue) n = s = i, document.querySelector("#sds-desktop").appendChild(i.$el);
        else {
            var o = document.createElement("div");
            n = new i({
                propsData: e
            }), SYNO.SDS.Desktop && n && SYNO.SDS.Desktop.appendChild(n), document.querySelector("#sds-desktop").appendChild(o), n.$mount(o), s = getModalWindow(n)
        }
        return s.setOwner(this), s.init(), this.modalWin.push(s), {
            window: s,
            component: n
        }
    }
}), 
/**
 * @class SYNO.SDS.BaseWindow
 * @extends SYNO.SDS.AbstractWindow
 * Base window class
 *
 */
SYNO.SDS.BaseWindow = Ext.extend(SYNO.SDS.AbstractWindow, {
    maskCnt: 0,
    maskTask: null,
    siblingWin: null,
    sinkModalWin: null,
    modalWin: null,
    msgBox: null,
    dsmStyle: "v5",
    owner: null,
    useDefualtKey: !0,
    onEsc: function() {
        !1 !== this.useDefualtKey && SYNO.SDS.BaseWindow.superclass.onEsc.apply(this, arguments)
    },
    constructor: function(t) {
        var e, i = !!t.owner;
        this.siblingWin = [], this.modalWin = [], this.sinkModalWin = [], this.updateDsmStyle(t), t.useStatusBar && (t = this.addStatusBar(t)), (e = Ext.urlDecode(location.search.substr(1))).dsmStyle && (this.dsmStyle = e.dsmStyle), t.cls = String.format("{0}{1}", t.cls ? t.cls : "", this.isV5Style() ? " sds-window-v5" : " sds-window"), this.fillPadding(t), SYNO.SDS.BaseWindow.superclass.constructor.call(this, Ext.applyIf(t, {
            border: !0,
            plain: !1,
            shadow: !this.isV5Style() && !SYNO.SDS.UIFeatures.test("disableWindowShadow") && "frame",
            shadowOffset: 6,
            closeAction: "close"
        })), !i || t.owner instanceof SYNO.SDS.BaseWindow || t.owner._isVue || SYNO.Debug.warn(String.format('WARNING! owner of window "{0}" is not BaseWindow', this.title || this.id)), this.mon(this, "hide", this.restoreWindowFocus, this)
    },
    findTopWin: function() {
        for (var t, e = !1, i = this; !1 === e;)
            if (Ext.isArray(i.modalWin) && i.modalWin.length > 0)
                for (t = i.modalWin.length - 1; t >= 0; t--) {
                    if (i.modalWin[t] && !(i.modalWin[t].hidden || i.modalWin[t].isDestroyed || i.modalWin[t].destroying)) {
                        i = i.modalWin[t];
                        break
                    }
                    0 === t && (e = !0)
                } else e = !0;
        return i
    },
    restoreWindowFocus: function() {
        !0 !== this.focusLeave && SYNO.SDS.FocusMgr && (SYNO.SDS.FocusMgr.focusActiveWindow(), this.focusLeave = !0)
    },
    focusLastWindowPt: function() {
        var t, e = this.findTopWin();
        if (t = e.focusStack) {
            var i, s, n = !1;
            for (i = t.length - 1; i >= 0 && !0 !== n; i--)(s = Ext.fly(t[i])) && s.dom && s.isVisible() && -1 !== s.dom.getAttribute("tabIndex") && (s.focus(), n = !0);
            n || (this.focusEl.focus(), s = this.focusEl), e.focusStack = [s.dom]
        } else e.focusEl.focus()
    },
    addFocusPt: function() {
        var t, e = document.activeElement;
        e && Ext.fly(e).up(".x-window") && ((t = this.findTopWin()).focusStack || (t.focusStack = []), t.focusStack.push(e))
    },
    updateDsmStyle: function(t) {
        Ext.isDefined(t) && (t.dsmStyle ? this.dsmStyle = t.dsmStyle : t.owner && this.setToOwnerDsmStyle(t.owner))
    },
    getDsmStyle: function() {
        return this.dsmStyle
    },
    isV5Style: function() {
        return "v5" === this.getDsmStyle()
    },
    setToOwnerDsmStyle: function(t) {
        Ext.isFunction(t.getDsmStyle) && (this.dsmStyle = t.getDsmStyle())
    },
    addStatusBar: function(t) {
        var e = {
            xtype: "statusbar",
            defaultText: "&nbsp;",
            statusAlign: "left",
            buttonAlign: "left",
            items: []
        };
        return this.isV5Style() && (e.defaults = {
            xtype: "syno_button",
            btnStyle: "grey"
        }), t.buttons && (e.items = e.items.concat(t.buttons), delete t.buttons), Ext.applyIf(t, {
            fbar: e
        }), t
    },
    createGhost: function(t, e, i) {
        if (this.isV5Style() && (t += " sds-window-v5"), SYNO.SDS.UIFeatures.test("windowGhost")) return SYNO.SDS.BaseWindow.superclass.createGhost.apply(this, arguments);
        var s = this.el.dom,
            n = document.createElement("div"),
            o = n.style;
        return n.className = "x-panel-ghost-simple", o.width = s.offsetWidth + "px", o.height = s.offsetHeight + "px", i ? Ext.getDom(i).appendChild(n) : this.container.dom.appendChild(n), new Ext.Element(n)
    },
    isModalized: function() {
        return !1
    },
    hasOwnerWin: function(t) {
        var e = this;
        do {
            if (t === e) return !0;
            e = e._isVue ? e.$options.owner : e.owner
        } while (e);
        return !1
    },
    getTopWin: function() {
        for (var t = this, e = this; t;) e = t, t = t._isVue ? t.$options.owner : t.owner;
        return e
    },
    getGroupWinAccessTime: function() {
        var t = this._lastAccess || 0;
        return Ext.each(this.modalWin, function(e) {
            e && e._lastAccess && e._lastAccess > t && (t = e._lastAccess)
        }), Ext.each(this.siblingWin, function(e) {
            e && e._lastAccess && e._lastAccess > t && (t = e._lastAccess)
        }), t
    },
    getMsgBox: function(t) {
        if (!this.msgBox || this.msgBox.isDestroyed) {
            var e = t && t.owner || this;
            e = e.isDestroyed ? null : e, this.isV5Style() ? this.msgBox = new SYNO.SDS.MessageBoxV5({
                owner: e,
                preventDelay: t && t.preventDelay || !1,
                draggable: t && t.draggable || !1
            }) : this.msgBox = new SYNO.SDS.MessageBox({
                owner: e
            })
        }
        return this.msgBox.getWrapper(t)
    },
    confirmLeave: function(t) {
        var e = {
            yes: {
                text: _T("common", "leave")
            },
            cancel: !0
        };
        this.getMsgBox().confirm("", _T("common", "confirm_lostchange"), t, this, e)
    },
    confirmLostChangePromise: function(t, e, i, s, n) {
        var o, r = {};
        if (Ext.isFunction(t)) o = t;
        else {
            if (!Ext.isObject(t)) return void SYNO.Debug.error("func should be object(for promise) or function(for callback)");
            r = t
        }
        var a = r.save,
            l = r.dontSave,
            c = r.cancel,
            u = r.confirmText;
        i = i || Ext.emptyFn, s = s || Ext.emptyFn, n = n || Ext.emptyFn, this.getMsgBox().confirm("", u || _T("common", "confirm_lostchange_without_save"), o || function(t) {
            Ext.isFunction(i) && i.apply(e, []), "yes" === t ? this.confirmLostChangeCallback(a, s, e) : "cancel" === t ? this.confirmLostChangeCallback(c, n, e) : "leftCustom" === t && this.confirmLostChangeCallback(l, s, e)
        }.bind(this), this, {
            yes: _T("common", "save"),
            cancel: !0,
            leftCustom: {
                text: _T("common", "dont_save"),
                extraStyle: "syno-ux-button-dontsave"
            }
        })
    },
    confirmLostChangeCallback: function(t, e, i) {
        if (Ext.isFunction(t)) {
            var s = t.apply(i, []);
            s && s.then && Ext.isFunction(s.then) || (s = Promise.resolve()), s.then(function(t) {
                Ext.isFunction(e) && e.apply(i, [])
            }.bind(i)).catch(function(t) {}.bind(i))
        } else SYNO.Debug.error("Callback should be callable")
    },
    getToastBox: function(t, e, i, s) {
        this.toastBox && !this.toastBox.isDestroyed && this.toastBox.destroy();
        var n = {
            text: t,
            closable: e,
            owner: this
        };
        return Ext.isObject(i) && (Ext.isString(i.text) && (n.actionText = i.text), Ext.isFunction(i.fn) && (n.actionHandler = i.fn), Ext.isObject(i.scope) && (n.actionHandlerScope = i.scope)), Ext.isObject(s) && (Ext.isNumber(s.delay) && (n.delay = s.delay), Ext.isNumber(s.offsetY) && (n.offsetY = s.offsetY), Ext.isNumber(s.offsetX) && (n.offsetX = s.offsetX), Ext.isDefined(s.alignEl) && (n.alignEl = s.alignEl), n.alignBottom = !0 === s.alignBottom), this.toastBox = new SYNO.SDS.ToastBox(n), this.toastBox
    },
    onBeforeDestroy: function() {
        function t(t) {
            t && t.destroy()
        }
        this.msgBox && this.msgBox.destroy(), this.toastBox && this.toastBox.destroy(), Ext.each(this.modalWin, t), Ext.each(this.siblingWin, t), delete this.msgBox, delete this.modalWin, delete this.siblingWin, delete this.maskTask, SYNO.SDS.BaseWindow.superclass.onBeforeDestroy.apply(this, arguments)
    },
    onMinimize: function() {
        function t(t) {
            t && (t.hideForMinimize = !0, t.minimize())
        }
        SYNO.SDS.BaseWindow.superclass.onMinimize.apply(this, arguments), Ext.each(this.modalWin, t), Ext.each(this.siblingWin, t)
    },
    applyToAllWindows: function(t) {
        Ext.each(this.modalWin, t), Ext.each(this.siblingWin, t)
    },
    addClassToAllWindows: function(t) {
        this.el.addClass(t), this.applyToAllWindows(function(e) {
            e.addClassToAllWindows(t)
        })
    },
    removeClassFromAllWindows: function(t) {
        this.el.removeClass(t), this.applyToAllWindows(function(e) {
            e.removeClassFromAllWindows(t)
        })
    },
    disableAllShadow: function() {
        this.el.disableShadow(), this.applyToAllWindows(function(t) {
            t.disableAllShadow()
        })
    },
    onClose: function() {
        var t;

        function e(t) {
            return !t || (t.close(), t.isDestroyed)
        }
        return Ext.each(this.modalWin, e), Ext.each(this.sinkModalWin, e), this.modalWin.length || Ext.each(this.siblingWin, e), (t = !this.modalWin.length && !this.siblingWin.length) && (t = !1 !== SYNO.SDS.BaseWindow.superclass.onClose.apply(this, arguments)), t
    },
    onActivate: function() {
        var t = this.getTopWin();
        t.taskButton && t.taskButton.setState("active"), this.el.replaceClass("deactive-win", "active-win"), SYNO.SDS.BaseWindow.superclass.onActivate.apply(this, arguments)
    },
    onDeactivate: function() {
        var t = this.getTopWin();
        t.taskButton && t.taskButton.setState("deactive"), this.el.replaceClass("active-win", "deactive-win"), SYNO.SDS.BaseWindow.superclass.onDeactivate.apply(this, arguments), this.el && this.el.enableShadow(!0)
    },
    blinkShadow: function(t) {
        if (this.isV5Style()) return this.blinkShadowV5(t);
        !this.shadow || t <= 0 || (this.el.disableShadow(), function() {
            this.el.enableShadow(!0), this.blinkShadow.createDelegate(this, [--t]).defer(100)
        }.createDelegate(this).defer(100))
    },
    blinkShadowV5: function(t) {
        !this.el || !this.el.isVisible() || t <= 0 || (this.el.addClass("sds-window-v5-no-shadow"), function() {
            this.el && this.el.isVisible() && (this.el.removeClass("sds-window-v5-no-shadow"), this.blinkShadowV5.createDelegate(this, [--t]).defer(100))
        }.createDelegate(this).defer(100))
    },
    synchronizedMask: function(t) {
        this.mask(t)
    },
    delayedMask: function(t, e) {
        e = Ext.isNumber(e) ? e : 200, this.maskTask || (this.maskTask = new Ext.util.DelayedTask(this.setMaskOpacity, this, [t])), this.mask(0), this.maskTask.delay(e)
    },
    setMaskOpacity: function(t) {
        if (this.el.dom) {
            var e = Ext.Element.data(this.el.dom, "mask");
            e && e.setOpacity(t)
        }
    },
    mask: function(t, e, i, s) {
        if (!this.isDestroyed)
            if (t = Ext.isNumber(t) ? t : 0, this.maskCnt++, this.maskCnt > 1) this.setMaskOpacity(t, s);
            else {
                var n = this.el.mask(e, i);
                n.addClass("sds-window-mask"), this.mon(n, "mousedown", this.blinkModalChild, this), this.setMaskOpacity(t, s)
            }
    },
    unmask: function() {
        if (!(this.isDestroyed || --this.maskCnt > 0)) {
            this.maskCnt = 0, this.maskTask && this.maskTask.cancel();
            var t = Ext.Element.data(this.el, "mask");
            this.mun(t, "mousedown", this.blinkModalChild, this), this.el.unmask()
        }
    },
    blinkModalChild: function() {
        if (SYNO.SDS.WindowMgr) {
            this.modalWin.sort(SYNO.SDS.WindowMgr.sortWindows);
            var t = this.modalWin[this.modalWin.length - 1];
            t ? t.blinkModalChild() : this.isModalized() && (this.toFront(), this.blinkShadow(3))
        }
    },
    clearStatus: function(t) {
        var e = this.getFooterToolbar();
        e && Ext.isFunction(e.clearStatus) && e.clearStatus(t)
    },
    clearStatusBusy: function(t) {
        this.unmask(), 0 === this.maskCnt && this.clearStatus(t)
    },
    setStatus: function(t) {
        t = t || {};
        var e = this.getFooterToolbar();
        e && Ext.isFunction(e.setStatus) && e.setStatus(t)
    },
    setStatusOK: function(t) {
        t = t || {}, Ext.applyIf(t, {
            text: _T("common", "setting_applied"),
            iconCls: this.isV5Style() ? "syno-ux-statusbar-success" : "x-status-valid",
            clear: !0
        }), this.setStatus(t)
    },
    setStatusError: function(t) {
        t = t || {}, Ext.applyIf(t, {
            text: _T("common", "error_system"),
            iconCls: this.isV5Style() ? "syno-ux-statusbar-error" : "x-status-error"
        }), this.setStatus(t)
    },
    setStatusBusy: function(t, e, i) {
        t = t || {}, Ext.applyIf(t, {
            text: _T("common", "loading"),
            iconCls: this.isV5Style() ? "syno-ux-statusbar-loading" : "x-status-busy"
        }), this.setStatus(t), this.maskForBusy(e, i)
    },
    maskForBusy: function(t, e) {
        t = Ext.isNumber(t) ? t : .4, (e = Ext.isNumber(e) ? e : 400) > 0 ? this.delayedMask(t, e) : this.synchronizedMask(t)
    },
    hide: function() {
        this.maximized || (this.restoreSize = this.getSize(), this.restorePos = this.getPosition(!0)), this.addClass("syno-window-hide"), SYNO.SDS.BaseWindow.superclass.hide.apply(this, arguments)
    },
    centerTitle: function() {
        var t, e = 0;
        this.tools && (Ext.each(["help", "minimize", "maximize", "close"], function(t) {
            this.tools[t] && (e += 32)
        }, this), this.header && (t = this.header.child(".x-window-header-text")) && t.setStyle("padding-left", e + "px"))
    },
    fillPadding: function(t) {
        var e;
        if (!(e = this.getFirstItem(t))) return t;
        this.isGridPanel(e) || this.isFormPanel(e) ? this.fillWindowPadding(t) : this.isTabPanel(e) && this.hasItems(e) && this.fillWindowPadding(t)
    },
    hasItems: function(t) {
        return !!Ext.isArray(t.items) || t.items instanceof Ext.util.MixedCollection
    },
    fillWindowPadding: function(t) {
        Ext.applyIf(t, {
            padding: "16px 16px 0 16px"
        })
    },
    getFirstItem: function(t) {
        var e;
        return Ext.isArray(t.items) && 1 === t.items.length ? e = t.items[0] : Ext.isObject(t.items) && (e = t.items), e
    },
    isTabPanel: function(t) {
        return this.isPanelOf(t, Ext.TabPanel, ["tabpanel", "syno_tabpanel"])
    },
    isFormPanel: function(t) {
        return this.isPanelOf(t, Ext.form.FormPanel, ["form", "syno_formpanel"])
    },
    isGridPanel: function(t) {
        return this.isPanelOf(t, Ext.grid.GridPanel, ["grid", "syno_gridpanel"])
    },
    isPanelOf: function(t, e, i) {
        var s, n, o;
        if (!t) return !1;
        if (t instanceof e) return !0;
        for (s = t.xtype, n = 0, o = i.length; n < o; n++)
            if (s === i[n]) return !0;
        return !1
    },
    destroy: function() {
        this.isDestroyed || !1 !== this.fireEvent("beforedestroy", this) && (this.destroying = !0, this.focusStack && (this.focusStack = null), this.restoreWindowFocus(), SYNO.SDS.BaseWindow.superclass.destroy.call(this))
    }
}), Ext.namespace("SYNO.SDS.Window"), SYNO.SDS.Window = Ext.extend(SYNO.SDS.BaseWindow, {
    constructor: function(t) {
        t = Ext.apply({
            minimizable: !1
        }, t), SYNO.SDS.Window.superclass.constructor.call(this, t), this.owner && Ext.isArray(this.owner.siblingWin) && this.owner.siblingWin.push(this)
    },
    onBeforeDestroy: function() {
        this.owner && Ext.isArray(this.owner.siblingWin) && this.owner.siblingWin.remove(this), SYNO.SDS.Window.superclass.onBeforeDestroy.apply(this, arguments)
    },
    onMinimize: function() {
        this.hide(), SYNO.SDS.Window.superclass.onMinimize.apply(this, arguments)
    },
    isAlwaysOnTop: function() {
        return _S("standalone")
    }
}), Ext.namespace("SYNO.SDS.ModalWindow"), 

/**
 * @class SYNO.SDS.ModalWindow
 * @extends SYNO.SDS.BaseWindow
 * Modal window class
 *
 */
Ext.define("SYNO.SDS.ModalWindow", {
    extend: "SYNO.SDS.BaseWindow",
    ownerMasked: !1,
    constructor: function(t) {
        t = Ext.apply({
            useStatusBar: !0,
            closable: !0,
            maximizable: !1,
            minimizable: !1,
            modal: !t.owner
        }, t), this.callParent([t])
    },
    afterRender: function() {
        if (this.callParent(arguments), !this.heightConstrained) {
            var t = this.owner ? this.owner.el : document.body;
            this.owner && this.owner._isVue || this.alignTo(t, "c-c")
        }
        "emphasized" === this.popupStyle && this.el.addClass("syno-em-window")
    },
    isModalized: function() {
        return !0
    },
    hideFromOwner: function() {
        if (this.owner) {
            var t = this.sinkable ? "sinkModalWin" : "modalWin";
            return Ext.isArray(this.owner[t]) && this.owner[t].remove(this), this.ownerMasked && (this.owner.unmask(!0), this.ownerMasked = !1), !0
        }
        return !1
    },
    afterShow: function() {
        this.callParent(arguments), this.owner && this.owner._isVue || (this.owner && this.sinkable ? this.owner.sinkModalWin.push(this) : !this.ownerMasked && this.owner && (this.owner.modalWin.push(this), this.owner.mask(0, null, null, !0), this.ownerMasked = !0))
    },
    afterHide: function() {
        SYNO.SDS.ModalWindow.superclass.afterHide.apply(this, arguments), this.owner && this.owner._isVue || this.hideForMinimize || this.hideFromOwner()
    },
    onBeforeDestroy: function() {
        this.owner && this.owner._isVue || this.hideFromOwner() && (this.owner = null), SYNO.SDS.ModalWindow.superclass.onBeforeDestroy.apply(this, arguments)
    },
    onMinimize: function() {
        this.hide(), SYNO.SDS.ModalWindow.superclass.onMinimize.apply(this, arguments)
    },
    onWindowClose: function() {
        this.owner ? this.owner.focus() : Ext.get("sds-taskbar-startbutton").child("button").focus()
    },
    fillWindowPadding: function(t) {
        Ext.applyIf(t, {
            padding: "16px 20px 0 20px"
        })
    }
}), Ext.ns("SYNO.SDS.RebootPowerOff"), SYNO.SDS.RebootPowerOff.HAShow = function(t, e, i) {
    SYNO.SDS.Desktop.getMsgBox().show({
        wait: !0,
        closable: !1,
        maxWidth: 300,
        title: _D("product"),
        msg: _T("common", "loading")
    }), t.sendWebAPIPromise({
        api: "SYNO.SHA.Panel.Overview",
        method: "load",
        params: {
            cache_timeout: 30
        },
        version: 1
    }).then(function(t, e) {
        var i = SYNO.API.Util.GetValByAPI(e, "SYNO.SHA.Panel.Overview", "load", "lnode"),
            s = SYNO.API.Util.GetValByAPI(e, "SYNO.SHA.Panel.Overview", "load", "rnode"),
            n = SYNO.API.Util.GetValByAPI(e, "SYNO.SHA.Panel.Overview", "load", "ha"),
            o = SYNO.API.Util.GetValByAPI(e, "SYNO.SHA.Panel.Overview", "load", "buttons"),
            r = "",
            a = "",
            l = "",
            c = {},
            u = !1;
        (n.is_in_error_mode || i && "warning_offline" !== i.state && "offline" !== i.state) && (l = n.is_in_error_mode && "passive" === i.role ? "noncluster" : i.role, "active" !== i.role && (u = ("online" === i.state || "warrning_online" === i.state) && "offline" !== i.state), 0 === i.location ? r = l : 1 === i.location && (a = l)), (n.is_in_error_mode || s && "warning_offline" !== s.state && "offline" !== s.state) && (l = n.is_in_error_mode && "passive" === s.role ? "noncluster" : s.role, "active" !== s.role && (u = ("online" === s.state || "warrning_online" === s.state) && "offline" !== s.state), 0 === s.location ? r = l : 1 === s.location && (a = l));
        var d = "enabled" === o.switchover,
            h = {
                shutdown: {
                    active: "",
                    passive: ""
                },
                reboot: {
                    active: "",
                    passive: ""
                },
                shutting_down: {
                    active: ""
                }
            };
        return function(t, e) {
                "active" == t.role ? 0 === t.location ? (e.active = _TT("SYNO.SDS.HA.Instance", "ui", "controller_A"), e.passive = _TT("SYNO.SDS.HA.Instance", "ui", "controller_B")) : (e.active = _TT("SYNO.SDS.HA.Instance", "ui", "controller_B"), e.passive = _TT("SYNO.SDS.HA.Instance", "ui", "controller_A")) : 0 === t.location ? (e.active = _TT("SYNO.SDS.HA.Instance", "ui", "controller_B"), e.passive = _TT("SYNO.SDS.HA.Instance", "ui", "controller_A")) : (e.active = _TT("SYNO.SDS.HA.Instance", "ui", "controller_A"), e.passive = _TT("SYNO.SDS.HA.Instance", "ui", "controller_B"))
            }(i, c), c.ha = n.host,
            function(t, e, i, s) {
                e ? (s.shutdown.active = String.format(_TT("SYNO.SDS.HA.Instance", "ui", "shutdown_active_while_passive_eligible"), t.active, t.passive), s.shutdown.passive = String.format(_TT("SYNO.SDS.HA.Instance", "ui", "shutdown_passive_while_passive_eligible"), t.ha, t.passive), s.reboot.active = String.format(_TT("SYNO.SDS.HA.Instance", "ui", "reboot_active_while_passive_eligible"), t.active, t.passive), s.reboot.passive = String.format(_TT("SYNO.SDS.HA.Instance", "ui", "reboot_passive_while_passive_eligible"), t.ha, t.passive)) : i ? (s.shutdown.active = String.format(_TT("SYNO.SDS.HA.Instance", "ui", "shutdown_active_while_passive_not_eligible"), t.active, t.passive), s.shutdown.passive = String.format(_TT("SYNO.SDS.HA.Instance", "ui", "shutdown_passive_while_passive_not_eligible"), t.passive), s.reboot.active = String.format(_TT("SYNO.SDS.HA.Instance", "ui", "reboot_active_while_passive_not_eligible"), t.active, t.passive), s.reboot.passive = String.format(_TT("SYNO.SDS.HA.Instance", "ui", "reboot_passive_while_passive_not_eligible"), t.passive)) : (s.shutdown.active = String.format(_TT("SYNO.SDS.HA.Instance", "ui", "shutdown_active_while_passive_offline"), t.ha, t.active, t.passive), s.reboot.active = String.format(_TT("SYNO.SDS.HA.Instance", "ui", "reboot_active_while_passive_not_eligible"), t.active, t.passive)), s.shutting_down.active = String.format(_TT("SYNO.SDS.HA.Instance", "ui", "shutting_down_host_desc"), t.active), s.shutdown.ha = i ? String.format(SYNO.SDS.HA.T("overview", "warning_shutdown_cluster"), t.active, t.passive) : String.format(SYNO.SDS.HA.T("overview", "warning_shutdown_cluster_no_passive"), t.active), s.reboot.ha = String.format(SYNO.SDS.HA.T("overview", "warning_reboot_cluster"), t.ha)
            }(c, d, u, h), {
                type: t,
                role0: r,
                role1: a,
                msg: h,
                can_switchover: d
            }
    }.bind(this, e)).then(function(t) {
        SYNO.SDS.Desktop.getMsgBox().hide(), i(t)
    })
}, Ext.define("SYNO.SDS.RebootPowerOff.Window", {
    extend: "SYNO.SDS.ModalWindow",
    constructor: function(t) {
        this.callParent([this.fillConfig(t)])
    },
    fillConfig: function(t) {
        t = t || {};
        var e = {
            width: 400,
            autoHeight: !0,
            header: !1,
            headerAsText: !1,
            draggable: !1,
            resizable: !1,
            minimizable: !1,
            maximizable: !1,
            closable: !1,
            cls: "x-window-dlg syno-sds-reboot-poweroff-window",
            items: [{
                xtype: "container",
                itemId: "wrap",
                items: [{
                    xtype: "syno_formpanel",
                    cls: "reboot-poweroff-content",
                    autoHeight: !0,
                    itemId: "content",
                    items: this.getContentItems(t)
                }]
            }],
            buttonAlign: "right",
            fbar: [{
                xtype: "syno_button",
                text: _T("common", "cancel"),
                handler: function() {
                    SYNO.SDS.TaskBar.getEl().unmask(), this.close()
                },
                scope: this
            }, {
                xtype: "syno_button",
                itemId: "ok",
                btnStyle: "blue",
                text: _T("common", "ok"),
                disabled: !0,
                handler: this.onOKHandler,
                scope: this
            }],
            listeners: {
                beforerender: function() {
                    SYNO.SDS.TaskBar.getEl().mask()
                }
            }
        };
        return Ext.apply(e, t)
    },
    getContentItems: function(t) {
        var e = [],
            i = {
                xtype: "syno_radio",
                name: "node",
                hideLabel: !0,
                htmlEncode: !1,
                listeners: {
                    check: this.onCheck,
                    scope: this
                }
            };
        return e.push({
            xtype: "syno_displayfield",
            value: "reboot" === t.type ? _TT("SYNO.SDS.HA.Instance", "ui", "reboot_desc") : _TT("SYNO.SDS.HA.Instance", "ui", "poweroff_desc")
        }), Ext.isEmpty(t.role0) || Ext.isEmpty(t.role1) || e.push(Ext.apply({}, {
            inputValue: "ha",
            boxLabel: _TT("SYNO.SDS.HA.Instance", "ui", "controller_A_B")
        }, i)), t.role0 && e.push(Ext.apply({}, {
            inputValue: t.role0,
            boxLabel: String.format(_TT("SYNO.SDS.HA.Instance", "ui", "controller_A") + " ({0})", _TT("SYNO.SDS.HA.Instance", "ui", t.role0 + "_server"))
        }, i)), t.role1 && e.push(Ext.apply({}, {
            inputValue: t.role1,
            boxLabel: String.format(_TT("SYNO.SDS.HA.Instance", "ui", "controller_B") + " ({0})", _TT("SYNO.SDS.HA.Instance", "ui", t.role1 + "_server"))
        }, i)), this.msg = t.msg, this.can_switchover = t.can_switchover, e
    },
    onCheck: function() {
        var t = this.getOKButton();
        Ext.isEmpty(this.getRadioValue()) ? t.diable() : t.enable()
    },
    getOKButton: function() {
        return this.getFooterToolbar().getComponent("ok")
    },
    getRadioValue: function() {
        return this.getComponent("wrap").getComponent("content").getForm().getValues().node
    },
    onOKHandler: function() {
        SYNO.SDS.TaskBar.getEl().unmask();
        var t = this.getRadioValue(),
            e = {
                isDifferentNode: !1
            };
        "active" !== t && "ha" !== t && (e.isDifferentNode = !0), e.node = t, e.type = this.type, e.msg = this.msg, e.can_switchover = this.can_switchover, t && ("reboot" === this.type ? SYNO.SDS.System.RebootWithNode(e) : "poweroff" === this.type && SYNO.SDS.System.PowerOffWithNode(e), this.close())
    }
}), 
/**
 * @class SYNO.SDS.MessageBoxV5
 * @extends SYNO.SDS.ModalWindow
 * Utility class for generating message boxes.
 *
 */ 
Ext.define("SYNO.SDS.MessageBoxV5", {
    extend: "SYNO.SDS.ModalWindow",
    ariaRole: "alertdialog",
    maxWidth: 600,
    minWidth: 420,
    minProgressWidth: 250,
    minPromptWidth: 250,
    emptyText: "&#160;",
    defaultTextHeight: 75,
    mbIconCls: "",
    fbButtons: null,
    opt: null,
    bodyEl: null,
    msgEl: null,
    progressBar: null,
    gridEl: null,
    constructor: function(t) {
        this.opt = {}, this.buttonNames = ["custom", "cancel", "no", "ok", "yes"], this.leftButtonNames = ["leftCustom"], this.buttonText = Ext.MessageBox.buttonText, (t = t || {}).cls = t.cls ? t.cls + " x-window-dlg" : "x-window-dlg", t.fbar = t.fbar || this.getButtons(t), this.callParent([Ext.apply(t, {
            closable: !0,
            stateful: !1,
            resizable: !1,
            minimizable: !1,
            maximizable: !1,
            header: t.draggable || !1,
            draggable: t.draggable || !1,
            buttonAlign: "left",
            elements: "body",
            padding: "24px 30px 0 30px"
        })]), this.draggable && this.addClass("msgbox-draggable")
    },
    onRender: function() {
        this.callParent(arguments);
        var t = Ext.id();
        this.bodyEl = this.body.createChild({
            html: '<div class="ext-mb-content"><div class="ext-mb-title"></div><span class="ext-mb-text" id=' + t + '></span><br class="ext-mb-br"/><div class="ext-mb-fix-cursor"></div></div><div class="ext-mb-grid"></div>'
        }), this.titleEl = this.bodyEl.child(".ext-mb-title"), this.msgEl = this.bodyEl.child(".ext-mb-text"), this.brEl = this.bodyEl.child(".ext-mb-br"), this.wrapperEl = this.bodyEl.child(".ext-mb-fix-cursor"), this.gridEl = this.bodyEl.child(".ext-mb-grid"), this.progressBar = new Ext.ProgressBar({
            renderTo: this.bodyEl
        }), this.focusEl.set({
            "aria-labelledby": this.msgEl.id
        }), this.focusEl.dom.removeAttribute("aria-label"), this.bodyEl.createChild({
            cls: "x-clear"
        }), this.titleEl.enableDisplayMode(), this.gridEl.enableDisplayMode(), this.addManagedComponent(this.progressBar), this.progressStatus = this.bodyEl.createChild({
            tag: "span",
            cls: "syno-mb-progress-status"
        }, this.bodyEl.child(".x-clear")), this.progressBar.addClass("syno-mb-progress")
    },
    handleButton: function(t, e) {
        this.fbButtons[t].blur();
        var i = this.activeTextField ? this.activeTextField.getValue() : "";
        this.preventDelay ? this.opt.fn.call(this.opt.scope || window, t, i, this.opt, e) : Ext.callback(this.opt.fn, this.opt.scope || window, [t, i, this.opt, e], 1), SYNO.SDS.MessageBoxV5.superclass.close.call(this)
    },
    setIconClass: function(t) {
        if (t && "" !== t) return this.bodyEl.addClass("x-dlg-icon"), this.addClass(t), void(this.mbIconCls = t);
        this.bodyEl.removeClass("x-dlg-icon"), this.mbIconCls = ""
    },
    createTextField: function() {
        this.textbox || (this.textbox = new SYNO.ux.TextField({
            renderTo: this.wrapperEl
        }), this.textbox.el.addKeyListener(Ext.EventObject.ENTER, this.handleButton.createDelegate(this, ["ok"])))
    },
    createTextArea: function() {
        this.textarea || (this.textarea = new SYNO.ux.TextArea({
            renderTo: this.wrapperEl
        }), this.textarea.el.addKeyListener(Ext.EventObject.ENTER, this.handleButton.createDelegate(this, ["ok"])))
    },
    createPasswordField: function() {
        this.passwordField || (this.passwordField = new SYNO.ux.TextField({
            renderTo: this.wrapperEl,
            type: "password"
        }), this.passwordField.el.addKeyListener(Ext.EventObject.ENTER, this.handleButton.createDelegate(this, ["ok"])))
    },
    removeTextArea: function() {
        this.textarea && (this.textarea.destroy(), this.textarea = null)
    },
    removeTextfield: function() {
        this.textbox && (this.textbox.destroy(), this.textbox = null)
    },
    removePassword: function() {
        this.passwordField && (this.passwordField.destroy(), this.passwordField = null)
    },
    setTitle: function(t, e) {
        !0 === e ? (this.titleEl.update(t), this.titleEl.show()) : (this.titleEl.hide(), SYNO.SDS.MessageBoxV5.superclass.setTitle.apply(this, [t]))
    },
    showMsg: function(t) {
        if (this.opt = t, this.setTitle(t.title || this.emptyText, this.opt.useMessageTitle), this.tools.close && this.tools.close.setDisplayed(!1 !== t.closable && !0 !== t.progress && !0 !== t.wait), this.gridEl.hide(), this.activeTextField = null, t.prompt = t.prompt || !!t.multiline, t.prompt ? (t.multiline ? (this.createTextArea(), this.activeTextField = this.textarea, this.textarea.setHeight(Ext.isNumber(t.multiline) ? t.multiline : this.defaultTextHeight), this.removeTextfield(), this.removePassword()) : t.password ? (this.createPasswordField(), this.activeTextField = this.passwordField, this.removeTextfield(), this.removeTextArea()) : (this.createTextField(), this.activeTextField = this.textbox, this.removeTextArea(), this.removePassword()), this.activeTextField.setValue(t.value || "")) : (this.removeTextfield(), this.removeTextArea(), this.removePassword()), this.setIconClass(Ext.isDefined(t.icon) ? t.icon : null), this.buttonWidth = this.updateButtons(t.buttons), this.progressBar.setVisible(!0 === t.progress || !0 === t.wait), this.updateProgress(0, t.progressText), this.updateText(t.msg), t.wait && this.progressBar.wait(t.waitConfig), t.cls && this.el.addClass(t.cls), t.progress ? this.progressBar.progressBar.set({
                "aria-labelledby": this.msgEl.id
            }) : this.progressBar.progressBar.set({
                tabIndex: "-1"
            }), !0 === t.wait && this.progressBar.wait(t.waitConfig), Ext.isArray(t.msgArray)) {
            var e = this.bodyEl.child("div.ext-mb-content"),
                i = Ext.util.Format.htmlEncode(Ext.util.Format.htmlEncode(t.msg));
            this.brEl.enableDisplayMode("DISPLAY"), this.brEl.hide(), this.msgEl.set({
                "ext:qtip": i
            }), e.addClass("ext-mb-grid-desc"), this.gridEl.show(), this.createGridPanel(t.msgArray)
        }
        t.hideBrElement && (this.brEl.enableDisplayMode("DISPLAY"), this.brEl.hide()), this.show(), this.owner && !this.owner.isVisible() && (this.hideForMinimize = !0, this.minimize())
    },
    createGridPanel: function(t) {
        var e = t.map(function(t) {
            return [t]
        });
        if (this.grid) this.grid.store.loadData(e);
        else {
            var i = new Ext.grid.ColumnModel({
                columns: [{
                    dataIndex: "data",
                    renderer: function(t, e, i) {
                        var s = Ext.util.Format.htmlEncode(t);
                        return e.attr = 'ext:qtip="' + Ext.util.Format.htmlEncode(s) + '"', s
                    }
                }]
            });
            this.grid = new SYNO.ux.GridPanel({
                colModel: i,
                store: new Ext.data.ArrayStore({
                    autoDestroy: !0,
                    fields: ["data"],
                    data: e
                }),
                viewConfig: {
                    rowOverCls: "",
                    selectedRowClass: ""
                },
                hideHeaders: !0,
                enableHdMenu: !1,
                height: 304,
                autoHeight: !1,
                renderTo: this.gridEl,
                listeners: {
                    viewready: function(t) {
                        this.view.updateScroller()
                    }
                }
            }), this.addManagedComponent(this.grid)
        }
    },
    selectBtn: function(t, e, i) {
        var s = Object.values(this.fbButtons).filter(function(t) {
            return !t.hidden
        });
        if (0 !== s.length) {
            var n = "previous" === i ? -1 : "next" === i ? 1 : 0,
                o = Ext.getCmp(Ext.get(t.target).up(".syno-ux-button").id),
                r = s.findIndex(function(t) {
                    return t === o
                });
            s[Math.min(Math.max(0, r + n), s.length - 1)].focus()
        }
    },
    close: function() {
        !1 !== this.opt.canClose && (this.opt.buttons && this.opt.buttons.no && !this.opt.buttons.cancel ? this.handleButton("no", "close") : this.handleButton("cancel", "close"))
    },
    doClose: function() {
        if (this.activeGhost) {
            var t = Ext.dd.DragDropMgr;
            this.dd === t.dragCurrent && (t.dragCurrent = null, t.dragOvers = {}), this.unghost(!1, !1)
        }
        this.removePassword(), this.removeTextArea(), this.removeTextfield(), this.callParent(arguments)
    },
    genButtonConfig: function(t) {
        return {
            btnStyle: this.getButtonStyle(t),
            text: this.buttonText[t],
            handler: this.handleButton.createDelegate(this, [t]),
            msgWin: this,
            transitionFocus: function() {
                this.el.hasClass("focus-effect") ? this.el.removeClass("focus-effect") : this.el.addClass("focus-effect")
            },
            onBtnElFocus: function(t) {
                this.focusTask = this.focusTask || this.addTask({
                    id: "focus_effect",
                    interval: 600,
                    run: this.transitionFocus,
                    scope: this
                }), this.focusTask.start()
            },
            onBtnElBlur: function(t) {
                this.focusTask.stop(), this.el.removeClass("focus-effect")
            },
            listeners: {
                afterrender: function() {
                    this.hidden || (this.nav = new Ext.KeyNav(this.btnEl, {
                        left: this.msgWin.selectBtn.createDelegate(this.msgWin, ["previous"], !0),
                        right: this.msgWin.selectBtn.createDelegate(this.msgWin, ["next"], !0)
                    }), this.mon(this.btnEl, {
                        focus: this.onBtnElFocus,
                        blur: this.onBtnElBlur,
                        scope: this
                    }, this))
                }
            }
        }
    },
    getButtons: function(t) {
        var e = [],
            i = this;
        return this.fbButtons = {}, this.buttonText.custom = this.buttonText.no, Ext.each(this.leftButtonNames, function(t) {
            e.push(i.fbButtons[t] = new SYNO.ux.Button(i.genButtonConfig(t), this))
        }), e.push("->"), Ext.each(this.buttonNames, function(t) {
            e.push(i.fbButtons[t] = new SYNO.ux.Button(i.genButtonConfig(t), this))
        }), e
    },
    setButtonsCls: function(t) {
        for (var e in this.fbButtons) {
            this.fbButtons[e].addClass(t)
        }
    },
    getButtonStyle: function(t) {
        return "ok" == t || "yes" == t ? "blue" : "grey"
    },
    isModalized: function() {
        return !this.sinkable
    },
    getTopWin: function() {
        return this.sinkable ? this : this.callParent()
    },
    isCustomBtnVisible: function() {
        return !this.fbButtons.custom.hidden
    },
    updateProgress: function(t, e, i, s) {
        return s = s || !1, this.progressStatus.update(e), (i || e) && !0 !== s ? this.updateText(i) : i && this.msgEl.update(i), this.progressBar.updateProgress(t, e), this
    },
    updateButtons: function(t) {
        var e, i, s, n = 0;
        return this.fbButtons.custom.removeClass("syno-mb-custom-btn"), t ? (Ext.iterate(this.fbButtons, function(o, r) {
            (e = t[o]) ? (r.show(), this.updateBtnByCfg(o, r, e), !this.extra || this.extra.btnStyle === r.btnStyle || "yes" !== o && "ok" !== o || !r.el || r.el.hasClass(s) || (i = String.format("syno-ux-button-{0}", r.btnStyle), s = String.format("syno-ux-button-{0}", this.extra.btnStyle || "blue"), r.removeClass(i), r.addClass(s)), n += r.container.getWidth()) : r.hide()
        }, this), this.isCustomBtnVisible() && this.fbButtons.custom.addClass("syno-mb-custom-btn"), n) : (Ext.each(this.buttonNames, function(t) {
            this.fbButtons[t].hide()
        }, this), Ext.each(this.leftButtonNames, function(t) {
            this.fbButtons[t].hide()
        }, this), n)
    },
    updateBtnByCfg: function(t, e, i) {
        var s = this.buttonText[t],
            n = "grey";
        e.el && (Ext.isString(i) ? s = i : Ext.isObject(i) && i.text && (s = i.text), e.setText(s), e.removeClass("syno-ux-button-blue"), e.removeClass("syno-ux-button-red"), e.removeClass("syno-ux-button-grey"), Ext.isObject(i) && i.btnStyle ? n = i.btnStyle : "yes" !== t && "ok" !== t || (n = "blue"), e.addClass("syno-ux-button-" + n), Ext.isObject(i) && i.extraStyle && e.addClass(i.extraStyle))
    },
    updateText: function(t) {
        this.opt.width || this.setSize(this.maxWidth, 100), this.msgEl.update(t || this.emptyText);
        var e, i = this.msgEl.getWidth() + this.msgEl.getMargins("lr"),
            s = this.getFrameWidth("lr"),
            n = this.body.getFrameWidth("lr");
        e = Math.max(Math.min(this.opt.width || i + s + n, this.opt.maxWidth || this.maxWidth), Math.max(this.opt.minWidth || this.minWidth, this.buttonWidth || 0)), e += 2 * (this.fbar.getBox().x - this.getBox().x), !0 === this.opt.prompt && this.activeTextField.setWidth(e - s - n), Ext.isIE && e == this.buttonWidth && (e += 4), this.setSize(e, "auto")
    },
    confirmDelete: function(t, e, i, s, n, o) {
        var r = {
            yes: {
                text: _T("common", "delete"),
                btnStyle: "red"
            },
            cancel: {
                text: this.buttonText.cancel
            }
        };
        return this.showMsg(Object.assign({
            title: t,
            msg: e,
            buttons: n || r,
            fn: i,
            icon: "confirm-delete-icon",
            scope: s,
            minWidth: this.minWidth
        }, o)), this
    },
    focus: function() {
        var t = this.focusEl;
        this.fbButtons.yes && this.fbButtons.yes.isVisible() ? this.fbButtons.yes.focus() : (t = t || this.focusEl).focus.defer(10, t)
    },
    progress: function(t, e, i, s) {
        return this.showMsg(Object.assign({
            title: t,
            msg: e,
            buttons: !1,
            progress: !0,
            closable: !1,
            minWidth: this.minProgressWidth,
            progressText: i
        }, s)), this
    },
    wait: function(t, e, i, s) {
        return this.showMsg(Object.assign({
            title: e,
            msg: t,
            buttons: !1,
            closable: !1,
            wait: !0,
            minWidth: this.minProgressWidth,
            waitConfig: i
        }, s)), this
    },
    alert: function(t, e, i, s, n) {
        return this.showMsg(Object.assign({
            title: t,
            msg: e,
            buttons: Ext.MessageBox.OK,
            fn: i,
            scope: s,
            minWidth: this.minWidth
        }, n)), this
    },
    showGridMsg: function(t, e, i, s, n, o, r) {
        return this.showMsg(Object.assign({
            title: t,
            msg: e,
            msgArray: i,
            buttons: o || Ext.MessageBox.YESNO,
            fn: s,
            scope: n,
            maxWidth: 380,
            minWidth: this.minWidth
        }, r)), this
    },
    confirm: function(t, e, i, s, n, o) {
        return this.showMsg(Object.assign({
            title: t,
            msg: e,
            buttons: n || Ext.MessageBox.YESNO,
            fn: i,
            scope: s,
            minWidth: this.minWidth
        }, o)), this
    },
    prompt: function(t, e, i, s, n, o, r, a) {
        return this.showMsg(Object.assign({
            title: t,
            msg: e,
            buttons: Ext.MessageBox.OKCANCEL,
            fn: i,
            minWidth: this.minPromptWidth,
            scope: s,
            prompt: !0,
            multiline: n,
            value: o,
            password: r
        }, a)), this
    },
    show: function() {
        this.alignTo(this.owner ? this.owner.el : document.body, "c-c"), this.callParent(arguments)
    },
    getWrapper: function(t) {
        function e(t, e) {
            return function() {
                return e.apply(t, arguments)
            }
        }
        return this.msgBoxWrapper || (this.msgBoxWrapper = {
            confirmGrid: e(this, this.showGridMsg),
            show: e(this, this.showMsg),
            hide: e(this, this.doClose),
            progress: e(this, this.progress),
            wait: e(this, this.wait),
            alert: e(this, this.alert),
            confirm: e(this, this.confirm),
            confirmDelete: e(this, this.confirmDelete),
            prompt: e(this, this.prompt),
            getDialog: function() {
                return this
            }.createDelegate(this),
            isVisible: e(this, this.isVisible),
            setIcon: e(this, this.setIconClass),
            updateProgress: e(this, this.updateProgress),
            updateText: e(this, this.updateText)
        }), this.extra = {}, Ext.apply(this.extra, t || {}), this.extra && this.extra.sinkable && Ext.apply(this, {
            sinkable: !!this.extra.sinkable
        }), this.msgBoxWrapper
    }
}), SYNO.SDS.MessageBoxV5.YESNOCANCEL = {
    custom: !0,
    yes: !0,
    cancel: !0
}, SYNO.SDS.MessageBox = SYNO.SDS.MessageBoxV5, Ext.define("SYNO.SDS.ToastBox", {
    extend: "Ext.BoxComponent",
    actionTextEl: null,
    alignEl: null,
    closeBtnEl: null,
    closable: "",
    actionHandler: Ext.emptyFn,
    actionHandlerScope: null,
    delay: 3e3,
    offsetY: 0,
    offsetX: 0,
    constructor: function(t) {
        t.owner || SYNO.Debug("owner required"), !0 === t.alignBottom ? this.offsetY = 0 : this.offsetY = 18;
        var e = '<div class="content">{0}{1}{2}</div>',
            i = "",
            s = "",
            n = "";
        !0 === t.closable && (n = '<div id={0} class="close-btn" role="button" aria-label="{1}" tabIndex="0"></div>', n = String.format(n, this.closeBtnId = Ext.id(), _T("common", "close"))), Ext.isString(t.text) && (i = '<span id={0} class="text">{1} </span>', i = String.format(i, this.textId = Ext.id(), t.text)), Ext.isString(t.actionText) && (s = '<span id={0} class="action-text" role="button" aria-label="{1}" tabIndex="0">{1}</span>', s = String.format(s, this.actionTextId = Ext.id(), t.actionText));
        var o = {
            cls: "syno-sds-toast-box",
            html: e = String.format(e, i, s, n),
            renderTo: t.owner.id,
            listeners: {
                afterrender: {
                    fn: this.defineToastBoxBehavior,
                    scope: this,
                    single: !0
                },
                beforedestroy: {
                    fn: this.unbindEvents,
                    scope: this
                }
            }
        };
        Ext.apply(o, t), this.callParent([o])
    },
    defineToastBoxBehavior: function() {
        this.alignBox(), Ext.isNumber(this.delay) && -1 !== this.delay && this.destroyBox.defer(this.delay, this), this.bindEvents()
    },
    alignBox: function() {
        var t = "t-t";
        this.alignBottom && (t = "b-b"), this.getEl().alignTo(this.alignEl || this.owner.getEl(), t, [this.offsetX, this.offsetY])
    },
    bindEvents: function() {
        this.closeBtnEl = Ext.get(this.closeBtnId), this.closeBtnEl && (this.closeBtnEl.on("click", this.destroyBox, this), this.closeBtnEl.addKeyListener(Ext.EventObject.ENTER, this.destroyBox, this), this.closeBtnEl.addKeyListener(Ext.EventObject.SPACE, this.destroyBox, this)), this.actionTextEl = Ext.get(this.actionTextId), this.actionTextEl && (this.actionTextEl.on("click", this.actionHandler.createSequence(this.destroyBox, this), this.actionHandlerScope || this), this.actionTextEl.addKeyListener(Ext.EventObject.ENTER, this.actionHandler.createSequence(this.destroyBox, this), this.actionHandlerScope || this), this.actionTextEl.addKeyListener(Ext.EventObject.SPACE, this.actionHandler.createSequence(this.destroyBox, this), this.actionHandlerScope || this))
    },
    unbindEvents: function() {
        this.closeBtnEl && this.closeBtnEl.un("click", this.destroyBox, this), this.actionTextEl && this.actionTextEl.un("click", this.actionHandler.createSequence(this.destroyBox), this.actionHandlerScope || this)
    },
    destroyBox: function() {
        this.destroy()
    }
}), SYNO.SDS.IconBadge = Ext.extend(Object, {
    constructor: function() {
        this.container = Ext.DomHelper.createDom({
            tag: "div",
            cls: "sds-expose-desc-ct"
        }), this.el = Ext.get(this.container), this.icon = Ext.DomHelper.createDom({
            tag: "img",
            cls: "sds-expose-desc-img",
            style: String.format("width: {0}px", SYNO.SDS.UIFeatures.IconSizeManager.Header)
        }), this.title = Ext.DomHelper.createDom({
            tag: "div",
            cls: "sds-expose-desc-text"
        }), this.el.appendChild(this.icon), this.el.appendChild(this.title), Ext.get(document.body).appendChild(this.container)
    },
    setIconText: function(t, e) {
        this.icon.src = t, this.title.innerHTML = e
    },
    setXY: function(t, e) {
        this.el.setLeft(t), this.el.setTop(e)
    }
}), Ext.namespace("SYNO.SDS.Utils"), SYNO.SDS.Utils.SearchField = Ext.extend(SYNO.ux.FleXcroll.ComboBox, {
    constructor: function(t) {
        t.listeners = Ext.applyIf(t.listeners || {}, {
            render: {
                fn: function(t) {
                    t.trigger.hide(), t.trigger.removeClass("syno-ux-combobox-trigger")
                }
            }
        }), SYNO.SDS.Utils.SearchField.superclass.constructor.call(this, Ext.apply({
            title: _T("common", "search_results"),
            loadingText: _T("common", "searching"),
            emptyText: _T("user", "search_user"),
            queryParam: "query",
            queryDelay: 500,
            listEmptyText: _T("search", "no_search_result"),
            grow: !0,
            width: 200,
            listWidth: 360,
            maxHeight: 360,
            minChars: 1,
            autoSelect: !1,
            typeAhead: !1,
            editable: !0,
            mode: "remote",
            listAlign: ["tr-br?", [16, 0]],
            ctCls: "syno-textfilter",
            cls: "syno-textfilter-text",
            listClass: "sds-search-result",
            triggerConfig: {
                tag: "button",
                "aria-label": _T("common", "clear_input"),
                cls: "x-form-trigger syno-textfilter-trigger"
            },
            store: new SYNO.API.JsonStore({
                autoDestroy: !0,
                appWindow: this.findAppWindow() || !1,
                api: "SYNO.Core.UISearch",
                method: "uisearch",
                version: 1,
                root: "items",
                id: "_random",
                fields: ["id", "title", "owner", "topic", "type", {
                    name: "desc",
                    convert: function(t, e) {
                        return String.format(t, _D("product"))
                    }
                }],
                baseParams: {
                    lang: _S("lang"),
                    type: t.type || "all"
                }
            })
        }, t))
    },
    initEvents: function() {
        SYNO.SDS.Utils.SearchField.superclass.initEvents.apply(this, arguments), this.keyNav.disable(), this.mon(this.el, "click", this.onClick, this), this.mon(this.getStore(), "load", this.onStoreLoad, this), this.mon(this.el, "focus", this.setListAria, this, {
            single: !0
        }), this.enterNav = new Ext.KeyNav(this.el, {
            enter: this.focusResult,
            scope: this
        })
    },
    setListAria: function() {
        this.innerList.set({
            role: "listbox",
            tabindex: 0,
            "aria-label": _T("common", "search_results")
        }), this.setListKeyNav()
    },
    setListKeyNav: function() {
        this.listKeyNav = new Ext.KeyNav(this.innerList, {
            up: function(t) {
                this.inKeyMode = !0, this.selectPrev()
            },
            down: function(t) {
                this.isExpanded() ? (this.inKeyMode = !0, this.selectNext()) : this.onTriggerClick()
            },
            enter: function(t) {
                this.onViewClick(!1)
            },
            esc: function(t) {
                this.collapse(), this.getAriaEl().focus()
            },
            tab: function(t) {
                this.collapse(), this.getAriaEl().focus()
            },
            scope: this,
            doRelay: function(t, e, i) {
                if ("down" == i || this.scope.isExpanded()) {
                    var s = Ext.KeyNav.prototype.doRelay.apply(this, arguments);
                    return (Ext.isIE9 && Ext.isStrict || !Ext.isIE) && Ext.EventManager.useKeydown && this.scope.fireKey(t), s
                }
                return !0
            },
            forceKeyDown: !0,
            defaultEventAction: "stopEvent"
        })
    },
    focusResult: function() {
        0 === this.getStore().getCount() ? (this.innerList.set({
            tabindex: 0,
            "aria-label": _T("search", "no_search_result")
        }), this.innerList.dom.removeAttribute("role")) : this.innerList.set({
            role: "listbox",
            tabindex: 0,
            "aria-label": _T("common", "search_results")
        }), this.innerList.focus()
    },
    onClick: function() {
        this.getValue().length >= this.minChars && (this.hasFocus || (this.blur(), this.focus()), this.expand())
    },
    onStoreLoad: function(t) {
        t.filterBy(function(t) {
            var e = "";
            switch (t.get("type")) {
                case "app":
                    if (e = SYNO.SDS.Utils.ParseSearchID(t.get("id")).className, SYNO.SDS.Utils.isHiddenControlPanelModule(t.get("id"))) return !1;
                    break;
                case "help":
                    if (e = "SYNO.SDS.HelpBrowser.Application", SYNO.SDS.isNVR && t.get("id").indexOf("SYNO.SDS.Tutorial.Application") >= 0) return !1;
                    break;
                default:
                    return !0
            }
            return SYNO.SDS.StatusNotifier.isAppEnabled(e)
        })
    },
    onSelect: function(t, e) {
        !1 !== this.fireEvent("beforeselect", this, t, e) && (this.collapse(), this.fireEvent("select", this, t, e))
    },
    select: function(t, e) {
        if (this.selectedIndex = t, this.view.select(t), !1 !== e) {
            var i = this.view.getNode(t);
            i && this.innerList.scrollChildIntoView(i, !1)
        }
        var s = this.view.getSelectedNodes()[0];
        this.innerList.set({
            "aria-activedescendant": s.id
        })
    },
    onViewOver: function(t, e) {
        if (!this.inKeyMode) {
            var i = this.view.findItemFromChild(e);
            if (i) {
                var s = this.view.indexOf(i);
                this.select(s, !1)
            } else this.view.clearSelections()
        }
    },
    onViewClick: function(t) {
        var e = this.view.getSelectedIndexes()[0],
            i = this.store.getAt(e);
        i && (this.onSelect(i, e), this.view.clearSelections()), !1 !== t && this.el.focus()
    },
    onKeyUp: function(t) {
        var e = t.getKey(),
            i = this.getValue();
        this.trigger.setVisible(!!i), i.length < this.minChars ? this.collapse() : i === this.lastQuery && t.ENTER === e ? this.expand() : !1 === this.editable || !0 === this.readOnly || t.ENTER !== e && t.BACKSPACE !== e && t.DELETE !== e && t.isSpecialKey() || (this.lastKey = e, this.dqTask.delay(this.queryDelay))
    },
    preFocus: function() {
        var t = this.el;
        this.emptyText && (t.dom.value === this.emptyText && this.el.hasClass(this.emptyClass) && this.setRawValue(""), t.removeClass(this.emptyClass)), this.selectOnFocus && t.dom.select()
    },
    initQuery: function() {
        this.view.clearSelections(), this.doQuery(this.getRawValue())
    },
    getRawValue: function() {
        var t = this.rendered ? this.el.getValue() : Ext.value(this.value, "");
        return t === this.emptyText && this.el.hasClass(this.emptyClass) && (t = ""), t
    },
    getValue: function() {
        if (!this.rendered) return this.value;
        var t = this.el.getValue();
        return (t === this.emptyText && this.el.hasClass(this.emptyClass) || void 0 === t) && (t = ""), t
    },
    onTriggerClick: function() {
        this.getValue() && (this.setValue(""), this.trigger.hide(), this.collapse()), this.focus(!1, 200)
    }
}), SYNO.SDS.Utils.CheckStrongPassword = Ext.extend(Object, {
    passwordPolicy: null,
    isFakePasswd: function(t, e) {
        if ("12345678" === t && "87654321" === e) return !0
    },
    getForm: null,
    getUserAcc: null,
    getUserDesc: null,
    getPasswd: null,
    getPasswdConfirm: null,
    getStartValidate: null,
    initPasswordChecker: function(t) {
        Ext.each(["getForm", "getUserAcc", "getUserDesc", "getPasswd", "getPasswdConfirm", "getStartValidate"], function(e) {
            this[e] = t[e]
        }, this)
    },
    setValue: function(t, e) {
        this.getForm().findField(this[t]).setValue(e)
    },
    getInfo: function(t) {
        return Ext.isFunction(this[t]) ? this[t].call(this.scope || this) : Ext.isString(this[t]) ? Ext.isFunction(this.getForm) ? this.getForm().findField(this[t]).getValue() : this[t] : void 0
    },
    isStrongValidator: function() {
        var t = this.getInfo("getUserAcc"),
            e = this.getInfo("getUserDesc"),
            i = this.getInfo("getPasswd"),
            s = this.getInfo("getPasswdConfirm");
        return !1 === this.getStartValidate() || (!0 === this.isFakePasswd(i, s) || this.isPasswordValid(i, t, e))
    },
    isPasswordValid: function(t, e, i) {
        var s = !1,
            n = !1,
            o = {
                mixed_case: !1,
                included_special_char: !1,
                included_numeric_char: !1,
                exclude_username: !1,
                min_length_enable: !1
            },
            r = [],
            a = 0,
            l = "",
            c = Ext.util.Format.lowercase(t),
            u = Ext.util.Format.lowercase(e),
            d = Ext.util.Format.lowercase(i);
        if ("admin" === u && t.length < 8) return String.format(_T("passwd", "min_length_default"), "admin", 8);
        if (!1 === this.passwordPolicy.strong_password_enable) return !0;
        for ("" !== u && -1 !== c.indexOf(u) || "" !== d && -1 !== c.indexOf(d) || (o.exclude_username = !0), a = 0; a < t.length; a++) l = t.charAt(a), -1 !== "abcdefghijklmnopqrstuvwxyz".indexOf(l) ? s = !0 : -1 !== "ABCDEFGHIJKLMNOPQRSTUVWXYZ".indexOf(l) ? n = !0 : -1 !== "~`!@#$%^&*()-_+={[}]|\\:;\"'<,>.?/ ".indexOf(l) ? o.included_special_char = !0 : -1 !== "1234567890".indexOf(l) && (o.included_numeric_char = !0);
        for (a in !0 === s && !0 === n && (o.mixed_case = !0), t.length >= this.passwordPolicy.min_length && (o.min_length_enable = !0), o) !0 === this.passwordPolicy[a] && !1 === o[a] && ("min_length_enable" === a ? r.push(_T("passwd", a) + " " + this.passwordPolicy.min_length) : r.push(_T("passwd", a)));
        return 0 === r.length || _T("passwd", "passwd_strength_warn") + r.join(", ") + _T("common", "period")
    }
}), inJsdom() ? window.SYNO = {
    SDS: {
        Utils: {}
    }
} : Ext.namespace("SYNO.SDS.Utils"), window._D = window._D || function() {}, window._S = window._S || function() {}, String.prototype.hashCode = function() {
    var t, e = 0;
    if (0 === this.length) return e;
    for (t = 0; t < this.length; t++) e = (e << 5) - e + this.charCodeAt(t), e |= 0;
    return e
}, SYNO.SDS.Utils.addFavIconLink = function(t, e, i) {
    var s, n = document.getElementsByTagName("link"),
        o = document.createElement("link");
    o.rel = "icon", o.href = t, o.setAttribute("sizes", i), e && (o.type = e);
    for (var r = document.head || document.getElementsByTagName("head")[0], a = n.length - 1; a >= 0; a--) n[a] && "icon" === n[a].getAttribute("rel") && ((s = n[a].getAttribute("sizes")) && i !== s || r.removeChild(n[a]));
    r.appendChild(o)
}, SYNO.SDS.Utils.clone = function(t) {
    if (!t || "object" !== _typeof(t)) return t;
    if ("function" == typeof t.clone) return t.clone();
    var e, i, s = "[object Array]" === Object.prototype.toString.call(t) ? [] : {};
    for (e in t) t.hasOwnProperty(e) && ((i = t[e]) && "object" === _typeof(i) ? s[e] = SYNO.SDS.Utils.clone(i) : s[e] = i);
    return s
}, SYNO.SDS.Utils.mergeDeep = function(t) {
    for (var e, i = arguments.length, s = new Array(i > 1 ? i - 1 : 0), n = 1; n < i; n++) s[n - 1] = arguments[n];
    if (!s.length) return t;
    var o = s.shift();
    if (Ext.isObject(t) && Ext.isObject(o))
        for (var r in o) Ext.isObject(o[r]) ? (t[r] || Object.assign(t, _defineProperty({}, r, {})), SYNO.SDS.Utils.mergeDeep(t[r], o[r])) : Object.assign(t, _defineProperty({}, r, o[r]));
    return (e = SYNO.SDS.Utils).mergeDeep.apply(e, [t].concat(s))
}, SYNO.SDS.Utils.nextElementSibling = function(t, e) {
    var i = t.nextElementSibling;
    if (!e) return i;
    for (; i;) {
        if (i.matches(e)) return i;
        i = i.nextElementSibling
    }
    return null
}, SYNO.SDS.Utils.SelectableCLS = "allowDefCtxMenu selectabletext", SYNO.SDS.Utils.IsJson = function(t) {
    return "" !== t && (t = (t = (t = t.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{4})/g, "@")).replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?/g, "]")).replace(/(?:^|:|,)(?:\s*\[)+/g, ""), /^[\],:{}\s]*$/.test(t))
}, SYNO.SDS.Utils.isLowLevelModel = function() {
    if (Ext.isDefined(isLowLevelModel)) return isLowLevelModel;
    var t = _D("upnpmodelname");
    return isLowLevelModel = /(j|slim|se)$/.test(t) && t.indexOf("620slim") < 0
}, inJsdom() && (module.exports = SYNO.SDS.Utils), SYNO.SDS.Utils.utfencode = function(t) {
    var e, i, s = "";
    for (t = t.replace(/\r\n/g, "\n"), e = 0; e < t.length; e++)(i = t.charCodeAt(e)) < 128 ? s += String.fromCharCode(i) : i > 127 && i < 2048 ? (s += String.fromCharCode(i >> 6 | 192), s += String.fromCharCode(63 & i | 128)) : (s += String.fromCharCode(i >> 12 | 224), s += String.fromCharCode(i >> 6 & 63 | 128), s += String.fromCharCode(63 & i | 128));
    return s
}, SYNO.SDS.Utils.bin2hex = function(t) {
    var e, i, s = [];
    for (i = (t = SYNO.SDS.Utils.utfencode(t) + "").length, e = 0; e < i; e++) s[e] = t.charCodeAt(e).toString(16).replace(/^([\da-f])$/, "0$1");
    return s.join("")
}, SYNO.SDS.Utils.isInVirtualDSM = function() {
    var t = _D("synobios");
    return !!t && ("kvmx64" === t.toLowerCase() || "nextkvmx64" === t.toLowerCase() || "kvmcloud" === t.toLowerCase())
}, SYNO.SDS.Utils.isInC2DSM = function() {
    var t = _D("c2_dsm");
    return !!t && "yes" === t.toLowerCase()
}, SYNO.SDS.Utils.isInAliDSM = function() {
    var t = _D("ali_dsm");
    return !!t && "yes" === t.toLowerCase()
}, Ext.namespace("SYNO.SDS.Utils.CMS"), SYNO.SDS.Utils.CMS.IsAllowRelay = function(t) {
    var e, i, s;
    return !!Ext.isObject(t) && (e = Ext.getClassByName("SYNO.SDS.AdminCenter.MainWindow"), i = Ext.getClassByName("SYNO.SDS.ResourceMonitor.App"), !(!(!Ext.isEmpty(e) && t instanceof e || !Ext.isEmpty(i) && t instanceof i || !0 == (s = t, !!(!0 === s._relayObject && Ext.isFunction(s.findAppWindow) && Ext.isObject(s.openConfig) && Ext.isFunction(s.hasOpenConfig) && Ext.isFunction(s.getOpenConfig) && Ext.isFunction(s.setOpenConfig)))) || !t.hasOpenConfig("cms_id")))
}, SYNO.SDS.Utils.ParseSearchID = function(t) {
    var e = t.split("?", 2),
        i = {
            className: "",
            params: {}
        };
    return i.className = e[0], 2 === e.length && (i.params = Ext.urlDecode(e[1])), i
}, Ext.namespace("SYNO.API"), 
/**
 * @class SYNO.API.Store
 * @extends Ext.data.Store
 * API Store class
 *
 * 
 */
SYNO.API.Store = Ext.extend(Ext.data.Store, {
    defaultParamNames: {
        start: "offset",
        limit: "limit",
        sort: "sort_by",
        dir: "sort_direction"
    },
/**
 * Create an API.Store object
 * @param {String} api The full name of the API to call (example: "SYNO.Core.TaskScheduler")
 * @param {String} method The name of the method to call (example: "list")
 * @param {Number} version The version number of the API
 * @param {String} appWindow The app window (optional)
 * @param {String} encryption Encrypton
 */
    constructor: function(t) {
        t.api && t.method && t.version && !t.proxy && (this.proxy = new SYNO.API.Proxy({
            api: t.api,
            method: t.method,
            version: t.version,
            appWindow: t.appWindow,
            encryption: t.encryption
        })), SYNO.API.Store.superclass.constructor.apply(this, arguments)
    },
    load: function() {
        return !this.isDestroyed && SYNO.API.Store.superclass.load.apply(this, arguments)
    }
}), SYNO.API.CompoundStore = Ext.extend(SYNO.API.Store, {
    constructor: function(t) {
        Ext.apply(t, {
            api: "SYNO.Entry.Request",
            version: 1,
            method: "request"
        }), SYNO.API.JsonStore.superclass.constructor.call(this, Ext.apply(t, {
            reader: new SYNO.API.CompoundReader(t)
        }))
    }
}), 
/**
 * @class SYNO.API.JsonStore
 * @extends SYNO.API.Store
 * API Json Store class
 *
 * Here is an example of a call to TaskSchedulerAPI :
 *
 * <code><pre>
 *
 * var APIName = "SYNO.Core.TaskScheduler";
 * var gridStore = new SYNO.API.JsonStore({
 *           api: APIName,
 *           method: "list",
 *           version: 2,
 *           root: "tasks",
 *           totalProperty: "total",
 *           fields: ["id", "name", "action"],
 *           remoteSort: true,
 *           sortInfo: {
 *               field: "id",
 *               direction: "ASC"
 *           },
 *           baseParams: {
 *               start: 0,
 *               limit: this.TotalRecords
 *           }
 *       });    
 *       
 * </code></pre>
 *  
 */
SYNO.API.JsonStore = Ext.extend(SYNO.API.Store, {
    constructor: function(t) {
        SYNO.API.JsonStore.superclass.constructor.call(this, Ext.apply(t, {
            reader: new Ext.data.JsonReader(t)
        }))
    }
}), Ext.define("SYNO.API.CompoundReader", {
    extend: "Ext.data.JsonReader",
    constructor: function() {
        this.callParent(arguments)
    },
    readRecords: function(t) {
        var e, i = [],
            s = this.meta.roots,
            n = {
                success: !1,
                records: [],
                totalRecords: 0
            };
        if (this.compoundData = t, !Ext.isObject(t)) return n;
        if (Ext.each(t.result, function(t, o, r) {
                Ext.isArray(s) && (this.getRoot = this.createAccessor(s[o])), !0 === t.success ? e = this.superclass().readRecords.call(this, t.data) : i.push({
                    response: t,
                    index: o,
                    total: r
                }), Ext.isFunction(this.meta.onCompoundResponse) && (e = this.meta.onCompoundResponse(t, e)), n.records = n.records.concat(e.records), n.totalRecords += e.totalRecords
            }, this), n.success = !t.has_fail, !1 === n.success) throw i;
        return n
    }
}), Ext.namespace("SYNO.API"), SYNO.API.Proxy = Ext.extend(Ext.util.Observable, {
    constructor: function(t) {
        t = t || {}, Ext.apply(this, t), this.addEvents("exception", "beforeload", "loadexception"), SYNO.API.Proxy.superclass.constructor.call(this);
        var e = Ext.data.Api.actions;
        for (var i in this.activeRequest = {}, e) e.hasOwnProperty(i) && (this.activeRequest[e[i]] = void 0)
    },
    request: function(t, e, i, s, n, o, r) {
        !1 !== this.fireEvent("beforeload", this, i) ? this.doRequest.apply(this, arguments) : n.call(o || this, null, r, !1)
    },
    doRequest: function(t, e, i, s, n, o, r) {
        if (s) {
            var a = {};
            this.appWindow && (a.appWindow = this.appWindow), !r.timeout && this.timeout && Ext.apply(a, {
                timeout: this.timeout
            }), this.encryption && Ext.apply(a, {
                encryption: this.encryption
            }), Ext.isObject(s.meta.compound) && Ext.isArray(s.meta.compound.params) && (a.compound = Ext.apply({}, s.meta.compound), Ext.isObject(i) && Ext.each(a.compound.params, function(t) {
                t.params = Ext.apply(t.params || {}, i)
            }, this), i = {}), this.activeRequest[t] = SYNO.API.Manager.requestAjaxAPI(this.api, this.method, this.version, a, i, Ext.createDelegate(this.onRequestAPI, this, [s, n, o, r, t], !0)), Ext.isEmpty(this.activeRequest[t]) && this.onRequestAPI(!1, void 0, i, r, s, n, o, r, t)
        }
    },
    onRequestAPI: function(t, e, i, s, n, o, r, a, l) {
        this.activeRequest[l] = void 0;
        var c = null,
            u = null;
        if (t) try {
            c = n.readRecords(e)
        } catch (t) {
            u = t, SYNO.Debug.error("Failed to read data, ", t)
        }!t || u ? (this.fireEvent("loadexception", this, a, e, u), this.fireEvent("exception", this, "response", Ext.data.Api.actions.read, a, e, u)) : this.fireEvent("load", this, e, a), o.call(r || this, c, a, t)
    }
}), SYNO.API.TreeLoader = Ext.extend(Ext.tree.TreeLoader, {
    load: function(t, e, i) {
        if (this.clearOnLoad)
            for (; t.firstChild;) t.removeChild(t.firstChild);
        this.doPreload(t) ? this.runCallback(e, i || t, [t]) : (this.directFn || this.method && this.api || this.dataUrl || this.url) && this.requestData(t, e, i || t)
    },
    requestData: function(t, e, i) {
        !1 !== this.fireEvent("beforeload", this, t, e) ? this.method && this.api ? this.transId = this.doRequest.apply(this, arguments) : (this.dataUrl || this.url) && (this.transId = Ext.Ajax.request({
            method: this.requestMethod,
            url: this.dataUrl || this.url,
            success: this.handleResponse,
            failure: this.handleFailure,
            scope: this,
            argument: {
                callback: e,
                node: t,
                scope: i
            },
            params: this.getParams(t)
        })) : this.runCallback(e, i || t, [])
    },
    doRequest: function(t, e, i) {
        var s = this.getParams(t);
        return SYNO.API.Manager.requestAjaxAPI(this.api, this.method, this.version, {
            timeout: this.timeout,
            success: this.handleResponse,
            failure: this.handleFailure,
            encryption: this.encryption,
            scope: this,
            appWindow: this.appWindow || !1,
            argument: {
                callback: e,
                node: t,
                scope: i
            }
        }, s, Ext.emptyFn)
    },
    processResponse: function(t, e, i, s) {
        var n = t.responseText;
        try {
            var o = t.responseData || Ext.decode(n);
            if (this.dataroot) {
                Ext.isArray(this.dataroot) || (this.dataroot = this.dataroot.split(","));
                var r = this.dataroot;
                for (var a in r) r.hasOwnProperty(a) && (o = o[r[a]])
            }
            e.beginUpdate();
            for (var l = 0, c = o.length; l < c; l++) {
                var u = this.createNode(o[l], e);
                u && e.appendChild(u)
            }
            e.endUpdate(), this.runCallback(i, s || e, [e])
        } catch (e) {
            this.handleFailure(t)
        }
    }
}), Ext.namespace("SYNO.API.Form"), SYNO.API.Form.Traverse = function(t, e) {
    if (t) {
        var i, s, n, o, r = t.elements || (document.forms[t] || Ext.getDom(t)).elements,
            a = !1;
        Ext.each(r, function(t) {
            i = t.name, s = t.type, (o = Ext.getCmp(t.id)) && (Ext.isEmpty(i) && Ext.isFunction(o.getName) && (i = o.getName()), !t.disabled && i && (/select-(one|multiple)/i.test(s) ? Ext.each(t.options, function(t) {
                t.selected && (n = t.hasAttribute ? t.hasAttribute("value") : t.getAttributeNode("value").specified, e(o, i, n ? t.value : t.text, s))
            }) : /file|undefined|reset|button/i.test(s) || (/radio/i.test(s) || o instanceof SYNO.ux.Radio ? o.getValue() && e(o, i, o.getInputValue() || "", s) : /checkbox/i.test(s) || o instanceof SYNO.ux.Checkbox ? e(o, i, !!o.getValue()) : "submit" == s && a || (Ext.isFunction(o.getValue) ? e(o, i, o.getValue(), s) : e(o, i, t.value, s), a = /submit/i.test(s)))))
        })
    }
}, SYNO.API.Form.Serialize = function(t, e) {
    var i = {};
    return i = SYNO.API.Form.Retrieve(t, !1, e), i = SYNO.API.DecodeFlatParams(i), i = SYNO.API.EncodeParams(i), Ext.urlEncode(i)
}, SYNO.API.Form.Retrieve = function(t, e, i) {
    var s, n, o = {};
    return SYNO.API.Form.Traverse(t, function(t, e, r) {
        if (i) {
            if (s = SYNO.ux.Utils.getFormFieldApi(t), !SYNO.ux.Utils.checkApiObjValid(s)) return;
            n = "get" === i || "load" === i ? s.method || s.methods.get : s.method || s.methods.set, e = s.api + "|" + n + "|" + s.version + "|" + e
        }
        o[e] = r
    }), e && (o = SYNO.API.EncodeParams(o)), o
}, SYNO.API.Form.Action = {}, SYNO.API.Form.Action.Load = Ext.extend(Ext.form.Action.Load, {
    run: function() {
        var t = this.options,
            e = Ext.urlDecode(this.getParams()),
            i = this.form.webapi || this.form,
            s = i.method || i.methods.get;
        SYNO.API.Manager.requestAjaxAPI(i.api, s, i.version, Ext.apply(this.createCallback(t), {
            appWindow: this.form.appWindow,
            compound: t.compound,
            method: this.getMethod(),
            url: this.getUrl(!1),
            headers: this.options.headers,
            encryption: this.form.encryption
        }), e, t.callback, t.scope)
    }
}), SYNO.API.Form.Action.Submit = Ext.extend(Ext.form.Action.Submit, {
    run: function() {
        var t = this.options;
        if (!1 === t.clientValidation || this.form.isValid()) {
            var e = Ext.urlDecode(this.getParams()),
                i = Ext.isBoolean(t.fileUpload) ? t.fileUpload : this.form.fileUpload || this.form.el && this.form.el.dom && /multipart\/form-data/i.test(this.form.el.dom.getAttribute("enctype")),
                s = this.form.el ? this.form.el.dom : void 0;
            if (i) {
                this.form.items.each(function t(i) {
                    if (!i.disabled && "file" !== i.inputType) {
                        var s = i.getValue();
                        Ext.isBoolean(s) && (e[i.getName()] = s), i.isComposite && i.rendered && i.items.each(t)
                    }
                })
            } else if (t.compound);
            else {
                var n = SYNO.API.Form.Retrieve(s, !1, "submit");
                for (var o in n) n.hasOwnProperty(o) && (e[o] = n[o]);
                e = SYNO.API.DecodeFlatParams(e)
            }
            var r = this.form.webapi || this.form,
                a = r.method || (r.methods ? r.methods.set : void 0);
            SYNO.API.Manager.requestAjaxAPI(r.api, a, r.version, Ext.apply(this.createCallback(t), {
                appWindow: this.form.appWindow,
                compound: t.compound,
                form: i ? s : void 0,
                method: this.getMethod(),
                headers: t.headers,
                encryption: this.form.encryption
            }), e, t.callback, t.scope)
        } else !1 !== t.clientValidation && (this.failureType = Ext.form.Action.CLIENT_INVALID, this.form.afterAction(this, !1))
    }
}), SYNO.API.Form.BasicForm = Ext.extend(Ext.form.BasicForm, {
    doAction: function(t, e) {
        return Ext.isString(t) && (t = "load" !== t ? new SYNO.API.Form.Action.Submit(this, e) : new SYNO.API.Form.Action.Load(this, e)), !1 !== this.fireEvent("beforeaction", this, t) && (this.beforeAction(t), t.run.defer(100, t)), this
    },
    submit: function(t) {
        if (this.standardSubmit) {
            var e = {};
            this.items.each(function t(i) {
                if (!i.disabled && "file" !== i.inputType) {
                    var s = i.getValue();
                    Ext.isBoolean(s) && (e[i.getName()] = s), i.isComposite && i.rendered && i.items.each(t)
                }
            });
            var i = this.webapi || this;
            return this.url = SYNO.API.GetBaseURL(Ext.apply(e, {
                api: i.api,
                method: i.method || i.methods.set,
                version: i.version
            })), SYNO.API.Form.BasicForm.superclass.submit.call(this, t)
        }
        return this.doAction("submit", t), this
    },
    load: function(t) {
        return this.doAction("load", t), this
    },
    getValues: function(t, e) {
        return !0 === t ? SYNO.API.Form.Serialize(this.el.dom, e) : SYNO.API.Form.Retrieve(this.el.dom, !1, e)
    },
    loadRecords: function(t, e) {
        for (var i = 0; i < e.length && (t[i] && e[i]); i++) t[i].success && this.setFieldValues(t[i].data, e[i])
    },
    setFieldValues: function(t, e) {
        var i, s, n, o, r, a, l, c;
        if (c = function(t) {
                this.trackResetOnLoad && (t.originalValue = t.getValue())
            }, Ext.isArray(t))
            for (r = 0, l = t.length; r < l; r++) {
                var u = t[r];
                for (o = this.findFields(u.id), a = 0; a < o.length; a++)
                    if (i = o[a]) {
                        if (!SYNO.ux.Utils.checkFieldApiConsistency(i, e, "get")) continue;
                        s = [i], ("radio" === i.inputType || i instanceof SYNO.ux.Radio) && (s = SYNO.ux.Utils.getRadioGroup(this, u.id)), i.setValue(u.value), Ext.each(s, c, this)
                    }
            } else
                for (n in t)
                    if (!Ext.isFunction(t[r]))
                        for (o = this.findFields(n), r = 0; r < o.length; r++) i = o[r], SYNO.ux.Utils.checkFieldApiConsistency(i, e, "get") && (s = [i], ("radio" === i.inputType || i instanceof SYNO.ux.Radio) && (s = SYNO.ux.Utils.getRadioGroup(this, n)), i.setValue(t[n]), Ext.each(s, c, this));
        return this
    },
    findFields: function(t) {
        var e = [];
        return this.items.each(function i(s) {
            if (s.isFormField) {
                if (s.dataIndex == t || s.id == t || s.getName() == t) return e.push(s), !0;
                if (s.isComposite) return s.items.each(i);
                if (s instanceof Ext.form.CheckboxGroup && s.rendered) return s.eachItem(i)
            }
        }), e
    }
}), SYNO.API.Form.FormPanel = Ext.extend(Ext.form.FormPanel, {
    createForm: function() {
        var t = Ext.applyIf({
            appWindow: this,
            listeners: {}
        }, this.initialConfig);
        return new SYNO.API.Form.BasicForm(null, t)
    }
}), Ext.ns("SYNO.SDS.Utils"), SYNO.SDS.Utils.TabPanel = Ext.extend(SYNO.ux.TabPanel, {
    module: null,
    constructor: function(t) {
        var e;
        e = Ext.apply({
            checkFormDirty: !0,
            useStatusBar: !(!1 === t.useDefaultBtn && !t.buttons),
            useDefaultBtn: !0,
            deferredRender: !1,
            applyDirtyOnly: !1,
            loadDirtyOnly: !1,
            buttons: !1 !== t.useDefaultBtn ? [{
                xtype: "syno_button",
                btnStyle: "grey",
                text: _T("common", "reset"),
                scope: this,
                handler: this.cancelHandler
            }, {
                xtype: "syno_button",
                btnStyle: "blue",
                disabled: _S("demo_mode"),
                tooltip: _S("demo_mode") ? _JSLIBSTR("uicommon", "error_demo") : "",
                text: _T("common", "commit"),
                scope: this,
                handler: this.applyHandler
            }] : null
        }, t), e = this.addStatusBar(e), SYNO.SDS.Utils.TabPanel.superclass.constructor.call(this, e), this.addListener("beforetabchange", this.onBeforeTabChange, this)
    },
    addStatusBar: function(t) {
        if (!t.useStatusBar) return t;
        var e = {
            xtype: "statusbar",
            defaultText: "&nbsp;",
            statusAlign: "left",
            buttonAlign: "left",
            items: []
        };
        return t.buttons && (e.items = e.items.concat(t.buttons), delete t.buttons), Ext.applyIf(t, {
            fbar: e
        }), t
    },
    applyHandler: function(t, e) {
        this.applyAllForm()
    },
    cancelHandler: function(t, e) {
        this.resetAllForm()
    },
    hasFootbarPanel: function(t) {
        return t instanceof SYNO.SDS.Utils.FormPanel || t instanceof SYNO.SDS.Utils.EditorGridPanel || t instanceof SYNO.SDS.Utils.GridPanel
    },
    getApiArray: function(t, e) {
        var i = [];
        return this.items.each(function(s, n, o) {
            s instanceof SYNO.SDS.Utils.FormPanel && (e && this.loadDirtyOnly && !s.getForm().isDirty() || (i = i.concat(s.getApiArray(t))))
        }, this), SYNO.ux.Utils.uniqueApiArray(i)
    },
    getAllForms: function() {
        var t = [];
        return this.items.each(function(e, i, s) {
            this.hasFootbarPanel(e) && t.push(this.getPage(e))
        }, this), t
    },
    loadAllForm: function(t) {
        var e;
        if (!1 === this.onBeforeRequest("get")) return !1;
        this.getApiArray && (e = this.getApiArray("get")), e = this.processParams("get", e), this.sendAjaxRequest("get", e)
    },
    applyAllForm: function(t) {
        var e, i = {};
        if (!1 === this.onBeforeRequest("set")) return !1;
        this.items.each(function(t, e, s) {
            if (t instanceof SYNO.SDS.Utils.FormPanel) {
                var n = t.getForm();
                if (!this.applyDirtyOnly || n.isDirty()) {
                    var o = n.getValues(!1, "set");
                    Ext.apply(i, o)
                }
            }
        }, this), e = (e = this.constructApplyParams(i)).concat(this.getApiArray("get", !0)), e = this.processParams("set", e), this.sendAjaxRequest("set", e)
    },
    getPage: function(t) {
        return t.getForm ? t.getForm() : t
    },
    processParams: function(t, e) {
        return this.items.each(function(i, s, n) {
            if (this.hasFootbarPanel(i)) {
                var o = this.getPage(i);
                "set" === t && this.applyDirtyOnly && !o.isDirty() || (e = i.processParams(t, e))
            }
        }, this), e
    },
    resetAllForm: function() {
        var t = this.getAllForms();
        Ext.each(t, function(t, e, i) {
            t.reset()
        }, this)
    },
    isAnyFormDirty: function() {
        var t = this.getAllForms(),
            e = !1;
        return Ext.each(t, function(t, i, s) {
            if (t.isDirty()) return e = !0, !1
        }, this), e
    },
    getAjaxCfg: function(t) {
        return {}
    },
    getCompoundCfg: function(t) {
        return {}
    },
    sendAjaxRequest: function(t, e) {
        "get" === t ? this.setStatusBusy() : this.setStatusBusy({
            text: _T("common", "saving")
        });
        var i = this.getAjaxCfg(t),
            s = this.getCompoundCfg(t),
            n = Ext.apply({
                params: {},
                compound: {
                    stopwhenerror: !1,
                    params: e
                },
                scope: this,
                callback: function(e, i, s) {
                    this.clearStatusBusy(), e ? this.onApiSuccess(t, i, s) : this.onApiFailure(t, i, s)
                }
            }, i);
        n.compound = Ext.apply(n.compound, s), this.sendWebAPI(n)
    },
    onBeforeRequest: function(t) {
        var e = !1;
        if (this.items.each(function(i, s, n) {
                if (this.hasFootbarPanel(i)) return i.onBeforeRequest(t) ? void 0 : (e = !0, !1)
            }, this), e) return !1;
        if ("get" === t) return !0;
        if (this.checkFormDirty && !this.isAnyFormDirty()) {
            var i = _T("error", "nochange_subject");
            return this.setStatusError({
                text: i,
                clear: !0
            }), !1
        }
        var s = this.getAllForms(),
            n = !0;
        return Ext.each(s, function(t, e, i) {
            if (!t.isValid()) return n = !1, this.setStatusError({
                text: _T("common", "forminvalid"),
                clear: !0
            }), this.setActiveByForm(t, e), !1
        }, this), n
    },
    onApiSuccess: function(t, e, i) {
        "set" === t && (e.has_fail || this.setStatusOK()), this.processReturnData(t, e, i)
    },
    processReturnData: function(t, e, i) {
        this.items.each(function(s, n, o) {
            if (this.hasFootbarPanel(s)) {
                var r = this.getPage(s);
                "set" === t && this.applyDirtyOnly && !r.isDirty() || s.processReturnData(t, e, i)
            }
        }, this)
    },
    onApiFailure: function(t, e, i) {
        "set" === t ? this.setStatus({
            text: _T("error", "save"),
            iconCls: "syno-ux-statusbar-error"
        }) : "get" === t && this.setStatus({
            text: _T("common", "loadres_fail"),
            iconCls: "syno-ux-statusbar-error"
        })
    },
    onBeforeTabChange: function(t, e, i) {
        if (!e || !0 === e.disabled) return !1;
        var s = t.getFooterToolbar();
        if (!s) return !0;
        var n = s.getEl();
        return n ? (n.parent() && n.parent().hasClass("x-tab-panel-footer") && (n = n.parent()), this.hasFootbarPanel(e) ? n.show() : n.applyStyles({
            display: "none"
        }), t.doLayout(!1, !1), !0) : (s[this.hasFootbarPanel(e) ? "show" : "hide"](), !0)
    },
    setActiveByForm: function(t, e) {
        var i = this.getAllForms();
        Ext.isNumber(e) && this.items.getCount() === i.length ? this.setActiveTab(e) : this.items.each(function(e, i, s) {
            if (e.getForm && e.getForm() === t) return this.setActiveTab(i), !1
        }, this)
    },
    onPageDeactivate: function() {
        return !this.checkFormDirty || !this.isAnyFormDirty()
    },
    constructApplyParams: function(t) {
        var e, i, s, n, o, r, a = {},
            l = [];
        for (i in t)
            if (t.hasOwnProperty(i)) {
                if (4 != (e = i.split("|")).length) continue;
                s = i.substr(0, i.lastIndexOf("|")), n = i.substr(i.lastIndexOf("|") + 1), o = t[i], a[s] || (a[s] = {}), a[s][n] = o
            } for (s in a)
            if (a.hasOwnProperty(s)) {
                for (n in (r = {
                        api: (e = s.split("|"))[0],
                        method: e[1],
                        version: e[2]
                    }).params = SYNO.ux.Utils.getApiParams(r, this.getApiArray("set")), a[s]) a[s].hasOwnProperty(n) && (r.params[n] = a[s][n]);
                l.push(r)
            } return l
    },
    clearStatus: function(t) {
        var e = this.getFooterToolbar();
        e && Ext.isFunction(e.clearStatus) && e.clearStatus(t)
    },
    clearStatusBusy: function(t) {
        this.clearStatus(t), this.unmaskAppWin()
    },
    setStatus: function(t) {
        t = t || {};
        var e = this.getFooterToolbar();
        e && Ext.isFunction(e.setStatus) && e.setStatus(t)
    },
    maskAppWin: function() {
        var t = this.findWindow();
        t && Ext.isDefined(t.maskForBusy) && t.maskForBusy()
    },
    unmaskAppWin: function() {
        var t = this.findWindow();
        t && Ext.isDefined(t.unmask) && t.unmask()
    },
    setStatusBusy: function(t) {
        t = t || {}, Ext.applyIf(t, {
            text: _T("common", "loading"),
            iconCls: "syno-ux-statusbar-loading"
        }), this.setStatus(t), this.maskAppWin()
    },
    setStatusOK: function(t) {
        t = t || {}, Ext.applyIf(t, {
            text: _T("common", "setting_applied"),
            iconCls: "syno-ux-statusbar-success",
            clear: !0
        }), this.setStatus(t)
    },
    setStatusError: function(t) {
        t = t || {}, Ext.applyIf(t, {
            text: _T("common", "error_system"),
            iconCls: "syno-ux-statusbar-error"
        }), this.setStatus(t)
    }
}), Ext.ns("SYNO.ux"), SYNO.SDS.Utils.FormPanel = Ext.extend(SYNO.ux.FormPanel, {
    module: null,
    constructor: function(t) {
        var e;
        e = Ext.apply({
            checkFormDirty: !0,
            trackResetOnLoad: !0,
            useStatusBar: t.useDefaultBtn || t.buttons,
            useDefaultBtn: !1,
            hideMode: "offsets",
            buttons: !0 === t.useDefaultBtn ? [{
                xtype: "syno_button",
                btnStyle: "grey",
                text: _T("common", "reset"),
                scope: this,
                handler: this.cancelHandler
            }, {
                xtype: "syno_button",
                btnStyle: "blue",
                disabled: _S("demo_mode"),
                tooltip: _S("demo_mode") ? _JSLIBSTR("uicommon", "error_demo") : "",
                text: _T("common", "commit"),
                scope: this,
                handler: this.applyHandler
            }] : null
        }, t), e = this.addStatusBar(e), SYNO.SDS.Utils.FormPanel.superclass.constructor.call(this, e)
    },
    addStatusBar: function(t) {
        if (!t.useStatusBar) return t;
        var e = {
            xtype: "statusbar",
            defaultText: "&nbsp;",
            statusAlign: "left",
            buttonAlign: "left",
            items: []
        };
        return t.buttons && (e.items = e.items.concat(t.buttons), delete t.buttons), Ext.applyIf(t, {
            fbar: e
        }), t
    },
    onBeforeRequest: function(t) {
        return !0
    },
    onBeforeAction: function(t, e) {
        if ("get" === e) return !0;
        if (this.checkFormDirty && !this.isFormDirty()) {
            var i = _T("error", "nochange_subject");
            return this.setStatusError({
                text: i,
                clear: !0
            }), !1
        }
        return !!t.isValid() || (this.setStatusError({
            text: _T("common", "forminvalid"),
            clear: !0
        }), !1)
    },
    onApiSuccess: function(t, e, i) {
        "set" === t && (Ext.isBoolean(e.has_fail) && e.has_fail || this.setStatusOK()), this.processReturnData(t, e, i)
    },
    processReturnData: function(t, e, i) {
        var s = this.getForm();
        i && Ext.isArray(i.compound) && s.loadRecords(e.result, i.compound)
    },
    onApiFailure: function(t, e, i) {
        "get" === t ? this.reportLoadFail(this.getForm(), t) : "set" === t && this.reportFormSubmitFail(this.getForm(), t)
    },
    reportLoadFail: function(t, e) {
        this.setStatus({
            text: _T("common", "loadres_fail"),
            iconCls: "syno-ux-statusbar-error"
        })
    },
    reportFormSubmitFail: function(t, e) {
        this.setStatus({
            text: _T("error", "save"),
            iconCls: "syno-ux-statusbar-error"
        })
    },
    applyHandler: function(t, e) {
        this.applyForm()
    },
    cancelHandler: function(t, e) {
        this.getForm().reset()
    },
    applyForm: function() {
        var t = this.getForm();
        if (!1 === this.onBeforeAction(t, "set")) return !1;
        var e = t.getValues(!1, "set"),
            i = this.constructApplyParams(e);
        i = i.concat(this.getApiArray("get")), i = this.processParams("set", i), this.sendAjaxRequest("set", i)
    },
    upload: function() {
        var t = this.getForm();
        if (!this.fileUpload || !1 === this.onBeforeAction(t, "set")) return !1;
        this.setStatusBusy({
            text: _T("common", "saving")
        }), this.getForm().submit({
            clientValidation: !1,
            scope: this,
            callback: function(t, e, i) {
                this.clearStatusBusy(), t ? this.onApiSuccess("set", e, i) : this.onApiFailure("set", e, i)
            }
        })
    },
    processParams: function(t, e) {
        return e
    },
    loadForm: function(t) {
        var e;
        if (!1 === this.onBeforeAction(this.getForm(), "get")) return !1;
        e = this.getApiArray("get"), e = this.processParams("get", e), this.sendAjaxRequest("get", e)
    },
    getAjaxCfg: function(t) {
        return {}
    },
    getCompoundCfg: function(t) {
        return {}
    },
    sendAjaxRequest: function(t, e) {
        "get" === t ? this.setStatusBusy() : this.setStatusBusy({
            text: _T("common", "saving")
        });
        var i = this.getAjaxCfg(t),
            s = this.getCompoundCfg(t),
            n = Ext.apply({
                fileUpload: !1,
                clientValidation: !1,
                compound: {
                    stopwhenerror: !1,
                    params: e
                },
                scope: this,
                callback: function(e, i, s) {
                    this.clearStatusBusy(), e ? this.onApiSuccess(t, i, s) : this.onApiFailure(t, i, s)
                }
            }, i);
        n.compound = Ext.apply(n.compound, s), this.getForm().submit(n)
    },
    onPageDeactivate: function() {
        return !this.checkFormDirty || !this.isFormDirty()
    },
    isFormDirty: function() {
        return this.getForm().isDirty()
    },
    getAbsoluteURL: function(t) {
        return this.module ? this.module.getAbsoluteURL(t) : t
    },
    createForm: function() {
        var t = Ext.applyIf({
            appWindow: this,
            listeners: {}
        }, this.initialConfig);
        return new SYNO.API.Form.BasicForm(null, t)
    },
    getApiArray: function(t) {
        var e = SYNO.ux.Utils.getApiArray(this, t, 0, 3);
        return e = SYNO.ux.Utils.uniqueApiArray(e)
    },
    constructApplyParams: function(t) {
        var e, i, s, n, o, r, a = {},
            l = [];
        for (i in t)
            if (t.hasOwnProperty(i)) {
                if (4 != (e = i.split("|")).length) continue;
                s = i.substr(0, i.lastIndexOf("|")), n = i.substr(i.lastIndexOf("|") + 1), o = t[i], a[s] || (a[s] = {}), a[s][n] = o
            } for (s in a)
            if (a.hasOwnProperty(s)) {
                for (n in (r = {
                        api: (e = s.split("|"))[0],
                        method: e[1],
                        version: e[2]
                    }).params = SYNO.ux.Utils.getApiParams(r, this.getApiArray("set")), a[s]) a[s].hasOwnProperty(n) && (r.params[n] = a[s][n]);
                l.push(r)
            } return l
    },
    clearStatus: function(t) {
        var e = this.getFooterToolbar();
        e && Ext.isFunction(e.clearStatus) && e.clearStatus(t)
    },
    clearStatusBusy: function(t) {
        this.clearStatus(t), this.unmaskAppWin()
    },
    setStatus: function(t) {
        t = t || {};
        var e = this.getFooterToolbar();
        e && Ext.isFunction(e.setStatus) && e.setStatus(t)
    },
    maskAppWin: function() {
        var t = this.findWindow();
        t && Ext.isDefined(t.maskForBusy) && t.maskForBusy()
    },
    unmaskAppWin: function() {
        var t = this.findWindow();
        t && Ext.isDefined(t.unmask) && t.unmask()
    },
    setStatusBusy: function(t) {
        t = t || {}, Ext.applyIf(t, {
            text: _T("common", "loading"),
            iconCls: "syno-ux-statusbar-loading"
        }), this.setStatus(t), this.maskAppWin()
    },
    setStatusOK: function(t) {
        t = t || {}, Ext.applyIf(t, {
            text: _T("common", "setting_applied"),
            iconCls: "syno-ux-statusbar-success",
            clear: !0
        }), this.setStatus(t)
    },
    setStatusError: function(t) {
        t = t || {}, Ext.applyIf(t, {
            text: _T("common", "error_system"),
            iconCls: "syno-ux-statusbar-error"
        }), this.setStatus(t)
    }
}), Ext.ns("SYNO.ux"), SYNO.SDS.Utils.EditorGridPanel = Ext.extend(SYNO.ux.EditorGridPanel, {
    module: null,
    constructor: function(t) {
        SYNO.SDS.Utils.EditorGridPanel.superclass.constructor.call(this, t)
    },
    isValid: function() {
        var t = !0;
        return this.items.each(function(e) {
            e.validate() || (t = !1)
        }), t
    },
    reset: function() {
        return this.items.each(function(t) {
            t.reset()
        }), this
    },
    onBeforeRequest: function(t) {
        return !0
    },
    processParams: function(t, e) {
        return e
    },
    processReturnData: function(t, e, i) {}
}), SYNO.SDS.Utils.GridPanel = Ext.extend(SYNO.ux.GridPanel, {
    module: null,
    constructor: function(t) {
        this.form = this, SYNO.SDS.Utils.GridPanel.superclass.constructor.call(this, t)
    },
    isValid: function() {
        var t = !0;
        return this.items.each(function(e) {
            e.validate() || (t = !1)
        }), t
    },
    reset: function() {
        return this.items.each(function(t) {
            t.reset()
        }), this
    },
    onBeforeRequest: function(t) {
        return !0
    },
    processParams: function(t, e) {
        return e
    },
    processReturnData: function(t, e, i) {}
}), SYNO.SDS.Utils.IFrame = {
    createIFrame: function(t, e) {
        var i = Ext.id(),
            s = t.createElement("iframe");
        return s.setAttribute("src", ""), s.setAttribute("id", i), s.setAttribute("name", i), e && s.setAttribute("src", e), s.setAttribute("frameBorder", "0"), s.setAttribute("style", "border:0px none;width:0;height:0;position:absolute;top:-100000px"), t.body.appendChild(s), s
    },
    cleanIframe: function(t, e) {
        try {
            Ext.EventManager.removeAll(e), Ext.destroy(e), t.body.removeChild(e), e = void 0
        } catch (t) {}
    },
    getWebAPIResp: function(t) {
        var e;
        try {
            e = Ext.decode(t.contentDocument.body.firstChild.innerHTML), Ext.isEmpty(e.success) && (e = void 0)
        } catch (t) {
            e = void 0
        }
        return e
    },
    request: function(t, e, i, s, n, o) {
        var r, a, l = document,
            c = SYNO.SDS.Utils.IFrame.createIFrame(l, s ? Ext.SSL_SECURE_URL : o ? t : Ext.urlAppend(t)),
            u = Ext.isIE ? c.contentWindow.document : c.contentDocument || window.frames[c.id].document;
        if (n = Ext.isNumber(n) ? n : 12e4, r = setTimeout(function() {
                Ext.isFunction(e) && e.call(i || this, "timeout", c), SYNO.SDS.Utils.IFrame.cleanIframe.defer(100, this, [l, c])
            }.createDelegate(this), n), s) {
            for (var d in (a = document.createElement("form")).setAttribute("name", "dlform"), a.setAttribute("action", o ? t : Ext.urlAppend(t)), a.setAttribute("method", "POST"), s)
                if (s.hasOwnProperty(d)) {
                    var h = s[d];
                    a.appendChild(SYNO.SDS.Utils.IFrame.createHiddenInput(d, h))
                } u.body.appendChild(a)
        }
        return Ext.EventManager.on(c, "load", function() {
            var t;
            Ext.isEmpty(r) || clearTimeout(r), Ext.isFunction(e) && (t = this.getWebAPIResp(c), Ext.isObject(t) ? e.call(i || this, "load", c, t.success, t.success ? t.data : t.error) : e.call(i || this, "load", c)), SYNO.SDS.Utils.IFrame.cleanIframe.defer(100, this, [l, c])
        }, this, {
            single: !0
        }), Ext.EventManager.on(c, "error", function() {
            Ext.isEmpty(r) || clearTimeout(r), Ext.isFunction(e) && e.call(i || this, "error", c), SYNO.SDS.Utils.IFrame.cleanIframe.defer(100, this, [l, c])
        }, this, {
            single: !0
        }), s && (a.submit(), Ext.removeNode(a)), c
    },
    requestWebAPI: function(t) {
        var e, i, s, n, o, r;
        if (Ext.isObject(t.webapi) && SYNO.ux.Utils.checkApiObjValid(t.webapi)) {
            if (n = t.webapi, s = Ext.isObject(t.appWindow) ? t.appWindow.findAppWindow() : t.appWindow, SYNO.SDS.Utils.CMS.IsAllowRelay(s) && s.hasOpenConfig("cms_id")) i = {
                api: "SYNO.CMS.DS",
                version: 1,
                method: "relay"
            }, o = {
                id: s.getOpenConfig("cms_id"),
                timeout: s.getOpenConfig("cms_timeout") || 120,
                webapi: Ext.apply({
                    api: n.api,
                    version: n.version,
                    method: n.method
                }, n.params)
            }, r = n.encryption ? ["webapi"] : null;
            else {
                if (!(!1 === s || s instanceof SYNO.SDS.AppWindow)) return SYNO.Debug.error("appWindow is invalid!"), SYNO.Debug.debug("appWindow can be found by Ext.Component.findAppWindow"), void SYNO.Debug.debug("ex: this.findAppWindow() or config.module.appWin.findAppWindow()");
                i = {
                    api: n.api,
                    method: n.method,
                    version: n.version
                }, o = n.params, r = n.encryption
            }
            return r ? (e = SYNO.API.Manager.getBaseURL(i, !1, t.filename), o = this.encodeParams(i.api, o), this.sendEncrypedRequest({
                reqObj: {
                    url: e,
                    params: o
                },
                reqEnc: r,
                config: t
            })) : (i.params = o, e = SYNO.API.Manager.getBaseURL(i, !1, t.filename), this.request(e, t.callback, t.scope, null, t.timeout, t.skipAppendSynoToken))
        }
        SYNO.Debug.error("webapi is invalid")
    },
    sendEncrypedRequest: function(t) {
        return SYNO.API.Manager.requestAPI(Ext.apply({
            api: "SYNO.API.Encryption",
            method: "getinfo",
            version: 1,
            params: {
                format: "module"
            },
            callback: this.onEncryptRequestAPI,
            scope: this
        }, t))
    },
    onEncryptRequestAPI: function(t, e, i, s) {
        var n, o, r = s.config,
            a = s.reqObj,
            l = s.reqEnc;
        if (t) {
            for (SYNO.Encryption.CipherKey = e.cipherkey, SYNO.Encryption.RSAModulus = e.public_key, SYNO.Encryption.CipherToken = e.ciphertoken, SYNO.Encryption.TimeBias = e.server_time - Math.floor(+new Date / 1e3), n = Ext.copyTo({}, a.params, l), n = SYNO.Encryption.EncryptParam(n), o = 0; o < l.length; o++) delete a.params[l[o]];
            a.params = Ext.apply(a.params, n)
        }
        return this.request(a.url, r.callback, r.scope, a.params, r.timeout, r.skipAppendSynoToken)
    },
    encodeParams: function(t, e) {
        return "JSON" === SYNO.API.GetKnownAPI(t, e).requestFormat ? SYNO.API.EncodeParams(e) : e
    },
    createHiddenInput: function(t, e) {
        var i = document.createElement("input");
        return i.setAttribute("type", "hidden"), i.setAttribute("name", t), i.setAttribute("value", e), i
    }
}, Ext.define("SYNO.ux.PasswordField", {
    extend: "SYNO.ux.TextField",
    xtype: "syno_passwordfield",
    constructor: function(t) {
        var e = {
            textType: "password",
            exPwdStrength: 1,
            updateWhenRender: !0,
            pwdStrengthText: [_T("welcome", "passwd_weak"), _T("welcome", "passwd_medium"), _T("welcome", "passwd_strong")],
            pwdStrengthCls: ["weak", "medium", "strong"]
        };
        this.callParent([Ext.apply(e, t)])
    },
    onRender: function() {
        this.callParent(arguments), this.strengthEl = this.container.createChild({
            tag: "div",
            cls: "password-strength weak",
            children: [{
                cls: "strength-block block-1"
            }, {
                cls: "strength-block block-2"
            }, {
                cls: "strength-block block-3"
            }, {
                cls: "strength-text",
                html: _T("welcome", "passwd_weak")
            }]
        }), this.updateWhenRender && this.updateStrengthCls(), this.mon(this.el, "keyup", this.updateStrengthCls, this, {
            buffer: this.getStrengthBuffer || 100
        }), this.mon(this, "beforedestroy", this.onBeforeDestroy.bind(this))
    },
    normalizeStregth: function(t) {
        return Math.floor(t / 2) + 1
    },
    getStrengthEl: function() {
        return this.strengthEl
    },
    hidePasswordStrength: function() {
        this.strengthEl.setDisplayed("none")
    },
    showPasswordStrength: function() {
        this.strengthEl.setDisplayed(!0)
    },
    onPasswordStrengthGet: function(t) {
        var e = this.normalizeStregth(t.score),
            i = this.strengthEl,
            s = i.child(".strength-text");
        this.exPwdStrength !== e && (i.removeClass(this.pwdStrengthCls[this.exPwdStrength - 1]), i.addClass(this.pwdStrengthCls[e - 1]), s.update(this.pwdStrengthText[e - 1]), this.exPwdStrength = e), this.fireEvent("password_strength_get", [this].concat(arguments))
    },
    updateStrengthCls: function() {
        this.sendWebAPIPromise({
            api: "SYNO.Core.User.PasswordMeter",
            method: "evaluate",
            version: 1,
            encryption: ["password"],
            params: {
                password: this.getValue()
            }
        }).then(this.onPasswordStrengthGet.bind(this))
    },
    onBeforeDestroy: function() {
        this.strengthEl.remove(), this.strengthEl = null
    }
}), Ext.define("SYNO.SDS.VuePanel", {
    extend: "Ext.Container",
    autoEl: {
        tag: "div"
    },
    title: "Unknown Title",
    constructor: function(t) {
        t.vueClass || SYNO.Debug.error("SYNO.SDS.VuePanel should be along with vueClass"), this.callParent([t])
    },
    onRender: function(t, e) {
        Ext.Component.prototype.onRender.apply(this, arguments), this.mountElDom = document.createElement("div"), this.mountElDom.id = this.mountId, this.el.dom.appendChild(this.mountElDom);
        var i = new this.vueClass;
        i._$extPanel = this, i.$mount(this.mountElDom), this._$vueInst = i, SYNO.SDS.Desktop && i && SYNO.SDS.Desktop.appendChild(i), this.addManagedComponent(this._$vueInst)
    }
}), Ext.namespace("SYNO.SDS.AppInstance"), 
/**
 * @class SYNO.SDS.AppInstance
 * @extends Ext.Component
 * Application instance class
 *
 */
SYNO.SDS.AppInstance = Ext.extend(Ext.Component, {
    window: null,
    trayItem: null,
    instances: null,
    taskButton: null,
    blMainApp: !1,
    constructor: function(t) {
        _S("standalone") && (this.blMainApp = this.jsConfig.jsID === _S("standaloneAppName")), SYNO.SDS.AppInstance.superclass.constructor.apply(this, arguments), SYNO.SDS.AppMgr.register(this)
    },
    beforeDestroy: function() {
        !0 === this.fullsize && SYNO.SDS.StatusNotifier.fireEvent("fullsizeappdestroy"), this.jsConfig.upgradeApp && !0 === this.jsConfig.upgradeApp && SYNO.SDS.StatusNotifier.fireEvent("upgradeappdestroy"), SYNO.SDS.AppInstance.superclass.beforeDestroy.apply(this, arguments), this.onBeforeDestroy()
    },
    onBeforeDestroy: function() {
        this.instances = null, this.window = null, this.trayItem = null, this.appItem = null, this.taskButton = null, SYNO.SDS.AppMgr.unregister(this)
    },
    beforeOpen: Ext.emptyFn,
    initInstance: function(t) {
        var e;
        if (!this.window && this.appWindowName) {
            if (!0 === this.fullsize)
                if (!(!!this.shouldLaunch && this.shouldLaunch(t))) return void this.destroy();
            e = Ext.getClassByName(this.appWindowName), this.window = new e(Ext.apply({
                appInstance: this,
                fromRestore: t.fromRestore,
                autoStart: t.autoStart,
                autoCenter: t.autoCenter
            }, t.windowState || {})), this.addInstance(this.window), this.window.init(), this.window.open(t)
        }!this.trayItem && this.appTrayItemName && (e = Ext.getClassByName(this.appTrayItemName), this.trayItem = new e(Ext.apply({
            appInstance: this
        })), this.addInstance(this.trayItem), this.trayItem.open(t)), !this.appItem && this.appItemName && (e = Ext.getClassByName(this.appItemName), this.appItem = new e(Ext.apply({
            appInstance: this
        })), this.addInstance(this.appItem), this.appItem.open(t))
    },
    open: function(t) {
        if (!Ext.isObject(t) || !Ext.isNumber(t.cms_id) || 0 >= t.cms_id) return this.delayOpen(t);
        SYNO.API.Info.UpdateById({
            cms_id: t.cms_id,
            callback: this.delayOpen,
            args: arguments,
            scope: this
        }, !0)
    },
    delayOpen: function() {
        return this.opened ? this.onRequest.apply(this, arguments) : (this.opened = !0, this.onOpen.apply(this, arguments))
    },
    onOpen: function(t) {
        !1 !== this.beforeOpen(t) ? (this.initInstance(t), this.checkAlive()) : this.destroy()
    },
    onRequest: function(t) {
        this.window && this.window.open(t), this.trayItem && this.trayItem.open(t), this.appItem && this.appItem.open(t)
    },
    checkAlive: function() {
        this.destroying || this.instances && this.instances.length || this.destroy()
    },
    addInstance: function(t) {
        t.appInstance = this, this.instances = this.instances || [], this.instances.push(t), this.addManagedComponent(t)
    },
    removeInstance: function(t) {
        t.appInstance = null, this.instances = this.instances || [], this.instances.remove(t), this.removeManagedComponent(t), this.checkAlive()
    },
    shouldNotifyMsg: function(t, e) {
        return !0
    },
    getJsConfig: function() {
        return this.jsConfig
    },
    getRestoreSizePos: function(t) {
        return this.getUserSettings("restoreSizePos") || {}
    },
    getUserSettings: function(t) {
        return SYNO.SDS.UserSettings.getProperty(this.jsConfig.jsID, t)
    },
    setUserSettings: function(t, e) {
        return SYNO.SDS.UserSettings.setProperty(this.jsConfig.jsID, t, e)
    },
    getStateParam: function() {
        var t = {
            windowState: {}
        };
        return Ext.isEmpty(this.window) ? t : (Ext.apply(t, {
            windowState: this.window.getStateParam()
        }, this.window.openConfig), t)
    }
}), Ext.namespace("SYNO.SDS.AppWindow"), Ext.define("SYNO.SDS.FullScreenToolbar", {
    extend: "Ext.Container",
    constructor: function(t) {
        t.appWin && t.appWin instanceof SYNO.SDS.AppWindow ? (this.offsetX = t && t.offset ? t.offset[0] : 0, this.offsetY = t && t.offset ? t.offset[1] : 0, this.callParent([this.fillConfig(t)])) : SYNO.Debug.error("Need to add appWin in config!")
    },
    fillConfig: function(t) {
        this.contentBox = new Ext.BoxComponent({
            cls: "syno-sds-fullscreen-toolbar-content-container"
        });
        var e = {
            hideMode: "offset",
            cls: "syno-sds-fullscreen-toolbar",
            renderTo: SYNO.SDS.Desktop.getEl(),
            items: [this.contentBox]
        };
        return Ext.apply(e, t)
    },
    adjustPos: function() {
        var t = "tl",
            e = [_S("standalone") ? 10 : 0, _S("standalone") ? 10 : 0],
            i = this.appWin.fsHandler,
            s = this.el.parent();
        i ? (s = i.el, t = "br", e[0] -= this.el.getWidth()) : "b" === this.dir ? (t = "bl", e[1] -= _S("standalone") ? this.el.getHeight() + 10 : this.el.getHeight()) : "r" === this.dir && (t = "tr", e[0] -= _S("standalone") ? this.el.getWidth() + 10 : this.el.getWidth()), e[0] += this.offsetX, e[1] += this.offsetY, this.el.alignTo(s, t, e), this.el.applyStyles({
            zIndex: parseInt(this.appWin.el.getStyle("zIndex"), 10) + 1
        })
    },
    cancleHideTask: function() {
        this.hideTask || (this.hideTask = new Ext.util.DelayedTask(this.hide, this)), this.hideTask.delay(2e3)
    },
    show: function(t, e) {
        this.cancleHideTask(), this.adjustPos(), this.el.hasClass("dissolve-in") || (this.removeClass("dissolve-out"), this.addClass("dissolve-in"))
    },
    hide: function(t) {
        if (t) return Ext.each(this.contentBox.el.dom.childNodes, function(t) {
            var e = Ext.get(t);
            e.orgParent.appendChild(e)
        }), this.removeParentClsFromContentBox(), void this.callParent();
        this.el.hasClass("dissolve-in") && (this.removeClass("dissolve-in"), this.addClass("dissolve-out")), this.hideTask && (this.hideTask = null)
    },
    addParentClsToContentBox: function(t) {
        Ext.isArray(t) ? Ext.each(t, this.addParentClsToContentBox, this) : Ext.isString(t) && (this.contentBox.addClass(t), this.contentBox.addedCls || (this.contentBox.addedCls = []), this.contentBox.addedCls.push(t))
    },
    removeParentClsFromContentBox: function() {
        this.contentBox.addedCls && this.contentBox.addedCls.each(function(t) {
            this.contentBox.removeClass(t)
        }, this)
    },
    addElements: function(t) {
        Ext.isArray(t) ? Ext.each(t, this.addElements, this) : Ext.isObject(t) && t instanceof Ext.Element && (t.orgParent = t.parent(), this.contentBox.el.appendChild(t))
    }
}),
/**
 * @class SYNO.SDS.AppWindow
 * @extends SYNO.SDS.BaseWindow
 * Application window class
 *
 */
  Ext.define("SYNO.SDS.AppWindow", {
    extend: "SYNO.SDS.BaseWindow",
    moveDirty: !1,
    resizeDirty: !1,
    autoCenter: !0,
    initialized: !1,
    taskButton: null,
    ariaRole: "application",
    constructor: function(t) {
        var e;
        t = Ext.apply({}, t, {
            useStatusBar: Ext.isDefined(t.buttons),
            showHelp: !0,
            toggleGrayOverlay: !0,
            toggleFullScreen: !1,
            autoCenter: !0
        }), t = Ext.apply(t, {
            title: null,
            iconCls: "x-panel-icon",
            openConfig: {
                dsm_version: _S("majorversion") + "." + _S("minorversion")
            }
        }), !_S("standalone") && t.appInstance && (!0 === t.autoStart || !0 !== t.fromRestore && !1 !== t.autoRestoreSizePos) && Ext.apply(t, this.getRestoreSizePos(t)), !_S("standalone") && t.showHelp && (Ext.isArray(t.tools) || (t.tools = []), t.tools.push({
            id: "help",
            text: _T("common", "alt_help"),
            scope: this,
            handler: this.onClickHelp
        })), t.toggleFullScreen && SYNO.SDS.UIFeatures.test("isSupportFullScreen") && (this.isFullScreen = !1, Ext.isArray(t.tools) || (t.tools = []), t.tools.push({
            id: "fullscreen",
            text: _T("personal_settings", "menu_style_fullscreen"),
            scope: this,
            handler: this.onClickFullScrren
        })), e = !Ext.isDefined(t.maximizable) || t.maximizable;
        var i = !!t.appInstance && t.appInstance.blMainApp;
        if (_S("standalone")) {
            if (i) Ext.apply(t, {
                maximizable: !1,
                maximized: e,
                closable: !1,
                modal: !1
            }), t.cls = (t.cls || "") + (this.cls || "") + " sds-standalone-main-window", "true" === _S("remove_banner") && (t.cls += " sds-standalone-main-window--no-banner"), document.title = t.title || document.title;
            else if (Ext.apply(t, {
                    maximizable: !1,
                    maximized: !1,
                    closable: !0,
                    modal: !0
                }), e) {
                Ext.EventManager.onWindowResize(this.onModalWindowResize, this), Ext.apply(t, {
                    x: 10,
                    y: 10,
                    width: Ext.lib.Dom.getViewWidth() - 20,
                    height: Ext.lib.Dom.getViewHeight() - 20
                })
            }
            Ext.apply(t, {
                resizable: !1,
                draggable: !1,
                minimizable: !1
            })
        }
        if ((_S("isMobile") || Ext.isIE10Touch) && e && Ext.apply(t, {
                maximized: !0
            }), t = this.overwriteAppWinConfig(t), SYNO.SDS.AppWindow.superclass.constructor.call(this, t), t.maximized ? SYNO.SDS.StatusNotifier.fireEvent("windowMaximize") : (_S("standalone") && this.anchorTo(this.container, "c-c"), (_S("isMobile") || Ext.isIE10Touch) && this.anchorTo(this.container, "t-t")), this.mon(this, "move", this.onWindowMove, this), this.resizer && this.mon(this.resizer, "resize", this.onHandlerResize, this), t.toggleFullScreen && this.bindFullScreenEvents(), _S("standalone") && i) {
            var s, n = this.getSmallIcon(!0);
            s = SYNO.SDS.UIFeatures.test("isRetina") ? [32, 64, 256] : [16, 32, 128], Ext.each(s, function(t) {
                n.indexOf("webman/3rdparty/") >= 0 ? SYNO.SDS.Utils.addFavIconLink(n.replace(/(res=)(\d)*/, "$1" + t), "image/png", t + "x" + t) : SYNO.SDS.Utils.addFavIconLink(n.replace(/(_16|_32)/, "_" + t), "image/png", t + "x" + t)
            }), this.mon(this, "titlechange", function() {
                document.title = this.title || document.title
            }, this)
        }!0 === this.splitWindow && this.addClass("x-window-split")
    },
    getTrait: function() {
        return this.jsConfig && this.jsConfig.jsID ? this.jsConfig.jsID : this.callParent()
    },
    _onBeforeMaximize: function() {
        return SYNO.SDS.StatusNotifier.fireEvent("windowBeforeMaximize", this), this.callParent()
    },
    _onMinimize: function() {
        return SYNO.SDS.StatusNotifier.fireEvent("windowMinimize", this), this.callParent()
    },
    _onActivate: function() {
        return SYNO.SDS.StatusNotifier.fireEvent("windowActivate", this), this.callParent()
    },
    _onRestore: function() {
        return SYNO.SDS.StatusNotifier.fireEvent("windowRestore", this), this.callParent()
    },
    _onClose: function() {
        return SYNO.SDS.StatusNotifier.fireEvent("windowClose", this), this.callParent()
    },
    bindFullScreenEvents: function() {
        document.fullscreenEnabled ? document.addEventListener("fullscreenchange", this.handleFSChange.createDelegate(this), !1) : document.webkitFullscreenEnabled ? document.addEventListener("webkitfullscreenchange", this.handleFSChange.createDelegate(this), !1) : document.mozFullScreenEnabled ? document.addEventListener("mozfullscreenchange", this.handleFSChange.createDelegate(this), !1) : document.msFullscreenEnabled && document.addEventListener("MSFullscreenChange", this.handleFSChange.createDelegate(this), !1)
    },
    isAlwaysOnTop: function() {
        if (!0 === this.toggleFullScreen && !0 === this.isFullScreen) return !0
    },
    handleFSChange: function() {
        if (this.isFullScreen) {
            if (SYNO.SDS.UIFeatures.isFullScreenMode()) {
                if (!1 === this.fireEvent("beforeenablefullscreen")) return;
                _S("standalone") || (SYNO.SDS.TaskBar.hide(), SYNO.SDS.Desktop.getEl().setStyle({
                    top: "0px",
                    zIndex: 0,
                    height: window.screen.height + "px"
                }), this.lastStateMaximized = this.maximized, this.lastStateMaximized ? (this.setPosition(0, 0), this.fitContainer()) : this.toggleMaximize()), this.hideTools(), this.fireEvent("windowfullscreenenabled")
            } else {
                if (!1 === this.fireEvent("beforedisablefullscreen")) return;
                this.isFullScreen = !1, this.showTools(), _S("standalone") || (this.lastStateMaximized ? (SYNO.SDS.TaskBar && this.setPosition(0, SYNO.SDS.TaskBar.height()), this.fitContainer()) : this.toggleMaximize(), SYNO.SDS.Desktop.getEl().setStyle({
                    zIndex: "",
                    height: Ext.getBody().getHeight() + "px"
                }), SYNO.SDS.TaskBar.show()), this.fireEvent("windowfullscreendisabled")
            }
            SYNO.SDS.WindowMgr.orderWindows()
        }
    },
    showFSToolbar: function() {
        this.fsToolbar.show()
    },
    initFSToolbar: function(t, e, i, s, n) {
        e = e || "t", this.fsToolbar || (this.fsToolbar = new SYNO.SDS.FullScreenToolbar({
            appWin: this,
            dir: e,
            offset: n
        })), t && this.fsToolbar.addElements(t, i), i && this.fsToolbar.addParentClsToContentBox(i), !0 === s && this.fsToolbar.show(), this.el.on("mousemove", this.showFSToolbar, this), this.el.on("click", this.showFSToolbar, this)
    },
    destroyFSToolbar: function(t) {
        this.el.un("mousemove", this.showFSToolbar, this), this.el.un("click", this.showFSToolbar, this), this.fsToolbar && this.fsToolbar.hide(!t)
    },
    overwriteAppWinConfig: function(t) {
        return t
    },
    genIndPortHeader: function() {
        var t = this.el.createChild({
                tag: "div",
                cls: "sds-standalone-main-window-header"
            }, this.header.dom),
            e = !1 === this.showHelp;
        new Ext.Toolbar({
            renderTo: t,
            toolbarCls: "sds-standalone-main-window-header__toolbar",
            buttonAlign: "right",
            items: [{
                xtype: "syno_button",
                cls: "sds-standalone-main-window-header__toolbar__btn",
                text: _S("user"),
                scope: this,
                menu: new SYNO.ux.Menu({
                    cls: "sds-standalone-main-window-header__toolbar__menu",
                    items: [{
                        cls: "sds-standalone-logout",
                        iconCls: "sds-standalone-logout-icon",
                        text: _T("common", "logout"),
                        scope: this,
                        hidden: !_S("rewrite_mode") || e,
                        handler: function() {
                            SYNO.SDS.StatusNotifier.fireEvent("logout"), window.onbeforeunload = SYNO.SDS.onBasicBeforeUnload;
                            try {
                                SYNO.SDS.Utils.Logout.action()
                            } catch (t) {}
                        }
                    }, {
                        cls: "sds-standalone-help",
                        iconCls: "sds-standalone-help-icon",
                        text: _T("common", "alt_help"),
                        hidden: e,
                        scope: this,
                        handler: this.onClickHelp
                    }]
                })
            }],
            listeners: {
                scope: this,
                single: !0,
                buffer: 80
            }
        })
    },
    afterRender: function() {
        SYNO.SDS.AppWindow.superclass.afterRender.apply(this, arguments), _S("standalone") && this.alignTo(document.body, "c-c"), this.isStandaloneMainWindow() && (this.header.dom.innerHTML = '<div class="sds-standalone-main-window-header-text">' + this.header.dom.innerHTML + "</div>", "true" !== _S("remove_banner") && this.genIndPortHeader()), !0 === this.maximized && 0 == this.minimized && SYNO.SDS.StatusNotifier && SYNO.SDS.StatusNotifier.fireEvent("windowMaximize", this), !1 === this.autoCenter || _S("standalone") || this.centerItIfOutOfBound()
    },
    destroy: function() {
        _S("standalone") && Ext.EventManager.removeResizeListener(this.onModalWindowResize, this), this.aboutWindow && this.aboutWindow.destroy(), SYNO.SDS.AppWindow.superclass.destroy.apply(this, arguments)
    },
    onModalWindowResize: function() {
        this.setPosition(10, 10), this.setSize(Ext.lib.Dom.getViewWidth() - 20, Ext.lib.Dom.getViewHeight() - 20)
    },
    isStandaloneMainWindow: function() {
        return _S("standalone") && this.appInstance && this.appInstance.blMainApp
    },
    getSmallIcon: function(t) {
        var e, i = this.jsConfig.jsBaseURL + "/" + (this.jsConfig.icon || this.jsConfig.icon_16),
            s = this.isStandaloneMainWindow();
        return e = t ? "FavHeader" : s ? "StandaloneHeader" : this.isV5Style() ? "Header" : "HeaderV4", SYNO.SDS.UIFeatures.IconSizeManager.getIconPath(i, e)
    },
    init: function() {
        this.initialized || (!1 !== this.toggleMinimizable && this.setIcon(this.getSmallIcon()), _S("standalone") || !1 === this.toggleMinimizable || (this.taskButton = this.appInstance.taskButton || SYNO.SDS.TaskButtons.add(this.appInstance.jsConfig.jsID, this.jsConfig.jsID), this.taskButton.init(this), this.taskButton.setState("deactive"), this.addManagedComponent(this.taskButton)), this.setTitle(SYNO.SDS.UIString.GetLocalizedString(this.getTitle(), this.appInstance.jsConfig.jsID)), this.initialized = !0)
    },
    onBeforeDestroy: function() {
        SYNO.SDS.AppWindow.superclass.onBeforeDestroy.apply(this, arguments), this.taskButton = null
    },
    showAboutWindow: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.aboutWindow || (this.aboutWindow = Vue.extend({
            template: '<v-about-window :syno-id="synoId" :name="name" :custom-name="customName" :desc="desc" :icon="icon" :copyright-year="copyrightYear" :is-beta="isBeta" :swap-name-and-desc="swapNameAndDesc" :theme="theme" :class="customCls" />',
            props: ["synoId", "name", "customName", "desc", "icon", "copyrightYear", "isBeta", "swapNameAndDesc", "theme", "customCls"]
        }));
        var e = this.getJsConfig();
        this.openVueWindow(this.aboutWindow, {
            synoId: t.synoId || e.jsID,
            name: SYNO.SDS.UIString.GetLocalizedString(this.getTitle(), e.jsID),
            customName: Array.isArray(e.customAboutTitle) ? [SYNO.SDS.UIString.GetLocalizedString(e.customAboutTitle[0], e.jsID), SYNO.SDS.UIString.GetLocalizedString(e.customAboutTitle[1], e.jsID)] : null,
            desc: t.desc || "",
            icon: SYNO.SDS.UIFeatures.IconSizeManager.getIconPath(e.jsBaseURL + "/" + (e.icon || e.icon_32), "desktop"),
            copyrightYear: e.buildTime ? e.buildTime.split("-")[0] : _S && _S("builddate") ? _S("builddate").split("/")[0] : "",
            isBeta: void 0 !== t.isBeta ? t.isBeta : this.isBeta || !1,
            swapNameAndDesc: t.swapNameAndDesc || !1,
            theme: t.theme || {},
            customCls: t.customCls || ""
        })
    },
    hideAboutWindow: function() {
        this.aboutWindow && this.aboutWindow.hide()
    },
    showTools: function() {
        var t, e = this.maximized;
        for (t in this.tools)
            if (this.tools.hasOwnProperty(t)) {
                if (!this.maximizable && "maximize" === t || !this.maximizable && "restore" === t || e && "maximize" === t || !e && "restore" === t) continue;
                "fullscreen" == t && this.tools[t].removeClass("collapse"), this.tools[t].show()
            }
    },
    hideTools: function() {
        var t;
        for (t in this.tools)
            if (this.tools.hasOwnProperty(t)) {
                if ("fullscreen" === t) {
                    this.tools[t].addClass("collapse");
                    continue
                }
                this.tools[t].hide()
            }
    },
    onClickFullScrren: function() {
        var t = SYNO.SDS.Desktop.getEl().dom;
        SYNO.SDS.UIFeatures.isFullScreenMode() ? document.exitFullscreen ? document.exitFullscreen() : document.msExitFullscreen ? document.msExitFullscreen() : document.mozCancelFullScreen ? document.mozCancelFullScreen() : document.webkitExitFullscreen && document.webkitExitFullscreen() : (this.isFullScreen = !0, t.requestFullscreen ? t.requestFullscreen() : t.msRequestFullscreen ? t.msRequestFullscreen() : t.mozRequestFullScreen ? t.mozRequestFullScreen() : t.webkitRequestFullscreen && t.webkitRequestFullscreen())
    },
    onClickHelp: function() {
        var t = this.appInstance ? this.appInstance.jsConfig.jsID : this.jsConfig.jsID,
            e = this.getHelpParam();
        Ext.isString(e) && e.length && (t += ":" + e), _S("standalone") ? SYNO.SDS.WindowLaunch("SYNO.SDS.HelpBrowser.Application", {
            topic: t
        }) : SYNO.SDS.AppLaunch("SYNO.SDS.HelpBrowser.Application", {
            topic: t
        }, !1)
    },
    getHelpParam: Ext.emptyFn,
    setTitle: function(t, e, i) {
        if (SYNO.SDS.AppWindow.superclass.setTitle.apply(this, arguments), this.taskButton) {
            var s = !1 !== i ? Ext.util.Format.htmlEncode(t) : t;
            this.taskButton.setTooltip(s)
        }
    },
    getTitle: function() {
        var t = this.getJsConfig();
        return this.title || t.title
    },
    getJsConfig: function() {
        return this.appInstance ? this.appInstance.jsConfig : this.jsConfig
    },
    updateTaskButton: function(t) {
        this.taskButton && this.taskButton.updateContextMenu(t)
    },
    restore: function() {
        !0 !== this.isFullScreen && SYNO.SDS.AppWindow.superclass.restore.call(this)
    },
    onHeaderContextMenu: function(t) {
        !0 !== this.isFullScreen && (SYNO.SDS.AppWindow.superclass.onHeaderContextMenu.apply(this, arguments), _S("standalone") || this.taskButton.getContextMenu(!1).showAt(t.getXY()))
    },
    onMaximize: function() {
        SYNO.SDS.AppWindow.superclass.onMaximize.apply(this, arguments), this.updateTaskButton("maximize"), this.saveRestoreData()
    },
    onMinimize: function() {
        _S("standalone") || (this.minimizable ? this.hide() : this.el.frame(), SYNO.SDS.AppWindow.superclass.onMinimize.apply(this, arguments), this.updateTaskButton("minimize"))
    },
    onRestore: function() {
        SYNO.SDS.AppWindow.superclass.onRestore.apply(this, arguments), this.updateTaskButton("restore"), this.saveRestoreData()
    },
    mask: function() {
        SYNO.SDS.AppWindow.superclass.mask.apply(this, arguments), this.updateTaskButton("mask")
    },
    unmask: function() {
        SYNO.SDS.AppWindow.superclass.unmask.apply(this, arguments), this.updateTaskButton("unmask")
    },
    onWindowMove: function() {
        this.moveDirty = !0, this.saveRestoreData()
    },
    onHandlerResize: function() {
        this.resizeDirty = !0, this.saveRestoreData()
    },
    saveRestoreData: function() {
        var t = this.appInstance.getUserSettings("restoreSizePos"),
            e = Ext.apply(this.getSizeAndPosition(), {
                fromRestore: !0,
                maximized: this.maximized
            });
        t && (this.moveDirty ? this.moveDirty = !1 : (t.pageX && (e.pageX = t.pageX), t.pageY && (e.pageY = t.pageY)), this.resizeDirty ? this.resizeDirty = !1 : (t.width && (e.width = t.width), t.height && (e.height = t.height))), this.appInstance.setUserSettings("restoreSizePos", e)
    },
    adjustPageXY: function(t) {
        return t ? (Ext.isDefined(t.pageX) && t.pageX < 0 && (t.pageX = 0), Ext.isDefined(t.pageY) && t.pageY < 0 && (t.pageY = 0), Ext.isDefined(t.x) && t.x < 0 && (t.x = 0), Ext.isDefined(t.y) && t.y < 0 && (t.y = 0), t) : {}
    },
    isOutOfBound: function() {
        var t = Ext.lib.Dom.getViewWidth(!0),
            e = Ext.lib.Dom.getViewHeight(!0);
        if (Ext.isDefined(this.pageX) && (this.pageX < 0 || this.pageX + this.width > t)) return !0;
        var i = SYNO.SDS.TaskBar ? SYNO.SDS.TaskBar.height() : 0;
        return !(!Ext.isDefined(this.pageY) || !(this.pageY < i || this.pageY + this.height > e))
    },
    centerItIfOutOfBound: function() {
        this.isOutOfBound() && (SYNO.SDS.WindowMgr.centerWindow(this, {
            withOffset: this.autoStart
        }), this.moveDirty = !0)
    },
    getRestoreSizePos: function(t) {
        var e = t.appInstance.getUserSettings("restoreSizePos") || {};
        return Ext.isDefined(t.minWidth) && Ext.isDefined(e.width) && e.width < t.minWidth && (Ext.isDefined(t.width) ? e.width = t.width : e.width = t.minWidth), Ext.isDefined(t.minHeight) && Ext.isDefined(e.height) && e.height < t.minHeight && (Ext.isDefined(t.height) ? e.height = t.height : e.height = t.minHeight), Ext.isDefined(e.maximized) || (e.maximized = t.defaultMaximized), t.maximized && (e.maximized = t.maximized), e
    },
    onOpen: function(t) {
        var e;
        if (this.initialized || this.init(), Ext.isObject(t)) {
            for (e in t) t.hasOwnProperty(e) && this.setOpenConfig(e, t[e]);
            t.title && this.setTitle(t.title), SYNO.API.Info.Update(this)
        }
        this.appInstance.skipRecord || this.recordAppOpened(), SYNO.SDS.AppWindow.superclass.onOpen.apply(this, arguments)
    },
    recordAppOpened: function() {
        var t = this.appInstance,
            e = t.appWindowName,
            i = t.jsConfig.jsID;
        e && _S("isLogined") && this.sendWebAPI({
            callback: function() {
                SYNO.SDS.StatusNotifier.fireEvent("apprecordupdated", i, e)
            }.bind(this),
            compound: {
                stopwhenerror: !1,
                params: [{
                    api: "SYNO.Core.DataCollect.Application",
                    version: 1,
                    method: "record",
                    params: {
                        app: e
                    }
                }, {
                    api: "SYNO.Core.AppNotify",
                    version: 1,
                    method: "view",
                    params: {
                        app: i
                    }
                }]
            }
        })
    },
    onShow: function() {
        SYNO.SDS.AppWindow.superclass.onShow.apply(this, arguments), this.updateTaskButton("restore")
    },
    checkModalOrMask: function() {
        return !!(this.modalWin && this.modalWin.length > 0 || this.maskCnt > 0) && (this.blinkModalChild(), !0)
    },
    setMaskMsgVisible: function(t) {
        if (this.el.isMasked()) {
            var e = Ext.Element.data(this.el, "maskMsg");
            e && e.dom && (e.setVisibilityMode(Ext.Element.VISIBILITY), e.setVisible(t))
        }
    },
    setMaskOpacity: function(t) {
        SYNO.SDS.AppWindow.superclass.setMaskOpacity.call(this, t), this.setMaskMsgVisible(0 !== t)
    },
    delayedMask: function(t, e, i, s) {
        e = e || 200, this.maskTask || (this.maskTask = new Ext.util.DelayedTask(this.setMaskOpacity, this, [t])), this.mask(0, i, s), this.setMaskMsgVisible(!1), this.maskTask.delay(e)
    },
    synchronizedMask: function(t, e, i) {
        this.mask(t, e, i), this.setMaskMsgVisible(0 !== t)
    },
    setStatusBusy: function(t, e, i) {
        t = t || {}, Ext.applyIf(t, {
            text: _T("common", "loading"),
            iconCls: "x-mask-loading"
        }), e = Ext.isNumber(e) ? e : .4, (i = Ext.isNumber(i) ? i : 400) > 0 ? this.delayedMask(e, i, t.text, t.iconCls) : this.synchronizedMask(e, t.text, t.iconCls), this.canClose = !1
    },
    clearStatusBusy: function(t) {
        this.unmask(), this.canClose = !0
    },
    onClose: function() {
        if (this.isStandaloneMainWindow() || !1 === this.canClose) return !1;
        this.saveRestoreData(), this.callParent()
    },
    getOpenConfig: function(t) {
        if (Ext.isString(t) && !Ext.isEmpty(this.openConfig[t])) return this.openConfig[t]
    },
    setOpenConfig: function(t, e) {
        Ext.isString(t) && !Ext.isEmpty(t) && (this.openConfig[t] = e)
    },
    hasOpenConfig: function(t) {
        return !(!Ext.isString(t) || Ext.isEmpty(t)) && void 0 !== this.openConfig[t]
    }
}), Ext.namespace("SYNO.SDS.LegacyAppWindow"), SYNO.SDS.LegacyAppWindow = Ext.extend(SYNO.SDS.AppWindow, {
    iframeId: "",
    url: Ext.SSL_SECURE_URL,
    constructor: function(t) {
        this.iframeId = Ext.id(), SYNO.SDS.LegacyAppWindow.superclass.constructor.call(this, Ext.apply({
            width: this.jsConfig.width || 800,
            height: this.jsConfig.height || 600,
            html: String.format('<iframe id="{0}" src="{1}" frameborder="0" style="border: 0px none; width: 100%; height: 100%;"></iframe>', this.iframeId, Ext.SSL_SECURE_URL)
        }, t)), this.setURL(this.url)
    },
    onActivate: function() {
        SYNO.SDS.LegacyAppWindow.superclass.onActivate.apply(this, arguments), this.unmaskBody()
    },
    onDeactivate: function() {
        SYNO.SDS.LegacyAppWindow.superclass.onDeactivate.apply(this, arguments), this.maskBody()
    },
    setURL: function(t) {
        Ext.getDom(this.iframeId).src = t
    },
    getURL: function() {
        return Ext.getDom(this.iframeId).src
    },
    maskBody: function() {
        var t = this.body.mask();
        t.setOpacity(0), this.mon(t, "mousedown", this.toFront, this)
    },
    unmaskBody: function() {
        var t = Ext.Element.data(this.body, "mask");
        t && (this.mun(t, "mousedown", this.toFront, this), this.body.unmask())
    }
}), SYNO.SDS.DefinePageList = function(t, e) {
    Ext.define(t, {
        extend: e,
        layout: "border",
        border: !1,
        plain: !0,
        listItems: null,
        help: void 0,
        activePage: null,
        pageList: null,
        pageCt: null,
        defaultCollapsible: !0,
        constructor: function(t) {
            var e, i;
            i = Ext.apply({
                items: [this.getPageList(t), this.getPageCt()]
            }, t), this.callParent([i]), this.ctMaskCnt = 0, e = this.pageList.getSelectionModel(), this.mon(e, "selectionchange", this.onSelectionChange, this), this.mon(e, "beforeselect", this.onBeforeSelect, this), this.mon(this.pageList.getLoader(), "load", this.onGetPageList, this, {
                single: !0
            })
        },
        onGetPageList: function() {
            this.fireEvent("moduleready", this)
        },
        getPageList: function(t) {
            var e;
            return this.pageList || (e = {
                region: "west",
                width: 240,
                padding: "16px 12px 0 12px",
                defaultCollapsible: Ext.isDefined(t.defaultCollapsible) ? t.defaultCollapsible : this.defaultCollapsible
            }, t.dataUrl ? e.dataUrl = t.dataUrl : t.listItems && (e.listItems = t.listItems), this.pageList = new SYNO.ux.ModuleList(e)), this.pageList
        },
        getPageCt: function() {
            return this.pageCt || (this.pageCt = new Ext.Panel({
                layout: "card",
                padding: "16px 16px 0 16px",
                bodyStyle: "margin-left: 1px",
                border: !1,
                frame: !1,
                hideMode: "offsets",
                region: "center"
            })), this.pageCt
        },
        mask: function(t, e, i, s) {
            if (s) return this.callParent(arguments);
            if (!this.isDestroyed)
                if (t = t || 0, this.ctMaskCnt++, this.ctMaskCnt > 1) this.setMaskOpacity(t);
                else {
                    var n = this.getPageCt().el.mask(e, i);
                    n.addClass("sds-window-mask"), this.mon(n, "mousedown", this.blinkModalChild, this), this.setMaskOpacity(t), this.updateTaskButton("mask")
                }
        },
        unmask: function(t) {
            if (t) return this.callParent(arguments);
            if (!(this.isDestroyed || --this.ctMaskCnt > 0)) {
                this.ctMaskCnt = 0, this.maskTask && this.maskTask.cancel();
                var e = Ext.Element.data(this.getPageCt().el, "mask");
                this.mun(e, "mousedown", this.blinkModalChild, this), this.getPageCt().el.unmask(), this.updateTaskButton("unmask")
            }
        },
        setMaskOpacity: function(t, e) {
            if (e) return this.callParent([t]);
            this.getPageCt().el.isMasked() && Ext.Element.data(this.getPageCt().el, "mask").setOpacity(t)
        },
        selectPage: function(t) {
            var e, i;
            return !!t && ((e = (i = this.getPageList()).getNodeById(t)) && i.getSelectionModel().isSelected(e) ? (this.handleOpenParams(), !0) : i.selectModule(t))
        },
        getActivePage: function() {
            return this.pageCt.layout.activeItem
        },
        getHelpParam: function() {
            var t, e;
            return (t = this.getActivePage()) ? Ext.isFunction(t.getHelpParam) ? t.getHelpParam() : (e = this.getPageList().getNodeById(t.itemId)) && e.attributes && Ext.isString(e.attributes.help) ? e.attributes.help : this.help : this.help
        },
        onLoad: function() {},
        onBeforeSelect: function(t, e, i) {
            var s, n = !0;
            if (this.getPageCt().el.isMasked()) return !1;
            if (this.isSkipDeactivateCheck()) return this.clearSkipDeactivateCheck(), !0;
            if (!e.leaf) return !0;
            if (!e.attributes.fn) return SYNO.Debug.error("Error: not implemented yet!!"), !1;
            if (i && i.leaf && (s = this.pageCt.getComponent(i.attributes.fn)) && Ext.isFunction(s.onPageDeactivate) && (n = s.onPageDeactivate()), !1 === n)
                if (this.pageList.findNext = !1, s.hasLeaveLostChangeDialog) this.confirmLeave(function(t) {
                    "yes" === t && (this.setSkipDeactivateCheck(), this.selectPage(e.attributes.fn))
                });
                else {
                    var o = s.onPageConfirmLostChangeSave && s.onPageConfirmLostChangeSave.bind(s),
                        r = s.onPageConfirmLostChangeDontSave && s.onPageConfirmLostChangeDontSave.bind(s),
                        a = s.onPageConfirmLostChangeCancel && s.onPageConfirmLostChangeCancel.bind(s);
                    this.confirmLostChangePromise({
                        save: o || Ext.emptyFn,
                        dontSave: r || Ext.emptyFn,
                        cancel: a || Ext.emptyFn
                    }, this, Ext.emptyFn, function() {
                        this.setSkipDeactivateCheck(), this.selectPage(e.attributes.fn)
                    })
                } return n
        },
        onSelectionChange: function(t, e) {
            var i;
            e.leaf && (i = e.attributes.fn) && this.launchPage(i)
        },
        onClose: function() {
            var t = this.getActivePage(),
                e = this.callParent(arguments);
            if (this.isSkipDeactivateCheck()) return this.clearSkipDeactivateCheck(), !0;
            if (!1 === e) return !1;
            if (t && Ext.isFunction(t.onPageDeactivate) && !1 === t.onPageDeactivate()) {
                if (t.hasLeaveLostChangeDialog) this.confirmLeave(function(t) {
                    "yes" === t && (this.setSkipDeactivateCheck(), this.close())
                });
                else {
                    var i = t.onPageConfirmLostChangeSave && t.onPageConfirmLostChangeSave.bind(t),
                        s = t.onPageConfirmLostChangeDontSave && t.onPageConfirmLostChangeDontSave.bind(t),
                        n = t.onPageConfirmLostChangeCancel && t.onPageConfirmLostChangeCancel.bind(t);
                    this.confirmLostChangePromise({
                        save: i || Ext.emptyFn,
                        dontSave: s || Ext.emptyFn,
                        cancel: n || Ext.emptyFn
                    }, this, Ext.emptyFn, function() {
                        this.setSkipDeactivateCheck(), this.close()
                    })
                }
                return !1
            }
            return e
        },
        launchPage: function(t) {
            var e = this.pageCt,
                i = e.getComponent(t);
            return i || (i = this.createPage(t), e.add(i)), !!i && (e.layout.setActiveItem(t), this.activePage = i, this.selectTab(0), i.onPageActivate && i.onPageActivate(this.openParams), !0)
        },
        handleOpenParams: function() {
            Ext.isFunction(this.activePage.onPageFocus) && this.activePage.onPageFocus(this.openParams), this.openParams && this.openParams.tab && this.selectTab(this.openParams.tab)
        },
        selectTab: function(t) {
            var e = this.getActivePage();
            e && e instanceof Ext.TabPanel && Ext.isFunction(e.setActiveTab) && e.setActiveTab(t)
        },
        createPage: function(t) {
            var e, i = this.appWin || this,
                s = i.jsConfig;
            return (e = new(Ext.getClassByName(t))({
                appWin: i,
                jsConfig: s,
                owner: this
            })).itemId = t, e
        },
        confirmLostChange: function(t, e) {
            SYNO.Debug.warn("confirmLostChange deprecated!!, please remove it"), this.getMsgBox().confirm("", _T("common", "confirm_lostchange"), t, e)
        },
        isSkipDeactivateCheck: function() {
            return !!this.skipDeactivateCheckFlag
        },
        setSkipDeactivateCheck: function() {
            this.skipDeactivateCheckFlag = !0
        },
        clearSkipDeactivateCheck: function() {
            this.skipDeactivateCheckFlag = !1
        },
        onOpen: function(t) {
            this.callParent(arguments), this.onLaunchPage(t)
        },
        onRequest: function(t) {
            this.callParent(arguments), this.onLaunchPage(t)
        },
        onLaunchPage: function(t) {
            var e = this.getPageList().getRootNode();
            e && e.childrenRendered && e.childNodes.length > 0 ? this.launchPageOnOpen(t) : this.mon(this, "moduleready", function() {
                this.launchPageOnOpen(t)
            }, this, {
                single: !0
            })
        },
        launchPageOnOpen: function(t) {
            var e;
            this.checkModalOrMask() || (e = t && t.fn ? t.fn : this.activePage, this.openParams = t, this.selectPage(e) && (this.openParams = null))
        },
        setNotification: function(t, e) {
            this.getPageList().setNotification(t, e)
        },
        clearNotification: function(t) {
            this.getPageList().clearNotification(t)
        }
    })
}, SYNO.SDS.DefinePageList("SYNO.SDS.PageListAppWindow", "SYNO.SDS.AppWindow"), SYNO.SDS.DefinePageList("SYNO.SDS.PageListPanel", "SYNO.ux.Panel"), Ext.define("SYNO.SDS.AboutWindow", {
    extend: "SYNO.SDS.ModalWindow",
    isBeta: !1,
    constructor: function(t) {
        var e, i, s, n, o;
        if (!t || !t.owner) throw "No Owner!";
        e = t.owner.appInstance.jsConfig, n = t.owner.isBeta || this.isBeta, o = e.buildTime ? Date.parseDate(e.buildTime, "Y-m-d") : Date.parseDate(_S("builddate"), "Y/m/d"), s = n ? String.format('<span class="pkg-name" style="color: {0}">{1}<span class="beta-icon"></span></span>', t.pkgColor, SYNO.SDS.UIString.GetLocalizedString(e.title, e.jsID)) : String.format('<span class="pkg-name" style="color: {0}">{1}</span>', t.pkgColor, SYNO.SDS.UIString.GetLocalizedString(e.title, e.jsID)), i = {
            cls: "about-window",
            layout: "border",
            closable: !0,
            resizable: !1,
            draggable: !1,
            width: 460,
            height: 275,
            header: !1,
            useStatusBar: !1,
            closeAction: "hide",
            items: [{
                xtype: "box",
                region: "west",
                cls: "about-west",
                html: String.format('<img alt="" src="{0}" width="64" height="64">', e.jsBaseURL + "/" + String.format(e.icon, 256, SYNO.SDS.UIFeatures.test("isRetina") ? "2x" : "1x"))
            }, {
                xtype: "container",
                region: "center",
                cls: "about-center",
                height: 259,
                items: [{
                    xtype: "box",
                    cls: "about-syno",
                    html: Ext.isEmpty(t.aboutHeader) ? "Synology" : t.aboutHeader
                }, {
                    xtype: "box",
                    cls: "about-pkgname",
                    html: s
                }, {
                    xtype: "box",
                    cls: "about-divider"
                }, {
                    xtype: "box",
                    cls: "about-version",
                    html: String.format("<b>{0}: </b>{1}", _T("nfs", "nfs_key_version"), e.version)
                }, {
                    xtype: "box",
                    cls: "about-ip",
                    html: String.format("<b>{0}: </b>{1}", _T("common", "osname"), _S("productversion") + "-" + _S("version"))
                }, {
                    xtype: "box",
                    cls: "about-copyright",
                    width: 314,
                    html: String.format(_T("copyright", "copyright"), o.getUTCFullYear())
                }]
            }]
        }, Ext.apply(i, t), this.callParent([i])
    }
}), SYNO.SDS.Utils.GetAppIcon = function(t, e) {
    if (t in SYNO.SDS.Config.FnMap) {
        var i = SYNO.SDS.Config.FnMap[t].config;
        return SYNO.SDS.UIFeatures.IconSizeManager.getIconPath(i.jsBaseURL + "/" + i.icon, e)
    }
    return ""
}, SYNO.SDS.Utils.GetAppTitle = function(t) {
    if (t in SYNO.SDS.Config.FnMap) {
        var e = SYNO.SDS.Config.FnMap[t].config;
        return SYNO.SDS.UIString.GetLocalizedString(e.title, t)
    }
    return ""
}, Ext.define("SYNO.SDS.Wizard.Step", {
    extend: "Ext.Panel",
    getNext: function() {
        return this.nextId ? this.nextId : null
    },
    checkState: function() {
        var t = this.owner,
            e = t.getButton("back"),
            i = t.getButton("next");
        Ext.isEmpty(e) || (t.hasHistory() ? e.show() : e.hide(), e.enable()), null === this.nextId ? i.setText(_T("common", "done")) : i.setText(_T("common", "next")), _S("demo_mode") && this.disableNextInDemoMode ? (i.disable(), i.setTooltip(_JSLIBSTR("uicommon", "error_demo"))) : (i.enable(), i.setTooltip(""))
    }
}), Ext.define("SYNO.SDS.Wizard.WelcomeStep", {
    extend: "SYNO.SDS.Wizard.Step",
    constructor: function(t) {
        if (!Ext.isObject(t)) throw Error("invalid cfg of WelcomeStep");
        var e = {
            items: [{
                role: "article",
                xtype: "syno_panel",
                html: t.description || "",
                tabIndex: 0,
                padding: "0px",
                bodyCssClass: "welcome-text"
            }]
        };
        Ext.isEmpty(t.leftTitle) || SYNO.Debug.error("Error: leftTitle is deprecated, please use title instead."), this.callParent([Ext.apply(e, t)])
    },
    checkState: function() {
        var t = this.owner.getButton("next");
        this.callParent(arguments), t.setText(_T("common", "start"))
    },
    activate: function() {
        this.adjustLayout(!0)
    },
    deactivate: function() {
        this.adjustLayout(!1)
    },
    adjustLayout: function(t) {
        var e = this.owner,
            i = e.getWelcomeFBar(),
            s = e.getNormalFBar();
        i !== s && i && s && (t ? (i.show(), s.hide()) : (i.hide(), s.show()))
    },
    updateHeight: function() {
        var t = this.owner.getHeight() - 46 - 56;
        this.setHeight(t)
    }
}), Ext.define("SYNO.SDS.Wizard.SummaryStore", {
    extend: "Ext.data.JsonStore",
    constructor: function() {
        SYNO.SDS.Wizard.SummaryStore.superclass.constructor.call(this, {
            autoDestroy: !0,
            root: "data",
            fields: ["key", "value"]
        })
    },
    append: function(t, e) {
        this.loadData({
            data: [{
                key: t,
                value: e
            }]
        }, !0)
    },
    appendSub: function(t, e) {
        this.append(String.format("&nbsp;&nbsp;&nbsp;&nbsp;{0}", t), e)
    },
    appendNoChange: function(t) {
        this.append(t, String.format("[{0}]", _T("tree", "nochangepage")))
    }
}), Ext.define("SYNO.SDS.Wizard.SummaryStep", {
    extend: "SYNO.ux.GridPanel",
    showCommitButton: !1,
    constructor: function(t) {
        var e = Ext.apply({
            headline: _T("ezinternet", "ezinternet_summary_title"),
            description: _T("wizcommon", "summary_descr"),
            viewConfig: {
                forceFit: !1
            },
            columns: [{
                width: 200,
                header: _T("status", "header_item"),
                dataIndex: "key",
                renderer: this.fieldRenderer
            }, {
                id: "value",
                autoExpand: !0,
                header: _T("status", "header_value"),
                dataIndex: "value",
                renderer: this.descRenderer,
                scope: this
            }],
            enableHdMenu: !1,
            enableColumnMove: !1,
            autoExpandColumn: "value",
            store: new SYNO.SDS.Wizard.SummaryStore
        }, t);
        SYNO.SDS.Wizard.SummaryStep.superclass.constructor.call(this, e)
    },
    fieldRenderer: function(t, e) {
        return e.attr = 'ext:qtip="' + Ext.util.Format.htmlEncode(t) + '"', '<span class="wizard-summary-field">' + t + "</span>"
    },
    descRenderer: function(t, e, i, s, n, o) {
        var r = Ext.util.Format.htmlEncode(t);
        return e.attr = 'ext:qtip="' + Ext.util.Format.htmlEncode(r) + '"', '<span class="wizard-summary-desc">' + r + "</span>"
    },
    activate: function() {
        var t = this.owner.stepStack,
            e = null;
        this.getStore().removeAll(!0);
        for (var i = 0; i < t.length; i++) e = this.owner.getStep(t[i]), Ext.isFunction(e.summary) && e.summary(this.getStore());
        this.getView().refresh()
    },
    checkState: function() {
        SYNO.SDS.Wizard.Step.prototype.checkState.apply(this, arguments), this.showCommitButton && this.owner.getButton("next").setText(_T("common", "commit"))
    }
}), Ext.define("SYNO.SDS.Wizard.TaskStore", {
    extend: "Ext.data.JsonStore",
    constructor: function(t) {
        SYNO.SDS.Wizard.TaskStore.superclass.constructor.call(this, Ext.apply({
            autoDestroy: !0,
            idProperty: "id",
            root: "data",
            fields: ["id", "text", "config", "option", "status"]
        }, t))
    },
    append: function(t, e, i, s) {
        var n = new this.recordType({
            status: "",
            id: t,
            text: e,
            config: i,
            option: s || {}
        }, t);
        return this.add(n), n.set("status", "queue"), n.setStatus = function(t) {
            n.set("status", t), n.store.commitChanges()
        }, n
    },
    get: function(t) {
        return Ext.isString(t) ? this.getById(t) : Ext.isNumber(t) ? this.getAt(t) : Ext.isObject(t) && t.store && this === t.store ? t : void 0
    }
}), Ext.define("SYNO.SDS.Wizard.ApplyStep", {
    extend: "SYNO.ux.GridPanel",
    currentTask: null,
    stopOnFail: !0,
    constructor: function(t) {
        SYNO.SDS.Wizard.ApplyStep.superclass.constructor.call(this, Ext.apply({
            headline: _T("ezinternet", "ezinternet_apply_title"),
            description: _T("ezinternet", "ezinternet_apply_desc"),
            cls: "without-dirty-red-grid",
            store: new SYNO.SDS.Wizard.TaskStore,
            viewConfig: {
                forceFit: !1,
                headersDisabled: !0
            },
            hideHeaders: !0,
            columns: [{
                header: "",
                align: "center",
                width: 40,
                dataIndex: "status",
                renderer: this.renderStatus
            }, {
                id: "text",
                header: "Activity",
                dataIndex: "text",
                renderer: function(t) {
                    return t
                }
            }],
            draggable: !1,
            enableColumnMove: !1,
            autoExpandColumn: "text"
        }, t))
    },
    renderStatus: function(t) {
        var e = {
            doing: '<div class="x-status-loading">&nbsp;</div>',
            done: '<div class="x-status-success">&nbsp;</div>',
            fail: '<div class="x-status-fail">&nbsp;</div>'
        };
        if (e[t]) return e[t]
    },
    checkState: function() {
        this.owner.hasHistory() ? this.owner.getButton("back").show() : this.owner.getButton("back").hide(), this.owner.disableCloseButton(), null === this.nextId ? this.owner.getButton("next").setText(_T("common", "finish")) : this.owner.getButton("next").setText(_T("common", "next"))
    },
    activate: function() {
        var t = this,
            e = this.getStore(),
            i = this.owner.stepStack,
            s = null;
        this.owner.clearStatus(), e.removeAll(!0), Ext.each(i, function(i) {
            var n = this.owner.getStep(i);
            Ext.isFunction(n.appendTask) && (e.commitChanges(), n.appendTask(e), s = e.getModifiedRecords(), Ext.each(s, function(e) {
                var s = e.get("option");
                s && !s.backId && (s.backId = i), e.report = function(e) {
                    t.report(e)
                }, e.doNextTask = function(e) {
                    t.doNextTask(e)
                }
            }, this))
        }, this), e.commitChanges(), this.getView().refresh(), e.getCount() > 0 ? this.start() : this.finish.defer(300, this)
    },
    deactivate: function() {
        if (this.currentTask) return SYNO.Debug.error("task is running"), !1
    },
    report: function(t) {
        t && (t.success ? this.owner.setStatusOK(t) : this.owner.setStatusError(t))
    },
    start: function() {
        this.owner.getButton("back").disable(), this.owner.getButton("next").disable(), this.doTask(0)
    },
    finish: function() {
        !Ext.isString(this.getBack()) ? (this.owner.getButton("back").disable(), this.owner.getButton("back").hide(), this.report({
            success: !0
        })) : (this.owner.getButton("back").enable(), this.owner.getButton("next").setText(_T("common", "cancel"))), this.owner.enableCloseButton(), this.owner.getButton("next").enable(), this.currentTask = null
    },
    getBack: function() {
        var t = this.getStore(),
            e = null,
            i = 0;
        for (i = 0; i < t.getCount(); i++)
            if ("fail" === (e = t.getAt(i)).get("status")) return e.get("option").backId;
        return !1
    },
    doTask: function(t) {
        var e = {};
        (t = this.getStore().get(t)) && (t.setStatus("doing"), Ext.apply(e, t.get("config")), this.currentTask = t, this.compound = e.compound, this.sendWebAPI(Ext.apply(e, {
            callback: this.taskDone,
            scope: this
        })))
    },
    taskDone: function(t, e, i) {
        var s, n = this.currentTask.get("config");
        Ext.isFunction(n.callback) && (s = n.callback.call(n.scope || void 0, t, e, i)), !1 !== s && "doing" !== s && (!t || this.compound && e.has_fail ? this.doNextTask(!1) : this.doNextTask(t))
    },
    doNextTask: function(t) {
        var e = this.currentTask,
            i = this.getStore().indexOf(e);
        if (e.setStatus(t ? "done" : "fail"), !this.stopOnFail || t) {
            if (-1 === i) throw Error("can not found index of current task");
            i + 1 < this.getStore().getCount() ? this.doTask(i + 1) : this.finish()
        } else this.finish()
    }
}), Ext.define("SYNO.SDS.Wizard.StepContainer", {
    extend: "Ext.Container",
    constructor: function(t) {
        var e = t.step,
            i = {
                cls: String.format("wizard-step-ct {0}", e instanceof SYNO.SDS.Wizard.WelcomeStep ? "welcome-ct" : ""),
                itemId: e.itemId || void 0,
                items: [{
                    xtype: "container",
                    cls: "wizard-header-wrap",
                    itemId: "header-wrap",
                    items: [{
                        xtype: "box",
                        itemId: "headline",
                        cls: "wizard-headline",
                        html: Ext.util.Format.htmlEncode(e.headline || e.leftTitle || ""),
                        role: "article",
                        tabIndex: 0
                    }]
                }, e]
            };
        e.getHeadLine = this.getHeadLine.bind(this), e.getHeadLineCmp = this.getHeadLineCmp.bind(this), e.setHeader = this.setHeader.bind(this), this.callParent([i]), (e = this.getStep()) instanceof SYNO.ux.GridPanel || e instanceof SYNO.ux.EditorGridPanel ? (this.mon(e, "viewready", this.onGridHeightChange, this), this.mon(e, "afterlayout", this.onGridHeightChange, this), this.mon(e.store, "datachanged", this.onGridHeightChange, this), this.mon(e.store, "load", this.onGridHeightChange, this), this.mon(e.getView(), "rowsinserted", this.onGridHeightChange, this), this.mon(e.getView(), "rowremoved", this.onGridHeightChange, this), this.mon(e.getView(), "rowupdated", this.onGridHeightChange, this)) : this.mon(e, "afterlayout", this.onStepAfterLayout, this), this.mon(this, "flexcroll", this.onStepScroll, this), this.mon(this, "activate", this.onStepActivate, this)
    },
    getStep: function() {
        return this.items.items[1]
    },
    getHeadLine: function() {
        return this.getHeadLineCmp().el
    },
    getHeadLineCmp: function() {
        return this.getComponent("header-wrap").getComponent("headline")
    },
    setHeader: function(t) {
        this.getHeadLine().update(t), this.getStep().headline = t, this.updateOwnerHeaderText()
    },
    onStepScroll: function(t, e) {
        var i = e.scrollTop,
            s = Ext.isNumber(i) ? Math.min(i, 56) / 56 : 0,
            n = this.owner.header.child(".sub-wrapper");
        n && n.setStyle("opacity", s)
    },
    fitStepHeight: function() {
        var t, e, i = this.getStep();
        if (i.updateFleXcroll(), e = ((t = i.getScrollTarget()).dom.fleXdata ? t.dom.fleXdata.cntSize : [!1, !1])[1], i.el.child(".x-panel-footer") && (e += i.el.child(".x-panel-footer").getHeight()), Ext.isNumber(e) && !(e <= 0)) {
            var s = i.tbar;
            s && (e += s.getPadding("tb"), e += s.getHeight()), i.setHeight(e), i.updateFleXcroll()
        }
    },
    fitGridStepHeight: function() {
        var t, e = this.getStep(),
            i = e.getView();
        if (i.updateScroller(), t = (i.scroller.dom.fleXdata ? i.scroller.dom.fleXdata.cntSize : [!1, !1])[1], Ext.isNumber(t) && !(t <= 0)) {
            t += i.mainHd.getHeight(), t += e.el.getPadding("tb"), t += e.el.child(".x-panel-bwrap").getPadding("tb"), t += e.el.child(".x-panel-body").getPadding("tb");
            var s = e.el.child(".x-panel-tbar");
            s && (t += s.getPadding("tb"), t += s.getHeight());
            var n = e.el.child(".x-panel-bbar");
            n && (t += n.getPadding("tb"), t += n.getHeight());
            var o = e.el.child(".x-panel-footer");
            o && (t += o.getPadding("tb"), t += o.getHeight()), t += 2, e.setHeight(t), i.updateScroller()
        }
    },
    onGridHeightChange: function() {
        this.fitGridStepHeight(), this.updateFleXcroll()
    },
    onStepAfterLayout: function() {
        this.fitStepHeight(), this.updateFleXcroll()
    },
    onStepActivate: function() {
        this.updateOwnerHeaderText(), this.owner.toggleFootbar(this.getStep()), this.el.dom.focusProtect = !0
    },
    updateOwnerHeaderText: function() {
        var t = this.owner.header.child(".sub-title");
        t && t.update(Ext.util.Format.htmlEncode(" - " + this.getStep().headline))
    }
}), Ext.define("SYNO.SDS.Wizard.BaseWindow", {
    extend: "SYNO.SDS.BaseWindow",
    setHeader: function(t) {
        this.getActiveStep().setHeader(t)
    },
    configWizard: function(t) {
        var e = {
            footer: !0,
            useStatusBar: !1,
            closable: void 0 === t.closable || t.closable,
            layout: "card",
            activeItem: Ext.isDefined(t.activeStep) ? t.activeStep : 0,
            defaults: Ext.apply(t.defaults || {}, {
                owner: this
            }),
            items: this.configSteps(t.steps),
            fbar: this.configButtons(t.fbar, t.steps)
        };
        return delete t.steps, delete t.activeStep, Ext.applyIf(e, t), Ext.applyIf(e, {
            resizable: !1,
            maximizable: !1
        }), e
    },
    addHeaderToStep: function(t) {
        return new SYNO.SDS.Wizard.StepContainer({
            step: t
        })
    },
    getAllSteps: function() {
        return this.items.items.map(function(t) {
            return t.getStep()
        })
    },
    configSteps: function(t) {
        Ext.isArray(t) && (t = {
            items: t
        });
        var e = [];
        if (!t.items) throw Error("invalid config of wizard steps");
        for (var i = 0; i < t.items.length; i++) {
            var s = t.items[i];
            Ext.applyIf(s, {
                border: !1,
                nextId: i + 1 < t.items.length ? i + 1 : null,
                getNext: SYNO.SDS.Wizard.Step.prototype.getNext,
                checkState: SYNO.SDS.Wizard.Step.prototype.checkState,
                owner: this
            }), s = this.addHeaderToStep(s), e.push(s)
        }
        return e
    },
    appendSteps: function(t) {
        var e, i, s, n = [];
        for (Ext.isArray(t) || (t = [t]), s = this.items.length + t.length, e = 0, i = this.items.length; e < t.length; e++, i++) n.push(t[e].itemId || "append" + i), Ext.applyIf(t[e], {
            owner: this,
            itemId: "append" + i,
            nextId: i + 1 < s ? "append" + (i + 1) : null,
            getNext: SYNO.SDS.Wizard.Step.prototype.getNext,
            checkState: SYNO.SDS.Wizard.Step.prototype.checkState
        }), this.add(this.addHeaderToStep(t[e]));
        return this.doLayout(), n
    },
    getStep: function(t) {
        var e = this.getComponent(t);
        return Ext.isEmpty(e) ? null : e.getStep()
    },
    getActiveStep: function() {
        return this.layout.activeItem.getStep()
    },
    setActiveStep: function(t) {
        if (!this.getStep(t)) throw Error("step is not exist, id: " + t);
        return this.layout.setActiveItem(t), this.getActiveStep().getHeadLine().focus(), !0
    },
    toggleFootbar: function(t) {
        !1 === t.showFooter ? (this.fbar.hide(), this.doLayout()) : (this.fbar.show(), this.doLayout())
    },
    configButtons: function(t, e) {
        var i = e[0] instanceof SYNO.SDS.Wizard.WelcomeStep;
        return t || {
            xtype: "container",
            height: 48,
            items: [{
                xtype: "toolbar",
                buttonAlign: "right",
                cls: "normal-toolbar",
                itemId: "normal-buttons",
                hidden: i,
                items: [{
                    xtype: "syno_button",
                    btnStyle: "grey",
                    itemId: "back",
                    text: _T("common", "back"),
                    handler: function() {
                        Ext.isFunction(this.getActiveStep().getBack) ? this.goBack(this.getActiveStep().getBack()) : this.goBack()
                    },
                    scope: this
                }, {
                    xtype: "syno_button",
                    itemId: "next",
                    text: _T("common", "next"),
                    btnStyle: "blue",
                    handler: function() {
                        this.goNext(this.getActiveStep().getNext())
                    },
                    scope: this
                }]
            }, {
                xtype: "toolbar",
                itemId: "welcome-buttons",
                cls: "welcome-toolbar",
                buttonAlign: "center",
                hidden: !i,
                items: [{
                    xtype: "syno_button",
                    itemId: "next",
                    text: _T("common", "start"),
                    btnStyle: "blue",
                    handler: function() {
                        this.goNext(this.getActiveStep().getNext())
                    },
                    scope: this
                }]
            }]
        }
    },
    getWelcomeFBar: function() {
        return this.getFooterToolbar().getComponent("welcome-buttons") || this.getFooterToolbar()
    },
    getNormalFBar: function() {
        return this.getFooterToolbar().getComponent("normal-buttons") || this.getFooterToolbar()
    },
    getButton: function(t) {
        return this.getActiveStep() instanceof SYNO.SDS.Wizard.WelcomeStep ? this.getWelcomeFBar().getComponent(t) : this.getNormalFBar().getComponent(t)
    },
    goNext: function(t, e) {
        var i, s = null;
        return !1 !== t && (null === t ? (this.close(), !0) : (i = (s = this.getActiveStep()).getItemId(), (!Ext.isFunction(s.deactivate) || !1 !== s.deactivate("next")) && (!1 !== this.setActiveStep(t) && (!1 !== e && this.stepStack.push(i), s = this.getActiveStep(), (!Ext.isFunction(s.activate) || !1 !== s.activate()) && (this.syncView(), !0)))))
    },
    goBack: function(t) {
        var e, i = null;
        if (!1 === t || !this.hasHistory()) return !1;
        if (Ext.isDefined(t) && !this.inHistory(t)) return !1;
        if (i = this.getActiveStep(), Ext.isFunction(i.deactivate) && !1 === i.deactivate("back")) return !1;
        if (e = this.stepStack.pop(), Ext.isDefined(t) || (t = e), !1 === this.setActiveStep(t)) return this.stepStack.push(e), !1;
        for (; e !== t;) e = this.stepStack.pop();
        return i = this.getActiveStep(), (!Ext.isFunction(i.activate) || !1 !== i.activate()) && (this.syncView(), !0)
    },
    inHistory: function(t) {
        for (var e = this.stepStack.length - 1; e >= 0; e--)
            if (this.stepStack[e] === t) return !0;
        return !1
    },
    hasHistory: function() {
        return this.stepStack.length > 0
    },
    syncView: function() {
        var t = this.getActiveStep();
        t && (Ext.isFunction(t.checkState) && t.checkState(), this.banner && (this.setHeadline(t.headline || ""), this.setDescription(t.description || "")))
    }
}), Ext.define("SYNO.SDS.Wizard.AppWindow", {
    extend: "SYNO.SDS.AppWindow",
    isWizard: !0,
    constructor: function(t) {
        (t = t || {}).cls = t.cls || "", t.cls += " sds-wizard-window", t.minimizable = !1, this.callParent([this.configWizard(t)]), this.stepStack = []
    },
    afterRender: function() {
        this.callParent(arguments);
        var t = this.header.child(".x-window-header-text"),
            e = this.initialConfig.title + String.format('<div class="sub-wrapper" style="opacity: 0;"><span class="sub-title"> - {0}</span></div>', this.getActiveStep().headline);
        t.update(e)
    },
    onOpen: function() {
        this.callParent(arguments);
        var t = this.getActiveStep();
        t && Ext.isFunction(t.activate) && !1 === t.activate() || this.syncView()
    },
    onClose: function() {
        var t = this.getActiveStep();
        return (!t || !Ext.isFunction(t.deactivate) || !1 !== t.deactivate("close")) && !1 !== this.callParent(arguments)
    },
    getWelcomeFBar: SYNO.SDS.Wizard.BaseWindow.prototype.getWelcomeFBar.clone(),
    getNormalFBar: SYNO.SDS.Wizard.BaseWindow.prototype.getNormalFBar.clone(),
    addHeaderToStep: SYNO.SDS.Wizard.BaseWindow.prototype.addHeaderToStep.clone(),
    configWizard: SYNO.SDS.Wizard.BaseWindow.prototype.configWizard.clone(),
    configSteps: SYNO.SDS.Wizard.BaseWindow.prototype.configSteps.clone(),
    appendSteps: SYNO.SDS.Wizard.BaseWindow.prototype.appendSteps.clone(),
    getStep: SYNO.SDS.Wizard.BaseWindow.prototype.getStep.clone(),
    getActiveStep: SYNO.SDS.Wizard.BaseWindow.prototype.getActiveStep.clone(),
    setActiveStep: SYNO.SDS.Wizard.BaseWindow.prototype.setActiveStep.clone(),
    configButtons: SYNO.SDS.Wizard.BaseWindow.prototype.configButtons.clone(),
    getButton: SYNO.SDS.Wizard.BaseWindow.prototype.getButton.clone(),
    setHeader: SYNO.SDS.Wizard.BaseWindow.prototype.setHeader.clone(),
    goNext: SYNO.SDS.Wizard.BaseWindow.prototype.goNext.clone(),
    toggleFootbar: SYNO.SDS.Wizard.BaseWindow.prototype.toggleFootbar.clone(),
    goBack: SYNO.SDS.Wizard.BaseWindow.prototype.goBack.clone(),
    inHistory: SYNO.SDS.Wizard.BaseWindow.prototype.inHistory.clone(),
    hasHistory: SYNO.SDS.Wizard.BaseWindow.prototype.hasHistory.clone(),
    getAllSteps: SYNO.SDS.Wizard.BaseWindow.prototype.getAllSteps.clone(),
    syncView: SYNO.SDS.Wizard.BaseWindow.prototype.syncView.clone()
}), Ext.define("SYNO.SDS.Wizard.ModalWindow", {
    extend: "SYNO.SDS.ModalWindow",
    isWizard: !0,
    constructor: function(t) {
        (t = t || {}).cls = t.cls || "", t.cls += " sds-wizard-window", t.minimizable = !1, this.callParent([this.configWizard(t)]), this.stepStack = []
    },
    afterRender: function() {
        this.callParent(arguments);
        var t = this.header.child(".x-window-header-text"),
            e = this.initialConfig.title + String.format('<div class="sub-wrapper" style="opacity: 0;"><span class="sub-title"> - {0}</span></div>', this.getActiveStep().headline);
        t.update(e)
    },
    onOpen: function() {
        this.callParent(arguments);
        var t = this.getActiveStep();
        t && Ext.isFunction(t.activate) && !1 === t.activate() || this.syncView()
    },
    onClose: function() {
        var t = this.getActiveStep();
        return (!t || !Ext.isFunction(t.deactivate) || !1 !== t.deactivate("close")) && !1 !== this.callParent(arguments)
    },
    getWelcomeFBar: SYNO.SDS.Wizard.BaseWindow.prototype.getWelcomeFBar.clone(),
    getNormalFBar: SYNO.SDS.Wizard.BaseWindow.prototype.getNormalFBar.clone(),
    addHeaderToStep: SYNO.SDS.Wizard.BaseWindow.prototype.addHeaderToStep.clone(),
    configWizard: SYNO.SDS.Wizard.BaseWindow.prototype.configWizard.clone(),
    configSteps: SYNO.SDS.Wizard.BaseWindow.prototype.configSteps.clone(),
    appendSteps: SYNO.SDS.Wizard.BaseWindow.prototype.appendSteps.clone(),
    getStep: SYNO.SDS.Wizard.BaseWindow.prototype.getStep.clone(),
    getActiveStep: SYNO.SDS.Wizard.BaseWindow.prototype.getActiveStep.clone(),
    setActiveStep: SYNO.SDS.Wizard.BaseWindow.prototype.setActiveStep.clone(),
    configButtons: SYNO.SDS.Wizard.BaseWindow.prototype.configButtons.clone(),
    getButton: SYNO.SDS.Wizard.BaseWindow.prototype.getButton.clone(),
    setHeader: SYNO.SDS.Wizard.BaseWindow.prototype.setHeader.clone(),
    goNext: SYNO.SDS.Wizard.BaseWindow.prototype.goNext.clone(),
    toggleFootbar: SYNO.SDS.Wizard.BaseWindow.prototype.toggleFootbar.clone(),
    goBack: SYNO.SDS.Wizard.BaseWindow.prototype.goBack.clone(),
    inHistory: SYNO.SDS.Wizard.BaseWindow.prototype.inHistory.clone(),
    hasHistory: SYNO.SDS.Wizard.BaseWindow.prototype.hasHistory.clone(),
    getAllSteps: SYNO.SDS.Wizard.BaseWindow.prototype.getAllSteps.clone(),
    syncView: SYNO.SDS.Wizard.BaseWindow.prototype.syncView.clone(),
    setMaskMsgVisible: function(t) {
        if (this.el.isMasked()) {
            var e = Ext.Element.data(this.el, "maskMsg");
            e && e.dom && (e.setVisibilityMode(Ext.Element.VISIBILITY), e.setVisible(t))
        }
    },
    setMaskOpacity: function(t) {
        SYNO.SDS.AppWindow.superclass.setMaskOpacity.call(this, t), this.setMaskMsgVisible(0 !== t)
    },
    delayedMask: function(t, e, i, s) {
        e = e || 200, this.maskTask || (this.maskTask = new Ext.util.DelayedTask(this.setMaskOpacity, this, [t])), this.mask(0, i, s), this.setMaskMsgVisible(!1), this.maskTask.delay(e)
    },
    synchronizedMask: function(t, e, i) {
        this.mask(t, e, i), this.setMaskMsgVisible(0 !== t)
    },
    setStatusBusy: function(t, e, i) {
        t = t || {}, Ext.applyIf(t, {
            text: _T("common", "loading"),
            iconCls: "x-mask-loading"
        }), e = Ext.isNumber(e) ? e : .4, (i = Ext.isNumber(i) ? i : 400) > 0 ? this.delayedMask(e, i, t.text, t.iconCls) : this.synchronizedMask(e, t.text, t.iconCls)
    },
    setStatusError: function(t) {
        t = t || {}, Ext.applyIf(t, {
            text: _T("common", "error_system")
        }), this.getMsgBox().alert(_T("error", "error_error"), t.text)
    }
}), Ext.namespace("SYNO.SDS.TaskRunner"), SYNO.SDS._TaskMgr = function(t) {
    var e = t || 10,
        i = [],
        s = [],
        n = 0,
        o = !1,
        r = !1,
        a = function(t, e) {
            for (var i; 0 !== e;) i = t % e, t = e, e = i;
            return t
        },
        l = function() {
            var s = function() {
                var e, s, n = i[0].interval;
                for (e = 1; s = i[e]; e++) n = a(n, s.interval);
                return Math.max(n, t)
            }();
            return s !== e && (e = s, !0)
        },
        c = function() {
            o = !1, clearTimeout(n), n = 0
        },
        u = function(t) {
            s.push(t), t.onStop && t.onStop.apply(t.scope || t)
        },
        d = function(t) {
            t.processing = !0, Promise.resolve(t.run.apply(t.scope || t, t.args || [++t.taskRunCount])).then(function(e) {
                !1 === e && u(t), t.processing = !1
            })
        },
        h = function t() {
            var o, a, h, p, S = !1,
                f = (new Date).getTime();
            for (o = 0; a = s[o]; o++) i.remove(a), S = !0;
            if (s = [], i.length) {
                for (o = 0; a = i[o]; ++o)
                    if (a = i[o], !r || !0 === a.preventHalt) {
                        if (p = f - a.taskRunTime, a.interval <= p) {
                            if (!1 === a.processing) try {
                                d(a)
                            } catch (t) {
                                if (!Ext.isIE && (SYNO.Debug.error("TaskRunner: task " + a.id + " exception: ", t), Ext.isDefined(SYNO.SDS.JSDebug))) throw a.taskRunTime = f, t
                            }
                            if (a.taskRunTime = f, h = a.interval, a.interval = a.adaptiveInterval(), h !== a.interval && (S = !0), a.taskRunCount === a.repeat) return void u(a)
                        }
                        a.duration && a.duration <= f - a.taskStartTime && u(a)
                    } S && l(), n = setTimeout(t, e)
            } else c()
        };
    this.start = function(t, e) {
        var s = (new Date).getTime();
        return i.push(t), t.taskStartTime = s, t.taskRunTime = !1 === e ? s : 0, t.taskRunCount = 0, o ? (l(), clearTimeout(n), setImmediate(h)) : o || (o = !0, l(), setImmediate(h)), t
    }, this.stop = function(t) {
        return u(t), t
    }, this.stopAll = function() {
        var t, e;
        for (c(), t = 0; e = i[t]; t++) e.onStop && e.onStop();
        i = [], s = []
    }, this.setHalt = function(t) {
        r = t
    }
}, SYNO.SDS.TaskMgr = new SYNO.SDS._TaskMgr(100), SYNO.SDS.TaskRunner = Ext.extend(Ext.util.Observable, {
    tasks: null,
    constructor: function() {
        SYNO.SDS.TaskRunner.superclass.constructor.apply(this, arguments), this.addEvents("add", "remove", "beforestart"), this.tasks = {}
    },
    destroy: function() {
        this.stopAll(), this.tasks = {}, this.isDestroyed = !0
    },
    start: function(t, e) {
        if (!this.isDestroyed) return t.running || (this.fireEvent("beforestart", t), SYNO.SDS.TaskMgr.start(t, e)), t.running = !0, t
    },
    stop: function(t) {
        return t.running && SYNO.SDS.TaskMgr.stop(t), t.running = !1, t
    },
    stopAll: function() {
        for (var t in this.tasks)
            if (this.tasks.hasOwnProperty(t)) {
                if (!this.tasks[t].running) continue;
                SYNO.SDS.TaskMgr.stop(this.tasks[t])
            }
    },
    addTask: function(t) {
        return t.id = t.id || Ext.id(), this.tasks[t.id] = t, this.fireEvent("add", t), t
    },
    createTask: function(t) {
        t.id = t.id || Ext.id();
        var e = this.tasks[t.id];
        return e ? e.apply(t) : (e = new SYNO.SDS.TaskRunner.Task(t, this), this.addTask(e)), e
    },
    createAjaxTask: function(t) {
        t.id = t.id || Ext.id();
        var e = this.tasks[t.id];
        return e ? e.apply(t) : (e = new SYNO.SDS.TaskRunner.AjaxTask(t, this), this.addTask(e)), e
    },
    createWebAPITask: function(t) {
        t.id = t.id || Ext.id();
        var e = this.tasks[t.id];
        return e ? e.apply(t) : (e = new SYNO.SDS.TaskRunner.WebAPITask(t, this), this.addTask(e)), e
    },
    removeTask: function(t) {
        var e = this.tasks[t];
        e && (this.fireEvent("remove", e), delete this.tasks[t])
    },
    getTask: function(t) {
        return this.tasks[t] || null
    }
});
var LOW_LEVEL_RUNNER_INTERVAL_PENALTY = 2;
SYNO.SDS.TaskRunner.Task = Ext.extend(Ext.util.Observable, {
    INTERVAL_DEFAULT: 6e4,
    INTERVAL_FALLBACK: 6e4,
    manager: null,
    running: !1,
    processing: !1,
    removed: !1,
    taskFirstRunTime: 0,
    constructor: function(t, e) {
        SYNO.SDS.TaskRunner.Task.superclass.constructor.apply(this, arguments), this.manager = e, this.apply(t)
    },
    apply: function(t) {
        this.applyInterval(t.interval), delete t.interval, this.applyConfig(t)
    },
    applyConfig: function(t) {
        Ext.apply(this, t)
    },
    applyInterval: function(t) {
        this.intervalData = t, Ext.isFunction(this.intervalData) || Ext.isArray(this.intervalData) || Ext.isNumber(this.intervalData) || (this.intervalData = this.INTERVAL_DEFAULT), this.interval = this.adaptiveInterval()
    },
    adaptiveInterval: function() {
        var t, e = 0,
            i = this.intervalData,
            s = null;
        if (this.taskFirstRunTime && (e = (new Date).getTime() - this.taskFirstRunTime), Ext.isNumber(i)) s = i;
        else if (Ext.isFunction(i)) s = i.call(this.scope || this, e);
        else if (Ext.isArray(i))
            for (t = 0; t < i.length && !(i[t].time > e); ++t) s = i[t].interval;
        return Ext.isNumber(s) || (SYNO.Debug.debug("TaskRunner: Task " + this.id + " interval fallback to " + this.INTERVAL_FALLBACK), s = this.INTERVAL_FALLBACK), SYNO.SDS.Utils.isLowLevelModel() && (s *= LOW_LEVEL_RUNNER_INTERVAL_PENALTY), s
    },
    start: function(t) {
        var e = (new Date).getTime();
        if (!this.removed) return this.taskFirstRunTime || (this.taskFirstRunTime = !1 === t ? e + this.interval : e), this.manager.start(this, t)
    },
    stop: function() {
        if (!this.removed) return this.manager.stop(this)
    },
    restart: function(t) {
        this.stop(), this.start(t)
    },
    remove: function() {
        this.stop(), this.manager.removeTask(this.id), this.removed = !0
    }
}), SYNO.SDS.TaskRunner.AjaxTask = Ext.extend(SYNO.SDS.TaskRunner.Task, {
    constructor: function(t, e) {
        this.reqId = null, this.reqConfig = null, this.cbHandler = null, this.autoJsonDecode = !1, this.single = !1, SYNO.SDS.TaskRunner.AjaxTask.superclass.constructor.call(this, t, e)
    },
    applyConfig: function(t) {
        Ext.apply(this, {
            run: this.run,
            scope: this
        }), this.autoJsonDecode = !0 === t.autoJsonDecode, this.single = !0 === t.single, this.preventHalt = !0 === t.preventHalt, this.cbHandler = {}, this.reqConfig = {}, Ext.copyTo(this.cbHandler, t, ["scope", "callback", "success", "failure"]), Ext.apply(this.reqConfig, t), Ext.apply(this.reqConfig, {
            success: null,
            failure: null,
            callback: this.onCallback,
            scope: this
        }), Ext.applyIf(this.reqConfig, {
            method: "GET"
        }), delete this.reqConfig.id, delete this.reqConfig.autoJsonDecode, delete this.reqConfig.single
    },
    stop: function() {
        this.reqId && (Ext.Ajax.abort(this.reqId), this.reqId = null), SYNO.SDS.TaskRunner.AjaxTask.superclass.stop.apply(this, arguments)
    },
    run: function() {
        this.reqConfig.url ? (SYNO.SDS.TaskRunner.AjaxTask.superclass.stop.call(this), this.reqId = Ext.Ajax.request(this.reqConfig)) : this.remove()
    },
    onCallback: function(t, e, i) {
        var s = i,
            n = Ext.apply({}, t);
        if (Ext.apply(n, {
                scope: this.cbHandler.scope,
                callback: this.cbHandler.callback,
                success: this.cbHandler.success,
                failure: this.cbHandler.failure
            }), e && this.autoJsonDecode) try {
            s = Ext.util.JSON.decode(i.responseText)
        } catch (t) {
            s = {
                success: !1
            }, e = !1
        }
        e && n.success ? n.success.call(n.scope, s, t) : !e && n.failure && n.failure.call(n.scope, s, t), n.callback && n.callback.call(n.scope, t, e, s), this.fireEvent("callback", t, e, s), e && this.single ? (this.reqId = null, this.remove()) : this.reqId && (this.reqId = null, this.start(!1))
    }
}), SYNO.SDS.TaskRunner.WebAPITask = Ext.extend(SYNO.SDS.TaskRunner.AjaxTask, {
    constructor: function(t, e) {
        SYNO.SDS.TaskRunner.WebAPITask.superclass.constructor.call(this, t, e)
    },
    applyConfig: function(t) {
        Ext.apply(this, {
            run: this.run,
            scope: this
        }), this.single = !0 === t.single, this.preventHalt = !0 === t.preventHalt, this.cbHandler = {}, this.reqConfig = {}, Ext.copyTo(this.cbHandler, t, ["callback", "scope"]), Ext.apply(this.reqConfig, t), Ext.apply(this.reqConfig, {
            callback: this.onCallback,
            scope: this
        }), delete this.reqConfig.id, delete this.reqConfig.single
    },
    run: function() {
        SYNO.SDS.TaskRunner.AjaxTask.superclass.stop.call(this), this.reqId = SYNO.API.Request(this.reqConfig)
    },
    onCallback: function(t, e, i, s) {
        var n = Ext.apply({}, s);
        Ext.apply(n, {
            scope: this.cbHandler.scope,
            callback: this.cbHandler.callback
        }), n.callback && n.callback.call(n.scope, t, e, i, n), this.fireEvent("callback", t, e, i, n), this.single ? (this.reqId = null, this.remove()) : this.reqId && (this.reqId = null, this.start(!1))
    }
}), Ext.namespace("SYNO.SDS.BackgroundTaskMgr"), SYNO.SDS._BackgroundTaskMgr = Ext.extend(Ext.util.Observable, {
    taskRunner: null,
    pollingTaskRunner: null,
    tasks: null,
    pollingTask: null,
    taskName: "BackgroundTask",
    settings: "SYNO.SDS.UserSettings",
    constructor: function() {
        SYNO.SDS._BackgroundTaskMgr.superclass.constructor.apply(this, arguments), this.addEvents("add", "remove", "progress"), this.taskRunner = new SYNO.SDS.TaskRunner, this.tasks = {}, this.taskRunner.on("remove", this.onTaskRunnerRemove, this), "BackgroundTask" === this.taskName && SYNO.SDS.StatusNotifier.isAppEnabled("SYNO.SDS.App.FileStation3.Instance") ? this.initBackdroundTask() : this.loadUserSettings()
    },
    initBackdroundTask: function() {
        var t = this;
        if (!this.pollingTaskRunner) {
            this.pollingTaskRunner = new SYNO.SDS.TaskRunner;
            var e = {
                interval: 3e5,
                api: "SYNO.FileStation.BackgroundTask",
                method: "list",
                params: {
                    is_list_sharemove: !0,
                    is_vfs: !0,
                    bkg_info: !0
                },
                version: 3,
                callback: function(e, i) {
                    e && Ext.iterate(i.tasks, function(e, i) {
                        e.background && e.background.id && Ext.isEmpty(t.taskRunner.getTask(e.background.id)) && !e.finished && t.addWebAPITask(e.background)
                    })
                },
                scope: t
            };
            this.pollingTask = this.pollingTaskRunner.createWebAPITask(e), this.pollingTask.start(!0)
        }
    },
    loadUserSettings: function() {
        var t, e = Ext.getClassByName(this.settings).getProperty(this.taskName, "tasks");
        for (t in e)
            if (e.hasOwnProperty(t)) {
                var i = e[t];
                if (!i) return void this.removeTask(t);
                i.query && i.query.api ? this.addWebAPITask(e[t]) : this.addTask(e[t])
            }
    },
    addTask: function(t) {
        t.id = t.id || Ext.id(), this.tasks[t.id] = SYNO.Util.copy(Ext.copyTo({}, t, "id,title,query,cancel,options"));
        var e = new SYNO.SDS._BackgroundTaskMgr.Task(t, this.taskRunner);
        (e.id = t.id, e.addCallback(this.onTaskProgress, this), this.taskRunner.addTask(e).start(), this.fireEvent("add", e), this.pollingTask) ? this.pollingTask.restart(!0): Ext.getClassByName(this.settings).setProperty(this.taskName, "tasks", this.tasks);
        return e
    },
    addWebAPITask: function(t) {
        t.id = t.id || Ext.id(), this.tasks[t.id] = SYNO.Util.copy(Ext.copyTo({}, t, "id,title,query,cancel,options"));
        var e = new SYNO.SDS._BackgroundTaskMgr.WebAPITask(t, this.taskRunner);
        (e.id = t.id, e.addCallback(this.onTaskProgress, this), this.taskRunner.addTask(e).start(), this.fireEvent("add", e), this.pollingTask) ? this.pollingTask.restart(!0): Ext.getClassByName(this.settings).setProperty(this.taskName, "tasks", this.tasks);
        return e
    },
    getTask: function(t) {
        return this.taskRunner.getTask(t)
    },
    removeTask: function(t) {
        var e = this.getTask(t);
        e && e.remove(), this.fireEvent("remove", e)
    },
    onTaskRunnerRemove: function(t) {
        delete this.tasks[t.id], Ext.getClassByName(this.settings).setProperty(this.taskName, "tasks", this.tasks)
    },
    onTaskProgress: function(t, e, i, s, n) {
        this.fireEvent("progress", t, e, i, s, n)
    }
}), SYNO.SDS._BackgroundTaskMgr.Task = Ext.extend(SYNO.SDS.TaskRunner.AjaxTask, {
    INTERVAL_DEFAULT: [{
        time: 0,
        interval: 3e3
    }, {
        time: 6e3,
        interval: 5e3
    }, {
        time: 6e4,
        interval: 6e3
    }, {
        time: 12e4,
        interval: 7e3
    }, {
        time: 3e5,
        interval: 1e4
    }],
    constructor: function(t, e) {
        this.addEvents("progress"), SYNO.SDS._BackgroundTaskMgr.Task.superclass.constructor.apply(this, arguments)
    },
    applyConfig: function(t) {
        this.ajaxTaskConfig = {}, Ext.copyTo(this.ajaxTaskConfig, t.query, "method,url,params"), Ext.apply(this.ajaxTaskConfig, {
            autoJsonDecode: !0,
            success: this.onQuerySuccess,
            callback: this.onQueryCallback,
            scope: this
        }), t.cancel && (this.cancelAjaxConfig = {}, Ext.copyTo(this.cancelAjaxConfig, t.cancel, "method,url,params"), Ext.apply(this.cancelAjaxConfig, {
            autoJsonDecode: !0,
            success: this.onCancelSuccess,
            scope: this
        })), Ext.copyTo(this, t, "title,desc"), SYNO.SDS._BackgroundTaskMgr.Task.superclass.applyConfig.call(this, this.ajaxTaskConfig)
    },
    cancel: function() {
        this.cancelAjaxConfig ? (this.stop(), SYNO.SDS._BackgroundTaskMgr.Task.superclass.applyConfig.call(this, this.cancelAjaxConfig), this.start()) : this.onCancelSuccess()
    },
    restart: function() {
        SYNO.SDS._BackgroundTaskMgr.Task.superclass.applyConfig.call(this, this.ajaxTaskConfig), SYNO.SDS._BackgroundTaskMgr.Task.superclass.restart.apply(this, arguments)
    },
    remove: function() {
        this.purgeListeners(), SYNO.SDS._BackgroundTaskMgr.Task.superclass.remove.apply(this, arguments)
    },
    addCallback: function(t, e) {
        this.on("progress", t, e)
    },
    removeCallback: function(t, e) {
        this.un("progress", t, e)
    },
    onQuerySuccess: function(t, e) {
        t.success && this.fireEvent("progress", this, "query", t.finished, t.progress, t.data, e.params, e), t.success && !t.finished || (SYNO.SDS.StatusNotifier && SYNO.SDS.StatusNotifier.fireEvent("checknotify"), this.remove())
    },
    onQueryCallback: function(t, e, i) {
        e || !i || 403 !== i.status && 404 !== i.status || this.remove()
    },
    onCancelSuccess: function(t, e) {
        SYNO.SDS.StatusNotifier && SYNO.SDS.StatusNotifier.fireEvent("checknotify"), !1 !== this.fireEvent("progress", this, "cancel", null, null, t.data || t, e.params, e) && this.remove()
    }
}), SYNO.SDS._GroupSettingBackgroundTaskMgr = Ext.extend(SYNO.SDS._BackgroundTaskMgr, {
    taskName: "GroupBackgroundTask",
    settings: "SYNO.SDS.GroupSettings",
    constructor: function() {
        SYNO.SDS._GroupSettingBackgroundTaskMgr.superclass.constructor.apply(this, arguments), SYNO.SDS.StatusNotifier.on("syncGroupSettings", this.syncGroupSettings, this)
    },
    syncGroupSettings: function() {
        this.loadGroupSettings()
    },
    loadGroupSettings: function() {
        var t, e = Ext.getClassByName(this.settings).getProperty(this.taskName, "tasks");
        for (t in e) this.getTask(e[t]) || this.addTask(e[t])
    }
}), SYNO.SDS._MailBackgroundTaskMgr = Ext.extend(SYNO.SDS._BackgroundTaskMgr, {
    taskName: "MailTask",
    settings: "SYNO.SDS.UserSettings",
    addWebAPITask: function(t) {
        t.id = t.id || Ext.id(), this.tasks[t.id] = SYNO.Util.copy(Ext.copyTo({}, t, "id,title,query,cancel,options"));
        var e = new SYNO.SDS._BackgroundTaskMgr.WebAPITask(t, this.taskRunner);
        return e.id = t.id, e.sender = t.sender, e.reciever = t.reciever, e.subject = t.subject, e.addCallback(this.onTaskProgress, this), this.taskRunner.addTask(e).start(), this.fireEvent("add", e), Ext.getClassByName(this.settings).setProperty(this.taskName, "tasks", this.tasks), e
    }
}), SYNO.SDS._UploadBackgroundTaskMgr = Ext.extend(SYNO.SDS._BackgroundTaskMgr, {
    taskName: "UploadTask",
    settings: "SYNO.SDS.UserSettings"
}), SYNO.SDS._PackageBackgroundTaskMgr = Ext.extend(SYNO.SDS._GroupSettingBackgroundTaskMgr, {
    taskName: "PackageTask",
    settings: "SYNO.SDS.GroupSettings"
}), SYNO.SDS._BackgroundTaskMgr.WebAPITask = Ext.extend(SYNO.SDS.TaskRunner.WebAPITask, {
    INTERVAL_DEFAULT: SYNO.SDS._BackgroundTaskMgr.Task.prototype.INTERVAL_DEFAULT,
    constructor: function(t, e) {
        this.addEvents("progress"), SYNO.SDS._BackgroundTaskMgr.WebAPITask.superclass.constructor.apply(this, arguments)
    },
    applyConfig: function(t) {
        this.ajaxTaskConfig = {}, Ext.copyTo(this.ajaxTaskConfig, t.query, "api,method,version,cancelable,url,params"), Ext.apply(this.ajaxTaskConfig, {
            callback: this.onQuerySuccess,
            scope: this
        }), t.cancel && (this.cancelAjaxConfig = {}, Ext.copyTo(this.cancelAjaxConfig, t.cancel, "api,method,version,url,params"), Ext.apply(this.cancelAjaxConfig, {
            callback: this.onCancelSuccess,
            scope: this
        })), Ext.copyTo(this, t, "title,desc"), SYNO.SDS._BackgroundTaskMgr.WebAPITask.superclass.applyConfig.call(this, this.ajaxTaskConfig)
    },
    cancel: function() {
        this.cancelAjaxConfig ? (this.stop(), SYNO.SDS._BackgroundTaskMgr.WebAPITask.superclass.applyConfig.call(this, this.cancelAjaxConfig), this.start()) : this.onCancelSuccess()
    },
    restart: function() {
        SYNO.SDS._BackgroundTaskMgr.WebAPITask.superclass.applyConfig.call(this, this.ajaxTaskConfig), SYNO.SDS._BackgroundTaskMgr.WebAPITask.superclass.restart.apply(this, arguments)
    },
    remove: function() {
        this.purgeListeners(), SYNO.SDS._BackgroundTaskMgr.WebAPITask.superclass.remove.apply(this, arguments)
    },
    addCallback: function(t, e) {
        this.on("progress", t, e)
    },
    removeCallback: function(t, e) {
        this.un("progress", t, e)
    },
    onQuerySuccess: function(t, e, i, s) {
        t ? this.fireEvent("progress", this, "query", e.finished, e.progress, e, i, s) : this.fireEvent("progress", this, "fail", null, null, e, i, s), t && !e.finished || (SYNO.SDS.StatusNotifier && SYNO.SDS.StatusNotifier.fireEvent("checknotify"), this.remove())
    },
    onCancelSuccess: function(t, e, i, s) {
        SYNO.SDS.StatusNotifier && SYNO.SDS.StatusNotifier.fireEvent("checknotify"), !1 !== this.fireEvent("progress", this, "cancel", null, null, e, i, s) && this.remove()
    }
}), Ext.namespace("SYNO.SDS._AppMgr"), SYNO.SDS._AppMgr = Ext.extend(Ext.util.Observable, {
    list: null,
    constructor: function() {
        SYNO.SDS._AppMgr.superclass.constructor.apply(this, arguments), this.list = {}, SYNO.SDS.StatusNotifier.on("beforeUserSettingsUnload", this.saveStates, this)
    },
    register: function(t) {
        this.list[t.id] = t
    },
    unregister: function(t) {
        delete this.list[t.id]
    },
    get: function(t) {
        return "object" == _typeof(t) ? t : this.list[t]
    },
    getBy: function(t, e) {
        var i = [];
        for (var s in this.list)
            if (this.list.hasOwnProperty(s)) {
                var n = this.list[s];
                !1 !== t.call(e || n, n) && i.push(n)
            } return i
    },
    getByAppName: function(t) {
        return this.getBy(function(e) {
            var i = e.jsConfig;
            return e.getJsConfig && (i = e.getJsConfig()), t === i.jsID
        })
    },
    eachMissingApps: function(t, e) {
        for (var i in this.list) {
            var s = this.list[i],
                n = s.jsConfig;
            s.getJsConfig && (n = s.getJsConfig());
            var o = n.jsID;
            if (this.list[i] && "function" != typeof this.list[i] && (!Ext.isDefined(SYNO.SDS.Config.FnMap[o]) || !SYNO.SDS.StatusNotifier.isAppEnabled(o)) && !1 === t.call(e || this.list[i], this.list[i])) return
        }
    },
    each: function(t, e) {
        for (var i in this.list)
            if (this.list[i] && "function" != typeof this.list[i] && !1 === t.call(e || this.list[i], this.list[i])) return
    },
    saveStates: function() {
        this.saveAppState(), this.saveWidgetState()
    },
    saveAppState: function() {
        if (SYNO.SDS.UserSettings.getProperty("Desktop", "rememberWindowState") && !_S("standalone")) {
            var t = [];
            this.each(function(e) {
                var i = e.getJsConfig().jsID;
                "SYNO.SDS.DSMNotify.Application" !== i && "SYNO.SDS.App.FileTaskMonitor.Instance" !== i && !0 !== e.getJsConfig().hidden && t.push({
                    className: i,
                    params: e.getStateParam()
                })
            }), t.length && SYNO.SDS.UserSettings.setProperty("Desktop", "restoreParams", t)
        }
    },
    saveWidgetState: function() {
        if (!_S("standalone")) {
            var t = [];
            this.each(function(e) {
                "SYNO.SDS._Widget.Instance" === e.getJsConfig().jsID && (t = e.getStateParam()) && e.setUserSettings("restoreParams", t)
            })
        }
    }
}), Ext.namespace("SYNO.SDS.Gesture"), SYNO.SDS.Gesture.EmptyGesture = Ext.extend(Ext.util.Observable, {
    onTouchStart: Ext.emptyFn,
    onTouchMove: Ext.emptyFn,
    onTouchEnd: Ext.emptyFn,
    onTouchCancel: Ext.emptyFn
}), SYNO.SDS.Gesture.BaseGesture = Ext.extend(SYNO.SDS.Gesture.EmptyGesture, {
    constructor: function() {
        SYNO.SDS.Gesture.BaseGesture.superclass.constructor.apply(this, arguments)
    },
    getBrowserEvent: function(t) {
        return t && t.browserEvent ? t.browserEvent : null
    },
    getFirstTouch: function(t) {
        var e, i = null;
        return (e = this.getBrowserEvent(t)) && e.touches && e.touches.length > 0 && (i = e.touches[0]), i
    },
    getFirstChangedTouch: function(t) {
        var e, i = null;
        return (e = this.getBrowserEvent(t)) && e.changedTouches && e.changedTouches.length > 0 && (i = e.changedTouches[0]), i
    },
    getChangedTouchCount: function(t) {
        var e;
        return (e = this.getBrowserEvent(t)) && e.changedTouches && Ext.isNumber(e.changedTouches.length) ? e.changedTouches.length : -1
    },
    getTouchCount: function(t) {
        var e;
        return (e = this.getBrowserEvent(t)) && e.touches && Ext.isNumber(e.touches.length) ? e.touches.length : -1
    }
}), SYNO.SDS.Gesture.Swipe = Ext.extend(SYNO.SDS.Gesture.BaseGesture, {
    config: {
        minDistance: 80,
        maxOffset: 100,
        maxDuration: 1e3
    },
    fireSwipe: function(t, e, i, s, n) {
        SYNO.SDS.GestureMgr.fireEvent("swipe", t, e, i, s, n)
    },
    getMinDistance: function() {
        return this.config.minDistance
    },
    getMaxOffset: function() {
        return this.config.maxOffset
    },
    getMaxDuration: function() {
        return this.config.maxDuration
    },
    setInitialXY: function(t) {
        var e, i, s;
        for (e = 0, i = t.changedTouches.length; e < i; e++) s = t.changedTouches[e], this.initialTouches[s.identifier] = {
            x: s.pageX,
            y: s.pageY
        }
    },
    getInitialXY: function(t) {
        var e = this.initialTouches[t.identifier];
        return {
            x: e.x,
            y: e.y
        }
    },
    onTouchStart: function(t, e, i) {
        var s = this.getBrowserEvent(t);
        this.startTime = s.timeStamp, this.isHorizontal = !0, this.isVertical = !0, this.initialTouches || (this.initialTouches = {}), this.setInitialXY(s), this.touchCount = this.getTouchCount(t)
    },
    onTouchMove: function(t, e, i) {
        return 3 === this.getTouchCount(t) && (t.preventDefault(), this.checkTouchMove(t, e, i))
    },
    checkTouchXY: function(t, e, i) {
        var s, n, o, r;
        if (s = t.pageX, n = t.pageY, o = Math.abs(s - e), r = Math.abs(n - i), this.isVertical && o > this.getMaxOffset() && (this.isVertical = !1), this.isHorizontal && r > this.getMaxOffset() && (this.isHorizontal = !1), !this.isHorizontal && !this.isVertical) return this.fail()
    },
    checkTouchMove: function(t, e, i) {
        var s, n, o, r, a;
        if ((r = this.getBrowserEvent(t)).timeStamp - this.startTime > this.getMaxDuration()) return this.fail();
        for (s = 0, a = r.changedTouches.length; s < a; s++)
            if (o = r.changedTouches[s], n = this.initialTouches[o.identifier]) {
                if (!1 === this.checkTouchXY(o, n.x, n.y)) return !1
            } else SYNO.Debug.error("Error: initial does not exist when handle touchmove, TouchEvent id:" + o.identifier)
    },
    onTouchEnd: function(t, e, i) {
        var s, n, o, r, a, l, c, u, d, h, p, S;
        if (0 !== this.getTouchCount(t)) return !1;
        if (3 !== this.touchCount) return !1;
        if (!(s = this.getFirstChangedTouch(t))) return !1;
        if (n = s.pageX, o = s.pageY, a = n - (r = this.getInitialXY(s)).x, l = o - r.y, c = Math.abs(a), u = Math.abs(l), d = this.getMinDistance(), h = t.browserEvent.timeStamp - this.startTime, this.isVertical && u < d && (this.isVertical = !1), this.isHorizontal && c < d && (this.isHorizontal = !1), this.isHorizontal) p = a < 0 ? "left" : "right", S = c;
        else {
            if (!this.isVertical) return this.fail();
            p = l < 0 ? "up" : "down", S = u
        }
        this.fireSwipe(t, s, p, S, h)
    },
    fail: function() {
        return !1
    }
}), SYNO.SDS.Gesture.LongPress = Ext.extend(SYNO.SDS.Gesture.BaseGesture, {
    config: {
        minDuration: 500
    },
    fireLongPress: function(t, e) {
        SYNO.SDS.GestureMgr.fireEvent("longpress", t, e)
    },
    getMinDuration: function() {
        return this.config.minDuration
    },
    onTouchStart: function(t, e, i) {
        var s = this;
        this.timer && this.removeTimer(), this.timer = setTimeout(function() {
            s.fireLongPress(t, e), this.timer = null
        }, this.getMinDuration())
    },
    onTouchMove: function() {
        return this.fail()
    },
    onTouchEnd: function(t, e, i) {
        return this.fail()
    },
    removeTimer: function() {
        clearTimeout(this.timer), this.timer = null
    },
    fail: function() {
        return this.removeTimer(), !1
    }
}), SYNO.SDS.Gesture.DoubleTap = Ext.extend(SYNO.SDS.Gesture.BaseGesture, {
    config: {
        maxDuration: 300,
        maxOffset: 50
    },
    singleTapTimer: null,
    fireSingleTap: function(t, e) {},
    fireDoubleTap: function(t, e) {
        t.preventDefault(), SYNO.SDS.GestureMgr.fireEvent("doubletap", t, e)
    },
    getMaxDuration: function() {
        return this.config.maxDuration
    },
    getMaxOffset: function() {
        return this.config.maxOffset
    },
    onTouchStart: function(t, e, i) {
        t && t.browserEvent && this.isInMaxDuration(t.browserEvent.timeStamp, this.lastTapTime) && t.preventDefault()
    },
    onTouchMove: function() {
        return this.fail()
    },
    onTouchEnd: function(t, e, i) {
        var s, n, o, r, a = this.lastTapTime,
            l = this.lastX,
            c = this.lastY;
        return this.getTouchCount(t) > 0 ? this.fail() : (t && t.browserEvent && (s = t.browserEvent.timeStamp), this.lastTapTime = s, !!(n = this.getFirstChangedTouch(t)) && (o = n.pageX, r = n.pageY, this.lastX = o, this.lastY = r, a && this.checkXY(l, c) && this.isInMaxDuration(s, a) ? (this.lastTapTime = 0, void this.fireDoubleTap(t, e)) : void 0))
    },
    checkXY: function(t, e) {
        var i = Math.abs(this.lastX - t),
            s = Math.abs(this.lastY - e),
            n = this.getMaxOffset();
        return i < n && s < n
    },
    isInMaxDuration: function(t, e) {
        return !(!t || !e) && t - e <= this.getMaxDuration()
    },
    fail: function() {
        return this.lastTapTime = 0, this.lastX = void 0, this.lastY = void 0, !1
    }
}), Ext.ns("SYNO.SDS.Gesture.MS"), SYNO.SDS.Gesture.MS.Swipe = Ext.extend(SYNO.SDS.Gesture.Swipe, {
    config: {
        minDistance: 80,
        maxOffset: 500,
        maxDuration: 1e3
    },
    constructor: function() {
        SYNO.SDS.Gesture.MS.Swipe.superclass.constructor.apply(this, arguments)
    },
    setInitialXY: function(t) {
        this.initialTouches[t.pointerId] = {
            x: t.pageX,
            y: t.pageY
        }
    },
    getTouchCount: function() {
        var t, e = 0;
        if (this.initialTouches)
            for (t in this.initialTouches) this.initialTouches.hasOwnProperty(t) && e++;
        return e
    },
    checkTouchXY: function(t, e, i) {
        var s, n, o, r;
        if (s = t.pageX, n = t.pageY, o = Math.abs(s - e), r = Math.abs(n - i), this.isVertical && o > this.getMaxOffset() && (this.isVertical = !1), this.isHorizontal && r > this.getMaxOffset() && (this.isHorizontal = !1), !this.isHorizontal && !this.isVertical) return this.fail()
    },
    checkTouchMove: function(t, e, i) {
        var s, n;
        if ((n = this.getBrowserEvent(t)).timeStamp - this.startTime > this.getMaxDuration()) return this.fail();
        for (s in this.initialTouches)
            if (this.initialTouches.hasOwnProperty(s)) {
                var o, r = this.initialTouches[s];
                if (n && n.touches && n.touches.length > 0 && (o = n.touches[0]), !r) {
                    SYNO.Debug.error("Error: initial does not exist when handle touchmove, TouchEvent id:" + o.identifier);
                    continue
                }
                if (!1 === this.checkTouchXY(n, r.x, r.y)) return !1
            }
    },
    onTouchStart: function(t, e, i) {
        var s = this.getBrowserEvent(t);
        this.startTime = s.timeStamp, this.isHorizontal = !0, this.isVertical = !0, this.initialTouches || (this.initialTouches = {}), this.setInitialXY(s), this.touchCount = this.getTouchCount()
    },
    onTouchMove: function(t, e, i) {
        return 3 === this.getTouchCount() && (t.preventDefault(), this.checkTouchMove(t, e, i))
    },
    onTouchEnd: function(t, e, i) {
        var s, n, o, r, a, l, c, u, d, h, p, S = this.getBrowserEvent(t);
        if (!this.initialTouches || !this.initialTouches[S.pointerId]) return !1;
        if (p = this.initialTouches[S.pointerId], delete this.initialTouches[S.pointerId], 0 !== this.getTouchCount()) return !1;
        if (3 !== this.touchCount) return !1;
        if (s = S.pageX, n = S.pageY, o = s - p.x, r = n - p.y, a = Math.abs(o), l = Math.abs(r), c = this.getMinDistance(), u = S.timeStamp - this.startTime, this.isVertical && l < c && (this.isVertical = !1), this.isHorizontal && a < c && (this.isHorizontal = !1), this.isHorizontal) d = o < 0 ? "left" : "right", h = a;
        else {
            if (!this.isVertical) return this.fail();
            d = r < 0 ? "up" : "down", h = l
        }
        this.fireSwipe(t, void 0, d, h, u)
    },
    onTouchCancel: function() {
        this.fail(), delete this.initialTouches
    }
}), SYNO.SDS.Gesture.EmptyGestureObject = new SYNO.SDS.Gesture.EmptyGesture, SYNO.SDS.Gesture.MS.EmptyGestureObject = SYNO.SDS.Gesture.EmptyGestureObject, SYNO.SDS.Gesture.GestureFactory = Ext.extend(Object, {
    create: function(t) {
        var e = SYNO.SDS.UIFeatures.test("msPointerEnabled"),
            i = "SYNO.SDS.Gesture." + (e ? "MS." : "");
        switch (t) {
            case "Swipe":
                if (e && (window.navigator.msMaxTouchPoints ? window.navigator.msMaxTouchPoints : 0) < 3) return SYNO.SDS.Gesture.MS.EmptyGestureObject;
                i += t;
                break;
            case "LongPress":
            case "DoubleTap":
                if (e) return SYNO.SDS.Gesture.MS.EmptyGestureObject;
                i += t;
                break;
            default:
                return e ? SYNO.SDS.Gesture.MS.EmptyGestureObject : SYNO.SDS.Gesture.EmptyGestureObject
        }
        return this.getGestureInstance(i)
    },
    getGestureInstance: function(t) {
        return new(Ext.getClassByName(t))
    }
}), Ext.namespace("SYNO.SDS._GestureMgr"), SYNO.SDS._GestureMgr = Ext.extend(Ext.util.Observable, {
    constructor: function() {
        SYNO.SDS._GestureMgr.superclass.constructor.apply(this, arguments), this.gestures = ["Swipe", "LongPress", "DoubleTap"], this.init()
    },
    init: function() {
        var t, e, i, s, n = SYNO.SDS.UIFeatures.test("msPointerEnabled");
        for (i = Ext.getDoc(), t = 0, e = this.gestures.length; t < e; t++) s = this.getGestureInstance(this.gestures[t]), Ext.EventManager.on(i, n ? "MSPointerCancel" : "touchcancel", s.onTouchCancel, s), Ext.EventManager.on(i, n ? "MSPointerDown" : "touchstart", s.onTouchStart, s), Ext.EventManager.on(i, n ? "MSPointerUp" : "touchend", s.onTouchEnd, s), Ext.EventManager.on(i, n ? "MSPointerMove" : "touchmove", s.onTouchMove, s);
        this.addGestureHandlers()
    },
    addGestureHandlers: function() {
        this.on("swipe", this.swipeHandler, this, {
            buffer: 10
        }), this.on("longpress", this.longPressHandler, this), this.on("doubletap", this.doubleTapHandler, this)
    },
    getGestureInstance: function(t) {
        return this.gestureFactory = this.gestureFactory || new SYNO.SDS.Gesture.GestureFactory, this.gestureFactory.create(t)
    },
    swipeHandler: function(t, e, i, s, n) {
        var o;
        "right" === i ? SYNO.SDS.TaskButtons.setRightWindowActive() : "left" === i ? SYNO.SDS.TaskButtons.setLeftWindowActive() : "up" === i && (o = SYNO.SDS.WindowMgr.getActiveAppWindow()) && o.minimize()
    },
    longPressHandler: function(t, e) {
        var i, s, n;
        for (s = 0, n = (i = this.findEventHandlers(e, "contextmenu")).length; s < n; s++) i[s](t.browserEvent)
    },
    doubleTapHandler: function(t, e) {
        var i, s, n;
        for (s = 0, n = (i = this.findEventHandlers(e, "dblclick")).length; s < n; s++) i[s](t.browserEvent)
    },
    findEventHandlers: function(t, e) {
        for (var i, s, n, o, r = Ext.get(t), a = []; r;) {
            if (i = Ext.EventManager.getListeners(r, e)) {
                for (s = 0, n = i.length; s < n; s++) o = i[s], a.push(o[1]);
                break
            }
            r = r.parent()
        }
        return a
    }
}), Ext.define("SYNO.SDS._FocusMgr", {
    extend: "Ext.util.Observable",
    constructor: function() {
        Ext.isIE ? document.onfocusin = this.onFocusChange : document.addEventListener("focus", this.onFocusChange, !0), this.callParent(arguments)
    },
    onFocusChange: function() {
        var t = SYNO.SDS.WindowMgr.getActiveAppWindow();
        t && t.addFocusPt()
    },
    focusActiveWindow: function() {
        var t = SYNO.SDS.WindowMgr.getActiveAppWindow();
        t && t.focusLastWindowPt()
    }
}), Ext.namespace("SYNO.SDS._WindowMgr"), SYNO.SDS._WindowMgr = Ext.extend(Ext.util.Observable, {
    zseed: 9e3,
    list: null,
    accessList: null,
    minimizedWin: null,
    centeredWindowCount: 0,
    centerOffsets: [20, 20],
    front: null,
    offsetX: 10,
    offsetY: 10,
    exposeTransformDelayTime: 900,
    exposeRestoreDelayTime: 300,
    exposeIconHeight: 38,
    exposeIconShift: 38,
    constructor: function() {
        this.list = {}, this.accessList = [], this.minimizedWin = [], SYNO.SDS._WindowMgr.superclass.constructor.apply(this, arguments), Ext.EventManager.onWindowResize(this.onWindowResize, this)
    },
    getVueModalWindow: function(t) {
        if (t) {
            if ("ModalWindow" === t.$options.name || "MessageBoxWindow" === t.$options.name || "WizardWindow" === t.$options.name) return t;
            var e = !0,
                i = !1,
                s = void 0;
            try {
                for (var n, o = t.$children[Symbol.iterator](); !(e = (n = o.next()).done); e = !0) {
                    var r = n.value,
                        a = this.getVueModalWindow(r);
                    if (a) return a
                }
            } catch (t) {
                i = !0, s = t
            } finally {
                try {
                    e || null == o.return || o.return()
                } finally {
                    if (i) throw s
                }
            }
        }
    },
    openModalWindow: function(t) {
        var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            i = document.querySelector("#sds-desktop"),
            s = document.createElement("div"),
            n = new t({
                propsData: e
            });
        i.appendChild(s), n.$mount(s);
        var o = this.getVueModalWindow(n);
        return o.init(), Vue.nextTick(function() {
            o.alignCenterToElement && o.alignCenterToElement(i)
        }), {
            window: o,
            component: n
        }
    },
    onWindowResize: function() {
        SYNO.SDS.WindowMgr.allHided && SYNO.SDS.WindowMgr.toggleAllWin(), this.exposeMask && this.exposeWindow()
    },
    sortWindows: function(t, e) {
        var i = t.getTopWin ? t.getTopWin() : t,
            s = e.getTopWin ? e.getTopWin() : e,
            n = t.isModalized && t.isModalized() ? 1 : 0,
            o = e.isModalized && e.isModalized() ? 1 : 0,
            r = t.isAlwaysOnTop && t.isAlwaysOnTop() ? 1 : 0,
            a = e.isAlwaysOnTop && e.isAlwaysOnTop() ? 1 : 0,
            l = t.isAlwaysOnBottom && t.isAlwaysOnBottom() ? 1 : 0,
            c = e.isAlwaysOnBottom && e.isAlwaysOnBottom() ? 1 : 0;
        return l !== c ? c ? 1 : -1 : r !== a ? a ? -1 : 1 : i !== s ? i.getGroupWinAccessTime() < s.getGroupWinAccessTime() ? -1 : 1 : n && t.hasOwnerWin(e) ? 1 : o && e.hasOwnerWin(t) ? -1 : t.sinkable && t.hasOwnerWin(e) ? t._lastClick < e._lastClick ? -1 : 1 : e.sinkable && e.hasOwnerWin(t) ? t._lastClick < e._lastClick ? 1 : -1 : !t._lastAccess || t._lastAccess < e._lastAccess ? -1 : 1
    },
    orderWindows: function() {
        var t = this.accessList,
            e = t.length;
        if (e > 0) {
            t.sort(this.sortWindows);
            for (var i = t[0].manager.zseed, s = 0; s < e; s++) {
                var n = t[s];
                n && !n.hidden && n.setZIndex(i + 10 * s)
            }
        }
        var o = this.activateLast();
        SYNO.SDS.StatusNotifier.fireEvent("allwinordered", this.accessList, o)
    },
    centerWindow: function(t) {
        var e = this,
            i = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}).withOffset,
            s = void 0 !== i && i;
        if (SYNO.SDS.Desktop && SYNO.SDS.Desktop.getEl())
            if (t._isVue) t.alignCenterToElement(SYNO.SDS.Desktop.getEl().dom);
            else {
                var n = [0, 0];
                s && (n = this.centerOffsets.map(function(t) {
                    return t * e.centeredWindowCount
                })), t.alignTo(SYNO.SDS.Desktop.getEl(), "c-c", n), this.centeredWindowCount++
            }
    },
    setActiveWin: function(t) {
        t !== this.front && (this.front && this.front.setActive(!1), this.front = t, t && (t._isVue || (Ext.each(t.modalWin || [], function(t) {
            t && t.hideForMinimize && (delete t.hideForMinimize, t.show())
        }), Ext.each(t.siblingWin || [], function(t) {
            t && t.hideForMinimize && (delete t.hideForMinimize, t.show())
        })), this.bringToFront(t), t.setActive(!0)))
    },
    activateLast: function() {
        for (var t, e = this.accessList.length - 1; e >= 0; --e)
            if (!(t = this.accessList[e]).hidden) {
                if (t.isSkipActive && t.isSkipActive()) continue;
                return this.setActiveWin(this.accessList[e]), this.accessList[e]
            } this.setActiveWin(null)
    },
    getMaximizeAppWindowCount: function(t) {
        return this.accessList.reduce(function(e, i) {
            return t && t.id && i.id && t.id === i.id ? e : (i._isVue || i instanceof SYNO.SDS.AppWindow) && i.isVisible() && !0 === i.maximized ? e + 1 : e
        }, 0)
    },
    register: function(t) {
        if (t.manager && t.manager.unregister(t), t.manager = this, this.list[t.id] = t, this.accessList.push(t), this.bindActivateLast = this.activateLast.bind(this), t.on ? t.on("hide", this.activateLast, this) : t._isVue && t.$on("hide", this.bindActivateLast), t.fromRestore || t.isModalized && t.isModalized() || this.cascadeOverlap(t), t.autoStart && t.maximized && t.appInstance) {
            var e = t.appInstance.getRestoreSizePos(),
                i = e.x,
                s = e.y,
                n = e.pageX,
                o = e.pageY;
            Ext.isDefined(i) || Ext.isDefined(s) || Ext.isDefined(n) || Ext.isDefined(o) || this.cascadeOverlap(t)
        }
    },
    unregister: function(t) {
        delete t.manager, delete this.list[t.id], t.un ? t.un("hide", this.activateLast, this) : t._isVue && t.$off("hide", this.bindActivateLast), this.accessList.remove(t), this.minimizedWin.remove(t)
    },
    get: function(t) {
        return "object" == _typeof(t) ? t : this.list[t]
    },
    bringToFront: function(t) {
        if ((t = this.get(t))._lastClick = (new Date).getTime(), t === this.front) return SYNO.SDS.StatusNotifier.fireEvent("allwinordered", this.accessList, t), !1;
        do {
            if (t._lastAccess = (new Date).getTime(), t.isModalized && !t.isModalized()) break;
            t = t._isVue ? t.$options.owner : t.owner
        } while (t);
        return this.orderWindows(), !0
    },
    sendToBack: function(t) {
        return (t = this.get(t))._lastAccess = -(new Date).getTime(), this.orderWindows(), t
    },
    hideAll: function() {
        for (var t in this.list) this.list[t] && "function" != typeof this.list[t] && this.list[t].isVisible() && this.list[t].hide()
    },
    getActive: function() {
        return this.front
    },
    getActiveAppWindow: function() {
        var t = this.getActive();
        if (t instanceof SYNO.SDS.AppWindow) return t;
        for (; t && !t.appInstance;) t = t.owner;
        return t
    },
    getBy: function(t, e) {
        for (var i = [], s = this.accessList.length - 1; s >= 0; --s) {
            var n = this.accessList[s];
            !1 !== t.call(e || n, n) && i.push(n)
        }
        return i
    },
    each: function(t, e) {
        for (var i in this.list)
            if (this.list[i] && "function" != typeof this.list[i] && !1 === t.call(e || this.list[i], this.list[i])) return
    },
    cascadeOverlap: function(t) {
        var e;
        e = t.container ? t.container.getSize() : t.getSize();
        var i = this.offsetX + t.getWidth(),
            s = this.offsetY + t.getHeight();
        i > e.width && s > e.height ? this.offsetX = this.offsetY = 10 : i > e.width ? (10 == this.offsetX && (this.offsetY = 10), this.offsetX = 10) : s > e.height && (this.offsetX += 30, this.offsetY = 10), t.setPosition(this.offsetX, this.offsetY), this.offsetX += 30, this.offsetY += 30
    },
    toggleAllWin: function(t) {
        this.showAllButton = this.showAllButton || t, this.toggleAllWinMinimize()
    },
    setShowAllButtonDisabled: function(t) {
        this.showAllButton && this.showAllButton.setDisabled(t)
    },
    toggleAllWinMinimize: function() {
        this.setShowAllButtonDisabled(!0);
        var t = [],
            e = 0,
            i = function() {
                if (!(--e > 0)) {
                    var t = (new Date).getTime();
                    Ext.each(this.minimizedWin, function(e, i) {
                        e._lastAccess = t + i
                    }), this.orderWindows(), this.setShowAllButtonDisabled(!1)
                }
            };
        Ext.each(this.accessList, function(e) {
            e.isVisible() && (!1 === e.toggleMinimizable ? e.close() : t.push(e))
        }, this), t.length ? (Ext.invoke(t, "minimize"), this.minimizedWin = t, this.setShowAllButtonDisabled(!1)) : this.minimizedWin.length ? Ext.each(this.minimizedWin, function(t) {
            e++, t.show(void 0, i, this)
        }, this) : this.setShowAllButtonDisabled(!1)
    },
    restoreWin: function(t) {
        var e = function() {
            this.allToggleing--, this.allToggleing <= 0 && (this.allToggleing = 0, SYNO.SDS.StatusNotifier.fireEvent("allwinrestored"))
        };
        t.el.origXY && (Ext.isIE ? (t.el.setXY([t.el.origXY[0], t.el.origXY[1]]), delete t.el.origXY, this.allToggleing++, e.defer(50, this)) : (this.allToggleing++, t.el.shift({
            x: t.el.origXY[0],
            y: t.el.origXY[1],
            easing: "easeOutStrong",
            duration: this.animDuration,
            scope: this,
            callback: function() {
                t.el.origShadowDisabled || t.el.enableShadow(!0), t.unmask(), delete t.el.origXY, e.apply(this)
            }
        })), t.childWinMgr && t.childWinMgr.each(this.restoreWin, this))
    },
    exposeWindow: function() {
        if (SYNO.SDS.UIFeatures.test("exposeWindow"))
            if (this.exposeMask) this.restoreTransform();
            else if (SYNO.SDS.DesktopMgr.show(SYNO.SDS.Desktop), !this.isRestoreTransform) {
            if (SYNO.SDS.WindowMgr.allHided) return SYNO.SDS.WindowMgr.toggleAllWin(), void SYNO.SDS.StatusNotifier.on("allwinrestored", this.exposeWindow, this, {
                single: !0
            });
            this.shownAppWins = [];
            var t = SYNO.SDS.TaskButtons.getAllAppWins();
            if (0 !== t.length) {
                Ext.each(t, function(t) {
                    if (!t.isVisible()) {
                        if (this.isSkipExposeAppWindow(t)) return !0;
                        t.show(!1), this.shownAppWins.push(t)
                    }
                }, this), this.hiddenNonAppWins = [], Ext.each(this.accessList, function(t) {
                    t.isVisible() && !t.taskButton && (t.hide(!1), this.hiddenNonAppWins.push(t))
                }, this);
                var e = this.calWindowPosition(t),
                    i = e.xyValues;
                this.exposeMask = Ext.getBody().createChild({
                    tag: "div",
                    cls: "sds-expose-mask",
                    tabIndex: 0
                }), this.focusMask(), this.exposeMask.on("click", this.restoreTransform, this);
                var s = 0;
                Ext.each(t, function(t) {
                    t.isVisible() && (t.el._origPos = {
                        x: t.el.getLeft(!0),
                        y: t.el.getTop(!0)
                    }, t.el._toWin = i[s], this.transformWindow(t, e.noWin), s++)
                }, this), this.exposeMask.setStyle({
                    opacity: "0.6",
                    "z-index": 1e3
                }), SYNO.SDS.StatusNotifier.fireEvent("allwinexpose")
            }
        }
    },
    focusMask: function() {
        this.exposeMask.focus()
    },
    transformWindow: function(t, e) {
        if (!t) return !1;
        var i = t.el;
        i.disableShadow();
        var s = i._toWin;
        if (i._exposeMask = i.createChild({
                tag: "div",
                cls: "sds-expose-win-mask"
            }), t.focusEl.on("focus", this.focusMask, this), !0 === e) i.addClass("sds-expose-win-hidden");
        else {
            var n = i.getSize(),
                o = s.w / n.width;
            n.height * o > s.h && (o = s.h / n.height), o = Math.min(o, 1).toFixed(2);
            var r = s.x - i._origPos.x,
                a = s.y - i._origPos.y;
            i.addClass("sds-expose-win-transform"), i.setStyle("-webkit-transform", String.format("translate3d({1}px, {2}px, 0) scale3d({0}, {0}, 1)", o, r, a)), i.setStyle("-moz-transform", String.format("translate({1}px, {2}px) scale({0})", o, r, a)), i.setStyle("-o-transform", String.format("translate({1}px, {2}px) scale({0})", o, r, a)), i.setStyle("transform", String.format("translate({1}px, {2}px) scale({0})", o, r, a))
        }
        return t._deferTaskId = this.afterTransformWindow.defer(!0 === e ? 0 : this.exposeTransformDelayTime, this, [t, e]), t
    },
    afterTransformWindow: function(t, e) {
        if (!t) return !1;
        var i = t.el,
            s = i._toWin;
        if (Ext.isEmpty(i.dom)) return !1;
        var n = i._exposeMask;
        if (t.mon(n, "mousedown", function(t) {
                t.stopEvent()
            }, this), t.mon(n, "click", this.onWinMaskClick, this, {
                win: t
            }), t.mon(n, "mouseenter", function(t) {
                var e = t.getTarget();
                Ext.fly(e).addClass("sds-expose-win-over")
            }, this), t.mon(n, "mouseleave", function(t) {
                var e = t.getTarget();
                Ext.fly(e).removeClass("sds-expose-win-over")
            }, this), i.iconBadge = new SYNO.SDS.IconBadge, t.jsConfig && t.getTitle() && t.jsConfig.icon) {
            var o = t.jsConfig.jsBaseURL + "/" + (t.jsConfig.icon || t.jsConfig.icon_16);
            i.iconBadge.setIconText(SYNO.SDS.UIFeatures.IconSizeManager.getIconPath(o, "Header"), SYNO.SDS.UIString.GetLocalizedString(t.getTitle(), t.jsConfig.jsID))
        } else i.iconBadge.setIconText("", t.title || "");
        i.iconBadge.setXY(s.x, s.y - this.exposeIconHeight + this.exposeIconShift), t.mon(i.iconBadge.el, "click", this.onWinMaskClick, this, {
            win: t
        })
    },
    onWinMaskClick: function(t, e, i) {
        return this.restoreTransform(),
            function() {
                i.win.show()
            }.defer(this.exposeRestoreDelayTime, this), t.stopEvent(), !1
    },
    restoreTransform: function() {
        this.isRestoreTransform || (this.isRestoreTransform = !0, this.exposeMask && this.exposeMask.setStyle("opacity", "0"), Ext.each(this.accessList, function(t) {
            var e = t.el;
            if (t.focusEl.un("focus", this.focusMask, this), t._deferTaskId && (window.clearTimeout(t._deferTaskId), t._deferTask = null), e._origPos) {
                e.iconBadge && (e.iconBadge.el.hide(), e.iconBadge.el.remove(), e.iconBadge = null), e._exposeMask && (e._exposeMask.remove(), delete e._exposeMask, e._exposeMask = null), e.hasClass("sds-expose-win-hidden") ? e.removeClass("sds-expose-win-hidden") : (e.addClass("sds-expose-win-transform-restore"), e.setStyle("-webkit-transform", ""), e.setStyle("-moz-transform", ""), e.setStyle("-o-transform", ""), e.setStyle("transform", ""));
                (function() {
                    e.removeClass("sds-expose-win-transform"), e.removeClass("sds-expose-win-transform-restore"), e.enableShadow(!0)
                }).defer(this.exposeRestoreDelayTime, this)
            }
        }, this), Ext.each(this.hiddenNonAppWins, function(t) {
            t.isSkipUnexpose && t.isSkipUnexpose() || t.show(!1)
        }, this), Ext.each(this.shownAppWins, function(t) {
            t.hide(!1), t.minimize()
        }, this), function() {
            this.exposeMask && (this.exposeMask.un("click", this.restoreTransform, this), this.exposeMask.remove(), this.exposeMask = null), SYNO.SDS.StatusNotifier.fireEvent("allwinunexpose"), this.isRestoreTransform = !1
        }.defer(this.exposeRestoreDelayTime, this))
    },
    calWindowPosition: function(t) {
        var e = 0;
        Ext.each(t, function(t) {
            t.isVisible() && e++
        });
        var i = SYNO.SDS.Desktop.getEl().getSize(),
            s = i.width,
            n = i.height,
            o = 0,
            r = 0,
            a = this.exposeIconHeight,
            l = 1;
        e < 3 ? (o = 1 === e ? s - 100 : (s - 150) / 2, r = n - 100 - a) : (o = (s - 200) / 3, r = (n - 50 * ((l = Math.ceil(e / 3)) + 1) - l * a) / l), o = Math.round(o), r = Math.round(r);
        for (var c = {}, u = [], d = 0; d < e; ++d) {
            var h, p = d % 3 + 1,
                S = Math.max(Math.ceil((d + 1) / 3), 1),
                f = 0;
            f = e < 3 ? 50 + a : S * (50 + a) + (S - 1) * r, h = (p - 1) * o + 50 * p, u[d] = {
                x: h,
                y: f,
                w: o,
                h: r
            }
        }
        return c.xyValues = u, (o < 80 || r < 80 || e > 9) && (c.noWin = !0), c
    },
    isSkipExposeAppWindow: function(t) {
        return !(!t.isSkipExpose || !0 !== t.isSkipExpose()) || !!(SYNO.SDS.AudioStation && SYNO.SDS.AudioStation.MainWindow && t instanceof SYNO.SDS.AudioStation.MainWindow && !0 === t.gIsOnMiniPlayerMode)
    }
}), Ext.define("SYNO.API.InfoObject", {
    extend: "Ext.util.Observable",
    local: "info_local",
    constructor: function() {
        this.callParent(arguments), this._session = {}, this._define = {}, this._knownAPI = {}
    },
    check: function(t) {
        var e;
        if (!Ext.isObject(t)) throw "Error! appwindow is incorrect!";
        if (Ext.isFunction(t.findAppWindow) && (e = t.findAppWindow(), Ext.isObject(e) && Ext.isObject(e.openConfig) && Ext.isFunction(e.hasOpenConfig) && Ext.isFunction(e.getOpenConfig) && Ext.isFunction(e.setOpenConfig))) return e
    },
    getInstName: function(t) {
        var e = this.local,
            i = this.check(t);
        return Ext.isObject(i) && SYNO.SDS.Utils.CMS.IsAllowRelay(i) && i.hasOpenConfig("cms_id") && (e = "cms_ds_" + i.getOpenConfig("cms_id")), e
    },
    getInstNameById: function(t) {
        var e = this.local;
        return Ext.isNumber(t) && 0 <= t && (e = "cms_ds_" + t), e
    },
    checkInst: function(t, e, i, s, n) {
        return t !== this.local && (Ext.isObject(s) && Ext.isObject(i) ? (this.handleResponse(e, i, s, n), !1) : !(t in this._define && t in this._session && !0 !== i) || (this.handleResponse({
            cms_id: 0
        }, void 0, void 0, n), !1))
    },
    updateInstById: function(t, e, i) {
        var s, n, o;
        Ext.isObject(t) && (t = (n = t).cms_id, s = this.getInstNameById(n.cms_id), o = Ext.copyTo({}, n, "callback,args,scope")), !1 !== this.checkInst(s, {
            cms_id: t
        }, e, i, o) && (SYNO.API.Request({
            api: "SYNO.CMS.DS",
            version: 1,
            method: "relay",
            timeout: 3e4,
            params: {
                id: t,
                timeout: 30,
                webapi: {
                    api: "SYNO.API.Info",
                    version: 1,
                    method: "query"
                }
            },
            appOpt: o,
            cms_id: t,
            callback: function(t, e, i, n) {
                this._knownAPI[s] = !0 !== t ? void 0 : e
            },
            scope: this
        }), SYNO.API.Request({
            api: "SYNO.CMS.DS",
            version: 1,
            method: "relay",
            timeout: 3e4,
            params: {
                id: t,
                timeout: 30,
                webapi: {
                    api: "SYNO.Entry.Request",
                    version: 1,
                    method: "request",
                    compound: [{
                        api: "SYNO.Core.System",
                        version: 1,
                        method: "info",
                        type: "define"
                    }, {
                        api: "SYNO.Core.System",
                        version: 1,
                        method: "info",
                        type: "session"
                    }]
                }
            },
            appOpt: o,
            cms_id: t,
            callback: this.onUpdateInst,
            scope: this
        }))
    },
    updateInst: function(t, e, i) {
        var s = this.check(t),
            n = this.getInstName(t);
        !1 !== this.checkInst(n, {
            appWindow: t
        }, e, i) && (s.sendWebAPI({
            api: "SYNO.API.Info",
            version: 1,
            method: "query",
            callback: function(t, e, i, s) {
                this._knownAPI[n] = !0 !== t ? void 0 : e
            },
            scope: this
        }), this._knownAPI.hasOwnProperty(n) && Ext.isEmpty(this._knownAPI[n]) || s.sendWebAPI({
            compound: {
                stopwhenerror: !1,
                params: [{
                    api: "SYNO.Core.System",
                    version: 1,
                    method: "info",
                    params: {
                        type: "define"
                    }
                }, {
                    api: "SYNO.Core.System",
                    version: 1,
                    method: "info",
                    params: {
                        type: "session"
                    }
                }]
            },
            callback: this.onUpdateInst,
            scope: this
        }))
    },
    checkUpdateResponse: function(t, e, i, s) {
        var n;
        return n = Ext.isNumber(s.cms_id) ? this.getInstNameById(s.cms_id) : this.getInstName(s.appWindow), t ? n !== this.local && (2 !== e.result.length ? (SYNO.Debug.error("Incorrect response:" + Ext.encode(e.result)), !1) : !1 !== e.result[0].success && !1 !== e.result[1].success || (delete this._session[n], delete this._define[n], !1)) : (SYNO.Debug.error("Update session and define fail"), !1)
    },
    onUpdateInst: function(t, e, i, s) {
        this.checkUpdateResponse(t, e, i, s) ? this.handleResponse(s, e.result[0].data, e.result[1].data, s.appOpt) : this.handleResponse({
            cms_id: 0
        }, void 0, void 0, s.appOpt)
    },
    handleResponse: function(t, e, i, s) {
        var n;
        (n = Ext.isNumber(t.cms_id) ? this.getInstNameById(t.cms_id) : this.getInstName(t.appWindow)) !== this.local && (this._define[n] = Ext.apply({}, e), this._session[n] = Ext.apply({}, i)), Ext.isObject(s) && Ext.isFunction(s.callback) && (n in this._knownAPI ? s.callback.apply(s.scope || this, s.args) : s.callback.defer(1e3, s.scope || this, s.args))
    },
    removeById: function(t) {
        var e = this.getInstNameById(t);
        e !== this.local && (delete this._define[e], delete this._session[e], delete this._knownAPI[e])
    },
    getDefine: function(t, e, i) {
        var s = this.getInstName(t);
        return s === this.local ? _D(e, i) : Ext.isEmpty(this._session[s]) ? (this.updateInst(t), void SYNO.Debug.error("Please update first")) : e in this._define[s] ? this._define[s][e] : Ext.isString(i) ? i : ""
    },
    getSession: function(t, e) {
        var i = this.getInstName(t);
        if (i === this.local) return _S(e);
        switch (e) {
            case "lang":
            case "isMobile":
            case "demo_mode":
            case "SynoToken":
                return _S(e);
            default:
                return Ext.isEmpty(this._session[i]) ? (this.updateInst(t), void SYNO.Debug.error("[Info]Please update first")) : this._session[i][e]
        }
    },
    getKnownAPI: function(t, e, i) {
        var s = this.getInstName(t);
        return s === this.local ? SYNO.API.GetKnownAPI(e, i) : Ext.isEmpty(this._knownAPI[s]) || Ext.isEmpty(this._knownAPI[s][e]) ? (this.updateInst(t), void SYNO.Debug.warn("[Info]Please update first")) : this._knownAPI[s][e]
    }
}), SYNO.API._InfoInstance = null, SYNO.API._Info = function() {
    function t() {
        return _classCallCheck(this, t), Ext.isEmpty(SYNO.API._InfoInstance) && (SYNO.API._InfoInstance = new SYNO.API.InfoObject), this
    }
    return _createClass(t, [{
        key: "GetSession",
        value: function(t, e) {
            return SYNO.API._InfoInstance.getSession(t, e)
        }
    }, {
        key: "GetDefine",
        value: function(t, e, i) {
            return SYNO.API._InfoInstance.getDefine(t, e, i)
        }
    }, {
        key: "GetKnownAPI",
        value: function(t, e, i) {
            return SYNO.API._InfoInstance.getKnownAPI(t, e, i)
        }
    }, {
        key: "Update",
        value: function(t, e, i) {
            return SYNO.API.Info.Instance.updateInst(t, e, i)
        }
    }, {
        key: "UpdateById",
        value: function(t) {
            return SYNO.API._InfoInstance.updateInstById(t)
        }
    }, {
        key: "RemoveById",
        value: function(t) {
            return SYNO.API._InfoInstance.removeById(t)
        }
    }, {
        key: "Instance",
        get: function() {
            return SYNO.API._InfoInstance
        }
    }]), t
}(), SYNO.API.Info = new SYNO.API._Info, Ext.namespace("SYNO.API"), SYNO.API.EncodeFlatParams = function(t) {
    var e = {};
    if (!t) return e;
    var i = function t(e, i, s) {
        for (var n in e)
            if (e.hasOwnProperty(n)) {
                var o = e[n],
                    r = i ? i + "|" + n : n;
                Ext.isFunction(o) || (Ext.isObject(o) ? t(e[n], r, s) : s[r] = o)
            }
    };
    if (!Ext.isArray(t)) return i(t, void 0, e), e;
    for (var s = 0; s < (void 0).length; s++)(void 0)[s].api && (void 0)[s].method ? i((void 0)[s], (void 0)[s].api + "|" + (void 0)[s].method, e) : i(t, void 0, e);
    return e
}, SYNO.API.DecodeFlatParams = function(t) {
    var e = {},
        i = function t(e, i, s) {
            var n, o = e.indexOf("|");
            0 < o ? (n = e.substring(0, o), Ext.isObject(s[n]) || (s[n] = {}), t(e.substring(o + 1), i, s[n])) : s[e] = i
        };
    for (var s in t) Ext.isObject(t[s]) ? e[s] = t[s] : i(s, t[s], e);
    return e
}, SYNO.API.EncodeParams = function(t) {
    var e = {};
    for (var i in t) t.hasOwnProperty(i) && (e[i] = Ext.encode(t[i]));
    return e
}, SYNO.API.DecodeParams = function(t) {
    var e = {};
    for (var i in t)
        if (t.hasOwnProperty(i)) try {
            e[i] = Ext.decode(t[i])
        } catch (s) {
            e[i] = SYNO.Util.copy(t[i])
        }
    return e
}, Ext.namespace("SYNO.API"), SYNO.API.GetBaseURL = function(t, e, i) {
    var s = t.appWindow;
    return SYNO.ux.Utils.checkApiObjValid(t) && SYNO.SDS.Utils.CMS.IsAllowRelay(s) && s.hasOpenConfig("cms_id") ? SYNO.API.Manager.getBaseURL({
        api: "SYNO.CMS.DS",
        version: 1,
        method: "relay",
        params: {
            id: s.getOpenConfig("cms_id"),
            timeout: s.getOpenConfig("cms_timeout") || 120,
            webapi: Ext.apply({
                api: t.api,
                version: t.version,
                method: t.method
            }, t.params)
        }
    }, e, i) : SYNO.API.Manager.getBaseURL(t, e, i)
}, SYNO.API.EncodeURL = function(t) {
    return t = SYNO.API.EncodeParams(t), Ext.urlEncode.apply(this, arguments)
}, Ext.namespace("SYNO.API.Util"), SYNO.API.Util.GetReqByAPI = function(t, e, i, s) {
    var n, o, r;
    if (Ext.isObject(t))
        if (n = t.compound, Ext.isObject(n)) {
            if (!Ext.isArray(n.params)) return;
            o = n.params;
            for (var a = 0; a < o.length; a++)
                if (e === (r = o[a]).api && i === r.method) return s ? Ext.isObject(r.params) && Ext.isDefined(r.params[s]) ? r.params[s] : r[s] : r
        } else if (Ext.isObject(t.params)) return s ? t.params[s] : t.params
}, SYNO.API.Util.GetReqByIndex = function(t, e, i) {
    var s, n;
    if (Ext.isObject(t)) {
        if (s = t.compound, Ext.isObject(s)) {
            if (!Ext.isArray(s.params)) return;
            if (n = s.params, !Ext.isObject(n[e])) return;
            return n = n[e], i ? Ext.isObject(n.params) && Ext.isDefined(n.params[i]) ? n.params[i] : n[i] : n
        }
        return Ext.isObject(t.params) ? i ? t.params[i] : t.params : void 0
    }
}, Ext.namespace("SYNO.API"), Ext.define("SYNO.API.QueryAPI", {
    singleton: !0,
    IsQuerying: !1,
    QueryAPIInfo: function() {
        var t = this;
        return t.IsQuerying && t.promise ? t.promise : (SYNO.API.Manager || (SYNO.API.Manager = new SYNO.API._Manager), SYNO.API.currentManager || (SYNO.API.currentManager = SYNO.API.Manager, SYNO.API.currentManager.isDeprecated = !0), t.promise = new Promise(function(e, i) {
            t.IsQuerying = !0, SYNO.API.Manager.queryAPI("all", function(s) {
                s ? e() : i(), t.IsQuerying = !1
            })
        }), t.promise)
    }
}), SYNO.API.getErrorString = function(t) {
    var e, i = 100;
    return Ext.isNumber(t) ? i = t : Ext.isObject(t) && (e = SYNO.API.Response.GetFirstError(t), i = Ext.isNumber(e.code) ? e.code : 100), i <= 119 ? SYNO.API.Errors.common[i] : Ext.isString(SYNO.API.Errors.core[i]) ? SYNO.API.Errors.core[i] : _T("common", "error_system")
}, SYNO.API.CheckSpecialError = function(t, e, i) {
    var s;
    return "SYNO.DSM.Share" === i.api && ("delete" === i.method && 404 === e.code ? s = _T("error", "delete_default_share") : "edit" === i.method && 406 === e.code && (s = _T("error", "share_mounted_rename"))), s
}, SYNO.API.CheckResponse = function(t, e, i, s) {
    var n, o;
    if (t && e && !0 === e.has_fail && "array" === Ext.type(e.result)) return e.result.forEach(function(t) {
        Ext.isDefined(t.success) && !1 === t.success && Ext.isDefined(t.error) && "object" === Ext.type(t.error) && (105 === t.error.code || 107 === t.error.code ? SYNO.SDS.Utils.Logout.action(!0, SYNO.API.Errors.common[t.error.code], !0, !0) : 106 === t.error.code && SYNO.SDS.Utils.Logout.action(!0, SYNO.API.Errors.common[t.error.code], !0, !1))
    }), !0;
    if (t) return !0;
    if (Ext.isEmpty(e) || 0 === e.status) return !1;
    try {
        o = (n = Ext.isDefined(e.status) ? 0 : e.code || 100) < SYNO.API.Errors.minCustomeError ? SYNO.API.Errors.common[n] : SYNO.API.CheckSpecialError(t, e, i) || SYNO.API.Errors.core[n]
    } catch (t) {} finally {
        o || (n = 100, o = SYNO.API.Errors.common[n])
    }
    return s && Ext.isFunction(s.getResponseHeader) && !Ext.isEmpty(s.getResponseHeader("X-SYNO-SOURCE-ID")) || (105 === n || 107 === n ? SYNO.SDS.Utils.Logout.action(!0, o, !0, !0) : 106 === n && SYNO.SDS.Utils.Logout.action(!0, o, !0, !1)), o
}, SYNO.API.CheckRelayResponse = function(t, e, i, s, n) {
    var o, r = !1,
        a = Ext.getClassByName("SYNO.SDS.AppWindow");
    if (Ext.isEmpty(e) || Ext.isObject(n) && 0 === n.status) return r;
    if (!SYNO.SDS.Utils.CMS.IsAllowRelay(s.appWindow) || Ext.isEmpty(a)) return r;
    if (!((o = s.appWindow.findAppWindow()) instanceof a) || Ext.isEmpty(o.appInstance)) return r;
    if (!Ext.isObject(s.params)) return r;
    if ("SYNO.API.Info" === s.params.api) r = !0;
    else if ('"SYNO.CMS.DS"' !== s.params.api || '"relay"' !== s.params.method) return r;
    return !0 === r || (Ext.isObject(n) && Ext.isEmpty(n.getResponseHeader("X-SYNO-SOURCE-ID")) ? !Ext.isNumber(e.code) || 414 !== e.code && 406 !== e.code && 401 !== e.code && 423 !== e.code ? Ext.isObject(n) && n.status >= 400 && n.status < 600 && (r = !0) : r = !0 : Ext.isObject(s.userInfo.params) && Ext.isArray(s.userInfo.params.compound) ? Ext.each(e.result, function(t) {
        if (Ext.isObject(t.error) && t.error.code >= 105 && t.error.code <= 107) return r = !0, !1
    }, this) : Ext.isNumber(e.code) ? e.code >= 105 && e.code <= 107 && (r = !0) : Ext.isObject(n) && n.status >= 400 && n.status < 600 && (r = !0)), !0 === r && o.getMsgBox().alert(_T("error", "error_error"), _T("cms", "relaunch_app"), function() {
        o.close()
    }), r
}, SYNO.API._Manager = Ext.extend(Ext.util.Observable, {
    isDeprecated: !1,
    baseURL: "webapi",
    constructor: function() {
        SYNO.API._Manager.superclass.constructor.apply(this, arguments), this.jsDebug = Ext.urlDecode(location.search.substr(1)).jsDebug, this.knownAPI = {
            "SYNO.API.Info": {
                path: "query.cgi",
                minVersion: 1,
                maxVersion: 1
            }
        }
    },
    queryAPI: function(t, e, i, s) {
        var n = [];
        Ext.isArray(t) || (t = [t]), Ext.each(t, function(t) {
            this.knownAPI.hasOwnProperty(t) || n.push(t)
        }, this), this.requestAjaxAPI("SYNO.API.Info", "query", 1, {
            async: !Ext.isBoolean(s) || s
        }, {
            query: n.join(",")
        }, Ext.createDelegate(this.onQueryAPI, this, [e, i], !0))
    },
    onQueryAPI: function(t, e, i, s, n, o) {
        t && (Ext.isObject(i) && "all" === i.query ? this.knownAPI = Ext.apply({}, e) : Ext.apply(this.knownAPI, e)), n && n.call(o, t, e, i, s)
    },
    getKnownAPI: function(t, e) {
        var i, s, n = this.knownAPI[t];
        return Ext.isDefined(this.jsDebug) && Ext.isObject(n) ? (i = n.path + "/", "SYNO.Entry.Request" === t && Ext.isObject(e) && Ext.isArray(e.compound) ? (s = [], Ext.each(e.compound, function(t) {
            Ext.isString(t.api) && s.push(t.api)
        }), i += s.join()) : i += t, Ext.apply({}, {
            path: i
        }, n)) : n
    },
    getBaseURL: function(t, e, i, s, n) {
        var o, r, a, l;
        if (Ext.isObject(t))
            if (s = e, n = i, (r = t).webapi && (r = r.webapi), Ext.isObject(r.compound)) {
                if (!Ext.isArray(r.compound.params)) return void SYNO.Debug.error("params must be array", r.compound.params);
                t = "SYNO.Entry.Request", e = "request", i = 1;
                for (var c = r.compound.params || [], u = [], d = 0; d < c.length; d++) u.push(Ext.apply({
                    api: c[d].api,
                    method: c[d].method,
                    version: c[d].version
                }, c[d].params));
                a = {
                    stop_when_error: !!Ext.isBoolean(r.compound.stopwhenerror) && r.compound.stopwhenerror,
                    mode: Ext.isString(r.compound.mode) ? r.compound.mode : "sequential",
                    compound: u
                }
            } else t = r.api, e = r.method, i = r.version, a = r.params;
        return (o = this.getKnownAPI(t, a)) ? (l = this.baseURL + "/" + o.path, Ext.isString(n) && !Ext.isEmpty(n) && (l += "/" + window.encodeURIComponent(n)), e && i ? (r = {
            api: t,
            method: e,
            version: i
        }, a && Ext.apply(r, "JSON" === o.requestFormat ? SYNO.API.EncodeParams(a) : a), Ext.urlAppend(l, Ext.urlEncode(r), s)) : l) : (SYNO.Debug.error("No Such API: " + t), void SYNO.API.QueryAPI.QueryAPIInfo())
    },
    requestAjaxAPI: function(t, e, i, s, n, o, r) {
        var a, l, c, u, d, h, p = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : "POST",
            S = SYNO.Util.copy(n),
            f = null;
        if (Ext.isObject(t) && ((l = t).webapi && (l = l.webapi), s = {}, Ext.apply(s, l), delete s.api, delete s.method, delete s.version, delete s.scope, delete s.callback, delete s.httpMethod, o = l.callback || t.callback, r = l.scope || t.scope, s.appWindow = t.appWindow, l.httpMethod && (p = l.httpMethod), Ext.isObject(l.compound) ? u = l.compound : (t = l.api, e = l.method, i = l.version, S = l.params)), s && s.compound && (u = s.compound), u) {
            if (!Ext.isArray(u.params)) return void SYNO.Debug.error("params must be array", u.params);
            t = "SYNO.Entry.Request", e = "request", i = 1;
            for (var m = u.params || [], g = [], _ = 0; _ < m.length; _++) g.push(Ext.apply({
                api: m[_].api,
                method: m[_].method,
                version: m[_].version
            }, m[_].params));
            S = {
                stop_when_error: !!Ext.isBoolean(u.stopwhenerror) && u.stopwhenerror,
                mode: Ext.isString(u.mode) ? u.mode : "sequential",
                compound: g
            }
        }
        if (!(a = Ext.isObject(s.appWindow) && "SYNO.API.Info" !== t ? SYNO.API.Info.GetKnownAPI(s.appWindow, t, S) : this.getKnownAPI(t, S))) return h = Ext.isObject(s.appWindow) && s.appWindow.IsAllowRelay(), SYNO.Debug.error("No Such API: " + t), d = {
            error: {
                code: 102
            }
        }, SYNO.API.QueryAPI.QueryAPIInfo(), h && SYNO.API.CheckRelayResponse(!1, d, S, s), void(Ext.isFunction(o) && o.call(r || window, !1, d, S, s));
        if ((i < a.minVersion || a.maxVersion < i) && SYNO.Debug.warn(String.format("WARN: API({0}) version ({1}) is higher then server ({2})", t, i, a.version)), Ext.isObject(S) || Ext.isEmpty(S)) {
            !Ext.isSecure && Ext.isArray(s.encryption) && (f = Ext.apply([], s.encryption)), delete s.encryption;
            var x, v = {
                    api: t,
                    method: e,
                    version: i
                },
                y = this.baseURL + "/" + a.path;
            if (s && s.url) {
                var w = s.url;
                (x = Ext.urlDecode(w.substr(w.indexOf("?") + 1))) && x.api && x.method && x.version && (delete x.api, delete x.method, delete x.version, delete x.SynoToken, v = x, y = s.url)
            }
            return s && Ext.isElement(s.form) && /multipart\/form-data/i.test(s.form.enctype) ? (y = SYNO.API.GetBaseURL(v), v = {}) : Ext.isObject(s) && !0 === s.html5upload && (y = SYNO.API.GetBaseURL(Ext.apply({
                params: S
            }, v)), v = {}), s.method = p, c = Ext.apply(s || {}, {
                url: y,
                params: Ext.apply({}, v, "JSON" === a.requestFormat ? SYNO.API.EncodeParams(S) : S),
                callback: this.onRequestAPI.bind(this),
                userInfo: {
                    params: S,
                    cb: o,
                    scope: r
                }
            }), Ext.isEmpty(f) ? this.sendRequest(c) : this.requestAjaxAPI("SYNO.API.Encryption", "getinfo", 1, {
                appWindow: c.appWindow || void 0,
                reqObj: c,
                reqEnc: f
            }, {
                format: "module"
            }, this.onEncryptRequestAPI, this)
        }
        SYNO.Debug.error("params must be object, ", S)
    },
    onEncryptRequestAPI: function(t, e, i, s) {
        var n, o, r, a = s.reqObj,
            l = s.reqEnc,
            c = function(t) {
                for (var e in t)
                    if (t.hasOwnProperty(e)) return !1;
                return !0
            };
        if (!t) return Ext.Ajax.request(a);
        if (SYNO.Encryption.CipherKey = e.cipherkey, SYNO.Encryption.RSAModulus = e.public_key, SYNO.Encryption.CipherToken = e.ciphertoken, SYNO.Encryption.TimeBias = e.server_time - Math.floor(+new Date / 1e3), Ext.isEmpty(a.params.compound)) {
            for (n = SYNO.Encryption.EncryptParam(Ext.copyTo({}, a.params, l)), o = 0; o < l.length; o++) delete a.params[l[o]];
            return a.params = Ext.apply(a.params, n), this.sendRequest(a)
        }
        var u = Ext.apply({}, a.userInfo.params),
            d = this,
            h = 5;
        (Ext.isIE6 || Ext.isIE7 || Ext.isIE8) && (h = 1), o = 0;
        ! function t() {
            for (; o < u.compound.length; o++) {
                var e, i = Ext.apply({}, u.compound[o], u.compound[o].params);
                for (n = {}, e = SYNO.API.EncodeParams(Ext.copyTo({}, i, l)), c(e) || (n = SYNO.Encryption.EncryptParam(e)), r = 0; r < l.length; r++) delete i[l[r]];
                if (u.compound[o] = Ext.apply(i, n), o + 1 === u.compound.length) return Ext.apply(a.params, SYNO.API.EncodeParams(u)), void d.sendRequest(a);
                if (o % h == 0) return o++, void window.setTimeout(t, 80)
            }
        }()
    },
    sendRequest: function(t) {
        var e, i, s, n = t.appWindow,
            o = this.getKnownAPI("SYNO.CMS.DS");
        if (Ext.isObject(n) && n.findAppWindow && (n = n.findAppWindow()), !Ext.isEmpty(o) && SYNO.SDS.Utils.CMS.IsAllowRelay(n) && n.hasOpenConfig("cms_id") && (i = n.getOpenConfig("cms_timeout") || 120, s = {
                api: "SYNO.CMS.DS",
                version: 1,
                method: "relay",
                id: n.getOpenConfig("cms_id"),
                timeout: i
            }, Ext.isElement(t.form) && /multipart\/form-data/i.test(t.form.enctype) ? (e = Ext.urlDecode(t.url.substr(t.url.indexOf("?") + 1)), s.webapi = Ext.encode(Ext.copyTo({}, e, "api,version,method")), e.SynoToken && (s.SynoToken = e.SynoToken), t.url = this.baseURL + "/" + o.path + "?" + Ext.urlEncode(s)) : (t.url = this.baseURL + "/" + o.path, s.webapi = Ext.apply({
                api: t.params.api,
                version: t.params.version,
                method: t.params.method
            }, t.userInfo.params), t.params = SYNO.API.EncodeParams(s)), t.timeout = t.timeout || 1e3 * (i + 10)), SYNO.Debug.isPerf) {
            t.headers || (t.headers = {}), t.headers["Cusotm-Perf-Id"] = Date.now();
            var r = this.generatePerfName(t);
            SYNO.Debug.mark(r)
        }
        return Ext.Ajax.request(t)
    },
    requestAPI: function(t, e, i, s, n, o) {
        return this.requestAjaxAPI(t, e, i, {}, s, n, o)
    },
    onRequestAPI: function(t, e, i) {
        var s, n = !1,
            o = i;
        if (e) {
            try {
                s = Ext.decode(i.responseText)
            } catch (t) {}
            if (!1 === SYNO.SDS.HandShake.CheckAPIResponse(t, i)) return;
            Ext.isObject(s) && (s.success ? (n = !0, o = s.data) : (n = !1, o = s.error))
        }
        if (SYNO.API.CheckResponse(n, o, t.userInfo.params, i), (!SYNO.SDS.Utils.CMS.IsAllowRelay(t.appWindow) || !SYNO.API.CheckRelayResponse(n, o, void 0, t, i)) && (t.userInfo.cb && t.userInfo.cb.call(t.userInfo.scope, n, o, t.userInfo.params, t), SYNO.Debug.isPerf)) {
            var r = this.generatePerfName(t);
            SYNO.Debug.measure(r)
        }
    },
    generatePerfName: function(t) {
        return (t.compound && t.compound.params || [t.params]).map(function(t) {
            return "[API] " + t.api + " :" + t.method
        }).join("\n") + " - " + t.headers["Cusotm-Perf-Id"]
    }
}), SYNO.API.EscapeStr = function(t) {
    return t ? t.replace(/[\\]/g, "\\\\").replace(/[,]/g, "\\,") : ""
}, SYNO.API.Request = function(t) {
    return SYNO.API.Manager.requestAjaxAPI(t)
}, SYNO.API.RequestPromise = function(t) {
    return new Promise(function(e, i) {
        t.callback = function(t, s, n, o) {
            t ? e(s) : i(s)
        }, SYNO.API.Request(t)
    }.bind(this))
}, SYNO.API.GetKnownAPI = function(t, e) {
    return SYNO.API.Manager.getKnownAPI(t, e)
}, Ext.namespace("SYNO.API"), SYNO.API._Resonse = function() {
    function t() {
        _classCallCheck(this, t)
    }
    return _createClass(t, [{
        key: "GetValByAPI",
        value: function(t, e, i, s) {
            if (Ext.isObject(t)) {
                if (Ext.isArray(t.result)) {
                    for (var n = t.result, o = 0; o < n.length; o++)
                        if (e === n[o].api && i === n[o].method) {
                            var r = n[o].data || n[o].error;
                            if (!r) return;
                            return s ? r[s] : r
                        } return
                }
                return s ? t[s] : t
            }
        }
    }, {
        key: "GetValByIndex",
        value: function(t, e, i) {
            var s;
            if (Ext.isObject(t)) {
                if (s = t.result, Ext.isArray(s)) {
                    if (!Ext.isObject(s[e])) return;
                    var n = s[e].data || s[e].error;
                    if (!n) return;
                    return i ? n[i] : n
                }
                return i ? t[i] : t
            }
        }
    }, {
        key: "GetFirstError",
        value: function(t) {
            var e;
            if (Ext.isObject(t)) {
                if (Ext.isBoolean(t.has_fail) && t.has_fail && Ext.isArray(t.result)) {
                    e = t.result;
                    for (var i = 0; i < e.length; i++)
                        if (Ext.isObject(e[i]) && !e[i].success) return e[i].error
                }
                return t
            }
        }
    }, {
        key: "GetFirstErrorIndex",
        value: function(t) {
            var e;
            if (Ext.isObject(t)) {
                if (Ext.isBoolean(t.has_fail) && t.has_fail && Ext.isArray(t.result)) {
                    e = t.result;
                    for (var i = 0; i < e.length; i++)
                        if (Ext.isObject(e[i]) && !e[i].success) return i
                }
                return 0
            }
        }
    }]), t
}(), SYNO.API.Response = new SYNO.API._Resonse, Ext.namespace("SYNO.API.Request");
var LOW_LEVEL_POLLING_INTERVAL_PENALTY = 2;

function inJsdom() {
    return navigator.userAgent.includes("Node.js") || navigator.userAgent.includes("jsdom")
}
SYNO.API.Request.PollingObject = Ext.extend(Ext.util.Observable, {
    api: "SYNO.Entry.Request.Polling",
    version: 1,
    local: "polling_local_instance",
    queue: null,
    pool: null,
    reg: null,
    pollingId: null,
    jsDebug: void 0,
    constructor: function() {
        SYNO.API.Request.PollingObject.superclass.constructor.apply(this, arguments), this.queue = {}, this.pool = {}, this.reg = {}, this.jsDebug = Ext.urlDecode(location.search.substr(1)).jsDebug
    },
    getInterval: function(t, e) {
        var i, s, n = 0;
        if (Ext.isNumber(t.firstRunTime) && (n = parseInt((new Date).getTime() / 1e3, 10) - t.firstRunTime), Ext.isNumber(e)) i = e;
        else if (Ext.isFunction(e)) i = e.call(t.scope || this, n);
        else if (Ext.isArray(e))
            for (s = 0; s < e.length && !(e[s].time > n); ++s) i = e[s].interval;
        return !!Ext.isNumber(i) && (i < 1 && (i = 1), SYNO.SDS.Utils.isLowLevelModel() && (i *= LOW_LEVEL_POLLING_INTERVAL_PENALTY), i)
    },
    addToQueue: function(t, e) {
        var i, s = this.reg[t];
        return !Ext.isEmpty(s) && (i = this.getInterval(s, e), Ext.isNumber(i) ? (this.queue[t] = i, !0) : (SYNO.Debug.error("[Polling]Register " + t + " interval is invalid"), !1))
    },
    addToPool: function(t, e, i) {
        var s = this.getInstanceName(i);
        Ext.isEmpty(this.pool[s + t]) && (this.pool[s + t] = Ext.apply({
            register_id_list: [],
            auto_remove: !1,
            finish: !1
        }, e || {}))
    },
    addToRegister: function(t) {
        var e, i, s, n = Ext.id(void 0, "webapi_polling_register_id");
        if (!(Ext.isEmpty(t.task_id) && Ext.isEmpty(t.webapi) || !Ext.isFunction(t.status_callback)) && (Ext.isNumber(t.interval) || Ext.isFunction(t.interval) || Ext.isArray(t.interval))) {
            if (Ext.isEmpty(t.webapi)) {
                if (e = this.getTask(t.task_id, t.appWindow), Ext.isEmpty(e)) return;
                e.register_id_list = e.register_id_list.concat(n)
            }
            return i = parseInt((new Date).getTime() / 1e3, 10), s = t.immediate ? i : i + this.getInterval(t, t.interval), this.reg[n] = Ext.apply({
                firstRunTime: s
            }, t), n
        }
    },
    getTask: function(t, e) {
        var i = this.getInstanceName(e);
        if (!Ext.isEmpty(t)) return this.pool[i + t]
    },
    updateTask: function(t, e, i) {
        var s = this.getTask(t, i) || {
            register_id_list: []
        };
        Ext.copyTo(s, e, "auto_remove,finish")
    },
    removeTask: function(t, e) {
        var i = this.getTask(t, e),
            s = this.getInstanceName(e);
        return !Ext.isEmpty(i) && (Ext.isEmpty(i.register_id_list) || !Ext.isArray(i.register_id_list) ? (delete this.pool[s + t], !0) : (Ext.each(i.register_id_list, function(t) {
            delete this.queue[t], delete this.reg[t]
        }, this), delete this.pool[s + t], !0))
    },
    removeRegister: function(t) {
        var e, i;
        if (Ext.isEmpty(t) || Ext.isEmpty(this.reg[t])) return SYNO.Debug.error("[Polling]No such register id"), !1;
        if (i = this.reg[t], Ext.isEmpty(i.webapi)) {
            if (e = this.getTask(i.task_id, i.appWindow), Ext.isEmpty(e)) return SYNO.Debug.error("[Polling]No such task"), !1;
            e.register_id_list.remove(t)
        }
        return i.status_callback = null, delete this.reg[t], !0
    },
    convertToTaskUser: function(t) {
        var e;
        return Ext.isEmpty(t) ? e = _S("user") : "admin" == t ? e = "@administrators" : "everyone" == t && (e = "@users"), e
    },
    notifyTaskStatus: function(t, e, i, s) {
        var n, o;
        n = this.getTask(t, s.app), Ext.isEmpty(n) || Ext.each(n.register_id_list, function(n) {
            if (o = this.reg[n], !Ext.isEmpty(o) && Ext.isFunction(o.status_callback)) try {
                o.status_callback.call(o.scope || this, t, e, i, s)
            } catch (t) {
                SYNO.Debug.error(t)
            }
        }, this)
    },
    notifyWebAPIStatus: function(t, e, i, s, n) {
        var o = this.reg[t];
        if (!Ext.isEmpty(o))
            if (Ext.isDefined(this.jsDebug)) o.status_callback.call(o.scope || this, e, i, s, n);
            else try {
                o.status_callback.call(o.scope || this, e, i, s, n)
            } catch (t) {
                SYNO.Debug.error(t)
            }
    },
    beginPolling: function(t) {
        var e, i, s, n, o = !1,
            r = {};
        for (i in "halt" === t && delete this.pollingHalt, this.queue)
            if (this.queue.hasOwnProperty(i)) {
                if (e = this.reg[i], Ext.isEmpty(e)) {
                    delete this.queue[i];
                    continue
                }
                if (!0 === this.pollingHalt && !0 !== e.preventHalt) continue;
                if (this.queue[i]--, this.queue[i] > 0) continue;
                if (delete this.queue[i], !Ext.isFunction(e.status_callback)) continue;
                if ((s = e.appWindow || !1) && !0 === s.isDestroyed && !0 !== s.keepPolling) {
                    this.removeRegister(i);
                    continue
                }
                if (n = this.getInstanceName(s), Ext.isEmpty(r[n]) && (r[n] = {
                        task_id_list: [],
                        webapi: [],
                        reg: [],
                        opts: [],
                        app: s
                    }), !Ext.isEmpty(e.webapi)) {
                    o = !0, r[n].webapi.push(e.webapi), r[n].reg.push(i), r[n].opts.push(e.webapi);
                    continue
                }
                if (Ext.isEmpty(this.getTask(e.task_id, e.appWindow))) continue;
                o = !0, r[n].task_id_list.indexOf(e.task_id) < 0 && (r[n].task_id_list = r[n].task_id_list.concat(e.task_id))
            } if (this.endPolling(), !1 !== o)
            for (n in r) r.hasOwnProperty(n) && (Ext.isEmpty(r[n].task_id_list) || (r[n].webapi.push({
                api: this.api,
                version: this.version,
                method: "status",
                params: {
                    task_id_list: r[n].task_id_list
                }
            }), r[n].reg.push("TASK"), r[n].opts.push({
                app: r[n].app,
                task_id_list: r[n].task_id_list
            })), this.reqId = SYNO.API.Request({
                compound: {
                    stop_when_error: !1,
                    mode: "parallel",
                    params: r[n].webapi
                },
                appWindow: r[n].app,
                callback: this.pollingCompoundCallack,
                reg_ref: r[n].reg,
                opts_ref: r[n].opts,
                timeout: 6e6,
                scope: this
            }));
        else this.pollingId = this.beginPolling.defer(1e3, this)
    },
    endPolling: function(t) {
        "halt" !== t ? (window.clearTimeout(this.pollingId), this.pollingId = null, Ext.isEmpty(this.reqId) || (Ext.Ajax.abort(this.reqId), delete this.reqId)) : this.pollingHalt = !0
    },
    collectToQueue: function(t, e) {
        var i, s, n, o, r = Ext.isArray(t) ? t : [],
            a = function(t) {
                Ext.each(t, function(t, e) {
                    s = this.reg[t], !Ext.isEmpty(s) && Ext.isFunction(s.status_callback) && this.addToQueue(t, s.interval)
                }, this)
            }; - 1 !== (o = r.indexOf("TASK")) && (i = e[o], r.splice(o, 1)), a.call(this, r), Ext.isObject(i) && Ext.isArray(i.task_id_list) && Ext.each(i.task_id_list, function(t) {
            n = this.getTask(t, i.app), Ext.isEmpty(n) || !0 !== n.finish && a.call(this, n.register_id_list)
        }, this), Ext.isEmpty(this.pollingId) && (this.pollingId = this.beginPolling.defer(1e3, this))
    },
    pollingCompoundCallack: function(t, e, i, s) {
        var n, o, r, a, l, c, u;
        if (this.reqId = null, n = t ? e.result : [], o = s.reg_ref, r = s.opts_ref, !1 === t) {
            for (l = 0; l < o.length; l++)
                if ("TASK" === o[l]) this.pollingCallback(!1, e, i.compound[l], r[l]);
                else {
                    if (c = this.reg[o[l]], Ext.isEmpty(c)) continue;
                    if (!Ext.isFunction(c.status_callback)) {
                        this.removeRegister(o[l]);
                        continue
                    }
                    this.notifyWebAPIStatus(o[l], !1, e, i.compound[l], r[l])
                } this.collectToQueue(o, r)
        } else if (o.length !== n.length) return void this.collectToQueue(o, r);
        for (this.endPolling(), l = 0; l < n.length; l++)
            if ("TASK" === o[l]) this.pollingCallback(t, n[l].data, i.compound[l], r[l]);
            else {
                if (c = this.reg[o[l]], Ext.isEmpty(c)) continue;
                if (!Ext.isFunction(c.status_callback)) {
                    this.removeRegister(o[l]);
                    continue
                }
                if ((u = c.appWindow || !1) && !0 === u.isDestroyed && !0 !== u.keepPolling) {
                    this.removeRegister(o[l]);
                    continue
                }
                a = n[l].success, this.notifyWebAPIStatus(o[l], a, a ? n[l].data : n[l].error, i.compound[l], r[l])
            } this.collectToQueue(o, r)
    },
    pollingCallback: function(t, e, i, s) {
        var n, o;
        if (t)
            for (o in e)
                if (e.hasOwnProperty(o)) {
                    if (this.updateTask(o, e[o], s.app), n = this.getTask(o, s.app), Ext.isEmpty(n)) continue;
                    this.notifyTaskStatus(o, e[o], i, s), n.finish && n.auto_remove && this.removeTask(o, s.app)
                }
    },
    list: function(t) {
        var e, i;
        i = Ext.apply({
            extra_group_tasks: [],
            task_id_prefix: "",
            callback: null
        }, t), Ext.isArray(i.extra_group_tasks) ? (i.extra_group_tasks = i.extra_group_tasks.concat("user"), e = Ext.copyTo({}, i, "extra_group_tasks,task_id_prefix"), Ext.isFunction(i.callback) ? (delete e.callback, delete e.scope, SYNO.API.Request({
            api: this.api,
            version: this.version,
            method: "list",
            params: e,
            appWindow: i.appWindow || !1,
            callback: i.callback,
            scope: i.scope || this
        })) : SYNO.Debug.error("[Polling]No required parameter: callback")) : SYNO.Debug.error("[Polling]Incorrect type parameter: extra_group_tasks")
    },
    register: function(t) {
        var e;
        if (Ext.isEmpty(t.task_id) && Ext.isEmpty(t.webapi) || !Ext.isFunction(t.status_callback)) SYNO.Debug.error("[Polling]register fail, no requried parameters");
        else {
            if (Ext.isNumber(t.interval) || Ext.isFunction(t.interval) || Ext.isArray(t.interval)) return Ext.isEmpty(t.task_id) || this.addToPool(t.task_id, {
                task_id: t.task_id
            }, t.appWindow), e = this.addToRegister(t), !0 === t.immediate ? !0 === this.pollingHalt ? this.addToQueue(e, 0) : SYNO.API.Request(Ext.apply({
                appWindow: t.appWindow,
                callback: function(i, s, n, o) {
                    this.notifyWebAPIStatus(e, i, s, n, o), this.addToQueue(e, t.interval)
                },
                scope: this
            }, t.webapi)) : this.addToQueue(e, t.interval), e;
            SYNO.Debug.error("[Polling]register fail, interval is invalid")
        }
    },
    unregister: function(t) {
        return this.removeRegister(t)
    },
    getInstanceName: function(t) {
        var e = this.local;
        return Ext.isObject(t) && SYNO.SDS.Utils.CMS.IsAllowRelay(t) && t.hasOpenConfig("cms_id") && (e = "cms_ds_" + t.getOpenConfig("cms_id")), e
    }
}), SYNO.API.Request._PollingInstance = null, SYNO.API.Request._Polling = function() {
    function t() {
        return _classCallCheck(this, t), Ext.isEmpty(SYNO.API.Request._PollingInstance) && (SYNO.API.Request._PollingInstance = new SYNO.API.Request.PollingObject, SYNO.API.Request._PollingInstance.beginPolling()), this
    }
    return _createClass(t, [{
        key: "List",
        value: function(t) {
            return SYNO.API.Request._PollingInstance.list(t)
        }
    }, {
        key: "Register",
        value: function(t) {
            return SYNO.API.Request._PollingInstance.register(t)
        }
    }, {
        key: "Unregister",
        value: function(t) {
            return SYNO.API.Request._PollingInstance.unregister(t)
        }
    }, {
        key: "Instance",
        get: function() {
            return SYNO.API.Request._PollingInstance
        }
    }]), t
}(), SYNO.API.Request.Polling = new SYNO.API.Request._Polling, Ext.namespace("SYNO.API"), SYNO.API.GetErrors = function() {
    var t = {
        minCustomeError: 400
    };
    return t.common = {
        0: _T("common", "commfail"),
        100: _T("common", "error_system"),
        101: "Bad Request",
        102: "No Such API",
        103: "No Such Method",
        104: "Not Supported Version",
        105: _T("error", "error_privilege_not_enough"),
        106: _T("error", "error_timeout"),
        107: _T("login", "error_interrupt"),
        108: _T("user", "user_file_upload_fail"),
        109: _T("error", "error_error_system"),
        110: _T("error", "error_error_system"),
        111: _T("error", "error_error_system"),
        112: "Stop Handling Compound Request",
        113: "Invalid Compound Request",
        114: _T("error", "error_invalid"),
        115: _T("error", "error_invalid"),
        116: _JSLIBSTR("uicommon", "error_demo"),
        117: _T("error", "error_error_system"),
        118: _T("error", "error_error_system"),
        119: _T("error", "error_timeout"),
        122: _T("error", "error_privilege_not_enough"),
        123: _T("error", "error_privilege_not_enough"),
        124: _T("error", "error_privilege_not_enough"),
        125: _T("error", "error_timeout"),
        126: _T("error", "error_privilege_not_enough"),
        127: _T("error", "error_privilege_not_enough"),
        160: _T("error", "error_privilege_not_enough"),
        164: String.format(_T("error", "error_load_system_settings"), '<a href="https://www.synology.com/company/contact_us" target="_blank">', "</a>"),
        165: String.format(_T("error", "error_set_system_settings"), '<a href="https://www.synology.com/company/contact_us" target="_blank">', "</a>")
    }, t.core = {
        402: _T("share", "no_such_share"),
        403: _T("error", "error_invalid"),
        404: _T("error", "error_privilege_not_enough"),
        1101: _T("error", "error_subject"),
        1102: _T("firewall", "firewall_restore_failed"),
        1103: _T("firewall", "firewall_block_admin_client"),
        1104: _T("firewall", "firewall_rule_exceed_max_number"),
        1105: _T("firewall", "firewall_rule_disable_fail"),
        1198: _T("common", "version_not_support"),
        1201: _T("error", "error_subject"),
        1202: _T("firewall", "firewall_tc_ceil_exceed_system_upper_bound"),
        1203: _T("firewall", "firewall_tc_max_ceil_too_large"),
        1204: _T("firewall", "firewall_tc_restore_failed"),
        1301: _T("error", "error_subject"),
        1302: _T("firewall", "firewall_dos_restore_failed"),
        1402: _T("service", "service_ddns_domain_load_error"),
        1410: _T("service", "service_ddns_operation_fail"),
        1500: _T("common", "error_system"),
        1501: _T("common", "error_apply_occupied"),
        1502: _T("routerconf", "routerconf_external_ip_warning"),
        1503: _T("routerconf", "routerconf_require_gateway"),
        1504: _T("routerconf", "dns_setting_no_response"),
        1510: _T("routerconf", "routerconf_update_db_failed"),
        1521: _T("routerconf", "routerconf_exceed_singel_max_port"),
        1522: _T("routerconf", "routerconf_exceed_combo_max_port"),
        1523: _T("routerconf", "routerconf_exceed_singel_range_max_port"),
        1524: _T("routerconf", "routerconf_exceed_max_rule"),
        1525: _T("routerconf", "routerconf_port_conflict"),
        1526: _T("routerconf", "routerconf_add_port_failed"),
        1527: _T("routerconf", "routerconf_apply_failed"),
        1528: _T("routerconf", "protocol_on_router_not_enabled"),
        1530: _T("routerconf", "routerconf_syntax_version_error"),
        1600: _T("ups", "operation_failed"),
        1601: _T("ups", "set_info_failed"),
        1602: _T("ups", "get_info_failed"),
        1701: _T("error", "error_port_conflict"),
        1702: _T("error", "error_file_exist"),
        1703: _T("error", "error_no_path"),
        1704: _T("error", "error_error_system"),
        1706: _T("error", "error_volume_ro"),
        1903: _T("error", "error_port_conflict"),
        1904: _T("error", "error_port_conflict"),
        1905: _T("ftp", "ftp_annoymous_root_share_invalid"),
        1951: _T("error", "error_port_conflict"),
        2001: _T("error", "error_error_system"),
        2002: _T("error", "error_error_system"),
        2101: _T("error", "error_error_system"),
        2102: _T("error", "error_error_system"),
        2201: _T("error", "error_error_system"),
        2202: _T("error", "error_error_system"),
        2301: _T("error", "error_invalid"),
        2303: _T("error", "error_port_conflict"),
        2331: _T("nfs", "nfs_key_wrong_format"),
        2332: _T("user", "user_file_upload_fail"),
        2371: _T("error", "error_mount_point_nfs"),
        2372: _T("error", "error_hfs_plus_mount_point_nfs"),
        2401: _T("error", "error_error_system"),
        2402: _T("error", "error_error_system"),
        2403: _T("error", "error_port_conflict"),
        2500: _T("error", "error_unknown_desc"),
        2502: _T("error", "error_invalid"),
        2503: _T("error", "error_error_system"),
        2504: _T("error", "error_error_system"),
        2505: _T("error", "error_error_system"),
        2601: _T("network", "domain_name_err"),
        2602: _T("network", "domain_dns_name_err"),
        2603: _T("network", "domain_kdc_ip_error"),
        2604: _T("network", "error_badgname"),
        2605: _T("network", "domain_unreachserver_err"),
        2606: _T("network", "domain_port_unreachable_err"),
        2607: _T("network", "domain_password_err"),
        2608: _T("network", "domain_acc_revoked_ads"),
        2609: _T("network", "domain_acc_revoked_rpc"),
        2610: _T("network", "domain_acc_err"),
        2611: _T("network", "domain_notadminuser"),
        2612: _T("network", "domain_change_passwd"),
        2613: _T("network", "domain_check_kdcip"),
        2614: _T("network", "domain_error_misc_rpc"),
        2615: _T("network", "domain_join_err"),
        2616: _T("directory_service", "warr_enable_samba"),
        2626: _T("directory_service", "warr_db_not_ready"),
        2628: _T("directory_service", "warr_synoad_exists"),
        2702: _T("network", "status_connected"),
        2703: _T("network", "status_disconnected"),
        2704: _T("common", "error_occupied"),
        2705: _T("common", "error_system"),
        2706: _T("ldap_error", "ldap_invalid_credentials"),
        2707: _T("ldap_error", "ldap_operations_error"),
        2708: _T("ldap_error", "ldap_server_not_support"),
        2709: _T("domain", "domain_ldap_conflict"),
        2710: _T("ldap_error", "ldap_operations_error"),
        2712: _T("ldap_error", "ldap_no_such_object"),
        2713: _T("ldap_error", "ldap_protocol_error"),
        2714: _T("ldap_error", "ldap_invalid_dn_syntax"),
        2715: _T("ldap_error", "ldap_insufficient_access"),
        2716: _T("ldap_error", "ldap_insufficient_access"),
        2717: _T("ldap_error", "ldap_timelimit_exceeded"),
        2718: _T("ldap_error", "ldap_inappropriate_auth"),
        2719: _T("ldap_error", "ldap_smb2_enable_warning"),
        2721: _T("ldap_error", "ldap_confidentiality_required"),
        2723: _T("ldap_error", "ldap_weak_pwd"),
        2799: _T("common", "error_system"),
        2800: _T("error", "error_unknown_desc"),
        2801: _T("error", "error_unknown_desc"),
        2900: _T("error", "error_unknown_desc"),
        2901: _T("error", "error_unknown_desc"),
        2902: _T("relayservice", "relayservice_err_network"),
        2903: _T("relayservice", "error_alias_server_internal"),
        2904: _T("relayservice", "relayservice_err_alias_in_use"),
        2905: _T("pkgmgr", "myds_error_account"),
        2906: _T("relayservice", "error_alias_used_in_your_own"),
        3000: _T("error", "error_unknown_desc"),
        3001: _T("error", "error_unknown_desc"),
        3002: _T("relayservice", "relayservice_err_resolv"),
        3003: _T("relayservice", "myds_server_internal_error"),
        3004: _T("error", "error_auth"),
        3005: _T("relayservice", "relayservice_err_alias_in_use"),
        3006: _T("relayservice", "myds_exceed_max_register_error"),
        3009: _T("error", "error_unknown_desc"),
        3010: _T("myds", "already_logged_in"),
        3013: _T("myds", "error_migrate_authen"),
        3015: _T("myds", "invalid_machine"),
        3106: _T("user", "no_such_user"),
        3107: _T("user", "error_nameused"),
        3108: _T("user", "error_nameused"),
        3109: _T("user", "error_disable_admin"),
        3110: _T("user", "error_too_much_user"),
        3111: _T("user", "homes_not_found"),
        3112: _T("common", "error_apply_occupied"),
        3113: _T("common", "error_occupied"),
        3114: _T("user", "error_nameused"),
        3115: _T("user", "user_cntrmvdefuser"),
        3116: _T("user", "user_set_fail"),
        3117: _T("user", "user_quota_set_fail"),
        3118: _T("common", "error_no_enough_space"),
        3119: _T("user", "error_home_is_moving"),
        3121: _T("common", "err_pass"),
        3122: _T("login", "password_in_history"),
        3123: _T("login", "password_too_common"),
        3124: _T("common", "err_pass"),
        3130: _T("user", "invalid_syntax_enclosed_trailing"),
        3131: _T("user", "invalid_syntax_double_quote_in_middle"),
        3132: _T("user", "invalid_syntax_not_double_quote_ending"),
        3191: _T("user", "user_file_open_fail"),
        3192: _T("user", "user_file_empty"),
        3193: _T("user", "user_file_not_utf8"),
        3194: _T("user", "user_upload_no_volume"),
        3202: _T("common", "error_occupied"),
        3204: _T("group", "failed_load_group"),
        3205: _T("group", "failed_load_group"),
        3206: _T("group", "error_nameused"),
        3207: _T("group", "error_nameused"),
        3208: _T("group", "error_badname"),
        3209: _T("group", "error_toomanygr"),
        3210: _T("group", "error_rmmember"),
        3217: _T("group", "error_too_many_dir_admin"),
        3221: _T("share", "error_too_many_acl_rules") + "(" + _T("acl_editor", "acl_rules_reach_limit_report").replace(/.*\//, "").trim().replace("_maxCount_", "200") + ")",
        3299: _T("common", "error_system"),
        3301: _T("share", "share_already_exist"),
        3302: _T("share", "share_acl_volume_not_support"),
        3303: _T("share", "error_encrypt_reserve"),
        3304: _T("share", "error_volume_not_found"),
        3305: _T("share", "error_badname"),
        3308: _T("share", "encryption_wrong_key"),
        3309: _T("share", "error_toomanysh"),
        3312: _T("share", "share_normal_folder_exist"),
        3313: _T("share", "error_volume_not_found"),
        3314: _T("share", "error_volume_read_only"),
        3319: _T("share", "error_nameused"),
        3320: _T("share", "share_space_not_enough"),
        3321: _T("share", "error_too_many_acl_rules") + "(" + _T("acl_editor", "acl_rules_reach_limit_report").replace(/.*\//, "").trim().replace("_maxCount_", "200") + ")",
        3322: _T("share", "mount_point_not_empty"),
        3323: _T("error", "error_mount_point_change_vol"),
        3324: _T("error", "error_mount_point_rename"),
        3326: _T("share", "error_key_file"),
        3327: _T("share", "share_conflict_on_new_volume"),
        3328: _T("share", "get_lock_failed"),
        3329: _T("share", "error_toomanysnapshot"),
        3330: _T("share", "share_snapshot_busy"),
        3332: _T("backup", "is_backing_up_restoring"),
        3334: _T("share", "error_mount_point_restore"),
        3335: _T("share", "share_cannot_move_fstype_not_support"),
        3336: _T("share", "share_cannot_move_replica_busy"),
        3337: _T("snapmgr", "snap_system_preserved"),
        3338: _T("share", "error_mounted_encrypt_restore"),
        3340: _T("snapmgr", "snap_restore_share_conf_err"),
        3341: _T("snapmgr", "err_quota_is_not_enough"),
        3344: _T("keymanager", "error_invalid_passphrase"),
        3345: _T("keymanager", "error_used_keystore"),
        3400: _T("error", "error_error_system"),
        3401: _T("error", "error_error_system"),
        3402: _T("error", "error_error_system"),
        3403: _T("app_privilege", "error_no_such_user_or_group"),
        3404: _T("error", "error_privilege_not_enough"),
        3405: _T("app_privilege", "error_wrong_data_format"),
        3500: _T("error", "error_invalid"),
        3501: _T("common", "error_badport"),
        3502: _T("error", "error_port_conflict"),
        3503: _T("error", "error_port_conflict"),
        3504: _T("error", "error_port_conflict"),
        3505: _T("app_port_alias", "err_fqdn_duplicated"),
        3510: _T("error", "error_invalid"),
        3511: _T("app_port_alias", "err_port_dup"),
        3550: _T("volume", "volume_no_volumes"),
        3551: _T("error", "error_no_shared_folder"),
        3552: String.format(_T("volume", "volume_crashed_service_disable"), _T("common", "web_station")),
        3553: _T("volume", "volume_expanding_waiting"),
        3554: _T("error", "error_port_conflict"),
        3555: _T("common", "error_badport"),
        3603: _T("volume", "volume_share_volumeno"),
        3604: _T("error", "error_space_not_enough"),
        3605: _T("usb", "usb_printer_driver_fail"),
        3606: _T("login", "error_cantlogin"),
        3607: _T("common", "error_badip"),
        3608: _T("usb", "net_prntr_ip_exist_error"),
        3609: _T("usb", "net_prntr_ip_exist_unknown"),
        3610: _T("common", "error_demo"),
        3611: _T("usb", "net_prntr_name_exist_error"),
        3700: _T("error", "error_invalid"),
        3701: _T("status", "status_not_available"),
        3702: _T("error", "error_invalid"),
        3710: _T("status", "status_not_available"),
        3711: _T("error", "error_invalid"),
        3712: _T("cms", "fan_mode_not_supported"),
        3720: _T("status", "status_not_available"),
        3721: _T("error", "error_invalid"),
        3730: _T("status", "status_not_available"),
        3731: _T("error", "error_invalid"),
        3740: _T("status", "status_not_available"),
        3741: _T("error", "error_invalid"),
        3750: _T("status", "status_not_available"),
        3751: _T("error", "error_invalid"),
        3760: _T("status", "status_not_available"),
        3761: _T("error", "error_invalid"),
        3795: _T("error", "error_port_conflict"),
        3800: _T("error", "error_invalid"),
        3801: _T("error", "error_invalid"),
        4000: _T("error", "error_invalid"),
        4001: _T("error", "error_error_system"),
        4002: _T("dsmoption", "error_format"),
        4003: _T("dsmoption", "error_size"),
        4100: _T("error", "error_invalid"),
        4101: _T("error", "error_invalid"),
        4102: _T("app_port_alias", "err_alias_refused"),
        4103: _T("app_port_alias", "err_alias_used"),
        4104: _T("app_port_alias", "err_port_used"),
        4105: _T("app_port_alias", "err_port_used"),
        4106: _T("app_port_alias", "err_port_used"),
        4107: _T("app_port_alias", "err_fqdn_duplicated"),
        4154: _T("app_port_alias", "err_fqdn_duplicated"),
        4155: _T("app_port_alias", "err_port_used"),
        4156: _T("app_port_alias", "err_invalid_backend_host"),
        4164: _T("app_port_alias", "err_invalid_header_name"),
        4165: _T("app_port_alias", "err_invalid_header_value"),
        4166: _T("app_port_alias", "err_header_name_duplicated"),
        4168: _T("app_port_alias", "err_proxy_timeout"),
        4169: _T("app_port_alias", "err_proxy_timeout"),
        4170: _T("app_port_alias", "err_proxy_timeout"),
        4300: _T("error", "error_error_system"),
        4301: _T("error", "error_error_system"),
        4302: _T("error", "error_error_system"),
        4303: _T("error", "error_invalid"),
        4304: _T("error", "error_error_system"),
        4305: _T("error", "error_error_system"),
        4306: _T("error", "error_error_system"),
        4307: _T("error", "error_error_system"),
        4308: _T("error", "error_error_system"),
        4309: _T("error", "error_invalid"),
        4310: _T("error", "error_error_system"),
        4311: _T("network", "interface_not_found"),
        4312: _T("tcpip", "tcpip_ip_used"),
        4313: _T("tcpip", "ipv6_ip_used"),
        4314: _T("tunnel", "tunnel_conn_fail"),
        4315: _T("tcpip", "ipv6_err_link_local"),
        4316: _T("network", "error_applying_network_setting"),
        4317: _T("common", "error_notmatch"),
        4319: _T("error", "error_error_system"),
        4320: _T("vpnc", "name_conflict"),
        4321: _T("service", "service_illegel_crt"),
        4322: _T("service", "service_illegel_key"),
        4323: _T("service", "service_ca_not_utf8"),
        4324: _T("service", "service_unknown_cipher"),
        4325: _T("vpnc", "l2tp_conflict"),
        4326: _T("vpnc", "vpns_conflict"),
        4327: _T("vpnc", "ovpnfile_invalid_format"),
        4340: _T("background_task", "task_processing"),
        4350: _T("tcpip", "ipv6_invalid_config"),
        4351: _T("tcpip", "ipv6_router_bad_lan_req"),
        4352: _T("tcpip", "ipv6_router_err_enable"),
        4353: _T("tcpip", "ipv6_router_err_disable"),
        4354: _T("tcpip", "ipv6_no_public_ip"),
        4370: _T("ovs", "ovs_not_support_bonding"),
        4371: _T("ovs", "ovs_not_support_vlan"),
        4372: _T("ovs", "ovs_not_support_bridge"),
        4373: _T("network", "linkaggr_mode_inconsistent_err"),
        4380: _T("router_networktools", "ping_target_invalid"),
        4381: _T("router_networktools", "ping_timeout"),
        4382: _T("router_networktools", "traceroute_target_invalid"),
        4500: _T("error", "error_error_system"),
        4501: _T("error", "error_error_system"),
        4502: _T("pkgmgr", "pkgmgr_space_not_ready"),
        4503: _T("error", "volume_creating"),
        4504: _T("pkgmgr", "error_sys_no_space"),
        4506: _T("pkgmgr", "noncancellable"),
        4520: _T("error", "error_space_not_enough"),
        4521: _T("pkgmgr", "pkgmgr_file_not_package"),
        4522: _T("pkgmgr", "broken_package"),
        4529: _T("pkgmgr", "pkgmgr_pkg_cannot_upgrade"),
        4530: _T("pkgmgr", "error_occupied"),
        4531: _T("pkgmgr", "pkgmgr_not_syno_publish"),
        4532: _T("pkgmgr", "pkgmgr_unknown_publisher"),
        4533: _T("pkgmgr", "pkgmgr_cert_expired"),
        4534: _T("pkgmgr", "pkgmgr_cert_revoked"),
        4535: _T("pkgmgr", "broken_package"),
        4540: _T("pkgmgr", "pkgmgr_file_install_failed"),
        4541: _T("pkgmgr", "upgrade_fail"),
        4542: _T("error", "error_error_system"),
        4543: _T("pkgmgr", "pkgmgr_file_not_package"),
        4544: _T("pkgmgr", "pkgmgr_pkg_install_already"),
        4545: _T("pkgmgr", "pkgmgr_pkg_not_available"),
        4548: _T("pkgmgr", "install_version_less_than_limit"),
        4549: _T("pkgmgr", "depend_cycle"),
        4570: _T("common", "error_invalid_serial"),
        4580: _T("pkgmgr", "pkgmgr_pkg_start_failed"),
        4581: _T("pkgmgr", "pkgmgr_pkg_stop_failed"),
        4590: _T("pkgmgr", "invalid_feed"),
        4591: _T("pkgmgr", "duplicate_feed"),
        4592: _T("pkgmgr", "duplicate_certificate"),
        4593: _T("pkgmgr", "duplicate_certificate_sys"),
        4594: _T("pkgmgr", "revoke_certificate"),
        4595: _T("service", "service_illegel_crt"),
        4600: _T("error", "error_error_system"),
        4601: _T("error", "error_error_system"),
        4602: _T("notification", "google_auth_failed"),
        4631: _T("error", "error_error_system"),
        4632: _T("error", "error_error_system"),
        4633: _T("error", "sms_provider_not_found"),
        4634: _T("error", "sms_provider_exist"),
        4635: _T("error", "error_error_system"),
        4661: _T("pushservice", "error_update_ds_info"),
        4681: _T("error", "error_error_system"),
        4682: _T("error", "error_error_system"),
        4683: _T("error", "webhook_provider_not_found"),
        4684: _T("error", "webhook_provider_exist"),
        4685: _T("error", "error_error_system"),
        4800: _T("schedule", "error_unknown"),
        4801: _T("schedule", "error_load_failed"),
        4802: _T("schedule", "error_delete_failed"),
        4803: _T("schedule", "error_run_failed"),
        4804: _T("schedule", "error_save_failed"),
        4900: _T("error", "error_invalid"),
        4901: _T("error", "error_error_system"),
        4902: _T("user", "no_such_user"),
        4903: _T("report", "err_dest_share_not_exist"),
        4904: _T("error", "error_file_exist"),
        4905: _T("error", "error_space_not_enough"),
        5000: _T("error", "error_invalid"),
        5001: _T("error", "error_invalid"),
        5002: _T("error", "error_invalid"),
        5003: _T("error", "error_invalid"),
        5004: _T("error", "error_invalid"),
        5005: _T("syslog", "err_server_disconnected"),
        5006: _T("syslog", "service_ca_copy_failed"),
        5007: _T("syslog", "service_ca_copy_failed"),
        5008: _T("error", "error_invalid"),
        5009: _T("error", "error_port_conflict"),
        5010: _T("error", "error_invalid"),
        5011: _T("error", "error_invalid"),
        5012: _T("syslog", "err_name_conflict"),
        5016: String.format(_T("error", "error_load_system_settings"), '<a href="https://www.synology.com/company/contact_us" target="_blank">', "</a>"),
        5017: String.format(_T("error", "error_load_system_settings"), '<a href="https://www.synology.com/company/contact_us" target="_blank">', "</a>"),
        5018: String.format(_T("error", "error_unexpected_load_settings"), '<a href="https://www.synology.com/company/contact_us" target="_blank">', "</a>"),
        5019: String.format(_T("error", "error_load_system_settings"), '<a href="https://www.synology.com/company/contact_us" target="_blank">', "</a>"),
        5020: String.format(_T("error", "error_set_system_settings"), '<a href="https://www.synology.com/company/contact_us" target="_blank">', "</a>"),
        5021: String.format(_T("error", "error_load_system_settings"), '<a href="https://www.synology.com/company/contact_us" target="_blank">', "</a>"),
        5100: _T("error", "error_invalid"),
        5101: _T("error", "error_invalid"),
        5102: _T("error", "error_invalid"),
        5103: _T("error", "error_invalid"),
        5104: _T("error", "error_invalid"),
        5105: _T("error", "error_invalid"),
        5106: _T("error", "error_invalid"),
        5202: _T("update", "error_apply_lock"),
        5203: _T("volume", "volume_busy_waiting"),
        5205: _T("update", "error_bad_dsm_version"),
        5206: _T("update", "update_notice"),
        5207: _T("update", "error_model"),
        5208: _T("update", "error_apply_lock"),
        5209: _T("update", "error_patch"),
        5211: _T("update", "upload_err_no_space"),
        5213: _T("pkgmgr", "error_occupied"),
        5214: _T("update", "check_new_dsm_err"),
        5215: _T("error", "error_space_not_enough"),
        5216: _T("error", "error_fs_ro"),
        5217: _T("error", "error_dest_no_path"),
        5219: _T("update", "autoupdate_cancel_failed_running"),
        5220: _T("update", "autoupdate_cancel_failed_no_task"),
        5221: _T("update", "autoupdate_cancel_failed"),
        5222: _T("update", "error_verify_patch"),
        5223: _T("update", "error_updater_prehook_failed"),
        5224: _T("update", "error_hybrid_ha_patch_version_inconsistent"),
        5225: _T("update", "error_hybrid_ha_passive_bad_model"),
        5300: _T("error", "error_invalid"),
        5301: _T("user", "no_such_user"),
        5510: _T("service", "service_illegel_crt"),
        5511: _T("service", "service_illegel_key"),
        5512: _T("service", "service_illegal_inter_crt"),
        5513: _T("service", "service_unknown_cypher"),
        5514: _T("service", "service_key_not_match"),
        5515: _T("service", "service_ca_copy_failed"),
        5516: _T("service", "service_ca_not_utf8"),
        5517: _T("certificate", "inter_and_crt_verify_error"),
        5518: _T("certificate", "not_support_dsa"),
        5519: _T("service", "service_illegal_csr"),
        5520: _T("backup", "general_backup_destination_no_response"),
        5521: _T("certificate", "err_connection"),
        5522: _T("certificate", "err_server_not_match"),
        5523: _T("certificate", "err_too_many_reg"),
        5524: _T("certificate", "err_too_many_req"),
        5525: _T("certificate", "err_mail"),
        5526: _T("s2s", "err_invalid_param_value"),
        5527: _T("certificate", "err_le_server_busy"),
        5528: _T("certificate", "err_not_synoddns"),
        5529: _T("certificate", "err_invalid_domain"),
        5530: _T("certificate", "err_challenge_unauthorized"),
        5600: _T("error", "error_no_path"),
        5601: _T("file", "error_bad_file_content"),
        5602: _T("error", "error_error_system"),
        5603: _T("texteditor", "LoadFileFail"),
        5604: _T("texteditor", "SaveFileFail"),
        5605: _T("error", "error_privilege_not_enough"),
        5606: _T("texteditor", "CodepageConvertFail"),
        5607: _T("texteditor", "AskForceSave"),
        5608: _T("error", "error_encryption_long_path"),
        5609: _T("error", "error_long_path"),
        5610: _T("error", "error_quota_not_enough"),
        5611: _T("error", "error_space_not_enough"),
        5612: _T("error", "error_io"),
        5613: _T("error", "error_privilege_not_enough"),
        5614: _T("error", "error_fs_ro"),
        5615: _T("error", "error_file_exist"),
        5616: _T("error", "error_no_path"),
        5617: _T("error", "error_dest_no_path"),
        5618: _T("error", "error_testjoin"),
        5619: _T("error", "error_reserved_name"),
        5620: _T("error", "error_fat_reserved_name"),
        5621: _T("texteditor", "exceed_load_max"),
        5703: _T("time", "ntp_service_disable_warning"),
        5800: _T("error", "error_invalid"),
        5801: _T("share", "no_such_share"),
        5901: _T("error", "error_subject"),
        5902: _T("firewall", "firewall_vpnpassthrough_restore_failed"),
        5903: _T("firewall", "firewall_vpnpassthrough_specific_platform"),
        6000: _T("error", "error_error_system"),
        6001: _T("error", "error_error_system"),
        6002: _T("error", "error_error_system"),
        6003: _T("error", "error_error_system"),
        6004: _T("common", "loadsetting_fail"),
        6005: _T("error", "error_subject"),
        6006: _T("error", "error_service_start_failed"),
        6007: _T("error", "error_service_stop_failed"),
        6008: _T("error", "error_service_start_failed"),
        6009: _T("firewall", "firewall_save_failed"),
        6010: _T("common", "error_badip"),
        6011: _T("common", "error_badip"),
        6012: _T("common", "error_badip"),
        6013: _T("share", "no_such_share"),
        6014: _T("cms", "cms_no_volumes"),
        6015: _T("ftp", "tftp_no_privilege_restart_service"),
        6016: _T("ftp", "tftp_invalid_root_folder"),
        6200: _T("error", "error_error_system"),
        6201: _T("error", "error_acl_volume_not_support"),
        6202: _T("error", "error_fat_privilege"),
        6203: _T("error", "error_remote_privilege"),
        6204: _T("error", "error_fs_ro"),
        6205: _T("error", "error_privilege_not_enough"),
        6206: _T("error", "error_no_path"),
        6207: _T("error", "error_no_path"),
        6208: _T("error", "error_testjoin"),
        6209: _T("error", "error_privilege_not_enough"),
        6210: _T("acl_editor", "admin_cannot_set_acl_perm"),
        6211: _T("acl_editor", "error_invalid_user_or_group"),
        6212: _T("error", "error_acl_mp_not_support"),
        6213: _T("acl_editor", "quota_exceeded"),
        6215: _T("acl_editor", "acl_rules_reach_limit"),
        6216: _T("acl_editor", "error_xattr_exceeded"),
        6703: _T("error", "error_port_conflict"),
        6704: _T("error", "error_port_conflict"),
        6705: _T("user", "no_such_user"),
        6706: _T("user", "error_nameused"),
        6708: _T("share", "error_volume_not_found"),
        6709: _T("netbackup", "err_create_service_share"),
        7100: _T("connections", "error_disable_admin_name"),
        8000: _T("router_wireless", "wifi_daemon_not_ready"),
        8001: _T("network", "net_daemon_not_ready"),
        8002: _T("network", "usbmodem_daemon_not_ready"),
        8003: _T("wireless_ap", "ap_ssid_limit_alert"),
        8010: _T("router_topology", "get_topology_fail"),
        8011: _T("network", "net_get_fail"),
        8012: _T("network", "net_get_setting_fail"),
        8013: _T("router_wireless", "wifi_setting_get_fail"),
        8020: _T("router_topology", "set_topology_fail"),
        8021: _T("network", "net_set_fail"),
        8022: _T("network", "net_set_setting_fail"),
        8023: _T("router_wireless", "wifi_setting_set_fail"),
        8030: _T("network", "get_redirect_info_fail"),
        8031: _T("router_common", "dhcp_range_conflict_err"),
        8100: _T("router_wireless", "guest_network_get_count_down_fail"),
        8101: _T("router_wireless", "guest_network_set_count_down_fail"),
        8130: _T("pppoe", "pppoe_get_setting_fail"),
        8131: _T("pppoe", "pppoe_set_setting_fail"),
        8132: _T("pppoe", "pppoe_no_interface_available"),
        8133: _T("pppoe", "pppoe_service_start_fail"),
        8134: _T("pppoe", "pppoe_service_stop_fail"),
        8135: _T("pppoe", "pppoe_connection_failed"),
        8136: _T("pppoe", "pppoe_disconnect_fail"),
        8150: _T("wireless_ap", "country_code_get_fail"),
        8151: _T("wireless_ap", "country_code_set_fail"),
        8152: _T("wireless_ap", "country_code_read_list_fail"),
        8153: _T("wireless_ap", "country_code_region_not_support"),
        8170: _T("routerconf", "routerconf_exceed_max_rule"),
        8175: _T("smartwan", "sw_too_many_rules"),
        8180: _T("routerconf", "routerconf_exceed_max_rule"),
        8190: _T("router_parental", "err_device_reach_max"),
        8200: _T("router_parental", "err_domain_name_reach_max"),
        8230: _T("routerconf", "routerconf_exceed_max_reservation"),
        8231: _T("routerconf", "routerconf_exceed_max_reservation_v6"),
        9060: _T("disk_info", "disk_upload_db_error_verify"),
        9061: _T("error", "error_space_not_enough"),
        9062: _T("disk_info", "disk_upload_db_error_version_too_old"),
        9063: _T("disk_info", "disk_upload_db_error_model_not_match")
    }, t
}, SYNO.API.AssignErrorStr = function() {
    SYNO.API.Errors = SYNO.API.GetErrors()
}, SYNO.API.AssignErrorStr(), SYNO.API.Erros = function() {
    if (Ext.isIE8) return SYNO.API.Errors;
    var t = {},
        e = function(e) {
            Object.defineProperty(t, e, {
                get: function() {
                    return SYNO.Debug.warn("SYNO.API.Erros is deprecated (typo), please use SYNO.API.Errors instead."), SYNO.API.Errors[e]
                },
                configurable: !1
            })
        };
    for (var i in SYNO.API.Errors) SYNO.API.Errors.hasOwnProperty(i) && e(i);
    return t
}(), inJsdom() ? window.SYNO = {
    SDS: {}
} : Ext.namespace("SYNO.SDS.EventEmitter"), SYNO.SDS.EventEmitter = function() {
    function t() {
        _classCallCheck(this, t), this._events = Object.create(null), this._eventsCount = 0
    }
    return _createClass(t, [{
        key: "hasListener",
        value: function(t) {
            return !!this._events[t]
        }
    }, {
        key: "_createListenerFn",
        value: function(t, e, i) {
            if (!i) return t;
            if (i.delay) return function() {
                var s = arguments;
                setTimeout(function() {
                    t.apply(e, s)
                }, i.delay)
            };
            if (i.single) {
                var s = !1;
                return function() {
                    s || (t.apply(e, arguments), s = !0)
                }
            }
            var n;
            return i.buffer ? function() {
                var s = arguments;
                clearTimeout(n), n = setTimeout(function() {
                    t.apply(e, s)
                }, i.buffer)
            } : t
        }
    }, {
        key: "addListener",
        value: function(t, e, i, s) {
            if ("function" != typeof e) throw new TypeError("fn is not a function");
            var n = {
                fn: this._createListenerFn(e, i, s),
                scope: i || this,
                options: s
            };
            return this._events[t] ? this._events[t].push(n) : (this._events[t] = [n], this._eventsCount++), this
        }
    }, {
        key: "getListeners",
        value: function(t) {
            var e = this._events[t];
            return e || []
        }
    }, {
        key: "getListenerCount",
        value: function(t) {
            var e = this._events[t];
            return e ? e.length : 0
        }
    }, {
        key: "emit",
        value: function() {
            var t = Array.prototype.slice.call(arguments, 0),
                e = t[0],
                i = !0;
            if (!this._events[e]) return i;
            var s = this._events[e].slice(),
                n = !0,
                o = !1,
                r = void 0;
            try {
                for (var a, l = s[Symbol.iterator](); !(n = (a = l.next()).done); n = !0) {
                    var c = a.value;
                    !1 === c.fn.apply(c.scope || this, t.slice(1)) && (i = !1), c.options && c.options.single && this.removeListener(e, c.fn)
                }
            } catch (t) {
                o = !0, r = t
            } finally {
                try {
                    n || null == l.return || l.return()
                } finally {
                    if (o) throw r
                }
            }
            return i
        }
    }, {
        key: "removeListener",
        value: function(t, e, i) {
            if (!this._events[t]) return this;
            if (e) {
                var s = this._events[t].filter(function(t) {
                    return t.fn !== e
                });
                0 === s.length ? this._clearEvents(t) : this._events[t] = s
            } else this._clearEvents(t);
            return this
        }
    }, {
        key: "removeAllListeners",
        value: function(t) {
            t ? this._events[t] && this._clearEvents(t) : (this._events = Object.create(null), this._eventsCount = 0)
        }
    }, {
        key: "_clearEvents",
        value: function(t) {
            this._eventsCount--, 0 === this._eventsCount ? this._events = Object.create(null) : delete this._events[t]
        }
    }, {
        key: "on",
        get: function() {
            return this.addListener
        }
    }, {
        key: "un",
        get: function() {
            return this.removeListener
        }
    }, {
        key: "fireEvent",
        get: function() {
            return this.emit
        }
    }]), t
}(), inJsdom() && (module.exports = SYNO.SDS.EventEmitter), Ext.namespace("SYNO.SDS._StatusNotifier"), SYNO.SDS._StatusNotifier = function(t) {
    function e() {
        return _classCallCheck(this, e), _possibleConstructorReturn(this, _getPrototypeOf(e).call(this, arguments))
    }
    return _inherits(e, SYNO.SDS.EventEmitter), _createClass(e, [{
        key: "isAppValid",
        value: function(t) {
            return !0 === this.isSupportedApp(t) && (!!this.isAppHasPrivilege(t) && (!!this.isServiceEnabled(t) && !SYNO.SDS.Packages.isStop(t)))
        }
    }, {
        key: "isAppLaunchable",
        value: function(t) {
            var e = SYNO.SDS.Config.FnMap[t];
            return !(!e || !Ext.isDefined(e.config)) && !1 !== e.config.launchable
        }
    }, {
        key: "isAppEnabled",
        value: function(t) {
            return !0 === this.isSupportedApp(t) && (!!this.isAppHasPrivilege(t) && (!!this.isServiceEnabled(t) && !(SYNO.SDS.Packages.isPackage(t) && !SYNO.SDS.Packages.isEnable(t))))
        }
    }, {
        key: "isSupportedApp",
        value: function(t) {
            var e, i, s, n = SYNO.SDS.Config.FnMap[t],
                o = !0;
            return !(!n || !Ext.isDefined(n.config)) && ("app" !== (e = n.config).type || !Ext.isDefined(e.supportKey) || (i = Ext.isArray(e.supportKey) ? e.supportKey : [e.supportKey], Ext.each(i, function(t) {
                s = Ext.isDefined(t.value) ? _D(t.key) === t.value : !Ext.isEmpty(_D(t.key)), o = Ext.isDefined(t.cond) && "or" === t.cond ? o || s : o && s
            }, this), o))
        }
    }, {
        key: "isAppHasActionPrivilege",
        value: function(t) {
            if (!_S("is_admin") && SYNO.SDS.ActionPrivilege.AllowList && 0 < SYNO.SDS.ActionPrivilege.AllowList.length) return SYNO.SDS.ActionPrivilege.AllowList.includes(t)
        }
    }, {
        key: "isAppHasPrivilege",
        value: function(t) {
            var e, i = SYNO.SDS.Config.FnMap[t];
            return (!Ext.isDefined(SYNO.SDS.AppPrivilege[t]) || !0 === SYNO.SDS.AppPrivilege[t]) && (!!i && ((!_S("ha_safemode") || -1 != t.search("SYNO.SDS.HA") || -1 != t.search("SYNO.SDS.SupportForm") || -1 != t.search("SYNO.SDS.App.FileStation3") || -1 != t.search("SYNO.Desktop") || -1 != t.search("SYNO.SDS.App.WelcomeApp") || -1 != t.search("SYNO.SDS.UDC")) && (!(!i.config.publicAccess || !this.isPublicAccess()) || (i.config.grantAppPrivilege ? SYNO.SDS.AppPrivilege["SYNO.ALLOW.ALL.APPLICATIONS"] || SYNO.SDS.AppPrivilege[i.config.grantAppPrivilege] : "all" === (e = i.config.grantPrivilege) || "false" === _S("domainUser") && "local" === e || "true" === _S("domainUser") && "domain" === e ? SYNO.SDS.AppPrivilege["SYNO.ALLOW.ALL.APPLICATIONS"] || SYNO.SDS.AppPrivilege[t] : !!this.isAppHasActionPrivilege(t) || (!0 === _S("is_admin") || !0 === i.config.allUsers) && !("local" === e && "true" === _S("domainUser") || "domain" === e && "false" === _S("domainUser"))))))
        }
    }, {
        key: "isPublicAccess",
        value: function() {
            return !_S("isLogined")
        }
    }, {
        key: "isServiceEnabled",
        value: function(t) {
            return !Ext.isDefined(SYNO.SDS.ServiceStatus[t]) || !0 === SYNO.SDS.ServiceStatus[t]
        }
    }, {
        key: "setServiceDisabled",
        value: function(t, e, i) {
            !e != !!SYNO.SDS.ServiceStatus[t] && (SYNO.SDS.ServiceStatus[t] = !e, this.fireEvent("servicechanged", t, !e, i))
        }
    }, {
        key: "checkServiceBlocked",
        value: function(t) {
            this.fireEvent("checkserviceblocked", t, "checkserviceblocked")
        }
    }, {
        key: "setAppPrivilege",
        value: function(t, e) {
            !!e != !!SYNO.SDS.AppPrivilege[t] && (SYNO.SDS.AppPrivilege[t] = !!e, this.fireEvent("appprivilegechanged", t, !!e))
        }
    }]), e
}(), Ext.namespace("SYNO.SDS._UserSettings"), SYNO.SDS._UserSettings = Ext.extend(Ext.Component, {
    data: null,
    ajaxTask: null,
    delayedTask: null,
    modified: null,
    webapi: {
        get: {
            api: "SYNO.Core.UserSettings",
            method: "get",
            version: 1
        },
        apply: {
            api: "SYNO.Core.UserSettings",
            method: "apply",
            version: 1
        }
    },
    constructor: function() {
        SYNO.SDS._UserSettings.superclass.constructor.apply(this, arguments), this.data = SYNO.SDS.initUserSettings || {}, this.delayedTask = new Ext.util.DelayedTask(this.save, this), this._onCallbackObjs = [], SYNO.SDS.StatusNotifier && (this.mon(SYNO.SDS.StatusNotifier, "logout", this.saveByBeacon, this), this.mon(SYNO.SDS.StatusNotifier, "halt", this.saveAndUnload, this), this.mon(SYNO.SDS.StatusNotifier, "redirect", this.saveAndUnload, this)), this.registerUnloadEvent()
    },
    getUnloadEventName: function() {
        var t = "onpagehide" in window;
        return "onbeforeunload" in window ? "beforeunload" : t ? "pagehide" : null
    },
    registerUnloadEvent: function() {
        var t = this.getUnloadEventName();
        t && Ext.EventManager.on(window, t, this.saveByBeacon, this)
    },
    unregisterNotifierEvent: function() {
        SYNO.SDS.StatusNotifier && (this.mun(SYNO.SDS.StatusNotifier, "logout", this.saveByBeacon, this), this.mun(SYNO.SDS.StatusNotifier, "halt", this.saveAndUnload, this), this.mun(SYNO.SDS.StatusNotifier, "redirect", this.saveAndUnload, this))
    },
    unregisterUnloadEvent: function() {
        var t = this.getUnloadEventName();
        t && Ext.EventManager.un(window, t, this.syncSave, this)
    },
    saveAndUnload: function() {
        this.saveByBeacon(), this.unregisterUnloadEvent()
    },
    setLocalStorageByUser: function(t, e) {
        var i = this.getLocalStorageByUser(t) || {};
        i.key = e, localStorage.setItem(_S("user"), Ext.encode(i))
    },
    getLocalStorageByUser: function(t) {
        var e = Ext.decode(localStorage.getItem(_S("user")));
        return e ? e.key : null
    },
    setLocalStorage: function(t, e) {
        localStorage && localStorage.setItem(t, Ext.encode(e))
    },
    getLocalStorage: function(t) {
        return localStorage ? Ext.decode(localStorage.getItem(t)) : null
    },
    removeLocalStorage: function(t) {
        localStorage && localStorage.removeItem(t)
    },
    setLocalStorageRestoreParams: function() {
        if (this.modified.Desktop && this.modified.Desktop.restoreParams) {
            var t = {
                userName: _S("user"),
                restoreParams: this.modified.Desktop.restoreParams
            };
            this.setLocalStorage("restoreParams", t)
        }
    },
    getLocalStorageRestoreParams: function() {
        var t = this.getLocalStorage("restoreParams");
        return t && t.userName && t.userName === _S("user") ? t.restoreParams : null
    },
    removeLocalStorageRestoreParams: function() {
        var t = this.getLocalStorage("restoreParams");
        t && t.userName && t.userName === _S("user") && this.removeLocalStorage("restoreParams")
    },
    saveByBeacon: function() {
        if (SYNO.SDS.StatusNotifier && SYNO.SDS.StatusNotifier.fireEvent("beforeUserSettingsUnload"), this.modified && !_S("demo_mode") && _S("isLogined"))
            if (navigator && navigator.sendBeacon) {
                this.ajaxTask && (this.ajaxTask._originalCallbackObj && this._onCallbackObjs.push(this.ajaxTask._originalCallbackObj), this.ajaxTask.remove()), this.setLocalStorageRestoreParams(), this.dirty = !1;
                navigator.sendBeacon(SYNO.API.GetBaseURL({
                    api: "SYNO.Core.UserSettings",
                    method: "apply",
                    version: 1
                }), "data=".concat(Ext.encode(Ext.encode(this.modified))))
            } else this.syncSave()
    },
    syncSave: function(t) {
        SYNO.Debug.warn("synchronous XMLHttpRequest on the main thread is deprecated, will called by asynchronous"), SYNO.SDS.StatusNotifier && SYNO.SDS.StatusNotifier.fireEvent("beforeUserSettingsUnload"), this.modified && !_S("demo_mode") && _S("isLogined") && (this.ajaxTask && (this.ajaxTask._originalCallbackObj && this._onCallbackObjs.push(this.ajaxTask._originalCallbackObj), this.ajaxTask.remove()), this.setLocalStorageRestoreParams(), this.dirty = !1, this.sendWebAPI(Ext.apply({
            timeout: 10,
            params: {
                data: Ext.encode(this.modified)
            },
            callback: this.onSaveSuccess.bind(this, t)
        }, this.webapi.apply)))
    },
    load: function() {
        this.addWebAPITask(Ext.apply({
            single: !0,
            callback: this.onLoadSuccess.createDelegate(this)
        }, this.webapi.get)).start()
    },
    save: function(t) {
        if (!this.modified || _S("demo_mode") || !_S("isLogined")) return this.onSaveSuccess(t);
        this.ajaxTask && (this.ajaxTask._originalCallbackObj && this._onCallbackObjs.push(this.ajaxTask._originalCallbackObj), this.ajaxTask.remove()), this.dirty = !1, this.ajaxTask = this.addWebAPITask(Ext.apply({
            single: !0,
            params: {
                data: Ext.encode(this.modified)
            },
            callback: this.onSaveSuccess.bind(this, t)
        }, this.webapi.apply)).start(), this.ajaxTask._originalCallbackObj = t
    },
    onLoadSuccess: function(t, e, i, s) {
        t && (this.data = e)
    },
    handleCallback: function(t) {
        var e;
        if (Ext.isObject(t)) {
            e = t.scope || this;
            var i = t.callback;
            Ext.isFunction(i) && i.apply(e, Array.from(arguments).slice(1))
        }
    },
    handlePreviousCallbacks: function() {
        var t = !0,
            e = !1,
            i = void 0;
        try {
            for (var s, n = this._onCallbackObjs[Symbol.iterator](); !(t = (s = n.next()).done); t = !0) {
                var o = s.value;
                this.handleCallback(o)
            }
        } catch (t) {
            e = !0, i = t
        } finally {
            try {
                t || null == n.return || n.return()
            } finally {
                if (e) throw i
            }
        }
        this._onCallbackObjs = []
    },
    onSaveSuccess: function(t) {
        !0 !== this.dirty && (this.modified = null), this.handlePreviousCallbacks(), this.handleCallback(t)
    },
    getProperty: function(t, e) {
        try {
            return this.data[t][e]
        } catch (t) {
            return null
        }
    },
    setProperty: function(t, e, i) {
        if (this.modified = this.modified || {}, this.dirty = !0, null == i) return this.removeProperty(t, e);
        Ext.isObject(this.data[t]) || (this.data[t] = {}), this.data[t][e] = i, this.modified[t] = this.data[t], this.delayedTask.delay(3e3)
    },
    removeProperty: function(t, e) {
        this.data[t] && (this.dirty = !0, this.modified = this.modified || {}, this.modified[t] = this.data[t], delete this.data[t][e], this.delayedTask.delay(3e3))
    }
}), SYNO.SDS.UserSettingsProvider = Ext.extend(Ext.state.Provider, {
    constructor: function() {
        SYNO.SDS.UserSettingsProvider.superclass.constructor.apply(this, arguments)
    },
    set: function(t, e) {
        null != e ? (SYNO.SDS.UserSettingsProvider.superclass.set.call(this, t, e), SYNO.SDS.UserSettings.setProperty("desktop", "stateProvider", this.state)) : this.clear(t)
    },
    clear: function(t) {
        SYNO.SDS.UserSettingsProvider.superclass.clear.call(this, t), SYNO.SDS.UserSettings.setProperty("desktop", "stateProvider", this.state)
    }
}), Ext.namespace("SYNO.SDS._GroupSettings"), SYNO.SDS._GroupSettings = Ext.extend(SYNO.SDS._UserSettings, {
    admingrpsetmtime: 0,
    webapi: {
        get: {
            api: "SYNO.Core.GroupSettings",
            method: "get",
            version: 1
        },
        apply: {
            api: "SYNO.Core.GroupSettings",
            method: "apply",
            version: 1
        }
    },
    constructor: function() {
        SYNO.SDS._UserSettings.superclass.constructor.apply(this, arguments), this.data = SYNO.SDS.initGroupSettings || {}, this.delayedTask = new Ext.util.DelayedTask(this.save, this), this._onCallbackObjs = [], SYNO.SDS.StatusNotifier && this.mon(SYNO.SDS.StatusNotifier, "logout", this.syncSave, this), this.registerUnloadEvent()
    },
    onSaveSuccess: function(t, e) {
        SYNO.SDS._GroupSettings.superclass.onSaveSuccess.apply(this, arguments), Ext.isObject(t) && t.success && t.admingrpsetmtime && (this.admingrpsetmtime = t.admingrpsetmtime)
    },
    onLoadSuccess: function(t, e, i, s) {
        t && e && (this.data = e.data || {}, this.admingrpsetmtime = e.admingrpsetmtime || 0, SYNO.SDS.StatusNotifier && SYNO.SDS.StatusNotifier.fireEvent("syncGroupSettings"))
    },
    syncSave: function(t) {
        SYNO.SDS.StatusNotifier && SYNO.SDS.StatusNotifier.fireEvent("beforeGroupSettingsUnload"), this.modified && !_S("demo_mode") && _S("isLogined") && (this.ajaxTask && this.ajaxTask.remove(), this.sendWebAPI(Ext.apply({
            async: !1,
            timeout: 10,
            params: {
                data: Ext.encode(this.modified)
            },
            callback: this.onSaveSuccess.createDelegate(this, [t])
        }, this.webapi.apply)))
    },
    reload: function(t) {
        _S("is_admin") && t !== this.admingrpsetmtime && (this.admingrpsetmtime = t || 0, this.load())
    }
}), Ext.ns("SYNO.SDS.Utils.Notify"), SYNO.SDS.Utils.Notify.BindEvent = function(t) {
    var e, i, s, n, o, r, a;
    if (t && t.target && "false" != t.target.getAttribute("data-syno-bind")) {
        if (r = (n = t.target).getAttribute("data-syno-param"), Ext.isString(r)) try {
            o = Ext.decode(r)
        } catch (t) {
            SYNO.Debug.error(t), o = {}
        }
        r = n.getAttribute("data-syno-scope"), Ext.isString(r) && !Ext.isEmpty(Ext.getClassByName(r)) && (a = Ext.getClassByName(r)), r = n.getAttribute("data-syno-func"), Ext.isString(r) && Ext.isFunction(Ext.getClassByName(r)) ? Ext.getClassByName(r).call(a, o) : Ext.isString(n.getAttribute("data-syno-app")) ? (s = n.getAttribute("data-syno-app"), Ext.isString(n.getAttribute("data-syno-fn")) && (i = n.getAttribute("data-syno-fn"), o = Ext.apply(o || {}, {
            fn: i
        })), Ext.isString(n.getAttribute("data-syno-tab")) && (e = n.getAttribute("data-syno-tab"), o = Ext.apply(o || {}, {
            tab: e
        })), SYNO.SDS.AppLaunch(s, o)) : Ext.isString(n.getAttribute("data-syno-win")) && (s = n.getAttribute("data-syno-win"), SYNO.SDS.WindowLaunch(s))
    }
}, Ext.namespace("SYNO.SDS.Config"), Ext.namespace("SYNO.SDS.JSLoad"), Ext.define("SYNO.SDS.JSLoader", {
    singleton: !0,
    relaunchHotReloadModule: function(t, e) {
        var i = SYNO.SDS.AppMgr.getByAppName(t);
        if (i && 0 !== i.length) {
            var s = !0,
                n = !1,
                o = void 0;
            try {
                for (var r, a = i[Symbol.iterator](); !(s = (r = a.next()).done); s = !0) {
                    var l = r.value;
                    l.window && l.window.doClose && l.window.doClose(), l.beforeDestroy && l.beforeDestroy(), SYNO.SDS.AppLaunch(t, e, !0), SYNO.Debug("relaunch module named: " + t + " with options: " + JSON.stringify(e))
                }
            } catch (t) {
                n = !0, o = t
            } finally {
                try {
                    s || null == a.return || a.return()
                } finally {
                    if (n) throw o
                }
            }
        }
    },
    listenJSFileBySocket: function() {
        var t = this;
        SYNO.SDS.SocketInst && SYNO.SDS.JSDebug && SYNO.SDS.SocketInst.registerJsFile(function(e, i) {
            window.eval(e);
            var s = !0,
                n = !1,
                o = void 0;
            try {
                for (var r, a = i.ids[Symbol.iterator](); !(s = (r = a.next()).done); s = !0) {
                    var l = r.value,
                        c = Ext.getClassByName(l);
                    c && c.prototype && (c.prototype.jsConfig = SYNO.SDS.Config.FnMap[l].config)
                }
            } catch (t) {
                n = !0, o = t
            } finally {
                try {
                    s || null == a.return || a.return()
                } finally {
                    if (n) throw o
                }
            }
            var u = !0,
                d = !1,
                h = void 0;
            try {
                for (var p, S = i.appIds[Symbol.iterator](); !(u = (p = S.next()).done); u = !0) {
                    var f = p.value;
                    t.relaunchHotReloadModule(f, i.launchAppOptions)
                }
            } catch (t) {
                d = !0, h = t
            } finally {
                try {
                    u || null == S.return || S.return()
                } finally {
                    if (d) throw h
                }
            }
        })
    },
    launchHotReloadMode: function() {
        this.listenJSFileBySocket()
    },
    requestJSFileByScript: function(t, e, i) {
        var s = SYNO.SDS.JSLoad.JSStatus[t],
            n = document.getElementsByTagName("head")[0],
            o = document.createElement("script"),
            r = t;
        r = Ext.urlAppend(t, "v=" + (s && s.version || _S("fullversion"))), Ext.isDefined(SYNO.SDS.JSDebug) && (r = Ext.urlAppend(r, "_dc=" + (new Date).getTime())), SYNO.Debug.debug("JSLoad requesting for  " + t + " by script tag"), o.type = "text/javascript", Ext.isIE ? (o.onready = e, o.onreadystatechange = function() {
            "complete" !== this.readyState && "loaded" !== this.readyState || this.onready()
        }) : o.onload = e, o.async = !0, o.onerror = i, o.src = r, n.appendChild(o)
    },
    requestJSFileByAjax: function(t, e, i) {
        var s = SYNO.SDS.JSLoad.JSStatus[t];
        SYNO.Debug.debug("JSLoad requesting for  " + t + " by ajax"), Ext.Ajax.request({
            method: "GET",
            disableCaching: Ext.isDefined(SYNO.SDS.JSDebug),
            url: Ext.urlAppend(t, "v=" + (s && s.version || _S("fullversion"))),
            extraParams: {
                jsFile: t
            },
            scope: this,
            failure: function(t, s) {
                var n = s.extraParams.jsFile,
                    o = Math.round(5 + 5 * Math.random());
                SYNO.Debug.error(n + ": " + t.status + " " + t.statusText), SYNO.Debug.error("JSLoad request failed: " + n + ", retry after " + o + " seconds"), Ext.defer(this.requestJSFileByAjax, 1e3 * o, this, [n, e, i])
            },
            success: function(t, s) {
                try {
                    var n = s.extraParams.jsFile;
                    SYNO.Debug.debug("JSLoad request successed: " + n), window.execScript ? window.execScript(t.responseText, "JavaScript") : window.eval(t.responseText), e()
                } catch (t) {
                    return SYNO.Debug.error("JSLoad import " + n + " failed: ", t, t.stack), void i(t)
                }
            }
        })
    },
    loadExtraModulesStrings: function(t) {
        var e = [];
        if (t.extraModulesStrings) {
            var i = !0,
                s = !1,
                n = void 0;
            try {
                for (var o, r = t.extraModulesStrings[Symbol.iterator](); !(i = (o = r.next()).done); i = !0) {
                    var a = o.value,
                        l = SYNO.SDS.Config.FnMap[a];
                    l && l.config && e.push(this.StringLoadFn(l.config, a))
                }
            } catch (t) {
                s = !0, n = t
            } finally {
                try {
                    i || null == r.return || r.return()
                } finally {
                    if (s) throw n
                }
            }
        }
        return e
    },
    StringLoadFn: function(t, e) {
        var i = Promise.resolve();
        return t.texts ? i = SYNO.API.RequestPromise({
            api: "SYNO.Core.Desktop.Initdata",
            method: "get",
            version: 1,
            params: {
                action: "get_module_strings",
                jsconfig: {
                    texts: t.texts,
                    jsBaseURL: t.jsBaseURL
                }
            }
        }).then(function(i) {
            SYNO.SDS.Strings[e] = i, t.mappingStringToJsId && (SYNO.SDS.Strings[t.mappingStringToJsId] = SYNO.SDS.Utils.mergeDeep(SYNO.SDS.Strings[t.mappingStringToJsId], i))
        }) : i
    },
    JSLoadFn: function(t) {
        var e = this,
            i = SYNO.SDS.Config.FnMap[t];
        return i ? !0 === i.config.waterfallLoadTexts ? this.StringLoad(i.config, t).then(function() {
            return e.JSLoadFile(i.jsFile)
        }) : Promise.all([this.StringLoad(i.config, t), this.JSLoadFile(i.jsFile)]) : Promise.reject("No such app: " + t)
    },
    StringLoad: function(t, e) {
        if (!0 === t.textsLoaded) return Promise.resolve();
        var i = SYNO.SDS.JSLoad.StringStatus[e];
        if (i && i.promise) return i.promise;
        i = Object.create(null), SYNO.SDS.JSLoad.StringStatus[e] = i;
        var s = this.loadExtraModulesStrings(t);
        return s.push(this.StringLoadFn(t, e)), i.promise = Promise.all(s).then(function() {
            t.textsLoaded = !0, delete SYNO.SDS.JSLoad.StringStatus[e]
        }), i.promise
    },
    JSLoadFile: function(t) {
        if (!SYNO.SDS.Config.JSConfig[t]) return Promise.reject("No such file: " + t);
        if (this.isLoaded(t)) return Promise.resolve();
        var e = SYNO.SDS.JSLoad.JSStatus[t];
        if (e.promise) return e.promise;
        var i = this.getDepends(t);
        return e.loading ? (this.printLoopStat(t, i), Promise.reject("loop detected")) : (e.loading = !0, e.promise = Promise.all(i.map(this.JSLoadFile.bind(this))).then(this.loadJS.bind(this, t)).then(this.afterLoadJS.bind(this, t)), e.promise)
    },
    isLoaded: function(t) {
        var e, i = SYNO.SDS.Config.FnMap,
            s = SYNO.SDS.Config.JSConfig[t],
            n = SYNO.SDS.JSLoad.JSStatus[t];
        for (var o in s)
            if (!/\/\.url$/.exec(o) && i[o].config.version) {
                e = i[o].config.version, n.version != e && (n.loaded = !1, n.version = e);
                break
            } return n.loaded
    },
    getDepends: function(t) {
        var e = SYNO.SDS.Config.JSConfig[t],
            i = [],
            s = [];
        return Ext.iterate(e, function(t, e) {
            i = i.concat(e.depend || []), s = s.concat(t)
        }), i.filter(function(t) {
            return -1 === s.indexOf(t)
        }).map(function(e) {
            if (!SYNO.SDS.Config.FnMap[e]) throw "fn not exist: " + e + ", depend by: " + t;
            return SYNO.SDS.Config.FnMap[e].jsFile
        }).filter(function(t, e, i) {
            return i.indexOf(t) === e && !this.isLoaded(t)
        }.bind(this))
    },
    loadJS: function(t) {
        return this.isLoaded(t) ? Promise.resolve() : new Promise(function(e, i) {
            SYNO.SDS.JSLoader.requestJSFileByScript(t, e, i)
        })
    },
    afterLoadJS: function(t) {
        var e = SYNO.SDS.Config.FnMap,
            i = SYNO.SDS.Config.JSConfig[t],
            s = SYNO.SDS.JSLoad.JSStatus[t];
        for (var n in s.loading = !1, s.promise = null, i)
            if (i.hasOwnProperty(n)) {
                if (!e[n] || "app" !== e[n].config.type && "lib" !== e[n].config.type && "widget" !== e[n].config.type && "standalone" !== e[n].config.type || !0 === e[n].config.webpackUsed) continue;
                try {
                    Ext.getClassByName(n).prototype.jsConfig = e[n].config
                } catch (t) {
                    if (SYNO.Debug.error("JSLoad apply JSConfig to " + n + " failed: ", t), Ext.isDefined(SYNO.SDS.JSDebug)) throw t
                }
            } s.loaded = !0
    },
    printLoopStat: function(t, e) {
        SYNO.Debug.error("=== loop start ==="), SYNO.Debug.error(t, "depends on", e), Ext.each(e, function(t) {
            SYNO.Debug.error(t, "depends on", this.getDepends(t))
        }, this), SYNO.Debug.error("=== loop end ===")
    }
}), SYNO.SDS.JSLoad = function(t, e, i, s) {
    SYNO.SDS.JSLoader.JSLoadFn(t).then(function() {
        Ext.isFunction(e) && e.call(i)
    }, function(t) {
        SYNO.Debug.error(t, t.stack), Ext.isFunction(s) && s.call(i)
    })
}, SYNO.SDS.JSLoad.init = function() {
    SYNO.SDS.Config.FnMap = {}, SYNO.SDS.Config.AutoLaunchFnList = [], SYNO.SDS.Config.LaunchAfterUpgradeFnList = [];
    var t = SYNO.SDS.Config.JSConfig,
        e = SYNO.SDS.Config.FnMap;
    e["SYNO.SDS.VirtualGroup"] = {
        config: {
            title: "Group Icon",
            jsBaseURL: "resources"
        }
    };
    var i = {
        fullpage: 1,
        badge: 2,
        notification: 3,
        tray: 4,
        show_window: 5,
        widget: 1e3
    };

    function s(t, e) {
        "app" === e.type && !0 === e.autoLaunch && SYNO.SDS.Config.AutoLaunchFnList.push({
            appName: t,
            dependName: e.dependApp,
            autoLaunchType: e.autoLaunchType
        })
    }

    function n(t, e) {
        "app" === e.type && !0 === e.upgradeApp && SYNO.SDS.Config.LaunchAfterUpgradeFnList.push(t)
    }

    function o(t, i, s) {
        var n = e[i].config.depend;
        if (s.push(i), Ext.isArray(n)) {
            var r = n.indexOf(t);
            if (r >= 0) return SYNO.Debug.warn("Dependency loop detected: " + t + " <--\x3e " + i), void n.splice(r, 1);
            for (var a = 0; a < n.length; ++a) {
                var l = n[a];
                e[l] ? s.indexOf(l) < 0 && o(t, l, s) : (SYNO.Debug.warn("Dependency missing: " + i + " --\x3e " + l), n.splice(a, 1), --a)
            }
        }
    }! function() {
        var r = [],
            a = function(t) {
                Ext.isString(t.getIconFn) && r.push(t.getIconFn)
            };
        for (var l in t)
            if (t.hasOwnProperty(l)) {
                for (var c in t[l])
                    if (t[l].hasOwnProperty(c)) {
                        if (Ext.isObject(e[c])) {
                            SYNO.Debug.warn(c + " Conflict!!! " + e[c].jsFile + ", " + l);
                            continue
                        }
                        e[c] = {
                            jsFile: l,
                            jsFileConfig: t[l],
                            config: t[l][c]
                        }, Ext.isArray(t[l][c].fb_extern) && Ext.each(t[l][c].fb_extern, a)
                    } if (Ext.isObject(SYNO.SDS.JSLoad.JSStatus[l])) {
                    var u = SYNO.SDS.JSLoad.JSStatus[l],
                        d = _S("fullversion");
                    for (var h in /\/\.url$/.exec(l) && (u.loaded = !0), t[l]) t[l].hasOwnProperty(h) && !/\/\.url$/.exec(h) && e[h] && e[h].config.version && (d = e[h].config.version, u.version != d && (SYNO.SDS.JSLoad.JSStatus[l][h] = !1, u.loaded = !1))
                } else SYNO.SDS.JSLoad.JSStatus[l] = {}, /\/\.url$/.exec(l) && (SYNO.SDS.JSLoad.JSStatus[l].loaded = !0)
            } if (!Ext.isEmpty(r) && e["SYNO.SDS.App.FileStation3.Instance"]) {
            var p = e["SYNO.SDS.App.FileStation3.Instance"].jsFileConfig["SYNO.SDS.App.FileStation3.Instance"];
            p.depend = p.depend.concat(r)
        }
        for (var S in e)
            if (e.hasOwnProperty(S)) {
                if ("standalone" === e[S].config.type || !0 === e[S].config.allowStandalone) {
                    var f = Ext.urlDecode(window.location.search.substr(1)) || {};
                    e[S].config.url = SYNO.SDS.WindowLauncher.Util.getStandaloneLaunchURL(S, f)
                }
                o(S, S, []), s(S, e[S].config), n(S, e[S].config)
            } SYNO.SDS.Config.AutoLaunchFnList.sort(function(t, e) {
            return (Ext.isDefined(i[t.autoLaunchType]) ? i[t.autoLaunchType] : 999) - (Ext.isDefined(i[e.autoLaunchType]) ? i[e.autoLaunchType] : 999)
        })
    }()
}, SYNO.SDS.JSLoad.RemoveJSSatusByAppName = function(t) {
    var e = SYNO.SDS.Config.FnMap[t],
        i = SYNO.SDS.Config.JSConfig;
    e && (SYNO.SDS.JSLoad.JSStatus[e.jsFile] = {}, i[e.jsFile] && (i[e.jsFile].isLoaded = !1))
}, SYNO.SDS.JSLoad.JSStatus = Object.create(null), SYNO.SDS.JSLoad.StringStatus = Object.create(null), Ext.namespace("SYNO.SDS.UIString"), SYNO.SDS.UIString.LoadLanguage = function(t, e, i) {
    var s = ["webapi/entry.cgi?api=SYNO.Core.Desktop.JSUIString&version=1&method=getjs&lang=" + t, "webapi/entry.cgi?api=SYNO.Core.Desktop.UIString&version=1&method=getjs&lang=" + t],
        n = 0;

    function o(t) {
        ++n >= s.length && i()
    }

    function r() {
        "complete" !== this.readyState && "loaded" !== this.readyState || this.onready()
    }
    if ("def" !== t && t !== _S("sys_lang")) {
        var a = document.getElementsByTagName("head")[0];
        Ext.each(s, function(t) {
            var i = t;
            i = Ext.urlAppend(i, "v=" + e), Ext.isDefined(SYNO.SDS.JSDebug) && (i = Ext.urlAppend(i, "_dc=" + (new Date).getTime()));
            var s = document.createElement("script");
            s.type = "text/javascript", Ext.isIE ? (s.onready = o.createCallback(t), s.onreadystatechange = r) : s.onload = o.createCallback(t), s.src = i, a.appendChild(s)
        })
    } else i()
}, SYNO.SDS.UIString.GetLocalizedString = function(t, e) {
    if (!t) return "";
    var i, s, n, o, r = t.split(":", 3);
    return 2 < r.length ? (i = r[0], s = r[1], n = r[2], (o = _TT(i, s, n)) || _T(s, n) || t) : (s = r[0], n = r[1], e && (Ext.isArray(e) || (e = [e]), Ext.each(e, function(t) {
        if (o = _TT(t, s, n), !Ext.isEmpty(o)) return !1
    })), o || _T(s, n) || t)
}, Ext.namespace("SYNO.SDS.AppLaunch"), SYNO.SDS.WindowLaunch = function(t, e, i, s) {
    return new SYNO.SDS.WindowLauncher(SYNO.SDS.WindowLauncher.Util.parseOptions(t, e, i, s)).launch()
}, SYNO.SDS.WindowLaunchToWindow = function(t, e, i) {
    return new SYNO.SDS.WindowLauncher(SYNO.SDS.WindowLauncher.Util.parseOptions(t, e, !1)).launch(i)
};
var getVueAppInstance = function t(e) {
    if (e) {
        if ("AppInstance" === e.$options.name) return e;
        var i = !0,
            s = !1,
            n = void 0;
        try {
            for (var o, r = e.$children[Symbol.iterator](); !(i = (o = r.next()).done); i = !0) {
                var a = t(o.value);
                if (a) return a
            }
        } catch (t) {
            s = !0, n = t
        } finally {
            try {
                i || null == r.return || r.return()
            } finally {
                if (s) throw n
            }
        }
    }
};

function inJsdom() {
    return navigator.userAgent.includes("Node.js") || navigator.userAgent.includes("jsdom")
}

function isObject(t) {
    return "object" === _typeof(t) && null !== t
}

function isString(t) {
    return "string" == typeof t || t instanceof String
}

function getPath(t) {
    return t ? window.location.pathname : "/"
}
Ext.define("SYNO.SDS.WindowLauncher", {
    extend: "Ext.util.Observable",
    validType: ["standalone", "url", "legacy"],
    constructor: function(t) {
        if (Ext.copyTo(this, t, ["className", "param", "url", "type", "isOpenNewWindow", "appConfig"]), !this.appConfig) {
            var e = SYNO.SDS.Config.FnMap[t.className];
            this.appConfig = e.config
        }
    },
    launch: function(t) {
        if (!this.isValidType()) return !1;
        if (this.isLaunchFromURL() && !this.checkLaunchFromURL()) return this.alterNotSupport(), !1;
        var e = this.getLaunchURL();
        return this.isOpenNewWindow ? this.openNewWindow(t, e) : (t || this.maskDesktop(), (t || window).location = e, t || window)
    },
    isValidType: function() {
        return -1 != this.validType.indexOf(this.type)
    },
    openNewWindow: function(t, e) {
        var i = this.appConfig,
            s = i.urlTarget ? i.urlTarget + (i.allowFixedURLTarget ? "" : SYNO.SDS.LaunchTime) : "_blank",
            n = i.windowParam || "";
        return (t || window).open(e, s, n)
    },
    isLaunchFromURL: function() {
        return "url" === this.type
    },
    checkLaunchFromURL: function() {
        return !(SYNO.SDS.QuickConnect.Utils.isInTunnel() && !SYNO.SDS.IsDSMPortalWhiteList(this.className))
    },
    getLaunchParam: function() {
        if (!this.param) return {};
        var t, e = Ext.urlEncode(this.param);
        return Ext.isEmpty(e) ? {} : (t = {
            launchParam: e
        }, this.param.ieMode && (t.ieMode = this.param.ieMode), t)
    },
    getLaunchURL: function() {
        var t, e;
        return t = this.getLaunchParam(), e = this.resolveRelativeURL(this.url), this.appendParam(e, t)
    },
    resolveRelativeURL: function(t) {
        var e = "http" !== t.substr(0, 4).toLowerCase(),
            i = this.appConfig;
        if (!e) return t;
        if (i.port || i.protocol) {
            var s = i.protocol || window.location.protocol,
                n = i.port || window.location.port || "";
            n && (n = ":" + n), SYNO.SDS.QuickConnect.Utils.isInTunnel() && (s = "https", n = ""), t = s + "://" + window.location.hostname + n + t
        }
        return t
    },
    appendParam: function(t, e) {
        var i, s, n = t.split("?");
        n.length > 2 && (n[1] = n.splice(1, n.length - 1).join("?")), i = n[1] ? Ext.urlDecode(n[1]) : {}, s = Ext.apply(i, e);
        var o = n[0],
            r = Ext.urlEncode(s);
        return t = Ext.urlAppend(o, r, !1)
    },
    alterNotSupport: function() {
        new SYNO.SDS.MessageBoxV5({
            modal: !0,
            draggable: !1,
            renderTo: document.body
        }).alert(_T("relayservice", "package_not_supported"), _T("relayservice", "package_not_supported"))
    },
    maskDesktop: function() {
        var t = SYNO.SDS.Desktop.getEl();
        t.addClass("sds-window-v5"), t.addClass("sds-standalone-desktop"), t.mask(_T("common", "loading"), "x-mask-loading x-standalone-loading")
    }
}), Ext.define("SYNO.SDS.WindowLauncher.Util", {
    statics: {
        getStandaloneLaunchURL: function(t, e) {
            var i = SYNO.SDS.Config.FnMap[t];
            if (i) return e = Ext.apply(e || {}, {
                launchApp: t
            }), Ext.urlAppend(window.location.protocol + "//" + window.location.host + window.location.pathname, Ext.urlEncode(e), !i.config.allowURLNoSynoToken)
        },
        parseOptions: function(t, e, i, s) {
            var n = SYNO.SDS.Config.FnMap[t];
            if (!n) return !1;
            var o = "";
            s && s.url ? o = s.url : n.config.url ? o = n.config.url : SYNO.SDS.UrlTag[n.config.urlTag] && (o = SYNO.SDS.UrlTag[n.config.urlTag], !0 === n.config.appendSynoTokenInUrlTag && (o = Ext.urlAppend(o)));
            return !1 !== i && (i = !0), {
                className: t,
                param: e,
                url: o,
                type: s && s.type ? s.type : n.config.allowStandalone ? "standalone" : n.config.type,
                isOpenNewWindow: i,
                appConfig: n.config
            }
        }
    }
}), SYNO.SDS.IsDSMPortalWhiteList = function(t) {
    return t in {
        "SYNO.SDS.PersonalPhotoStation": !0,
        "SYNO.SDS.PhotoStation": !0,
        "SYNO.SDS.SurveillanceStation": !0
    }
}, SYNO.SDS.IsHABlackList = function(t) {
    for (var e = ["SYNO.SDS.EzInternet.Instance"], i = 0; i < e.length; i++)
        if ("SYNO.SDS.EzInternet.Instance" === t) return !0;
    return !1
}, SYNO.SDS.SetVueInstParam = function(t, e) {
    t._isVue && t.setOpenParam && t.setOpenParam(e)
}, SYNO.SDS.AppLaunch = function(t, e, i, s, n) {
    SYNO.Debug.mark(t);
    var o = Array.prototype.slice.call(arguments),
        r = o[0],
        a = o[1],
        l = o.slice(2),
        c = SYNO.SDS.Config.FnMap[r];
    if (c && c.config && c.config.launchApp) {
        var u, d = c.config.launchApp,
            h = a;
        return c.config.launchAppParam && (void 0 === h && (h = {}), Object.assign(h, JSON.parse(c.config.launchAppParam))), (u = SYNO.SDS).AppLaunch.apply(u, [d, h].concat(_toConsumableArray(l)))
    }
    var p, S = null,
        f = SYNO.SDS.Config.FnMap[t],
        m = null,
        g = t,
        _ = function() {
            var i = 0,
                s = SYNO.SDS.AppMgr.getByAppName(t);
            return !0 === p.matchInstanceName ? s.forEach(function(t, s, n) {
                t.instanceName === e.instanceName && (m = t, i++)
            }) : i = s.length, i
        },
        x = function() {
            var t = p.loadingCnt || 0,
                e = _(),
                i = p.allowMultiInstance ? p.maxInstance || 0 : 1;
            return !i || i > t + e
        },
        v = function() {
            var e = SYNO.SDS.AppMgr.getByAppName(t);
            return e.length > 0 ? e[e.length - 1] : null
        };
    if (f && f.config)
        if (p = f.config, _S("ha_running") && SYNO.SDS.IsHABlackList(t)) new SYNO.SDS.MessageBoxV5({
            modal: !0,
            draggable: !1,
            renderTo: document.body
        }).getWrapper().alert(_D("product"), _TT("SYNO.SDS.HA.Instance", "ui", "warning_forbidden_action"));
        else if (SYNO.SDS.Config.CheckCSPRefresh && -1 != SYNO.SDS.Config.CheckCSPRefresh.indexOf(t)) SYNO.SDS.Desktop.getMsgBox().confirm(_D("product"), _T("pkgmgr", "csp_need_refresh"), function(o) {
        if ("yes" !== o) {
            var r = SYNO.SDS.Config.CheckCSPRefresh.indexOf(t);
            SYNO.SDS.Config.CheckCSPRefresh.splice(r, 1), SYNO.SDS.AppLaunch(t, e, i, s, n)
        } else window.location.href = "/"
    }, this);
    else if (e && e.className && (g = e.className), SYNO.SDS.StatusNotifier.isAppEnabled(g) && SYNO.SDS.StatusNotifier.isAppLaunchable(g))
        if ("url" === p.type || "standalone" === p.type && !_S("standalone") || "legacy" === p.type && "url" === p.urlDefMode) SYNO.SDS.WindowLaunch(t, e, !_S("rewriteApp") && "url" !== p.type);
        else if ("standalone" === p.type || "app" === p.type || "legacy" === p.type) {
        if (SYNO.SDS.WindowMgr.allHided) return SYNO.SDS.WindowMgr.toggleAllWin(), void SYNO.SDS.AppLaunch.defer(1e3, this, arguments);
        if (SYNO.SDS.WindowMgr.exposeMask) return SYNO.SDS.WindowMgr.exposeWindow(), void SYNO.SDS.AppLaunch.defer(1e3, this, arguments);
        if (e = e || {}, Ext.isString(e) && (e = Ext.urlDecode(e)), i = i && (p.allowMultiInstance || !1), !_S("standalone") && !0 !== p.hideTaskBtn && Ext.isDefined(p.appWindow) && (i && x() || !_() && !p.loadingCnt) && (S = SYNO.SDS.TaskButtons.add(t, p.appWindow)).setState("loading"), Ext.isNumber(p.loadingCnt) || (p.loadingCnt = 0), p.loadingCnt++, _S("standalone")) {
            var y = SYNO.SDS.Config.FnMap[SYNO.SDS.Session.standaloneAppName].config;
            if (!0 === y.webpackUsed);
            else {
                var w = s,
                    b = SYNO.SDS.Desktop.getEl(),
                    T = ["sds-window-v5", "sds-window-init-loading", "sds-standalone-desktop"];
                y && Ext.isString(y.desktopcls) && T.push(y.desktopcls), b.addClass(T), y && !0 !== y.preventDesktopMask && b.mask(_T("common", "loading"), "x-mask-loading x-standalone-loading"), s = function() {
                    w && w.call(n || window)
                }
            }
        }
        SYNO.SDS.JSLoad(t, function o() {
            if (!0 !== _S("webpackUsed")) {
                if (_S("standalone")) {
                    var r = SYNO.SDS.Desktop.getEl();
                    r.unmask(), r.removeClass(["sds-window-v5", "sds-window-init-loading"])
                }
                var a, l, c, u;
                try {
                    var d;
                    if (SYNO.SDS.WindowMgr.allHided) return SYNO.SDS.WindowMgr.toggleAllWin(), void SYNO.SDS.StatusNotifier.on("allwinrestored", o, this, {
                        single: !0
                    });
                    p.loadingCnt--;
                    try {
                        d = Ext.getClassByName(t)
                    } catch (t) {}
                    if (d || "legacy" !== p.type || (c = p.url, u = "".concat("Ext.namespace('{0}');", "{0} = Ext.extend(SYNO.SDS.AppInstance, {", "appWindowName: '{0}.MainWindow'", "});", "{0}.MainWindow = Ext.extend(SYNO.SDS.LegacyAppWindow, {", "constructor: function(config) {", "{0}.MainWindow.superclass.constructor.call(this, Ext.apply({", "url: '{1}'", "}, config));", "}", "});", "{0}.prototype.jsConfig = SYNO.SDS.Config.FnMap['{0}'].config;", "{0}.MainWindow.prototype.jsConfig = SYNO.SDS.Config.FnMap['{0}'].config;"), window.execScript ? window.execScript(String.format(u, t, c), "JavaScript") : window.eval(String.format(u, t, c)), d = Ext.getClassByName(t)), S || i && x() || !(l = m || v()) || (l.open(e), SYNO.SDS.SetVueInstParam(l, e), 0)) {
                        if (d.prototype instanceof Vue) {
                            var h = new d,
                                f = document.createElement("div"),
                                g = document.createDocumentFragment();
                            return g.appendChild(f), h.$mount(f), (a = getVueAppInstance(h)) && (a.$props && a.$props.fullsize ? document.querySelector("body").appendChild(g) : document.querySelector("#sds-desktop").appendChild(g), a.open(Ext.copyTo({
                                taskButton: S
                            }, e, ["autoCenter", "instanceName"])), SYNO.SDS.SetVueInstParam(a, e), SYNO.SDS.Desktop && h && SYNO.SDS.Desktop.appendChild(h), SYNO.Debug.measure(t)), void(s && s.call(n || window, a))
                        }
                        if (!(d.prototype instanceof SYNO.SDS.AppInstance)) return void SYNO.Debug.error(t + " is not extends from AppInstance.");
                        if (!1 === function(t, e) {
                                return !(!Ext.isObject(e) || !e.is_cms_open) || SYNO.SDS.StatusNotifier.isAppEnabled(t)
                            }(t, e)) return;
                        (a = new d(Ext.copyTo({
                            taskButton: S
                        }, e, ["autoCenter", "instanceName"]))).open(e), SYNO.SDS.SetVueInstParam(a, e)
                    }
                } catch (e) {
                    if (SYNO.Debug.error(t + " launch failed: ", e, e.stack), Ext.isDefined(SYNO.SDS.JSDebug)) throw e;
                    return
                }
                if (a = m || v(), s) {
                    var _ = !0;
                    a && (_ = a._isVue ? a._isDestroyed : a.isDestroyed), s.call(n || window, _ ? null : a)
                }
                SYNO.Debug.measure(t)
            }
        })
    } else SYNO.Debug.error(t + " is not app type.")
}, Ext.define("SYNO.SDS.Utils.Notify.Badge", {
    extend: "Ext.BoxComponent",
    badgeNum: 0,
    alignPos: "br-br",
    alignOffset: [0, 0],
    badgeClassName: "sds-application-notify-badge-num",
    badgeHeight: 20,
    badgeWidth: 20,
    disableAnchor: !1,
    hideNum: !0,
    constructor: function(t) {
        (t = t || {}).badgeClassName && t.badgeClassName != this.badgeClassName && (this.badgeHeight = 10, this.badgeWidth = 10), this.callParent([t]), this.alignOffset && (this.oriAlignOffset = this.alignOffset.slice(0))
    },
    onRender: function(t, e) {
        this.container.badgeEl || (this.el = new Ext.Element(document.createElement("div")), this.el.id = Ext.id(), this.container.badgeEl = this.el, this.el.addClass(this.badgeClassName)), this.setNum(this.badgeNum), this.callParent([t, e]), this.updateBadgePos()
    },
    afterRender: function() {
        this.callParent(arguments), this.updateBadgePos()
    },
    bounceBadge: function() {
        0 !== this.badgeNum && (this.isBouncing = !0, Ext.isIE9m ? (this.orgX = this.el.getX(), this.orgY = this.el.getY(), this.el.shift({
            x: this.orgX,
            y: this.orgY - 8,
            duration: 0,
            opacity: .3
        }), this.el.shift({
            width: this.badgeWidth,
            height: this.badgeHeight,
            x: this.orgX,
            y: this.orgY,
            easing: "bounceOut",
            duration: .6,
            opacity: 1,
            callback: function() {
                this.isBouncing = !1
            },
            scope: this
        })) : (this.el.setStyle("opacity", 1), this.el.addClass("bounce-effect"), Ext.defer(function() {
            this.el.removeClass("bounce-effect"), this.isBouncing = !1
        }, 1e3, this)))
    },
    setNum: function(t) {
        var e, i = this.badgeNum;
        this.el && (t = t || 0, this.badgeNum = t, !this.hideNum && this.el && (t > 99 ? (t = 100, e = 100) : e = t, Math.min(i, 100) !== t && this.el.update(e)), this.setBadgeVisible(t > 0), i !== t && (this.el.setARIA({
            role: "presentation",
            label: t > 0 ? String.format(_T("notification", "accessible_unread_messages"), this.badgeNum) : ""
        }), this.bounceBadge()))
    },
    setNumWithAutoPos: function(t) {
        this.alignOffset[0] = t < 10 ? this.oriAlignOffset[0] + 2 : t < 100 ? this.oriAlignOffset[0] + 6 : this.oriAlignOffset[0] + 10, this.setNum(t)
    },
    setBadgeVisible: function(t) {
        this.el.setStyle("opacity", t ? 1 : 0)
    },
    updateBadgePos: function() {
        !this.el || this.isBouncing || this.disableAnchor || this.el.anchorTo(this.container, this.alignPos, this.alignOffset)
    }
}), Ext.namespace("SYNO.SDS.ActionPrivilege"), SYNO.SDS.ActionPrivilege.isUserHasPrivilege = function(t) {
    return !!_S("is_admin") || !!(SYNO.SDS.ActionPrivilege.AllowList && 0 < SYNO.SDS.ActionPrivilege.AllowList.length && -1 != SYNO.SDS.ActionPrivilege.AllowList.indexOf(t))
}, inJsdom() ? window.SYNO = {
    SDS: {}
} : Ext.namespace("SYNO.SDS.Socket"), SYNO.SDS.Socket = function() {
    function t() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            i = e.isGuest,
            s = e.standaloneMode;
        _classCallCheck(this, t);
        var n = window.location.protocol + "//" + window.location.host;
        this.eventsTable = Object.create(null), this._socket = io.connect("".concat(n), {
            path: getPath(s) + "/synoscgi.sock/socket.io",
            query: {
                SynoToken: SYNO.SDS.Session.SynoToken,
                UserType: i ? "guest" : "user"
            }
        }), this._socket.on("error", this.onError.bind(this)), this._socket.on("collect_event", this.onCollectEvent.bind(this))
    }
    return _createClass(t, [{
        key: "disconnect",
        value: function() {
            this._socket.connected && this._socket.disconnect()
        }
    }, {
        key: "_compositeSDKEventName",
        value: function(t) {
            return "SDK:".concat(t)
        }
    }, {
        key: "_compositeWebAPIEventName",
        value: function(t) {
            var e = t.api,
                i = t.method,
                s = t.version,
                n = t.custom,
                o = "".concat(e, ":").concat(s, ":").concat(i);
            return n && (o += ":".concat(n)), o
        }
    }, {
        key: "registerJsFile",
        value: function(t) {
            this._socket.on("_js_file", t)
        }
    }, {
        key: "onError",
        value: function(t) {
            SYNO.Debug.error(t)
        }
    }, {
        key: "onCollectEvent",
        value: function(t) {
            this.eventsTable[t] && this._socket.emit("listening", t)
        }
    }, {
        key: "checkSystemError",
        value: function(t) {
            if (!t || !t.error) return !1;
            var e;
            switch (t.error.code) {
                case 107:
                    e = "relogin";
                    break;
                case 119:
                    if (SYNO.SDS.HandShake.IsSupport()) break;
                    e = "unauth";
                    break;
                case 106:
                    if (SYNO.SDS.HandShake.IsSupport()) break;
                case 125:
                    e = "timeout";
                    break;
                case 150:
                    e = "errorip"
            }
            return SYNO.SDS.Utils.CheckServerErrorString(e)
        }
    }, {
        key: "requestWebAPI",
        value: function(t) {
            var e = this;
            return new Promise(function(i, s) {
                e._socket.emit("request_webapi", t.api, t.version, t.method, t.params, function(n) {
                    var o = n.success,
                        r = n.data;
                    o || (r = n.error), SYNO.API.CheckResponse(o, r, t, n) && !e.checkSystemError(n) ? i(n) : s(n)
                })
            })
        }
    }, {
        key: "register",
        value: function(t, e, i) {
            var s = "";
            if (isString(t)) s = this._compositeSDKEventName(t);
            else {
                if (i) {
                    var n = "[Socket] " + t.api + " :" + t.method;
                    SYNO.Debug.mark(n), this.requestWebAPI(t).then(function(t) {
                        e(t), SYNO.Debug.measure(n)
                    })
                }
                s = this._compositeWebAPIEventName(t)
            }
            this.eventsTable[s] = !0, this._socket.on(s, e)
        }
    }, {
        key: "unregister",
        value: function(t, e) {
            var i = "";
            i = isString(t) ? this._compositeSDKEventName(t) : this._compositeWebAPIEventName(t), this.eventsTable[i] = !1, this._socket.off(i, e)
        }
    }, {
        key: "registerSDKEvent",
        value: function(t, e) {
            SYNO.Assert(isString(t)), this.register(t, e, !1)
        }
    }, {
        key: "registerWebAPIEvent",
        value: function(t, e, i) {
            SYNO.Assert(isObject(t)), this.register(t, e, i)
        }
    }, {
        key: "on",
        get: function() {
            return this.register
        }
    }, {
        key: "un",
        get: function() {
            return this.unregister
        }
    }]), t
}(), inJsdom() && (module.exports = SYNO.SDS.Socket), Ext.define("SYNO.SDS._System", {
    extend: "Ext.Component",
    isDifferentNode: !1,
    nodeData: {},
    Reboot: function() {
        SYNO.SDS.System.RebootWithMsg()
    },
    RebootWithNode: function(t) {
        this.nodeData = t, this.isDifferentNode = t && t.isDifferentNode;
        var e = "ha" == this.nodeData.node ? this.nodeData.msg.reboot.ha : "active" == this.nodeData.node ? this.nodeData.msg.reboot.active : this.nodeData.msg.reboot.passive;
        SYNO.SDS.System.RebootMsgBox(e)
    },
    RebootWithMsg: function(t) {
        var e = SYNO.SDS.System;
        "yes" !== _D("support_dual_head", "no") ? _S("manage_pw_btn_in_ha_pkg") ? e._launchHA() : _S("ha_support_pw_btn") ? SYNO.SDS.RebootPowerOff.HAShow(this, "reboot", function(t) {
            var e = {
                isDifferentNode: !1,
                node: "ha",
                type: "reboot",
                msg: t.msg,
                can_switchover: t.can_switchover
            };
            SYNO.SDS.System.RebootWithNode(e)
        }) : SYNO.SDS.System.RebootMsgBox(t) : e._launchAHA()
    },
    RebootMsgBox: function(t) {
        var e = SYNO.SDS.System;
        SYNO.SDS.Desktop.hide(), SYNO.SDS.Desktop.getMsgBox().confirm(_D("product"), t || _JSLIBSTR("uicommon", "reboot_warn"), function(t) {
            "yes" === t ? e._rebootSystem(!1) : "no" === t && SYNO.SDS.Desktop.show()
        }, e)
    },
    PowerOff: function() {
        SYNO.SDS.System.PowerOffWithMsg()
    },
    PowerOffWithNode: function(t) {
        this.nodeData = t, this.isDifferentNode = t && t.isDifferentNode;
        var e = "ha" === this.nodeData.node ? this.nodeData.msg.shutdown.ha : "active" == this.nodeData.node ? this.nodeData.msg.shutdown.active : this.nodeData.msg.shutdown.passive;
        SYNO.SDS.System.PowerOffMsgBox(e)
    },
    PowerOffWithMsg: function(t) {
        var e = SYNO.SDS.System;
        "yes" !== _D("support_dual_head", "no") ? _S("manage_pw_btn_in_ha_pkg") ? e._launchHA() : _S("ha_support_pw_btn") ? SYNO.SDS.RebootPowerOff.HAShow(this, "reboot", function(t) {
            var e = {
                isDifferentNode: !1,
                node: "ha",
                type: "poweroff",
                msg: t.msg,
                can_switchover: t.can_switchover
            };
            SYNO.SDS.System.PowerWithNode(e)
        }) : SYNO.SDS.System.PowerOffMsgBox(t) : e._launchAHA()
    },
    PowerOffMsgBox: function(t) {
        var e = SYNO.SDS.System;
        SYNO.SDS.Desktop.hide(), SYNO.SDS.Desktop.getMsgBox().confirm(_D("product"), t || _JSLIBSTR("uicommon", "shutdown_warn"), function(t) {
            "yes" === t ? e._shutdownSystem(!1) : "no" === t && SYNO.SDS.Desktop.show()
        }, e)
    },
    WaitForBootUp: function() {
        SYNO.SDS.Desktop.hide(), SYNO.SDS.System._rebootSystem(!1, !1, !0, !1)
    },
    Logout: function() {
        SYNO.SDS.StatusNotifier.fireEvent("logout"), window.onbeforeunload = SYNO.SDS.onBasicBeforeUnload;
        try {
            SYNO.SDS.Utils.Logout.action()
        } catch (t) {}
    },
    FirmwareUpgradeReboot: function() {
        var t = SYNO.SDS.System;
        SYNO.SDS.Desktop.hide(), _S("ha_support_pw_btn") && (this.nodeData = {
            isDifferentNode: !1,
            node: "ha",
            type: "reboot"
        }, this.isDifferentNode = this.nodeData && this.nodeData.isDifferentNode), t._rebootSystem(!1, void 0, void 0, !0)
    },
    _launchHA: function() {
        SYNO.SDS.Desktop.getMsgBox().confirm(_D("product"), _TT("SYNO.SDS.HA.Instance", "ui", "warning_forbid_power_option"), function(t) {
            "yes" === t && SYNO.SDS.AppLaunch("SYNO.SDS.HA.Instance")
        })
    },
    _launchAHA: function() {
        SYNO.SDS.Desktop.getMsgBox().confirm(_D("product"), _TT("SYNO.SDS.AHA.Instance", "uicommon", "warning_forbid_power_option"), function(t) {
            "yes" === t && SYNO.SDS.AppLaunch("SYNO.SDS.AHA.Instance")
        })
    },
    _waitHAStatus: function() {
        var t = this,
            e = t.addTask({
                interval: 5e3,
                run: function() {
                    t.sendWebAPI({
                        api: "SYNO.SHA.Panel.Overview",
                        version: 1,
                        method: "load",
                        scope: this,
                        callback: function(t, i, s) {
                            t && i ? !0 !== i.ha.passive_is_rebooting_triggered_by_webapi && !0 !== i.ha.passive_is_shutting_down_triggered_by_webapi && "desc_passive_offline" !== i.ha.description[0] || (SYNO.SDS.Desktop.getMsgBox().hide(), SYNO.SDS.Desktop.show(), e.stop()) : e.stop()
                        }
                    })
                }
            }).start()
    },
    _rebootSystem: function(t, e, i, s) {
        var n, o = !0 === i ? _T("login", "error_system_getting_ready") : _JSLIBSTR("uicommon", "system_reboot").replace(/_DISKSTATION_/g, _D("product"));
        this.isDifferentNode ? o = _TT("SYNO.SDS.HA.Instance", "ui", "rebooting_" + this.nodeData.node) : _S("ha_support_pw_btn") && "active" === this.nodeData.node && this.nodeData.can_switchover && "poweroff" === this.nodeData.type && (o = this.nodeData.msg.shutting_down.active), SYNO.SDS.Desktop.getMsgBox().show({
            wait: !0,
            closable: !1,
            maxWidth: 300,
            title: _D("product"),
            msg: o
        }), n = !1 === t && !1 === e ? "skip_cmd" : "reboot", _S("ha_support_pw_btn") && "poweroff" === this.nodeData.type && "active" === this.nodeData.node && this.nodeData.can_switchover && (n = "shutdown"), s = s || !1, this._haltSystem(n, t, s, function() {
            var t, e = 0,
                i = 1;
            this.isDifferentNode ? this._waitHAStatus() : ("skip_cmd" === n && (e = 1), _S("ha_support_pw_btn") && (i = 1), t = this.addAjaxTask({
                preventHalt: !0,
                interval: 5e3,
                autoJsonDecode: !0,
                url: "webman/pingpong.cgi",
                startTime: (new Date).getTime(),
                timeLimit: 6e5,
                quickConnectTimeout: 15e3,
                scope: this,
                success: function(s, n) {
                    var o = (new Date).getTime();
                    SYNO.SDS.QuickConnect.Utils.isInTunnel() && o - n.startTime > n.quickConnectTimeout && e <= 0 && (e = i), e < i ? e = 0 : s && s.boot_done && (t.stop(), window.location.href = "/")
                },
                failure: function(t, i) {
                    var s = (new Date).getTime();
                    !i.timeoutNotified && s - i.startTime > i.timeLimit && (SYNO.SDS.Desktop.getMsgBox().show({
                        closable: !1,
                        maxWidth: 300,
                        title: _D("product"),
                        msg: _JSLIBSTR("uicommon", "system_reboot_timeout").replace(/_DISKSTATION_/g, _D("product"))
                    }), i.timeoutNotified = !0), e++
                }
            }).start())
        }, this)
    },
    _shutdownSystem: function(t, e) {
        if (!this.isDifferentNode) {
            if (_S("ha_support_pw_btn") && "active" === this.nodeData.node && this.nodeData.can_switchover) return this._rebootSystem(t);
            SYNO.SDS.Desktop.getMsgBox().show({
                closable: !1,
                maxWidth: 300,
                title: _D("product"),
                msg: _JSLIBSTR("uicommon", "system_poweroff").replace(/_DISKSTATION_/g, _D("product"))
            })
        }
        this._haltSystem("shutdown", t, !1, function() {
            if (this.isDifferentNode) return SYNO.SDS.Desktop.getMsgBox().show({
                wait: !0,
                closable: !1,
                maxWidth: 300,
                title: _D("product"),
                msg: _TT("SYNO.SDS.HA.Instance", "ui", "shutting_down_" + this.nodeData.node + "_desc")
            }), void this._waitHAStatus()
        }, this)
    },
    _confirmCache: function() {
        if (!1 !== SYNO.SDS.UserSettings.getProperty("Personal", "cacheShutdownQuery")) {
            var t, e, i = Ext.id();
            SYNO.SDS.Desktop.getMsgBox().hide(), e = '&nbsp<a class="link-font" id="' + i + '" href="#">' + _T("volume", "storage_manager") + " </a>", (t = new SYNO.SDS.CacheConfirmMessage({
                modal: !0,
                draggable: !1,
                renderTo: document.body,
                scope: this
            })).showMsg({
                title: _D("product"),
                msg: String.format(_T("volume", "cache_shutdown_warn"), e) + "</br>",
                buttons: {
                    ok: _T("volume", "cache_shutdown"),
                    cancel: !0
                },
                fn: function(e) {
                    "ok" === e ? (t.checkbox.checked && (SYNO.SDS.UserSettings.setProperty("Personal", "cacheShutdownQuery", !1), SYNO.SDS.UserSettings.syncSave()), this._shutdownSystem(!0)) : SYNO.SDS.Desktop.show()
                },
                closable: !1,
                minWidth: 250,
                scope: this
            }), this.mon(Ext.fly(i), "click", function() {
                SYNO.SDS.AppLaunch("SYNO.SDS.StorageManager.Instance", Ext.apply({}, {
                    fn: "SYNO.SDS.StorageManager.SsdCache.Main"
                })), t.close(), SYNO.SDS.Desktop.show()
            }, this, {
                single: !0
            })
        } else this._shutdownSystem(!0)
    },
    _haltSystem: function(t, e, i, s, n) {
        if ("skip_cmd" !== (t = t || "reboot")) {
            var o = "SYNO.Core.System",
                r = t,
                a = {
                    force: !!e,
                    local: !0,
                    firmware_upgrade: !!i,
                    cache_check_shutdown: "shutdown" === t
                };
            _S("ha_support_pw_btn") && (o = "SYNO.SHA.Panel.Action", r = "active" === this.nodeData.node ? t + "_active" : "ha" === this.nodeData.node ? t + "_ha" : t + "_passive", a.mode = r, a.is_skip_soft = e), SYNO.API.Request({
                api: o,
                method: r,
                version: 1,
                relay_node: this.nodeData.node,
                params: a,
                callback: function(e, o) {
                    var r = "reboot" === t ? _T("system", "running_tasks_confirm_reboot") : _T("system", "running_tasks_confirm_shutdown");
                    if (_S("ha_support_pw_btn") && e && !1 === o.success) {
                        var a = SYNO.SDS.HA.GenErrMsg(o.errinfo, this);
                        SYNO.SDS.Desktop.getMsgBox().alert(_D("product"), a, function(t) {
                            SYNO.SDS.Desktop.show()
                        }, this)
                    } else {
                        var l = o.errors;
                        if (!1 === e && l.blockingTasks) {
                            var c = this.getTasks(l.blockingTasks);
                            SYNO.SDS.Desktop.getMsgBox().alert(_D("product"), _T("system", "running_tasks_warning") + "<br><br>" + c + "<br><br>" + _T("system", "try_later_warning"), function(t) {
                                SYNO.SDS.Desktop.show()
                            }, this)
                        } else {
                            if (!1 === e && l.runningTasks) {
                                var u, d = l.runningTasks,
                                    h = 0 <= d.indexOf("volume:cache_shutdown_warn");
                                return d.remove("volume:cache_shutdown_warn"), void(0 < d.length ? (u = this.getTasks(d), SYNO.SDS.Desktop.getMsgBox().confirm(_D("product"), r + "<br><br>" + u, function(e) {
                                    "yes" === e ? "shutdown" === t ? h ? this._confirmCache() : this._shutdownSystem(!0) : this._rebootSystem(!0, void 0, void 0, i) : "no" === e && SYNO.SDS.Desktop.show()
                                }, this)) : "shutdown" === t ? this._confirmCache() : this._rebootSystem(!0, void 0, void 0, i))
                            }
                            this._beforeHaltSystem(s, n)
                        }
                    }
                },
                scope: this
            })
        } else this._beforeHaltSystem(s, n)
    },
    CountCharInStr: function(t, e) {
        var i = 0,
            s = 0;
        for (s = 0; s < t.length; ++s) e == t[s] && i++;
        return i
    },
    getTasks: function(t) {
        var e, i, s = [];
        return Ext.each(t, function(t) {
            if (-1 === t.indexOf(":")) s.push(t);
            else {
                if (e = t.split(":"), 1 === this.CountCharInStr(t, ":")) i = 0 === _T(e[0], e[1]).length ? _JSLIBSTR(e[0], e[1]) : _T(e[0], e[1]);
                else {
                    if (2 !== this.CountCharInStr(t, ":")) return !0;
                    i = _TT(e[0], e[1], e[2])
                }
                s.push(i)
            }
        }, this), s.join("<br> ")
    },
    _beforeHaltSystem: function(t, e) {
        this.isDifferentNode || (SYNO.SDS.StatusNotifier.fireEvent("halt"), window.onbeforeunload = null), t && t.apply(e)
    }
}), Ext.define("SYNO.SDS.Utils.Logout", {
    statics: {
        logoutTriggered: !1,
        reserveQueryString: !1,
        action: function(t, e, i, s) {
            this.logoutTriggered || (!0 === i && (SYNO.SDS.Desktop && SYNO.SDS.Desktop.hide(), Ext.getBody().mask().addClass("desktop-timeout-mask")), this.logout(t, e, s))
        },
        showMessage: function(t) {
            return new Promise(function(e, i) {
                Ext.isDefined(t) ? (Ext.getBody().unmask(), Ext.getClassByName("SYNO.SDS.StatusNotifier") && SYNO.SDS.StatusNotifier.fireEvent("halt"), SYNO.SDS.AppMgr.getByAppName("SYNO.SDS.AdminCenter.Application").concat(SYNO.SDS.AppMgr.getByAppName("SYNO.SDS.LogCenter.Instance")).forEach(function(t) {
                    t && t.window && t.window.closable && t.window.close()
                }), SYNO.SDS.Desktop.getMsgBox().alert("", t, e, this)) : e()
            })
        },
        logout: function(t, e, i) {
            var s = this,
                n = function() {
                    Ext.isSafari && Ext.isMac ? s.redirect(i).defer(300, s) : s.redirect(i)
                },
                o = function() {
                    !0 === t && (window.onbeforeunload = null), !1 !== i && "azure_sso" === Ext.util.Cookies.get("login_type") && SYNO.SDS.AzureSSOUtils.logout(), SYNO.SDS.CrossPortStorage.SetItem("currentLoginUser", "", n, s)
                };
            s.logoutTriggered = !0, SYNO.SDS.SocketInst && SYNO.SDS.SocketInst.disconnect(), s.showMessage(e).then(o.bind(s), o.bind(s)).catch(o.bind(s))
        },
        setConfig: function(t) {
            Ext.apply(this, t)
        },
        doRefresh: function() {
            if (this.reserveQueryString) window.location.reload(!0);
            else {
                var t = window.location.href;
                window.location.href = window.location.pathname, t === window.location.href && window.setTimeout(function() {
                    window.location.reload(!0)
                }, 100)
            }
        },
        doLogout: function() {
            synowebapi.request({
                url: "webapi/entry.cgi?api=SYNO.API.Auth",
                requestFormat: "raw",
                responseFormat: "raw",
                method: "GET",
                params: {
                    version: 7,
                    method: "logout"
                },
                scope: this,
                callback: function() {
                    this.doRefresh()
                }
            })
        },
        redirect: function(t) {
            var e = this;
            if (!1 === t) {
                var i = new XMLHttpRequest;
                i.onreadystatechange = function() {
                    if (4 === i.readyState) {
                        if (200 === i.status)
                            if (!0 === JSON.parse(i.response).success) return void e.doRefresh();
                        e.doLogout()
                    }
                }, i.open("POST", "webapi/auth.cgi?api=SYNO.API.Auth&version=6&method=token", !0), i.send()
            } else e.doLogout()
        }
    }
}), SYNO.SDS.Utils.CheckServerErrorString = function(t, e) {
    var i, s = !0;
    if (t && Ext.isEmpty(e)) {
        switch (t = Ext.util.Format.trim(t)) {
            case "timeout":
                i = _JSLIBSTR("uicommon", "error_timeout"), s = !1;
                break;
            case "unauth":
                i = _JSLIBSTR("uicommon", "error_unauth"), s = !1;
                break;
            case "noprivilege":
                i = _JSLIBSTR("uicommon", "error_noprivilege");
                break;
            case "relogin":
                i = _JSLIBSTR("uicommon", "error_relogin");
                break;
            case "errorip":
                i = void 0;
                break;
            default:
                i = _JSLIBSTR("uicommon", "error_system")
        }
        return SYNO.SDS.Utils.Logout.action(!0, i, !0, s), !0
    }
    return !1
}, SYNO.SDS.Utils.CheckServerError = function(t) {
    var e, i;
    if (!t || !t.getResponseHeader) return !1;
    try {
        e = t.getResponseHeader("x-request-error") || t.getResponseHeader("X-Request-Error")
    } catch (i) {
        e = t.getResponseHeader["x-request-error"] || t.getResponseHeader["X-Request-Error"]
    }
    try {
        i = t.getResponseHeader("X-SYNO-SOURCE-ID")
    } catch (t) {
        i = void 0
    }
    return !1 !== SYNO.SDS.HandShake.CheckServerError(t) && SYNO.SDS.Utils.CheckServerErrorString(e, i)
}, Ext.define("SYNO.SDS.CacheConfirmMessage", {
    extend: "SYNO.SDS.MessageBoxV5",
    checkbox: null,
    onRender: function() {
        this.callParent(arguments), this.checkbox = new SYNO.ux.Checkbox({
            xtype: "syno_checkbox",
            htmlEncode: !1,
            boxLabel: _T("volume", "cache_shutdown_remind"),
            renderTo: this.bodyEl,
            scope: this
        }), this.addManagedComponent(this.checkbox)
    }
}), Ext.define("SYNO.ux.MessageComboBox", {
    extend: "SYNO.ux.ComboBox",
    listClass: "syno-ux-combobox-list syno-ux-message-combobox-list",
    constructor: function(t) {
        var e, i;
        this.displayField = t.displayField || "display", this.descriptionField = t.descriptionField || "description", i = 'ext:qtip="{' + this.descriptionField + ':htmlEncode}"', e = {
            tpl: new Ext.XTemplate('<tpl for=".">', "<div " + i + ' class="x-combo-list-item" role="option" aria-label="{' + this.displayField + '}" id="{[Ext.id()]}" style="height: 52px">', "<div " + i + ' class="sds-combo-list-item-name">{' + this.displayField + "}</div>", "<div " + i + ' class="sds-combo-list-item-description">{' + this.descriptionField + "}</div>", "</div>", "</tpl>")
        }, this.callParent([Ext.apply(e, t)])
    }
}), Ext.reg("syno_message_combobox", SYNO.ux.MessageComboBox), Ext.define("SYNO.ux.StorageComboBox", {
    extend: "SYNO.ux.MessageComboBox",
    constructor: function() {
        SYNO.Debug.warn("+++ SYNO.ux.StorageComboBox (syno_storage_combobox) is deprecated, please use SYNO.ux.MessageComboBox (syno_message_combobox) instead."), this.callParent(arguments)
    }
}), Ext.reg("syno_storage_combobox", SYNO.ux.StorageComboBox), Ext.ns("SYNO.SDS.Utils"), SYNO.SDS.Utils.getPunyHostname = function() {
    var t, e = [],
        i = location.hostname.split(".");
    for (t = 0; t < i.length; ++t) e.push(SYNO.SDS.Utils.PunyCode.encode(i[t], !0));
    return e.join(".")
}, SYNO.SDS.Utils.getPunyHost = function() {
    var t, e = SYNO.SDS.Utils.getPunyHostname();
    return t = location.protocol + "//" + e, location.port && (t += ":" + location.port), t + "/"
}, SYNO.SDS.Utils.getPunyBaseURL = function() {
    var t = SYNO.SDS.Utils.getPunyHost();
    return -1 != (t += location.pathname).indexOf("?") && (t = t.substring(0, t.indexOf("?"))), (t = t.substring(0, t.lastIndexOf("/"))) + "/"
}, SYNO.SDS.Utils.PunyCode = function() {
    var t = 36,
        e = 700,
        i = 1,
        s = 26,
        n = 38,
        o = 2147483647;

    function r(t) {
        for (var e, i, s = [], n = 0, o = t.length; n < o;) {
            if (55296 == (63488 & (e = t.charCodeAt(n++)))) {
                if (i = t.charCodeAt(n++), 55296 != (64512 & e) || 56320 != (64512 & i)) throw new RangeError("UTF-16(decode): Illegal UTF-16 sequence");
                e = ((1023 & e) << 10) + (1023 & i) + 65536
            }
            s.push(e)
        }
        return s
    }

    function a(t, e) {
        return t + 22 + 75 * (t < 26) - ((0 !== e) << 5)
    }

    function l(o, r, a) {
        var l;
        for (o = a ? Math.floor(o / e) : o >> 1, o += Math.floor(o / r), l = 0; o > (t - i) * s >> 1; l += t) o = Math.floor(o / (t - i));
        return Math.floor(l + (t - i + 1) * o / (o + n))
    }
    return {
        decode: function(e, n) {
            var r, a, c, u, d, h, p, S, f, m, g, _, x, v, y = [],
                w = [],
                b = e.length;
            for (r = 128, c = 0, u = 72, (d = e.lastIndexOf("-")) < 0 && (d = 0), h = 0; h < d; ++h) {
                if (n && (w[y.length] = e.charCodeAt(h) - 65 < 26), e.charCodeAt(h) >= 128) throw new RangeError("Illegal input >= 0x80");
                y.push(e.charCodeAt(h))
            }
            for (p = d > 0 ? d + 1 : 0; p < b;) {
                for (S = c, f = 1, m = t;; m += t) {
                    if (p >= b) throw new RangeError("punycode_bad_input(1)");
                    if ((g = (v = e.charCodeAt(p++)) - 48 < 10 ? v - 22 : v - 65 < 26 ? v - 65 : v - 97 < 26 ? v - 97 : t) >= t) throw new RangeError("punycode_bad_input(2)");
                    if (g > Math.floor((o - c) / f)) throw new RangeError("punycode_overflow(1)");
                    if (c += g * f, g < (_ = m <= u ? i : m >= u + s ? s : m - u)) break;
                    if (f > Math.floor(o / (t - _))) throw new RangeError("punycode_overflow(2)");
                    f *= t - _
                }
                if (u = l(c - S, a = y.length + 1, 0 === S), Math.floor(c / a) > o - r) throw new RangeError("punycode_overflow(3)");
                r += Math.floor(c / a), c %= a, n && w.splice(c, 0, e.charCodeAt(p - 1) - 65 < 26), y.splice(c, 0, r), c++
            }
            if (n)
                for (c = 0, x = y.length; c < x; c++) w[c] && (y[c] = String.fromCharCode(y[c]).toUpperCase().charCodeAt(0));
            return function(t) {
                for (var e, i = [], s = 0, n = t.length; s < n;) {
                    if (55296 == (63488 & (e = t[s++]))) throw new RangeError("UTF-16(encode): Illegal UTF-16 value");
                    e > 65535 && (e -= 65536, i.push(String.fromCharCode(e >>> 10 & 1023 | 55296)), e = 56320 | 1023 & e), i.push(String.fromCharCode(e))
                }
                return i.join("")
            }(y)
        },
        encode: function(e, n) {
            var c, u, d, h, p, S, f, m, g, _, x, v;
            n && (v = r(e));
            var y = (e = r(e.toLowerCase())).length;
            if (n)
                for (S = 0; S < y; S++) v[S] = e[S] != v[S];
            var w, b, T = "",
                k = [];
            for (c = 128, u = 0, p = 72, S = 0; S < y; ++S) e[S] < 128 && k.push(String.fromCharCode(v ? (w = e[S], b = v[S], (w -= (w - 97 < 26) << 5) + ((!b && w - 65 < 26) << 5)) : e[S]));
            for (d = h = k.length, h && h < y && k.push("-"), h < y && (T = "xn--"); d < y;) {
                for (f = o, S = 0; S < y; ++S)(x = e[S]) >= c && x < f && (f = x);
                if (f - c > Math.floor((o - u) / (d + 1))) throw new RangeError("punycode_overflow (1)");
                for (u += (f - c) * (d + 1), c = f, S = 0; S < y; ++S) {
                    if ((x = e[S]) < c && ++u > o) return Error("punycode_overflow(2)");
                    if (x == c) {
                        for (m = u, g = t; !(m < (_ = g <= p ? i : g >= p + s ? s : g - p)); g += t) k.push(String.fromCharCode(a(_ + (m - _) % (t - _), 0))), m = Math.floor((m - _) / (t - _));
                        k.push(String.fromCharCode(a(m, n && v[S] ? 1 : 0))), p = l(u, d + 1, d == h), u = 0, ++d
                    }
                }++u, ++c
            }
            return T + k.join("")
        }
    }
}(), Ext.namespace("SYNO.SDS.Utils.StorageUtils"), SYNO.SDS.Utils.StorageUtils.ISCSITRG_UNIT_GB = 1073741824, SYNO.SDS.Utils.StorageUtils.ISCSIVAAILUN_EP_SIZE = function(t) {
    var e;
    return e = (t / 4096 + 62) / 63, 512 * (e = Math.floor(e)) + 1048576
}, SYNO.SDS.Utils.StorageUtils.SpaceIDParser = function(t) {
    var e, i = t.split("_"),
        s = "",
        n = "";
    if ("hotspare" === t) return {
        type: "hotspare",
        num: "",
        str: _T("volume", "volume_hot_spare")
    };
    if (2 != i.length) return "";
    switch (s = i[0], e = i[1], s) {
        case "pool":
        case "reuse":
            n = String.format("{0} {1}", _T("volume", "volume_storage_pool"), e);
            break;
        case "detected":
            n = String.format("{0} {1}", _T("storage_pool", "pool_detected_name"), e);
            break;
        case "volume":
            n = String.format("{0} {1}", _T("volume", "volume"), e);
            break;
        case "iscsilun":
            s = "iscsi", n = String.format("{0} ({1})", _T("volume", "volume_iscsitrg_lun"), e);
            break;
        case "virtual":
            n = String.format("{0} {1}", _T("volume", "volume_virtual_space"), e);
            break;
        case "volumeX":
            s = "volume", n = String.format("{0} {1} ({2})", _T("volume", "volume"), e, _T("volume", "volume_expansion"));
            break;
        case "ssd":
            n = String.format("{0} {1}", _T("volume", "ssd_cache"), e)
    }
    return {
        type: s,
        num: e,
        str: n
    }
}, SYNO.SDS.Utils.StorageUtils.GetSizeGB = function(t, e) {
    var i = Ext.isNumber(e),
        s = Math.pow(10, i ? e : 2),
        n = t / SYNO.SDS.Utils.StorageUtils.ISCSITRG_UNIT_GB,
        o = n;
    return s > 1 ? o = Math.round(n * s) / s : 1 == s && (o = Math.floor(n)), o
}, SYNO.SDS.Utils.StorageUtils.UiRenderHelperInitializer = function() {
    var t = "blue-status",
        e = "red-status",
        i = "green-status",
        s = {
            normal: {
                text: _T("volume", "volume_status_normal"),
                color: i
            },
            warning: {
                text: _T("disk_info", "disk_status_warning"),
                color: "orange-status"
            },
            degrade: {
                text: _T("volume", "volume_status_degrade"),
                color: e
            },
            error: {
                text: _T("storage_pool", "pool_status_error"),
                color: e
            },
            danger: {
                text: _T("volume", "volume_danger"),
                color: e
            },
            attention: {
                text: _T("storage_pool", "pool_status_attention"),
                color: "orange-status"
            },
            crashed: {
                text: _T("volume", "volume_status_crashed"),
                color: e
            },
            read_only: {
                text: _T("volume", "volume_status_ro"),
                color: e
            },
            not_optimized: {
                text: _T("storage_pool", "pool_status_not_optimized"),
                color: "orange-status"
            },
            detected: {
                text: _T("storage_pool", "pool_status_pool_detected"),
                color: t
            },
            missing: {
                text: _T("storage_pool", "pool_status_missing"),
                color: e
            },
            can_assemble: {
                text: _T("storage_pool", "pool_status_can_assemble"),
                color: "orange-status"
            },
            assemble_fail: {
                text: _T("storage_pool", "pool_status_assemble_fail"),
                color: e
            },
            moving: {
                text: _T("iscsitrg", "iscsitrg_status_moving"),
                color: t
            },
            creating: {
                text: _T("volume", "volume_status_create"),
                color: t
            },
            repairing: {
                text: _T("volume", "volume_status_repair"),
                color: t
            },
            replacing: {
                text: _T("volume", "volume_status_replace"),
                color: t
            },
            expanding: {
                text: _T("volume", "volume_status_expand"),
                color: t
            },
            migrating: {
                text: _T("volume", "volume_status_upgrade"),
                color: t
            },
            assembling: {
                text: _T("storage_pool", "pool_status_assembling"),
                color: t
            },
            migrate_to_shr2: {
                text: _T("volume", "volume_status_upgrade"),
                color: t
            },
            convert_shr_to_pool: {
                text: _T("storage_pool", "pool_status_convert_shr_to_pool"),
                color: t
            },
            adding_disk: {
                text: _T("volume", "volume_status_add_disk"),
                color: t
            },
            deleting: {
                text: _T("volume", "volume_status_delete"),
                color: t
            },
            deactivating: {
                text: _T("storage_pool", "pool_status_deactivating"),
                color: t
            },
            raid_syncing: {
                text: _T("volume", "volume_status_resync"),
                color: t
            },
            raid_reshaping: {
                text: _T("volume", "volume_adddisk_progress_reshape"),
                color: t
            },
            raid_parity_checking: {
                text: _T("volume", "volume_status_paritycount"),
                color: t
            },
            background: {
                text: _T("volume", "volume_status_background"),
                color: t,
                warningText: _T("volume", "performance_degraded"),
                warningColor: e
            },
            background_optimizing: {
                text: _T("volume", "volume_status_optimize"),
                color: t,
                warningText: _T("volume", "performance_degraded"),
                warningColor: e
            },
            background_scrubbing: {
                text: _T("volume", "volume_status_scrubbing"),
                color: t,
                warningText: _T("volume", "performance_degraded"),
                warningColor: e
            },
            expand_with_unalloc_size: {
                text: _T("storage_pool", "pool_status_expanding"),
                color: t
            },
            processing: {
                text: _T("volume", "volume_status_delayed"),
                color: t
            },
            offline: {
                text: _T("iscsitrg", "iscsitrg_status_offline"),
                color: e
            },
            online: {
                text: _T("iscsitrg", "iscsitrg_status_online"),
                color: i
            },
            connected: {
                text: _T("iscsitrg", "iscsitrg_status_connected"),
                color: t
            },
            waiting: {
                text: _T("volume", "volume_status_waiting"),
                color: t
            },
            mount_ssd: {
                text: _T("volume", "volume_ssd_mounting"),
                color: t
            },
            umount_ssd: {
                text: _T("volume", "volume_ssd_unmounting"),
                color: t
            },
            mounting_cache: {
                text: _T("volume", "volume_mounting_cache"),
                color: t
            },
            unmounting_cache: {
                text: _T("volume", "volume_unmounting_cache"),
                color: t
            },
            migration_device_syncing: {
                text: _T("volume", "volume_migration_device_syncing"),
                color: t
            },
            unavailabling: {
                text: _T("iscsilun", "iscsilun_vaai_lun_bad"),
                color: e
            },
            Healthy: {
                text: _T("iscsilun", "healthy"),
                color: i
            },
            Unhealthy: {
                text: _T("iscsilun", "unhealthy"),
                color: e
            },
            restoring: {
                text: _T("iscsilun", "restoring"),
                color: t
            },
            cloning: {
                text: _T("iscsilun", "cloning"),
                color: t
            },
            be_cloning: {
                text: _T("iscsilun", "using"),
                color: t
            },
            using: {
                text: _T("iscsilun", "using"),
                color: t
            },
            snapshotting: {
                text: _T("iscsilun", "using"),
                color: t
            },
            snapshot_deleting: {
                text: _T("iscsilun", "snapshot_deleting"),
                color: t
            },
            expand_unfinished_shr: {
                text: _T("volume", "volume_status_expand"),
                color: t
            },
            disk_check: {
                text: _T("volume", "volume_status_check_disk"),
                color: t
            },
            data_scrubbing: {
                text: _T("volume", "do_data_scrubbing"),
                color: t
            },
            fs_scrubbing: {
                text: _T("volume", "do_fs_scrubbing"),
                color: t,
                warningText: _T("volume", "performance_may_degraded"),
                warningColor: e
            },
            defrag: {
                text: _T("volume", "do_fs_defrag"),
                color: t,
                warningText: _T("volume", "performance_may_degraded"),
                warningColor: e
            },
            ssd_trimming: {
                text: _T("volume", "volume_ssd_trimming"),
                color: t,
                warningText: _T("volume", "volume_ssd_trimming_warn"),
                warningColor: t
            },
            space_missing: {
                text: _T("volume", "space_missing"),
                color: e
            },
            cache_missing: {
                text: _T("volume", "cache_missing"),
                color: e
            },
            no_action: {
                text: _T("data_scrubbing", "no_action"),
                color: i
            },
            has_not_run_yet: {
                text: _T("data_scrubbing", "has_not_run_yet"),
                color: i
            },
            done: {
                text: _T("data_scrubbing", "done"),
                color: i
            },
            pending: {
                text: _T("data_scrubbing", "pending"),
                color: t
            },
            wait_for_another_task: {
                text: _T("data_scrubbing", "wait_for_another_task"),
                color: i
            },
            paused: {
                text: _T("data_scrubbing", "paused"),
                color: "orange-status"
            },
            schedule_on: {
                text: _T("data_scrubbing", "schedule_on"),
                color: i
            },
            last_run_on: {
                text: _T("data_scrubbing", "last_run_on"),
                color: i
            },
            abnormal: {
                text: _T("data_scrubbing", "abnormal"),
                color: e
            },
            wait_for_another_operation: {
                text: _T("data_scrubbing", "wait_for_another_operation"),
                color: t
            },
            schedule_paused: {
                text: _T("data_scrubbing", "schedule_paused"),
                color: "orange-status"
            },
            schedule_disabled: {
                text: _T("data_scrubbing", "schedule_disabled"),
                color: "orange-status"
            },
            schedule_running: {
                text: _T("data_scrubbing", "schedule_running"),
                color: t
            },
            manual_running: {
                text: _T("data_scrubbing", "manual_running"),
                color: t
            },
            kernel_running: {
                text: _T("data_scrubbing", "kernel_running"),
                color: t
            },
            not_support_scrubbing: {
                text: _T("data_scrubbing", "not_support_scrubbing"),
                color: "orange-status"
            },
            cache_rw_degrade: {
                text: _T("volume", "volume_status_degrade"),
                color: e
            },
            cache_rw_degrade_with_apm: {
                text: _T("volume", "volume_status_degrade"),
                color: e
            },
            cache_unsafe_crashed: {
                text: _T("volume", "volume_status_crashed"),
                color: e
            },
            cache_unsafe_crashed_read_only: {
                text: _T("volume", "volume_status_ro"),
                color: "orange-status"
            },
            cache_repairing: {
                text: _T("volume", "volume_status_repair"),
                color: t
            },
            cache_deleting: {
                text: _T("volume", "volume_unmounting_cache"),
                color: t
            },
            enable_btrfs_free_space_tree: {
                text: _T("volume", "volume_enable_btrfs_free_space_tree"),
                color: t
            },
            metadata_cache: {
                text: _T("volume", "metadata_cache_preload_progress"),
                color: t
            },
            resize_filesystem: {
                text: _T("volume", "volume_status_expand_fs"),
                color: t
            }
        },
        n = {
            deploy: _T("volume", "volume_status_create_fs"),
            mk_filesystem: _T("volume", "volume_status_create_fs"),
            resize_filesystem: _T("volume", "volume_status_expand_fs"),
            initializing_inode_table: _T("volume", "initializing_inode_table"),
            disk_initialize: _T("volume", "volume_status_init_disk"),
            raid_syncing: _T("volume", "volume_status_processing"),
            data_scrubbing: _T("volume", "volume_status_processing"),
            fs_scrubbing: _T("volume", "do_fs_scrubbing"),
            defrag: _T("volume", "do_fs_defrag"),
            raid_reshaping: _T("volume", "volume_status_processing"),
            raid_parity_checking: _T("volume", "volume_status_processing"),
            finalize: _T("volume", "volume_status_finalize_vol"),
            stop_services: _T("volume", "volume_status_stop_services"),
            start_services: _T("volume", "volume_status_start_services"),
            disk_check: _T("volume", "volume_status_check_disk"),
            umount_volume: _T("volume", "volume_unmount_volume"),
            mount_volume: _T("volume", "volume_mount_volume"),
            stop_iscsi: _T("iscsilun", "iscsilun_stop_iscsi_service"),
            start_iscsi: _T("iscsilun", "iscsilun_start_iscsi_service"),
            stop_pool: _T("volume", "volume_stop_raid"),
            start_pool: _T("volume", "volume_start_raid"),
            allocate_space: _T("volume", "volume_allocate_space"),
            waiting: _T("volume", "volume_status_waiting"),
            flushing: _T("volume", "ssd_cache_flushing"),
            enable_btrfs_free_space_tree: _T("volume", "volume_status_enable_btrfs_free_space_tree"),
            join_system: _T("volume", "volume_status_init_disk"),
            none: ""
        },
        o = function(t) {
            var e = {},
                i = 1,
                s = _T("common", "size_byte");
            return t >= 1099511627776 ? (i = 1099511627776, s = _T("common", "size_tb")) : t >= 1073741824 ? (i = 1073741824, s = _T("common", "size_gb")) : t >= 1048576 ? (i = 1048576, s = _T("common", "size_mb")) : t >= 1024 ? (i = 1024, s = _T("common", "size_kb")) : (i = 1, s = _T("common", "size_byte")), e.unit = i, e.strUnit = s, e
        },
        r = {
            media: _T("tree", "leaf_mediaservice"),
            itunes: _T("tree", "leaf_itunes"),
            audio: _T("tree", "leaf_audio"),
            photo: _T("tree", "leaf_photo"),
            netbkp: _T("tree", "leaf_netbkp"),
            web: _T("tree", "leaf_web"),
            download: _T("tree", "node_download"),
            mysql: _T("tree", "leaf_mysql"),
            surveillance: _T("tree", "leaf_surveillance"),
            userhome: _T("user", "user_home")
        },
        a = {
            media: void 0,
            audio: "SYNO.SDS.AudioStation.Application",
            itunes: void 0,
            photo: "SYNO.SDS.PhotoStation",
            web: "SYNO.SDS.WebStation",
            netbkp: void 0,
            download: "SYNO.SDS.DownloadStation",
            mysql: void 0,
            surveillance: "SYNO.SDS.SurveillanceStation",
            userhome: void 0,
            weblocal: void 0
        },
        l = String.format("({0})", _T("volume", "volume_add_tip_dataprotection")),
        c = String.format("({0})", _T("volume", "volume_add_tip_dataprotection_by_1_disk")),
        u = String.format("({0})", _T("volume", "volume_add_tip_dataprotection_by_2_disks")),
        d = String.format("({0})", _T("volume", "volume_add_tip_nodataprotection")),
        h = {
            shr_without_disk_protect: {
                text: _T("volume", "volume_type_raid_shr"),
                tip: d
            },
            shr_with_1_disk_protect: {
                text: _T("volume", "volume_type_raid_shr"),
                tip: c
            },
            shr_with_2_disk_protect: {
                text: _T("volume", "volume_type_raid_shr"),
                tip: u
            },
            basic: {
                text: _T("volume", "volume_generalhd"),
                tip: d
            },
            raid_linear: {
                text: _T("volume", "volume_type_linear"),
                tip: d
            },
            raid_0: {
                text: _T("volume", "volume_type_raid_0"),
                tip: d
            },
            raid_1: {
                text: _T("volume", "volume_type_raid_1"),
                tip: l
            },
            raid_5: {
                text: _T("volume", "volume_type_raid_5"),
                tip: l
            },
            "raid_5+spare": {
                text: _T("volume", "volume_type_raid_5") + "+Spare",
                tip: l
            },
            raid_6: {
                text: _T("volume", "volume_type_raid_6"),
                tip: l
            },
            raid_10: {
                text: _T("volume", "volume_type_raid_10"),
                tip: l
            },
            raid_f1: {
                text: _T("volume", "volume_type_raid_f1"),
                tip: l
            }
        },
        p = {
            sys_partition_normal: {
                text: _T("volume", "volume_disksysuse"),
                color: "green-status",
                tooltip: _T("volume", "volume_disksysuse_tooltip")
            },
            not_use: {
                text: _T("volume", "volume_disknotuse"),
                color: "green-status",
                tooltip: _T("volume", "volume_disknotuse_tooltip")
            },
            deactivated: {
                text: _T("volume", "volume_diskdeactivated"),
                color: "sm-grey-status",
                tooltip: _T("volume", "volume_diskdeactivated_tooltip")
            },
            normal: {
                text: _T("volume", "volume_diskinuse"),
                color: "green-status",
                tooltip: _T("volume", "volume_diskinuse_tooltip")
            },
            crashed: {
                text: _T("volume", "volume_diskfailed"),
                color: "red-status",
                tooltip: _T("volume", "volume_diskfailed_tooltip")
            },
            system_crashed: {
                text: _T("volume", "volume_diskfailedsys"),
                color: "red-status",
                tooltip: _T("volume", "volume_diskfailedsys_tooltip")
            },
            hotspare: {
                text: _T("volume", "volume_hot_spare"),
                color: "green-status",
                tooltip: _T("volume", "volume_hot_spare_tooltip")
            },
            data_detected: {
                text: _T("disk_info", "disk_status_data_detected"),
                color: "orange-status",
                tooltip: _T("disk_info", "disk_status_data_detected")
            },
            disknotsupported: {
                text: _T("volume", "volume_disknotsupported"),
                color: "orange-status",
                tooltip: _T("volume", "volume_disknotsupported")
            },
            secure_erasing: {
                text: _T("disk_info", "disk_secure_erasing"),
                color: "blue-status"
            },
            unc_warning: {
                text: _T("disk_info", "disk_bad_sector_thr_warn"),
                color: "orange-status"
            },
            life_warning: {
                text: _T("disk_info", "disk_remain_life_thr_warn"),
                color: "orange-status"
            },
            perf_testing: {
                text: _T("disk_info", "disk_perf_is_testing"),
                color: "blue-status"
            }
        },
        S = {
            normal: {
                text: _T("disk_info", "disk_smart_status_normal"),
                fullText: _T("disk_info", "disk_smart_status_normal"),
                color: "green-status"
            },
            degraded: {
                text: _T("disk_info", "disk_smart_status_degraded"),
                fullText: _T("disk_info", "disk_smart_status_degraded"),
                color: "orange-status"
            },
            warning: {
                text: _T("disk_info", "disk_status_warning"),
                fullText: _T("disk_info", "disk_status_warning"),
                color: "orange-status"
            },
            critical: {
                text: _T("disk_info", "disk_status_critical"),
                fullText: _T("disk_info", "disk_status_critical"),
                color: "red-status"
            },
            failing: {
                text: _T("disk_info", "disk_smart_status_failing"),
                fullText: _T("disk_info", "disk_smart_status_failing"),
                color: "red-status"
            },
            unknown: {
                text: _T("common", "not_support"),
                fullText: _T("disk_info", "disk_smart_status_normal"),
                color: ""
            },
            safe: {
                text: _T("disk_info", "disk_smart_status_normal"),
                color: "green-status"
            },
            damage: {
                text: _T("smart", "smart_status_abnormal"),
                color: "red-status"
            },
            danger: {
                text: _T("smart", "smart_status_abnormal"),
                color: "red-status"
            },
            test_fail: {
                text: _T("smart", "smart_status_test_fail"),
                color: "red-status"
            },
            testing: {
                text: _T("disk_info", "smart_is_testing"),
                color: "blue-status"
            }
        },
        f = {
            normal: {
                text: _T("disk_info", "disk_status_normal"),
                color: "green-status"
            },
            warning: {
                text: _T("disk_info", "disk_status_warning"),
                color: "orange-status"
            },
            critical: {
                text: _T("disk_info", "disk_status_critical"),
                color: "red-status"
            },
            failing: {
                text: _T("disk_info", "disk_status_failing"),
                color: "red-status"
            },
            not_support: {
                text: "-",
                color: ""
            },
            not_test: {
                text: _T("disk_info", "disk_adv_status_not_test"),
                color: ""
            },
            can_not_test: {
                text: _T("disk_info", "disk_can_not_test"),
                color: ""
            },
            can_not_test_warn: {
                text: _T("disk_info", "disk_can_not_test"),
                color: "orange-status"
            },
            unknown: {
                text: _T("common", "not_support"),
                color: ""
            }
        },
        m = {
            completed: {
                text: _T("volume", "volume_status_normal"),
                color: "green-status"
            },
            none: {
                text: _T("smart", "smart_test_log_nodata"),
                color: ""
            },
            progress: {
                text: _T("smart", "smart_test_log_nodata"),
                color: ""
            },
            damage: {
                text: _T("disk_info", "disk_smart_status_failing"),
                color: "red-status"
            },
            aborted: {
                text: _T("smart", "smart_status_aborted"),
                color: ""
            },
            interrupted: {
                text: _T("smart", "smart_status_interrupted"),
                color: "orange-status"
            },
            unknown: {
                text: _T("smart", "smart_status_unknow"),
                color: "red-status"
            }
        },
        g = {
            normal: {
                text: _T("disk_info", "disk_status_healthy"),
                color: "green-status"
            },
            unc: {
                text: _T("disk_info", "disk_status_warning"),
                color: "orange-status"
            },
            warning: {
                text: _T("disk_info", "disk_status_warning"),
                color: "orange-status"
            },
            critical: {
                text: _T("disk_info", "disk_status_critical"),
                color: "red-status"
            },
            failing: {
                text: _T("disk_info", "disk_status_failing"),
                color: "red-status"
            },
            disabled: {
                text: _T("disk_info", "disk_disable_title"),
                color: "red-status"
            },
            unknown: {
                text: _T("common", "not_support"),
                color: ""
            }
        },
        _ = {
            idle: {
                text: _T("disk_info", "disk_status_normal"),
                color: "green-status"
            },
            smart: {
                text: _T("disk_info", "smart_is_testing"),
                color: "blue-status"
            },
            ihm: {
                text: _T("disk_info", "ihm_is_testing"),
                color: "blue-status"
            },
            erase: {
                text: _T("disk_info", "disk_secure_erasing"),
                color: "blue-status"
            },
            perf: {
                text: _T("disk_info", "disk_perf_is_testing"),
                color: "blue-status"
            },
            unknown: {
                text: _T("common", "not_support"),
                color: ""
            }
        },
        x = {
            smart_complete: {
                text: _T("volume", "volume_status_normal"),
                code: "",
                tooltip: "",
                color: "green-status",
                type: "smart"
            },
            smart_aborted: {
                text: _T("smart", "smart_status_aborted"),
                code: "",
                tooltip: "",
                color: "",
                type: "smart"
            },
            smart_interrupt: {
                text: _T("smart", "smart_status_interrupted"),
                code: "",
                tooltip: "",
                color: "orange-status",
                type: "smart"
            },
            smart_damage: {
                text: _T("smart", "smart_status_damage"),
                code: "",
                tooltip: "",
                color: "red-status",
                type: "smart"
            },
            ihm_000: {
                text: _T("disk_info", "disk_status_normal"),
                code: "000",
                tooltip: _T("disk_info", "disk_status_normal"),
                color: "green-status",
                type: "ihm"
            },
            ihm_100: {
                text: _T("disk_info", "disk_status_warning"),
                code: "100",
                tooltip: _T("disk_info", "disk_status_dhm_0100"),
                color: "orange-status",
                type: "ihm"
            },
            ihm_101: {
                text: _T("disk_info", "disk_status_warning"),
                code: "101",
                tooltip: _T("disk_info", "disk_status_dhm_0101"),
                color: "orange-status",
                type: "ihm"
            },
            ihm_102: {
                text: _T("disk_info", "disk_status_warning"),
                code: "102",
                tooltip: _T("disk_info", "disk_status_dhm_0102"),
                color: "orange-status",
                type: "ihm"
            },
            ihm_105: {
                text: _T("disk_info", "disk_status_warning"),
                code: "105",
                tooltip: _T("disk_info", "disk_status_dhm_0105"),
                color: "orange-status",
                type: "ihm"
            },
            ihm_106: {
                text: _T("disk_info", "disk_status_warning"),
                code: "106",
                tooltip: _T("disk_info", "disk_status_dhm_0106"),
                color: "orange-status",
                type: "ihm"
            },
            ihm_200: {
                text: _T("disk_info", "disk_status_warning"),
                code: "200",
                tooltip: _T("disk_info", "disk_status_dhm_0200"),
                color: "orange-status",
                type: "ihm"
            },
            ihm_201: {
                text: _T("disk_info", "disk_status_warning"),
                code: "201",
                tooltip: _T("disk_info", "disk_status_dhm_0200"),
                color: "orange-status",
                type: "ihm"
            },
            ihm_202: {
                text: _T("disk_info", "disk_status_warning"),
                code: "202",
                tooltip: _T("disk_info", "disk_status_dhm_0200"),
                color: "orange-status",
                type: "ihm"
            },
            ihm_203: {
                text: _T("disk_info", "disk_status_warning"),
                code: "203",
                tooltip: _T("disk_info", "disk_status_dhm_0200"),
                color: "orange-status",
                type: "ihm"
            },
            ihm_81: {
                text: _T("disk_info", "disk_can_not_test"),
                code: "081",
                tooltip: _T("disk_info", "disk_status_dhm_81"),
                color: "",
                type: "ihm"
            },
            ihm_interrupt: {
                text: _T("smart", "smart_status_aborted"),
                code: "",
                tooltip: _T("smart", "smart_status_aborted"),
                color: "",
                type: "ihm"
            },
            ihm_unknown: {
                text: _T("disk_info", "disk_can_not_test"),
                code: "unknown",
                tooltip: _T("disk_info", "disk_status_dhm_80"),
                color: "orange-status",
                type: "ihm"
            },
            ihm_not_test: {
                text: _T("disk_info", "disk_adv_status_not_test"),
                code: "",
                tooltip: _T("disk_info", "disk_adv_status_not_test"),
                color: "",
                type: "ihm"
            }
        },
        v = {
            wdda_power_reset: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_power_reset"),
                color: "orange-status"
            },
            wdda_power_hours: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_power_hours"),
                color: "orange-status"
            },
            wdda_head_load: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_head_load"),
                color: "orange-status"
            },
            wdda_curr_temp: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_curr_temp"),
                color: "orange-status"
            },
            wdda_work_load: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_work_load"),
                color: "orange-status"
            },
            wdda_work_load_r: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_work_load_r"),
                color: "orange-status"
            },
            wdda_power_reset_r: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_power_reset_r"),
                color: "orange-status"
            },
            wdda_head_load_r: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_head_load_r"),
                color: "orange-status"
            },
            wdda_soft_reset: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_soft_reset"),
                color: "orange-status"
            },
            wdda_hard_reset: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_hard_reset"),
                color: "orange-status"
            },
            wdda_mech_fail: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_mech_fail"),
                color: "orange-status"
            },
            wdda_icrc: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_icrc"),
                color: "orange-status"
            },
            wdda_unc: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_unc"),
                color: "orange-status"
            },
            wdda_read_recovery: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_read_recovery"),
                color: "orange-status"
            },
            wdda_reallocate: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_reallocate"),
                color: "orange-status"
            },
            wdda_async: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_async"),
                color: "orange-status"
            },
            wdda_low_temp: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_low_temp"),
                color: "orange-status"
            },
            wdda_high_temp: {
                result: _T("disk_info", "disk_status_warning"),
                recommend: _T("disk_info", "disk_wdda_high_temp"),
                color: "orange-status"
            },
            unknown: {
                result: _T("disk_info", "disk_status_unknown"),
                recommend: _T("disk_info", "disk_contact_syno"),
                color: ""
            },
            not_support: {
                result: _T("disk_info", "disk_status_unsupport"),
                recommend: "",
                color: ""
            },
            disabled: {
                result: _T("common", "disabled"),
                recommend: "-",
                color: ""
            },
            normal: {
                result: _T("disk_info", "disk_status_normal"),
                recommend: "-",
                color: "green-status"
            }
        },
        y = {
            disabled: {
                text: _T("disk_info", "disk_compatibility_compatible"),
                tooltip: "",
                cls: "",
                color: "green-status"
            },
            unknown: {
                text: _T("disk_info", "disk_status_unknown"),
                tooltip: _T("disk_info", "disk_compatibility_not_in_support_status"),
                cls: "sm-disk-not-in-support",
                color: ""
            },
            support: {
                text: _T("disk_info", "disk_compatibility_compatible"),
                tooltip: "",
                cls: "",
                color: "green-status"
            },
            not_support: {
                text: _T("disk_info", "disk_compatibility_incompatible"),
                tooltip: _T("disk_info", "disk_compatibility_incompatible_status"),
                cls: "sm-disk-incompatible",
                color: "red-status"
            },
            forbidden: {
                text: _T("disk_info", "disk_compatibility_incompatible"),
                tooltip: _T("disk_info", "disk_compatibility_incompatible_status"),
                cls: "sm-disk-incompatible",
                color: "red-status"
            },
            not_in_support: {
                text: _T("disk_info", "disk_compatibility_not_verified"),
                tooltip: _T("disk_info", "disk_compatibility_not_in_support_status"),
                cls: "sm-disk-not-in-support",
                color: ""
            }
        };
    return {
        SizeRenderWithFloor: function(t, e) {
            var i, s, n = Ext.isNumber(e),
                r = Math.pow(10, n ? e : 2),
                a = 0;
            return i = t / (s = o(t)).unit, (a = r > 1 ? Math.floor(i * r) / r : Math.floor(i)) - Math.floor(a) > 0 && (a = a.toFixed(1), parseFloat(a) % 1 == 0 && (a = parseInt(a, 10))), String.format("{0} {1}", a, s.strUnit)
        },
        GetSizeUnitWithFloor: function(t, e) {
            var i, s, n = Ext.isNumber(e),
                r = Math.pow(10, n ? e : 2),
                a = 0;
            return i = t / (s = o(t)).unit, (a = r > 1 ? Math.floor(i * r) / r : Math.floor(i)) - Math.floor(a) > 0 && (a = a.toFixed(1), parseFloat(a) % 1 == 0 && (a = parseInt(a, 10))), {
                size: a,
                unit: s.strUnit
            }
        },
        SizeRender: function(t, e) {
            var i, s, n = Ext.isNumber(e),
                r = Math.pow(10, n ? e : 2),
                a = 0;
            return i = t / (s = o(t)).unit, (a = r > 1 ? Math.round(i * r) / r : i) - Math.floor(a) > 0 && (a = a.toFixed(1), parseFloat(a) % 1 == 0 && (a = parseInt(a, 10))), String.format("{0} {1}", a, s.strUnit)
        },
        GetSizeUnit: function(t, e) {
            var i, s, n = Ext.isNumber(e),
                r = Math.pow(10, n ? e : 2),
                a = 0;
            return i = t / (s = o(t)).unit, (a = r > 1 ? Math.round(i * r) / r : i) - Math.floor(a) > 0 && (a = a.toFixed(1), parseFloat(a) % 1 == 0 && (a = parseInt(a, 10))), {
                size: a,
                unit: s.strUnit
            }
        },
        StatusRender: function(t, e) {
            var i = SYNO.SDS.Utils.StorageUtils.UiRenderHelper.StatusNameRender(t),
                s = SYNO.SDS.Utils.StorageUtils.UiRenderHelper.ProgressRender(e);
            return s ? String.format("{0}<span class='blue-status'>...</span>{1}", i, s) : i
        },
        LunStatusRender: function(t, e) {
            return 0 === e.percent ? String.format("{0}<span class='blue-status' style='white-space:nowrap'>({1})</span>", SYNO.SDS.Utils.StorageUtils.UiRenderHelper.StatusNameRender(t), s.waiting.text) : SYNO.SDS.Utils.StorageUtils.UiRenderHelper.StatusNameRender(t) + " " + SYNO.SDS.Utils.StorageUtils.UiRenderHelper.ProgressRender(e)
        },
        StatusNameRender: function(t, e) {
            var i;
            return t in s ? (i = s[t], e ? i.text : String.format('<span class="{0}">{1}</span>', i.color, i.text)) : ""
        },
        PlainStatusNameRender: function(t) {
            return t in s ? s[t].text : ""
        },
        RemainingTimeRender: function(t) {
            var e = Math.floor(t / 86400),
                i = Math.floor(t % 86400 / 3600),
                s = Math.floor(t % 86400 % 3600 / 60),
                n = Math.floor(t % 86400 % 3600 % 60),
                o = 1 < e ? _T("common", "time_days") : _T("common", "time_day"),
                r = 1 < i ? _T("common", "time_hours") : _T("common", "time_hour"),
                a = 1 < s ? _T("common", "time_minutes") : _T("common", "time_minute"),
                l = [];
            return 0 < e && (l = l.concat([e, o])), 0 < i && (l = l.concat([i, r])), 1 <= s && (l = l.concat([s, a])), !e && !i && !s && 0 < n ? _T("storage_manager", "task_time_remain") + _T("common", "colon") + _T("common", "time_less_min") : _T("storage_manager", "task_time_remain") + _T("common", "colon") + l.join(" ")
        },
        WaitingProgressRender: function(t) {
            var e = "",
                i = "",
                s = "-1" !== t.percent,
                n = 1 >= t.total_step && 0 < t.remaining_time,
                o = 1 < t.total_step;
            return s ? (n ? (i = "{0} ({1})", e = String.format(i, SYNO.SDS.Utils.StorageUtils.UiRenderHelper.PercentRender(t.percent), SYNO.SDS.Utils.StorageUtils.UiRenderHelper.RemainingTimeRender(t.remaining_time))) : o ? (i = "{0} ({1}{2}/{3})", e = String.format(i, SYNO.SDS.Utils.StorageUtils.UiRenderHelper.PercentRender(t.percent), _T("common", "step") + _T("common", "colon"), t.cur_step, t.total_step)) : (i = "{0}", e = String.format(i, SYNO.SDS.Utils.StorageUtils.UiRenderHelper.PercentRender(t.percent))), e) : String.format("{0}", SYNO.SDS.Utils.StorageUtils.UiRenderHelper.StepNameRender(t.step))
        },
        ProgressRender: function(t) {
            var e = "",
                i = "";
            return t && t.step && t.percent ? "none" === t.step && "-1" === t.percent ? i = "" : "none" !== t.step && "-1" === t.percent ? i = String.format("{0}", SYNO.SDS.Utils.StorageUtils.UiRenderHelper.StepNameRender(t.step)) : "none" === t.step && "-1" !== t.percent ? i = String.format("{0}", SYNO.SDS.Utils.StorageUtils.UiRenderHelper.PercentRender(t.percent)) : "waiting" === t.step ? i = SYNO.SDS.Utils.StorageUtils.UiRenderHelper.WaitingProgressRender(t) : "initializing_inode_table" === t.step ? i = String.format("{0} {1}<br><span>{2}</span>", SYNO.SDS.Utils.StorageUtils.UiRenderHelper.StepNameRender(t.step), SYNO.SDS.Utils.StorageUtils.UiRenderHelper.PercentRender(t.percent), _T("volume", "initializing_inode_table_help")) : "defrag" === t.step ? (e = String.format(_T("volume", "fs_defrag_progress"), t.defragged_files, t.analyzed_files), i = String.format("{0}", e)) : i = String.format("{0} {1}", SYNO.SDS.Utils.StorageUtils.UiRenderHelper.StepNameRender(t.step), SYNO.SDS.Utils.StorageUtils.UiRenderHelper.PercentRender(t.percent)) : i = "", 0 < i.length ? String.format("<span class='blue-status'>{0}</span>", i) : ""
        },
        WarningTextRender: function(t, e) {
            var i;
            if (!(t in s)) return "";
            if ((i = s[t]).warningText) {
                var n = String.format('<br /><span class="{0}">{1}</span><br />', i.warningColor, i.warningText);
                return String.format(n, e)
            }
            return ""
        },
        StepNameRender: function(t) {
            return t in n ? n[t] : ""
        },
        PercentRender: function(t) {
            return "-1" == t ? "" : String.format("{0}%", t)
        },
        RaidLevelRender: function(t) {
            return -1 < t.indexOf("shr") ? "SHR" : t in h ? h[t].text : ""
        },
        SpaceTypeRender: function(t, e) {
            var i = "-",
                s = "",
                n = null;
            return t in h ? (i = h[t].text, s = h[t].tip) : 0 === t.indexOf("expansion") ? (i = _T("volume", "volume_type_expansion"), n = t.split(":"), s = String.format("({0} + {1})", SYNO.SDS.Utils.StorageUtils.UiRenderHelper.DeviceTypeRender(n[1]), SYNO.SDS.Utils.StorageUtils.UiRenderHelper.DeviceTypeRender(n[2]))) : "-" !== t && SYNO.Debug.warn("unknown space type: ", t), !1 !== e ? String.format('{0} <font class="normal-font">{1}</font>', i, s) : String.format("{0} {1}", i, s)
        },
        DeviceTypeRender: function(t) {
            return t in h ? h[t].text : "unknown"
        },
        ParseID: function(t) {
            var e = {
                id: 0,
                location: ""
            };
            return isNaN(t) && "X" == t.charAt(0) ? (e.id = t.substring(1), e.location = "ebox") : (e.id = t, e.location = "internal"), e
        },
        DiskIDRender: function(t) {
            var e = SYNO.SDS.Utils.StorageUtils.UiRenderHelper.ParseID(t);
            return "ebox" == e.location ? String.format("{0} {1} ({2})", _T("volume", "volume_disk"), e.id, _T("volume", "volume_expansion")) : String.format("{0} {1}", _T("volume", "volume_disk"), e.id)
        },
        DiskStatusRenderMap: function(t) {
            var e = p[t];
            return e ? {
                text: e.text,
                color: e.color
            } : Ext.isEmpty(t) || null === t.match("%") ? {
                text: "",
                color: ""
            } : {
                text: _T("disk_info", "disk_secure_erasing") + ": " + t,
                color: "blue-status"
            }
        },
        DiskStatusRender: function(t) {
            var e = SYNO.SDS.Utils.StorageUtils.UiRenderHelper.DiskStatusRenderMap(t);
            return String.format('<span class="{0}">{1}</span>', e.color, e.text)
        },
        DiskStatusTooltipRender: function(t, e) {
            var i = p[t];
            if ("ssd cache" === e || Ext.isEmpty(e) || "yes" === _D("no_disk_system", "no") || "yes" === _D("support_dual_head", "no")) {
                if ("normal" === t) return _T("volume", "volume_diskinuse_without_sys_tooltip");
                if ("not_use" === t) return _T("volume", "volume_disknotuse_without_sys_tooltip")
            }
            return i ? i.tooltip : ""
        },
        DiskSwapStatusRender: function(t) {
            switch (t) {
                case "normal":
                    return '<span class="green-status">' + _T("volume", "volume_diskinuse") + "</span>";
                case "failed":
                case "crashed":
                    return '<span class="red-status">' + _T("volume", "volume_diskfailed") + "</span>";
                case "rebuild":
                    return '<span class="blue-status">' + _T("volume", "volume_disk_rebuild") + "</span>";
                case "spare":
                    return '<span class="blue-status">' + _T("volume", "volume_status_waiting") + "</span>";
                case "deleting":
                    return '<span class="blue-status">' + _T("volume", "swap_device_removing") + "</span>";
                case "none":
                    return "-"
            }
        },
        smartStatusRender: function(t, e) {
            var i = S[t];
            return "-1" === e ? String.format('<span class="blue-status">{0}</span>', _T("background_task", "task_processing")) : Ext.isEmpty(e) || null === e.match("%") ? i ? String.format('<span class="{0}">{1}</span>', i.color, i.text) : String.format('<span class="green-status">{0}</span>', _T("common", "loading")) : String.format('<span class="blue-status">{0}</span>', _T("smart", "smart_test_remain") + ": " + e)
        },
        smartStatusWithProgressRender: function(t) {
            return SYNO.SDS.Utils.StorageUtils.UiRenderHelper.smartStatusRender(t.status, t.progress)
        },
        DiskDisconnectStatusRender: function(t) {
            var e, i = "-";
            return Ext.isEmpty(t) ? {
                text: _T("disk_info", "disk_status_normal"),
                color: "green-status"
            } : ((e = parseInt(t)) >= 0 && e < 2 && (i = String.fromCharCode("A".charCodeAt(0) + e)), {
                text: String.format(_T("disk_info", "disk_status_disconnect"), i),
                color: "red-status"
            })
        },
        DiskSummaryStatusRenderMap: function(t, e) {
            var i, s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            if ("space" === t) i = p[e];
            else if ("health" === t) i = g[e];
            else if ("processing" === t) i = _[e];
            else if ("smart" === t) i = S[e];
            else {
                if ("disconnect" !== t) return SYNO.Debug.error("Invalid arguments", arguments), {
                    text: "",
                    color: ""
                };
                i = SYNO.SDS.Utils.StorageUtils.UiRenderHelper.DiskDisconnectStatusRender(e)
            }
            return i && i.hasOwnProperty("color") && i.hasOwnProperty("text") ? "processing" !== t || Ext.isEmpty(s) || "-1" === s ? {
                text: i.text,
                color: i.color
            } : {
                text: String.format("{0}{1} {2}", i.text, _T("common", "colon"), s),
                color: i.color
            } : (SYNO.Debug.error("Invalid arguments", arguments), {
                text: "",
                color: ""
            })
        },
        DiskSummaryStatusRender: function(t, e) {
            var i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
                s = SYNO.SDS.Utils.StorageUtils.UiRenderHelper.DiskSummaryStatusRenderMap(t, e, i);
            return String.format('<span class="{0}">{1}</span>', s.color, s.text)
        },
        DiskTypeRender: function(t, e) {
            return e ? String.format("{0} / {1}", t.get("diskType"), t.get("isSsd") ? "SSD" : "HDD") : "NVMe" === t.get("diskType") ? String.format("NVMe / {0}", t.get("isSsd") ? "SSD" : "HDD") : t.get("isSsd") ? "SSD" : "HDD"
        },
        AddDiskTypeRender: function(t) {
            switch (t) {
                case "repair":
                    return _T("volume", "volume_adddisk2_type_repair");
                case "data_scrubbing":
                    return _T("volume", "data_scrubbing_page_title");
                case "repair_sys_partition":
                    return _T("volume", "volume_repair_syspart");
                case "expand_by_disk":
                    return _T("volume", "volume_adddisk2_type_expand_disk");
                case "expand_with_unalloc_size":
                    return _T("volume", "volume_adddisk2_type_expand_size");
                case "migrate":
                    return _T("volume", "volume_adddisk2_type_migrate");
                case "expand_unfinished_shr":
                    return _T("volume", "continue_unfinished_shr");
                case "convert_shr_to_pool":
                    return _T("volume", "volume_convert_shr_raidgroup_to_pool")
            }
        },
        MigrateTypeRender: function(t) {
            switch (t) {
                case "add_mirror":
                    return _T("volume", "volume_migrate_add_mirror");
                case "to_raid1":
                    return _T("volume", "volume_migrate_to_raid1");
                case "to_raid5":
                    return _T("volume", "volume_migrate_to_raid5");
                case "to_raid5+spare":
                    return _T("volume", "volume_migrate_to_raid5_spare");
                case "to_raid6":
                    return _T("volume", "volume_migrate_to_raid6");
                case "to_shr2":
                    return _T("volume", "volume_migrate_to_shr2")
            }
        },
        TargetStatusRender: function(t, e) {
            var i, n = "",
                o = !1;
            switch (t) {
                case "processing":
                case "creating":
                case "deleting":
                    o = !0
            }
            return t in s ? (i = s[t], n = String.format('<span class="{0}">{1}</span>', i.color, i.text), 0 === e && o && (n = String.format("{0}<span class='{1}' style='white-space:nowrap'>({2})</span>", n, s.waiting.color, s.waiting.text)), n) : ""
        },
        SpareStatusRender: function(t, e, i) {
            var s = "";
            return "none" === t ? String.format('<span class="red-status">{0}</span>', _T("volume", "volume_status_deverr")) : "repairing" === t || "replacing" === t ? (s = "repairing" === t ? _T("volume", "volume_status_repair") : _T("volume", "volume_status_replace"), e && i ? String.format('<span class="blue-status">{0} {1}, {2} {3}</span>', s, e, _T("volume", "volume_raid_subgroup"), i) : e ? String.format('<span class="blue-status">{0} ({1})</span>', s, e) : String.format('<span class="blue-status">{0}</span>', s)) : "standby" == t ? String.format('<span class="green-status">{0}</span>', _T("volume", "volume_hot_spare")) : "&nbsp;"
        },
        SnapShotStatusRender: function(t) {
            return SYNO.SDS.Utils.StorageUtils.UiRenderHelper.StatusRender(t.type, t.progress)
        },
        getErrorMsg: function(t) {
            var e = _T("common", "commfail");
            return t.errinfo && t.errinfo.sec && t.errinfo.key && (e = _T(t.errinfo.sec, t.errinfo.key), Ext.isArray(t.errinfo.params) ? (t.errinfo.params.unshift(e), e = String.format.apply(String, t.errinfo.params)) : Ext.isString(t.errinfo.params) && (e = String.format(e, t.errinfo.params))), e
        },
        decodeResponse: function(t, e) {
            var i = null,
                s = {
                    success: !1,
                    text: _T("common", "commfail")
                };
            if (!t || !e) return SYNO.Debug.error("response fail"), s;
            try {
                i = Ext.util.JSON.decode(e.responseText)
            } catch (t) {
                return s.text = "json decode error: " + t, s
            }
            return i ? (i.success || (i.text = SYNO.SDS.Utils.StorageUtils.UiRenderHelper.getErrorMsg(i)), i) : (s.text = "json decode error", s)
        },
        htmlEncoder: function(t) {
            return t = (t = t.replace(/</g, "&lt;")).replace(/>/g, "&gt;")
        },
        htmlDecoder: function(t) {
            return t ? t = (t = t.replace(/&lt;/g, "<")).replace(/&gt;/g, ">") : ""
        },
        getServiceNames: function(t) {
            var e = [],
                i = [];
            return Ext.each(t, function(t) {
                t in r ? e.push(r[t]) : -1 != t.lastIndexOf(":") ? (i = t.split(":"), e.push(_T(i[0], i[1]))) : e.push(t)
            }), e.join(", ")
        },
        getVolumeNames: function(t) {
            var e = this,
                i = [];
            return Ext.each(t, function(t) {
                Ext.isString(t) ? i.push(e.SpaceIDParser(t).str) : t.name ? i.push(e.SpaceIDParser(t.name).str) : t.id && i.push(e.SpaceIDParser(t.id).str)
            }), i.join(", ")
        },
        getNamesString: function(t) {
            var e = [];
            return Ext.each(t, function(t) {
                e.push(t.name)
            }), e.join(", ")
        },
        disableServices: function(t) {
            Ext.each(t, function(t) {
                Ext.isString(a[t]) && SYNO.SDS.StatusNotifier.setServiceDisabled(a[t], !0)
            })
        },
        DiskTemperatureRender: function(t) {
            return -1 === t ? "-" : String.format("{0} {1} / {2} {3}", t, _T("status", "celsius"), (9 * t / 5 + 32).toFixed(0), _T("status", "fahrenheit"))
        },
        CacheDeviceRenderer: function(t) {
            return -1 === t.search("Cache device") ? t : t.replace("Cache device", _T("volume", "dedicated_ssd_cache"))
        },
        DiskNameRenderer: function(t, e) {
            var i, s, n, o = /(\d+)( \((.*)\))*/.exec(t);
            return o && 4 == o.length ? (i = o[1], !0 === e || void 0 === o[2] || "" === o[2] || void 0 === o[3] || "" === o[3] ? String.format("{0} {1}", _T("volume", "volume_disk"), i) : 0 <= (n = o[3]).indexOf("DX") || 0 <= n.indexOf("RX") || 0 <= n.indexOf("FX") ? String.format("{0} {1} ({2})", _T("volume", "volume_disk"), i, n) : -1 === n.indexOf("-") ? "no" === _D("supportsas", "no") ? String.format("{0} {1} ({2})", _T("volume", "volume_disk"), i, _T("volume", "volume_expansion")) : String.format("{0} {1} ({2})", _T("volume", "volume_disk"), i, _T("volume", "volume_unknown_expansion")) : (s = n.split("-"), String.format("{0} {1} ({2} {3})", _T("volume", "volume_disk"), i, _T("volume", "volume_expansion"), s[1]))) : t
        },
        DiskDisplayNameGet: function(t, e) {
            var i = "",
                s = "",
                n = JSON.parse(t),
                o = !0,
                r = !1,
                a = void 0;
            try {
                for (var l, c = n[Symbol.iterator](); !(o = (l = c.next()).done); o = !0) {
                    var u = l.value;
                    if (s = SYNO.SDS.UIString.GetLocalizedString(u, ""), e && "(" === s) break;
                    i += s
                }
            } catch (t) {
                r = !0, a = t
            } finally {
                try {
                    o || null == c.return || c.return()
                } finally {
                    if (r) throw a
                }
            }
            return i
        },
        DeprecatedDiskDisplayNameGet: function(t, e, i, s, n) {
            var o = 0,
                r = _D("upnpmodelname"),
                a = SYNO.SDS.Utils.StorageUtils.UiRenderHelper;
            if (!n && -1 === i) return a.DiskNameRenderer(t, e);
            if (n) {
                switch (r.toLowerCase()) {
                    case "rs3413xs+":
                    case "rs10613xs+":
                        return o = 10, String.format("{0} {1}", _T("volume", "dedicated_ssd_cache"), s - o)
                }
                return 0 === i ? String.format("{0} {1}", _T("volume", "dedicated_ssd_cache"), s) : String.format("{0} {1}-{2}", _T("volume", "dedicated_ssd_cache"), i, s)
            }
            return 0 === i ? String.format("{0} {1}", _T("volume", "expansion_disk"), s) : String.format("{0} {1}-{2}", _T("volume", "expansion_disk"), i, s)
        },
        SBTimeStringRender: function(t, e) {
            var i, s, n, o, r, a = function(t) {
                    return 0 === t ? "" : t + " " + (1 === t ? _T("disk_info", "ssd_bundle_time_month") : _T("disk_info", "ssd_bundle_time_months"))
                },
                l = function(t, e) {
                    return 0 === e.length ? t : 0 === t.length ? e : t + " " + e
                };
            return "not_enough_time" === t ? _T("disk_info", "ssd_bundle_calculating") : !0 === e ? _T("disk_info", "ssd_bundle_replace_now") : 365 > t ? (s = Math.floor(t / 30), n = Math.floor(t % 30 / 7), l(a(s), 0 === (r = n) ? "" : r + " " + (1 === r ? _T("disk_info", "ssd_bundle_time_week") : _T("disk_info", "ssd_bundle_time_weeks")))) : 1825 >= t ? (i = Math.floor(t / 365), s = Math.floor(t % 365 / 30), l(0 === (o = i) ? "" : o + " " + (1 === o ? _T("disk_info", "ssd_bundle_time_year") : _T("disk_info", "ssd_bundle_time_years")), a(s))) : _T("disk_info", "ssd_bundle_time_long")
        },
        SBTimeStringFormatRender: function(t, e) {
            var i;
            return i = SYNO.SDS.Utils.StorageUtils.UiRenderHelper.SBTimeStringRender(t, e), !0 === e ? String.format('<span class="red-status">{0}</span>', i) : String.format('<span class="green-status">{0}</span>', i)
        },
        RemainLifeRenderMap: function(t, e) {
            return -1 === t ? {
                text: "-",
                color: ""
            } : e ? {
                text: t + " %",
                color: "red-status"
            } : {
                text: t + " %",
                color: "green-status"
            }
        },
        RemainLifeRender: function(t, e, i) {
            var s = SYNO.SDS.Utils.StorageUtils.UiRenderHelper.RemainLifeRenderMap(t, i);
            return -1 === t || e || (s.text = _T("disk_info", "disk_status_normal")), String.format('<span class="{0}">{1}</span>', s.color, s.text)
        },
        RemainLifeRenderOld: function(t, e, i) {
            return -1 === t ? "-" : i ? String.format('<span class="red-status">{0} %</span>', t) : e ? String.format('<span class="green-status">{0} %</span>', t) : String.format('<span class="green-status" ext:qtip="{1} %">{0}</span>', _T("disk_info", "disk_status_normal"), t)
        },
        BadSecCtRender: function(t) {
            return -1 === t ? "-" : t
        },
        advStatusRender: function(t, e) {
            var i = f[t],
                s = new RegExp("%");
            return "-1" === e ? String.format('<span class="blue-status">{0}</span>', _T("background_task", "task_processing")) : null !== s.exec(e) ? String.format('<span class="blue-status">{0}</span>', _T("smart", "smart_test_remain") + ": " + e) : i ? String.format('<span class="{0}">{1}</span>', i.color, i.text) : String.format('<span class="green-status">{0}</span>', _T("common", "loading"))
        },
        smartTestStatusRender: function(t) {
            var e = m[t];
            return e ? String.format('<span class="{0}">{1}</span>', e.color, e.text) : String.format('<span class="green-status">{0}</span>', _T("common", "loading"))
        },
        textAnimate: function(t, e, i) {
            switch (i) {
                case 1:
                    t.innerHTML = String.format('<span class="blue-status">{0}.</span>', e);
                    break;
                case 2:
                    t.innerHTML = String.format('<span class="blue-status">{0}..</span>', e);
                    break;
                case 3:
                    t.innerHTML = String.format('<span class="blue-status">{0}...</span>', e);
                    break;
                default:
                    t.innerHTML = String.format('<span class="blue-status">{0}</span>', e)
            }
            this.taskAnimTask.delay(500, null, null, [t, e, (i + 1) % 4])
        },
        setUpdateTimeAnimate: function(t, e, i) {
            if (this.taskAnimTask = this.taskAnimTask || new Ext.util.DelayedTask(this.textAnimate), !t) return e.setValue(i), void this.taskAnimTask.cancel();
            this.taskAnimTask.delay(0, null, this, [e.el.dom, i, 0])
        },
        WarningTitleStringGet: function(t, e) {
            var i = "";
            switch (t) {
                case "smart":
                    i = String.format(_T("disk_info", "smart_info_modify_warn_title"), e);
                    break;
                case "smart_test":
                    i = _T("disk_info", "smart_test_modify_warn_title");
                    break;
                case "unc":
                    i = _T("disk_info", "disk_bad_sector_ct");
                    break;
                case "life":
                    i = _T("disk_info", "disk_remain_life");
                    break;
                case "adv":
                    i = _T("disk_info", "disk_ironwolf_health");
                    break;
                case "wdda":
                    i = _T("disk_info", "disk_wdda_title");
                    break;
                case "nvme_perc_used_full":
                    i = _T("disk_info", "disk_nvme_perc_used");
                    break;
                default:
                    return void SYNO.Debug.error("no such value", t)
            }
            return i
        },
        DiskOverviewStatusRenderMap: function(t) {
            var e = g[t];
            return e ? {
                text: e.text,
                color: e.color
            } : {
                text: t,
                color: "green-status"
            }
        },
        DiskOverviewStatusRender: function(t) {
            var e = SYNO.SDS.Utils.StorageUtils.UiRenderHelper.DiskOverviewStatusRenderMap(t);
            return String.format('<span class="{0}">{1}</span>', e.color, e.text)
        },
        DiskTestLogRender: function(t) {
            return x[t]
        },
        DiskWddaRender: function(t) {
            var e = v[t];
            return e || v.unknown
        },
        DiskPredictionMainFactorRender: function(t, e) {
            var i = "";
            switch (t) {
                case "bad_sec_ct":
                case "bad_sec_ct_diff":
                    i = _T("disk_info", "disk_prediction_main_factor_bad_sec_ct_diff");
                    break;
                case "rule_retry":
                case "retry_diff":
                case "retry":
                    i = _T("disk_info", "disk_prediction_main_factor_retry_diff");
                    break;
                case "unc_diff":
                    i = _T("disk_info", "disk_prediction_main_factor_unc_diff");
                    break;
                case "unc":
                case "rule_unc":
                    i = _T("disk_info", "disk_prediction_main_factor_unc");
                    break;
                case "rule_idnf":
                    i = _T("disk_info", "disk_prediction_main_factor_rule_idnf");
                    break;
                default:
                    if (-1 === t.indexOf("smart_")) SYNO.Debug.error("no such main factor: ", t);
                    else
                        for (var s = /smart_{1}(\d+)_/g.exec(t)[1], n = 0; n < e.length; n++) {
                            var o = e[n];
                            parseInt(s) === parseInt(o.id) && (i = String.format(_T("disk_info", "disk_prediction_main_factor_smart_info"), o.id, o.name))
                        }
            }
            return i
        },
        DiskCompatibilityGet: function(t, e) {
            var i = y[e];
            switch (i || (i = y.disabled), t) {
                case "tooltip":
                    return Ext.util.Format.htmlEncode(i.tooltip);
                case "class":
                    return i.cls;
                case "status":
                    return String.format('<span class="{0}">{1}</span>', i.color, i.text)
            }
        },
        DriveFirmwareRender: function(t, e, i, s) {
            var n, o, r, a, l = t;
            return "upgrading" === e ? o = _T("disk_info", "fwupgrade_status_upgrading") : "upgrade_firmware" === e ? (r = "sm-fwupgrade-upgrade-fw-link", a = "red-status", o = _T("disk_info", "fwupgrade_status_upgrade_firmware")) : "upgrade_dsm" === e ? (r = "sm-fwupgrade-upgrade-dsm-link", a = "red-status", o = _T("disk_info", "fwupgrade_status_upgrade_dsm")) : "upgrade_database" === e && (r = "sm-fwupgrade-upgrade-db-link", a = "orange-status", o = _T("disk_info", "fwupgrade_status_upgrade_database")), o && (n = o, s && a && r && (n = String.format('<span style="text-decoration:underline; cursor: pointer;" class="{0} {1}">{2}</span>', a, r, n)), l = String.format("{0} ({1})", l, n)), i && (l = String.format('<div ext:qtip="{0}">{1}</div>', this.DriveFirmwareRender(t, e, !1, !1), l)), l
        }
    }
}, SYNO.SDS.Utils.StorageUtils.UiRenderHelper = SYNO.SDS.Utils.StorageUtils.UiRenderHelperInitializer(), SYNO.SDS.Utils.StorageUtils.VolumeNameRenderer = function(t) {
    var e, i;
    if (Ext.isString(t)) e = t;
    else {
        if ("internal" !== t.location) return t.display_name || "";
        if (!Ext.isString(t.volume_path)) return "";
        e = t.volume_path
    }
    return (i = e.match(/volume\D*(\d+)/)) && 2 === i.length ? String.format("{0} {1}", _T("volume", "volume"), i[1]) : ""
}, SYNO.SDS.Utils.StorageUtils.VolumeNameSizeRenderer = function(t) {
    var e, i;
    return e = SYNO.SDS.Utils.StorageUtils.VolumeNameRenderer(t), i = SYNO.SDS.Utils.StorageUtils.UiRenderHelper.SizeRender(t.size_free_byte, 10), String.format("{0} ({1}{2} {3})", e, _T("volume", "volume_freesize"), _T("common", "colon"), i)
}, SYNO.SDS.Utils.CapacityRender = function(t, e) {
    var i = _T("common", "size_mb"),
        s = t;
    s < 0 && (s = 0), s >= 1024 && (s /= 1024, i = _T("common", "size_gb")), s >= 1024 && (s /= 1024, i = _T("common", "size_tb"));
    var n = e || 2;
    return s.toFixed(n) + " " + i
}, SYNO.SDS.Utils.StorageUtils.FirmwareStatusClickHandler = function(t) {
    var e = function(t, e) {
        return t.hasClass ? t.hasClass(e) : !!t.contains && t.contains(e)
    };
    t && (e(t, "sm-fwupgrade-upgrade-fw-link") ? SYNO.SDS.AppLaunch("SYNO.SDS.StorageManager.Instance", {
        fn: "SYNO.SDS.StorageManager.Disk.Main",
        tab: "disk-tab",
        dlg: "SYNO.SDS.StorageManager.Wizard.FirmwareUpgrade",
        modalParam: {
            requireDiskMap: !0,
            requirePassiveDiskMapIfSHA: !0
        }
    }) : e(t, "sm-fwupgrade-upgrade-dsm-link") ? SYNO.SDS.AppLaunch("SYNO.SDS.AdminCenter.Application", {
        fn: "SYNO.SDS.AdminCenter.Update_Reset.Main"
    }) : e(t, "sm-fwupgrade-upgrade-db-link") && SYNO.SDS.AppLaunch("SYNO.SDS.StorageManager.Instance", {
        fn: "SYNO.SDS.StorageManager.Disk.Main",
        tab: "settings-tab"
    }))
}, Ext.namespace("SYNO.SDS.Utils.Network"), SYNO.SDS.Utils.Network = {
    MacIPAnd: function(t, e) {
        var i, s, n, o, r = [];
        for (o = 0; o < 32; o++) s = t % 2, n = e % 2, r[o] = 1 == s && 1 == n ? 1 : 0, t = (t - s) / 2, e = (e - n) / 2;
        for (i = 0, o = 31; o >= 0; o--) i = 2 * i + r[o];
        return i
    },
    GetIPValue: function(t) {
        var e = t.split("."),
            i = 0;
        if (4 !== e.length) return !1;
        for (var s = 0; s <= 3; s++) i *= 256, i += parseInt(e[s], 10);
        return i
    },
    GetIPStr: function(t) {
        for (var e = [], i = 0; i <= 3; i++) e.push(Math.floor(t % 256)), t = Math.floor(t / 256);
        return String.format("{0}.{1}.{2}.{3}", e[3], e[2], e[1], e[0])
    },
    GatewayMatchIP: function(t, e, i) {
        var s = SYNO.SDS.Utils.Network.GetIPValue(t),
            n = SYNO.SDS.Utils.Network.GetIPValue(i),
            o = SYNO.SDS.Utils.Network.GetIPValue(e),
            r = SYNO.SDS.Utils.Network.MacIPAnd(s, n),
            a = SYNO.SDS.Utils.Network.MacIPAnd(o, n);
        return 0 !== r && r == a
    },
    idToString: function(t, e) {
        var i, s = "",
            n = {
                eth: "lan",
                br: "bridge",
                ovs_eth: "ovseth",
                ovs_bond: "ovsbond",
                wlan: "wificlient",
                gwlan: "wifiguest",
                bond: "bond",
                ppp: "pppoe",
                lbr: "local_bridge",
                gbr: "guest_bridge",
                ap: "wifiap",
                usbmodem: "usbmodem"
            },
            o = {
                lan: _T("tcpip", "tcpip_lan_port"),
                wan: _T("network", "if_internet"),
                ovseth: _T("tcpip", "tcpip_lan_port"),
                ovsbond: _T("network", "if_bond"),
                wificlient: _T("network", "if_wireless"),
                wifiguest: _T("wireless_ap", "ap_guest_network"),
                bond: _T("network", "if_bond"),
                pppoe: _T("tree", "leaf_pppoe"),
                bridge: _T("tcpip", "tcpip_lan_port"),
                local_bridge: _T("network", "if_wireless_lan"),
                guest_bridge: _T("wireless_ap", "ap_guest_network"),
                wifiap: _T("network", "if_hotspot"),
                usbmodem: _T("network", "usbmodem_name"),
                vpn: _T("vpnc", "app_name"),
                total: _T("rsrcmonitor", "total"),
                docker: _TT("SYNO.SDS.Docker.Application", "app", "displayname")
            };
        if ("tun0" === t) return o.vpn;
        if ("docker0" === t) return o.docker;
        if ("total" === t) return o.total;
        if (0 === t.indexOf("ddsm")) return o.docker;
        if (new RegExp(/^ppp[2-3][0-9]{2}$/).exec(t)) return o.vpn;
        if (new RegExp(/^ppp1[0-9]{2}$/).exec(t)) return o.usbmodem;
        if ("pppoe" === t) return o[t];
        if (0 === t.indexOf("6in4-")) return SYNO.SDS.Utils.Network.idToString.apply(this, [t.substring(5)]) + "(" + _T("tree", "leaf_tunnel") + ")";
        if (i = t.replace(/\.\d+$/, "").replace(/\d+$/, ""), s = t.replace(/\D+/, "").replace(/\.\d+$/, ""), !e && i in n && (e = n[i]), !(e in o)) return "(unknown) " + t;
        if (!SYNO.SDS.Utils.Network.isMultiLan.apply(this)) switch (e) {
            case "lan":
            case "wan":
                return o[e]
        }
        switch (e) {
            case "pppoe":
            case "bridge":
            case "local_bridge":
            case "guest_bridge":
            case "usbmodem":
                return o[e];
            default:
                return s = parseInt(s, 10) + 1, o[e] + " " + s
        }
    },
    isPPPoE: function(t) {
        return "ppp0" === t
    },
    isMultiLan: function() {
        var t = "";
        return t = SYNO.SDS.Utils.Network === this ? _D("maxlanport", "1") : this._D("maxlanport", "1"), 1 < parseInt(t, 10)
    },
    checkExternalIP: function(t) {
        if (!t) return !1;
        var e, i;
        if (t = t.toLowerCase(), !Ext.form.VTypes.looseip(t)) return !0;
        if (t.indexOf(".") < 0 && 0 === t.indexOf("fc00:")) return !1;
        if (t.indexOf(".") < 0) return !1;
        for (e in i = t.split(".")) i.hasOwnProperty(e) && (i[e] = parseInt(i[e], 10));
        return 10 != i[0] && (!(172 == i[0] && i[1] >= 16 && i[1] <= 31) && (192 != i[0] || 168 != i[1]))
    },
    getExternalHostName: function(t) {
        return _S("external_host_ip") && "" !== _S("external_host_ip") ? _S("external_host_ip") : _S("rewrite_mode") && !Ext.isEmpty(_S("rewrite_host")) && Ext.isString(_S("rewrite_host")) ? _S("rewrite_host") : _S("ddns_hostname") && "" !== _S("ddns_hostname") ? _S("ddns_hostname") : t && _S("external_ip") && "" !== _S("external_ip") ? _S("external_ip") : window.location.hostname
    },
    getURLprefix: function(t) {
        var e, i, s;
        return e = SYNO.SDS.Utils.Network.getExternalHostName(t), s = window.location.protocol + "//" + e, i = window.location.port, _S("rewrite_mode") || (i = "https:" === window.location.protocol ? _S("external_port_dsm_https") && "" !== _S("external_port_dsm_https") ? _S("external_port_dsm_https") : window.location.port : _S("external_port_dsm_http") && "" !== _S("external_port_dsm_http") ? _S("external_port_dsm_http") : window.location.port), i && (s += ":" + i), s
    },
    isSupportTopology: function() {
        return "yes" === (SYNO.SDS.Utils.Network === this ? _S("support_net_topology") : this._S("support_net_topology"))
    }
}, SYNO.SDS.DateTimeUtils = function() {
    var t = ["Y-m-d", "Y/m/d", "Y.m.d", "d-m-Y", "d/m/Y", "d.m.Y", "m-d-Y", "m/d/Y", "m.d.Y"],
        e = ["YYYY-MM-dd", "YYYY/MM/dd", "YYYY.MM.dd", "dd-MM-YYYY", "dd/MM/YYYY", "dd.MM.YYYY", "MM-dd-YYYY", "MM/dd/YYYY", "MM.dd.YYYY"],
        i = ["h:i", "H:i"],
        s = [_T("common", "pref_time_format_12") || "12-hour", _T("common", "pref_time_format_24") || "24-hour"],
        n = [" a", ""],
        o = [0, 1].map(function(t) {
            return i[t] + n[t]
        }),
        r = t[0],
        a = o[1],
        l = {
            chs: t[0],
            cht: t[0],
            csy: t[4],
            dan: t[4],
            enu: t[7],
            fre: t[4],
            ger: t[5],
            hun: t[0],
            ita: t[4],
            jpn: t[0],
            krn: t[0],
            nld: t[3],
            nor: t[5],
            plk: t[5],
            ptb: t[4],
            ptg: t[4],
            rus: t[5],
            spn: t[4],
            sve: t[0],
            tha: t[4],
            trk: t[5]
        };
    return {
        SupportedDateFormats: t,
        SupportedTimeFormats: o,
        GetDateFormatByLang: function(t) {
            return l[t] || r
        },
        GetTimeFormatByLang: function(t) {
            return a
        },
        GetSystemDateFormat: function() {
            return _S("date_format") || r
        },
        GetSystemTimeFormat: function() {
            return _S("time_format") || a
        },
        CreateDateFormatArray: function(t) {
            var i = SYNO.SDS.DateTimeUtils.SupportedDateFormats.map(function(t, i) {
                    return [t, e[i]]
                }),
                s = SYNO.SDS.DateTimeUtils.GetSystemDateFormat();
            return t && Ext.each(i, function(t) {
                t[0] === s && (t[1] = t[1] + " (" + _T("common", "sys_default_setting") + ")")
            }), i
        },
        CreateDateFormatJsonOptions: function(t) {
            return SYNO.SDS.DateTimeUtils.CreateDateFormatArray(t).map(function(t) {
                return {
                    value: t[0],
                    display: t[1]
                }
            })
        },
        CreateDateFormatStore: function(t) {
            var e = SYNO.SDS.DateTimeUtils.CreateDateFormatArray(t);
            return new Ext.data.ArrayStore({
                fields: ["value", "display"],
                autoDestroy: !0,
                data: e
            })
        },
        CreateTimeFormatArray: function(t) {
            var e = SYNO.SDS.DateTimeUtils.SupportedTimeFormats.map(function(t, e) {
                    return [t, s[e]]
                }),
                i = SYNO.SDS.DateTimeUtils.GetSystemTimeFormat();
            return t && Ext.each(e, function(t) {
                t[0] === i && (t[1] = t[1] + " (" + _T("common", "sys_default_setting") + ")")
            }), e
        },
        CreateTimeFormatJsonOptions: function(t) {
            return SYNO.SDS.DateTimeUtils.CreateTimeFormatArray(t).map(function(t) {
                return {
                    value: t[0],
                    display: t[1]
                }
            })
        },
        CreateTimeFormatStore: function(t) {
            var e = SYNO.SDS.DateTimeUtils.CreateTimeFormatArray(t);
            return new Ext.data.ArrayStore({
                fields: ["value", "display"],
                autoDestroy: !0,
                data: e
            })
        },
        SetUserFormat: function(t, e) {
            "string" == typeof e && ("date" === t ? SYNO.SDS.UserSettings.setProperty("Personal", "dateFormat", e) : "time" === t && SYNO.SDS.UserSettings.setProperty("Personal", "timeFormat", e))
        },
        RemoveUserFormat: function(t) {
            "date" === t ? SYNO.SDS.UserSettings.removeProperty("Personal", "dateFormat") : "time" === t && SYNO.SDS.UserSettings.removeProperty("Personal", "timeFormat")
        },
        GetYearMonthFormat: function() {
            return {
                "Y-m-d": "Y-m",
                "Y/m/d": "Y/m",
                "Y.m.d": "Y.m",
                "d-m-Y": "m-Y",
                "d/m/Y": "m/Y",
                "d.m.Y": "m.Y",
                "m-d-Y": "m-Y",
                "m/d/Y": "m/Y",
                "m.d.Y": "m.Y"
            } [SYNO.SDS.DateTimeUtils.GetDateFormat()]
        },
        GetMonthDateFormat: function() {
            return {
                "Y-m-d": "m-d",
                "Y/m/d": "m/d",
                "Y.m.d": "m.d",
                "d-m-Y": "d-m",
                "d/m/Y": "d/m",
                "d.m.Y": "d.m",
                "m-d-Y": "m-d",
                "m/d/Y": "m/d",
                "m.d.Y": "m.d"
            } [SYNO.SDS.DateTimeUtils.GetDateFormat()]
        },
        GetDateRawFormat: function() {
            return SYNO.SDS.UserSettings.getProperty("Personal", "dateFormat") || "system"
        },
        GetTimeRawFormat: function() {
            return SYNO.SDS.UserSettings.getProperty("Personal", "timeFormat") || "system"
        },
        GetDateFormat: function() {
            var t = SYNO.SDS.UserSettings.getProperty("Personal", "dateFormat");
            return t = "system" === t ? SYNO.SDS.DateTimeUtils.GetSystemDateFormat() : t || SYNO.SDS.DateTimeUtils.GetSystemDateFormat()
        },
        GetTimeFormat: function() {
            var t = SYNO.SDS.UserSettings.getProperty("Personal", "timeFormat");
            return t = "system" === t ? SYNO.SDS.DateTimeUtils.GetSystemTimeFormat() : t || SYNO.SDS.DateTimeUtils.GetSystemTimeFormat()
        },
        GetTimePrefix: function() {
            return SYNO.SDS.DateTimeUtils.GetTimeFormat().indexOf(i[1]) > -1 ? i[1] : i[0]
        },
        GetTimePostfix: function() {
            return SYNO.SDS.DateTimeUtils.GetTimeFormat().indexOf(i[1]) > -1 ? n[1] : n[0]
        },
        GetDateTimeFormat: function() {
            return SYNO.SDS.DateTimeUtils.GetDateFormat() + " " + SYNO.SDS.DateTimeUtils.GetTimeFormat()
        },
        GetDateTimeSecFormat: function() {
            var t = SYNO.SDS.DateTimeUtils;
            return t.GetDateFormat() + " " + t.GetTimePrefix() + ":s" + t.GetTimePostfix()
        },
        GetTimeSecFormat: function() {
            var t = SYNO.SDS.DateTimeUtils;
            return t.GetTimePrefix() + ":s" + t.GetTimePostfix()
        },
        GetDateTimeSecMsFormat: function() {
            var t = SYNO.SDS.DateTimeUtils,
                e = t.GetTimePrefix(),
                i = t.GetTimePostfix();
            return t.GetDateFormat() + " " + e + ":s.u" + i
        },
        GetTimeSecMsFormat: function() {
            var t = SYNO.SDS.DateTimeUtils;
            return t.GetTimePrefix() + ":s.u" + t.GetTimePostfix()
        }
    }
}(), SYNO.SDS.DateTimeFormatter = function(t, e) {
    if (!t || "[object Date]" !== Object.prototype.toString.call(t)) return "";
    var i, s = e && e.type,
        n = SYNO.SDS.DateTimeUtils;
    return i = "date" === s ? n.GetDateFormat() : "yearmonth" === s ? n.GetYearMonthFormat() : "monthdate" === s ? n.GetMonthDateFormat() : "time" === s ? n.GetTimeFormat() : "timesec" === s ? n.GetTimeSecFormat() : "datetimesec" === s ? n.GetDateTimeSecFormat() : "datetimesecms" === s ? n.GetDateTimeSecMsFormat() : n.GetDateTimeFormat(), t.format(i)
}, SYNO.SDS.Utils.createTimeItemStore = function(t) {
    var e = [],
        i = {
            hour: 24,
            min: 60,
            sec: 60
        };
    if (t in i) {
        for (var s = 0; s < i[t]; s++) e.push([s, String.leftPad(String(s), 2, "0")]);
        return new Ext.data.SimpleStore({
            id: 0,
            fields: ["value", "display"],
            data: e
        })
    }
    return null
}, SYNO.SDS.Utils.isBSTinEffect = function() {
    var t, e, i, s, n = new Date;
    for (t = 31; t > 0; t--)
        if (0 === (e = new Date(n.getFullYear(), 2, t)).getDay()) {
            i = e;
            break
        } for (t = 31; t > 0; t--)
        if (0 === (e = new Date(n.getFullYear(), 9, t)).getDay()) {
            s = e;
            break
        } return !(n < i || n > s)
}, SYNO.SDS.Utils._Language = {
    ENU: "enu",
    FRE: "fre",
    GER: "ger",
    ITA: "ita",
    SPN: "spn",
    CHT: "cht",
    CHS: "chs",
    JPN: "jpn",
    KRN: "krn",
    THA: "tha",
    RUS: "rus",
    NLD: "nld",
    CSY: "csy",
    PLK: "plk",
    DAN: "dan",
    SVE: "sve",
    HUN: "hun",
    TRK: "trk",
    NOR: "nor",
    PTG: "ptg",
    PTB: "ptb"
}, SYNO.SDS.Utils.Language = function() {
    var t, e = {},
        i = "",
        s = function(t, e, i) {
            Ext.isIE8 ? t[e] = i : Object.defineProperty(t, e, {
                value: i,
                enumerable: !0
            })
        };
    for (var n in t = {
            GetDefaultHelpLanguage: function() {
                return SYNO.SDS.Utils._Language.ENU
            },
            GetSupportedLanguage: function() {
                return e
            }
        }, SYNO.SDS.Utils._Language) SYNO.SDS.Utils._Language.hasOwnProperty(n) && (s(t, n, i = SYNO.SDS.Utils._Language[n]), s(e, i, _T("common", "language_" + i)));
    return t
}(), SYNO.SDS.Utils.getHelpLanguage = function(t) {
    var e = [SYNO.SDS.Utils.Language.DAN, SYNO.SDS.Utils.Language.SVE, SYNO.SDS.Utils.Language.HUN, SYNO.SDS.Utils.Language.TRK, SYNO.SDS.Utils.Language.NOR, SYNO.SDS.Utils.Language.PTG, SYNO.SDS.Utils.Language.PTB, SYNO.SDS.Utils.Language.THA];
    return t = t || _S("lang"), -1 !== e.indexOf(t) ? SYNO.SDS.Utils.Language.GetDefaultHelpLanguage() : SYNO.SDS.Utils.Language.GetSupportedLanguage()[t] ? t : SYNO.SDS.Utils.Language.GetDefaultHelpLanguage()
}, SYNO.SDS.Utils.getSupportedLanguage = function(t) {
    var e = SYNO.SDS.Utils.Language.GetSupportedLanguage(),
        i = [],
        s = 0;
    for (var n in e) e.hasOwnProperty(n) && (i[s++] = [n, e[n]]);
    return i = i.sort(function(t, e) {
        return t[1] > e[1] ? 1 : t[1] < e[1] ? -1 : 0
    }), t && i.unshift(["def", _T("common", "language_def")]), i
}, SYNO.SDS.Utils.getSupportedLanguageCodepage = function(t) {
    var e = {
            enu: _T("common", "language_enu"),
            fre: _T("common", "language_fre"),
            ger: _T("common", "language_ger"),
            gre: _T("common", "language_gre"),
            heb: _T("common", "language_heb"),
            tha: _T("common", "language_tha"),
            ita: _T("common", "language_ita"),
            spn: _T("common", "language_spn"),
            cht: _T("common", "language_cht"),
            chs: _T("common", "language_chs"),
            jpn: _T("common", "language_jpn"),
            krn: _T("common", "language_krn"),
            ptb: _T("common", "language_ptb"),
            rus: _T("common", "language_rus"),
            dan: _T("common", "language_dan"),
            nor: _T("common", "language_nor"),
            sve: _T("common", "language_sve"),
            nld: _T("common", "language_nld"),
            plk: _T("common", "language_plk"),
            ptg: _T("common", "language_ptg"),
            hun: _T("common", "language_hun"),
            trk: _T("common", "language_trk"),
            csy: _T("common", "language_csy"),
            ara: _T("common", "language_ara")
        },
        i = [],
        s = 0;
    for (var n in e) e.hasOwnProperty(n) && (i[s++] = [n, e[n]]);
    return i = i.sort(function(t, e) {
        return t[1] > e[1] ? 1 : t[1] < e[1] ? -1 : 0
    }), t && i.unshift(["def", _T("common", "language_def")]), i
}, SYNO.SDS.Utils.isCJKLang = function() {
    switch (SYNO.SDS.Session.lang) {
        case "cht":
        case "chs":
        case "jpn":
        case "krn":
            return !0;
        default:
            return !1
    }
}, SYNO.SDS.Utils.IsCJK = function(t) {
    if (!t) return !1;
    for (var e, i = function(t) {
            return /^[\u0800-\u4e00]/.test(t)
        }, s = function(t) {
            return /^[\u3130-\u318F]|^[\uAC00-\uD7AF]/.test(t)
        }, n = 0; n < t.length; n++)
        if (" " !== (e = t[n]) && (void 0 === e || !/^[\u4E00-\u9FA5]|^[\uFE30-\uFFA0]/.test(e) && !i(e) && !s(e))) return !1;
    return !0
}, SYNO.SDS.Utils.GetFeasibilityCheckMsg = function(t) {
    var e, i, s, n = "",
        o = t,
        r = [],
        a = !0;
    if (SYNO.SDS.Utils.IsJson(t)) {
        if ((e = Ext.util.JSON.decode(t)).task_i18n ? o = e.task_i18n : (o = e.task, a = !1), !o) return "";
        e.args && (r = e.args)
    }
    return n = a ? 1 === (i = o.split(":")).length ? o : 2 === i.length ? 0 === _T(i[0], i[1]).length ? _JSLIBSTR(i[0], i[1]) : _T(i[0], i[1]) : 3 === i.length ? _TT(i[0], i[1], i[2]) : o : o, Ext.isDefined(n) && 0 !== n.length || !Ext.isObject(e) || (n = e.task), 0 < r.length ? (r.unshift(n), s = String.format.apply(String, r)) : s = n, s
}, SYNO.SDS.Utils.GetFeasibilityCheckMsgJoin = function(t, e) {
    var i = [];
    return e = e || "<br> ", Ext.each(t, function(t) {
        i.push(SYNO.SDS.Utils.GetFeasibilityCheckMsg(t))
    }, this), i.join(e)
}, SYNO.SDS.Utils.isBrowserReservedPort = function(t, e) {
    var i = [1, 7, 9, 11, 13, 15, 17, 19, 20, 21, 22, 23, 25, 37, 42, 43, 53, 77, 79, 87, 95, 101, 102, 103, 104, 109, 110, 111, 113, 115, 117, 119, 123, 135, 139, 143, 179, 389, 465, 512, 513, 514, 515, 526, 530, 531, 532, 540, 556, 563, 587, 601, 636, 993, 995, 2049, 3659, 4045, 6e3, 6665, 6666, 6667, 6668, 6669],
        s = 0;
    t > e && (s = t, t = e, e = s);
    for (var n = 0; n < i.length; n++)
        if (t <= i[n] && e >= i[n]) return !0;
    return !1
}, SYNO.SDS.Utils.isReservedPort = function(t, e, i) {
    var s = [20, 21, 22, 23, 25, 69, 80, 110, 111, 137, 138, 139, 143, 161, 162, 199, 443, 445, 514, 515, 543, 548, 587, 631, 873, 892, 914, 915, 916, 993, 995, 2049, 3260, 3306, 3493, 4662, 4672, 5e3, 5001, 5005, 5006, 5335, 5432, 6281, 7e3, 7001, 9e3, 9002, 9900, 9901, 9997, 9998, 9999, 50001, 50002],
        n = [],
        o = [],
        r = 0;
    switch (e > i && (r = e, e = i, i = r), t) {
        case "ftp":
            o = [21];
            break;
        case "ssh":
            o = [22];
            break;
        case "http":
            o = [80];
            break;
        case "https":
            o = [443];
            break;
        case "www":
            o = [80, 443];
            break;
        case "webman":
        case "dsm":
            o = [5e3, 5001];
            break;
        case "cfs":
            o = [7e3, 7001];
            break;
        case "webdav":
            o = [5005, 5006];
            break;
        case "custsurveillance":
            o = [9900, 9901];
            break;
        case "emule":
            o = [4662, 4672];
            break;
        case "syslog":
            o = [514]
    }
    for (var a = 0; a < s.length; a++) {
        for (var l = !1, c = 0; c < o.length; c++)
            if (s[a] == o[c]) {
                l = !0;
                break
            } l || n.push(s[a])
    }
    for (a = 0; a < n.length; a++)
        if (e <= n[a] && i >= n[a]) return !0;
    if ("ftp" != t) {
        var u = parseInt(_D("ftp_pasv_def_min_port", "55536"), 10),
            d = parseInt(_D("ftp_pasv_def_max_port", "55663"), 10);
        if (e <= d && d <= i) return !0;
        if (u <= i && i <= d) return !0
    }
    if ("emule" != t) {
        if (e <= 4662 && 4662 <= i) return !0;
        if (e <= 4672 && 4672 <= i) return !0
    }
    if ("custsurveillance" != t) {
        if (e <= 9900 && 9900 <= i) return !0;
        if (e <= 9901 && 9901 <= i) return !0
    }
    if ("cfs" != t) {
        if (e <= 7e3 && 7e3 <= i) return !0;
        if (e <= 7001 && 7001 <= i) return !0
    }
    if ("webdav" != t) {
        if (e <= 5005 && 5005 <= i) return !0;
        if (e <= 5006 && 5006 <= i) return !0
    }
    return e <= 55910 && 55910 <= i || (55900 <= i && i <= 55910 || (e <= 3259 && 3259 <= i || 3240 <= i && i <= 3259))
}, Ext.BLANK_IMAGE_URL = "scripts/ext-3/resources/images/default/s.gif", Ext.data.Connection.prototype.timeout = 12e4, Ext.form.BasicForm.prototype.timeout = 120, Ext.QuickTip.prototype.maxWidth = 500, Ext.override(Ext.QuickTip, {
    hide: function() {
        return this.getEl().animate({
            opacity: {
                from: 1,
                to: 0
            }
        }, .3, function() {
            delete this.activeTarget, Ext.QuickTip.superclass.hide.call(this), this.getEl().setOpacity(1)
        }.createDelegate(this))
    }
}), Ext.override(Ext.Element, {
    addClassOnHover: function(t) {
        var e = this;
        "ontouchstart" in window || window.navigator.msPointerEnabled && window.navigator.msMaxTouchPoints > 0 ? Ext.getDoc().on("click", function(i) {
            i.within(e) ? e.addClass(t) : e.removeClass(t)
        }, e) : e.addClassOnOver(t)
    }
}), Ext.override(Ext.Component, {
    labelSeparator: _T("common", "colon"),
    getTaskRunner: function() {
        return this.taskRunner || (this.taskRunner = new SYNO.SDS.TaskRunner, this.addManagedComponent(this.taskRunner)), this.taskRunner
    },
    addTask: function(t) {
        return this.getTaskRunner().createTask(t)
    },
    addAjaxTask: function(t) {
        return this.getTaskRunner().createAjaxTask(t)
    },
    addWebAPITask: function(t) {
        return this.getTaskRunner().createWebAPITask(t)
    },
    getTask: function(t) {
        return this.taskRunner ? this.taskRunner.getTask(t) : null
    },
    removeTask: function(t) {
        var e = this.getTask(t);
        return e && e.remove(), e
    },
    addManagedComponent: function(t) {
        return this.components = this.components || [], this.components.push(t), t
    },
    removeManagedComponent: function(t) {
        return this.components = this.components || [], this.components.remove(t), t
    },
    beforeDestroy: function() {
        this.taskRunner = null, this.components = this.components || [];
        for (var t = 0; t < this.components.length; ++t) try {
            this.components[t] instanceof Vue ? this.components[t].$destroy() : this.components[t].destroy()
        } catch (e) {
            if (Ext.isDefined(SYNO.SDS.JSDebug)) throw SYNO.Debug.error(this.id, "sub-components[" + t + "] destroy failed.", this.components[t]), e
        }
        delete this.components
    },
    findWindow: function() {
        var t = this;
        if (t instanceof SYNO.SDS.BaseWindow) return t;
        for (; Ext.isObject(t.ownerCt); t = t.ownerCt);
        return t instanceof SYNO.SDS.BaseWindow ? t : void 0
    },
    findAppWindow: function() {
        var t = function(t) {
                return t && t._isVue && "AppWindow" === t.$options.name
            },
            e = this,
            i = Ext.getClassByName("SYNO.SDS.AppWindow");
        if (!Ext.isEmpty(i)) {
            if (e instanceof i || t(e)) return e;
            if (e._appWindow instanceof i || t(e._appWindow)) return e._appWindow;
            for (; Ext.isObject(e.ownerCt); e = e.ownerCt);
            if (e instanceof i || t(e._appWindow)) return this._appWindow = e, e;
            if (Ext.isObject(e)) {
                for (; Ext.isObject(e.owner || e.$options && e.$options.owner); e = e._isVue ? e.$options.owner : e.owner);
                return e instanceof i || t(e) ? (this._appWindow = e, e) : e.module && e.module.appWin && e.module.appWin instanceof i ? (this._appWindow = e.module.appWin, e.module.appWin) : void 0
            }
        }
    },
    getDsmVersion: function() {
        var t = this.findAppWindow();
        return t ? t.getOpenConfig("dsm_version") : null
    },
    getDsmHttpPort: function() {
        var t, e = this.findAppWindow();
        return e && e.hasOpenConfig("cms_ds_data") && (t = e.getOpenConfig("cms_ds_data").http_port), t
    },
    getDsmHost: function() {
        var t, e = this.findAppWindow();
        return e && e.hasOpenConfig("cms_ds_data") && (t = e.getOpenConfig("cms_ds_data").host), t
    },
    getBaseURL: function(t, e, i) {
        return t.appWindow = this.findAppWindow(), SYNO.API.GetBaseURL(t, e, i)
    },
    sendWebAPI: function(t) {
        return t.appWindow = this.findAppWindow(), SYNO.API.Request(t)
    },
    sendWebAPIPromise: function(t) {
        return new Promise(function(e, i) {
            t.callback = function(t, s, n, o) {
                t ? e(s) : i(s)
            }, this.sendWebAPI(t)
        }.bind(this))
    },
    pollReg: function(t) {
        return t.appWindow = this.findAppWindow(), SYNO.API.Request.Polling.Register(t)
    },
    pollUnreg: function(t) {
        return SYNO.API.Request.Polling.Unregister(t)
    },
    pollList: function(t) {
        return t.appWindow = this.findAppWindow(), SYNO.API.Request.Polling.List(t)
    },
    downloadWebAPI: function(t) {
        return t.appWindow = this.findAppWindow(), SYNO.SDS.Utils.IFrame.requestWebAPI(t)
    },
    IsAllowRelay: function() {
        var t = this.findAppWindow();
        return !!Ext.isObject(t) && (SYNO.SDS.Utils.CMS.IsAllowRelay && SYNO.SDS.Utils.CMS.IsAllowRelay(t))
    },
    _S: function(t) {
        var e = this.findAppWindow();
        return SYNO.API.Info.GetSession(e, t)
    },
    _D: function(t, e) {
        var i = this.findAppWindow();
        return SYNO.API.Info.GetDefine(i, t, e)
    },
    getKnownAPI: function(t) {
        var e = this.findAppWindow();
        return SYNO.API.Info.GetKnownAPI(e, t)
    },
    IsKnownAPI: function(t, e) {
        var i = SYNO.API.Info.GetKnownAPI(this.findAppWindow(), t);
        return !!Ext.isObject(i) && !(e < i.minVersion || i.maxVersion < e)
    }
}), Ext.override(Ext.grid.GridView, {
    onLayout: function() {
        var t = this.el.select(".x-grid3-scroller", this).elements[0];
        t.clientWidth === t.offsetWidth ? this.scrollOffset = 2 : this.scrollOffset = void 0, this.fitColumns(!1)
    }
}), Ext.override(Ext.data.Record, {
    set: function(t, e) {
        var i, s = Ext.isPrimitive(e) ? String : Ext.encode;
        if (s(this.data[t]) != s(e)) {
            if (this.dirty = !0, this.modified || (this.modified = {}), t in this.modified && this.modified[t] === e) {
                for (i in this.dirty = !1, delete this.modified[t], this.modified)
                    if (this.modified.hasOwnProperty(i)) {
                        this.dirty = !0;
                        break
                    }
            } else t in this.modified || (this.modified[t] = this.data[t]);
            this.data[t] = e, this.editing || this.afterEdit()
        }
    }
}), Ext.override(Ext.data.Store, {
    afterEdit: function(t) {
        var e = this.modified.indexOf(t);
        t.dirty && -1 == e ? this.modified.push(t) : t.dirty || -1 == e || this.modified.splice(e, 1), this.fireEvent("update", this, t, Ext.data.Record.EDIT)
    }
}), Ext.Element.addMethods(Ext.Fx), Ext.override(Ext.dd.DragSource, {
    validateTarget: function(t, e, i) {
        return !(i !== e.getTarget().id && !e.within(i)) || (this.getProxy().setStatus(this.dropNotAllowed), !1)
    },
    beforeDragEnter: function(t, e, i) {
        return this.validateTarget(t, e, i)
    },
    beforeDragOver: function(t, e, i) {
        var s = this.validateTarget(t, e, i);
        return this.proxy && this.proxy.setStatus(s ? this.dropAllowed : this.dropNotAllowed), s
    },
    beforeDragOut: function(t, e, i) {
        return this.validateTarget(t, e, i)
    },
    beforeDragDrop: function(t, e, i) {
        return !!this.validateTarget(t, e, i) || (this.onInvalidDrop(t, e, i), !1)
    }
}), Ext.override(Ext.form.CompositeField, {
    combineErrors: !1
}), Ext.isIE && (Ext.menu.BaseItem.prototype.clickHideDelay = -1), Ext.override(Ext.Window, {
    onRender: function(t, e) {
        Ext.Window.superclass.onRender.call(this, t, e), this.plain && this.el.addClass("x-window-plain"), this.focusEl = this.el.createChild({
            tag: "div",
            cls: "x-dlg-focus",
            tabIndex: "0",
            role: this.ariaRole || "dialog",
            "aria-label": this.title
        }, this.el.first()), this.focusEl.swallowEvent("click", !0), this.focusEl.addKeyListener(Ext.EventObject.TAB, this.onFirstTab, this), this.lastEl = this.el.createChild({
            tag: "div",
            cls: "x-dlg-focus",
            tabIndex: 0,
            role: "article",
            html: _T("desktop", "window_last_hint")
        }), this.lastEl.addKeyListener(Ext.EventObject.TAB, this.onLastTab, this), this.proxy = this.el.createProxy("x-window-proxy"), this.proxy.enableDisplayMode("block"), this.modal && (this.maskEl = this.container.createChild({
            cls: "ext-el-mask"
        }, this.el.dom), this.maskEl.enableDisplayMode("block"), this.maskEl.hide(), this.mon(this.maskEl, "click", this.focus, this)), this.maximizable && this.mon(this.header, "dblclick", this.toggleMaximize, this), this.frame && this.header && (this.tl = this.header.dom.parentNode.parentNode.parentNode)
    },
    onLastTab: function(t, e) {
        e.shiftKey || (e.preventDefault(), this.focusEl.focus())
    },
    onFirstTab: function(t, e) {
        if (e.shiftKey) e.preventDefault(), this.lastEl.focus();
        else if (Ext.isFunction(this.findTopWin)) {
            var i = this.findTopWin();
            i !== this && (e.preventDefault(), i.focus())
        }
    },
    beforeShow: function() {
        if (delete this.el.lastXY, delete this.el.lastLT, void 0 === this.x || void 0 === this.y) {
            var t = this.el.getAlignToXY(this.container, "c-c"),
                e = this.el.translatePoints(t[0], t[1]);
            this.x = void 0 === this.x ? e.left : this.x, this.y = void 0 === this.y ? e.top : this.y
        }
        this.el.setLeftTop(this.x, this.y), this.expandOnShow && this.expand(!1), this.modal && (Ext.getBody().addClass("x-body-masked"), this.maskEl.setSize(Ext.lib.Dom.getViewWidth(!0), Ext.lib.Dom.getViewHeight(!0)), this.maskEl.show())
    },
    onWindowResize: function() {
        this.maximized && this.fitContainer(), this.modal && (this.maskEl.setSize("100%", "100%"), this.maskEl.setSize(Ext.lib.Dom.getViewWidth(!0), Ext.lib.Dom.getViewHeight(!0))), this.doConstrain()
    },
    setZIndex: function(t) {
        this.modal && this.maskEl.setStyle("z-index", t), this.el.setZIndex(++t), t += 5, this.resizer && this.resizer.proxy.setStyle("z-index", ++t), this.lastZIndex = t
    },
    beforeDestroy: function() {
        this.rendered && (this.hide(), this.clearAnchor(), Ext.destroy(this.focusEl, this.resizer, this.dd, this.proxy, this.maskEl)), Ext.Window.superclass.beforeDestroy.call(this)
    },
    hide: function(t, e, i) {
        return this.hidden || !1 === this.fireEvent("beforehide", this) ? this : (e && this.on("hide", e, i, {
            single: !0
        }), this.hidden = !0, void 0 !== t && this.setAnimateTarget(t), this.modal && (this.maskEl.hide(), Ext.getBody().removeClass("x-body-masked")), this.animateTarget ? this.animHide() : (this.el.hide(), this.afterHide()), this)
    },
    getFrameHeight: function() {
        var t = this.el.getFrameWidth("tb") + this.bwrap.getFrameWidth("tb");
        return t += (this.tbar ? this.tbar.getHeight() : 0) + (this.bbar ? this.bbar.getHeight() : 0), this.frame ? t += (this.tl || this.el.dom.firstChild).offsetHeight + this.ft.dom.offsetHeight + this.mc.getFrameWidth("tb") : t += (this.header ? this.header.getHeight() : 0) + (this.footer ? this.footer.getHeight() : 0), t
    },
    toFront: function(t) {
        this.manager.bringToFront(this) && (this.focusLeave = !1, t && t.getTarget().focus ? (t.getTarget().focus(), document.activeElement !== t.getTarget() && this.focus()) : this.focus())
    }
}), Ext.override(Ext.grid.RowSelectionModel, {
    silentMode: !1,
    onRefresh: function() {
        var t, e, i = this.grid.store,
            s = this.getSelections(),
            n = 0,
            o = s.length;
        for (this.silent = this.silentMode && !0, this.clearSelections(!0); n < o; n++) e = s[n], -1 != (t = i.indexOfId(e.id)) && this.selectRow(t, !0);
        s.length != this.selections.getCount() && this.fireEvent("selectionchange", this), this.silent = !1
    }
}), Ext.override(Ext.grid.GridPanel, {
    getValues: function() {
        var t = [],
            e = this.getStore();
        return Ext.isObject(e) ? (e.each(function(e, i, s) {
            t.push(Ext.apply({}, e.data))
        }, this), t) : t
    },
    setValues: function(t) {
        var e = this.getStore(),
            i = [];
        if (!Ext.isObject(e) || !Ext.isArray(t)) return !1;
        e.removeAll(), Ext.each(t, function(t) {
            i.push(new Ext.data.Record(t))
        }, this), e.add(i)
    }
}), Ext.override(Ext.grid.GridView.ColumnDragZone, {
    getDragData: function(t) {
        var e = Ext.lib.Event.getTarget(t),
            i = this.view.findHeaderCell(e);
        return !!i && {
            ddel: Ext.fly(i).child("div.x-grid3-hd-inner", !0),
            header: i
        }
    }
}), Ext.override(Ext.grid.HeaderDropZone, {
    positionIndicator: function(t, e, i) {
        var s, n, o = Ext.lib.Event.getPageX(i),
            r = Ext.lib.Dom.getRegion(Ext.fly(e).child("div.x-grid3-hd-inner", !0)),
            a = r.top + this.proxyOffsets[1];
        return r.right - o <= (r.right - r.left) / 2 ? (s = r.right + this.view.borderWidth, n = "after") : (s = r.left, n = "before"), !this.grid.colModel.isFixed(this.view.getCellIndex(e)) && (s += this.proxyOffsets[0], this.proxyTop.setLeftTop(s, a), this.proxyTop.show(), this.bottomOffset || (this.bottomOffset = this.view.mainHd.getHeight()), this.proxyBottom.setLeftTop(s, a + this.proxyTop.dom.offsetHeight + this.bottomOffset), this.proxyBottom.show(), n)
    },
    onNodeDrop: function(t, e, i, s) {
        var n = s.header;
        if (n != t) {
            var o = this.grid.colModel,
                r = Ext.lib.Event.getPageX(i),
                a = Ext.lib.Dom.getRegion(Ext.fly(t).child("div.x-grid3-hd-inner", !0)),
                l = a.right - r <= (a.right - a.left) / 2 ? "after" : "before",
                c = this.view.getCellIndex(n),
                u = this.view.getCellIndex(t);
            return "after" == l && u++, c < u && u--, o.moveColumn(c, u), !0
        }
        return !1
    }
}), Ext.override(SYNO.ux.ModuleList, {
    getLocalizedString: function(t) {
        return SYNO.SDS.UIString.GetLocalizedString(t)
    }
}), Ext.override(SYNO.ux.FieldSet, {
    stateful: !0,
    stateEvents: ["expand", "collapse"],
    getState: function() {
        return {
            collapsed: this.collapsed
        }
    },
    saveState: function() {
        var t = this.getState();
        this.setUserCollapseState(t.collapsed)
    },
    getUserCollapseState: function() {
        var t = this.getStateId(),
            e = this.findAppWindow();
        if (e && e.appInstance && t) {
            var i = e.appInstance.getUserSettings("fieldset_collapse_status") || {};
            return Ext.isBoolean(i[t]) ? i[t] : this.collapsed
        }
        return this.collapsed
    },
    setUserCollapseState: function(t) {
        var e = this.getStateId(),
            i = this.findAppWindow();
        if (i && i.appInstance && e) {
            var s = i.appInstance.getUserSettings("fieldset_collapse_status") || {};
            s[e] = t, i.appInstance.setUserSettings("fieldset_collapse_status", s)
        }
    },
    updateUserCollapseState: function() {
        var t = {
            collapsed: this.getUserCollapseState()
        };
        this.applyState(t)
    }
});
var _urlAppend = Ext.urlAppend;
Ext.urlAppend = function(t, e, i) {
    var s = Ext.urlDecode(e);
    return (i = void 0 === i || i) && -1 === t.indexOf("SynoToken") && !Ext.isEmpty(_S("SynoToken")) && (s.SynoToken = decodeURIComponent(_S("SynoToken"))), _urlAppend(t, Ext.urlEncode(s))
}, Ext.ns("SYNO.SDS"), Ext.Ajax.on("beforerequest", function(t, e) {
    !0 !== e.updateSynoToken && Ext.isEmpty(e.skipSynoToken) && !Ext.isEmpty(_S("SynoToken")) && (Ext.isEmpty(e.headers) && (e.headers = {}), void 0 === e.headers["X-SYNO-TOKEN"] && (e.headers["X-SYNO-TOKEN"] = _S("SynoToken")))
}), Ext.util.Observable.observeClass(Ext.form.BasicForm), Ext.form.BasicForm.on("beforeaction", function(t, e) {
    t.url && (t.url = Ext.urlAppend(t.url))
}), Ext.util.Observable.observeClass(Ext.data.Connection), Ext.data.Connection.on("beforerequest", function(t, e) {
    Ext.isEmpty(e.skipSynoToken) && !Ext.isEmpty(_S("SynoToken")) && (Ext.isEmpty(e.headers) && (e.headers = {}), e.headers["X-SYNO-TOKEN"] = _S("SynoToken"))
}), Ext.define("Ext.data.JsonP", {
    singleton: !0,
    requestCount: 0,
    requests: {},
    timeout: 3e4,
    disableCaching: !0,
    disableCachingParam: "_dc",
    callbackKey: "callback",
    request: function(t) {
        t = Ext.apply({}, t);
        var e, i, s = this,
            n = Ext.isDefined(t.disableCaching) ? t.disableCaching : s.disableCaching,
            o = t.disableCachingParam || s.disableCachingParam,
            r = ++s.requestCount,
            a = t.callbackName || "callback" + r,
            l = t.callbackKey || s.callbackKey,
            c = Ext.isDefined(t.timeout) ? t.timeout : s.timeout,
            u = Ext.apply({}, t.params),
            d = t.url;
        return n && !u[o] && (u[o] = (new Date).getTime()), t.params = u, u[l] = "Ext.data.JsonP." + a, i = t.iframeUrl ? s.createIframe(d, u, t) : s.createScript(d, u, t), s.requests[r] = e = {
            url: d,
            params: u,
            script: i,
            id: r,
            scope: t.scope,
            success: t.success,
            failure: t.failure,
            callback: t.callback,
            callbackKey: l,
            callbackName: a
        }, c > 0 && (e.timeout = setTimeout(Ext.createDelegate(s.handleTimeout, s, [e]), c)), s.setupErrorHandling(e), s[a] = Ext.createDelegate(s.handleResponse, s, [e], !0), s.loadScript(e), e
    },
    abort: function(t) {
        var e, i = this.requests;
        if (t) t.id || (t = i[t]), this.handleAbort(t);
        else
            for (e in i) i.hasOwnProperty(e) && this.abort(i[e])
    },
    setupErrorHandling: function(t) {
        t.script.onerror = Ext.createDelegate(this.handleError, this, [t])
    },
    handleAbort: function(t) {
        t.errorType = "abort", this.handleResponse(null, t)
    },
    handleError: function(t) {
        t.errorType = "error", this.handleResponse(null, t)
    },
    cleanupErrorHandling: function(t) {
        t.script.onerror = null
    },
    handleTimeout: function(t) {
        t.errorType = "timeout", this.handleResponse(null, t)
    },
    handleResponse: function(t, e) {
        var i = !0;
        e.timeout && clearTimeout(e.timeout), delete this[e.callbackName], delete this.requests[e.id], this.cleanupErrorHandling(e), Ext.fly(e.script).remove(), e.errorType ? (i = !1, Ext.callback(e.failure, e.scope, [e.errorType])) : Ext.callback(e.success, e.scope, [t]), Ext.callback(e.callback, e.scope, [i, t, e.errorType])
    },
    createScript: function(t, e, i) {
        var s = document.createElement("script");
        return s.setAttribute("src", Ext.urlAppend(t, Ext.urlEncode(e))), s.setAttribute("async", !0), s.setAttribute("type", "text/javascript"), s
    },
    createIframe: function(t, e, i) {
        var s, n = Ext.urlAppend(t, Ext.urlEncode(e), !1);
        if (void 0 !== i.iframeUrl) {
            var o = i.iframeUrl;
            return o += "&url=" + encodeURIComponent(n), o = Ext.urlAppend(o, "", !0), (s = document.createElement("iframe")).setAttribute("src", o), s.setAttribute("style", "visibility: hidden"), s
        }
        SYNO.Debug("no iframe url")
    },
    loadScript: function(t) {
        Ext.get(document.getElementsByTagName("head")[0]).appendChild(t.script)
    }
}), Ext.override(SYNO.ux.Button, {
    getUXMenu: function(t) {
        if (!Ext.menu.MenuMgr.getMenuList) return Ext.menu.MenuMgr.get(t);
        var e = Ext.menu.MenuMgr.getMenuList();
        return "string" == typeof t ? e ? e[t] : null : t.events ? t : "number" == typeof t.length ? new SYNO.ux.Menu({
            items: t
        }) : Ext.create(t, "syno_menu")
    },
    initComponent: function() {
        this.menu && (Ext.isArray(this.menu) && (this.menu = {
            items: this.menu
        }), Ext.isObject(this.menu) && (this.menu.ownerCt = this), this.menu = this.getUXMenu(this.menu), this.menu.ownerCt = void 0), SYNO.ux.Button.superclass.initComponent.call(this)
    }
}), Ext.override(SYNO.ux.ComboBox, {
    afterRender: function() {
        SYNO.ux.ComboBox.superclass.afterRender.call(this), this.mon(this, "expand", this.onListExpand, this)
    },
    onDestroy: function() {
        this.mun(this, "expand", this.onListExpand, this), SYNO.ux.ComboBox.superclass.onDestroy.call(this)
    },
    onListExpand: function() {
        if (SYNO.SDS.Desktop) {
            var t = SYNO.SDS.UIFeatures.isFullScreenMode(),
                e = SYNO.SDS.Desktop.getEl();
            t && this.list.parent() === Ext.getBody() ? e.appendChild(this.list) : t || this.list.parent() !== e || Ext.getBody().appendChild(this.list)
        }
    }
}), Ext.override(SYNO.ux.DateField, {
    onDestroy: function() {
        this.menu && this.mun(this.menu, "show", this.onMenuShow, this), this.callParent(arguments)
    },
    onMenuShow: function() {
        if (SYNO.SDS.Desktop) {
            var t = SYNO.SDS.UIFeatures.isFullScreenMode(),
                e = SYNO.SDS.Desktop.getEl(),
                i = this.menu.el;
            t && i.parent() === Ext.getBody() ? e.appendChild(i) : t || i.parent() !== e || Ext.getBody().appendChild(i)
        }
    }
}), Ext.override(SYNO.ux.DateTimeField, {
    initComponent: function() {
        Ext.ux.form.DateTimeField.superclass.initComponent.call(this);
        var t = this.initialConfig,
            e = SYNO.SDS.DateTimeUtils;
        this.dateFormat = void 0 === t.dateFormat ? e.GetDateFormat() : t.dateFormat, this.timeFormat = void 0 === t.timeFormat ? e.GetTimeFormat() : t.timeFormat, this.format = this.isAllDay ? this.dateFormat : this.dateFormat + " " + this.timeFormat, this.afterMethod("afterRender", function() {
            this.getEl().applyStyles("top:0")
        })
    }
}), Ext.override(SYNO.ux.Menu, {
    onMenuShow: function() {
        if (SYNO.SDS.Desktop) {
            var t = SYNO.SDS.UIFeatures.isFullScreenMode(),
                e = SYNO.SDS.Desktop.getEl();
            t && this.el.parent() === Ext.getBody() ? e.appendChild(this.el) : t || this.el.parent() !== e || Ext.getBody().appendChild(this.el), this.resetWidthForFlexcroll()
        }
    }
}), Ext.override(SYNO.ux.DatePicker, {
    getWeekdayHeader: function(t) {
        var e = this.dayNames,
            i = "ger" === _S("lang") ? 2 : 1;
        return e[t].substr(0, i)
    }
}), Ext.override(Ext.form.Radio, {
    setValue: function(t) {
        if ("boolean" == typeof t) Ext.form.Radio.superclass.setValue.call(this, t);
        else if (this.rendered) {
            this.getCheckEl().select("input[name=" + this.el.dom.name + "]").each(function(e) {
                var i = Ext.getCmp(e.dom.id);
                i.setValue(t === e.dom.value), i.fireEvent("check", i, i.checked)
            }, this)
        }
        return this
    },
    onClick: function() {
        this.el.dom.checked != this.checked && this.setValue(this.el.dom.value)
    }
}), Ext.namespace("SYNO.API.Util"), SYNO.API.Util.ShowDeprecatedMsg = function() {
    SYNO.Debug.warn("SYNO.API.Util is deprecated, please use SYNO.API.Response instead.")
}, SYNO.API.Util.GetValByAPI = function(t, e, i, s) {
    return SYNO.API.Util.ShowDeprecatedMsg(), SYNO.API.Response.GetValByAPI(t, e, i, s)
}, SYNO.API.Util.GetValByIndex = function(t, e, i) {
    return SYNO.API.Util.ShowDeprecatedMsg(), SYNO.API.Response.GetValByIndex(t, e, i)
}, SYNO.API.Util.GetFirstError = function(t) {
    return SYNO.API.Util.ShowDeprecatedMsg(), SYNO.API.Response.GetFirstError(t)
}, SYNO.API.Util.GetFirstErrorIndex = function(t) {
    return SYNO.API.Util.ShowDeprecatedMsg(), SYNO.API.Response.GetFirstErrorIndex(t)
}, SYNO.SDS.Utils.FieldFind = function(t, e) {
    return SYNO.Debug.warn("+++ SYNO.SDS.Utils.FieldFind is deprecated, please use SYNO.ux.Utils.findFormField"), SYNO.ux.Utils.findFormField(t, e)
}, Ext.define("SYNO.SDS.Utils.EnableRadioGroup", {
    extend: "SYNO.ux.Utils.EnableRadioGroup",
    constructor: function(t, e, i) {
        SYNO.Debug.warn("+++ SYNO.SDS.Utils.EnableRadioGroup is renamed, please use SYNO.ux.Utils.EnableRadioGroup"), this.callParent(arguments)
    }
}), Ext.define("SYNO.SDS.Utils.EnableCheckGroup", {
    extend: "SYNO.ux.Utils.EnableCheckGroup",
    constructor: function(t, e, i, s, n) {
        SYNO.Debug.warn("+++ SYNO.SDS.Utils.EnableCheckGroup is renamed, please use SYNO.ux.Utils.EnableCheckGroup"), this.callParent(arguments)
    }
}), Ext.define("SYNO.SDS.Utils.ActionGroup", {
    extend: "SYNO.ux.Utils.ActionGroup",
    constructor: function(t) {
        SYNO.Debug.warn("+++ SYNO.SDS.Utils.ActionGroup is renamed, please use SYNO.ux.Utils.ActionGroup"), this.callParent(arguments)
    }
}), Ext.define("SYNO.SDS.Utils.IconBadge", {
    extend: "SYNO.SDS.IconBadge",
    constructor: function() {
        SYNO.Debug.warn("+++ SYNO.SDS.Utils.IconBadge is renamed, please use SYNO.SDS.IconBadge"), this.callParent(arguments)
    }
}), SYNO.SDS.Utils.DisplayField = function(t, e, i) {
    return SYNO.Debug.warn("+++ SYNO.SDS.Utils.DisplayField is renamed, please use SYNO.ux.Utils.displayFormField"), SYNO.ux.Utils.displayFormField(t, e, i)
}, SYNO.SDS.Utils.getRadioGroup = function(t, e) {
    return SYNO.Debug.warn("+++ SYNO.SDS.Utils.getRadioGroup is renamed, please use SYNO.ux.Utils.getRadioGroup"), SYNO.ux.Utils.getRadioGroup(t, e)
}, SYNO.SDS.Utils.loadUIStrings = function(t, e, i) {
    return SYNO.Debug.warn("+++ SYNO.SDS.Utils.loadUIStrings is renamed, please use SYNO.SDS.UIString.LoadLanguage"), SYNO.SDS.UIString.LoadLanguage(t, e, i)
}, SYNO.SDS.Utils.GetLocalizedString = function(t, e) {
    return SYNO.Debug.warn("+++ SYNO.SDS.Utils.GetLocalizedString is renamed, please use SYNO.SDS.UIString.GetLocalizedString"), SYNO.SDS.UIString.GetLocalizedString(t, e)
}, SYNO.SDS.Utils.DescribeGroup = function(t, e) {
    return SYNO.Debug.warn("+++ SYNO.SDS.Utils.DescribeGroup is renamed, please use SYNO.ux.Utils.DescribeGroup"), SYNO.ux.Utils.DescribeGroup(t, e)
}, SYNO.SDS.Utils.ConvertSingleSymbolToString = function(t, e, i) {
    return SYNO.Debug.warn("+++ SYNO.SDS.Utils.ConvertSingleSymbolToString is renamed, please use SYNO.ux.Utils.ConvertSingleSymbolToString"), SYNO.ux.Utils.ConvertSingleSymbolToString(t, e, i)
}, SYNO.SDS.Utils.ConvertSymbolsToString = function(t) {
    return SYNO.Debug.warn("+++ SYNO.SDS.Utils.ConvertSymbolsToString is renamed, please use SYNO.ux.Utils.ConvertSymbolsToString"), SYNO.ux.Utils.ConvertSymbolsToString(t)
}, Ext.define("SYNO.SDS.Utils.InnerGroupingView", {
    extend: "SYNO.ux.InnerGroupingView",
    constructor: function() {
        SYNO.Debug.warn("+++ SYNO.SDS.Utils.InnerGroupingView is renamed, please use SYNO.ux.InnerGroupingView"), this.callParent(arguments)
    }
}), SYNO.SDS.DefineGridView("SYNO.SDS.Utils.GroupingView", "SYNO.SDS.Utils.InnerGroupingView"), Ext.define("SYNO.SDS.Utils.GroupingView", {
    extend: "SYNO.ux.GroupingView",
    constructor: function() {
        SYNO.Debug.warn("+++ SYNO.SDS.Utils.GroupingView is renamed, please use SYNO.ux.GroupingView"), this.callParent(arguments)
    }
}), SYNO.SDS.Utils.AddTip = function(t, e, i, s) {
    return SYNO.Debug.warn("+++ SYNO.SDS.Utils.AddTip is renamed, please use SYNO.ux.AddTip"), SYNO.ux.AddTip(t, e, i, s)
}, SYNO.SDS.Utils.IsAllowRelay = function(t) {
    return SYNO.Debug.warn("+++ SYNO.SDS.Utils.IsAllowRelay is renamed, please use SYNO.SDS.Utils.CMS.IsAllowRelay"), SYNO.SDS.Utils.CMS.IsAllowRelay(t)
}, Ext.define("SYNO.SDS.Utils.HiDPI", {
    constructor: function() {
        SYNO.Debug.warn("+++ SYNO.SDS.Utils.HiDPI is deprecated")
    },
    statics: {
        getRatio: function(t) {
            var e = window.matchMedia && window.matchMedia("(-webkit-min-device-pixel-ratio: 1.5),(-moz-min-device-pixel-ratio: 1.5),(min-device-pixel-ratio: 1.5)").matches ? 1.5 : 1;
            return (window.devicePixelRatio || e) / (t.webkitBackingStorePixelRatio || t.mozBackingStorePixelRatio || t.msBackingStorePixelRatio || t.oBackingStorePixelRatio || t.backingStorePixelRatio || 1)
        }
    }
}), Ext.namespace("SYNO.SDS._TaskButtons"), SYNO.SDS._TaskButtons = Ext.extend(Ext.BoxComponent, {
    buttons: null,
    activeIdx: -1,
    overflowButtonMinWidth: 40,
    extraOverflowButton: !1,
    constructor: function(t) {
        this.buttons = [], SYNO.SDS._TaskButtons.superclass.constructor.call(this, Ext.apply({
            id: "sds-taskbuttons-panel",
            region: "center"
        }, t)), this.mon(SYNO.SDS.StatusNotifier, "servicechanged", this.onServiceChanged, this), this.mon(SYNO.SDS.StatusNotifier, "appprivilegechanged", this.onServiceChanged, this), this.mon(SYNO.SDS.StatusNotifier, "jsconfigLoaded", this.onJSConfigLoaded, this), this.mon(SYNO.SDS.StatusNotifier, "taskbuttonchanged", this.onButtonChange, this)
    },
    onRender: function() {
        SYNO.SDS._TaskButtons.superclass.onRender.apply(this, arguments), this.stripWrap = this.el.createChild({
            id: "sds-taskbuttons-strip-wrap",
            cn: [{
                tag: "ul",
                tabindex: -1,
                role: "menu",
                "aria-label": _T("common", "active_windows"),
                id: "sds-taskbuttons-strip",
                cn: [{
                    tag: "li",
                    cls: "sds-taskbuttons-overflow-btn-wrap"
                }]
            }]
        }), this.stripSpacer = this.el.createChild({
            cls: "sds-taskbuttons-strip-spacer"
        }), this.strip = this.stripWrap.first(), this.overflowWrap = this.strip.child(".sds-taskbuttons-overflow-btn-wrap"), this.buttonsUl = this.el.child("#sds-taskbuttons-strip"), this.loadUserSettings(), this.overflowButton = new SYNO.SDS._OverflowButton({
            renderTo: this.overflowWrap
        }), this.mon(this.overflowButton, "overflowbtnvisibilitychanged", this.onOverFlowBtnVisibilityChanged, this), this.buttonsUl.on("keydown", this.onKeyPress, this), this.buttonsUl.on("blur", this.onBlur, this), this.updateStripWrapClass()
    },
    onOverFlowBtnVisibilityChanged: function(t, e) {
        var i = this.strip,
            s = "is-overflowed",
            n = i.hasClass(s);
        e && !n ? i.addClass(s) : !e && n && i.removeClass(s)
    },
    updateStripWrapClass: function() {
        var t = !!(this.buttons && this.buttons.length > 0),
            e = this.strip;
        !e || t || e.hasClass("no-items") ? e && t && e.hasClass("no-items") && e.removeClass("no-items") : e.addClass("no-items")
    },
    onButtonChange: function() {
        var t = 0 === this.buttons.length;
        this.buttonsUl.setARIA({
            tabindex: t ? -1 : 0
        }), this.updateStripWrapClass()
    },
    onBlur: function() {
        this.clearActiveCls()
    },
    onKeyPress: function(t) {
        var e = t.getKey(),
            i = this.activeIdx;
        this.buttons && 0 !== this.buttons.length && (e === t.ENTER || e === t.SPACE ? (this.bringFocusWinUp(), t.preventDefault()) : e === t.LEFT || e === t.UP ? (this.setPrevItem(i), t.preventDefault()) : e !== t.RIGHT && e !== t.DOWN || (this.setNextItem(i), t.preventDefault()))
    },
    setNextItem: function(t, e) {
        t = Ext.isDefined(t) ? t : this.activeIdx;
        var i = this.buttons,
            s = t === i.length - 1 ? 0 : t + 1;
        e = Ext.isNumber(e) ? e : t, s > i.length - 1 || s === e || (!0 === i[s].hidden || Ext.isEmpty(i[s].window) ? this.setNextItem(s) : this.setActiveItem(s))
    },
    setPrevItem: function(t) {
        t = Ext.isDefined(t) ? t : this.activeIdx;
        var e = this.buttons,
            i = 0 === t ? e.length - 1 : t - 1;
        i < 0 || (!0 !== e[i].hidden ? this.setActiveItem(i) : this.setPrevItem(i))
    },
    clearActiveCls: function() {
        var t = this.buttons[this.activeIdx];
        t && t.btnEl.removeClass("accessible-active-item")
    },
    setActiveItem: function(t) {
        var e = this.buttons[t];
        e && (this.clearActiveCls(), e.btnEl.addClass("accessible-active-item"), this.buttonsUl.set({
            "aria-activedescendant": e.btnEl.id
        }), this.activeIdx = t)
    },
    bringFocusWinUp: function() {
        var t = this.activeIdx;
        this.buttons[t] ? this.buttons[t].bringWinUp() : this.buttons[0] && (this.activeIdx = 0, this.buttons[0].bringWinUp())
    },
    loadUserSettings: function() {
        var t = [],
            e = SYNO.SDS.UserSettings.getProperty("taskbar", "pined") || [];
        Ext.each(e, function(e) {
            if (SYNO.SDS.StatusNotifier.isAppEnabled(e.appName) && "SYNO.SDS.App.FileTaskMonitor.Instance" !== e.appName && "SYNO.SDS.App.WelcomeApp.Instance" !== e.appName && "SYNO.SDS.LogViewer.Application" !== e.appName && "SYNO.SDS.SystemInfoApp.Application" !== e.appName && "SYNO.SDS.ControlPanel.Instance" !== e.appName) {
                var i = this.add(e.appName, e.windowName);
                i && (i.pined = !0), t.push(e)
            }
        }, this), e.length !== t.length && SYNO.SDS.UserSettings.setProperty("taskbar", "pined", t)
    },
    isAppWinExists: function(t, e, i, s, n, o) {
        var r = s ? null : -1;
        return o = o || 0, Ext.each(t, function(t, a) {
            if (!(a < o)) return e && e !== t.appName || i && i !== t.windowName || n && n !== t.state ? void 0 : (r = s ? t : a, !1)
        }, this), r
    },
    onServiceChanged: function(t, e) {
        if (!e)
            for (var i, s = -1; 0 <= (s = this.isAppWinExists(this.buttons, t, null, !1, null, s + 1));)(i = this.buttons[s]).pined && i.onClickUnpin()
    },
    onJSConfigLoaded: function() {
        var t = [];
        Ext.each(this.buttons, function(e) {
            SYNO.SDS.StatusNotifier.isAppEnabled(e.appName) || t.push(e)
        }, this), Ext.each(t, function(t) {
            t.pined && t.onClickUnpin()
        }, this)
    },
    getPinedBeforeBtn: function(t) {
        var e = 0;
        return Ext.each(this.buttons, function(i) {
            if (t === i) return !1;
            i.pined && e++
        }), e
    },
    add: function(t, e) {
        var i, s;
        return (s = this.isAppWinExists(this.buttons, t, e, !0, "normal")) ? s : (i = this.strip.createChild({
            tag: "li"
        }, this.overflowWrap), s = new SYNO.SDS._TaskButtons.Button(i, t, e), this.buttons.push(s), SYNO.SDS.StatusNotifier.fireEvent("taskbuttonchanged"), s)
    },
    remove: function(t) {
        var e = document.getElementById(t.container.id);
        e.parentNode.removeChild(e), this.buttons.remove(t), SYNO.SDS.StatusNotifier.fireEvent("taskbuttonchanged")
    },
    getAllAppWins: function() {
        var t = [];
        return Ext.each(this.buttons, function(e) {
            !e.hidden && e.window && t.push(e.window)
        }, this), t
    },
    getVisibleButtonCount: function() {
        var t = 0;
        return Ext.each(this.buttons, function(e) {
            e && e.isVisible() && (t += 1)
        }, this), t
    },
    getVisibleButtonWidth: function() {
        return this.getOneButtonWidth() * this.getVisibleButtonCount() - this.getOneButtonMarginWidth() + this.getExtraMarginWidth()
    },
    getTaskbarWrapWidth: function() {
        return Ext.getCmp("sds-taskbar-panel-wrap").getWidth()
    },
    getTaskbarLeftWidth: function() {
        return Ext.getCmp("sds-taskbar-left").getWidth()
    },
    getWrapWidth: function() {
        return Ext.getCmp("sds-taskbar-panel-wrap2").getWidth()
    },
    getTotalButtonsWidth: function() {
        return this.buttons.length * (this.getOneButtonWidth() + this.getOneButtonMarginWidth()) - this.getOneButtonMarginWidth()
    },
    getOneButtonMarginWidth: function() {
        return 1
    },
    getExtraMarginWidth: function() {
        return 6
    },
    getOneButtonWidth: function() {
        var t = this.getOneButtonMarginWidth();
        return 0 === this.buttons.length ? 0 : this.buttons[0].getWidth() + t
    },
    getOverflowCount: function() {
        return Math.ceil(this.getOverflowSpace() / this.getOneButtonWidth())
    },
    getOverflowCountWithExtra: function() {
        return this.getOverflowCount() + (this.extraOverflowButton ? 1 : 0)
    },
    getOverflowSpace: function() {
        return this.getTotalButtonsWidth() - this.getTaskbarWrapWidth()
    },
    getFirstOverflowIndex: function() {
        var t;
        return this.isButtonOverflow() ? (t = this.getOverflowCountWithExtra(), this.buttons.length - t) : -1
    },
    getOverflowedButtons: function() {
        var t, e, i, s = [];
        if (-1 === (e = this.getFirstOverflowIndex())) return s;
        for (t = e, i = this.buttons.length; t < i; t++) s.push(this.buttons[t]);
        return s
    },
    shouldCalcOverflowButtonWidth: function() {
        var t = this.getWidth() - this.getNoneOverflowButtonWidth();
        return t < this.overflowButtonMinWidth ? (t += this.getOneButtonWidth(), this.extraOverflowButton = !0) : this.extraOverflowButton = !1, t - this.getExtraMarginWidth()
    },
    getNoneOverflowButtonWidth: function() {
        return this.getOneButtonWidth() * (this.buttons.length - this.getOverflowCount()) - this.getOneButtonMarginWidth() + this.getExtraMarginWidth()
    },
    isButtonOverflow: function() {
        return this.getTotalButtonsWidth() > this.getTaskbarWrapWidth()
    },
    getLastNonOverflowButton: function() {
        var t = this.getFirstOverflowIndex();
        return this.buttons.length <= 0 ? null : -1 === t ? this.buttons[this.buttons.length - 1] : this.buttons[t - 1]
    },
    hideOverflowedButtons: function() {
        var t = this.getFirstOverflowIndex(); - 1 === t ? Ext.each(this.buttons, function(t, e) {
            t.container.removeClass("sds-taskbutton-overflowed-hidden-wrap"), t.removeClass("sds-taskbutton-overflowed")
        }, this) : Ext.each(this.buttons, function(e, i) {
            i < t ? (e.container.removeClass("sds-taskbutton-overflowed-hidden-wrap"), e.removeClass("sds-taskbutton-overflowed")) : (e.container.addClass("sds-taskbutton-overflowed-hidden-wrap"), e.addClass("sds-taskbutton-overflowed"))
        }, this)
    },
    switchActiveWindow: function(t, e, i) {
        var s, n;
        "right" === i ? (s = String.format("{0}-right", "sds-switch-win-gesture-hide-to"), n = String.format("{0}-left", "sds-switch-win-gesture-show-from")) : "left" === i && (s = String.format("{0}-left", "sds-switch-win-gesture-hide-to"), n = String.format("{0}-right", "sds-switch-win-gesture-show-from")), this.isSwitchingWindow || (this.isSwitchingWindow = !0, SYNO.SDS.Desktop.getEl().addClass("sds-is-gesture-switching"), t.addClassToAllWindows(s), e.addClassToAllWindows("sds-switch-win-gesture-show-force-hidden"), e.show(!1), function() {
            e.addClassToAllWindows(n)
        }.defer(100, this), function() {
            e.removeClassFromAllWindows("sds-switch-win-gesture-show-force-hidden"), e.addClassToAllWindows("sds-switch-win-gesture-show-transition"), e.removeClassFromAllWindows(n)
        }.defer(200, this), function() {
            t.removeClassFromAllWindows(s), t.hide(!1), e.removeClassFromAllWindows("sds-switch-win-gesture-show-transition"), SYNO.SDS.Desktop.getEl().removeClass("sds-is-gesture-switching"), this.isSwitchingWindow = !1
        }.defer(800, this))
    },
    setLeftWindowActive: function() {
        var t, e, i, s, n = SYNO.SDS.WindowMgr.getActiveAppWindow();
        if (!n) return !1;
        if (-1 === (t = this.buttons.indexOf(n.taskButton))) return !1;
        for (i = this.buttons.length, (e = t - 1) < 0 && (e = i - 1); e !== t;) {
            if ((s = this.buttons[e]).window) return this.switchActiveWindow(n, s.window, "left"), !0;
            0 === e ? e = i - 1 : e--
        }
        return !1
    },
    setRightWindowActive: function() {
        var t, e, i, s, n = SYNO.SDS.WindowMgr.getActiveAppWindow();
        if (!n) return !1;
        if (-1 === (t = this.buttons.indexOf(n.taskButton))) return !1;
        for ((e = t + 1) >= (i = this.buttons.length) && (e = 0); e !== t;) {
            if ((s = this.buttons[e]).window) return this.switchActiveWindow(n, s.window, "right"), !0;
            e === i - 1 ? e = 0 : e++
        }
        return !1
    }
}), Ext.define("SYNO.SDS._TaskButtons.Button", {
    extend: "Ext.Button",
    initialized: !1,
    container: null,
    window: null,
    contextMenu: null,
    appName: "",
    windowName: "",
    state: "normal",
    pined: !1,
    constructor: function(t, e, i) {
        var s, n = SYNO.SDS.Config.FnMap[e || i];
        this.container = t, this.jsConfig = n.config, this.appName = e, this.windowName = i, s = this.jsConfig.jsBaseURL + "/" + (this.jsConfig.icon || this.jsConfig.icon_16), SYNO.SDS._TaskButtons.Button.superclass.constructor.call(this, {
            menu: null,
            clickEvent: "click",
            renderTo: this.container
        }), this.setIcon(SYNO.SDS.UIFeatures.IconSizeManager.getIconPath(s, "Taskbar")), this.contextMenu = this.initContextMenu(), this.addManagedComponent(this.contextMenu), this.reset()
    },
    show: function() {
        SYNO.SDS._TaskButtons.Button.superclass.show.apply(this, arguments), SYNO.SDS.StatusNotifier.fireEvent("taskbuttonchanged")
    },
    hide: function() {
        SYNO.SDS._TaskButtons.Button.superclass.hide.apply(this, arguments), SYNO.SDS.StatusNotifier.fireEvent("taskbuttonchanged")
    },
    initButtonEl: function() {
        SYNO.SDS._TaskButtons.Button.superclass.initButtonEl.apply(this, arguments), this.mon(this.el, "contextmenu", this.onContextMenu, this), this.mon(this.el, "mouseover", this.onMouseOverHandler, this), this.mon(this.el, "mouseout", this.onMouseOutHandler, this)
    },
    afterRender: function() {
        SYNO.SDS._TaskButtons.Button.superclass.afterRender.apply(this, arguments), this.container.fadeIn({
            duration: .6
        });
        var t = this.getWindowTitle();
        this.btnEl.setARIA({
            label: t,
            tabindex: -1,
            role: "menuitem"
        })
    },
    destroy: function() {
        if (this.pined) this.reset();
        else {
            if (this.destroying = !0, Ext.isIE9m) return SYNO.SDS.TaskButtons.remove(this), SYNO.SDS._TaskButtons.Button.superclass.destroy.call(this), void SYNO.SDS.StatusNotifier.fireEvent("taskbuttonchanged");
            this.el.setOpacity(0, {
                duration: .2,
                scope: this,
                callback: function() {
                    this.el.slideOut("l", {
                        duration: .08,
                        scope: this,
                        callback: function() {
                            SYNO.SDS.TaskButtons.remove(this), SYNO.SDS._TaskButtons.Button.superclass.destroy.call(this), SYNO.SDS.StatusNotifier.fireEvent("taskbuttonchanged")
                        }
                    })
                }
            })
        }
    },
    beforeDestroy: function() {
        SYNO.SDS._TaskButtons.Button.superclass.beforeDestroy.apply(this, arguments), this.container = null, this.window = null, this.contextMenu = null
    },
    reset: function() {
        this.window = null, this.initialized = !1, this.setState("normal"), this.setActionsEnable(this.contextMenu.launchActions, !0), this.setActionsEnable(this.contextMenu.requestActions, !0), this.setActionsEnable(this.contextMenu.defaultActions, !0), this.setActionsVisible(this.contextMenu.launchActions, !0), this.setActionsVisible(this.contextMenu.requestActions, !1), this.setActionsVisible(this.contextMenu.defaultActions, !1), this.contextMenu.launchActions._launch_separator && this.contextMenu.launchActions._launch_separator.hide(), SYNO.SDS.StatusNotifier.fireEvent("taskbuttonchanged")
    },
    init: function(t) {
        var e = this.contextMenu.defaultActions;
        this.window = t, this.setActionsVisible(this.contextMenu.launchActions, !1), this.setActionsVisible(this.contextMenu.requestActions, !0), this.setActionsVisible(this.contextMenu.defaultActions, !0), this.window.maximizable || e.maximize.hide(), e.restore.setDisabled(!(this.window.maximized && this.window.maximizable)), this.window.maskCnt > 0 && (e.maximize.disable(), e.restore.disable()), this.initialized = !0, SYNO.SDS.StatusNotifier.fireEvent("taskbuttonchanged")
    },
    setLoading: function(t) {
        t && this.waitEl || !t && !this.waitEl || (t ? this.waitEl = this.container.createChild({
            cls: "loading"
        }) : (this.waitEl.remove(), delete this.waitEl))
    },
    getWindowTitle: function() {
        return this.window ? this.window._isVue ? SYNO.SDS.UIString.GetLocalizedString(this.window.getTitle(), this.window.$options.jsConfig.jsID) : SYNO.SDS.UIString.GetLocalizedString(this.window.getTitle(), this.window.jsConfig.jsID) : SYNO.SDS.UIString.GetLocalizedString(this.jsConfig.title, this.jsConfig.jsID)
    },
    setState: function(t) {
        switch (t) {
            case "normal":
                this.el.removeClass(["launched", "active", "loading"]), this.state = t, this.setTooltip(this.getWindowTitle());
                break;
            case "loading":
                this.el.addClass(["launched", "loading"]), this.state = t;
                break;
            case "active":
                this.el.removeClass(["loading"]), this.el.addClass(["launched", "active"]), this.state = t;
                break;
            case "deactive":
                this.el.addClass("launched"), this.el.removeClass(["active", "loading"]), this.state = t
        }
    },
    getDefaultActions: function() {
        return {
            pin: new Ext.Action({
                text: _T("desktop", "taskbar_pin"),
                scope: this,
                handler: this.onClickPin
            }),
            unpin: new Ext.Action({
                text: _T("desktop", "taskbar_unpin"),
                scope: this,
                handler: this.onClickUnpin
            }),
            maximize: new Ext.Action({
                text: _T("desktop", "maximize"),
                scope: this,
                handler: this.onClickMaximize
            }),
            minimize: new Ext.Action({
                text: _T("desktop", "minimize"),
                scope: this,
                handler: this.onClickMinimize
            }),
            restore: new Ext.Action({
                text: _T("desktop", "restore"),
                scope: this,
                handler: this.onClickRestore
            }),
            close: new Ext.Action({
                text: _T("common", "close"),
                scope: this,
                handler: this.onClickClose
            })
        }
    },
    getLaunchActions: function() {
        var t, e = this.jsConfig.launchParams || {},
            i = {};
        for (var s in e) e.hasOwnProperty(s) && (++t, i[this.id + s] = new Ext.Action({
            text: SYNO.SDS.UIString.GetLocalizedString(s, this.jsConfig.jsID),
            handler: this.onClickLaunch.createDelegate(this, [e[s]])
        }));
        return t > 0 && (i._launch_separator = new Ext.menu.Separator), i
    },
    getRequestActions: function() {
        var t, e = this.jsConfig.taskbarMenu || {},
            i = {};
        for (var s in t = 0, e) e.hasOwnProperty(s) && (t++, i[this.id + s] = new Ext.Action({
            text: SYNO.SDS.UIString.GetLocalizedString(s, this.jsConfig.jsID),
            handler: this.onClickRequest.createDelegate(this, [e[s]])
        }));
        return t > 0 && (i._request_separator = new Ext.menu.Separator), i
    },
    initContextMenu: function() {
        var t, e = [],
            i = this.getLaunchActions(),
            s = this.getRequestActions(),
            n = this.getDefaultActions();
        for (t in i) i.hasOwnProperty(t) && e.push(i[t]);
        for (t in s) s.hasOwnProperty(t) && e.push(s[t]);
        for (t in n) n.hasOwnProperty(t) && e.push(n[t]);
        var o = new SYNO.ux.Menu({
            items: e
        });
        return o.launchActions = i, o.requestActions = s, o.defaultActions = n, o
    },
    setActionsVisible: function(t, e) {
        var i;
        for (i in t) e && Ext.isFunction(t[i].show) ? t[i].show() : !e && Ext.isFunction(t[i].hide) && t[i].hide()
    },
    setActionsEnable: function(t, e) {
        var i;
        for (i in t) e && Ext.isFunction(t[i].enable) ? t[i].enable() : !e && Ext.isFunction(t[i].disable) && t[i].disable()
    },
    getContextMenu: function(t) {
        return t ? this.updatePinState() : (this.contextMenu.defaultActions.pin.setHidden(!0), this.contextMenu.defaultActions.unpin.setHidden(!0)), this.contextMenu
    },
    updatePinState: function() {
        var t = SYNO.SDS.UserSettings.getProperty("taskbar", "pined") || [],
            e = this.window && !1 !== this.window.pinable,
            i = SYNO.SDS.TaskButtons.isAppWinExists(t, this.appName, this.windowName) >= 0;
        this.contextMenu.defaultActions.pin.setHidden(!e || i), this.contextMenu.defaultActions.unpin.setHidden(!i || i && !this.pined)
    },
    setDisableMaximize: function(t) {
        this.preventMax = !!t, this.updateContextMenu("unmask")
    },
    updateContextMenu: function(t) {
        var e = this.contextMenu.defaultActions;
        switch (t) {
            case "maximize":
                e.restore.enable(), e.minimize.enable(), e.maximize.disable();
                break;
            case "minimize":
                e.restore.enable(), e.minimize.disable(), e.maximize.disable();
                break;
            case "restore":
                e.minimize.enable(), e.maximize.setDisabled(this.window.maximized || !0 === this.preventMax), e.restore.setDisabled(!(this.window.maximized && this.window.maximizable));
                break;
            case "mask":
                e.maximize.disable(), e.restore.disable();
                break;
            case "unmask":
                e.maximize.setDisabled(this.window.maximized || !0 === this.preventMax), e.restore.setDisabled(!this.window.maximized)
        }
    },
    onClickPin: function() {
        var t = SYNO.SDS.UserSettings.getProperty("taskbar", "pined") || [];
        SYNO.SDS.TaskButtons.isAppWinExists(t, this.appName, this.windowName) >= 0 || (t.splice(SYNO.SDS.TaskButtons.getPinedBeforeBtn(this), 0, {
            appName: this.appName,
            windowName: this.windowName
        }), SYNO.SDS.UserSettings.setProperty("taskbar", "pined", t), this.pined = !0)
    },
    onClickUnpin: function() {
        var t = SYNO.SDS.UserSettings.getProperty("taskbar", "pined") || [],
            e = SYNO.SDS.TaskButtons.isAppWinExists(t, this.appName, this.windowName, !0);
        e && (t.remove(e), SYNO.SDS.UserSettings.setProperty("taskbar", "pined", t), this.pined = !1, "normal" === this.state && this.destroy())
    },
    onClickRestore: function() {
        this.window.hidden ? this.window.show() : this.window.maximized && this.window.restore(), this.updateContextMenu("restore")
    },
    onClickMaximize: function() {
        this.window.maximize(), this.window.show(), this.updateContextMenu("maximize")
    },
    onClickMinimize: function() {
        this.window.minimize(), this.updateContextMenu("minimize")
    },
    onClickLaunch: function(t) {
        SYNO.SDS.AppLaunch(this.appName, Ext.apply({
            windowName: this.windowName
        }, t), !0)
    },
    onClickRequest: function(t) {
        this.window.request(t)
    },
    onClickClose: function() {
        this.window.close()
    },
    bringWinUp: function() {
        this.window && (this.window.show(!1), this.window.focus(), this.updateContextMenu("restore"))
    },
    onClick: function() {
        if ("normal" === this.state) return this.onClickLaunch({}), void SYNO.SDS.DesktopMgr.show(SYNO.SDS.Desktop);
        if (this.initialized && !this.destroying && !SYNO.SDS.WindowMgr.allToggleing) {
            var t = SYNO.SDS.WindowMgr.getActive(),
                e = t && t.getTopWin ? t.getTopWin() : null;
            if (SYNO.SDS.WindowMgr.allHided) return SYNO.SDS.WindowMgr.toggleAllWin(), void(t && e === this.window || SYNO.SDS.StatusNotifier.on("allwinrestored", this.bringWinUp, this, {
                single: !0
            }));
            SYNO.SDS._TaskButtons.Button.superclass.onClick.apply(this, arguments), SYNO.SDS.DesktopMgr.isTop(SYNO.SDS.Desktop) ? t && e === this.window ? this.window.minimize() : this.bringWinUp.apply(this) : SYNO.SDS.DesktopMgr.show(SYNO.SDS.Desktop)
        }
    },
    onContextMenu: function(t) {
        t.preventDefault(), this.destroying || (this.window && !this.window.hidden && this.window.show(), Ext.QuickTips.getQuickTip().cancelShow(this.btnEl), this.getContextMenu(!0).showAt(this.container.getAlignToXY(this.container)))
    },
    onMouseOverHandler: function(t) {
        if ("normal" !== this.state) {
            SYNO.SDS.PreviewBox.isEnabled() && this.setTooltip("");
            var e = this.container.getAlignToXY(this.container),
                i = this.container.getWidth(),
                s = {
                    win: this.window,
                    centerX: e[0] + i / 2
                };
            SYNO.SDS.PreviewBox.showBox(s)
        }
    },
    onMouseOutHandler: function(t) {
        this.setTooltip(this.getWindowTitle()), SYNO.SDS.PreviewBox.hideBox()
    }
}), Ext.namespace("SYNO.SDS._SystemTray");
var SDSNotificationTrayBase = function() {
        function t() {
            if (_classCallCheck(this, t), void 0 === this.createTray) throw new TypeError("Must Provide Method createTray");
            if (void 0 === this.showNotification) throw new TypeError("Must Provide Method showNotification");
            this._notifyTray = null
        }
        return _createClass(t, [{
            key: "needSkip",
            value: function(t) {
                var e = SYNO.SDS.UserSettings.getProperty("SYNO.SDS.DSMNotify.Setting.Application", "haveNtAppList") || [],
                    i = !0,
                    s = !1,
                    n = void 0;
                try {
                    for (var o, r = e[Symbol.iterator](); !(i = (o = r.next()).done); i = !0) {
                        var a = o.value;
                        if (t === a.jsID && "off" === a.nt) return !0
                    }
                } catch (t) {
                    s = !0, n = t
                } finally {
                    try {
                        i || null == r.return || r.return()
                    } finally {
                        if (s) throw n
                    }
                }
            }
        }, {
            key: "sendDesktopNotification",
            value: function(t, e) {
                e = Ext.util.Format.stripTags(e);
                var i = new window.Notification(t, {
                    body: e,
                    icon: "webman/resources/images/icon_dsm_64.png?v=4933"
                });
                i.onshow = function() {
                    setTimeout(function() {
                        i.close()
                    }, 1e4)
                }
            }
        }, {
            key: "notify",
            value: function(t, e, i, s, n) {
                if (!this.needSkip(t)) {
                    !0 === n && (e = Ext.util.Format.htmlEncode(e), i = Ext.util.Format.htmlEncode(i)), "number" != typeof s && (s = 5e3);
                    var o = !1;
                    if ((-1 < (i = Ext.util.Format.ellipsis(i, 480, !0)).indexOf("<input ") || -1 < i.indexOf("<a ")) && (o = !0), !o && window.Notification && "granted" === window.Notification.permission && SYNO.SDS.UserSettings.getProperty("Desktop", "enableDesktopNotification")) this.sendDesktopNotification(e, i);
                    else {
                        var r = this.createTray(e, i, s);
                        if (!r) return void SYNO.Debug("cannot found notification instance.");
                        this.showNotification(r)
                    }
                }
            }
        }, {
            key: "instance",
            get: function() {
                return this._notifyTray
            }
        }]), t
    }(),
    SDSNotificationTrayExt = function(t) {
        function e() {
            return _classCallCheck(this, e), _possibleConstructorReturn(this, _getPrototypeOf(e).apply(this, arguments))
        }
        return _inherits(e, SDSNotificationTrayBase), _createClass(e, [{
            key: "createTray",
            value: function(t, e, i) {
                return this._notifyTray = new SYNO.SDS._SystemTrayMsg({
                    autoDestroy: !!i,
                    hideDelay: i
                }), this._notifyTray.setTitle(t), this._notifyTray.setMessage(e), this._notifyTray
            }
        }, {
            key: "showNotification",
            value: function(t) {
                SYNO.SDS.StatusNotifier.fireEvent("systemTrayNotifyMsg"), t.show(SYNO.SDS.Desktop.getEl())
            }
        }]), e
    }(),
    SDSNotificationTrayVue = function(t) {
        function e() {
            var t;
            return _classCallCheck(this, e), (t = _possibleConstructorReturn(this, _getPrototypeOf(e).call(this)))._vueWrapper = null, t
        }
        return _inherits(e, SDSNotificationTrayBase), _createClass(e, [{
            key: "createInstance",
            value: function(t) {
                var e = document.createElement("div");
                return document.body.appendChild(e), t.$mount(e), this._notifyTray = this.findNotificationVueInst(t), this._notifyTray
            }
        }, {
            key: "createTray",
            value: function(t, e, i) {
                return this._vueWrapper = new SYNO.SDS._SystemTray.VueMsg({
                    propsData: {
                        config: {
                            title: t,
                            body: e,
                            activeDuration: i
                        }
                    }
                }), this.createInstance(this._vueWrapper)
            }
        }, {
            key: "findNotificationVueInst",
            value: function(t) {
                if ("Notification" === t.$options.name) return t;
                if (t.$children.length > 0)
                    for (var e = t.$children, i = 0; e[i]; ++i) {
                        var s = e[i];
                        if ("Notification" === s.$options.name) return s;
                        s.$children.length > 0 && (e = e.concat(s.$children))
                    }
                return null
            }
        }, {
            key: "showNotification",
            value: function(t) {
                SYNO.SDS.StatusNotifier.fireEvent("systemTrayNotifyMsg"), t.show()
            }
        }, {
            key: "vueWrapper",
            get: function() {
                return this._vueWrapper
            }
        }]), e
    }(),
    SDSNotificationTrayVueCustomize = function(t) {
        function e() {
            return _classCallCheck(this, e), _possibleConstructorReturn(this, _getPrototypeOf(e).apply(this, arguments))
        }
        return _inherits(e, SDSNotificationTrayVue), _createClass(e, [{
            key: "createTray",
            value: function(t) {
                return this.createInstance(t)
            }
        }, {
            key: "notify",
            value: function(t, e) {
                if (!this.needSkip(t))
                    if (e instanceof Vue) {
                        this._vueWrapper = e;
                        var i = this.createTray(e);
                        if (i) {
                            var s = !1;
                            i.$el && (-1 < i.$el.innerHTML.indexOf("<input ") || -1 < i.$el.innerHTML.indexOf("<a ")) && (s = !0), !s && window.Notification && "granted" === window.Notification.permission && SYNO.SDS.UserSettings.getProperty("Desktop", "enableDesktopNotification") ? (this.sendDesktopNotification(i.title, i.$el.innerHTML), i.$destroy()) : this.showNotification(i)
                        } else SYNO.Debug("cannot found notification instance.")
                    } else SYNO.Debug(e, " is not a vue instance")
            }
        }]), e
    }();
SYNO.SDS._SystemTray = Ext.extend(Ext.BoxComponent, {
        constructor: function(t) {
            this.buttons = [], this.widgetButtons = [];
            var e = {
                id: "sds-tray-panel"
            };
            _S("standalone") && Ext.apply(e, {
                hidden: !0,
                renderTo: document.body
            }), SYNO.SDS._SystemTray.superclass.constructor.call(this, Ext.apply(e, t)), Ext.EventManager.onWindowResize(SYNO.SDS._SystemTrayMsgMgr.alignAll, SYNO.SDS._SystemTrayMsgMgr)
        },
        onRender: function() {
            SYNO.SDS._SystemTray.superclass.onRender.apply(this, arguments), _S("standalone") || (this.stripWrap = this.el.createChild({
                cls: "sds-tray-strip-wrap",
                cn: [{
                    tag: "ul",
                    cls: "sds-tray-strip",
                    cn: [{
                        tag: "li",
                        cls: "sds-tray-edge"
                    }, {
                        cls: "x-clear"
                    }]
                }]
            }), this.stripSpacer = this.el.createChild({
                cls: "sds-tray-strip-spacer"
            }), this.strip = this.stripWrap.first())
        },
        add: function(t, e) {
            var i, s;
            if (Ext.isFunction(t.getTaskBarBtnId)) {
                s = t.getTaskBarBtnId(), i = Ext.isEmpty(s) ? this.strip.createChild({
                    tag: "li",
                    cls: "sds-taskbar-tray"
                }, this.strip.child(".sds-tray-edge")) : s;
                var n = new SYNO.SDS._SystemTray.Button(i, t, this);
                return this.mon(n, "destroy", function(t) {
                    this.buttons.remove(t), t.container.remove()
                }, this), this.buttons.push(n), SYNO.SDS.StatusNotifier.fireEvent("taskbuttonchanged"), n
            }
        },
        addButton: function(t, e) {
            var i = this,
                s = i.strip,
                n = s.createChild({
                    tag: "li",
                    cls: "sds-widget-tray"
                }, s.last()),
                o = new t({
                    renderTo: n,
                    instance: e,
                    owner: n
                });
            return i.mon(o, "destroy", function(t) {
                i.widgetButtons.remove(t), t.container.remove()
            }, i), i.widgetButtons.push(o), o
        },
        notifyMsg: function(t, e, i, s, n) {
            var o = new SDSNotificationTrayExt;
            return o.notify(t, e, i, s, n), o.instance
        },
        notifyVueMsg: function(t, e, i, s, n) {
            var o = new SDSNotificationTrayVue;
            return o.notify(t, e, i, s, n), o.instance
        },
        notifyVueCustomizeMsg: function(t, e) {
            var i = new SDSNotificationTrayVueCustomize;
            return i.notify(t, e), i.vueWrapper
        },
        getVisibleTrayButtonCount: function() {
            var t = -1;
            return Ext.each(this.buttons, function(e) {
                e.isVisible() && (t += 1)
            }, this), t
        },
        getVisibleButtonCount: function() {
            return this.getVisibleTrayButtonCount() + this.getVisibleWidgetButtonCount()
        },
        getVisibleWidgetButtonCount: function() {
            var t = 0;
            return Ext.each(this.widgetButtons, function(e) {
                e.isVisible() && (t += 1)
            }, this), t
        },
        getTrayButtonWidth: function() {
            var t = 0;
            return Ext.each(this.buttons, function(e, i) {
                if (e.isVisible()) {
                    if ("sds-taskbar-notification-button" === e.container.id) return;
                    t += e.getWidth() + e.getEl().getMargins("l, r")
                }
            }, this), t
        },
        getWidgetButtonWidth: function() {
            var t = this.strip.child("li.sds-widget-tray"),
                e = t ? t.getMargins("l, r") : 0,
                i = 0;
            return Ext.each(this.widgetButtons, function(t) {
                t.isVisible() && (i += Math.ceil(t.getEl().dom.getBoundingClientRect().width) + e)
            }, this), i
        },
        getTrayEdgeWidth: function() {
            var t = this.strip.child("li.sds-tray-edge");
            return t.isVisible() ? t.getWidth() + t.getMargins("l, r") : 0
        },
        updateLayout: function() {
            this.show(), this.getVisibleButtonCount() <= 0 ? this.hide() : this.show();
            var t = this.strip.child("li.sds-tray-edge"),
                e = this.getVisibleTrayButtonCount() > 0 && this.getVisibleWidgetButtonCount() > 0;
            t.setVisibilityMode(Ext.Element.DISPLAY), t.setVisible(e);
            var i = this.getWidgetButtonWidth() + this.getTrayButtonWidth() + this.getTrayEdgeWidth();
            this.setWidth(i), SYNO.SDS.StatusNotifier.fireEvent("systemtraybuttonchanged", this.getVisibleButtonCount()), SYNO.SDS.StatusNotifier.fireEvent("taskbuttonchanged")
        },
        hide: function() {
            var t = this.getEl();
            t && t.hide()
        },
        show: function() {
            var t = this.getEl();
            t && t.show()
        }
    }), SYNO.SDS._SystemTray.Button = Ext.extend(Ext.Button, {
        container: null,
        instance: null,
        clickTimer: 0,
        clickDelay: 300,
        enableToggle: !0,
        constructor: function(t, e) {
            this.container = t, this.instance = e, SYNO.SDS._SystemTray.Button.superclass.constructor.call(this, {
                menu: null,
                clickEvent: "click",
                renderTo: this.container
            }), this.mon(this.el, "contextmenu", this.onBtnContextMenu, this), Ext.emptyFn === this.instance.onDblClick && (this.clickDelay = 0), this.mon(this, "show", this.onTrayShowHide, this), this.mon(this, "hide", this.onTrayShowHide, this)
        },
        onTrayShowHide: function() {
            SYNO.SDS.SystemTray.updateLayout()
        },
        onClick: function() {
            if (SYNO.SDS._SystemTray.Button.superclass.onClick.apply(this, arguments), this.clickTimer) return clearTimeout(this.clickTimer), this.clickTimer = 0, void this.onBtnDblClick();
            this.clickTimer = this.onBtnClick.createDelegate(this).defer(this.clickDelay)
        },
        onBtnClick: function() {
            this.clickTimer = 0, this.instance.onClick()
        },
        onBtnDblClick: function() {
            this.instance.onDblClick()
        },
        onBtnContextMenu: function(t) {
            t.preventDefault(), this.instance.onContextMenu()
        }
    }), Ext.define("SYNO.SDS._SystemTray.Component", {
        extend: "Ext.BoxComponent",
        constructor: function(t) {
            this.instance = t.instance, this.callParent(arguments)
        },
        afterRender: function() {
            var t = this;
            t.callParent(arguments), t.getEl().on("click", t.onClick, t), t.mon(t, "show", t.onTrayShow, t), t.mon(t, "hide", t.onTrayHide, t)
        },
        onClick: function(t, e, i) {
            SYNO.SDS.DesktopMgr.show(SYNO.SDS.Desktop), this.instance.show(), this.hide()
        },
        onTrayShow: function() {
            this.owner.setVisibilityMode(Ext.Element.DISPLAY), this.owner.show(), this.updateLayout()
        },
        onTrayHide: function() {
            this.owner.setVisibilityMode(Ext.Element.DISPLAY), this.owner.hide(), this.updateLayout()
        },
        updateLayout: function() {
            SYNO.SDS.SystemTray.updateLayout()
        }
    }), SYNO.SDS._SystemTray.ExtMsgMgr = {
        getHeightOffset: function(t, e) {
            for (var i = 8; --e >= 0;) {
                var s = t[e];
                s && (s instanceof Vue ? i += t[e].getHeight() - 6 : i += 6 + t[e].getHeight())
            }
            return SYNO.SDS.TaskBar ? SYNO.SDS.TaskBar.height() + i : i
        },
        register: function(t, e, i) {
            t.el.alignTo(t.animateTarget, "tr-tr", [-12, this.getHeightOffset(e, i)])
        },
        unregister: function() {}
    }, SYNO.SDS._SystemTray.VueMsgMgr = {
        register: function(t) {
            return t._show(), t
        },
        unregister: function(t) {
            t.$destroy()
        }
    }, SYNO.SDS._SystemTrayMsgMgr = {
        msgQueue: [],
        extManager: SYNO.SDS._SystemTray.ExtMsgMgr,
        vueManager: SYNO.SDS._SystemTray.VueMsgMgr,
        alignAll: function() {
            for (var t = SYNO.SDS.TaskBar ? SYNO.SDS.TaskBar.height() + 8 : 8, e = 0; e < this.msgQueue.length; ++e) {
                var i = this.msgQueue[e];
                i && (i instanceof Vue ? (i.setTop(t), t += i.getHeight() - 6) : (i.el.alignTo(i.animateTarget, "tr-tr", [-12, t]), t += i.getHeight() + 6))
            }
        },
        register: function(t) {
            for (var e = 0; this.msgQueue[e];) e++;
            this.msgQueue[e] = t, t instanceof Vue ? this.vueManager.register(t) : this.extManager.register(t, this.msgQueue, e), this.alignAll()
        },
        unregister: function(t) {
            var e = this.msgQueue.indexOf(t); - 1 !== e && (t instanceof Vue ? this.vueManager.unregister(t) : this.extManager.unregister(), this.msgQueue[e] = null)
        }
    }, SYNO.SDS._SystemTrayMsg = Ext.extend(Ext.Window, {
        task: null,
        constructor: function(t) {
            SYNO.SDS._SystemTrayMsg.superclass.constructor.call(this, Ext.apply(t || {}, {
                width: 320,
                unstyled: !0,
                cls: "sds-tray-msg-window",
                shadow: !1,
                autoHeight: !0,
                closable: !0,
                plain: !1,
                draggable: !1,
                resizable: !1,
                closeAction: "close",
                constrain: !0,
                footer: !0,
                renderTo: document.body
            })), this.autoDestroy && (this.task = new Ext.util.DelayedTask(this.animHide, this)), this.mon(SYNO.SDS.StatusNotifier, "taskBarPanelShow", this.animHide, this)
        },
        setMessage: function(t) {
            this.body.dom.setAttribute("role", "alert"), this.mon(this.body, "click", this.onClickMessage), this.body.update(t)
        },
        onDestroy: function() {
            SYNO.SDS._SystemTrayMsgMgr.unregister(this), SYNO.SDS._SystemTrayMsg.superclass.onDestroy.apply(this, arguments)
        },
        toFront: function(t) {
            return this.manager.bringToFront(this), this
        },
        afterShow: function() {
            SYNO.SDS._SystemTrayMsg.superclass.afterShow.apply(this, arguments), this.task && this.task.delay(this.hideDelay || 5e3)
        },
        animShow: function() {
            SYNO.SDS._SystemTrayMsgMgr.register(this), this.el.slideIn("t", {
                duration: .3,
                callback: this.afterShow,
                scope: this
            })
        },
        animHide: function() {
            this.isDestroyed || this.el.ghost("r", {
                duration: .5,
                remove: !1,
                callback: this.close,
                scope: this
            })
        },
        onClickMessage: function(t) {
            SYNO.SDS.Utils.Notify.BindEvent(t)
        }
    }), SYNO.SDS._SystemTray.VueMsg = Vue.extend({
        template: '\n\t\t<div>\n\t\t\t<v-notification v-bind="config"/>\n\t\t</div>\n\t',
        name: "DesktopNotification",
        props: {
            config: {
                type: Object,
                default: function() {
                    return {}
                }
            }
        }
    }), Ext.namespace("SYNO.SDS._TaskBar"), Ext.define("SYNO.SDS._TaskBar", {
        extend: "Ext.Container",
        constructor: function() {
            this.callParent([{
                id: "sds-taskbar",
                items: [this.leftTaskBar = new SYNO.SDS._TaskBar.Left, new Ext.Container({
                    id: "sds-taskbar-panel-wrap",
                    layout: "border",
                    items: [new Ext.Container({
                        id: "sds-taskbar-panel-wrap2",
                        items: new SYNO.SDS._TaskButtons,
                        layout: "border",
                        region: "center"
                    })]
                }), new Ext.Container({
                    id: "sds-taskbar-right-wrapper",
                    items: [new SYNO.SDS._SystemTray({
                        height: 37
                    }), this.rightTaskBar = new SYNO.SDS._TaskBar.Right({})]
                })],
                renderTo: document.body
            }]), this.mon(SYNO.SDS.StatusNotifier, "windowBeforeMaximize", this._onWindowMaximize, this), this.mon(SYNO.SDS.StatusNotifier, "windowRestore", this._onWindowRestore, this), this.mon(SYNO.SDS.StatusNotifier, "windowMinimize", this._onWindowMinimize, this), this.mon(SYNO.SDS.StatusNotifier, "windowActivate", this._onWindowActivate, this), this.mon(SYNO.SDS.StatusNotifier, "windowClose", this._onWindowClose, this), this.mon(SYNO.SDS.StatusNotifier, "taskbuttonchanged", this._onTaskButtonChanged, this), Ext.EventManager.onWindowResize(this._onWindowResize, this)
        },
        _onWindowMaximize: function(t) {
            t && t.toggleGrayOverlay && this.toggleGrayOverlay(!0, t)
        },
        _onWindowRestore: function(t) {
            t && t.toggleGrayOverlay && this.toggleGrayOverlay(!1, t)
        },
        _onWindowMinimize: function(t) {
            t && t.toggleGrayOverlay && this.toggleGrayOverlay(!1, t)
        },
        _onWindowActivate: function(t) {
            t && t.toggleGrayOverlay && t.maximized && this.toggleGrayOverlay(!0)
        },
        _onWindowClose: function(t) {
            t && t.toggleGrayOverlay && this.toggleGrayOverlay(!1, t)
        },
        _onWindowResize: function() {
            this.adjustWidth()
        },
        _onTaskButtonChanged: function() {
            this.adjustWidth()
        },
        height: function() {
            return this.cacheHeight ? this.cacheHeight : this.cacheHeight = this.getHeight()
        },
        adjustWidth: function() {
            var t = Ext.getCmp("sds-taskbar-right"),
                e = Ext.getCmp("sds-taskbar"),
                i = Ext.getCmp("sds-taskbar-right-wrapper"),
                s = Ext.getCmp("sds-taskbar-overflow-button"),
                n = t.getTotalWidth(),
                o = SYNO.SDS.SystemTray.getWidgetButtonWidth() + SYNO.SDS.SystemTray.getTrayButtonWidth() + SYNO.SDS.SystemTray.getTrayEdgeWidth() + n;
            i.setWidth(o), e.doLayout(), s.onStateChanged()
        },
        toggleGrayOverlay: function(t, e) {
            var i = SYNO.SDS.WindowMgr.getMaximizeAppWindowCount(e),
                s = this.el.hasClass("gray-overlay");
            t && s || !t && !s || (t ? this.el.addClass("gray-overlay") : i <= 0 && this.el.removeClass("gray-overlay"))
        },
        toggleCollideOverlay: function(t) {
            var e = this.el.hasClass("collide-overlay");
            t && e || (t || e) && (t ? this.el.addClass("collide-overlay") : this.el.removeClass("collide-overlay"))
        },
        addTaskBarButton: function(t) {
            this.add(t), this.doLayout()
        },
        addDesktopViewButton: function(t) {
            var e = null;
            return e = "right" === t.pos ? this.rightTaskBar.addDesktopViewButton(t) : this.leftTaskBar.addDesktopViewButton(t), this.doLayout(), e
        },
        addTrayIconViewButton: function(t) {
            var e;
            return e = this.rightTaskBar.addTrayIconViewButton(t), this.doLayout(), e
        }
    }), Ext.define("SYNO.SDS._TaskBar.Left", {
        extend: "Ext.BoxComponent",
        buttons: void 0,
        constructor: function() {
            this.callParent([{
                id: "sds-taskbar-left",
                autoWidth: !0
            }]), this.buttons = []
        },
        addDesktopViewButton: function(t) {
            var e;
            return (t = t || {}).renderTo = Ext.value(t.renderTo, Ext.id()), Ext.get(t.renderTo) || Ext.DomHelper.append(this.getEl(), [{
                id: t.renderTo
            }]), Ext.apply(t, {
                listeners: {
                    afterrender: {
                        fn: function(t) {
                            t.getEl().child("button").set({
                                "aria-label": t.tooltip
                            })
                        },
                        scope: this
                    }
                }
            }), e = new Ext.Button(t), this.buttons.push(e), e
        }
    }), SYNO.SDS._TaskBar.Right = Ext.extend(Ext.BoxComponent, {
        buttons: void 0,
        activeIdx: -1,
        leftPanelWidth: 2,
        constructor: function(t) {
            this.buttons = [];
            SYNO.SDS._TaskBar.Right.superclass.constructor.call(this, Ext.apply({
                id: "sds-taskbar-right",
                autoWidth: !0
            }, t)), this.mon(SYNO.SDS.StatusNotifier, "systemtraybuttonchanged", this._onSystemTrayButtonChanged, this)
        },
        _onSystemTrayButtonChanged: function(t) {
            t <= 0 ? this.toggleLeftPanel(!1) : this.toggleLeftPanel(!0)
        },
        toggleLeftPanel: function(t) {
            var e = this.el.child(".sds-taskbar-right-left");
            t ? (e.setWidth(this.leftPanelWidth), e.setStyle("paddingLeft", "12px"), e.show()) : (e.setWidth(0), e.setStyle("paddingLeft", "0px"), e.hide()), SYNO.SDS.StatusNotifier.fireEvent("taskbuttonchanged")
        },
        addDesktopViewButton: function(t) {
            var e;
            return (t = t || {}).renderTo = Ext.value(t.renderTo, Ext.id()), Ext.DomHelper.append(this.getEl().child(".sds-taskbar-right-right"), [{
                id: t.renderTo
            }]), Ext.apply(t, {
                listeners: {
                    afterrender: {
                        fn: function(t) {
                            t.getEl().child("button").set({
                                "aria-label": t.tooltip
                            })
                        },
                        scope: this
                    }
                }
            }), e = new Ext.Button(t), this.buttons.push(e), e
        },
        addTrayIconViewButton: function(t) {
            return (t = t || {}).renderTo = Ext.value(t.renderTo, Ext.id()), new Ext.Button(t)
        },
        afterRender: function() {
            SYNO.SDS._TaskBar.Right.superclass.afterRender.apply(this, arguments);
            var t = SYNO.SDS.UserSettings.getProperty("Desktop", "enablePilotView") || !1,
                e = Ext.fly("sds-taskbar-preview-button");
            this.userButton.btnEl.setARIA({
                label: _T("common", "webman_options"),
                tabindex: -1
            }), this.previewButton && (this.previewButton.btnEl.setARIA({
                label: _T("desktop", "expose_window"),
                tabindex: -1
            }), t || (e.setVisibilityMode(Ext.Element.DISPLAY), e.setVisible(!1))), this.searchButton.btnEl.setARIA({
                label: _T("user", "search_user"),
                tabindex: -1
            }), this.getEl().on("keydown", this.onKeyPress, this), this.toolbarEl.on("blur", this.onBlur, this)
        },
        onBlur: function(t) {
            -1 !== this.activeIdx && this.buttons[this.activeIdx].btnEl.removeClass("ac-active-item")
        },
        onKeyPress: function(t) {
            var e = t.getKey(),
                i = this.activeIdx;
            e === t.ENTER || e === t.SPACE ? (this.buttons[i].onClick(t), this.buttons[i].fireEvent("keydown")) : e === t.LEFT || e === t.UP ? this.setPrevItem(i) : e !== t.RIGHT && e !== t.DOWN || this.setNextItem(i)
        },
        setPrevItem: function(t) {
            for (var e = this.buttons.length, i = t - 1 < 0 ? e - 1 : t - 1; this.buttons[i].disabled && i != t;) i = i - 1 < 0 ? e - 1 : i - 1;
            this.setItemActive(i)
        },
        setNextItem: function(t) {
            for (var e = this.buttons.length, i = t + 1 > e - 1 ? 0 : t + 1; this.buttons[i].disabled && i != t;) i = i + 1 > e - 1 ? 0 : i + 1;
            this.setItemActive(i)
        },
        setItemActive: function(t) {
            var e = this.buttons[t],
                i = this.buttons[this.activeIdx];
            if (e) {
                var s = e.btnEl.dom.id;
                i && i.btnEl.removeClass("ac-active-item"), e.btnEl.addClass("ac-active-item"), this.toolbarEl.set({
                    "aria-activedescendant": s
                }), this.activeIdx = t
            }
        },
        onRender: function() {
            SYNO.SDS._TaskBar.Right.superclass.onRender.apply(this, arguments);
            var t = [{
                id: "sds-taskbar-notification-button"
            }, {
                id: "sds-taskbar-user-button"
            }, {
                id: "sds-taskbar-search-button"
            }];
            "nsm" !== _D("synoOS") && t.splice(2, 0, {
                id: "sds-taskbar-widget-button"
            }), Ext.DomHelper.append(this.el, [{
                cls: "sds-taskbar-right-left",
                children: {
                    cls: "sds-taskbar-split"
                }
            }, {
                tabindex: 0,
                role: "listbox",
                "aria-label": _T("desktop", "taskbar"),
                cls: "sds-taskbar-right-center",
                children: t
            }, {
                cls: "sds-taskbar-right-right",
                children: {
                    cls: "sds-taskbar-split"
                }
            }]), this.createOptionBtn(), this.createSearchBtn(), this.toolbarEl = this.getEl().child(".sds-taskbar-right-center")
        },
        createOptionBtn: function(t) {
            var e = {
                scope: this,
                module: this,
                tooltip: _T("common", "webman_options"),
                enableToggle: !0,
                renderTo: "sds-taskbar-user-button",
                id: "sds-taskbar-user-button"
            };
            this.userButton = new Ext.Button(Ext.apply(t || {}, e)), this.userButton.index = this.buttons.length, this.buttons.push(this.userButton), this.userMenuPanel = new SYNO.SDS._UserMenu({
                toggleBtn: this.userButton
            }), SYNO.SDS.StatusNotifier.fireEvent("taskbuttonchanged")
        },
        createSearchBtn: function(t) {
            var e = {
                tooltip: SYNO.SDS.StatusNotifier.isAppEnabled("SYNO.Finder.Application") ? _T("common", "search_now_placeholder") : _T("user", "search_user"),
                module: this,
                disabled: !1,
                renderTo: "sds-taskbar-search-button"
            };
            this.searchButton = new Ext.Button(Ext.apply(t || {}, e)), this.searchButton.index = this.buttons.length, this.buttons.push(this.searchButton), SYNO.SDS.SearchBox = new SYNO.SDS._SearchBox({
                toggleBtn: this.searchButton,
                disabled: !1
            }), SYNO.SDS.StatusNotifier.fireEvent("taskbuttonchanged")
        },
        getTotalWidth: function() {
            return this.el.child(".sds-taskbar-right-left").getWidth() + this.el.child(".sds-taskbar-right-center").getWidth() + this.el.child(".sds-taskbar-right-right").getWidth() + 2
        },
        adjustWidth: function() {
            var t = this.getTotalWidth();
            return this.setWidth(t), t
        }
    }), Ext.namespace("SYNO.SDS._PreviewBox"), SYNO.SDS._PreviewBox = Ext.extend(Ext.BoxComponent, {
        inited: !1,
        defaultZIndex: 13e3,
        defaultLeft: 0,
        defaultTop: 51,
        hideTop: 52,
        boxWidth: 176,
        cloneWinMaxWidth: 160,
        cloneWinMaxHeight: 100,
        hideDelay: 500,
        showDelay: 500,
        constructor: function() {
            SYNO.SDS._PreviewBox.superclass.constructor.call(this, {
                renderTo: document.body,
                cls: "sds-previewbox",
                hidden: !0
            }), this.inited = !1, this.hoverCount = 0
        },
        createBoxElements: function() {
            var t, e = this.getEl();
            e.createChild({
                cls: "sds-previewbox-background"
            }), this.boxMc = e.createChild({
                tag: "div",
                cls: "sds-previewbox-mc"
            }), this.arrow = e.createChild({
                tag: "div",
                cls: "sds-previewbox-arrow"
            }), t = this.boxMc, this.desc = t.createChild({
                tag: "div",
                cls: "sds-previewbox-desc"
            }), this.win = t.createChild({
                tag: "div",
                cls: "sds-previewbox-win"
            }), this.inited = !0, this.mon(Ext.get("sds-taskbar"), "click", this.onTaskbarClick, this), this.mon(Ext.get("sds-taskbar"), "contextmenu", this.onTaskbarClick, this)
        },
        onTaskbarClick: function() {
            this.hideBox(!0)
        },
        showBox: function(t) {
            this.isEnabled() && (this.needShowBox = !0, this.hoverCount += 1, this.doShowBox.defer(300, this, [t, this.hoverCount]))
        },
        doShowBox: function(t, e) {
            var i, s, n, o;
            t && t.win && t.centerX ? this.hoverCount === e && this.needShowBox && (this.inited || this.createBoxElements(), n = Ext.isNumber(t.centerX) ? t.centerX : this.defaultLeft, o = (i = t.win).jsConfig && i.getTitle() ? SYNO.SDS.UIString.GetLocalizedString(i.getTitle(), i.jsConfig.jsID) : i.title || i.currentTitle || "", !1 !== i.titleEncoded && (o = Ext.util.Format.htmlEncode(o)), this.desc.update(o || ""), this.clonedEl && this.clonedEl.remove(), this.clonedEl = this.getClonedEl(i), this.clonedEl.show(), this.win.appendChild(this.clonedEl), s = this.getEl(), this.isVisible() ? (s.setTop(this.defaultTop), this.show(), s.shift({
                left: n - this.boxWidth / 2,
                opacity: 1,
                duration: .3
            })) : (s.setLeftTop(n - this.boxWidth / 2, this.hideTop), s.setOpacity(0), this.show(), s.shift({
                top: this.defaultTop,
                opacity: 1,
                duration: .8
            })), this.hoverCount = 0) : SYNO.Debug.error("required parameters not exist, obj:", t)
        },
        hideBox: function(t) {
            this.isEnabled() && (this.needShowBox = !1, function() {
                this.needShowBox || this.doHideBox(t)
            }.defer(!0 === t ? 0 : 300, this))
        },
        doHideBox: function(t) {
            var e = function() {
                this.needShowBox || (this.hide(), this.decreaseTaskbarZIndex())
            };
            this.clonedEl && this.clonedEl.remove(), this.hoverCount = 0, !0 !== t ? this.getEl().shift({
                top: this.hideTop,
                opacity: 0,
                duration: .2,
                scope: this,
                callback: e
            }) : e.call(this)
        },
        getClonedEl: function(t) {
            var e = 0,
                i = t.getEl(),
                s = i.dom.cloneNode(!0);
            s.removeAttribute("id");
            var n = Ext.get(s);
            n._previewMask = n.createChild({
                tag: "div",
                cls: "sds-previewbox-win-mask"
            });
            var o = i.getSize(),
                r = this.cloneWinMaxWidth / o.width;
            return o.height * r > this.cloneWinMaxHeight && (r = this.cloneWinMaxHeight / o.height, e = (this.cloneWinMaxWidth - o.width * r) / 2), r = Math.min(r, 1), n._previewMask.setStyle("boxShadow", String.format("0px {0}px {1}px rgba(0, 0, 0, 0.4)", 3 / r, 6 / r)), n.addClass("sds-previewbox-win-transform"), n.setStyle("-webkit-transform", String.format("scale({0})", r)), n.setStyle("-moz-transform", String.format("scale({0})", r)), n.setStyle("-o-transform", String.format("scale({0})", r)), n.setStyle("transform", String.format("scale({0})", r)), n.setStyle("msTransform", String.format("scale({0})", r)), n.setStyle("boxShadow", "0 0 0"), n.setLeftTop(e, 0), n
        },
        increaseTaskbarZIndex: function() {
            SYNO.SDS.TaskBar.getEl().setStyle("z-index", this.defaultZIndex + 2)
        },
        decreaseTaskbarZIndex: function() {
            SYNO.SDS.TaskBar.getEl().setStyle("z-index", "")
        },
        isEnabled: function() {
            return !!SYNO.SDS.UIFeatures.test("previewBox") && !1 !== SYNO.SDS.UserSettings.getProperty("Desktop", "enableTaskbarThumbnail")
        }
    }),
    function(t) {
        var e = {};

        function i(s) {
            if (e[s]) return e[s].exports;
            var n = e[s] = {
                i: s,
                l: !1,
                exports: {}
            };
            return t[s].call(n.exports, n, n.exports, i), n.l = !0, n.exports
        }
        i.m = t, i.c = e, i.d = function(t, e, s) {
            i.o(t, e) || Object.defineProperty(t, e, {
                enumerable: !0,
                get: s
            })
        }, i.r = function(t) {
            "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t, Symbol.toStringTag, {
                value: "Module"
            }), Object.defineProperty(t, "__esModule", {
                value: !0
            })
        }, i.t = function(t, e) {
            if (1 & e && (t = i(t)), 8 & e) return t;
            if (4 & e && "object" == _typeof(t) && t && t.__esModule) return t;
            var s = Object.create(null);
            if (i.r(s), Object.defineProperty(s, "default", {
                    enumerable: !0,
                    value: t
                }), 2 & e && "string" != typeof t)
                for (var n in t) i.d(s, n, function(e) {
                    return t[e]
                }.bind(null, n));
            return s
        }, i.n = function(t) {
            var e = t && t.__esModule ? function() {
                return t.default
            } : function() {
                return t
            };
            return i.d(e, "a", e), e
        }, i.o = function(t, e) {
            return Object.prototype.hasOwnProperty.call(t, e)
        }, i.p = "", i(i.s = 1)
    }([function(t, e) {
        t.exports = Vue
    }, function(t, e, i) {
        t.exports = i(2)
    }, function(t, e, i) {
        "use strict";
        i.r(e);
        var s = i(0),
            n = i.n(s),
            o = function() {
                var t = this,
                    e = t.$createElement,
                    i = t._self._c || e;
                return i("v-modal-window", {
                    ref: "window",
                    staticClass: "sds-user-about-window",
                    attrs: {
                        "mask-container": !1,
                        "syno-id": "about-window",
                        "show-header": !1,
                        width: "520",
                        height: "288"
                    }
                }, [i("div", {
                    staticClass: "title"
                }, [t._v(t._s(t.$i18n("about", "dsm")))]), t._v(" "), i("div", {
                    staticClass: "version"
                }, [t._v(t._s(t.$i18n("about", "version_desc") + " " + t.version))]), t._v(" "), i("div", {
                    staticClass: "links-info"
                }, [i("div", {
                    staticClass: "link-block"
                }, [i("a", {
                    staticClass: "link link-font",
                    attrs: {
                        href: "https://sy.to/dsm7legal",
                        target: "_blank",
                        rel: "noopener noreferrer"
                    }
                }, [t._v(t._s(t.$i18n("about", "terms")))])]), t._v(" "), i("div", {
                    staticClass: "link-block"
                }, [i("a", {
                    staticClass: "link link-font",
                    attrs: {
                        href: "https://www.synology.com",
                        target: "_blank",
                        rel: "noopener noreferrer"
                    }
                }, [t._v("www.synology.com")])])]), t._v(" "), i("div", {
                    staticClass: "footer-info"
                }, [i("div", {
                    staticClass: "copyright"
                }, [t._v(" " + t._s(t.year) + " ")]), t._v(" "), i("div", {
                    staticClass: "logo"
                })]), t._v(" "), i("v-window-header-tool-wrapper", {
                    attrs: {
                        "show-fullscreen": !1,
                        "show-help": !1,
                        "show-minimize": !1,
                        "show-maximize": !1,
                        maximized: !1,
                        "dark-theme": !1,
                        "show-close": ""
                    },
                    on: {
                        close: t.onClose
                    }
                })], 1)
            };
        o._withStripped = !0;
        var r = function(t, e, i, s, n, o, r, a) {
            var l, c = "function" == typeof t ? t.options : t;
            if (e && (c.render = e, c.staticRenderFns = [], c._compiled = !0), l)
                if (c.functional) {
                    c._injectStyles = l;
                    var u = c.render;
                    c.render = function(t, e) {
                        return l.call(e), u(t, e)
                    }
                } else {
                    var d = c.beforeCreate;
                    c.beforeCreate = d ? [].concat(d, l) : [l]
                } return {
                exports: t,
                options: c
            }
        }({
            data: function() {
                return {
                    title: "",
                    year: void 0,
                    version: void 0
                }
            },
            mounted: function() {
                this.year = String.format(_T("copyright", "copyright"), Date.parseDate(_S("builddate"), "Y/m/d").getUTCFullYear()), this.version = "".concat(_S("productversion"), "-").concat(_S("version")), Ext.getBody().mask().addClass("sds-user-about-mask")
            },
            beforeDestroy: function() {
                Ext.getBody().unmask()
            },
            methods: {
                onClose: function() {
                    this.$refs.window.onClose()
                }
            }
        }, o);
        r.options.__file = "src/App.vue";
        var a = r.exports;
        SYNO.SDS.SystemAboutWindow = n.a.extend(a)
    }]), Ext.define("SYNO.SDS.SearchResultPanel", {
        extend: "Ext.BoxComponent",
        constructor: function(t) {
            Ext.apply(this, t);
            var e = {
                hidden: !1,
                tpl: this.getTemplate(),
                cls: "sds-search-result",
                tabindex: 0,
                role: "listbox",
                "aria-label": _T("common", "search_results"),
                getScrollTarget: function() {
                    return this.getEl().first()
                },
                listeners: {
                    afterrender: {
                        fn: function() {
                            this.bindEvents()
                        },
                        scope: this
                    }
                }
            };
            this.callParent([e])
        },
        getTemplate: function() {
            return new Ext.XTemplate('<div class="sds-searchbox-result-div">', '<tpl for=".">', "<tpl if=\"type === 'app'\">", '<tpl if="!(this.appSection++)"><div class="section" role="presentation">{[_T("backup", "application")]}</div></tpl>', '<div class="sds-searchbox-result-item" role="option" id="{[Ext.id()]}" aria-label="{[this.getAriaSummary(values)]}" ext:qtip="{desc}">', '<img border=0 align="left" width={this.iconSize} src="{[SYNO.SDS.Utils.GetAppIcon(values.owner || SYNO.SDS.Utils.ParseSearchID(values.id).className, "TreeIcon")]}" />', '<table border="0">', "<tr>", '<td class="topic"><div>{title}</div></td>', '<td class="module"><div>{[this.getModuleName(values.owner)]}</div></td>', "</tr>", "</table>", "</div>", "</tpl>", "<tpl if=\"type === 'help'\">", '<tpl if="!(this.helpSection++)"><div class="sds-searchbox-result-splitline"></div><div class="section">{[_T("helpbrowser", "apptitle")]}</div></tpl>', '<div class="sds-searchbox-result-item" role="option" aria-label="{title}">', '<img border=0 align="left" src="{[SYNO.SDS.Utils.GetAppIcon("SYNO.SDS.HelpBrowser.Application", "TreeIcon")]}" width={this.iconSize} ></img>', '<table border="0">', "<tr>", '<td class="topic"><div>{title}</div></td>', '<td class="module"><div>{[SYNO.SDS.Utils.GetAppTitle(values.owner)]}</div></td>', "</tr>", "</table>", "</div>", "</tpl>", "</tpl>", "</div>", {
                appSection: 0,
                helpSection: 0,
                iconSize: SYNO.SDS.UIFeatures.IconSizeManager.TreeIcon + "px",
                getModuleName: function(t) {
                    return SYNO.SDS.Utils.GetAppTitle(t)
                },
                getAriaSummary: function(t) {
                    var e = t.title,
                        i = this.getModuleName(t.owner);
                    return String.format("{0} - {1}", e, i)
                }
            })
        },
        bindEvents: function() {
            this.el.on("click", this.onResultClick, this), this.el.on("focus", function() {
                this.resultDiv = this.el.query(".sds-searchbox-result-item"), this.currentActive = -1
            }, this), this.resultNav = new Ext.KeyNav(this.el, {
                down: this.selectNext,
                up: this.selectPrev,
                enter: this.onResultLaunch,
                scope: this
            })
        },
        onBlur: function() {
            this.clearActiveCls(), this.el.set({
                "aria-activedescendant": !1
            }), this.currentActive = -1, this.resultDiv = null
        },
        clearActiveCls: function() {
            var t = this.resultDiv[this.currentActive];
            t && Ext.fly(t).removeClass("active-item")
        },
        selectPrev: function() {
            var t = this.currentActive - 1;
            t < 0 || this.setActiveItem(t)
        },
        selectNext: function() {
            var t = this.resultDiv,
                e = this.currentActive + 1;
            e > t.length - 1 || this.setActiveItem(e)
        },
        setActiveItem: function(t) {
            var e = this.resultDiv[t];
            this.clearActiveCls(), Ext.fly(e).addClass("active-item"), this.el.set({
                "aria-activedescendant": e.id
            }), this.currentActive = t
        },
        onResultLaunch: function() {
            this.module.onLaunchApp(this.currentActive)
        },
        onResultClick: function(t, e, i) {
            var s = this.getEl(),
                n = Ext.query("div.sds-searchbox-result-item", s.dom),
                o = t.getTarget("div.sds-searchbox-result-item", s),
                r = n.indexOf(o);
            this.module.onLaunchApp(r)
        },
        setContentNoResult: function() {
            this.setPlainMsg(_T("search", "no_search_result"))
        },
        setContentSearching: function() {
            this.setPlainMsg(_T("common", "searching"))
        },
        setPlainMsg: function(t) {
            this.update(t), this.el.setARIA({
                label: t
            })
        },
        setSearchResult: function(t) {
            this.el.setARIA({
                label: _T("common", "search_results")
            }), this.update(t)
        },
        adjustPanelHeight: function() {
            var t = this.module.getHeight(),
                e = this.getEl().getPadding("t") + this.getEl().getPadding("b"),
                i = Ext.get("sds-desktop").getHeight(),
                s = this.getEl().first();
            if (null !== s) {
                var n = this.getEl().child(".contentwrapper"),
                    o = this.module.headerBar.getHeight();
                null !== n && (t = o + n.getHeight() + e), t > i ? s.setHeight(i - (o + e)) : s.setHeight(t - (o + e))
            }
            this.updateScrollbar()
        }
    }), Ext.namespace("SYNO.SDS._SearchBox"), SYNO.SDS._SearchBox = Ext.extend(Ext.Panel, {
        INIT_STATE_CLS: "sds-searchbox-init-state",
        constructor: function(t) {
            this.store = this.getStore(), this.searchField = this.getSearchField(), this.resultPanel = this.getResultPanel(), this.toggleBtn = t.toggleBtn, SYNO.SDS._SearchBox.superclass.constructor.call(this, {
                renderTo: document.body,
                shadow: !1,
                baseCls: "sds-searchbox",
                hidden: !0,
                header: !0,
                headerAsText: !1,
                footer: !0,
                listeners: {
                    scope: this,
                    show: function() {
                        this.searchField.focus(!1, 100), this.resultPanel.adjustPanelHeight()
                    },
                    enable: function() {
                        this.mon(SYNO.SDS.StatusNotifier, "systemTrayNotifyMsg", this.hideBox, this), this.mon(SYNO.SDS.StatusNotifier, "spotlightclose", this.hideBox, this), this.mon(Ext.getDoc(), "mousedown", this.onMouseDown, this), this.mon(this.toggleBtn, "keydown", this.toggleBox, this), Ext.EventManager.onWindowResize(this.hideBox, this), this.keyNav = new Ext.KeyNav(this.el, {
                            esc: this.onEsc,
                            scope: this
                        }), this.focusNav = new Ext.KeyNav(this.searchField.el, {
                            enter: this.onFocusResult,
                            scope: this
                        })
                    },
                    disable: function() {
                        this.mun(SYNO.SDS.StatusNotifier, "systemTrayNotifyMsg", this.hideBox, this), this.mun(SYNO.SDS.StatusNotifier, "spotlightclose", this.hideBox, this), this.mun(Ext.getDoc(), "mousedown", this.onMouseDown, this), this.mun(this.toggleBtn, "keydown", this.toggleBox, this), Ext.EventManager.removeListener(window, "resisze", this.hideBox, this), this.keyNav && this.keyNav.destroy(), this.focusNav && this.focusNav.destroy()
                    },
                    afterrender: this.createFocusTrap
                },
                items: [this.resultPanel]
            }), this.initToolbar(), this.addClass(this.INIT_STATE_CLS), t.disabled || this.enable()
        },
        createFocusTrap: function() {
            this.lastEl = this.el.createChild({
                tag: "div",
                cls: "x-panel-focus-last",
                tabIndex: 0
            }), this.lastEl.on("focus", function() {
                this.searchField.focus()
            }, this)
        },
        onFocusResult: function(t) {
            this.resultPanel.el.focus()
        },
        onEsc: function(t) {
            this.hideBox(), SYNO.SDS.TaskBar.rightTaskBar.toolbarEl.focus()
        },
        onMouseDown: function(t) {
            if (t.within(Ext.get("sds-taskbar-search-button"))) this.toggleBox("all");
            else if (SYNO.SDS.StatusNotifier.isAppEnabled("SYNO.Finder.Application")) {
                var e = SYNO.SDS.AppMgr.getByAppName("SYNO.Finder.Spotlight.Application")[0],
                    i = Ext.query(".syno-finder-spotlight-menu");
                !e || t.within(e.window.el) || i.length && (!i.length || t.within(i[0])) || (e.window.hide(), this.hideBox())
            } else this.isVisible() && !t.within(this.el) && this.hideBox()
        },
        getSearchField: function() {
            return new Ext.form.TextField({
                value: "",
                emptyText: _T("log", "search"),
                cls: "sds-searchbox-input",
                enableKeyEvents: !0,
                autoCreate: {
                    tag: "input",
                    type: "text",
                    autocomplete: "off"
                },
                listeners: {
                    keyup: {
                        scope: this,
                        fn: this.onInputFieldKeyUp,
                        buffer: 500
                    }
                }
            })
        },
        onInputFieldKeyUp: function(t, e) {
            this.checkSearchField()
        },
        cancelHandler: function() {
            this.searchField.setValue(""), this.searchField.focus(!1, 200), this.checkSearchField()
        },
        checkSearchField: function() {
            var t = this.searchField.getValue();
            t !== this.lastQuery && (this.lastQuery = t, "" === t ? this.addClass(this.INIT_STATE_CLS) : (this.removeClass(this.INIT_STATE_CLS), this.resultPanel.setContentSearching(), this.store.load({
                params: {
                    query: t
                }
            })))
        },
        getResultPanel: function() {
            var t = new SYNO.SDS.SearchResultPanel({
                module: this
            });
            return t.mon(this.store, "datachanged", function() {
                t.tpl.appSection = 0, t.tpl.helpSection = 0
            }, this), t
        },
        initToolbar: function() {
            var t = [{
                xtype: "container",
                cls: "sds-searchbox-input-wrap",
                layout: "absolute",
                items: [{
                    xtype: "box",
                    cls: "sds-searchbox-input-left"
                }, {
                    xtype: "container",
                    cls: "sds-searchbox-input-center",
                    items: [this.searchField]
                }, {
                    xtype: "syno_button",
                    scope: this,
                    tooltip: _T("common", "clear_input"),
                    handler: this.cancelHandler,
                    cls: "sds-searchbox-input-cancel"
                }]
            }];
            this.headerBar = new Ext.Toolbar({
                renderTo: this.header,
                items: t
            })
        },
        getStore: function() {
            return new SYNO.API.JsonStore({
                autoDestroy: !0,
                appWindow: this.findAppWindow() || !1,
                api: "SYNO.Core.UISearch",
                method: "uisearch",
                version: 1,
                root: "items",
                id: "_random",
                fields: ["id", "title", "owner", "topic", "type", {
                    name: "desc",
                    convert: function(t, e) {
                        return String.format(t, _D("product"))
                    }
                }],
                baseParams: {
                    lang: _S("lang"),
                    type: "app"
                },
                listeners: {
                    scope: this,
                    load: this.onStoreLoad
                }
            })
        },
        onStoreLoad: function(t, e, i) {
            var s, n, o = [];
            this.removeClass(this.INIT_STATE_CLS), t.filterBy(function(t) {
                var e = "";
                switch (t.get("type")) {
                    case "app":
                        e = SYNO.SDS.Utils.ParseSearchID(t.get("id")).className;
                        break;
                    case "help":
                        e = "SYNO.SDS.HelpBrowser.Application";
                        break;
                    default:
                        return !0
                }
                return SYNO.SDS.StatusNotifier.isAppEnabled(e)
            }), t.each(function(t) {
                o.push(t.data)
            }, this), 0 === o.length ? t.reader.jsonData.noindexdb ? (s = t.reader.jsonData.msg, n = t.reader.jsonData.error, s ? this.setContent(_T(s.section, s.key)) : n ? this.setContent(_T(n.section, n.key)) : this.setContent(_T("helptoc", "try_download_indexdb") || "Try to download indexdb")) : this.resultPanel.setContentNoResult() : this.resultPanel.setSearchResult(o), this.resultPanel.adjustPanelHeight(), this.resultPanel.show()
        },
        setContent: function(t) {
            this.resultPanel.setPlainMsg(t)
        },
        onLaunchApp: function(t) {
            var e = this.store.getAt(t); - 1 !== t && e && (this.launchApp(e, t), this.hideBox())
        },
        launchApp: function(t, e) {
            var i = {
                className: null,
                params: {}
            };
            switch (t.get("type")) {
                case "app":
                    i = SYNO.SDS.Utils.ParseSearchID(t.get("id"));
                    break;
                case "help":
                    i.className = "SYNO.SDS.HelpBrowser.Application", i.params.topic = t.get("id")
            }
            i.className && (SYNO.SDS.DesktopMgr.show(SYNO.SDS.Desktop), SYNO.SDS.AppLaunch(i.className, i.params))
        },
        showBox: function(t) {
            Ext.getCmp("sds-taskbar-right").searchButton.toggle(!0), SYNO.SDS.StatusNotifier.fireEvent("taskBarPanelShow"), SYNO.SDS.StatusNotifier.isAppEnabled("SYNO.Finder.Application") ? (this.finderSpolight = !0, SYNO.SDS.AppLaunch("SYNO.Finder.Spotlight.Application", {
                type: t
            })) : this.show()
        },
        hideBox: function() {
            Ext.getCmp("sds-taskbar-right").searchButton.toggle(!1), SYNO.SDS.StatusNotifier.isAppEnabled("SYNO.Finder.Application") ? this.finderSpolight = !1 : this.hide()
        },
        toggleBox: function(t) {
            SYNO.SDS.StatusNotifier.isAppEnabled("SYNO.Finder.Application") ? this.finderSpolight ? SYNO.SDS.StatusNotifier.fireEvent("toggleFinderSpotlight") : this.showBox(t) : this.isVisible() ? this.hide() : this.showBox()
        }
    }), Ext.namespace("SYNO.SDS.TrayItem"), SYNO.SDS.BaseTrayItem = Ext.extend(Ext.Component, {
        appInstance: null,
        constructor: function() {
            SYNO.SDS.BaseTrayItem.superclass.constructor.apply(this, arguments)
        },
        onClose: Ext.emptyFn,
        onClick: Ext.emptyFn,
        onDblClick: Ext.emptyFn,
        onContextMenu: Ext.emptyFn,
        beforeDestroy: function() {
            this.onBeforeDestroy(), SYNO.SDS.BaseTrayItem.superclass.beforeDestroy.apply(this, arguments)
        },
        onBeforeDestroy: function() {
            this.appInstance && this.appInstance.removeInstance(this)
        }
    }), SYNO.SDS.TrayItem = Ext.extend(SYNO.SDS.BaseTrayItem, {
        msgBox: null,
        constructor: function() {
            SYNO.SDS.TrayItem.superclass.constructor.apply(this, arguments)
        },
        getMsgBox: function() {
            function t(t, e) {
                return function() {
                    return e.apply(t, arguments)
                }
            }
            return this.msgBox && !this.msgBox.isDestroyed || (this.msgBox = new SYNO.SDS.MessageBoxV5({}), this.msgBoxWrapper = {
                show: t(this.msgBox, this.msgBox.showMsg),
                hide: t(this.msgBox, this.msgBox.doClose),
                progress: t(this.msgBox, this.msgBox.progress),
                wait: t(this.msgBox, this.msgBox.wait),
                alert: t(this.msgBox, this.msgBox.alert),
                confirm: t(this.msgBox, this.msgBox.confirm),
                prompt: t(this.msgBox, this.msgBox.prompt),
                getDialog: function() {
                    return this
                }.createDelegate(this.msgBox),
                isVisible: t(this.msgBox, this.msgBox.isVisible),
                setIcon: t(this.msgBox, this.msgBox.setIconClass),
                updateProgress: t(this.msgBox, this.msgBox.updateProgress),
                updateText: t(this.msgBox, this.msgBox.updateText)
            }), this.msgBoxWrapper
        }
    }), Ext.namespace("SYNO.SDS.AppTrayItem"), SYNO.SDS.AppTrayItem = Ext.extend(SYNO.SDS.TrayItem, {
        taskButton: null,
        constructor: function(t) {
            var e = void 0 !== this.jsConfig.iconCls ? this.jsConfig.iconCls : null;
            this.taskButton = SYNO.SDS.SystemTray.add(this, {}), this.addManagedComponent(this.taskButton), SYNO.SDS.AppTrayItem.superclass.constructor.apply(this, arguments), e && this.taskButton.setIconClass(e);
            var i = this.appInstance ? this.appInstance.jsConfig : {};
            this.setTitle(SYNO.SDS.UIString.GetLocalizedString(i.title || this.jsConfig.title, i.jsID || this.jsConfig.jsID))
        },
        onBeforeDestroy: function() {
            this.taskButton = null, SYNO.SDS.AppTrayItem.superclass.onBeforeDestroy.apply(this, arguments)
        },
        setIconClass: function(t) {
            this.taskButton.setIconClass(t)
        },
        setTitle: function(t) {
            this.taskButton.setTooltip(t), this.taskButton.btnEl.setARIA({
                label: t,
                role: "button",
                tabindex: -1
            })
        },
        setTaskButtonVisible: function(t) {
            this.taskButton.isVisible() !== t && this.taskButton.setVisible(t)
        },
        open: Ext.emptyFn,
        request: Ext.emptyFn,
        getTaskBarBtnId: Ext.emptyFn
    }), Ext.define("SYNO.SDS.Tray.ArrowTray", {
        extend: "SYNO.SDS.AppTrayItem",
        arrowCls: "sds-tray-panel-arrow",
        arrowAlignPosition: "t-b",
        arrowToPanelAlignPosition: "b-t",
        constructor: function(t) {
            var e = this;
            e.callParent(arguments), e.taskButton.hide(), e.panel = e.initPanel(), e.addManagedComponent(e.panel), e.mon(Ext.getDoc(), "mousedown", e.onMouseDown, e), e.mon(e.panel, "beforeshow", e.onPanelBeforeShow, e)
        },
        initPanel: function() {},
        onPanelBeforeShow: function() {
            var t = this;
            t.panelArrow || (t.panelArrow = t.panel.el.createChild({
                tag: "div",
                cls: t.arrowCls
            })), t.panel && t.panelArrow.anchorTo(t.panel.el, t.arrowToPanelAlignPosition, [0, 0])
        },
        containElement: function(t, e) {
            return t[0] <= e[0] && t[1] <= e[1]
        },
        onClose: function() {
            this.panel.isVisible() && this.panel.hide()
        },
        onMouseDown: function(t) {
            var e = this;
            t.within(e.taskButton.el) || e.panel && e.panel.isVisible() && !t.within(e.panel.el) && (e.taskButton.toggle(!1), e.panel.hide())
        },
        onClick: function() {
            var t = this;
            t.panel.isVisible() ? (t.taskButton.toggle(!1), t.panel.hide()) : (t.panel.show(), t.panel.el.anchorTo(t.taskButton.el, t.arrowAlignPosition, [6, 6]))
        }
    }), Ext.define("SYNO.SDS.Tray.Panel", {
        extend: "Ext.Panel",
        constructor: function(t) {
            t = t || {}, (t = Ext.apply({
                hidden: !0,
                floating: !0,
                shadow: !1,
                renderTo: document.body
            }, t)).cls = t.cls ? t.cls + " sds-tray-panel" : " sds-tray-panel", this.callParent([t])
        },
        destroy: function() {
            this.getEl().removeAnchor(), this.callParent(arguments)
        }
    }), Ext.define("SYNO.SDS._OverflowButton", {
        extend: "Ext.Button",
        constructor: function(t) {
            SYNO.SDS._OverflowButton.superclass.constructor.call(this, Ext.apply({
                cls: "sds-taskbar-overflow-menu-button",
                id: "sds-taskbar-overflow-button",
                hidden: !0,
                scope: this,
                enableToggle: !0,
                handler: this.clickHandler
            }, t)), this.mon(SYNO.SDS.StatusNotifier, "taskbuttonchanged", this._onTaskButtonChanged, this), this.mon(SYNO.SDS.StatusNotifier, "systemtraybuttonchanged", this._onSystemTrayButtonChanged, this), Ext.EventManager.onWindowResize(this._onWindowResize, this, {
                delay: 100
            })
        },
        clickHandler: function() {
            this.panel || (this.panel = new SYNO.SDS._OverflowMenu({
                toggleBtn: this
            }), this.panel.showBox())
        },
        onStateChanged: function() {
            this.adjustPos(), this.doShowHide()
        },
        _onWindowResize: function() {
            this.onStateChanged()
        },
        _onTaskButtonChanged: function() {
            this.onStateChanged()
        },
        _onSystemTrayButtonChanged: function(t) {},
        adjustPos: function() {
            if (SYNO.SDS.TaskButtons) {
                var t = SYNO.SDS.TaskButtons.shouldCalcOverflowButtonWidth();
                this.setWidth(t)
            }
        },
        doShowHide: function() {
            if (SYNO.SDS.TaskButtons) {
                var t = SYNO.SDS.TaskButtons.isButtonOverflow();
                SYNO.SDS.TaskButtons.hideOverflowedButtons(), this.setVisible(t), this.fireEvent("overflowbtnvisibilitychanged", this, t), !t && this.panel && this.panel.hide()
            }
        }
    }), Ext.define("SYNO.SDS._Menu", {
        extend: "Ext.Panel",
        inited: !1,
        constructor: function(t) {
            var e = {
                renderTo: document.body,
                frame: !0,
                shadow: !1,
                hidden: !0,
                arrowCls: "sds-menu-arrow",
                cls: "sds-menu ",
                baseCls: t.baseCls
            };
            t.cls && (t.cls = "sds-menu " + t.cls), this.cfg = t, this.btn = t.toggleBtn, this.callParent([Ext.apply(e, t)]), this.mon(Ext.getDoc(), "mousedown", this._onMouseDown, this), this.mon(this.btn, "toggle", this.onToggleBox, this)
        },
        createBoxElements: function() {
            var t = this.getEl();
            this.arrow = t.createChild({
                tag: "div",
                cls: this.arrowCls
            }), this.inited = !0
        },
        _onMouseDown: function(t) {
            t.within(this.btn.getEl()) || this.isVisible() && !t.within(this.el) && this.hideBox()
        },
        hideBox: function() {
            this.btn.toggle(!1), this.hide()
        },
        setMenuItems: Ext.emptyFn,
        showBox: function() {
            var t, e, i = this.btn.el,
                s = SYNO.SDS.Desktop.getEl().getWidth();
            this.inited || this.createBoxElements(), this.show(), Ext.isFunction(this.setMenuItems) && this.setMenuItems(), e = this.getWidth(), (t = i.getLeft() - e / 2 + i.getWidth() / 2) + e > s && (t = s - e), this.el.setLeft(t)
        },
        onToggleBox: function(t, e) {
            !0 === e ? (SYNO.SDS.StatusNotifier.fireEvent("taskBarPanelShow"), this.showBox()) : this.hide()
        }
    }), Ext.define("SYNO.SDS._UserMenu", {
        extend: "SYNO.SDS._Menu",
        constructor: function(t) {
            var e = {
                baseCls: "sds-user-menu",
                arrowCls: "sds-user-menu-arrow",
                items: [this.menu = new SYNO.ux.Menu({
                    floating: !1,
                    plain: !0,
                    items: this.initButtonList()
                })],
                listeners: {
                    show: {
                        fn: function(t) {
                            this.menu.focusEl.focus()
                        },
                        scope: this
                    }
                }
            };
            this.callParent([Ext.apply(e, t)]), this.mon(this.btn, "keydown", this.onKeyDown, this), this.mon(SYNO.SDS.StatusNotifier, "systemTrayNotifyMsg", this.hide, this), this.escNav = new Ext.KeyNav(this.menu.el, {
                esc: function(t) {
                    this.hideBox(), SYNO.SDS.TaskBar.rightTaskBar.toolbarEl.focus()
                },
                scope: this
            })
        },
        initButtonList: function() {
            var t = [{
                xtype: "menutextitem",
                tabindex: -1,
                role: "presentation",
                cls: "sds-user-menu-username",
                text: _S("user")
            }, {
                text: _T("common", "user_setting"),
                iconCls: "sds-user-menu-settings",
                overCls: "sds-user-menu-settings-over",
                itemId: "user-menu-settings",
                id: "user-menu-settings",
                scope: this,
                disabled: this.determineDisableUserSetting(),
                listeners: {
                    render: {
                        fn: function(t) {
                            t.el.on("mouseenter", function() {
                                SYNO.SDS.JSLoad("SYNO.SDS.App.PersonalSettings.Instance", function() {})
                            }), t.el.addClassOnClick("sds-user-menu-settings-click")
                        },
                        scope: this
                    }
                },
                handler: function() {
                    this.hideBox(), SYNO.SDS.DesktopMgr.show(SYNO.SDS.Desktop), SYNO.SDS.AppLaunch("SYNO.SDS.App.PersonalSettings.Instance", {}, !1)
                }
            }];
            return !0 === _S("is_admin") && (t.push("-", {
                disabled: _S("demo_mode"),
                tooltip: _S("demo_mode") ? _JSLIBSTR("uicommon", "error_demo") : "",
                text: _T("system", "reboot_opt"),
                iconCls: "sds-user-menu-restart",
                overCls: "sds-user-menu-restart-over",
                scope: this,
                listeners: {
                    render: {
                        fn: function(t) {
                            t.el.addClassOnClick("sds-user-menu-restart-click")
                        },
                        scope: this
                    }
                },
                handler: function() {
                    this.hideBox(), !0 === _S("ha_support_pw_btn") ? this.showRebootPowerOffWin("reboot") : SYNO.SDS.System.Reboot()
                }
            }), "yes" !== _D("support_poweroff") && "yes" !== _D("support_halt") || t.push({
                disabled: _S("demo_mode"),
                tooltip: _S("demo_mode") ? _JSLIBSTR("uicommon", "error_demo") : "",
                text: "yes" === _D("support_poweroff") ? _T("system", "poweroff_opt") : _T("system", "halt_opt"),
                iconCls: "sds-user-menu-shutdown",
                overCls: "sds-user-menu-shutdown-over",
                scope: this,
                listeners: {
                    render: {
                        fn: function(t) {
                            t.el.addClassOnClick("sds-user-menu-shutdown-click")
                        },
                        scope: this
                    }
                },
                handler: function() {
                    this.hideBox(), !0 === _S("ha_support_pw_btn") ? this.showRebootPowerOffWin("poweroff") : SYNO.SDS.System.PowerOff()
                }
            })), t.push("-", {
                text: _T("personal_settings", "about"),
                iconCls: "sds-user-menu-about",
                overCls: "sds-user-menu-about-over",
                scope: this,
                listeners: {
                    render: {
                        fn: function(t) {
                            t.el.addClassOnClick("sds-user-menu-about-click")
                        },
                        scope: this
                    }
                },
                handler: function() {
                    this.hideBox(), SYNO.SDS.DesktopMgr.show(SYNO.SDS.Desktop), SYNO.SDS.WindowMgr.openModalWindow(SYNO.SDS.SystemAboutWindow)
                }
            }, "-", {
                text: _T("common", "logout"),
                iconCls: "sds-user-menu-logout",
                overCls: "sds-user-menu-logout-over",
                scope: this,
                listeners: {
                    render: {
                        fn: function(t) {
                            t.el.addClassOnClick("sds-user-menu-logout-click")
                        },
                        scope: this
                    }
                },
                handler: function() {
                    SYNO.SDS.UserSettings.save({
                        callback: function() {
                            SYNO.SDS.System.Logout()
                        }
                    })
                }
            }), t
        },
        showRebootPowerOffWin: function(t) {
            SYNO.SDS.RebootPowerOff.HAShow(this, t, function(t) {
                new SYNO.SDS.RebootPowerOff.Window(t).show()
            })
        },
        determineDisableUserSetting: function() {
            return !1
        },
        _onMouseDown: function(t) {
            this.callParent(arguments)
        },
        hideBox: function() {
            this.callParent(arguments)
        },
        showBox: function() {
            this.callParent(arguments)
        },
        onKeyDown: function() {
            this.callParent(arguments)
        }
    }), Ext.define("SYNO.SDS._OverflowMenu", {
        extend: "SYNO.SDS._Menu",
        constructor: function(t) {
            var e = {
                renderTo: document.body,
                shadow: !1,
                frame: !1,
                cls: "sds-tray-panel sds-overflow-menu",
                arrowCls: "sds-overflow-menu-arrow",
                items: [{
                    xtype: "menu",
                    itemId: "menu",
                    floating: !1,
                    plain: !0
                }]
            };
            this.callParent([Ext.apply(e, t)]), this.mon(SYNO.SDS.StatusNotifier, "systemTrayNotifyMsg", this.hide, this), this.mon(this.btn, "keydown", this.onKeyDown, this), Ext.EventManager.onWindowResize(this.hideBox, this)
        },
        onMenuItemClick: function(t, e) {
            var i = Ext.getCmp(t.originalBtnId);
            i && i.onClick(e), this.hideBox()
        },
        _onMouseDown: function(t) {
            this.callParent(arguments)
        },
        hideBox: function() {
            this.callParent(arguments), this.btn.toggle(!1)
        },
        showBox: function() {
            this.callParent(arguments)
        },
        setMenuItems: function() {
            var t;
            if (SYNO.SDS.TaskButtons) {
                (t = this.getComponent("menu")).removeAll(!0);
                var e = this.getOverflowedItems();
                t.add(e), t.items.each(function(t) {
                    t && t.el && t.text && (t.el.set({
                        "ext:qtip": t.text
                    }), t.el.addClassOnClick("sds-overflow-items-click"))
                }, this)
            }
        },
        getOverflowedItems: function() {
            var t, e = [];
            return SYNO.SDS.TaskButtons ? (t = SYNO.SDS.TaskButtons.getOverflowedButtons(), Ext.isArray(t) && 0 !== t.length ? (Ext.each(t, function(t) {
                var i = t.jsConfig,
                    s = i.jsBaseURL + "/" + (i.icon || i.icon_36),
                    n = t.getWindowTitle();
                e.push({
                    text: n,
                    icon: SYNO.SDS.UIFeatures.IconSizeManager.getIconPath(s, "Taskbar"),
                    originalBtnId: t.id,
                    scope: this,
                    handler: this.onMenuItemClick
                }), e.push("-")
            }, this), e.splice(e.length - 1, 1), e) : e) : e
        },
        onKeyDown: function() {
            this.isVisible() ? this.btn.toggle(!1) : this.btn.toggle(!0)
        }
    }), Ext.define("SYNO.SDS.Background", {
        extend: "Ext.Container",
        constructor: function(t) {
            Ext.apply(this, t), this.imgId = Ext.id(), this.cfg = t;
            var e = {
                id: t.id,
                width: Ext.lib.Dom.getViewWidth(),
                height: Ext.lib.Dom.getViewHeight()
            };
            SYNO.SDS.Background.superclass.constructor.call(this, e), this.createBackgroundTpl(this.cfg), this.mon(this, "beforedestroy", function() {
                this.backgroundTpl.$destroy()
            }, this)
        },
        createBackgroundTpl: function(t) {
            this.el && (this.el.createChild({
                tag: "div",
                id: "bgWallpaperWrapper"
            }), this.backgroundTpl = new SYNO.SDS.BackgroundTpl({
                el: "#bgWallpaperWrapper"
            }), this.backgroundTpl.setConfig({
                type: t.type,
                imgSrc: t.imgSrc,
                bgColor: t.bgColor
            }), t.imgW && 0 < t.imgW && t.imgH && 0 < t.imgH && this.backgroundTpl.setImgSize(t.imgW, t.imgH), this.backgroundTpl.$on("wallpaperLoaded", function() {
                t.imageProps = this.backgroundTpl.imageProps, SYNO.SDS.StatusNotifier && SYNO.SDS.StatusNotifier.fireEvent("wallpaperLoaded", this.cfg)
            }.bind(this)))
        },
        updateConfig: function(t) {
            this.backgroundTpl || this.createBackgroundTpl(t), this.backgroundTpl.unsetImgSize(), this.backgroundTpl.setConfig(t), this.resize()
        },
        resize: function() {
            this.backgroundTpl || this.createBackgroundTpl(this.cfg);
            var t = Ext.lib.Dom.getViewWidth(),
                e = Ext.lib.Dom.getViewHeight();
            this.backgroundTpl.setConfig({
                winW: t,
                winH: e
            }), this.setSize(t, e), this.doLayout()
        }
    }), Ext.namespace("SYNO.SDS.EnforceOTPWizard"), Ext.define("SYNO.SDS.EnforceOTPWizard", {
        extend: "SYNO.SDS.Wizard.ModalWindow",
        next_step: null,
        WIZRAD_HEIGHT: 500,
        constructor: function(t) {
            this.welcomeStep = new SYNO.SDS.EnforceOTPWizard.WelcomeStep({
                itemId: "welcome",
                nextId: "qrcode"
            }), this.qrcodeStep = new SYNO.SDS.EnforceOTPWizard.QRcodeStep({
                itemId: "qrcode",
                nextId: "authenticate"
            }), this.authStep = new SYNO.SDS.EnforceOTPWizard.AuthStep({
                itemId: "authenticate",
                nextId: "finish",
                isAdminGroup: t.isAdminGroup
            }), this.finishStep = new SYNO.SDS.EnforceOTPWizard.FinishStep({
                itemId: "finish",
                isLDAP: t.isLDAP,
                nextId: null
            });
            var e = [this.welcomeStep, this.qrcodeStep, this.authStep, this.finishStep];
            this.callParent([Ext.apply({
                title: _T("personal_settings", "otp_wizard_title"),
                showHelp: !1,
                width: 650,
                height: this.WIZRAD_HEIGHT,
                steps: e
            }, t)])
        },
        onOpen: function() {
            this.setActiveStep("welcome"), this.getButton("cancel").hide(), this.callParent(arguments)
        },
        getEncryptedParams: function(t) {
            t = Ext.apply({
                username: this.username,
                passwd: this.passwd
            }, t);
            var e = SYNO.Encryption.EncryptParam(t);
            return e.client_time = Math.floor((new Date).getTime() / 1e3), e
        },
        close: function() {
            this.finishStep.form.clearInvalid(), this.setStatusBusy({
                text: _T("common", "loading")
            }), this.gotoDesktop()
        },
        gotoDesktop: function() {
            SYNO.SDS.initData()
        },
        markInvalid: function(t, e) {
            t.markInvalid(), e && (this.getMsgBox().alert(this.title, e), this.getMsgBox().getDialog().addClass("enforce-wizard-err-message-dialog"))
        },
        displayError: function(t) {
            var e;
            e = t ? _T(t.section, t.key) : _T("error", "error_error_system"), this.getMsgBox().alert(this.title, e), this.getMsgBox().getDialog().addClass("enforce-wizard-err-message-dialog")
        },
        setNextStep: function(t, e) {
            0 > this.stepStack.indexOf(t) && this.stepStack.push(t), Ext.isString(e) && this.stepStack.push(e)
        }
    }), Ext.define("SYNO.SDS.EnforceOTPWizard.WelcomeStep", {
        extend: "SYNO.SDS.Wizard.WelcomeStep",
        constructor: function(t) {
            var e = Ext.apply({
                headline: _T("personal_settings", "otp_welcome_step_title"),
                description: _T("otp_enforcement", "welcome_step_desc"),
                disableNextInDemoMode: !0,
                keys: [{
                    key: [10, 13],
                    scope: this,
                    handler: this.getNext
                }]
            }, t);
            SYNO.SDS.EnforceOTPWizard.WelcomeStep.superclass.constructor.call(this, e)
        },
        getNext: function() {
            var t = this.owner.username;
            t = t.replace(/\\/g, "/");
            var e = this.owner.getEncryptedParams({
                action: "getQRcodePage",
                account: t + "@" + _S("hostname")
            });
            return this.owner.setStatusBusy({
                text: _T("common", "saving")
            }), this.sendWebAPI({
                api: "SYNO.API.OTP",
                version: 1,
                method: "setup",
                params: e,
                scope: this,
                callback: function(t, e, i) {
                    this.owner.clearStatusBusy(), t && e || this.owner.displayError();
                    var s = e;
                    s && !0 === s.success ? (s.errno && this.owner.getMsgBox().alert(this.title, _T(s.errno.section, s.errno.key)), this.owner.secretKey = s.key, this.owner.QRcodeImg = s.img, this.owner.qrcodeStep.load(), this.owner.goNext(this.nextId)) : this.owner.displayError(s ? s.errno : null)
                }
            }), !1
        }
    }), Ext.define("SYNO.SDS.EnforceOTPWizard.QRcodeStep", {
        extend: "SYNO.ux.FormPanel",
        constructor: function(t) {
            var e = Ext.apply({
                headline: _T("personal_settings", "otp_qrcode_step_title"),
                items: [{
                    xtype: "syno_displayfield",
                    value: String.format(_T("personal_settings", "otp_install_app_desc"), _T("personal_settings", "otp_support_apps_link"))
                }, {
                    xtype: "syno_displayfield",
                    htmlEncode: !1,
                    value: String.format(_T("personal_settings", "otp_scan_qrcode_desc"), '(<a class="pathlink">' + _T("personal_settings", "otp_enter_manually_link") + "</a>)"),
                    listeners: {
                        render: function(t) {
                            var e = t.el.first("a.pathlink");
                            e && this.mon(e, "click", this.launchEditDialog, this)
                        },
                        scope: this,
                        single: !0,
                        buffer: 80
                    }
                }, {
                    html: '<img id = "qrcode_img" src="" width="120" height="120" />',
                    border: !1,
                    style: "text-align: center;"
                }],
                keys: [{
                    key: [10, 13],
                    scope: this,
                    handler: this.getNext
                }]
            }, t);
            SYNO.SDS.EnforceOTPWizard.QRcodeStep.superclass.constructor.call(this, e)
        },
        load: function() {
            Ext.get("qrcode_img").dom.src = "data:image/png;base64," + this.owner.QRcodeImg
        },
        getNext: function() {
            return this.owner.authStep.load(), this.nextId
        },
        launchEditDialog: function() {
            new SYNO.SDS.EnforceOTPWizard.QRcodeStep.EditDialog({
                owner: this.owner
            }).show()
        }
    }), Ext.define("SYNO.SDS.EnforceOTPWizard.QRcodeStep.EditDialog", {
        extend: "SYNO.SDS.BaseWindow",
        constructor: function(t) {
            Ext.apply(this, t || {});
            var e = {
                owner: this.owner,
                id: "edit-otp-dialog",
                width: 430,
                height: 220,
                minWidth: 430,
                minHeight: 220,
                shadow: !0,
                collapsible: !1,
                minimizable: !1,
                maximizable: !1,
                draggable: !1,
                title: _T("personal_settings", "otp_wizard_title"),
                layout: "fit",
                trackResetOnLoad: !0,
                forceSelection: !0,
                waitMsgTarget: !0,
                border: !1,
                items: this.panel = this.initPanel(),
                buttons: [{
                    xtype: "syno_button",
                    btnStyle: "blue",
                    text: _T("common", "apply"),
                    scope: this,
                    handler: this.onApply
                }, {
                    xtype: "syno_button",
                    btnStyle: "gray",
                    text: _T("common", "cancel"),
                    scope: this,
                    handler: this.close
                }],
                keys: [{
                    key: [10, 13],
                    scope: this,
                    handler: this.onApply
                }]
            };
            SYNO.SDS.EnforceOTPWizard.QRcodeStep.EditDialog.superclass.constructor.call(this, e)
        },
        initPanel: function() {
            var t = this.owner.username;
            t = t.replace(/\\/g, "/");
            var e = {
                itemId: "otp_edit_panel",
                border: !1,
                items: [{
                    xtype: "syno_displayfield",
                    value: _T("personal_settings", "otp_edit_desc")
                }, {
                    xtype: "syno_textfield",
                    fieldLabel: _T("personal_settings", "otp_account_name"),
                    name: "account_name",
                    labelWidth: 150,
                    value: t + "@" + _S("hostname"),
                    allowBlank: !1
                }, {
                    xtype: "syno_displayfield",
                    labelWidth: 150,
                    hideLabel: !1,
                    fieldLabel: _T("personal_settings", "otp_secret_key"),
                    name: "edit_secret_key",
                    value: this.owner.secretKey
                }],
                keys: [{
                    key: [10, 13],
                    scope: this,
                    handler: this.getNext
                }]
            };
            return new Ext.form.FormPanel(e)
        },
        getForm: function() {
            return this.panel.form
        },
        onApply: function() {
            if (!this.getForm().findField("account_name").isValid()) return !1;
            var t = this.getForm().findField("account_name").getValue();
            t = t.replace(/\\/g, "/");
            var e = this.owner.getEncryptedParams({
                action: "editAccountName",
                secretKey: this.getForm().findField("edit_secret_key").getValue(),
                account: t
            });
            this.sendWebAPI({
                api: "SYNO.API.OTP",
                version: 1,
                method: "setup",
                params: e,
                scope: this,
                callback: function(t, e, i) {
                    t && e || this.owner.displayError();
                    var s = e;
                    s && !0 === s.success ? (this.owner.QRcodeImg = s.img, this.owner.secretKey = s.key, this.owner.qrcodeStep.load(), this.close()) : this.owner.displayError(s ? s.errno : null)
                }
            })
        }
    }), Ext.define("SYNO.SDS.EnforceOTPWizard.AuthStep", {
        extend: "SYNO.ux.FormPanel",
        constructor: function(t) {
            var e = Ext.apply({
                headline: _T("personal_settings", "otp_auth_step_title"),
                items: [{
                    xtype: "syno_displayfield",
                    value: _T("personal_settings", "otp_auth_step_desc")
                }, {
                    xtype: "syno_displayfield",
                    value: ""
                }, {
                    xtype: "syno_textfield",
                    name: "OTP_auth",
                    width: 200,
                    labelWidth: 230,
                    fieldLabel: _T("personal_settings", "otp_auth_field"),
                    emptyText: _T("personal_settings", "otp_auth_field"),
                    maxLength: 6,
                    regex: new RegExp("[0-9]{6}"),
                    regexText: _T("personal_settings", "otp_err_auth_code"),
                    allowBlank: !1
                }],
                keys: [{
                    key: [10, 13],
                    scope: this,
                    handler: this.getNext
                }]
            }, t);
            SYNO.SDS.EnforceOTPWizard.AuthStep.superclass.constructor.call(this, e)
        },
        load: function() {
            this.getForm().findField("OTP_auth").reset()
        },
        getNext: function() {
            if (!this.getForm().findField("OTP_auth").isValid()) return !1;
            var t = this.form.findField("OTP_auth").getValue(),
                e = this.owner.getEncryptedParams({
                    action: "authOTP",
                    code: t
                });
            return this.owner.setStatusBusy({
                text: _T("common", "saving")
            }), this.sendWebAPI({
                api: "SYNO.API.OTP",
                version: 1,
                method: "setup",
                params: e,
                scope: this,
                callback: function(t, e, i) {
                    this.owner.clearStatusBusy(), t && e || this.owner.displayError();
                    var s = e;
                    s && !0 === s.success ? !0 === s.auth_ok ? (Ext.isEmpty(SYNO.SDS.Session) && (SYNO.SDS.Session = {}), Ext.isEmpty(s.SynoToken) || (SYNO.SDS.Session.SynoToken = encodeURIComponent(s.SynoToken)), s.mail && this.owner.finishStep.setMail(s.mail), this.owner.goNext(this.nextId), this.owner.getButton("back").hide(), this.owner.getButton("next").setText(_T("common", "ok")), this.owner.isLDAP || (this.owner.getButton("cancel").setText(_T("common", "skip")), this.owner.getButton("cancel").show())) : this.owner.displayError(s.errno) : this.owner.displayError()
                }
            }), !1
        }
    }), Ext.define("SYNO.SDS.EnforceOTPWizard.FinishStep", {
        extend: "SYNO.ux.FormPanel",
        constructor: function(t) {
            var e = t.isLDAP ? _T("otp_enforcement", "finish_step_desc_ldap") : _T("otp_enforcement", "finish_step_desc"),
                i = Ext.apply({
                    headline: _T("personal_settings", "otp_finish_step_title"),
                    trackResetOnLoad: !0,
                    items: [{
                        xtype: "syno_displayfield",
                        htmlEncode: !1,
                        value: e
                    }, {
                        xtype: "syno_textfield",
                        fieldLabel: _T("user", "user_email"),
                        readOnly: t.isLDAP,
                        disabled: t.isLDAP,
                        name: "mail",
                        maxlength: 512,
                        vtype: "email",
                        labelWidth: 150
                    }],
                    keys: [{
                        key: [10, 13],
                        scope: this,
                        handler: this.getNext
                    }]
                }, t);
            SYNO.SDS.EnforceOTPWizard.FinishStep.superclass.constructor.call(this, i), this.mailField = this.form.findField("mail")
        },
        setMail: function(t) {
            this.form.setValues({
                mail: t
            })
        },
        onSaveMail: function(t) {
            var e = this.owner.getEncryptedParams({
                action: "saveMail",
                mail: t
            });
            this.owner.setStatusBusy({
                text: _T("common", "loading")
            }), this.sendWebAPI({
                api: "SYNO.API.OTP",
                version: 1,
                method: "setup",
                params: e,
                scope: this,
                callback: function(t, e, i) {
                    if (!t || !e) return this.owner.clearStatusBusy(), this.owner.displayError(), !1;
                    if (!e || !0 !== e.success) return this.owner.clearStatusBusy(), this.owner.displayError(), !1;
                    this.owner.gotoDesktop()
                }
            })
        },
        getNext: function() {
            var t = this.mailField.getValue();
            return this.owner.isLDAP ? this.owner.gotoDesktop() : "" === t ? this.owner.markInvalid(this.mailField, _T("personal_settings", "otp_err_email_required")) : this.mailField.isValid() ? this.mailField.isDirty() ? this.onSaveMail(t) : this.owner.gotoDesktop() : this.owner.markInvalid(this.mailField, _T("common", "error_bademail")), !1
        }
    }), Ext.define("SYNO.SDS.CustomizeLogo", {
        extend: "Ext.Container",
        constructor: function(t) {
            Ext.apply(this, t);
            var e = {
                width: t.width,
                height: t.height,
                cls: "sds-login-cuslogo-wrapper",
                items: [{
                    xtype: "box",
                    id: "sds-login-cuslogo-img",
                    autoEl: {
                        tag: "img",
                        draggable: !1,
                        src: Ext.BLANK_IMAGE_URL
                    },
                    listeners: {
                        scope: this,
                        afterrender: function() {
                            this.mon(Ext.get("sds-login-cuslogo-img"), "load", this.initImg, this), Ext.getDom("sds-login-cuslogo-img").src = this.logo_path
                        }
                    }
                }]
            };
            SYNO.SDS.CustomizeLogo.superclass.constructor.call(this, e)
        },
        resize: function() {
            this.adjustImgPos()
        },
        getNatural: function(t) {
            var e = new Image,
                i = t.dom;
            return Ext.isIE8 ? (e.src = i.src, {
                width: e.width,
                height: e.height
            }) : Ext.isEmpty(i.naturalWidth) ? this.getSize() : {
                width: i.naturalWidth,
                height: i.naturalHeight
            }
        },
        initImg: function() {
            var t = Ext.fly("sds-login-cuslogo-img");
            this.imgSize = this.getNatural(t), this.adjustImgPos()
        },
        adjustImgPos: function() {
            if (this.imgSize) {
                var t = Ext.fly("sds-login-cuslogo-img"),
                    e = this.getWidth(),
                    i = this.getHeight(),
                    s = this.imgSize.width / e,
                    n = this.imgSize.height / i;
                s > 1 || n > 1 ? s > n ? t.setSize({
                    width: e,
                    height: "auto"
                }) : t.setSize({
                    width: "auto",
                    height: i
                }) : t.setSize({
                    width: "auto",
                    height: "auto"
                }), "left" === this.logo_pos ? t.alignTo(this.el, "l-l") : "right" === this.logo_pos ? t.alignTo(this.el, "r-r") : t.alignTo(this.el, "c-c")
            }
        }
    }), Ext.define("SYNO.SDS.WelcomeInfo", {
        extend: "Ext.Container",
        constructor: function(t) {
            Ext.apply(this, t);
            var e = [];
            this.logo_enable && e.push(this.createLogo()), this.hasWelComeMsg() && e.push(this.createWelComeMsg());
            var i = {
                cls: "sds-login-welcome-info",
                items: e
            };
            this.callParent([i])
        },
        createLogo: function() {
            return this.logo = new SYNO.SDS.CustomizeLogo({
                width: 304,
                height: 140,
                logo_path: this.logo_path
            }), this.logo
        },
        hasWelComeMsg: function() {
            var t = "" !== this.login_welcome_title,
                e = "" !== this.login_welcome_msg;
            return t || e
        },
        createWelComeMsg: function() {
            var t = [];
            return this.login_welcome_title && "" !== this.login_welcome_title && (this.login_welcome_title = this.login_welcome_title.replace(/&nbsp;/g, " "), t.push(this.createTitle())), this.login_welcome_msg && "" !== this.login_welcome_msg && (this.login_welcome_msg = this.login_welcome_msg.replace(/&nbsp;/g, " "), t.push(this.createMsg())), this.msgWrapper = new Ext.Container({
                cls: "sds-login-welcome-info-wrapper",
                items: t
            }), this.msgWrapper
        },
        createTitle: function() {
            return this.title = new Ext.Container({
                cls: "sds-login-welcome-info-container",
                items: [{
                    xtype: "box",
                    autoEl: {
                        tag: "div",
                        cls: "sds-login-welcome-info-title",
                        html: this.login_welcome_title,
                        "ext:qtip": Ext.util.Format.htmlEncode(this.login_welcome_title)
                    }
                }]
            }), this.title
        },
        createMsg: function() {
            return this.msg = new Ext.Container({
                cls: "sds-login-welcome-info-container",
                items: [{
                    xtype: "box",
                    autoEl: {
                        tag: "div",
                        cls: "sds-login-welcome-info-msg",
                        html: this.login_welcome_msg,
                        "ext:qtip": Ext.util.Format.htmlEncode(this.login_welcome_msg)
                    }
                }]
            }), this.msg
        },
        resize: function() {
            if (this.msgWrapper) {
                var t = this.msgWrapper.getEl(),
                    e = Ext.lib.Dom.getViewHeight() - t.getTop() - 20 - 26;
                t.setStyle("max-height", e + "px")
            }
        }
    }), Ext.define("SYNO.SDS.WidgetWindow", {
        extend: "SYNO.SDS.BaseWindow",
        widgetCls: "sds-widget-window",
        widgetOverHeaderCls: "sds-widget-over",
        headerTextPadding: 34,
        initialized: !1,
        constructor: function(t) {
            (t = t || {}).shadow = !1, t = Ext.applyIf(t, {
                constrain: !0,
                boxMaxHeight: 205,
                boxMinHeight: 121,
                boxMaxWidth: 320,
                maximized: !0,
                maximizable: !1,
                minimizable: !1,
                resizable: !1
            }), this.callParent([t])
        },
        fillPadding: Ext.emptyFn,
        initDraggable: function() {
            this.dd = new Ext.Panel.DD(this, {
                ddGroup: "WidgetReorderAndShortCut",
                validateTarget: function(t, e, i) {
                    return !0
                },
                endDrag: function(t) {
                    this.proxy.hide(), this.panel.saveState(), this.panel.el.setStyle({
                        visibility: "inherit"
                    })
                }
            })
        },
        init: function() {
            var t = this,
                e = t.widget;
            t.initialized || (e && e.toggleButtonCls && (t.taskButton = SYNO.SDS.SystemTray.addButton(e.toggleButtonCls, this), e.taskButton = t.taskButton, t.setMiniWidgetTaskButton(), t.addManagedComponent(t.taskButton)), t.initialized = !0)
        },
        setMiniWidgetTaskButton: function() {
            var t = this;
            Ext.isFunction(t.taskButton.setIcon) && Ext.isFunction(t.taskButton.setTooltip) && (t.taskButton.mon(t, "titlechange", function(e, i) {
                t.taskButton.setTooltip(i)
            }, t), t.taskButton.setIcon(t.iconURL), t.taskButton.setTooltip(t.title))
        },
        onOpen: function(t) {
            var e = this;
            e.init(), e.minimized ? (e.show(), e.hide(), e.el.setStyle("display", "none"), e.taskButton && e.taskButton.show()) : (e.hidden = !1, e.taskButton && e.taskButton.hide()), e.setPinStatus(e.pinned)
        },
        onRender: function(t, e) {
            var i = this;
            i.callParent(arguments), i.el.addClass(this.widgetCls), i.header[i.onlyView ? "addClass" : "addClassOnHover"](i.widgetOverHeaderCls)
        },
        initTools: function() {
            var t = this;
            t.addable && t.addTool({
                id: "add",
                qtip: _T("widget", "add_widget_to_desktop"),
                handler: t.addWidget.createDelegate(this, [])
            }), t.pinable && t.addTool({
                id: "pin",
                handler: t.onPin.createDelegate(this, [])
            }), t.callParent(arguments)
        },
        setAddToolDisabled: function(t) {
            this.addable && (this.tools.add.setVisible(!t), this.tools.add[t ? "addClass" : "removeClass"]("x-tool-disabled"))
        },
        setPinToolToggled: function(t) {
            this.pinable && this.tools.pin[t ? "addClass" : "removeClass"]("x-tool-toggled")
        },
        isAlwaysOnTop: function() {
            return this.pinned
        },
        setPinStatus: function(t) {
            this[!0 === t ? "pin" : "unpin"]()
        },
        onPin: function() {
            this[!0 === this.pinned ? "unpin" : "pin"]()
        },
        pin: function() {
            this.setPinned(!0)
        },
        unpin: function() {
            this.setPinned(!1)
        },
        setPinned: function(t) {
            this.pinned = t, this.setPinToolToggled(t), this.manager.orderWindows()
        },
        addWidget: function() {
            this.fireEvent("addWidget", [this])
        },
        createGhost: function(t, e, i) {
            return t += " " + this.widgetCls, this.callParent([t, e, i])
        },
        setIcon: function(t) {
            var e = this,
                i = e.widget,
                s = i.widgetParams;
            e.callParent(arguments), e.iconURL = t, e.taskButton && e.taskButton.setIcon && e.taskButton.setIcon(t), e.icon = e.header.createChild({
                cls: "icon-click"
            }), e.mon(e.icon, "mouseenter", function(t, e) {
                Ext.isFunction(i.onClickTitle) || SYNO.SDS.JSLoad(s.appInstance, function() {})
            }), e.mon(e.icon, "click", function(t, e) {
                if (SYNO.SDS.DesktopMgr.show(SYNO.SDS.Desktop), Ext.isFunction(i.onClickTitle)) i.onClickTitle();
                else {
                    var n = s.launchParam ? Ext.decode(s.launchParam) : void 0;
                    SYNO.SDS.AppLaunch(s.appInstance, n)
                }
            }, e)
        },
        onMinimize: function() {
            var t = this;
            t.minimizable && t.taskButton ? (t.taskButton.show(), t.el.setVisibilityMode(Ext.Element.DISPLAY), t.hide(Ext.isIE9m && !Ext.isIE9 ? void 0 : t.taskButton.el)) : t.close(), t.callParent(arguments)
        },
        maximize: function() {
            return this.maximized || (this.expand(!1), this.maximizable && (this.tools.maximize.hide(), this.tools.restore.show()), this.maximized = !0, this.collapsible && this.tools.toggle.hide(), this.el.addClass("x-window-maximized"), this.container.addClass("x-window-maximized-ct"), this.fitContainer(), this.fireEvent("maximize", this)), this
        },
        fitContainer: function() {
            this.setLargeSize()
        },
        setLargeSize: function() {
            var t = this;
            t.getEl().removeClass("sds-widget-window-medium"), t.setSize(320, 205), t.hidden || t.doExpand(), t.mediumSize = !1
        },
        afterRender: function() {
            this.callParent(arguments), this.maximized || this.setMediumSize()
        },
        setMediumSize: function() {
            this.doCollapse(), this.getEl().addClass("sds-widget-window-medium"), this.setSize(320, 121), this.mediumSize = !0
        },
        doCollapse: function() {
            var t = this.widget;
            t && t.doCollapse && t.doCollapse()
        },
        doExpand: function() {
            var t = this.widget;
            t && t.doCollapse && t.doExpand()
        },
        restore: function() {
            if (this.maximized) {
                var t = this.tools;
                this.el.removeClass("x-window-maximized"), t.restore && t.restore.hide(), t.maximize && t.maximize.show(), this.maximized = !1, this.dd && this.dd.unlock(), this.collapsible && t.toggle && t.toggle.show(), this.container.removeClass("x-window-maximized-ct"), this.setMediumSize(), this.doConstrain(), this.fireEvent("restore", this)
            }
            return this
        },
        getSizeAndPosition: function() {
            var t = this,
                e = {};
            return (t.maximized || t.hidden || t.mediumSize) && (t.draggable && t.restorePos ? (e.x = t.restorePos[0], e.y = t.restorePos[1], e.width = t.getWidth(), e.height = t.getHeight()) : (e.x = t.x, e.y = t.y)), e
        },
        getStateParam: function() {
            var t = this,
                e = {};
            return e.widgetClassName = t.widgetClassName, (t.maximized || t.hidden || t.mediumSize || t.pinned) && (e.maximized = t.maximized, e.minimized = t.hidden, e.mediumSize = t.mediumSize, e.pinned = t.pinned), t.widget && t.widget.getStateParam && (e.widgetParams = t.widget.getStateParam()), Ext.apply(e, this.getSizeAndPosition()), e
        },
        destroy: function() {
            Ext.destroy(this.taskButton), this.callParent(arguments)
        },
        onActivate: Ext.emptyFn,
        onDeactivate: Ext.emptyFn
    });
