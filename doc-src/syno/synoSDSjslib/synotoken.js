/* Copyright (c) 2020 Synology Inc. All rights reserved. */

window.SYNO = window.SYNO || {}, window.SYNO.SDS = window.SYNO.SDS || {}, window.SYNO.SDS.Session = window.SYNO.SDS.Session || {}, window._S = window._S || function(n) {
    return SYNO.SDS.Session[n]
}, SYNO.SDS.Session.SynoToken = "{SYNOTOKEN}";
var _urlAppend = Ext.urlAppend;
Ext.urlAppend = function(n, e) {
    var o = Ext.urlDecode(e);
    return -1 !== n.indexOf("SynoToken") || Ext.isEmpty(_S("SynoToken")) || (o.SynoToken = _S("SynoToken")), _urlAppend(n, Ext.urlEncode(o))
}, Ext.Ajax.on("beforerequest", function(n, e) {
    Ext.isEmpty(_S("SynoToken")) || (Ext.isEmpty(e.headers) && (e.headers = {}), e.headers["X-SYNO-TOKEN"] = _S("SynoToken"))
}), Ext.util.Observable.observeClass(Ext.form.BasicForm), Ext.form.BasicForm.on("beforeaction", function(n, e) {
    n.url && (n.url = Ext.urlAppend(n.url))
}), Ext.util.Observable.observeClass(Ext.data.Connection), Ext.data.Connection.on("beforerequest", function(n, e) {
    Ext.isEmpty(_S("SynoToken")) || (Ext.isEmpty(e.headers) && (e.headers = {}), e.headers["X-SYNO-TOKEN"] = _S("SynoToken"))
});