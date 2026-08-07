(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))n(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const u of i.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&n(u)}).observe(document,{childList:!0,subtree:!0});function a(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(l){if(l.ep)return;l.ep=!0;const i=a(l);fetch(l.href,i)}})();function Em(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var bf={exports:{}},B={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rc=Symbol.for("react.transitional.element"),zm=Symbol.for("react.portal"),Mm=Symbol.for("react.fragment"),Tm=Symbol.for("react.strict_mode"),Am=Symbol.for("react.profiler"),wm=Symbol.for("react.consumer"),Om=Symbol.for("react.context"),Dm=Symbol.for("react.forward_ref"),Nm=Symbol.for("react.suspense"),Bm=Symbol.for("react.memo"),xf=Symbol.for("react.lazy"),_m=Symbol.for("react.activity"),Vo=Symbol.iterator;function Cm(t){return t===null||typeof t!="object"?null:(t=Vo&&t[Vo]||t["@@iterator"],typeof t=="function"?t:null)}var Sf={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ef=Object.assign,zf={};function pn(t,e,a){this.props=t,this.context=e,this.refs=zf,this.updater=a||Sf}pn.prototype.isReactComponent={};pn.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};pn.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Mf(){}Mf.prototype=pn.prototype;function Gc(t,e,a){this.props=t,this.context=e,this.refs=zf,this.updater=a||Sf}var Yc=Gc.prototype=new Mf;Yc.constructor=Gc;Ef(Yc,pn.prototype);Yc.isPureReactComponent=!0;var ko=Array.isArray;function Xu(){}var P={H:null,A:null,T:null,S:null},Tf=Object.prototype.hasOwnProperty;function jc(t,e,a){var n=a.ref;return{$$typeof:Rc,type:t,key:e,ref:n!==void 0?n:null,props:a}}function Um(t,e){return jc(t.type,e,t.props)}function Xc(t){return typeof t=="object"&&t!==null&&t.$$typeof===Rc}function Hm(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var Zo=/\/+/g;function nu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Hm(""+t.key):e.toString(36)}function qm(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Xu,Xu):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function qa(t,e,a,n,l){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var u=!1;if(t===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(t.$$typeof){case Rc:case zm:u=!0;break;case xf:return u=t._init,qa(u(t._payload),e,a,n,l)}}if(u)return l=l(t),u=n===""?"."+nu(t,0):n,ko(l)?(a="",u!=null&&(a=u.replace(Zo,"$&/")+"/"),qa(l,e,a,"",function(s){return s})):l!=null&&(Xc(l)&&(l=Um(l,a+(l.key==null||t&&t.key===l.key?"":(""+l.key).replace(Zo,"$&/")+"/")+u)),e.push(l)),1;u=0;var c=n===""?".":n+":";if(ko(t))for(var o=0;o<t.length;o++)n=t[o],i=c+nu(n,o),u+=qa(n,e,a,i,l);else if(o=Cm(t),typeof o=="function")for(t=o.call(t),o=0;!(n=t.next()).done;)n=n.value,i=c+nu(n,o++),u+=qa(n,e,a,i,l);else if(i==="object"){if(typeof t.then=="function")return qa(qm(t),e,a,n,l);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return u}function Ol(t,e,a){if(t==null)return t;var n=[],l=0;return qa(t,n,"","",function(i){return e.call(a,i,l++)}),n}function Lm(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Ko=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Rm={map:Ol,forEach:function(t,e,a){Ol(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return Ol(t,function(){e++}),e},toArray:function(t){return Ol(t,function(e){return e})||[]},only:function(t){if(!Xc(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};B.Activity=_m;B.Children=Rm;B.Component=pn;B.Fragment=Mm;B.Profiler=Am;B.PureComponent=Gc;B.StrictMode=Tm;B.Suspense=Nm;B.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P;B.__COMPILER_RUNTIME={__proto__:null,c:function(t){return P.H.useMemoCache(t)}};B.cache=function(t){return function(){return t.apply(null,arguments)}};B.cacheSignal=function(){return null};B.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=Ef({},t.props),l=t.key;if(e!=null)for(i in e.key!==void 0&&(l=""+e.key),e)!Tf.call(e,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&e.ref===void 0||(n[i]=e[i]);var i=arguments.length-2;if(i===1)n.children=a;else if(1<i){for(var u=Array(i),c=0;c<i;c++)u[c]=arguments[c+2];n.children=u}return jc(t.type,l,n)};B.createContext=function(t){return t={$$typeof:Om,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:wm,_context:t},t};B.createElement=function(t,e,a){var n,l={},i=null;if(e!=null)for(n in e.key!==void 0&&(i=""+e.key),e)Tf.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(l[n]=e[n]);var u=arguments.length-2;if(u===1)l.children=a;else if(1<u){for(var c=Array(u),o=0;o<u;o++)c[o]=arguments[o+2];l.children=c}if(t&&t.defaultProps)for(n in u=t.defaultProps,u)l[n]===void 0&&(l[n]=u[n]);return jc(t,i,l)};B.createRef=function(){return{current:null}};B.forwardRef=function(t){return{$$typeof:Dm,render:t}};B.isValidElement=Xc;B.lazy=function(t){return{$$typeof:xf,_payload:{_status:-1,_result:t},_init:Lm}};B.memo=function(t,e){return{$$typeof:Bm,type:t,compare:e===void 0?null:e}};B.startTransition=function(t){var e=P.T,a={};P.T=a;try{var n=t(),l=P.S;l!==null&&l(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Xu,Ko)}catch(i){Ko(i)}finally{e!==null&&a.types!==null&&(e.types=a.types),P.T=e}};B.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()};B.use=function(t){return P.H.use(t)};B.useActionState=function(t,e,a){return P.H.useActionState(t,e,a)};B.useCallback=function(t,e){return P.H.useCallback(t,e)};B.useContext=function(t){return P.H.useContext(t)};B.useDebugValue=function(){};B.useDeferredValue=function(t,e){return P.H.useDeferredValue(t,e)};B.useEffect=function(t,e){return P.H.useEffect(t,e)};B.useEffectEvent=function(t){return P.H.useEffectEvent(t)};B.useId=function(){return P.H.useId()};B.useImperativeHandle=function(t,e,a){return P.H.useImperativeHandle(t,e,a)};B.useInsertionEffect=function(t,e){return P.H.useInsertionEffect(t,e)};B.useLayoutEffect=function(t,e){return P.H.useLayoutEffect(t,e)};B.useMemo=function(t,e){return P.H.useMemo(t,e)};B.useOptimistic=function(t,e){return P.H.useOptimistic(t,e)};B.useReducer=function(t,e,a){return P.H.useReducer(t,e,a)};B.useRef=function(t){return P.H.useRef(t)};B.useState=function(t){return P.H.useState(t)};B.useSyncExternalStore=function(t,e,a){return P.H.useSyncExternalStore(t,e,a)};B.useTransition=function(){return P.H.useTransition()};B.version="19.2.7";bf.exports=B;var Pn=bf.exports;const Cn=Em(Pn);var Af={exports:{}},Ui={},wf={exports:{}},Of={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(z,N){var O=z.length;z.push(N);t:for(;0<O;){var W=O-1>>>1,nt=z[W];if(0<l(nt,N))z[W]=N,z[O]=nt,O=W;else break t}}function a(z){return z.length===0?null:z[0]}function n(z){if(z.length===0)return null;var N=z[0],O=z.pop();if(O!==N){z[0]=O;t:for(var W=0,nt=z.length,ca=nt>>>1;W<ca;){var oa=2*(W+1)-1,Ba=z[oa],ce=oa+1,_a=z[ce];if(0>l(Ba,O))ce<nt&&0>l(_a,Ba)?(z[W]=_a,z[ce]=O,W=ce):(z[W]=Ba,z[oa]=O,W=oa);else if(ce<nt&&0>l(_a,O))z[W]=_a,z[ce]=O,W=ce;else break t}}return N}function l(z,N){var O=z.sortIndex-N.sortIndex;return O!==0?O:z.id-N.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var u=Date,c=u.now();t.unstable_now=function(){return u.now()-c}}var o=[],s=[],p=1,h=null,d=3,v=!1,S=!1,A=!1,Y=!1,f=typeof setTimeout=="function"?setTimeout:null,r=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;function g(z){for(var N=a(s);N!==null;){if(N.callback===null)n(s);else if(N.startTime<=z)n(s),N.sortIndex=N.expirationTime,e(o,N);else break;N=a(s)}}function T(z){if(A=!1,g(z),!S)if(a(o)!==null)S=!0,_||(_=!0,ue());else{var N=a(s);N!==null&&Na(T,N.startTime-z)}}var _=!1,E=-1,w=5,C=-1;function q(){return Y?!0:!(t.unstable_now()-C<w)}function ht(){if(Y=!1,_){var z=t.unstable_now();C=z;var N=!0;try{t:{S=!1,A&&(A=!1,r(E),E=-1),v=!0;var O=d;try{e:{for(g(z),h=a(o);h!==null&&!(h.expirationTime>z&&q());){var W=h.callback;if(typeof W=="function"){h.callback=null,d=h.priorityLevel;var nt=W(h.expirationTime<=z);if(z=t.unstable_now(),typeof nt=="function"){h.callback=nt,g(z),N=!0;break e}h===a(o)&&n(o),g(z)}else n(o);h=a(o)}if(h!==null)N=!0;else{var ca=a(s);ca!==null&&Na(T,ca.startTime-z),N=!1}}break t}finally{h=null,d=O,v=!1}N=void 0}}finally{N?ue():_=!1}}}var ue;if(typeof m=="function")ue=function(){m(ht)};else if(typeof MessageChannel<"u"){var Mn=new MessageChannel,Al=Mn.port2;Mn.port1.onmessage=ht,ue=function(){Al.postMessage(null)}}else ue=function(){f(ht,0)};function Na(z,N){E=f(function(){z(t.unstable_now())},N)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(z){z.callback=null},t.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<z?Math.floor(1e3/z):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_next=function(z){switch(d){case 1:case 2:case 3:var N=3;break;default:N=d}var O=d;d=N;try{return z()}finally{d=O}},t.unstable_requestPaint=function(){Y=!0},t.unstable_runWithPriority=function(z,N){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var O=d;d=z;try{return N()}finally{d=O}},t.unstable_scheduleCallback=function(z,N,O){var W=t.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?W+O:W):O=W,z){case 1:var nt=-1;break;case 2:nt=250;break;case 5:nt=1073741823;break;case 4:nt=1e4;break;default:nt=5e3}return nt=O+nt,z={id:p++,callback:N,priorityLevel:z,startTime:O,expirationTime:nt,sortIndex:-1},O>W?(z.sortIndex=O,e(s,z),a(o)===null&&z===a(s)&&(A?(r(E),E=-1):A=!0,Na(T,O-W))):(z.sortIndex=nt,e(o,z),S||v||(S=!0,_||(_=!0,ue()))),z},t.unstable_shouldYield=q,t.unstable_wrapCallback=function(z){var N=d;return function(){var O=d;d=N;try{return z.apply(this,arguments)}finally{d=O}}}})(Of);wf.exports=Of;var Gm=wf.exports,Df={exports:{}},At={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ym=Pn;function Nf(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ue(){}var Tt={d:{f:Ue,r:function(){throw Error(Nf(522))},D:Ue,C:Ue,L:Ue,m:Ue,X:Ue,S:Ue,M:Ue},p:0,findDOMNode:null},jm=Symbol.for("react.portal");function Xm(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:jm,key:n==null?null:""+n,children:t,containerInfo:e,implementation:a}}var Gn=Ym.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Hi(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}At.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Tt;At.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Nf(299));return Xm(t,e,null,a)};At.flushSync=function(t){var e=Gn.T,a=Tt.p;try{if(Gn.T=null,Tt.p=2,t)return t()}finally{Gn.T=e,Tt.p=a,Tt.d.f()}};At.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Tt.d.C(t,e))};At.prefetchDNS=function(t){typeof t=="string"&&Tt.d.D(t)};At.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=Hi(a,e.crossOrigin),l=typeof e.integrity=="string"?e.integrity:void 0,i=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?Tt.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:l,fetchPriority:i}):a==="script"&&Tt.d.X(t,{crossOrigin:n,integrity:l,fetchPriority:i,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};At.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=Hi(e.as,e.crossOrigin);Tt.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&Tt.d.M(t)};At.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=Hi(a,e.crossOrigin);Tt.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};At.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=Hi(e.as,e.crossOrigin);Tt.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else Tt.d.m(t)};At.requestFormReset=function(t){Tt.d.r(t)};At.unstable_batchedUpdates=function(t,e){return t(e)};At.useFormState=function(t,e,a){return Gn.H.useFormState(t,e,a)};At.useFormStatus=function(){return Gn.H.useHostTransitionStatus()};At.version="19.2.7";function Bf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Bf)}catch(t){console.error(t)}}Bf(),Df.exports=At;var Qm=Df.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vt=Gm,_f=Pn,Vm=Qm;function y(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Cf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function vl(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function Uf(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Hf(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Jo(t){if(vl(t)!==t)throw Error(y(188))}function km(t){var e=t.alternate;if(!e){if(e=vl(t),e===null)throw Error(y(188));return e!==t?null:t}for(var a=t,n=e;;){var l=a.return;if(l===null)break;var i=l.alternate;if(i===null){if(n=l.return,n!==null){a=n;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===a)return Jo(l),t;if(i===n)return Jo(l),e;i=i.sibling}throw Error(y(188))}if(a.return!==n.return)a=l,n=i;else{for(var u=!1,c=l.child;c;){if(c===a){u=!0,a=l,n=i;break}if(c===n){u=!0,n=l,a=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===a){u=!0,a=i,n=l;break}if(c===n){u=!0,n=i,a=l;break}c=c.sibling}if(!u)throw Error(y(189))}}if(a.alternate!==n)throw Error(y(190))}if(a.tag!==3)throw Error(y(188));return a.stateNode.current===a?t:e}function qf(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=qf(t),e!==null)return e;t=t.sibling}return null}var tt=Object.assign,Zm=Symbol.for("react.element"),Dl=Symbol.for("react.transitional.element"),Un=Symbol.for("react.portal"),Ga=Symbol.for("react.fragment"),Lf=Symbol.for("react.strict_mode"),Qu=Symbol.for("react.profiler"),Rf=Symbol.for("react.consumer"),Ee=Symbol.for("react.context"),Qc=Symbol.for("react.forward_ref"),Vu=Symbol.for("react.suspense"),ku=Symbol.for("react.suspense_list"),Vc=Symbol.for("react.memo"),He=Symbol.for("react.lazy"),Zu=Symbol.for("react.activity"),Km=Symbol.for("react.memo_cache_sentinel"),$o=Symbol.iterator;function An(t){return t===null||typeof t!="object"?null:(t=$o&&t[$o]||t["@@iterator"],typeof t=="function"?t:null)}var Jm=Symbol.for("react.client.reference");function Ku(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Jm?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ga:return"Fragment";case Qu:return"Profiler";case Lf:return"StrictMode";case Vu:return"Suspense";case ku:return"SuspenseList";case Zu:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case Un:return"Portal";case Ee:return t.displayName||"Context";case Rf:return(t._context.displayName||"Context")+".Consumer";case Qc:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Vc:return e=t.displayName||null,e!==null?e:Ku(t.type)||"Memo";case He:e=t._payload,t=t._init;try{return Ku(t(e))}catch{}}return null}var Hn=Array.isArray,D=_f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=Vm.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ha={pending:!1,data:null,method:null,action:null},Ju=[],Ya=-1;function de(t){return{current:t}}function yt(t){0>Ya||(t.current=Ju[Ya],Ju[Ya]=null,Ya--)}function $(t,e){Ya++,Ju[Ya]=t.current,t.current=e}var se=de(null),tl=de(null),Ze=de(null),ii=de(null);function ui(t,e){switch($(Ze,e),$(tl,t),$(se,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?ef(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=ef(e),t=lm(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}yt(se),$(se,t)}function ln(){yt(se),yt(tl),yt(Ze)}function $u(t){t.memoizedState!==null&&$(ii,t);var e=se.current,a=lm(e,t.type);e!==a&&($(tl,t),$(se,a))}function ci(t){tl.current===t&&(yt(se),yt(tl)),ii.current===t&&(yt(ii),sl._currentValue=ha)}var lu,Wo;function sa(t){if(lu===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);lu=e&&e[1]||"",Wo=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+lu+t+Wo}var iu=!1;function uu(t,e){if(!t||iu)return"";iu=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(v){var d=v}Reflect.construct(t,[],h)}else{try{h.call()}catch(v){d=v}t.call(h.prototype)}}else{try{throw Error()}catch(v){d=v}(h=t())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(v){if(v&&d&&typeof v.stack=="string")return[v.stack,d.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var o=u.split(`
`),s=c.split(`
`);for(l=n=0;n<o.length&&!o[n].includes("DetermineComponentFrameRoot");)n++;for(;l<s.length&&!s[l].includes("DetermineComponentFrameRoot");)l++;if(n===o.length||l===s.length)for(n=o.length-1,l=s.length-1;1<=n&&0<=l&&o[n]!==s[l];)l--;for(;1<=n&&0<=l;n--,l--)if(o[n]!==s[l]){if(n!==1||l!==1)do if(n--,l--,0>l||o[n]!==s[l]){var p=`
`+o[n].replace(" at new "," at ");return t.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",t.displayName)),p}while(1<=n&&0<=l);break}}}finally{iu=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?sa(a):""}function $m(t,e){switch(t.tag){case 26:case 27:case 5:return sa(t.type);case 16:return sa("Lazy");case 13:return t.child!==e&&e!==null?sa("Suspense Fallback"):sa("Suspense");case 19:return sa("SuspenseList");case 0:case 15:return uu(t.type,!1);case 11:return uu(t.type.render,!1);case 1:return uu(t.type,!0);case 31:return sa("Activity");default:return""}}function Fo(t){try{var e="",a=null;do e+=$m(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Wu=Object.prototype.hasOwnProperty,kc=vt.unstable_scheduleCallback,cu=vt.unstable_cancelCallback,Wm=vt.unstable_shouldYield,Fm=vt.unstable_requestPaint,Gt=vt.unstable_now,Im=vt.unstable_getCurrentPriorityLevel,Gf=vt.unstable_ImmediatePriority,Yf=vt.unstable_UserBlockingPriority,oi=vt.unstable_NormalPriority,Pm=vt.unstable_LowPriority,jf=vt.unstable_IdlePriority,t0=vt.log,e0=vt.unstable_setDisableYieldValue,hl=null,Yt=null;function je(t){if(typeof t0=="function"&&e0(t),Yt&&typeof Yt.setStrictMode=="function")try{Yt.setStrictMode(hl,t)}catch{}}var jt=Math.clz32?Math.clz32:l0,a0=Math.log,n0=Math.LN2;function l0(t){return t>>>=0,t===0?32:31-(a0(t)/n0|0)|0}var Nl=256,Bl=262144,_l=4194304;function da(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function qi(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var l=0,i=t.suspendedLanes,u=t.pingedLanes;t=t.warmLanes;var c=n&134217727;return c!==0?(n=c&~i,n!==0?l=da(n):(u&=c,u!==0?l=da(u):a||(a=c&~t,a!==0&&(l=da(a))))):(c=n&~i,c!==0?l=da(c):u!==0?l=da(u):a||(a=n&~t,a!==0&&(l=da(a)))),l===0?0:e!==0&&e!==l&&!(e&i)&&(i=l&-l,a=e&-e,i>=a||i===32&&(a&4194048)!==0)?e:l}function pl(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function i0(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xf(){var t=_l;return _l<<=1,!(_l&62914560)&&(_l=4194304),t}function ou(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function gl(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function u0(t,e,a,n,l,i){var u=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var c=t.entanglements,o=t.expirationTimes,s=t.hiddenUpdates;for(a=u&~a;0<a;){var p=31-jt(a),h=1<<p;c[p]=0,o[p]=-1;var d=s[p];if(d!==null)for(s[p]=null,p=0;p<d.length;p++){var v=d[p];v!==null&&(v.lane&=-536870913)}a&=~h}n!==0&&Qf(t,n,0),i!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=i&~(u&~e))}function Qf(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-jt(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function Vf(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-jt(a),l=1<<n;l&e|t[n]&e&&(t[n]|=e),a&=~l}}function kf(t,e){var a=e&-e;return a=a&42?1:Zc(a),a&(t.suspendedLanes|e)?0:a}function Zc(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Kc(t){return t&=-t,2<t?8<t?t&134217727?32:268435456:8:2}function Zf(){var t=Q.p;return t!==0?t:(t=window.event,t===void 0?32:hm(t.type))}function Io(t,e){var a=Q.p;try{return Q.p=t,e()}finally{Q.p=a}}var ia=Math.random().toString(36).slice(2),xt="__reactFiber$"+ia,_t="__reactProps$"+ia,gn="__reactContainer$"+ia,Fu="__reactEvents$"+ia,c0="__reactListeners$"+ia,o0="__reactHandles$"+ia,Po="__reactResources$"+ia,yl="__reactMarker$"+ia;function Jc(t){delete t[xt],delete t[_t],delete t[Fu],delete t[c0],delete t[o0]}function ja(t){var e=t[xt];if(e)return e;for(var a=t.parentNode;a;){if(e=a[gn]||a[xt]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=cf(t);t!==null;){if(a=t[xt])return a;t=cf(t)}return e}t=a,a=t.parentNode}return null}function yn(t){if(t=t[xt]||t[gn]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function qn(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(y(33))}function Fa(t){var e=t[Po];return e||(e=t[Po]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function gt(t){t[yl]=!0}var Kf=new Set,Jf={};function Ta(t,e){un(t,e),un(t+"Capture",e)}function un(t,e){for(Jf[t]=e,t=0;t<e.length;t++)Kf.add(e[t])}var r0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),tr={},er={};function f0(t){return Wu.call(er,t)?!0:Wu.call(tr,t)?!1:r0.test(t)?er[t]=!0:(tr[t]=!0,!1)}function Vl(t,e,a){if(f0(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function Cl(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function he(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+n)}}function Kt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function $f(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function s0(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(u){a=""+u,i.call(this,u)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Iu(t){if(!t._valueTracker){var e=$f(t)?"checked":"value";t._valueTracker=s0(t,e,""+t[e])}}function Wf(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=$f(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}function ri(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var d0=/[\n"\\]/g;function Wt(t){return t.replace(d0,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Pu(t,e,a,n,l,i,u,c){t.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?t.type=u:t.removeAttribute("type"),e!=null?u==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Kt(e)):t.value!==""+Kt(e)&&(t.value=""+Kt(e)):u!=="submit"&&u!=="reset"||t.removeAttribute("value"),e!=null?tc(t,u,Kt(e)):a!=null?tc(t,u,Kt(a)):n!=null&&t.removeAttribute("value"),l==null&&i!=null&&(t.defaultChecked=!!i),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.name=""+Kt(c):t.removeAttribute("name")}function Ff(t,e,a,n,l,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),e!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){Iu(t);return}a=a!=null?""+Kt(a):"",e=e!=null?""+Kt(e):a,c||e===t.value||(t.value=e),t.defaultValue=e}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=c?t.checked:!!n,t.defaultChecked=!!n,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.name=u),Iu(t)}function tc(t,e,a){e==="number"&&ri(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Ia(t,e,a,n){if(t=t.options,e){e={};for(var l=0;l<a.length;l++)e["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=e.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&n&&(t[a].defaultSelected=!0)}else{for(a=""+Kt(a),e=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,n&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function If(t,e,a){if(e!=null&&(e=""+Kt(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Kt(a):""}function Pf(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(y(92));if(Hn(n)){if(1<n.length)throw Error(y(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=Kt(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),Iu(t)}function cn(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var m0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ar(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||m0.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function ts(t,e,a){if(e!=null&&typeof e!="object")throw Error(y(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="");for(var l in e)n=e[l],e.hasOwnProperty(l)&&a[l]!==n&&ar(t,l,n)}else for(var i in e)e.hasOwnProperty(i)&&ar(t,i,e[i])}function $c(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var v0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),h0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function kl(t){return h0.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ze(){}var ec=null;function Wc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Xa=null,Pa=null;function nr(t){var e=yn(t);if(e&&(t=e.stateNode)){var a=t[_t]||null;t:switch(t=e.stateNode,e.type){case"input":if(Pu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Wt(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var l=n[_t]||null;if(!l)throw Error(y(90));Pu(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&Wf(n)}break t;case"textarea":If(t,a.value,a.defaultValue);break t;case"select":e=a.value,e!=null&&Ia(t,!!a.multiple,e,!1)}}}var ru=!1;function es(t,e,a){if(ru)return t(e,a);ru=!0;try{var n=t(e);return n}finally{if(ru=!1,(Xa!==null||Pa!==null)&&(Ji(),Xa&&(e=Xa,t=Pa,Pa=Xa=null,nr(e),t)))for(e=0;e<t.length;e++)nr(t[e])}}function el(t,e){var a=t.stateNode;if(a===null)return null;var n=a[_t]||null;if(n===null)return null;a=n[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(y(231,e,typeof a));return a}var Oe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ac=!1;if(Oe)try{var wn={};Object.defineProperty(wn,"passive",{get:function(){ac=!0}}),window.addEventListener("test",wn,wn),window.removeEventListener("test",wn,wn)}catch{ac=!1}var Xe=null,Fc=null,Zl=null;function as(){if(Zl)return Zl;var t,e=Fc,a=e.length,n,l="value"in Xe?Xe.value:Xe.textContent,i=l.length;for(t=0;t<a&&e[t]===l[t];t++);var u=a-t;for(n=1;n<=u&&e[a-n]===l[i-n];n++);return Zl=l.slice(t,1<n?1-n:void 0)}function Kl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ul(){return!0}function lr(){return!1}function Ct(t){function e(a,n,l,i,u){this._reactName=a,this._targetInst=l,this.type=n,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(a=t[c],this[c]=a?a(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ul:lr,this.isPropagationStopped=lr,this}return tt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ul)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ul)},persist:function(){},isPersistent:Ul}),e}var Aa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Li=Ct(Aa),bl=tt({},Aa,{view:0,detail:0}),p0=Ct(bl),fu,su,On,Ri=tt({},bl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ic,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==On&&(On&&t.type==="mousemove"?(fu=t.screenX-On.screenX,su=t.screenY-On.screenY):su=fu=0,On=t),fu)},movementY:function(t){return"movementY"in t?t.movementY:su}}),ir=Ct(Ri),g0=tt({},Ri,{dataTransfer:0}),y0=Ct(g0),b0=tt({},bl,{relatedTarget:0}),du=Ct(b0),x0=tt({},Aa,{animationName:0,elapsedTime:0,pseudoElement:0}),S0=Ct(x0),E0=tt({},Aa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),z0=Ct(E0),M0=tt({},Aa,{data:0}),ur=Ct(M0),T0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},A0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},w0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function O0(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=w0[t])?!!e[t]:!1}function Ic(){return O0}var D0=tt({},bl,{key:function(t){if(t.key){var e=T0[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Kl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?A0[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ic,charCode:function(t){return t.type==="keypress"?Kl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Kl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),N0=Ct(D0),B0=tt({},Ri,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cr=Ct(B0),_0=tt({},bl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ic}),C0=Ct(_0),U0=tt({},Aa,{propertyName:0,elapsedTime:0,pseudoElement:0}),H0=Ct(U0),q0=tt({},Ri,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),L0=Ct(q0),R0=tt({},Aa,{newState:0,oldState:0}),G0=Ct(R0),Y0=[9,13,27,32],Pc=Oe&&"CompositionEvent"in window,Yn=null;Oe&&"documentMode"in document&&(Yn=document.documentMode);var j0=Oe&&"TextEvent"in window&&!Yn,ns=Oe&&(!Pc||Yn&&8<Yn&&11>=Yn),or=" ",rr=!1;function ls(t,e){switch(t){case"keyup":return Y0.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function is(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Qa=!1;function X0(t,e){switch(t){case"compositionend":return is(e);case"keypress":return e.which!==32?null:(rr=!0,or);case"textInput":return t=e.data,t===or&&rr?null:t;default:return null}}function Q0(t,e){if(Qa)return t==="compositionend"||!Pc&&ls(t,e)?(t=as(),Zl=Fc=Xe=null,Qa=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ns&&e.locale!=="ko"?null:e.data;default:return null}}var V0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fr(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!V0[t.type]:e==="textarea"}function us(t,e,a,n){Xa?Pa?Pa.push(n):Pa=[n]:Xa=n,e=wi(e,"onChange"),0<e.length&&(a=new Li("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var jn=null,al=null;function k0(t){em(t,0)}function Gi(t){var e=qn(t);if(Wf(e))return t}function sr(t,e){if(t==="change")return e}var cs=!1;if(Oe){var mu;if(Oe){var vu="oninput"in document;if(!vu){var dr=document.createElement("div");dr.setAttribute("oninput","return;"),vu=typeof dr.oninput=="function"}mu=vu}else mu=!1;cs=mu&&(!document.documentMode||9<document.documentMode)}function mr(){jn&&(jn.detachEvent("onpropertychange",os),al=jn=null)}function os(t){if(t.propertyName==="value"&&Gi(al)){var e=[];us(e,al,t,Wc(t)),es(k0,e)}}function Z0(t,e,a){t==="focusin"?(mr(),jn=e,al=a,jn.attachEvent("onpropertychange",os)):t==="focusout"&&mr()}function K0(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Gi(al)}function J0(t,e){if(t==="click")return Gi(e)}function $0(t,e){if(t==="input"||t==="change")return Gi(e)}function W0(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Qt=typeof Object.is=="function"?Object.is:W0;function nl(t,e){if(Qt(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var l=a[n];if(!Wu.call(e,l)||!Qt(t[l],e[l]))return!1}return!0}function vr(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function hr(t,e){var a=vr(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=vr(a)}}function rs(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?rs(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function fs(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=ri(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=ri(t.document)}return e}function to(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var F0=Oe&&"documentMode"in document&&11>=document.documentMode,Va=null,nc=null,Xn=null,lc=!1;function pr(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lc||Va==null||Va!==ri(n)||(n=Va,"selectionStart"in n&&to(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Xn&&nl(Xn,n)||(Xn=n,n=wi(nc,"onSelect"),0<n.length&&(e=new Li("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=Va)))}function fa(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var ka={animationend:fa("Animation","AnimationEnd"),animationiteration:fa("Animation","AnimationIteration"),animationstart:fa("Animation","AnimationStart"),transitionrun:fa("Transition","TransitionRun"),transitionstart:fa("Transition","TransitionStart"),transitioncancel:fa("Transition","TransitionCancel"),transitionend:fa("Transition","TransitionEnd")},hu={},ss={};Oe&&(ss=document.createElement("div").style,"AnimationEvent"in window||(delete ka.animationend.animation,delete ka.animationiteration.animation,delete ka.animationstart.animation),"TransitionEvent"in window||delete ka.transitionend.transition);function wa(t){if(hu[t])return hu[t];if(!ka[t])return t;var e=ka[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in ss)return hu[t]=e[a];return t}var ds=wa("animationend"),ms=wa("animationiteration"),vs=wa("animationstart"),I0=wa("transitionrun"),P0=wa("transitionstart"),tv=wa("transitioncancel"),hs=wa("transitionend"),ps=new Map,ic="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ic.push("scrollEnd");function ie(t,e){ps.set(t,e),Ta(e,[t])}var fi=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Zt=[],Za=0,eo=0;function Yi(){for(var t=Za,e=eo=Za=0;e<t;){var a=Zt[e];Zt[e++]=null;var n=Zt[e];Zt[e++]=null;var l=Zt[e];Zt[e++]=null;var i=Zt[e];if(Zt[e++]=null,n!==null&&l!==null){var u=n.pending;u===null?l.next=l:(l.next=u.next,u.next=l),n.pending=l}i!==0&&gs(a,l,i)}}function ji(t,e,a,n){Zt[Za++]=t,Zt[Za++]=e,Zt[Za++]=a,Zt[Za++]=n,eo|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function ao(t,e,a,n){return ji(t,e,a,n),si(t)}function Oa(t,e){return ji(t,null,null,e),si(t)}function gs(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var l=!1,i=t.return;i!==null;)i.childLanes|=a,n=i.alternate,n!==null&&(n.childLanes|=a),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(l=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,l&&e!==null&&(l=31-jt(a),t=i.hiddenUpdates,n=t[l],n===null?t[l]=[e]:n.push(e),e.lane=a|536870912),i):null}function si(t){if(50<Fn)throw Fn=0,Ac=null,Error(y(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Ka={};function ev(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Lt(t,e,a,n){return new ev(t,e,a,n)}function no(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Te(t,e){var a=t.alternate;return a===null?(a=Lt(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function ys(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Jl(t,e,a,n,l,i){var u=0;if(n=t,typeof t=="function")no(t)&&(u=1);else if(typeof t=="string")u=uh(t,a,se.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case Zu:return t=Lt(31,a,e,l),t.elementType=Zu,t.lanes=i,t;case Ga:return pa(a.children,l,i,e);case Lf:u=8,l|=24;break;case Qu:return t=Lt(12,a,e,l|2),t.elementType=Qu,t.lanes=i,t;case Vu:return t=Lt(13,a,e,l),t.elementType=Vu,t.lanes=i,t;case ku:return t=Lt(19,a,e,l),t.elementType=ku,t.lanes=i,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Ee:u=10;break t;case Rf:u=9;break t;case Qc:u=11;break t;case Vc:u=14;break t;case He:u=16,n=null;break t}u=29,a=Error(y(130,t===null?"null":typeof t,"")),n=null}return e=Lt(u,a,e,l),e.elementType=t,e.type=n,e.lanes=i,e}function pa(t,e,a,n){return t=Lt(7,t,n,e),t.lanes=a,t}function pu(t,e,a){return t=Lt(6,t,null,e),t.lanes=a,t}function bs(t){var e=Lt(18,null,null,0);return e.stateNode=t,e}function gu(t,e,a){return e=Lt(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var gr=new WeakMap;function Ft(t,e){if(typeof t=="object"&&t!==null){var a=gr.get(t);return a!==void 0?a:(e={value:t,source:e,stack:Fo(e)},gr.set(t,e),e)}return{value:t,source:e,stack:Fo(e)}}var Ja=[],$a=0,di=null,ll=0,Jt=[],$t=0,ea=null,oe=1,re="";function xe(t,e){Ja[$a++]=ll,Ja[$a++]=di,di=t,ll=e}function xs(t,e,a){Jt[$t++]=oe,Jt[$t++]=re,Jt[$t++]=ea,ea=t;var n=oe;t=re;var l=32-jt(n)-1;n&=~(1<<l),a+=1;var i=32-jt(e)+l;if(30<i){var u=l-l%5;i=(n&(1<<u)-1).toString(32),n>>=u,l-=u,oe=1<<32-jt(e)+l|a<<l|n,re=i+t}else oe=1<<i|a<<l|n,re=t}function lo(t){t.return!==null&&(xe(t,1),xs(t,1,0))}function io(t){for(;t===di;)di=Ja[--$a],Ja[$a]=null,ll=Ja[--$a],Ja[$a]=null;for(;t===ea;)ea=Jt[--$t],Jt[$t]=null,re=Jt[--$t],Jt[$t]=null,oe=Jt[--$t],Jt[$t]=null}function Ss(t,e){Jt[$t++]=oe,Jt[$t++]=re,Jt[$t++]=ea,oe=e.id,re=e.overflow,ea=t}var St=null,I=null,j=!1,Ke=null,It=!1,uc=Error(y(519));function aa(t){var e=Error(y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw il(Ft(e,t)),uc}function yr(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[xt]=t,e[_t]=n,a){case"dialog":L("cancel",e),L("close",e);break;case"iframe":case"object":case"embed":L("load",e);break;case"video":case"audio":for(a=0;a<rl.length;a++)L(rl[a],e);break;case"source":L("error",e);break;case"img":case"image":case"link":L("error",e),L("load",e);break;case"details":L("toggle",e);break;case"input":L("invalid",e),Ff(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":L("invalid",e);break;case"textarea":L("invalid",e),Pf(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||nm(e.textContent,a)?(n.popover!=null&&(L("beforetoggle",e),L("toggle",e)),n.onScroll!=null&&L("scroll",e),n.onScrollEnd!=null&&L("scrollend",e),n.onClick!=null&&(e.onclick=ze),e=!0):e=!1,e||aa(t,!0)}function br(t){for(St=t.return;St;)switch(St.tag){case 5:case 31:case 13:It=!1;return;case 27:case 3:It=!0;return;default:St=St.return}}function Ua(t){if(t!==St)return!1;if(!j)return br(t),j=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Bc(t.type,t.memoizedProps)),a=!a),a&&I&&aa(t),br(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(y(317));I=uf(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(y(317));I=uf(t)}else e===27?(e=I,ua(t.type)?(t=Hc,Hc=null,I=t):I=e):I=St?te(t.stateNode.nextSibling):null;return!0}function xa(){I=St=null,j=!1}function yu(){var t=Ke;return t!==null&&(Nt===null?Nt=t:Nt.push.apply(Nt,t),Ke=null),t}function il(t){Ke===null?Ke=[t]:Ke.push(t)}var cc=de(null),Da=null,Me=null;function Le(t,e,a){$(cc,e._currentValue),e._currentValue=a}function Ae(t){t._currentValue=cc.current,yt(cc)}function oc(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function rc(t,e,a,n){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var i=l.dependencies;if(i!==null){var u=l.child;i=i.firstContext;t:for(;i!==null;){var c=i;i=l;for(var o=0;o<e.length;o++)if(c.context===e[o]){i.lanes|=a,c=i.alternate,c!==null&&(c.lanes|=a),oc(i.return,a,t),n||(u=null);break t}i=c.next}}else if(l.tag===18){if(u=l.return,u===null)throw Error(y(341));u.lanes|=a,i=u.alternate,i!==null&&(i.lanes|=a),oc(u,a,t),u=null}else u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===t){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}}function bn(t,e,a,n){t=null;for(var l=e,i=!1;l!==null;){if(!i){if(l.flags&524288)i=!0;else if(l.flags&262144)break}if(l.tag===10){var u=l.alternate;if(u===null)throw Error(y(387));if(u=u.memoizedProps,u!==null){var c=l.type;Qt(l.pendingProps.value,u.value)||(t!==null?t.push(c):t=[c])}}else if(l===ii.current){if(u=l.alternate,u===null)throw Error(y(387));u.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(sl):t=[sl])}l=l.return}t!==null&&rc(e,t,a,n),e.flags|=262144}function mi(t){for(t=t.firstContext;t!==null;){if(!Qt(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Sa(t){Da=t,Me=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Et(t){return Es(Da,t)}function Hl(t,e){return Da===null&&Sa(t),Es(t,e)}function Es(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},Me===null){if(t===null)throw Error(y(308));Me=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Me=Me.next=e;return a}var av=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},nv=vt.unstable_scheduleCallback,lv=vt.unstable_NormalPriority,st={$$typeof:Ee,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function uo(){return{controller:new av,data:new Map,refCount:0}}function xl(t){t.refCount--,t.refCount===0&&nv(lv,function(){t.controller.abort()})}var Qn=null,fc=0,on=0,tn=null;function iv(t,e){if(Qn===null){var a=Qn=[];fc=0,on=_o(),tn={status:"pending",value:void 0,then:function(n){a.push(n)}}}return fc++,e.then(xr,xr),e}function xr(){if(--fc===0&&Qn!==null){tn!==null&&(tn.status="fulfilled");var t=Qn;Qn=null,on=0,tn=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function uv(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var l=0;l<a.length;l++)(0,a[l])(e)},function(l){for(n.status="rejected",n.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),n}var Sr=D.S;D.S=function(t,e){qd=Gt(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&iv(t,e),Sr!==null&&Sr(t,e)};var ga=de(null);function co(){var t=ga.current;return t!==null?t:J.pooledCache}function $l(t,e){e===null?$(ga,ga.current):$(ga,e.pool)}function zs(){var t=co();return t===null?null:{parent:st._currentValue,pool:t}}var xn=Error(y(460)),oo=Error(y(474)),Xi=Error(y(542)),vi={then:function(){}};function Er(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Ms(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(ze,ze),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Mr(t),t;default:if(typeof e.status=="string")e.then(ze,ze);else{if(t=J,t!==null&&100<t.shellSuspendCounter)throw Error(y(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=n}},function(n){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Mr(t),t}throw ya=e,xn}}function ma(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ya=a,xn):a}}var ya=null;function zr(){if(ya===null)throw Error(y(459));var t=ya;return ya=null,t}function Mr(t){if(t===xn||t===Xi)throw Error(y(483))}var en=null,ul=0;function ql(t){var e=ul;return ul+=1,en===null&&(en=[]),Ms(en,t,e)}function Dn(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Ll(t,e){throw e.$$typeof===Zm?Error(y(525)):(t=Object.prototype.toString.call(e),Error(y(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Ts(t){function e(f,r){if(t){var m=f.deletions;m===null?(f.deletions=[r],f.flags|=16):m.push(r)}}function a(f,r){if(!t)return null;for(;r!==null;)e(f,r),r=r.sibling;return null}function n(f){for(var r=new Map;f!==null;)f.key!==null?r.set(f.key,f):r.set(f.index,f),f=f.sibling;return r}function l(f,r){return f=Te(f,r),f.index=0,f.sibling=null,f}function i(f,r,m){return f.index=m,t?(m=f.alternate,m!==null?(m=m.index,m<r?(f.flags|=67108866,r):m):(f.flags|=67108866,r)):(f.flags|=1048576,r)}function u(f){return t&&f.alternate===null&&(f.flags|=67108866),f}function c(f,r,m,g){return r===null||r.tag!==6?(r=pu(m,f.mode,g),r.return=f,r):(r=l(r,m),r.return=f,r)}function o(f,r,m,g){var T=m.type;return T===Ga?p(f,r,m.props.children,g,m.key):r!==null&&(r.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===He&&ma(T)===r.type)?(r=l(r,m.props),Dn(r,m),r.return=f,r):(r=Jl(m.type,m.key,m.props,null,f.mode,g),Dn(r,m),r.return=f,r)}function s(f,r,m,g){return r===null||r.tag!==4||r.stateNode.containerInfo!==m.containerInfo||r.stateNode.implementation!==m.implementation?(r=gu(m,f.mode,g),r.return=f,r):(r=l(r,m.children||[]),r.return=f,r)}function p(f,r,m,g,T){return r===null||r.tag!==7?(r=pa(m,f.mode,g,T),r.return=f,r):(r=l(r,m),r.return=f,r)}function h(f,r,m){if(typeof r=="string"&&r!==""||typeof r=="number"||typeof r=="bigint")return r=pu(""+r,f.mode,m),r.return=f,r;if(typeof r=="object"&&r!==null){switch(r.$$typeof){case Dl:return m=Jl(r.type,r.key,r.props,null,f.mode,m),Dn(m,r),m.return=f,m;case Un:return r=gu(r,f.mode,m),r.return=f,r;case He:return r=ma(r),h(f,r,m)}if(Hn(r)||An(r))return r=pa(r,f.mode,m,null),r.return=f,r;if(typeof r.then=="function")return h(f,ql(r),m);if(r.$$typeof===Ee)return h(f,Hl(f,r),m);Ll(f,r)}return null}function d(f,r,m,g){var T=r!==null?r.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return T!==null?null:c(f,r,""+m,g);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Dl:return m.key===T?o(f,r,m,g):null;case Un:return m.key===T?s(f,r,m,g):null;case He:return m=ma(m),d(f,r,m,g)}if(Hn(m)||An(m))return T!==null?null:p(f,r,m,g,null);if(typeof m.then=="function")return d(f,r,ql(m),g);if(m.$$typeof===Ee)return d(f,r,Hl(f,m),g);Ll(f,m)}return null}function v(f,r,m,g,T){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return f=f.get(m)||null,c(r,f,""+g,T);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Dl:return f=f.get(g.key===null?m:g.key)||null,o(r,f,g,T);case Un:return f=f.get(g.key===null?m:g.key)||null,s(r,f,g,T);case He:return g=ma(g),v(f,r,m,g,T)}if(Hn(g)||An(g))return f=f.get(m)||null,p(r,f,g,T,null);if(typeof g.then=="function")return v(f,r,m,ql(g),T);if(g.$$typeof===Ee)return v(f,r,m,Hl(r,g),T);Ll(r,g)}return null}function S(f,r,m,g){for(var T=null,_=null,E=r,w=r=0,C=null;E!==null&&w<m.length;w++){E.index>w?(C=E,E=null):C=E.sibling;var q=d(f,E,m[w],g);if(q===null){E===null&&(E=C);break}t&&E&&q.alternate===null&&e(f,E),r=i(q,r,w),_===null?T=q:_.sibling=q,_=q,E=C}if(w===m.length)return a(f,E),j&&xe(f,w),T;if(E===null){for(;w<m.length;w++)E=h(f,m[w],g),E!==null&&(r=i(E,r,w),_===null?T=E:_.sibling=E,_=E);return j&&xe(f,w),T}for(E=n(E);w<m.length;w++)C=v(E,f,w,m[w],g),C!==null&&(t&&C.alternate!==null&&E.delete(C.key===null?w:C.key),r=i(C,r,w),_===null?T=C:_.sibling=C,_=C);return t&&E.forEach(function(ht){return e(f,ht)}),j&&xe(f,w),T}function A(f,r,m,g){if(m==null)throw Error(y(151));for(var T=null,_=null,E=r,w=r=0,C=null,q=m.next();E!==null&&!q.done;w++,q=m.next()){E.index>w?(C=E,E=null):C=E.sibling;var ht=d(f,E,q.value,g);if(ht===null){E===null&&(E=C);break}t&&E&&ht.alternate===null&&e(f,E),r=i(ht,r,w),_===null?T=ht:_.sibling=ht,_=ht,E=C}if(q.done)return a(f,E),j&&xe(f,w),T;if(E===null){for(;!q.done;w++,q=m.next())q=h(f,q.value,g),q!==null&&(r=i(q,r,w),_===null?T=q:_.sibling=q,_=q);return j&&xe(f,w),T}for(E=n(E);!q.done;w++,q=m.next())q=v(E,f,w,q.value,g),q!==null&&(t&&q.alternate!==null&&E.delete(q.key===null?w:q.key),r=i(q,r,w),_===null?T=q:_.sibling=q,_=q);return t&&E.forEach(function(ue){return e(f,ue)}),j&&xe(f,w),T}function Y(f,r,m,g){if(typeof m=="object"&&m!==null&&m.type===Ga&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Dl:t:{for(var T=m.key;r!==null;){if(r.key===T){if(T=m.type,T===Ga){if(r.tag===7){a(f,r.sibling),g=l(r,m.props.children),g.return=f,f=g;break t}}else if(r.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===He&&ma(T)===r.type){a(f,r.sibling),g=l(r,m.props),Dn(g,m),g.return=f,f=g;break t}a(f,r);break}else e(f,r);r=r.sibling}m.type===Ga?(g=pa(m.props.children,f.mode,g,m.key),g.return=f,f=g):(g=Jl(m.type,m.key,m.props,null,f.mode,g),Dn(g,m),g.return=f,f=g)}return u(f);case Un:t:{for(T=m.key;r!==null;){if(r.key===T)if(r.tag===4&&r.stateNode.containerInfo===m.containerInfo&&r.stateNode.implementation===m.implementation){a(f,r.sibling),g=l(r,m.children||[]),g.return=f,f=g;break t}else{a(f,r);break}else e(f,r);r=r.sibling}g=gu(m,f.mode,g),g.return=f,f=g}return u(f);case He:return m=ma(m),Y(f,r,m,g)}if(Hn(m))return S(f,r,m,g);if(An(m)){if(T=An(m),typeof T!="function")throw Error(y(150));return m=T.call(m),A(f,r,m,g)}if(typeof m.then=="function")return Y(f,r,ql(m),g);if(m.$$typeof===Ee)return Y(f,r,Hl(f,m),g);Ll(f,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,r!==null&&r.tag===6?(a(f,r.sibling),g=l(r,m),g.return=f,f=g):(a(f,r),g=pu(m,f.mode,g),g.return=f,f=g),u(f)):a(f,r)}return function(f,r,m,g){try{ul=0;var T=Y(f,r,m,g);return en=null,T}catch(E){if(E===xn||E===Xi)throw E;var _=Lt(29,E,null,f.mode);return _.lanes=g,_.return=f,_}finally{}}}var Ea=Ts(!0),As=Ts(!1),qe=!1;function ro(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function sc(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Je(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function $e(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,X&2){var l=n.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),n.pending=e,e=si(t),gs(t,null,a),e}return ji(t,n,e,a),si(t)}function Vn(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,Vf(t,a)}}function bu(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var l=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?l=i=u:i=i.next=u,a=a.next}while(a!==null);i===null?l=i=e:i=i.next=e}else l=i=e;a={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var dc=!1;function kn(){if(dc){var t=tn;if(t!==null)throw t}}function Zn(t,e,a,n){dc=!1;var l=t.updateQueue;qe=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,c=l.shared.pending;if(c!==null){l.shared.pending=null;var o=c,s=o.next;o.next=null,u===null?i=s:u.next=s,u=o;var p=t.alternate;p!==null&&(p=p.updateQueue,c=p.lastBaseUpdate,c!==u&&(c===null?p.firstBaseUpdate=s:c.next=s,p.lastBaseUpdate=o))}if(i!==null){var h=l.baseState;u=0,p=s=o=null,c=i;do{var d=c.lane&-536870913,v=d!==c.lane;if(v?(G&d)===d:(n&d)===d){d!==0&&d===on&&(dc=!0),p!==null&&(p=p.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var S=t,A=c;d=e;var Y=a;switch(A.tag){case 1:if(S=A.payload,typeof S=="function"){h=S.call(Y,h,d);break t}h=S;break t;case 3:S.flags=S.flags&-65537|128;case 0:if(S=A.payload,d=typeof S=="function"?S.call(Y,h,d):S,d==null)break t;h=tt({},h,d);break t;case 2:qe=!0}}d=c.callback,d!==null&&(t.flags|=64,v&&(t.flags|=8192),v=l.callbacks,v===null?l.callbacks=[d]:v.push(d))}else v={lane:d,tag:c.tag,payload:c.payload,callback:c.callback,next:null},p===null?(s=p=v,o=h):p=p.next=v,u|=d;if(c=c.next,c===null){if(c=l.shared.pending,c===null)break;v=c,c=v.next,v.next=null,l.lastBaseUpdate=v,l.shared.pending=null}}while(!0);p===null&&(o=h),l.baseState=o,l.firstBaseUpdate=s,l.lastBaseUpdate=p,i===null&&(l.shared.lanes=0),la|=u,t.lanes=u,t.memoizedState=h}}function ws(t,e){if(typeof t!="function")throw Error(y(191,t));t.call(e)}function Os(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)ws(a[t],e)}var rn=de(null),hi=de(0);function Tr(t,e){t=_e,$(hi,t),$(rn,e),_e=t|e.baseLanes}function mc(){$(hi,_e),$(rn,rn.current)}function fo(){_e=hi.current,yt(rn),yt(hi)}var Vt=de(null),Pt=null;function Re(t){var e=t.alternate;$(ct,ct.current&1),$(Vt,t),Pt===null&&(e===null||rn.current!==null||e.memoizedState!==null)&&(Pt=t)}function vc(t){$(ct,ct.current),$(Vt,t),Pt===null&&(Pt=t)}function Ds(t){t.tag===22?($(ct,ct.current),$(Vt,t),Pt===null&&(Pt=t)):Ge()}function Ge(){$(ct,ct.current),$(Vt,Vt.current)}function qt(t){yt(Vt),Pt===t&&(Pt=null),yt(ct)}var ct=de(0);function pi(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Cc(a)||Uc(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var De=0,U=null,K=null,rt=null,gi=!1,an=!1,za=!1,yi=0,cl=0,nn=null,cv=0;function lt(){throw Error(y(321))}function so(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Qt(t[a],e[a]))return!1;return!0}function mo(t,e,a,n,l,i){return De=i,U=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,D.H=t===null||t.memoizedState===null?ud:Mo,za=!1,i=a(n,l),za=!1,an&&(i=Bs(e,a,n,l)),Ns(t),i}function Ns(t){D.H=ol;var e=K!==null&&K.next!==null;if(De=0,rt=K=U=null,gi=!1,cl=0,nn=null,e)throw Error(y(300));t===null||dt||(t=t.dependencies,t!==null&&mi(t)&&(dt=!0))}function Bs(t,e,a,n){U=t;var l=0;do{if(an&&(nn=null),cl=0,an=!1,25<=l)throw Error(y(301));if(l+=1,rt=K=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}D.H=cd,i=e(a,n)}while(an);return i}function ov(){var t=D.H,e=t.useState()[0];return e=typeof e.then=="function"?Sl(e):e,t=t.useState()[0],(K!==null?K.memoizedState:null)!==t&&(U.flags|=1024),e}function vo(){var t=yi!==0;return yi=0,t}function ho(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function po(t){if(gi){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}gi=!1}De=0,rt=K=U=null,an=!1,cl=yi=0,nn=null}function Mt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rt===null?U.memoizedState=rt=t:rt=rt.next=t,rt}function ot(){if(K===null){var t=U.alternate;t=t!==null?t.memoizedState:null}else t=K.next;var e=rt===null?U.memoizedState:rt.next;if(e!==null)rt=e,K=t;else{if(t===null)throw U.alternate===null?Error(y(467)):Error(y(310));K=t,t={memoizedState:K.memoizedState,baseState:K.baseState,baseQueue:K.baseQueue,queue:K.queue,next:null},rt===null?U.memoizedState=rt=t:rt=rt.next=t}return rt}function Qi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Sl(t){var e=cl;return cl+=1,nn===null&&(nn=[]),t=Ms(nn,t,e),e=U,(rt===null?e.memoizedState:rt.next)===null&&(e=e.alternate,D.H=e===null||e.memoizedState===null?ud:Mo),t}function Vi(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Sl(t);if(t.$$typeof===Ee)return Et(t)}throw Error(y(438,String(t)))}function go(t){var e=null,a=U.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=U.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=Qi(),U.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=Km;return e.index++,a}function Ne(t,e){return typeof e=="function"?e(t):e}function Wl(t){var e=ot();return yo(e,K,t)}function yo(t,e,a){var n=t.queue;if(n===null)throw Error(y(311));n.lastRenderedReducer=a;var l=t.baseQueue,i=n.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}e.baseQueue=l=i,n.pending=null}if(i=t.baseState,l===null)t.memoizedState=i;else{e=l.next;var c=u=null,o=null,s=e,p=!1;do{var h=s.lane&-536870913;if(h!==s.lane?(G&h)===h:(De&h)===h){var d=s.revertLane;if(d===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null}),h===on&&(p=!0);else if((De&d)===d){s=s.next,d===on&&(p=!0);continue}else h={lane:0,revertLane:s.revertLane,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},o===null?(c=o=h,u=i):o=o.next=h,U.lanes|=d,la|=d;h=s.action,za&&a(i,h),i=s.hasEagerState?s.eagerState:a(i,h)}else d={lane:h,revertLane:s.revertLane,gesture:s.gesture,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},o===null?(c=o=d,u=i):o=o.next=d,U.lanes|=h,la|=h;s=s.next}while(s!==null&&s!==e);if(o===null?u=i:o.next=c,!Qt(i,t.memoizedState)&&(dt=!0,p&&(a=tn,a!==null)))throw a;t.memoizedState=i,t.baseState=u,t.baseQueue=o,n.lastRenderedState=i}return l===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function xu(t){var e=ot(),a=e.queue;if(a===null)throw Error(y(311));a.lastRenderedReducer=t;var n=a.dispatch,l=a.pending,i=e.memoizedState;if(l!==null){a.pending=null;var u=l=l.next;do i=t(i,u.action),u=u.next;while(u!==l);Qt(i,e.memoizedState)||(dt=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),a.lastRenderedState=i}return[i,n]}function _s(t,e,a){var n=U,l=ot(),i=j;if(i){if(a===void 0)throw Error(y(407));a=a()}else a=e();var u=!Qt((K||l).memoizedState,a);if(u&&(l.memoizedState=a,dt=!0),l=l.queue,bo(Hs.bind(null,n,l,t),[t]),l.getSnapshot!==e||u||rt!==null&&rt.memoizedState.tag&1){if(n.flags|=2048,fn(9,{destroy:void 0},Us.bind(null,n,l,a,e),null),J===null)throw Error(y(349));i||De&127||Cs(n,e,a)}return a}function Cs(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=U.updateQueue,e===null?(e=Qi(),U.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function Us(t,e,a,n){e.value=a,e.getSnapshot=n,qs(e)&&Ls(t)}function Hs(t,e,a){return a(function(){qs(e)&&Ls(t)})}function qs(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Qt(t,a)}catch{return!0}}function Ls(t){var e=Oa(t,2);e!==null&&Bt(e,t,2)}function hc(t){var e=Mt();if(typeof t=="function"){var a=t;if(t=a(),za){je(!0);try{a()}finally{je(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ne,lastRenderedState:t},e}function Rs(t,e,a,n){return t.baseState=a,yo(t,K,typeof n=="function"?n:Ne)}function rv(t,e,a,n,l){if(Zi(t))throw Error(y(485));if(t=e.action,t!==null){var i={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};D.T!==null?a(!0):i.isTransition=!1,n(i),a=e.pending,a===null?(i.next=e.pending=i,Gs(e,i)):(i.next=a.next,e.pending=a.next=i)}}function Gs(t,e){var a=e.action,n=e.payload,l=t.state;if(e.isTransition){var i=D.T,u={};D.T=u;try{var c=a(l,n),o=D.S;o!==null&&o(u,c),Ar(t,e,c)}catch(s){pc(t,e,s)}finally{i!==null&&u.types!==null&&(i.types=u.types),D.T=i}}else try{i=a(l,n),Ar(t,e,i)}catch(s){pc(t,e,s)}}function Ar(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){wr(t,e,n)},function(n){return pc(t,e,n)}):wr(t,e,a)}function wr(t,e,a){e.status="fulfilled",e.value=a,Ys(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,Gs(t,a)))}function pc(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,Ys(e),e=e.next;while(e!==n)}t.action=null}function Ys(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function js(t,e){return e}function Or(t,e){if(j){var a=J.formState;if(a!==null){t:{var n=U;if(j){if(I){e:{for(var l=I,i=It;l.nodeType!==8;){if(!i){l=null;break e}if(l=te(l.nextSibling),l===null){l=null;break e}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){I=te(l.nextSibling),n=l.data==="F!";break t}}aa(n)}n=!1}n&&(e=a[0])}}return a=Mt(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:js,lastRenderedState:e},a.queue=n,a=nd.bind(null,U,n),n.dispatch=a,n=hc(!1),i=zo.bind(null,U,!1,n.queue),n=Mt(),l={state:e,dispatch:null,action:t,pending:null},n.queue=l,a=rv.bind(null,U,l,i,a),l.dispatch=a,n.memoizedState=t,[e,a,!1]}function Dr(t){var e=ot();return Xs(e,K,t)}function Xs(t,e,a){if(e=yo(t,e,js)[0],t=Wl(Ne)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=Sl(e)}catch(u){throw u===xn?Xi:u}else n=e;e=ot();var l=e.queue,i=l.dispatch;return a!==e.memoizedState&&(U.flags|=2048,fn(9,{destroy:void 0},fv.bind(null,l,a),null)),[n,i,t]}function fv(t,e){t.action=e}function Nr(t){var e=ot(),a=K;if(a!==null)return Xs(e,a,t);ot(),e=e.memoizedState,a=ot();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function fn(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=U.updateQueue,e===null&&(e=Qi(),U.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function Qs(){return ot().memoizedState}function Fl(t,e,a,n){var l=Mt();U.flags|=t,l.memoizedState=fn(1|e,{destroy:void 0},a,n===void 0?null:n)}function ki(t,e,a,n){var l=ot();n=n===void 0?null:n;var i=l.memoizedState.inst;K!==null&&n!==null&&so(n,K.memoizedState.deps)?l.memoizedState=fn(e,i,a,n):(U.flags|=t,l.memoizedState=fn(1|e,i,a,n))}function Br(t,e){Fl(8390656,8,t,e)}function bo(t,e){ki(2048,8,t,e)}function sv(t){U.flags|=4;var e=U.updateQueue;if(e===null)e=Qi(),U.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function Vs(t){var e=ot().memoizedState;return sv({ref:e,nextImpl:t}),function(){if(X&2)throw Error(y(440));return e.impl.apply(void 0,arguments)}}function ks(t,e){return ki(4,2,t,e)}function Zs(t,e){return ki(4,4,t,e)}function Ks(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Js(t,e,a){a=a!=null?a.concat([t]):null,ki(4,4,Ks.bind(null,e,t),a)}function xo(){}function $s(t,e){var a=ot();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&so(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function Ws(t,e){var a=ot();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&so(e,n[1]))return n[0];if(n=t(),za){je(!0);try{t()}finally{je(!1)}}return a.memoizedState=[n,e],n}function So(t,e,a){return a===void 0||De&1073741824&&!(G&261930)?t.memoizedState=e:(t.memoizedState=a,t=Rd(),U.lanes|=t,la|=t,a)}function Fs(t,e,a,n){return Qt(a,e)?a:rn.current!==null?(t=So(t,a,n),Qt(t,e)||(dt=!0),t):!(De&42)||De&1073741824&&!(G&261930)?(dt=!0,t.memoizedState=a):(t=Rd(),U.lanes|=t,la|=t,e)}function Is(t,e,a,n,l){var i=Q.p;Q.p=i!==0&&8>i?i:8;var u=D.T,c={};D.T=c,zo(t,!1,e,a);try{var o=l(),s=D.S;if(s!==null&&s(c,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var p=uv(o,n);Kn(t,e,p,Xt(t))}else Kn(t,e,n,Xt(t))}catch(h){Kn(t,e,{then:function(){},status:"rejected",reason:h},Xt())}finally{Q.p=i,u!==null&&c.types!==null&&(u.types=c.types),D.T=u}}function dv(){}function gc(t,e,a,n){if(t.tag!==5)throw Error(y(476));var l=Ps(t).queue;Is(t,l,e,ha,a===null?dv:function(){return td(t),a(n)})}function Ps(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:ha,baseState:ha,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ne,lastRenderedState:ha},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ne,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function td(t){var e=Ps(t);e.next===null&&(e=t.alternate.memoizedState),Kn(t,e.next.queue,{},Xt())}function Eo(){return Et(sl)}function ed(){return ot().memoizedState}function ad(){return ot().memoizedState}function mv(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Xt();t=Je(a);var n=$e(e,t,a);n!==null&&(Bt(n,e,a),Vn(n,e,a)),e={cache:uo()},t.payload=e;return}e=e.return}}function vv(t,e,a){var n=Xt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Zi(t)?ld(e,a):(a=ao(t,e,a,n),a!==null&&(Bt(a,t,n),id(a,e,n)))}function nd(t,e,a){var n=Xt();Kn(t,e,a,n)}function Kn(t,e,a,n){var l={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Zi(t))ld(e,l);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var u=e.lastRenderedState,c=i(u,a);if(l.hasEagerState=!0,l.eagerState=c,Qt(c,u))return ji(t,e,l,0),J===null&&Yi(),!1}catch{}finally{}if(a=ao(t,e,l,n),a!==null)return Bt(a,t,n),id(a,e,n),!0}return!1}function zo(t,e,a,n){if(n={lane:2,revertLane:_o(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Zi(t)){if(e)throw Error(y(479))}else e=ao(t,a,n,2),e!==null&&Bt(e,t,2)}function Zi(t){var e=t.alternate;return t===U||e!==null&&e===U}function ld(t,e){an=gi=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function id(t,e,a){if(a&4194048){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,Vf(t,a)}}var ol={readContext:Et,use:Vi,useCallback:lt,useContext:lt,useEffect:lt,useImperativeHandle:lt,useLayoutEffect:lt,useInsertionEffect:lt,useMemo:lt,useReducer:lt,useRef:lt,useState:lt,useDebugValue:lt,useDeferredValue:lt,useTransition:lt,useSyncExternalStore:lt,useId:lt,useHostTransitionStatus:lt,useFormState:lt,useActionState:lt,useOptimistic:lt,useMemoCache:lt,useCacheRefresh:lt};ol.useEffectEvent=lt;var ud={readContext:Et,use:Vi,useCallback:function(t,e){return Mt().memoizedState=[t,e===void 0?null:e],t},useContext:Et,useEffect:Br,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,Fl(4194308,4,Ks.bind(null,e,t),a)},useLayoutEffect:function(t,e){return Fl(4194308,4,t,e)},useInsertionEffect:function(t,e){Fl(4,2,t,e)},useMemo:function(t,e){var a=Mt();e=e===void 0?null:e;var n=t();if(za){je(!0);try{t()}finally{je(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=Mt();if(a!==void 0){var l=a(e);if(za){je(!0);try{a(e)}finally{je(!1)}}}else l=e;return n.memoizedState=n.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},n.queue=t,t=t.dispatch=vv.bind(null,U,t),[n.memoizedState,t]},useRef:function(t){var e=Mt();return t={current:t},e.memoizedState=t},useState:function(t){t=hc(t);var e=t.queue,a=nd.bind(null,U,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:xo,useDeferredValue:function(t,e){var a=Mt();return So(a,t,e)},useTransition:function(){var t=hc(!1);return t=Is.bind(null,U,t.queue,!0,!1),Mt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=U,l=Mt();if(j){if(a===void 0)throw Error(y(407));a=a()}else{if(a=e(),J===null)throw Error(y(349));G&127||Cs(n,e,a)}l.memoizedState=a;var i={value:a,getSnapshot:e};return l.queue=i,Br(Hs.bind(null,n,i,t),[t]),n.flags|=2048,fn(9,{destroy:void 0},Us.bind(null,n,i,a,e),null),a},useId:function(){var t=Mt(),e=J.identifierPrefix;if(j){var a=re,n=oe;a=(n&~(1<<32-jt(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=yi++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=cv++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Eo,useFormState:Or,useActionState:Or,useOptimistic:function(t){var e=Mt();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=zo.bind(null,U,!0,a),a.dispatch=e,[t,e]},useMemoCache:go,useCacheRefresh:function(){return Mt().memoizedState=mv.bind(null,U)},useEffectEvent:function(t){var e=Mt(),a={impl:t};return e.memoizedState=a,function(){if(X&2)throw Error(y(440));return a.impl.apply(void 0,arguments)}}},Mo={readContext:Et,use:Vi,useCallback:$s,useContext:Et,useEffect:bo,useImperativeHandle:Js,useInsertionEffect:ks,useLayoutEffect:Zs,useMemo:Ws,useReducer:Wl,useRef:Qs,useState:function(){return Wl(Ne)},useDebugValue:xo,useDeferredValue:function(t,e){var a=ot();return Fs(a,K.memoizedState,t,e)},useTransition:function(){var t=Wl(Ne)[0],e=ot().memoizedState;return[typeof t=="boolean"?t:Sl(t),e]},useSyncExternalStore:_s,useId:ed,useHostTransitionStatus:Eo,useFormState:Dr,useActionState:Dr,useOptimistic:function(t,e){var a=ot();return Rs(a,K,t,e)},useMemoCache:go,useCacheRefresh:ad};Mo.useEffectEvent=Vs;var cd={readContext:Et,use:Vi,useCallback:$s,useContext:Et,useEffect:bo,useImperativeHandle:Js,useInsertionEffect:ks,useLayoutEffect:Zs,useMemo:Ws,useReducer:xu,useRef:Qs,useState:function(){return xu(Ne)},useDebugValue:xo,useDeferredValue:function(t,e){var a=ot();return K===null?So(a,t,e):Fs(a,K.memoizedState,t,e)},useTransition:function(){var t=xu(Ne)[0],e=ot().memoizedState;return[typeof t=="boolean"?t:Sl(t),e]},useSyncExternalStore:_s,useId:ed,useHostTransitionStatus:Eo,useFormState:Nr,useActionState:Nr,useOptimistic:function(t,e){var a=ot();return K!==null?Rs(a,K,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:go,useCacheRefresh:ad};cd.useEffectEvent=Vs;function Su(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:tt({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var yc={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=Xt(),l=Je(n);l.payload=e,a!=null&&(l.callback=a),e=$e(t,l,n),e!==null&&(Bt(e,t,n),Vn(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=Xt(),l=Je(n);l.tag=1,l.payload=e,a!=null&&(l.callback=a),e=$e(t,l,n),e!==null&&(Bt(e,t,n),Vn(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Xt(),n=Je(a);n.tag=2,e!=null&&(n.callback=e),e=$e(t,n,a),e!==null&&(Bt(e,t,a),Vn(e,t,a))}};function _r(t,e,a,n,l,i,u){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,i,u):e.prototype&&e.prototype.isPureReactComponent?!nl(a,n)||!nl(l,i):!0}function Cr(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&yc.enqueueReplaceState(e,e.state,null)}function Ma(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=tt({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function od(t){fi(t)}function rd(t){console.error(t)}function fd(t){fi(t)}function bi(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function Ur(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function bc(t,e,a){return a=Je(a),a.tag=3,a.payload={element:null},a.callback=function(){bi(t,e)},a}function sd(t){return t=Je(t),t.tag=3,t}function dd(t,e,a,n){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var i=n.value;t.payload=function(){return l(i)},t.callback=function(){Ur(e,a,n)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(t.callback=function(){Ur(e,a,n),typeof l!="function"&&(We===null?We=new Set([this]):We.add(this));var c=n.stack;this.componentDidCatch(n.value,{componentStack:c!==null?c:""})})}function hv(t,e,a,n,l){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&bn(e,a,l,!0),a=Vt.current,a!==null){switch(a.tag){case 31:case 13:return Pt===null?Mi():a.alternate===null&&it===0&&(it=3),a.flags&=-257,a.flags|=65536,a.lanes=l,n===vi?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),_u(t,n,l)),!1;case 22:return a.flags|=65536,n===vi?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),_u(t,n,l)),!1}throw Error(y(435,a.tag))}return _u(t,n,l),Mi(),!1}if(j)return e=Vt.current,e!==null?(!(e.flags&65536)&&(e.flags|=256),e.flags|=65536,e.lanes=l,n!==uc&&(t=Error(y(422),{cause:n}),il(Ft(t,a)))):(n!==uc&&(e=Error(y(423),{cause:n}),il(Ft(e,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,n=Ft(n,a),l=bc(t.stateNode,n,l),bu(t,l),it!==4&&(it=2)),!1;var i=Error(y(520),{cause:n});if(i=Ft(i,a),Wn===null?Wn=[i]:Wn.push(i),it!==4&&(it=2),e===null)return!0;n=Ft(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=bc(a.stateNode,n,t),bu(a,t),!1;case 1:if(e=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(We===null||!We.has(i))))return a.flags|=65536,l&=-l,a.lanes|=l,l=sd(l),dd(l,t,a,n),bu(a,l),!1}a=a.return}while(a!==null);return!1}var To=Error(y(461)),dt=!1;function bt(t,e,a,n){e.child=t===null?As(e,null,a,n):Ea(e,t.child,a,n)}function Hr(t,e,a,n,l){a=a.render;var i=e.ref;if("ref"in n){var u={};for(var c in n)c!=="ref"&&(u[c]=n[c])}else u=n;return Sa(e),n=mo(t,e,a,u,i,l),c=vo(),t!==null&&!dt?(ho(t,e,l),Be(t,e,l)):(j&&c&&lo(e),e.flags|=1,bt(t,e,n,l),e.child)}function qr(t,e,a,n,l){if(t===null){var i=a.type;return typeof i=="function"&&!no(i)&&i.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=i,md(t,e,i,n,l)):(t=Jl(a.type,null,n,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!Ao(t,l)){var u=i.memoizedProps;if(a=a.compare,a=a!==null?a:nl,a(u,n)&&t.ref===e.ref)return Be(t,e,l)}return e.flags|=1,t=Te(i,n),t.ref=e.ref,t.return=e,e.child=t}function md(t,e,a,n,l){if(t!==null){var i=t.memoizedProps;if(nl(i,n)&&t.ref===e.ref)if(dt=!1,e.pendingProps=n=i,Ao(t,l))t.flags&131072&&(dt=!0);else return e.lanes=t.lanes,Be(t,e,l)}return xc(t,e,a,n,l)}function vd(t,e,a,n){var l=n.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if(e.flags&128){if(i=i!==null?i.baseLanes|a:a,t!==null){for(n=e.child=t.child,l=0;n!==null;)l=l|n.lanes|n.childLanes,n=n.sibling;n=l&~i}else n=0,e.child=null;return Lr(t,e,i,a,n)}if(a&536870912)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&$l(e,i!==null?i.cachePool:null),i!==null?Tr(e,i):mc(),Ds(e);else return n=e.lanes=536870912,Lr(t,e,i!==null?i.baseLanes|a:a,a,n)}else i!==null?($l(e,i.cachePool),Tr(e,i),Ge(),e.memoizedState=null):(t!==null&&$l(e,null),mc(),Ge());return bt(t,e,l,a),e.child}function Ln(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Lr(t,e,a,n,l){var i=co();return i=i===null?null:{parent:st._currentValue,pool:i},e.memoizedState={baseLanes:a,cachePool:i},t!==null&&$l(e,null),mc(),Ds(e),t!==null&&bn(t,e,n,!0),e.childLanes=l,null}function Il(t,e){return e=xi({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Rr(t,e,a){return Ea(e,t.child,null,a),t=Il(e,e.pendingProps),t.flags|=2,qt(e),e.memoizedState=null,t}function pv(t,e,a){var n=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(j){if(n.mode==="hidden")return t=Il(e,n),e.lanes=536870912,Ln(null,t);if(vc(e),(t=I)?(t=um(t,It),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ea!==null?{id:oe,overflow:re}:null,retryLane:536870912,hydrationErrors:null},a=bs(t),a.return=e,e.child=a,St=e,I=null)):t=null,t===null)throw aa(e);return e.lanes=536870912,null}return Il(e,n)}var i=t.memoizedState;if(i!==null){var u=i.dehydrated;if(vc(e),l)if(e.flags&256)e.flags&=-257,e=Rr(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(y(558));else if(dt||bn(t,e,a,!1),l=(a&t.childLanes)!==0,dt||l){if(n=J,n!==null&&(u=kf(n,a),u!==0&&u!==i.retryLane))throw i.retryLane=u,Oa(t,u),Bt(n,t,u),To;Mi(),e=Rr(t,e,a)}else t=i.treeContext,I=te(u.nextSibling),St=e,j=!0,Ke=null,It=!1,t!==null&&Ss(e,t),e=Il(e,n),e.flags|=4096;return e}return t=Te(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Pl(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(y(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function xc(t,e,a,n,l){return Sa(e),a=mo(t,e,a,n,void 0,l),n=vo(),t!==null&&!dt?(ho(t,e,l),Be(t,e,l)):(j&&n&&lo(e),e.flags|=1,bt(t,e,a,l),e.child)}function Gr(t,e,a,n,l,i){return Sa(e),e.updateQueue=null,a=Bs(e,n,a,l),Ns(t),n=vo(),t!==null&&!dt?(ho(t,e,i),Be(t,e,i)):(j&&n&&lo(e),e.flags|=1,bt(t,e,a,i),e.child)}function Yr(t,e,a,n,l){if(Sa(e),e.stateNode===null){var i=Ka,u=a.contextType;typeof u=="object"&&u!==null&&(i=Et(u)),i=new a(n,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=yc,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=n,i.state=e.memoizedState,i.refs={},ro(e),u=a.contextType,i.context=typeof u=="object"&&u!==null?Et(u):Ka,i.state=e.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(Su(e,a,u,n),i.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&yc.enqueueReplaceState(i,i.state,null),Zn(e,n,i,l),kn(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){i=e.stateNode;var c=e.memoizedProps,o=Ma(a,c);i.props=o;var s=i.context,p=a.contextType;u=Ka,typeof p=="object"&&p!==null&&(u=Et(p));var h=a.getDerivedStateFromProps;p=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=e.pendingProps!==c,p||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||s!==u)&&Cr(e,i,n,u),qe=!1;var d=e.memoizedState;i.state=d,Zn(e,n,i,l),kn(),s=e.memoizedState,c||d!==s||qe?(typeof h=="function"&&(Su(e,a,h,n),s=e.memoizedState),(o=qe||_r(e,a,o,n,d,s,u))?(p||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=s),i.props=n,i.state=s,i.context=u,n=o):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{i=e.stateNode,sc(t,e),u=e.memoizedProps,p=Ma(a,u),i.props=p,h=e.pendingProps,d=i.context,s=a.contextType,o=Ka,typeof s=="object"&&s!==null&&(o=Et(s)),c=a.getDerivedStateFromProps,(s=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==h||d!==o)&&Cr(e,i,n,o),qe=!1,d=e.memoizedState,i.state=d,Zn(e,n,i,l),kn();var v=e.memoizedState;u!==h||d!==v||qe||t!==null&&t.dependencies!==null&&mi(t.dependencies)?(typeof c=="function"&&(Su(e,a,c,n),v=e.memoizedState),(p=qe||_r(e,a,p,n,d,v,o)||t!==null&&t.dependencies!==null&&mi(t.dependencies))?(s||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,v,o),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,v,o)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=v),i.props=n,i.state=v,i.context=o,n=p):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),n=!1)}return i=n,Pl(t,e),n=(e.flags&128)!==0,i||n?(i=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,t!==null&&n?(e.child=Ea(e,t.child,null,l),e.child=Ea(e,null,a,l)):bt(t,e,a,l),e.memoizedState=i.state,t=e.child):t=Be(t,e,l),t}function jr(t,e,a,n){return xa(),e.flags|=256,bt(t,e,a,n),e.child}var Eu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function zu(t){return{baseLanes:t,cachePool:zs()}}function Mu(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Rt),t}function hd(t,e,a){var n=e.pendingProps,l=!1,i=(e.flags&128)!==0,u;if((u=i)||(u=t!==null&&t.memoizedState===null?!1:(ct.current&2)!==0),u&&(l=!0,e.flags&=-129),u=(e.flags&32)!==0,e.flags&=-33,t===null){if(j){if(l?Re(e):Ge(),(t=I)?(t=um(t,It),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ea!==null?{id:oe,overflow:re}:null,retryLane:536870912,hydrationErrors:null},a=bs(t),a.return=e,e.child=a,St=e,I=null)):t=null,t===null)throw aa(e);return Uc(t)?e.lanes=32:e.lanes=536870912,null}var c=n.children;return n=n.fallback,l?(Ge(),l=e.mode,c=xi({mode:"hidden",children:c},l),n=pa(n,l,a,null),c.return=e,n.return=e,c.sibling=n,e.child=c,n=e.child,n.memoizedState=zu(a),n.childLanes=Mu(t,u,a),e.memoizedState=Eu,Ln(null,n)):(Re(e),Sc(e,c))}var o=t.memoizedState;if(o!==null&&(c=o.dehydrated,c!==null)){if(i)e.flags&256?(Re(e),e.flags&=-257,e=Tu(t,e,a)):e.memoizedState!==null?(Ge(),e.child=t.child,e.flags|=128,e=null):(Ge(),c=n.fallback,l=e.mode,n=xi({mode:"visible",children:n.children},l),c=pa(c,l,a,null),c.flags|=2,n.return=e,c.return=e,n.sibling=c,e.child=n,Ea(e,t.child,null,a),n=e.child,n.memoizedState=zu(a),n.childLanes=Mu(t,u,a),e.memoizedState=Eu,e=Ln(null,n));else if(Re(e),Uc(c)){if(u=c.nextSibling&&c.nextSibling.dataset,u)var s=u.dgst;u=s,n=Error(y(419)),n.stack="",n.digest=u,il({value:n,source:null,stack:null}),e=Tu(t,e,a)}else if(dt||bn(t,e,a,!1),u=(a&t.childLanes)!==0,dt||u){if(u=J,u!==null&&(n=kf(u,a),n!==0&&n!==o.retryLane))throw o.retryLane=n,Oa(t,n),Bt(u,t,n),To;Cc(c)||Mi(),e=Tu(t,e,a)}else Cc(c)?(e.flags|=192,e.child=t.child,e=null):(t=o.treeContext,I=te(c.nextSibling),St=e,j=!0,Ke=null,It=!1,t!==null&&Ss(e,t),e=Sc(e,n.children),e.flags|=4096);return e}return l?(Ge(),c=n.fallback,l=e.mode,o=t.child,s=o.sibling,n=Te(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&65011712,s!==null?c=Te(s,c):(c=pa(c,l,a,null),c.flags|=2),c.return=e,n.return=e,n.sibling=c,e.child=n,Ln(null,n),n=e.child,c=t.child.memoizedState,c===null?c=zu(a):(l=c.cachePool,l!==null?(o=st._currentValue,l=l.parent!==o?{parent:o,pool:o}:l):l=zs(),c={baseLanes:c.baseLanes|a,cachePool:l}),n.memoizedState=c,n.childLanes=Mu(t,u,a),e.memoizedState=Eu,Ln(t.child,n)):(Re(e),a=t.child,t=a.sibling,a=Te(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(u=e.deletions,u===null?(e.deletions=[t],e.flags|=16):u.push(t)),e.child=a,e.memoizedState=null,a)}function Sc(t,e){return e=xi({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function xi(t,e){return t=Lt(22,t,null,e),t.lanes=0,t}function Tu(t,e,a){return Ea(e,t.child,null,a),t=Sc(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Xr(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),oc(t.return,e,a)}function Au(t,e,a,n,l,i){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:l,treeForkCount:i}:(u.isBackwards=e,u.rendering=null,u.renderingStartTime=0,u.last=n,u.tail=a,u.tailMode=l,u.treeForkCount=i)}function pd(t,e,a){var n=e.pendingProps,l=n.revealOrder,i=n.tail;n=n.children;var u=ct.current,c=(u&2)!==0;if(c?(u=u&1|2,e.flags|=128):u&=1,$(ct,u),bt(t,e,n,a),n=j?ll:0,!c&&t!==null&&t.flags&128)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Xr(t,a,e);else if(t.tag===19)Xr(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"forwards":for(a=e.child,l=null;a!==null;)t=a.alternate,t!==null&&pi(t)===null&&(l=a),a=a.sibling;a=l,a===null?(l=e.child,e.child=null):(l=a.sibling,a.sibling=null),Au(e,!1,l,a,i,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&pi(t)===null){e.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}Au(e,!0,a,null,i,n);break;case"together":Au(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function Be(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),la|=e.lanes,!(a&e.childLanes))if(t!==null){if(bn(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(y(153));if(e.child!==null){for(t=e.child,a=Te(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=Te(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Ao(t,e){return t.lanes&e?!0:(t=t.dependencies,!!(t!==null&&mi(t)))}function gv(t,e,a){switch(e.tag){case 3:ui(e,e.stateNode.containerInfo),Le(e,st,t.memoizedState.cache),xa();break;case 27:case 5:$u(e);break;case 4:ui(e,e.stateNode.containerInfo);break;case 10:Le(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,vc(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(Re(e),e.flags|=128,null):a&e.child.childLanes?hd(t,e,a):(Re(e),t=Be(t,e,a),t!==null?t.sibling:null);Re(e);break;case 19:var l=(t.flags&128)!==0;if(n=(a&e.childLanes)!==0,n||(bn(t,e,a,!1),n=(a&e.childLanes)!==0),l){if(n)return pd(t,e,a);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),$(ct,ct.current),n)break;return null;case 22:return e.lanes=0,vd(t,e,a,e.pendingProps);case 24:Le(e,st,t.memoizedState.cache)}return Be(t,e,a)}function gd(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)dt=!0;else{if(!Ao(t,a)&&!(e.flags&128))return dt=!1,gv(t,e,a);dt=!!(t.flags&131072)}else dt=!1,j&&e.flags&1048576&&xs(e,ll,e.index);switch(e.lanes=0,e.tag){case 16:t:{var n=e.pendingProps;if(t=ma(e.elementType),e.type=t,typeof t=="function")no(t)?(n=Ma(t,n),e.tag=1,e=Yr(null,e,t,n,a)):(e.tag=0,e=xc(null,e,t,n,a));else{if(t!=null){var l=t.$$typeof;if(l===Qc){e.tag=11,e=Hr(null,e,t,n,a);break t}else if(l===Vc){e.tag=14,e=qr(null,e,t,n,a);break t}}throw e=Ku(t)||t,Error(y(306,e,""))}}return e;case 0:return xc(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,l=Ma(n,e.pendingProps),Yr(t,e,n,l,a);case 3:t:{if(ui(e,e.stateNode.containerInfo),t===null)throw Error(y(387));n=e.pendingProps;var i=e.memoizedState;l=i.element,sc(t,e),Zn(e,n,null,a);var u=e.memoizedState;if(n=u.cache,Le(e,st,n),n!==i.cache&&rc(e,[st],a,!0),kn(),n=u.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:u.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=jr(t,e,n,a);break t}else if(n!==l){l=Ft(Error(y(424)),e),il(l),e=jr(t,e,n,a);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(I=te(t.firstChild),St=e,j=!0,Ke=null,It=!0,a=As(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(xa(),n===l){e=Be(t,e,a);break t}bt(t,e,n,a)}e=e.child}return e;case 26:return Pl(t,e),t===null?(a=rf(e.type,null,e.pendingProps,null))?e.memoizedState=a:j||(a=e.type,t=e.pendingProps,n=Oi(Ze.current).createElement(a),n[xt]=e,n[_t]=t,zt(n,a,t),gt(n),e.stateNode=n):e.memoizedState=rf(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return $u(e),t===null&&j&&(n=e.stateNode=cm(e.type,e.pendingProps,Ze.current),St=e,It=!0,l=I,ua(e.type)?(Hc=l,I=te(n.firstChild)):I=l),bt(t,e,e.pendingProps.children,a),Pl(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&j&&((l=n=I)&&(n=Kv(n,e.type,e.pendingProps,It),n!==null?(e.stateNode=n,St=e,I=te(n.firstChild),It=!1,l=!0):l=!1),l||aa(e)),$u(e),l=e.type,i=e.pendingProps,u=t!==null?t.memoizedProps:null,n=i.children,Bc(l,i)?n=null:u!==null&&Bc(l,u)&&(e.flags|=32),e.memoizedState!==null&&(l=mo(t,e,ov,null,null,a),sl._currentValue=l),Pl(t,e),bt(t,e,n,a),e.child;case 6:return t===null&&j&&((t=a=I)&&(a=Jv(a,e.pendingProps,It),a!==null?(e.stateNode=a,St=e,I=null,t=!0):t=!1),t||aa(e)),null;case 13:return hd(t,e,a);case 4:return ui(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=Ea(e,null,n,a):bt(t,e,n,a),e.child;case 11:return Hr(t,e,e.type,e.pendingProps,a);case 7:return bt(t,e,e.pendingProps,a),e.child;case 8:return bt(t,e,e.pendingProps.children,a),e.child;case 12:return bt(t,e,e.pendingProps.children,a),e.child;case 10:return n=e.pendingProps,Le(e,e.type,n.value),bt(t,e,n.children,a),e.child;case 9:return l=e.type._context,n=e.pendingProps.children,Sa(e),l=Et(l),n=n(l),e.flags|=1,bt(t,e,n,a),e.child;case 14:return qr(t,e,e.type,e.pendingProps,a);case 15:return md(t,e,e.type,e.pendingProps,a);case 19:return pd(t,e,a);case 31:return pv(t,e,a);case 22:return vd(t,e,a,e.pendingProps);case 24:return Sa(e),n=Et(st),t===null?(l=co(),l===null&&(l=J,i=uo(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=a),l=i),e.memoizedState={parent:n,cache:l},ro(e),Le(e,st,l)):(t.lanes&a&&(sc(t,e),Zn(e,null,null,a),kn()),l=t.memoizedState,i=e.memoizedState,l.parent!==n?(l={parent:n,cache:n},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Le(e,st,n)):(n=i.cache,Le(e,st,n),n!==l.cache&&rc(e,[st],a,!0))),bt(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(y(156,e.tag))}function pe(t){t.flags|=4}function wu(t,e,a,n,l){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(jd())t.flags|=8192;else throw ya=vi,oo}else t.flags&=-16777217}function Qr(t,e){if(e.type!=="stylesheet"||e.state.loading&4)t.flags&=-16777217;else if(t.flags|=16777216,!fm(e))if(jd())t.flags|=8192;else throw ya=vi,oo}function Rl(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Xf():536870912,t.lanes|=e,sn|=e)}function Nn(t,e){if(!j)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null}}function F(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags&65011712,n|=l.flags&65011712,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function yv(t,e,a){var n=e.pendingProps;switch(io(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return F(e),null;case 1:return F(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Ae(st),ln(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ua(e)?pe(e):t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,yu())),F(e),null;case 26:var l=e.type,i=e.memoizedState;return t===null?(pe(e),i!==null?(F(e),Qr(e,i)):(F(e),wu(e,l,null,n,a))):i?i!==t.memoizedState?(pe(e),F(e),Qr(e,i)):(F(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&pe(e),F(e),wu(e,l,t,n,a)),null;case 27:if(ci(e),a=Ze.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&pe(e);else{if(!n){if(e.stateNode===null)throw Error(y(166));return F(e),null}t=se.current,Ua(e)?yr(e):(t=cm(l,n,a),e.stateNode=t,pe(e))}return F(e),null;case 5:if(ci(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&pe(e);else{if(!n){if(e.stateNode===null)throw Error(y(166));return F(e),null}if(i=se.current,Ua(e))yr(e);else{var u=Oi(Ze.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?u.createElement("select",{is:n.is}):u.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?u.createElement(l,{is:n.is}):u.createElement(l)}}i[xt]=e,i[_t]=n;t:for(u=e.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break t;for(;u.sibling===null;){if(u.return===null||u.return===e)break t;u=u.return}u.sibling.return=u.return,u=u.sibling}e.stateNode=i;t:switch(zt(i,l,n),l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break t;case"img":n=!0;break t;default:n=!1}n&&pe(e)}}return F(e),wu(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&pe(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(y(166));if(t=Ze.current,Ua(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,l=St,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}t[xt]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||nm(t.nodeValue,a)),t||aa(e,!0)}else t=Oi(t).createTextNode(n),t[xt]=e,e.stateNode=t}return F(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=Ua(e),a!==null){if(t===null){if(!n)throw Error(y(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(y(557));t[xt]=e}else xa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;F(e),t=!1}else a=yu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(qt(e),e):(qt(e),null);if(e.flags&128)throw Error(y(558))}return F(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Ua(e),n!==null&&n.dehydrated!==null){if(t===null){if(!l)throw Error(y(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(y(317));l[xt]=e}else xa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;F(e),l=!1}else l=yu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(qt(e),e):(qt(e),null)}return qt(e),e.flags&128?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==l&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),Rl(e,e.updateQueue),F(e),null);case 4:return ln(),t===null&&Co(e.stateNode.containerInfo),F(e),null;case 10:return Ae(e.type),F(e),null;case 19:if(yt(ct),n=e.memoizedState,n===null)return F(e),null;if(l=(e.flags&128)!==0,i=n.rendering,i===null)if(l)Nn(n,!1);else{if(it!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(i=pi(t),i!==null){for(e.flags|=128,Nn(n,!1),t=i.updateQueue,e.updateQueue=t,Rl(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)ys(a,t),a=a.sibling;return $(ct,ct.current&1|2),j&&xe(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&Gt()>Ei&&(e.flags|=128,l=!0,Nn(n,!1),e.lanes=4194304)}else{if(!l)if(t=pi(i),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,Rl(e,t),Nn(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!j)return F(e),null}else 2*Gt()-n.renderingStartTime>Ei&&a!==536870912&&(e.flags|=128,l=!0,Nn(n,!1),e.lanes=4194304);n.isBackwards?(i.sibling=e.child,e.child=i):(t=n.last,t!==null?t.sibling=i:e.child=i,n.last=i)}return n.tail!==null?(t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=Gt(),t.sibling=null,a=ct.current,$(ct,l?a&1|2:a&1),j&&xe(e,n.treeForkCount),t):(F(e),null);case 22:case 23:return qt(e),fo(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?a&536870912&&!(e.flags&128)&&(F(e),e.subtreeFlags&6&&(e.flags|=8192)):F(e),a=e.updateQueue,a!==null&&Rl(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&yt(ga),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Ae(st),F(e),null;case 25:return null;case 30:return null}throw Error(y(156,e.tag))}function bv(t,e){switch(io(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ae(st),ln(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return ci(e),null;case 31:if(e.memoizedState!==null){if(qt(e),e.alternate===null)throw Error(y(340));xa()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(qt(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(y(340));xa()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return yt(ct),null;case 4:return ln(),null;case 10:return Ae(e.type),null;case 22:case 23:return qt(e),fo(),t!==null&&yt(ga),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Ae(st),null;case 25:return null;default:return null}}function yd(t,e){switch(io(e),e.tag){case 3:Ae(st),ln();break;case 26:case 27:case 5:ci(e);break;case 4:ln();break;case 31:e.memoizedState!==null&&qt(e);break;case 13:qt(e);break;case 19:yt(ct);break;case 10:Ae(e.type);break;case 22:case 23:qt(e),fo(),t!==null&&yt(ga);break;case 24:Ae(st)}}function El(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var l=n.next;a=l;do{if((a.tag&t)===t){n=void 0;var i=a.create,u=a.inst;n=i(),u.destroy=n}a=a.next}while(a!==l)}}catch(c){k(e,e.return,c)}}function na(t,e,a){try{var n=e.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var i=l.next;n=i;do{if((n.tag&t)===t){var u=n.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,l=e;var o=a,s=c;try{s()}catch(p){k(l,o,p)}}}n=n.next}while(n!==i)}}catch(p){k(e,e.return,p)}}function bd(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{Os(e,a)}catch(n){k(t,t.return,n)}}}function xd(t,e,a){a.props=Ma(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){k(t,e,n)}}function Jn(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(l){k(t,e,l)}}function fe(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(l){k(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){k(t,e,l)}else a.current=null}function Sd(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break t;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(l){k(t,t.return,l)}}function Ou(t,e,a){try{var n=t.stateNode;jv(n,t.type,a,e),n[_t]=e}catch(l){k(t,t.return,l)}}function Ed(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ua(t.type)||t.tag===4}function Du(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Ed(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ua(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ec(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=ze));else if(n!==4&&(n===27&&ua(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(Ec(t,e,a),t=t.sibling;t!==null;)Ec(t,e,a),t=t.sibling}function Si(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(n!==4&&(n===27&&ua(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Si(t,e,a),t=t.sibling;t!==null;)Si(t,e,a),t=t.sibling}function zd(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);zt(e,n,a),e[xt]=t,e[_t]=a}catch(i){k(t,t.return,i)}}var Se=!1,ft=!1,Nu=!1,Vr=typeof WeakSet=="function"?WeakSet:Set,pt=null;function xv(t,e){if(t=t.containerInfo,Dc=_i,t=fs(t),to(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var l=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break t}var u=0,c=-1,o=-1,s=0,p=0,h=t,d=null;e:for(;;){for(var v;h!==a||l!==0&&h.nodeType!==3||(c=u+l),h!==i||n!==0&&h.nodeType!==3||(o=u+n),h.nodeType===3&&(u+=h.nodeValue.length),(v=h.firstChild)!==null;)d=h,h=v;for(;;){if(h===t)break e;if(d===a&&++s===l&&(c=u),d===i&&++p===n&&(o=u),(v=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=v}a=c===-1||o===-1?null:{start:c,end:o}}else a=null}a=a||{start:0,end:0}}else a=null;for(Nc={focusedElem:t,selectionRange:a},_i=!1,pt=e;pt!==null;)if(e=pt,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,pt=t;else for(;pt!==null;){switch(e=pt,i=e.alternate,t=e.flags,e.tag){case 0:if(t&4&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)l=t[a],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if(t&1024&&i!==null){t=void 0,a=e,l=i.memoizedProps,i=i.memoizedState,n=a.stateNode;try{var S=Ma(a.type,l);t=n.getSnapshotBeforeUpdate(S,i),n.__reactInternalSnapshotBeforeUpdate=t}catch(A){k(a,a.return,A)}}break;case 3:if(t&1024){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)_c(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":_c(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(t&1024)throw Error(y(163))}if(t=e.sibling,t!==null){t.return=e.return,pt=t;break}pt=e.return}}function Md(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:ye(t,a),n&4&&El(5,a);break;case 1:if(ye(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(u){k(a,a.return,u)}else{var l=Ma(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(u){k(a,a.return,u)}}n&64&&bd(a),n&512&&Jn(a,a.return);break;case 3:if(ye(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{Os(t,e)}catch(u){k(a,a.return,u)}}break;case 27:e===null&&n&4&&zd(a);case 26:case 5:ye(t,a),e===null&&n&4&&Sd(a),n&512&&Jn(a,a.return);break;case 12:ye(t,a);break;case 31:ye(t,a),n&4&&wd(t,a);break;case 13:ye(t,a),n&4&&Od(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Dv.bind(null,a),$v(t,a))));break;case 22:if(n=a.memoizedState!==null||Se,!n){e=e!==null&&e.memoizedState!==null||ft,l=Se;var i=ft;Se=n,(ft=e)&&!i?be(t,a,(a.subtreeFlags&8772)!==0):ye(t,a),Se=l,ft=i}break;case 30:break;default:ye(t,a)}}function Td(t){var e=t.alternate;e!==null&&(t.alternate=null,Td(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Jc(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var at=null,Dt=!1;function ge(t,e,a){for(a=a.child;a!==null;)Ad(t,e,a),a=a.sibling}function Ad(t,e,a){if(Yt&&typeof Yt.onCommitFiberUnmount=="function")try{Yt.onCommitFiberUnmount(hl,a)}catch{}switch(a.tag){case 26:ft||fe(a,e),ge(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ft||fe(a,e);var n=at,l=Dt;ua(a.type)&&(at=a.stateNode,Dt=!1),ge(t,e,a),In(a.stateNode),at=n,Dt=l;break;case 5:ft||fe(a,e);case 6:if(n=at,l=Dt,at=null,ge(t,e,a),at=n,Dt=l,at!==null)if(Dt)try{(at.nodeType===9?at.body:at.nodeName==="HTML"?at.ownerDocument.body:at).removeChild(a.stateNode)}catch(i){k(a,e,i)}else try{at.removeChild(a.stateNode)}catch(i){k(a,e,i)}break;case 18:at!==null&&(Dt?(t=at,nf(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),hn(t)):nf(at,a.stateNode));break;case 4:n=at,l=Dt,at=a.stateNode.containerInfo,Dt=!0,ge(t,e,a),at=n,Dt=l;break;case 0:case 11:case 14:case 15:na(2,a,e),ft||na(4,a,e),ge(t,e,a);break;case 1:ft||(fe(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&xd(a,e,n)),ge(t,e,a);break;case 21:ge(t,e,a);break;case 22:ft=(n=ft)||a.memoizedState!==null,ge(t,e,a),ft=n;break;default:ge(t,e,a)}}function wd(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{hn(t)}catch(a){k(e,e.return,a)}}}function Od(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{hn(t)}catch(a){k(e,e.return,a)}}function Sv(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Vr),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Vr),e;default:throw Error(y(435,t.tag))}}function Gl(t,e){var a=Sv(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var l=Nv.bind(null,t,n);n.then(l,l)}})}function wt(t,e){var a=e.deletions;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n],i=t,u=e,c=u;t:for(;c!==null;){switch(c.tag){case 27:if(ua(c.type)){at=c.stateNode,Dt=!1;break t}break;case 5:at=c.stateNode,Dt=!1;break t;case 3:case 4:at=c.stateNode.containerInfo,Dt=!0;break t}c=c.return}if(at===null)throw Error(y(160));Ad(i,u,l),at=null,Dt=!1,i=l.alternate,i!==null&&(i.return=null),l.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Dd(e,t),e=e.sibling}var le=null;function Dd(t,e){var a=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:wt(e,t),Ot(t),n&4&&(na(3,t,t.return),El(3,t),na(5,t,t.return));break;case 1:wt(e,t),Ot(t),n&512&&(ft||a===null||fe(a,a.return)),n&64&&Se&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var l=le;if(wt(e,t),Ot(t),n&512&&(ft||a===null||fe(a,a.return)),n&4){var i=a!==null?a.memoizedState:null;if(n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null){t:{n=t.type,a=t.memoizedProps,l=l.ownerDocument||l;e:switch(n){case"title":i=l.getElementsByTagName("title")[0],(!i||i[yl]||i[xt]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=l.createElement(n),l.head.insertBefore(i,l.querySelector("head > title"))),zt(i,n,a),i[xt]=t,gt(i),n=i;break t;case"link":var u=sf("link","href",l).get(n+(a.href||""));if(u){for(var c=0;c<u.length;c++)if(i=u[c],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(c,1);break e}}i=l.createElement(n),zt(i,n,a),l.head.appendChild(i);break;case"meta":if(u=sf("meta","content",l).get(n+(a.content||""))){for(c=0;c<u.length;c++)if(i=u[c],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(c,1);break e}}i=l.createElement(n),zt(i,n,a),l.head.appendChild(i);break;default:throw Error(y(468,n))}i[xt]=t,gt(i),n=i}t.stateNode=n}else df(l,t.type,t.stateNode);else t.stateNode=ff(l,n,t.memoizedProps);else i!==n?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,n===null?df(l,t.type,t.stateNode):ff(l,n,t.memoizedProps)):n===null&&t.stateNode!==null&&Ou(t,t.memoizedProps,a.memoizedProps)}break;case 27:wt(e,t),Ot(t),n&512&&(ft||a===null||fe(a,a.return)),a!==null&&n&4&&Ou(t,t.memoizedProps,a.memoizedProps);break;case 5:if(wt(e,t),Ot(t),n&512&&(ft||a===null||fe(a,a.return)),t.flags&32){l=t.stateNode;try{cn(l,"")}catch(S){k(t,t.return,S)}}n&4&&t.stateNode!=null&&(l=t.memoizedProps,Ou(t,l,a!==null?a.memoizedProps:l)),n&1024&&(Nu=!0);break;case 6:if(wt(e,t),Ot(t),n&4){if(t.stateNode===null)throw Error(y(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n}catch(S){k(t,t.return,S)}}break;case 3:if(ai=null,l=le,le=Di(e.containerInfo),wt(e,t),le=l,Ot(t),n&4&&a!==null&&a.memoizedState.isDehydrated)try{hn(e.containerInfo)}catch(S){k(t,t.return,S)}Nu&&(Nu=!1,Nd(t));break;case 4:n=le,le=Di(t.stateNode.containerInfo),wt(e,t),Ot(t),le=n;break;case 12:wt(e,t),Ot(t);break;case 31:wt(e,t),Ot(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gl(t,n)));break;case 13:wt(e,t),Ot(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ki=Gt()),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gl(t,n)));break;case 22:l=t.memoizedState!==null;var o=a!==null&&a.memoizedState!==null,s=Se,p=ft;if(Se=s||l,ft=p||o,wt(e,t),ft=p,Se=s,Ot(t),n&8192)t:for(e=t.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,l&&(a===null||o||Se||ft||va(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){o=a=e;try{if(i=o.stateNode,l)u=i.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{c=o.stateNode;var h=o.memoizedProps.style,d=h!=null&&h.hasOwnProperty("display")?h.display:null;c.style.display=d==null||typeof d=="boolean"?"":(""+d).trim()}}catch(S){k(o,o.return,S)}}}else if(e.tag===6){if(a===null){o=e;try{o.stateNode.nodeValue=l?"":o.memoizedProps}catch(S){k(o,o.return,S)}}}else if(e.tag===18){if(a===null){o=e;try{var v=o.stateNode;l?lf(v,!0):lf(o.stateNode,!1)}catch(S){k(o,o.return,S)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Gl(t,a))));break;case 19:wt(e,t),Ot(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Gl(t,n)));break;case 30:break;case 21:break;default:wt(e,t),Ot(t)}}function Ot(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(Ed(n)){a=n;break}n=n.return}if(a==null)throw Error(y(160));switch(a.tag){case 27:var l=a.stateNode,i=Du(t);Si(t,i,l);break;case 5:var u=a.stateNode;a.flags&32&&(cn(u,""),a.flags&=-33);var c=Du(t);Si(t,c,u);break;case 3:case 4:var o=a.stateNode.containerInfo,s=Du(t);Ec(t,s,o);break;default:throw Error(y(161))}}catch(p){k(t,t.return,p)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Nd(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;Nd(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function ye(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Md(t,e.alternate,e),e=e.sibling}function va(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:na(4,e,e.return),va(e);break;case 1:fe(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&xd(e,e.return,a),va(e);break;case 27:In(e.stateNode);case 26:case 5:fe(e,e.return),va(e);break;case 22:e.memoizedState===null&&va(e);break;case 30:va(e);break;default:va(e)}t=t.sibling}}function be(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,l=t,i=e,u=i.flags;switch(i.tag){case 0:case 11:case 15:be(l,i,a),El(4,i);break;case 1:if(be(l,i,a),n=i,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(s){k(n,n.return,s)}if(n=i,l=n.updateQueue,l!==null){var c=n.stateNode;try{var o=l.shared.hiddenCallbacks;if(o!==null)for(l.shared.hiddenCallbacks=null,l=0;l<o.length;l++)ws(o[l],c)}catch(s){k(n,n.return,s)}}a&&u&64&&bd(i),Jn(i,i.return);break;case 27:zd(i);case 26:case 5:be(l,i,a),a&&n===null&&u&4&&Sd(i),Jn(i,i.return);break;case 12:be(l,i,a);break;case 31:be(l,i,a),a&&u&4&&wd(l,i);break;case 13:be(l,i,a),a&&u&4&&Od(l,i);break;case 22:i.memoizedState===null&&be(l,i,a),Jn(i,i.return);break;case 30:break;default:be(l,i,a)}e=e.sibling}}function wo(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&xl(a))}function Oo(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&xl(t))}function ne(t,e,a,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Bd(t,e,a,n),e=e.sibling}function Bd(t,e,a,n){var l=e.flags;switch(e.tag){case 0:case 11:case 15:ne(t,e,a,n),l&2048&&El(9,e);break;case 1:ne(t,e,a,n);break;case 3:ne(t,e,a,n),l&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&xl(t)));break;case 12:if(l&2048){ne(t,e,a,n),t=e.stateNode;try{var i=e.memoizedProps,u=i.id,c=i.onPostCommit;typeof c=="function"&&c(u,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(o){k(e,e.return,o)}}else ne(t,e,a,n);break;case 31:ne(t,e,a,n);break;case 13:ne(t,e,a,n);break;case 23:break;case 22:i=e.stateNode,u=e.alternate,e.memoizedState!==null?i._visibility&2?ne(t,e,a,n):$n(t,e):i._visibility&2?ne(t,e,a,n):(i._visibility|=2,La(t,e,a,n,(e.subtreeFlags&10256)!==0||!1)),l&2048&&wo(u,e);break;case 24:ne(t,e,a,n),l&2048&&Oo(e.alternate,e);break;default:ne(t,e,a,n)}}function La(t,e,a,n,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=t,u=e,c=a,o=n,s=u.flags;switch(u.tag){case 0:case 11:case 15:La(i,u,c,o,l),El(8,u);break;case 23:break;case 22:var p=u.stateNode;u.memoizedState!==null?p._visibility&2?La(i,u,c,o,l):$n(i,u):(p._visibility|=2,La(i,u,c,o,l)),l&&s&2048&&wo(u.alternate,u);break;case 24:La(i,u,c,o,l),l&&s&2048&&Oo(u.alternate,u);break;default:La(i,u,c,o,l)}e=e.sibling}}function $n(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,l=n.flags;switch(n.tag){case 22:$n(a,n),l&2048&&wo(n.alternate,n);break;case 24:$n(a,n),l&2048&&Oo(n.alternate,n);break;default:$n(a,n)}e=e.sibling}}var Rn=8192;function Ha(t,e,a){if(t.subtreeFlags&Rn)for(t=t.child;t!==null;)_d(t,e,a),t=t.sibling}function _d(t,e,a){switch(t.tag){case 26:Ha(t,e,a),t.flags&Rn&&t.memoizedState!==null&&ch(a,le,t.memoizedState,t.memoizedProps);break;case 5:Ha(t,e,a);break;case 3:case 4:var n=le;le=Di(t.stateNode.containerInfo),Ha(t,e,a),le=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=Rn,Rn=16777216,Ha(t,e,a),Rn=n):Ha(t,e,a));break;default:Ha(t,e,a)}}function Cd(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Bn(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];pt=n,Hd(n,t)}Cd(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ud(t),t=t.sibling}function Ud(t){switch(t.tag){case 0:case 11:case 15:Bn(t),t.flags&2048&&na(9,t,t.return);break;case 3:Bn(t);break;case 12:Bn(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,ti(t)):Bn(t);break;default:Bn(t)}}function ti(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];pt=n,Hd(n,t)}Cd(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:na(8,e,e.return),ti(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,ti(e));break;default:ti(e)}t=t.sibling}}function Hd(t,e){for(;pt!==null;){var a=pt;switch(a.tag){case 0:case 11:case 15:na(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:xl(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,pt=n;else t:for(a=t;pt!==null;){n=pt;var l=n.sibling,i=n.return;if(Td(n),n===a){pt=null;break t}if(l!==null){l.return=i,pt=l;break t}pt=i}}}var Ev={getCacheForType:function(t){var e=Et(st),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return Et(st).controller.signal}},zv=typeof WeakMap=="function"?WeakMap:Map,X=0,J=null,R=null,G=0,V=0,Ht=null,Qe=!1,Sn=!1,Do=!1,_e=0,it=0,la=0,ba=0,No=0,Rt=0,sn=0,Wn=null,Nt=null,zc=!1,Ki=0,qd=0,Ei=1/0,zi=null,We=null,mt=0,Fe=null,dn=null,we=0,Mc=0,Tc=null,Ld=null,Fn=0,Ac=null;function Xt(){return X&2&&G!==0?G&-G:D.T!==null?_o():Zf()}function Rd(){if(Rt===0)if(!(G&536870912)||j){var t=Bl;Bl<<=1,!(Bl&3932160)&&(Bl=262144),Rt=t}else Rt=536870912;return t=Vt.current,t!==null&&(t.flags|=32),Rt}function Bt(t,e,a){(t===J&&(V===2||V===9)||t.cancelPendingCommit!==null)&&(mn(t,0),Ve(t,G,Rt,!1)),gl(t,a),(!(X&2)||t!==J)&&(t===J&&(!(X&2)&&(ba|=a),it===4&&Ve(t,G,Rt,!1)),me(t))}function Gd(t,e,a){if(X&6)throw Error(y(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||pl(t,e),l=n?Av(t,e):Bu(t,e,!0),i=n;do{if(l===0){Sn&&!n&&Ve(t,e,0,!1);break}else{if(a=t.current.alternate,i&&!Mv(a)){l=Bu(t,e,!1),i=!1;continue}if(l===2){if(i=e,t.errorRecoveryDisabledLanes&i)var u=0;else u=t.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){e=u;t:{var c=t;l=Wn;var o=c.current.memoizedState.isDehydrated;if(o&&(mn(c,u).flags|=256),u=Bu(c,u,!1),u!==2){if(Do&&!o){c.errorRecoveryDisabledLanes|=i,ba|=i,l=4;break t}i=Nt,Nt=l,i!==null&&(Nt===null?Nt=i:Nt.push.apply(Nt,i))}l=u}if(i=!1,l!==2)continue}}if(l===1){mn(t,0),Ve(t,e,0,!0);break}t:{switch(n=t,i=l,i){case 0:case 1:throw Error(y(345));case 4:if((e&4194048)!==e)break;case 6:Ve(n,e,Rt,!Qe);break t;case 2:Nt=null;break;case 3:case 5:break;default:throw Error(y(329))}if((e&62914560)===e&&(l=Ki+300-Gt(),10<l)){if(Ve(n,e,Rt,!Qe),qi(n,0,!0)!==0)break t;we=e,n.timeoutHandle=im(kr.bind(null,n,a,Nt,zi,zc,e,Rt,ba,sn,Qe,i,"Throttled",-0,0),l);break t}kr(n,a,Nt,zi,zc,e,Rt,ba,sn,Qe,i,null,-0,0)}}break}while(!0);me(t)}function kr(t,e,a,n,l,i,u,c,o,s,p,h,d,v){if(t.timeoutHandle=-1,h=e.subtreeFlags,h&8192||(h&16785408)===16785408){h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ze},_d(e,i,h);var S=(i&62914560)===i?Ki-Gt():(i&4194048)===i?qd-Gt():0;if(S=oh(h,S),S!==null){we=i,t.cancelPendingCommit=S(Kr.bind(null,t,e,i,a,n,l,u,c,o,p,h,null,d,v)),Ve(t,i,u,!s);return}}Kr(t,e,i,a,n,l,u,c,o)}function Mv(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var l=a[n],i=l.getSnapshot;l=l.value;try{if(!Qt(i(),l))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ve(t,e,a,n){e&=~No,e&=~ba,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var l=e;0<l;){var i=31-jt(l),u=1<<i;n[i]=-1,l&=~u}a!==0&&Qf(t,a,e)}function Ji(){return X&6?!0:(zl(0),!1)}function Bo(){if(R!==null){if(V===0)var t=R.return;else t=R,Me=Da=null,po(t),en=null,ul=0,t=R;for(;t!==null;)yd(t.alternate,t),t=t.return;R=null}}function mn(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,Vv(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),we=0,Bo(),J=t,R=a=Te(t.current,null),G=e,V=0,Ht=null,Qe=!1,Sn=pl(t,e),Do=!1,sn=Rt=No=ba=la=it=0,Nt=Wn=null,zc=!1,e&8&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var l=31-jt(n),i=1<<l;e|=t[l],n&=~i}return _e=e,Yi(),a}function Yd(t,e){U=null,D.H=ol,e===xn||e===Xi?(e=zr(),V=3):e===oo?(e=zr(),V=4):V=e===To?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ht=e,R===null&&(it=1,bi(t,Ft(e,t.current)))}function jd(){var t=Vt.current;return t===null?!0:(G&4194048)===G?Pt===null:(G&62914560)===G||G&536870912?t===Pt:!1}function Xd(){var t=D.H;return D.H=ol,t===null?ol:t}function Qd(){var t=D.A;return D.A=Ev,t}function Mi(){it=4,Qe||(G&4194048)!==G&&Vt.current!==null||(Sn=!0),!(la&134217727)&&!(ba&134217727)||J===null||Ve(J,G,Rt,!1)}function Bu(t,e,a){var n=X;X|=2;var l=Xd(),i=Qd();(J!==t||G!==e)&&(zi=null,mn(t,e)),e=!1;var u=it;t:do try{if(V!==0&&R!==null){var c=R,o=Ht;switch(V){case 8:Bo(),u=6;break t;case 3:case 2:case 9:case 6:Vt.current===null&&(e=!0);var s=V;if(V=0,Ht=null,Wa(t,c,o,s),a&&Sn){u=0;break t}break;default:s=V,V=0,Ht=null,Wa(t,c,o,s)}}Tv(),u=it;break}catch(p){Yd(t,p)}while(!0);return e&&t.shellSuspendCounter++,Me=Da=null,X=n,D.H=l,D.A=i,R===null&&(J=null,G=0,Yi()),u}function Tv(){for(;R!==null;)Vd(R)}function Av(t,e){var a=X;X|=2;var n=Xd(),l=Qd();J!==t||G!==e?(zi=null,Ei=Gt()+500,mn(t,e)):Sn=pl(t,e);t:do try{if(V!==0&&R!==null){e=R;var i=Ht;e:switch(V){case 1:V=0,Ht=null,Wa(t,e,i,1);break;case 2:case 9:if(Er(i)){V=0,Ht=null,Zr(e);break}e=function(){V!==2&&V!==9||J!==t||(V=7),me(t)},i.then(e,e);break t;case 3:V=7;break t;case 4:V=5;break t;case 7:Er(i)?(V=0,Ht=null,Zr(e)):(V=0,Ht=null,Wa(t,e,i,7));break;case 5:var u=null;switch(R.tag){case 26:u=R.memoizedState;case 5:case 27:var c=R;if(u?fm(u):c.stateNode.complete){V=0,Ht=null;var o=c.sibling;if(o!==null)R=o;else{var s=c.return;s!==null?(R=s,$i(s)):R=null}break e}}V=0,Ht=null,Wa(t,e,i,5);break;case 6:V=0,Ht=null,Wa(t,e,i,6);break;case 8:Bo(),it=6;break t;default:throw Error(y(462))}}wv();break}catch(p){Yd(t,p)}while(!0);return Me=Da=null,D.H=n,D.A=l,X=a,R!==null?0:(J=null,G=0,Yi(),it)}function wv(){for(;R!==null&&!Wm();)Vd(R)}function Vd(t){var e=gd(t.alternate,t,_e);t.memoizedProps=t.pendingProps,e===null?$i(t):R=e}function Zr(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Gr(a,e,e.pendingProps,e.type,void 0,G);break;case 11:e=Gr(a,e,e.pendingProps,e.type.render,e.ref,G);break;case 5:po(e);default:yd(a,e),e=R=ys(e,_e),e=gd(a,e,_e)}t.memoizedProps=t.pendingProps,e===null?$i(t):R=e}function Wa(t,e,a,n){Me=Da=null,po(e),en=null,ul=0;var l=e.return;try{if(hv(t,l,e,a,G)){it=1,bi(t,Ft(a,t.current)),R=null;return}}catch(i){if(l!==null)throw R=l,i;it=1,bi(t,Ft(a,t.current)),R=null;return}e.flags&32768?(j||n===1?t=!0:Sn||G&536870912?t=!1:(Qe=t=!0,(n===2||n===9||n===3||n===6)&&(n=Vt.current,n!==null&&n.tag===13&&(n.flags|=16384))),kd(e,t)):$i(e)}function $i(t){var e=t;do{if(e.flags&32768){kd(e,Qe);return}t=e.return;var a=yv(e.alternate,e,_e);if(a!==null){R=a;return}if(e=e.sibling,e!==null){R=e;return}R=e=t}while(e!==null);it===0&&(it=5)}function kd(t,e){do{var a=bv(t.alternate,t);if(a!==null){a.flags&=32767,R=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){R=t;return}R=t=a}while(t!==null);it=6,R=null}function Kr(t,e,a,n,l,i,u,c,o){t.cancelPendingCommit=null;do Wi();while(mt!==0);if(X&6)throw Error(y(327));if(e!==null){if(e===t.current)throw Error(y(177));if(i=e.lanes|e.childLanes,i|=eo,u0(t,a,i,u,c,o),t===J&&(R=J=null,G=0),dn=e,Fe=t,we=a,Mc=i,Tc=l,Ld=n,e.subtreeFlags&10256||e.flags&10256?(t.callbackNode=null,t.callbackPriority=0,Bv(oi,function(){return Wd(),null})):(t.callbackNode=null,t.callbackPriority=0),n=(e.flags&13878)!==0,e.subtreeFlags&13878||n){n=D.T,D.T=null,l=Q.p,Q.p=2,u=X,X|=4;try{xv(t,e,a)}finally{X=u,Q.p=l,D.T=n}}mt=1,Zd(),Kd(),Jd()}}function Zd(){if(mt===1){mt=0;var t=Fe,e=dn,a=(e.flags&13878)!==0;if(e.subtreeFlags&13878||a){a=D.T,D.T=null;var n=Q.p;Q.p=2;var l=X;X|=4;try{Dd(e,t);var i=Nc,u=fs(t.containerInfo),c=i.focusedElem,o=i.selectionRange;if(u!==c&&c&&c.ownerDocument&&rs(c.ownerDocument.documentElement,c)){if(o!==null&&to(c)){var s=o.start,p=o.end;if(p===void 0&&(p=s),"selectionStart"in c)c.selectionStart=s,c.selectionEnd=Math.min(p,c.value.length);else{var h=c.ownerDocument||document,d=h&&h.defaultView||window;if(d.getSelection){var v=d.getSelection(),S=c.textContent.length,A=Math.min(o.start,S),Y=o.end===void 0?A:Math.min(o.end,S);!v.extend&&A>Y&&(u=Y,Y=A,A=u);var f=hr(c,A),r=hr(c,Y);if(f&&r&&(v.rangeCount!==1||v.anchorNode!==f.node||v.anchorOffset!==f.offset||v.focusNode!==r.node||v.focusOffset!==r.offset)){var m=h.createRange();m.setStart(f.node,f.offset),v.removeAllRanges(),A>Y?(v.addRange(m),v.extend(r.node,r.offset)):(m.setEnd(r.node,r.offset),v.addRange(m))}}}}for(h=[],v=c;v=v.parentNode;)v.nodeType===1&&h.push({element:v,left:v.scrollLeft,top:v.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<h.length;c++){var g=h[c];g.element.scrollLeft=g.left,g.element.scrollTop=g.top}}_i=!!Dc,Nc=Dc=null}finally{X=l,Q.p=n,D.T=a}}t.current=e,mt=2}}function Kd(){if(mt===2){mt=0;var t=Fe,e=dn,a=(e.flags&8772)!==0;if(e.subtreeFlags&8772||a){a=D.T,D.T=null;var n=Q.p;Q.p=2;var l=X;X|=4;try{Md(t,e.alternate,e)}finally{X=l,Q.p=n,D.T=a}}mt=3}}function Jd(){if(mt===4||mt===3){mt=0,Fm();var t=Fe,e=dn,a=we,n=Ld;e.subtreeFlags&10256||e.flags&10256?mt=5:(mt=0,dn=Fe=null,$d(t,t.pendingLanes));var l=t.pendingLanes;if(l===0&&(We=null),Kc(a),e=e.stateNode,Yt&&typeof Yt.onCommitFiberRoot=="function")try{Yt.onCommitFiberRoot(hl,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=D.T,l=Q.p,Q.p=2,D.T=null;try{for(var i=t.onRecoverableError,u=0;u<n.length;u++){var c=n[u];i(c.value,{componentStack:c.stack})}}finally{D.T=e,Q.p=l}}we&3&&Wi(),me(t),l=t.pendingLanes,a&261930&&l&42?t===Ac?Fn++:(Fn=0,Ac=t):Fn=0,zl(0)}}function $d(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,xl(e)))}function Wi(){return Zd(),Kd(),Jd(),Wd()}function Wd(){if(mt!==5)return!1;var t=Fe,e=Mc;Mc=0;var a=Kc(we),n=D.T,l=Q.p;try{Q.p=32>a?32:a,D.T=null,a=Tc,Tc=null;var i=Fe,u=we;if(mt=0,dn=Fe=null,we=0,X&6)throw Error(y(331));var c=X;if(X|=4,Ud(i.current),Bd(i,i.current,u,a),X=c,zl(0,!1),Yt&&typeof Yt.onPostCommitFiberRoot=="function")try{Yt.onPostCommitFiberRoot(hl,i)}catch{}return!0}finally{Q.p=l,D.T=n,$d(t,e)}}function Jr(t,e,a){e=Ft(a,e),e=bc(t.stateNode,e,2),t=$e(t,e,2),t!==null&&(gl(t,2),me(t))}function k(t,e,a){if(t.tag===3)Jr(t,t,a);else for(;e!==null;){if(e.tag===3){Jr(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(We===null||!We.has(n))){t=Ft(a,t),a=sd(2),n=$e(e,a,2),n!==null&&(dd(a,n,e,t),gl(n,2),me(n));break}}e=e.return}}function _u(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new zv;var l=new Set;n.set(e,l)}else l=n.get(e),l===void 0&&(l=new Set,n.set(e,l));l.has(a)||(Do=!0,l.add(a),t=Ov.bind(null,t,e,a),e.then(t,t))}function Ov(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,J===t&&(G&a)===a&&(it===4||it===3&&(G&62914560)===G&&300>Gt()-Ki?!(X&2)&&mn(t,0):No|=a,sn===G&&(sn=0)),me(t)}function Fd(t,e){e===0&&(e=Xf()),t=Oa(t,e),t!==null&&(gl(t,e),me(t))}function Dv(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),Fd(t,a)}function Nv(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(y(314))}n!==null&&n.delete(e),Fd(t,a)}function Bv(t,e){return kc(t,e)}var Ti=null,Ra=null,wc=!1,Ai=!1,Cu=!1,ke=0;function me(t){t!==Ra&&t.next===null&&(Ra===null?Ti=Ra=t:Ra=Ra.next=t),Ai=!0,wc||(wc=!0,Cv())}function zl(t,e){if(!Cu&&Ai){Cu=!0;do for(var a=!1,n=Ti;n!==null;){if(t!==0){var l=n.pendingLanes;if(l===0)var i=0;else{var u=n.suspendedLanes,c=n.pingedLanes;i=(1<<31-jt(42|t)+1)-1,i&=l&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,$r(n,i))}else i=G,i=qi(n,n===J?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),!(i&3)||pl(n,i)||(a=!0,$r(n,i));n=n.next}while(a);Cu=!1}}function _v(){Id()}function Id(){Ai=wc=!1;var t=0;ke!==0&&Qv()&&(t=ke);for(var e=Gt(),a=null,n=Ti;n!==null;){var l=n.next,i=Pd(n,e);i===0?(n.next=null,a===null?Ti=l:a.next=l,l===null&&(Ra=a)):(a=n,(t!==0||i&3)&&(Ai=!0)),n=l}mt!==0&&mt!==5||zl(t),ke!==0&&(ke=0)}function Pd(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,l=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var u=31-jt(i),c=1<<u,o=l[u];o===-1?(!(c&a)||c&n)&&(l[u]=i0(c,e)):o<=e&&(t.expiredLanes|=c),i&=~c}if(e=J,a=G,a=qi(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(V===2||V===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&cu(n),t.callbackNode=null,t.callbackPriority=0;if(!(a&3)||pl(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&cu(n),Kc(a)){case 2:case 8:a=Yf;break;case 32:a=oi;break;case 268435456:a=jf;break;default:a=oi}return n=tm.bind(null,t),a=kc(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&cu(n),t.callbackPriority=2,t.callbackNode=null,2}function tm(t,e){if(mt!==0&&mt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Wi()&&t.callbackNode!==a)return null;var n=G;return n=qi(t,t===J?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(Gd(t,n,e),Pd(t,Gt()),t.callbackNode!=null&&t.callbackNode===a?tm.bind(null,t):null)}function $r(t,e){if(Wi())return null;Gd(t,e,!0)}function Cv(){kv(function(){X&6?kc(Gf,_v):Id()})}function _o(){if(ke===0){var t=on;t===0&&(t=Nl,Nl<<=1,!(Nl&261888)&&(Nl=256)),ke=t}return ke}function Wr(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:kl(""+t)}function Fr(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function Uv(t,e,a,n,l){if(e==="submit"&&a&&a.stateNode===l){var i=Wr((l[_t]||null).action),u=n.submitter;u&&(e=(e=u[_t]||null)?Wr(e.formAction):u.getAttribute("formAction"),e!==null&&(i=e,u=null));var c=new Li("action","action",null,n,l);t.push({event:c,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(ke!==0){var o=u?Fr(l,u):new FormData(l);gc(a,{pending:!0,data:o,method:l.method,action:i},null,o)}}else typeof i=="function"&&(c.preventDefault(),o=u?Fr(l,u):new FormData(l),gc(a,{pending:!0,data:o,method:l.method,action:i},i,o))},currentTarget:l}]})}}for(var Uu=0;Uu<ic.length;Uu++){var Hu=ic[Uu],Hv=Hu.toLowerCase(),qv=Hu[0].toUpperCase()+Hu.slice(1);ie(Hv,"on"+qv)}ie(ds,"onAnimationEnd");ie(ms,"onAnimationIteration");ie(vs,"onAnimationStart");ie("dblclick","onDoubleClick");ie("focusin","onFocus");ie("focusout","onBlur");ie(I0,"onTransitionRun");ie(P0,"onTransitionStart");ie(tv,"onTransitionCancel");ie(hs,"onTransitionEnd");un("onMouseEnter",["mouseout","mouseover"]);un("onMouseLeave",["mouseout","mouseover"]);un("onPointerEnter",["pointerout","pointerover"]);un("onPointerLeave",["pointerout","pointerover"]);Ta("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ta("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ta("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ta("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ta("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ta("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Lv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(rl));function em(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],l=n.event;n=n.listeners;t:{var i=void 0;if(e)for(var u=n.length-1;0<=u;u--){var c=n[u],o=c.instance,s=c.currentTarget;if(c=c.listener,o!==i&&l.isPropagationStopped())break t;i=c,l.currentTarget=s;try{i(l)}catch(p){fi(p)}l.currentTarget=null,i=o}else for(u=0;u<n.length;u++){if(c=n[u],o=c.instance,s=c.currentTarget,c=c.listener,o!==i&&l.isPropagationStopped())break t;i=c,l.currentTarget=s;try{i(l)}catch(p){fi(p)}l.currentTarget=null,i=o}}}}function L(t,e){var a=e[Fu];a===void 0&&(a=e[Fu]=new Set);var n=t+"__bubble";a.has(n)||(am(e,t,2,!1),a.add(n))}function qu(t,e,a){var n=0;e&&(n|=4),am(a,t,n,e)}var Yl="_reactListening"+Math.random().toString(36).slice(2);function Co(t){if(!t[Yl]){t[Yl]=!0,Kf.forEach(function(a){a!=="selectionchange"&&(Lv.has(a)||qu(a,!1,t),qu(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Yl]||(e[Yl]=!0,qu("selectionchange",!1,e))}}function am(t,e,a,n){switch(hm(e)){case 2:var l=sh;break;case 8:l=dh;break;default:l=Lo}a=l.bind(null,e,a,t),l=void 0,!ac||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),n?l!==void 0?t.addEventListener(e,a,{capture:!0,passive:l}):t.addEventListener(e,a,!0):l!==void 0?t.addEventListener(e,a,{passive:l}):t.addEventListener(e,a,!1)}function Lu(t,e,a,n,l){var i=n;if(!(e&1)&&!(e&2)&&n!==null)t:for(;;){if(n===null)return;var u=n.tag;if(u===3||u===4){var c=n.stateNode.containerInfo;if(c===l)break;if(u===4)for(u=n.return;u!==null;){var o=u.tag;if((o===3||o===4)&&u.stateNode.containerInfo===l)return;u=u.return}for(;c!==null;){if(u=ja(c),u===null)return;if(o=u.tag,o===5||o===6||o===26||o===27){n=i=u;continue t}c=c.parentNode}}n=n.return}es(function(){var s=i,p=Wc(a),h=[];t:{var d=ps.get(t);if(d!==void 0){var v=Li,S=t;switch(t){case"keypress":if(Kl(a)===0)break t;case"keydown":case"keyup":v=N0;break;case"focusin":S="focus",v=du;break;case"focusout":S="blur",v=du;break;case"beforeblur":case"afterblur":v=du;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=ir;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=y0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=C0;break;case ds:case ms:case vs:v=S0;break;case hs:v=H0;break;case"scroll":case"scrollend":v=p0;break;case"wheel":v=L0;break;case"copy":case"cut":case"paste":v=z0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=cr;break;case"toggle":case"beforetoggle":v=G0}var A=(e&4)!==0,Y=!A&&(t==="scroll"||t==="scrollend"),f=A?d!==null?d+"Capture":null:d;A=[];for(var r=s,m;r!==null;){var g=r;if(m=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||m===null||f===null||(g=el(r,f),g!=null&&A.push(fl(r,g,m))),Y)break;r=r.return}0<A.length&&(d=new v(d,S,null,a,p),h.push({event:d,listeners:A}))}}if(!(e&7)){t:{if(d=t==="mouseover"||t==="pointerover",v=t==="mouseout"||t==="pointerout",d&&a!==ec&&(S=a.relatedTarget||a.fromElement)&&(ja(S)||S[gn]))break t;if((v||d)&&(d=p.window===p?p:(d=p.ownerDocument)?d.defaultView||d.parentWindow:window,v?(S=a.relatedTarget||a.toElement,v=s,S=S?ja(S):null,S!==null&&(Y=vl(S),A=S.tag,S!==Y||A!==5&&A!==27&&A!==6)&&(S=null)):(v=null,S=s),v!==S)){if(A=ir,g="onMouseLeave",f="onMouseEnter",r="mouse",(t==="pointerout"||t==="pointerover")&&(A=cr,g="onPointerLeave",f="onPointerEnter",r="pointer"),Y=v==null?d:qn(v),m=S==null?d:qn(S),d=new A(g,r+"leave",v,a,p),d.target=Y,d.relatedTarget=m,g=null,ja(p)===s&&(A=new A(f,r+"enter",S,a,p),A.target=m,A.relatedTarget=Y,g=A),Y=g,v&&S)e:{for(A=Rv,f=v,r=S,m=0,g=f;g;g=A(g))m++;g=0;for(var T=r;T;T=A(T))g++;for(;0<m-g;)f=A(f),m--;for(;0<g-m;)r=A(r),g--;for(;m--;){if(f===r||r!==null&&f===r.alternate){A=f;break e}f=A(f),r=A(r)}A=null}else A=null;v!==null&&Ir(h,d,v,A,!1),S!==null&&Y!==null&&Ir(h,Y,S,A,!0)}}t:{if(d=s?qn(s):window,v=d.nodeName&&d.nodeName.toLowerCase(),v==="select"||v==="input"&&d.type==="file")var _=sr;else if(fr(d))if(cs)_=$0;else{_=K0;var E=Z0}else v=d.nodeName,!v||v.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?s&&$c(s.elementType)&&(_=sr):_=J0;if(_&&(_=_(t,s))){us(h,_,a,p);break t}E&&E(t,d,s),t==="focusout"&&s&&d.type==="number"&&s.memoizedProps.value!=null&&tc(d,"number",d.value)}switch(E=s?qn(s):window,t){case"focusin":(fr(E)||E.contentEditable==="true")&&(Va=E,nc=s,Xn=null);break;case"focusout":Xn=nc=Va=null;break;case"mousedown":lc=!0;break;case"contextmenu":case"mouseup":case"dragend":lc=!1,pr(h,a,p);break;case"selectionchange":if(F0)break;case"keydown":case"keyup":pr(h,a,p)}var w;if(Pc)t:{switch(t){case"compositionstart":var C="onCompositionStart";break t;case"compositionend":C="onCompositionEnd";break t;case"compositionupdate":C="onCompositionUpdate";break t}C=void 0}else Qa?ls(t,a)&&(C="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(C="onCompositionStart");C&&(ns&&a.locale!=="ko"&&(Qa||C!=="onCompositionStart"?C==="onCompositionEnd"&&Qa&&(w=as()):(Xe=p,Fc="value"in Xe?Xe.value:Xe.textContent,Qa=!0)),E=wi(s,C),0<E.length&&(C=new ur(C,t,null,a,p),h.push({event:C,listeners:E}),w?C.data=w:(w=is(a),w!==null&&(C.data=w)))),(w=j0?X0(t,a):Q0(t,a))&&(C=wi(s,"onBeforeInput"),0<C.length&&(E=new ur("onBeforeInput","beforeinput",null,a,p),h.push({event:E,listeners:C}),E.data=w)),Uv(h,t,s,a,p)}em(h,e)})}function fl(t,e,a){return{instance:t,listener:e,currentTarget:a}}function wi(t,e){for(var a=e+"Capture",n=[];t!==null;){var l=t,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=el(t,a),l!=null&&n.unshift(fl(t,l,i)),l=el(t,e),l!=null&&n.push(fl(t,l,i))),t.tag===3)return n;t=t.return}return[]}function Rv(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Ir(t,e,a,n,l){for(var i=e._reactName,u=[];a!==null&&a!==n;){var c=a,o=c.alternate,s=c.stateNode;if(c=c.tag,o!==null&&o===n)break;c!==5&&c!==26&&c!==27||s===null||(o=s,l?(s=el(a,i),s!=null&&u.unshift(fl(a,s,o))):l||(s=el(a,i),s!=null&&u.push(fl(a,s,o)))),a=a.return}u.length!==0&&t.push({event:e,listeners:u})}var Gv=/\r\n?/g,Yv=/\u0000|\uFFFD/g;function Pr(t){return(typeof t=="string"?t:""+t).replace(Gv,`
`).replace(Yv,"")}function nm(t,e){return e=Pr(e),Pr(t)===e}function Z(t,e,a,n,l,i){switch(a){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||cn(t,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&cn(t,""+n);break;case"className":Cl(t,"class",n);break;case"tabIndex":Cl(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Cl(t,a,n);break;case"style":ts(t,n,i);break;case"data":if(e!=="object"){Cl(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=kl(""+n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(e!=="input"&&Z(t,e,"name",l.name,l,null),Z(t,e,"formEncType",l.formEncType,l,null),Z(t,e,"formMethod",l.formMethod,l,null),Z(t,e,"formTarget",l.formTarget,l,null)):(Z(t,e,"encType",l.encType,l,null),Z(t,e,"method",l.method,l,null),Z(t,e,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=kl(""+n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=ze);break;case"onScroll":n!=null&&L("scroll",t);break;case"onScrollEnd":n!=null&&L("scrollend",t);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(y(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(y(60));t.innerHTML=a}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=kl(""+n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""+n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":L("beforetoggle",t),L("toggle",t),Vl(t,"popover",n);break;case"xlinkActuate":he(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":he(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":he(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":he(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":he(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":he(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":he(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":he(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":he(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Vl(t,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=v0.get(a)||a,Vl(t,a,n))}}function Oc(t,e,a,n,l,i){switch(a){case"style":ts(t,n,i);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(y(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(y(60));t.innerHTML=a}}break;case"children":typeof n=="string"?cn(t,n):(typeof n=="number"||typeof n=="bigint")&&cn(t,""+n);break;case"onScroll":n!=null&&L("scroll",t);break;case"onScrollEnd":n!=null&&L("scrollend",t);break;case"onClick":n!=null&&(t.onclick=ze);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Jf.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),e=a.slice(2,l?a.length-7:void 0),i=t[_t]||null,i=i!=null?i[a]:null,typeof i=="function"&&t.removeEventListener(e,i,l),typeof n=="function")){typeof i!="function"&&i!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,n,l);break t}a in t?t[a]=n:n===!0?t.setAttribute(a,""):Vl(t,a,n)}}}function zt(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":L("error",t),L("load",t);var n=!1,l=!1,i;for(i in a)if(a.hasOwnProperty(i)){var u=a[i];if(u!=null)switch(i){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(y(137,e));default:Z(t,e,i,u,a,null)}}l&&Z(t,e,"srcSet",a.srcSet,a,null),n&&Z(t,e,"src",a.src,a,null);return;case"input":L("invalid",t);var c=i=u=l=null,o=null,s=null;for(n in a)if(a.hasOwnProperty(n)){var p=a[n];if(p!=null)switch(n){case"name":l=p;break;case"type":u=p;break;case"checked":o=p;break;case"defaultChecked":s=p;break;case"value":i=p;break;case"defaultValue":c=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(y(137,e));break;default:Z(t,e,n,p,a,null)}}Ff(t,i,c,o,s,u,l,!1);return;case"select":L("invalid",t),n=u=i=null;for(l in a)if(a.hasOwnProperty(l)&&(c=a[l],c!=null))switch(l){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":n=c;default:Z(t,e,l,c,a,null)}e=i,a=u,t.multiple=!!n,e!=null?Ia(t,!!n,e,!1):a!=null&&Ia(t,!!n,a,!0);return;case"textarea":L("invalid",t),i=l=n=null;for(u in a)if(a.hasOwnProperty(u)&&(c=a[u],c!=null))switch(u){case"value":n=c;break;case"defaultValue":l=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(y(91));break;default:Z(t,e,u,c,a,null)}Pf(t,n,l,i);return;case"option":for(o in a)if(a.hasOwnProperty(o)&&(n=a[o],n!=null))switch(o){case"selected":t.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Z(t,e,o,n,a,null)}return;case"dialog":L("beforetoggle",t),L("toggle",t),L("cancel",t),L("close",t);break;case"iframe":case"object":L("load",t);break;case"video":case"audio":for(n=0;n<rl.length;n++)L(rl[n],t);break;case"image":L("error",t),L("load",t);break;case"details":L("toggle",t);break;case"embed":case"source":case"link":L("error",t),L("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(s in a)if(a.hasOwnProperty(s)&&(n=a[s],n!=null))switch(s){case"children":case"dangerouslySetInnerHTML":throw Error(y(137,e));default:Z(t,e,s,n,a,null)}return;default:if($c(e)){for(p in a)a.hasOwnProperty(p)&&(n=a[p],n!==void 0&&Oc(t,e,p,n,a,void 0));return}}for(c in a)a.hasOwnProperty(c)&&(n=a[c],n!=null&&Z(t,e,c,n,a,null))}function jv(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,u=null,c=null,o=null,s=null,p=null;for(v in a){var h=a[v];if(a.hasOwnProperty(v)&&h!=null)switch(v){case"checked":break;case"value":break;case"defaultValue":o=h;default:n.hasOwnProperty(v)||Z(t,e,v,null,n,h)}}for(var d in n){var v=n[d];if(h=a[d],n.hasOwnProperty(d)&&(v!=null||h!=null))switch(d){case"type":i=v;break;case"name":l=v;break;case"checked":s=v;break;case"defaultChecked":p=v;break;case"value":u=v;break;case"defaultValue":c=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(y(137,e));break;default:v!==h&&Z(t,e,d,v,n,h)}}Pu(t,u,c,o,s,p,i,l);return;case"select":v=u=c=d=null;for(i in a)if(o=a[i],a.hasOwnProperty(i)&&o!=null)switch(i){case"value":break;case"multiple":v=o;default:n.hasOwnProperty(i)||Z(t,e,i,null,n,o)}for(l in n)if(i=n[l],o=a[l],n.hasOwnProperty(l)&&(i!=null||o!=null))switch(l){case"value":d=i;break;case"defaultValue":c=i;break;case"multiple":u=i;default:i!==o&&Z(t,e,l,i,n,o)}e=c,a=u,n=v,d!=null?Ia(t,!!a,d,!1):!!n!=!!a&&(e!=null?Ia(t,!!a,e,!0):Ia(t,!!a,a?[]:"",!1));return;case"textarea":v=d=null;for(c in a)if(l=a[c],a.hasOwnProperty(c)&&l!=null&&!n.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:Z(t,e,c,null,n,l)}for(u in n)if(l=n[u],i=a[u],n.hasOwnProperty(u)&&(l!=null||i!=null))switch(u){case"value":d=l;break;case"defaultValue":v=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(y(91));break;default:l!==i&&Z(t,e,u,l,n,i)}If(t,d,v);return;case"option":for(var S in a)if(d=a[S],a.hasOwnProperty(S)&&d!=null&&!n.hasOwnProperty(S))switch(S){case"selected":t.selected=!1;break;default:Z(t,e,S,null,n,d)}for(o in n)if(d=n[o],v=a[o],n.hasOwnProperty(o)&&d!==v&&(d!=null||v!=null))switch(o){case"selected":t.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:Z(t,e,o,d,n,v)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var A in a)d=a[A],a.hasOwnProperty(A)&&d!=null&&!n.hasOwnProperty(A)&&Z(t,e,A,null,n,d);for(s in n)if(d=n[s],v=a[s],n.hasOwnProperty(s)&&d!==v&&(d!=null||v!=null))switch(s){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(y(137,e));break;default:Z(t,e,s,d,n,v)}return;default:if($c(e)){for(var Y in a)d=a[Y],a.hasOwnProperty(Y)&&d!==void 0&&!n.hasOwnProperty(Y)&&Oc(t,e,Y,void 0,n,d);for(p in n)d=n[p],v=a[p],!n.hasOwnProperty(p)||d===v||d===void 0&&v===void 0||Oc(t,e,p,d,n,v);return}}for(var f in a)d=a[f],a.hasOwnProperty(f)&&d!=null&&!n.hasOwnProperty(f)&&Z(t,e,f,null,n,d);for(h in n)d=n[h],v=a[h],!n.hasOwnProperty(h)||d===v||d==null&&v==null||Z(t,e,h,d,n,v)}function tf(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Xv(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var l=a[n],i=l.transferSize,u=l.initiatorType,c=l.duration;if(i&&c&&tf(u)){for(u=0,c=l.responseEnd,n+=1;n<a.length;n++){var o=a[n],s=o.startTime;if(s>c)break;var p=o.transferSize,h=o.initiatorType;p&&tf(h)&&(o=o.responseEnd,u+=p*(o<c?1:(c-s)/(o-s)))}if(--n,e+=8*(i+u)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Dc=null,Nc=null;function Oi(t){return t.nodeType===9?t:t.ownerDocument}function ef(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function lm(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Bc(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ru=null;function Qv(){var t=window.event;return t&&t.type==="popstate"?t===Ru?!1:(Ru=t,!0):(Ru=null,!1)}var im=typeof setTimeout=="function"?setTimeout:void 0,Vv=typeof clearTimeout=="function"?clearTimeout:void 0,af=typeof Promise=="function"?Promise:void 0,kv=typeof queueMicrotask=="function"?queueMicrotask:typeof af<"u"?function(t){return af.resolve(null).then(t).catch(Zv)}:im;function Zv(t){setTimeout(function(){throw t})}function ua(t){return t==="head"}function nf(t,e){var a=e,n=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(l),hn(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")In(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,In(a);for(var i=a.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[yl]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=u}}else a==="body"&&In(t.ownerDocument.body);a=l}while(a);hn(e)}function lf(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function _c(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":_c(a),Jc(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function Kv(t,e,a,n){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[yl])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=te(t.nextSibling),t===null)break}return null}function Jv(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=te(t.nextSibling),t===null))return null;return t}function um(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=te(t.nextSibling),t===null))return null;return t}function Cc(t){return t.data==="$?"||t.data==="$~"}function Uc(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function $v(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function te(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Hc=null;function uf(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return te(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function cf(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function cm(t,e,a){switch(e=Oi(a),t){case"html":if(t=e.documentElement,!t)throw Error(y(452));return t;case"head":if(t=e.head,!t)throw Error(y(453));return t;case"body":if(t=e.body,!t)throw Error(y(454));return t;default:throw Error(y(451))}}function In(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Jc(t)}var ee=new Map,of=new Set;function Di(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Ce=Q.d;Q.d={f:Wv,r:Fv,D:Iv,C:Pv,L:th,m:eh,X:nh,S:ah,M:lh};function Wv(){var t=Ce.f(),e=Ji();return t||e}function Fv(t){var e=yn(t);e!==null&&e.tag===5&&e.type==="form"?td(e):Ce.r(t)}var En=typeof document>"u"?null:document;function om(t,e,a){var n=En;if(n&&typeof e=="string"&&e){var l=Wt(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),of.has(l)||(of.add(l),t={rel:t,crossOrigin:a,href:e},n.querySelector(l)===null&&(e=n.createElement("link"),zt(e,"link",t),gt(e),n.head.appendChild(e)))}}function Iv(t){Ce.D(t),om("dns-prefetch",t,null)}function Pv(t,e){Ce.C(t,e),om("preconnect",t,e)}function th(t,e,a){Ce.L(t,e,a);var n=En;if(n&&t&&e){var l='link[rel="preload"][as="'+Wt(e)+'"]';e==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+Wt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+Wt(a.imageSizes)+'"]')):l+='[href="'+Wt(t)+'"]';var i=l;switch(e){case"style":i=vn(t);break;case"script":i=zn(t)}ee.has(i)||(t=tt({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),ee.set(i,t),n.querySelector(l)!==null||e==="style"&&n.querySelector(Ml(i))||e==="script"&&n.querySelector(Tl(i))||(e=n.createElement("link"),zt(e,"link",t),gt(e),n.head.appendChild(e)))}}function eh(t,e){Ce.m(t,e);var a=En;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Wt(n)+'"][href="'+Wt(t)+'"]',i=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=zn(t)}if(!ee.has(i)&&(t=tt({rel:"modulepreload",href:t},e),ee.set(i,t),a.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Tl(i)))return}n=a.createElement("link"),zt(n,"link",t),gt(n),a.head.appendChild(n)}}}function ah(t,e,a){Ce.S(t,e,a);var n=En;if(n&&t){var l=Fa(n).hoistableStyles,i=vn(t);e=e||"default";var u=l.get(i);if(!u){var c={loading:0,preload:null};if(u=n.querySelector(Ml(i)))c.loading=5;else{t=tt({rel:"stylesheet",href:t,"data-precedence":e},a),(a=ee.get(i))&&Uo(t,a);var o=u=n.createElement("link");gt(o),zt(o,"link",t),o._p=new Promise(function(s,p){o.onload=s,o.onerror=p}),o.addEventListener("load",function(){c.loading|=1}),o.addEventListener("error",function(){c.loading|=2}),c.loading|=4,ei(u,e,n)}u={type:"stylesheet",instance:u,count:1,state:c},l.set(i,u)}}}function nh(t,e){Ce.X(t,e);var a=En;if(a&&t){var n=Fa(a).hoistableScripts,l=zn(t),i=n.get(l);i||(i=a.querySelector(Tl(l)),i||(t=tt({src:t,async:!0},e),(e=ee.get(l))&&Ho(t,e),i=a.createElement("script"),gt(i),zt(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function lh(t,e){Ce.M(t,e);var a=En;if(a&&t){var n=Fa(a).hoistableScripts,l=zn(t),i=n.get(l);i||(i=a.querySelector(Tl(l)),i||(t=tt({src:t,async:!0,type:"module"},e),(e=ee.get(l))&&Ho(t,e),i=a.createElement("script"),gt(i),zt(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function rf(t,e,a,n){var l=(l=Ze.current)?Di(l):null;if(!l)throw Error(y(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=vn(a.href),a=Fa(l).hoistableStyles,n=a.get(e),n||(n={type:"style",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=vn(a.href);var i=Fa(l).hoistableStyles,u=i.get(t);if(u||(l=l.ownerDocument||l,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,u),(i=l.querySelector(Ml(t)))&&!i._p&&(u.instance=i,u.state.loading=5),ee.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ee.set(t,a),i||ih(l,t,a,u.state))),e&&n===null)throw Error(y(528,""));return u}if(e&&n!==null)throw Error(y(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=zn(a),a=Fa(l).hoistableScripts,n=a.get(e),n||(n={type:"script",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(y(444,t))}}function vn(t){return'href="'+Wt(t)+'"'}function Ml(t){return'link[rel="stylesheet"]['+t+"]"}function rm(t){return tt({},t,{"data-precedence":t.precedence,precedence:null})}function ih(t,e,a,n){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=t.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),zt(e,"link",a),gt(e),t.head.appendChild(e))}function zn(t){return'[src="'+Wt(t)+'"]'}function Tl(t){return"script[async]"+t}function ff(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+Wt(a.href)+'"]');if(n)return e.instance=n,gt(n),n;var l=tt({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),gt(n),zt(n,"style",l),ei(n,a.precedence,t),e.instance=n;case"stylesheet":l=vn(a.href);var i=t.querySelector(Ml(l));if(i)return e.state.loading|=4,e.instance=i,gt(i),i;n=rm(a),(l=ee.get(l))&&Uo(n,l),i=(t.ownerDocument||t).createElement("link"),gt(i);var u=i;return u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),zt(i,"link",n),e.state.loading|=4,ei(i,a.precedence,t),e.instance=i;case"script":return i=zn(a.src),(l=t.querySelector(Tl(i)))?(e.instance=l,gt(l),l):(n=a,(l=ee.get(i))&&(n=tt({},a),Ho(n,l)),t=t.ownerDocument||t,l=t.createElement("script"),gt(l),zt(l,"link",n),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(y(443,e.type))}else e.type==="stylesheet"&&!(e.state.loading&4)&&(n=e.instance,e.state.loading|=4,ei(n,a.precedence,t));return e.instance}function ei(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,i=l,u=0;u<n.length;u++){var c=n[u];if(c.dataset.precedence===e)i=c;else if(i!==l)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Uo(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Ho(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var ai=null;function sf(t,e,a){if(ai===null){var n=new Map,l=ai=new Map;l.set(a,n)}else l=ai,n=l.get(a),n||(n=new Map,l.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var i=a[l];if(!(i[yl]||i[xt]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(e)||"";u=t+u;var c=n.get(u);c?c.push(i):n.set(u,[i])}}return n}function df(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function uh(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function fm(t){return!(t.type==="stylesheet"&&!(t.state.loading&3))}function ch(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&!(a.state.loading&4)){if(a.instance===null){var l=vn(n.href),i=e.querySelector(Ml(l));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Ni.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=i,gt(i);return}i=e.ownerDocument||e,n=rm(n),(l=ee.get(l))&&Uo(n,l),i=i.createElement("link"),gt(i);var u=i;u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),zt(i,"link",n),a.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&!(a.state.loading&3)&&(t.count++,a=Ni.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Gu=0;function oh(t,e){return t.stylesheets&&t.count===0&&ni(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&ni(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&&Gu===0&&(Gu=62500*Xv());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ni(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>Gu?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(l)}}:null}function Ni(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ni(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Bi=null;function ni(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Bi=new Map,e.forEach(rh,t),Bi=null,Ni.call(t))}function rh(t,e){if(!(e.state.loading&4)){var a=Bi.get(t);if(a)var n=a.get(null);else{a=new Map,Bi.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var u=l[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),n=u)}n&&a.set(null,n)}l=e.instance,u=l.getAttribute("data-precedence"),i=a.get(u)||n,i===n&&a.set(null,l),a.set(u,l),this.count++,n=Ni.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),i?i.parentNode.insertBefore(l,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var sl={$$typeof:Ee,Provider:null,Consumer:null,_currentValue:ha,_currentValue2:ha,_threadCount:0};function fh(t,e,a,n,l,i,u,c,o){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ou(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ou(0),this.hiddenUpdates=ou(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function sm(t,e,a,n,l,i,u,c,o,s,p,h){return t=new fh(t,e,a,u,o,s,p,h,c),e=1,i===!0&&(e|=24),i=Lt(3,null,null,e),t.current=i,i.stateNode=t,e=uo(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:n,isDehydrated:a,cache:e},ro(i),t}function dm(t){return t?(t=Ka,t):Ka}function mm(t,e,a,n,l,i){l=dm(l),n.context===null?n.context=l:n.pendingContext=l,n=Je(e),n.payload={element:a},i=i===void 0?null:i,i!==null&&(n.callback=i),a=$e(t,n,e),a!==null&&(Bt(a,t,e),Vn(a,t,e))}function mf(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function qo(t,e){mf(t,e),(t=t.alternate)&&mf(t,e)}function vm(t){if(t.tag===13||t.tag===31){var e=Oa(t,67108864);e!==null&&Bt(e,t,67108864),qo(t,67108864)}}function vf(t){if(t.tag===13||t.tag===31){var e=Xt();e=Zc(e);var a=Oa(t,e);a!==null&&Bt(a,t,e),qo(t,e)}}var _i=!0;function sh(t,e,a,n){var l=D.T;D.T=null;var i=Q.p;try{Q.p=2,Lo(t,e,a,n)}finally{Q.p=i,D.T=l}}function dh(t,e,a,n){var l=D.T;D.T=null;var i=Q.p;try{Q.p=8,Lo(t,e,a,n)}finally{Q.p=i,D.T=l}}function Lo(t,e,a,n){if(_i){var l=qc(n);if(l===null)Lu(t,e,n,Ci,a),hf(t,n);else if(vh(l,t,e,a,n))n.stopPropagation();else if(hf(t,n),e&4&&-1<mh.indexOf(t)){for(;l!==null;){var i=yn(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=da(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var o=1<<31-jt(u);c.entanglements[1]|=o,u&=~o}me(i),!(X&6)&&(Ei=Gt()+500,zl(0))}}break;case 31:case 13:c=Oa(i,2),c!==null&&Bt(c,i,2),Ji(),qo(i,2)}if(i=qc(n),i===null&&Lu(t,e,n,Ci,a),i===l)break;l=i}l!==null&&n.stopPropagation()}else Lu(t,e,n,null,a)}}function qc(t){return t=Wc(t),Ro(t)}var Ci=null;function Ro(t){if(Ci=null,t=ja(t),t!==null){var e=vl(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=Uf(e),t!==null)return t;t=null}else if(a===31){if(t=Hf(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Ci=t,null}function hm(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Im()){case Gf:return 2;case Yf:return 8;case oi:case Pm:return 32;case jf:return 268435456;default:return 32}default:return 32}}var Lc=!1,Ie=null,Pe=null,ta=null,dl=new Map,ml=new Map,Ye=[],mh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function hf(t,e){switch(t){case"focusin":case"focusout":Ie=null;break;case"dragenter":case"dragleave":Pe=null;break;case"mouseover":case"mouseout":ta=null;break;case"pointerover":case"pointerout":dl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ml.delete(e.pointerId)}}function _n(t,e,a,n,l,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:i,targetContainers:[l]},e!==null&&(e=yn(e),e!==null&&vm(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function vh(t,e,a,n,l){switch(e){case"focusin":return Ie=_n(Ie,t,e,a,n,l),!0;case"dragenter":return Pe=_n(Pe,t,e,a,n,l),!0;case"mouseover":return ta=_n(ta,t,e,a,n,l),!0;case"pointerover":var i=l.pointerId;return dl.set(i,_n(dl.get(i)||null,t,e,a,n,l)),!0;case"gotpointercapture":return i=l.pointerId,ml.set(i,_n(ml.get(i)||null,t,e,a,n,l)),!0}return!1}function pm(t){var e=ja(t.target);if(e!==null){var a=vl(e);if(a!==null){if(e=a.tag,e===13){if(e=Uf(a),e!==null){t.blockedOn=e,Io(t.priority,function(){vf(a)});return}}else if(e===31){if(e=Hf(a),e!==null){t.blockedOn=e,Io(t.priority,function(){vf(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function li(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=qc(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);ec=n,a.target.dispatchEvent(n),ec=null}else return e=yn(a),e!==null&&vm(e),t.blockedOn=a,!1;e.shift()}return!0}function pf(t,e,a){li(t)&&a.delete(e)}function hh(){Lc=!1,Ie!==null&&li(Ie)&&(Ie=null),Pe!==null&&li(Pe)&&(Pe=null),ta!==null&&li(ta)&&(ta=null),dl.forEach(pf),ml.forEach(pf)}function jl(t,e){t.blockedOn===e&&(t.blockedOn=null,Lc||(Lc=!0,vt.unstable_scheduleCallback(vt.unstable_NormalPriority,hh)))}var Xl=null;function gf(t){Xl!==t&&(Xl=t,vt.unstable_scheduleCallback(vt.unstable_NormalPriority,function(){Xl===t&&(Xl=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],l=t[e+2];if(typeof n!="function"){if(Ro(n||a)===null)continue;break}var i=yn(a);i!==null&&(t.splice(e,3),e-=3,gc(i,{pending:!0,data:l,method:a.method,action:n},n,l))}}))}function hn(t){function e(o){return jl(o,t)}Ie!==null&&jl(Ie,t),Pe!==null&&jl(Pe,t),ta!==null&&jl(ta,t),dl.forEach(e),ml.forEach(e);for(var a=0;a<Ye.length;a++){var n=Ye[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Ye.length&&(a=Ye[0],a.blockedOn===null);)pm(a),a.blockedOn===null&&Ye.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var l=a[n],i=a[n+1],u=l[_t]||null;if(typeof i=="function")u||gf(a);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(l=i,u=i[_t]||null)c=u.formAction;else if(Ro(l)!==null)continue}else c=u.action;typeof c=="function"?a[n+1]=c:(a.splice(n,3),n-=3),gf(a)}}}function gm(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return l=u})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Go(t){this._internalRoot=t}Fi.prototype.render=Go.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(y(409));var a=e.current,n=Xt();mm(a,n,t,e,null,null)};Fi.prototype.unmount=Go.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;mm(t.current,2,null,t,null,null),Ji(),e[gn]=null}};function Fi(t){this._internalRoot=t}Fi.prototype.unstable_scheduleHydration=function(t){if(t){var e=Zf();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Ye.length&&e!==0&&e<Ye[a].priority;a++);Ye.splice(a,0,t),a===0&&pm(t)}};var yf=_f.version;if(yf!=="19.2.7")throw Error(y(527,yf,"19.2.7"));Q.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(y(188)):(t=Object.keys(t).join(","),Error(y(268,t)));return t=km(e),t=t!==null?qf(t):null,t=t===null?null:t.stateNode,t};var ph={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:D,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ql.isDisabled&&Ql.supportsFiber)try{hl=Ql.inject(ph),Yt=Ql}catch{}}Ui.createRoot=function(t,e){if(!Cf(t))throw Error(y(299));var a=!1,n="",l=od,i=rd,u=fd;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(u=e.onRecoverableError)),e=sm(t,1,!1,null,null,a,n,null,l,i,u,gm),t[gn]=e.current,Co(t),new Go(e)};Ui.hydrateRoot=function(t,e,a){if(!Cf(t))throw Error(y(299));var n=!1,l="",i=od,u=rd,c=fd,o=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError),a.formState!==void 0&&(o=a.formState)),e=sm(t,1,!0,e,a??null,n,l,o,i,u,c,gm),e.context=dm(null),a=e.current,n=Xt(),n=Zc(n),l=Je(n),l.callback=null,$e(a,l,n),a=n,e.current.lanes=a,gl(e,a),me(e),t[gn]=e.current,Co(t),new Fi(e)};Ui.version="19.2.7";function ym(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ym)}catch(t){console.error(t)}}ym(),Af.exports=Ui;var gh=Af.exports;const bm=`<!DOCTYPE html>
<html lang="en" class="loader-locked">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>Fahad &amp; Nimra Dewan — Our Nikkah</title>
<meta name="description" content="Together with our families, we joyfully invite you to celebrate our Nikkah — Saturday 8 August 2026, Marry Banquet, Lodhran.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Fahad &amp; Nimra — Nikkah Invitation">
<meta property="og:title" content="Fahad &amp; Nimra Dewan — Our Nikkah">
<meta property="og:description" content="You are cordially invited to the Nikkah ceremony of Fahad Gul &amp; Nimra Dewan. Saturday, 08 August 2026 · 7:00 PM · Marry Banquet, Lodhran.">
<meta property="og:image" content="/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Fahad &amp; Nimra Dewan — Our Nikkah">
<meta name="twitter:description" content="You are cordially invited to the Nikkah ceremony of Fahad Gul &amp; Nimra Dewan. Saturday, 08 August 2026 · 7:00 PM · Marry Banquet, Lodhran.">
<meta name="twitter:image" content="/og-image.jpg">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,500&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,500&family=Jost:wght@300;400;500;600;700&family=Amiri+Quran&family=Aref+Ruqaa:wght@400;700&display=swap" rel="stylesheet">

<style>
  :root{
    --ivory:#FFFDF8;
    --gold:#D4AF37;
    --gold-bright:#e8c15c;
    --gold-soft: rgba(212,175,55,0.35);
    --champagne:#F7E7CE;
    --beige:#F5EFE6;
    --emerald:#0F5132;
    --emerald-deep:#0a3a24;
    --black:#1A1A1A;
    --ink:#241f18;
    --ink-soft:#5a5245;
    --card: rgba(255,255,255,0.6);
    --card-border: rgba(212,175,55,0.4);
    --shadow-soft: 0 20px 60px rgba(15,81,50,0.10);
    --nav-h: 68px;
    --mobile-bar-h: 66px;
  }
  html[data-theme="dark"]{
    --ivory:#141210;
    --champagne:#2a2320;
    --beige:#1d1a16;
    --ink:#f4ecdc;
    --ink-soft:#c9bda3;
    --card: rgba(32,28,22,0.6);
    --card-border: rgba(212,175,55,0.35);
    --shadow-soft: 0 20px 60px rgba(0,0,0,0.45);
  }
  *{box-sizing:border-box;}
  html, body{
    max-width:100% !important;
    overflow-x:clip !important;
  }
  html{scroll-behavior:smooth; scroll-padding-top:80px;}
  body{
    margin:0;
    background:var(--ivory);
    color:var(--ink);
    font-family:'Jost', sans-serif;
    font-weight:300;
    transition:background .6s ease, color .6s ease;
    padding-bottom:0;
  }
  body.has-mobilebar{ padding-bottom:var(--mobile-bar-h); }
  ::selection{ background:var(--gold-soft); }
  h1,h2,h3,.serif{ font-family:'Playfair Display', serif; }
  .cormorant{ font-family:'Cormorant Garamond', serif; }
  .arabic{ font-family:'Amiri Quran', serif; }
  .arabic-deco{ font-family:'Aref Ruqaa', serif; }
  .gold-text{ color:var(--gold); }
  .emerald-text{ color:var(--emerald); }
  html[data-theme="dark"] .emerald-text{ color:var(--gold-bright); }
  a{ color:inherit; text-decoration:none; }
  button{ font-family:inherit; cursor:pointer; }
  img,svg{ display:block; }

  /* ============ scroll progress ============ */
  #scrollbar{
    position:fixed; top:0; left:0; height:3px; width:0%; z-index:9000;
    background:linear-gradient(90deg, var(--emerald), var(--gold));
    transition:width .1s linear;
  }

  /* ============ reveal utilities ============ */
  .reveal{ opacity:0; transform:translateY(40px); transition:opacity .9s cubic-bezier(.16,.84,.44,1), transform .9s cubic-bezier(.16,.84,.44,1); }
  .reveal.in{ opacity:1; transform:translateY(0); }
  .reveal-scale{ opacity:0; transform:scale(.9); transition:opacity 1s ease, transform 1s cubic-bezier(.16,.84,.44,1); }
  .reveal-scale.in{ opacity:1; transform:scale(1); }
  .reveal-l{ opacity:0; transform:translateX(-46px); transition:opacity .9s cubic-bezier(.16,.84,.44,1), transform .9s cubic-bezier(.16,.84,.44,1); }
  .reveal-l.in{ opacity:1; transform:translateX(0); }
  .reveal-r{ opacity:0; transform:translateX(46px); transition:opacity .9s cubic-bezier(.16,.84,.44,1), transform .9s cubic-bezier(.16,.84,.44,1); }
  .reveal-r.in{ opacity:1; transform:translateX(0); }

  @media (prefers-reduced-motion: reduce){
    .reveal, .reveal-scale, .reveal-l, .reveal-r{ transition:none !important; opacity:1 !important; transform:none !important; }
    .bismillah, .bismillah-en, .couple-names .char, .amp, .hero-sub, .hero-guest, .info-strip, .countdown-row, .btn-open, .scroll-cue, .loader-mono, .loader-sub, .loader-guest, .loader-line{ opacity:1 !important; transform:none !important; }
    *{ animation:none !important; }
  }

  /* ============ loader ============ */
  #loader{
    position:fixed; inset:0; z-index:9999;
    background:radial-gradient(circle at 50% 38%, #17492f 0%, #0F5132 45%, #082818 100%);
    display:flex; align-items:center; justify-content:center; flex-direction:column;
    transition:opacity .9s ease, visibility .9s ease;
    color:var(--champagne); text-align:center; padding:24px; overflow:hidden;
  }
  #loader.hide{ opacity:0; visibility:hidden; pointer-events:none; }
  html.loader-locked, body.loader-locked{ overflow:hidden !important; }
  .open-card{ position:relative; display:inline-flex; align-items:center; gap:10px; margin-top:26px; background:transparent; color:var(--gold-bright); border:1px solid var(--gold-soft); padding:15px 40px; border-radius:999px; font-size:.92rem; letter-spacing:3px; text-transform:uppercase; cursor:pointer; transition:background .4s ease, color .4s ease, box-shadow .4s ease, transform .25s ease; }
  .open-card:hover{ background:var(--gold-bright); color:var(--emerald); box-shadow:0 0 34px rgba(212,175,55,0.35); }
  .open-card::after{ content:""; position:absolute; inset:-2px; border-radius:999px; border:1px solid var(--gold-soft); animation:pulse 2.4s ease-in-out infinite; }
  .loader-pattern{
    position:absolute; inset:0; opacity:.14;
    background-image: repeating-conic-gradient(from 0deg, rgba(212,175,55,0.45) 0deg 4deg, transparent 4deg 45deg);
    background-size: 100px 100px;
    mask-image: radial-gradient(circle at 50% 50%, black, transparent 72%);
    animation:rotatePattern 40s linear infinite;
  }
  @keyframes rotatePattern{ to{ transform:rotate(360deg);} }
  .crescent-wrap{ position:relative; width:84px; height:84px; margin:0 auto 22px; }
  .crescent{
    width:100%; height:100%;
    filter:drop-shadow(0 0 20px rgba(212,175,55,0.6));
    animation:floaty 3.2s ease-in-out infinite;
  }
  .crescent-glow{
    position:absolute; inset:-30%; border-radius:50%;
    background:radial-gradient(circle, rgba(212,175,55,0.35), transparent 70%);
    animation:glowpulse 2.4s ease-in-out infinite;
  }
  @keyframes glowpulse{ 0%,100%{ opacity:.5; transform:scale(1);} 50%{ opacity:1; transform:scale(1.15);} }
  @keyframes floaty{ 0%,100%{ transform:translateY(0) rotate(0);} 50%{ transform:translateY(-10px) rotate(3deg);} }
  .loader-mono{ font-size:clamp(1.4rem,5vw,2.6rem); letter-spacing:2px; margin:0 0 6px; opacity:0; animation:fadeUp .9s ease .2s forwards; }
  .loader-sub{ font-size:clamp(1.1rem,3vw,1.5rem); color:var(--gold-bright); margin-bottom:14px; opacity:0; animation:fadeUp .9s ease .5s forwards; }
  .loader-guest{ font-family:'Cormorant Garamond', serif; font-size:clamp(1.7rem,5.5vw,2.5rem); color:var(--gold-bright); letter-spacing:1px; margin:0 0 8px; opacity:0; animation:fadeUp .9s ease .35s forwards; }
  .loader-line{ font-family:'Cormorant Garamond', serif; font-size:1.05rem; opacity:0; max-width:420px; line-height:1.6; animation:fadeUp .9s ease .8s forwards; }
  @keyframes fadeUp{ from{ opacity:0; transform:translateY(14px);} to{ opacity:1; transform:translateY(0);} }
  .loader-bar{ width:180px; height:1px; background:rgba(212,175,55,0.25); margin-top:26px; position:relative; overflow:hidden; }
  .loader-bar::after{ content:""; position:absolute; left:-40%; top:0; width:40%; height:100%; background:var(--gold-bright); animation:sweep 1.4s ease-in-out infinite; }
  @keyframes sweep{ 0%{ left:-40%;} 100%{ left:100%;} }

  /* ============ petals ============ */
  #petals{ position:fixed; inset:0; pointer-events:none; z-index:5; }

  /* ============ cursor glow (desktop only) ============ */
  #cursorGlow{
    position:fixed; width:340px; height:340px; border-radius:50%; pointer-events:none; z-index:4;
    background:radial-gradient(circle, rgba(212,175,55,0.10), transparent 70%);
    transform:translate(-50%,-50%); transition:opacity .3s ease; opacity:0; will-change:transform;
  }

  /* ============ sticky nav ============ */
  #mainNav{
    position:fixed; top:0; left:0; right:0; z-index:200; height:var(--nav-h);
    display:flex; align-items:center; justify-content:space-between;
    padding:0 20px; transition:background .4s ease, box-shadow .4s ease, backdrop-filter .4s ease;
  }
  #mainNav.scrolled{
    background:var(--ivory); box-shadow:0 4px 24px rgba(0,0,0,0.06); backdrop-filter:blur(10px);
    border-bottom:1px solid var(--card-border);
  }
  .nav-mono{ font-family:'Playfair Display', serif; font-size:1.25rem; letter-spacing:1px; display:flex; align-items:center; gap:8px; }
  .nav-mono .dot{ color:var(--gold); }
  .nav-links{ display:none; align-items:center; gap:28px; font-size:.82rem; letter-spacing:1px; text-transform:uppercase; }
  .nav-links a{ position:relative; padding:6px 0; opacity:.75; transition:opacity .3s ease; }
  .nav-links a::after{ content:""; position:absolute; left:0; bottom:0; width:0; height:1px; background:var(--gold); transition:width .3s ease; }
  .nav-links a:hover, .nav-links a.active{ opacity:1; }
  .nav-links a.active::after{ width:100%; }
  @media(min-width:920px){ .nav-links{ display:flex; } }
  .nav-right{ display:flex; align-items:center; gap:14px; }
  .nav-chip{
    display:none; align-items:center; gap:8px; font-size:.78rem; padding:8px 16px; border-radius:999px;
    background:var(--card); border:1px solid var(--card-border); opacity:0; transform:translateY(-6px);
    transition:opacity .4s ease, transform .4s ease;
  }
  #mainNav.scrolled .nav-chip{ opacity:1; transform:translateY(0); }
  @media(min-width:640px){ .nav-chip{ display:flex; } }
  .nav-cta{
    background:var(--emerald); color:var(--champagne); border:none; padding:10px 22px; border-radius:999px;
    font-size:.78rem; letter-spacing:1px; text-transform:uppercase; transition:transform .3s ease;
  }
  .nav-cta:hover{ transform:translateY(-2px); }
  .nav-burger{ display:flex; flex-direction:column; gap:5px; width:26px; background:none; border:none; padding:6px; }
  .nav-burger span{ height:2px; background:var(--ink); border-radius:2px; transition:all .3s ease; }
  @media(min-width:920px){ .nav-burger{ display:none; } }
  #mobileMenu{
    position:fixed; top:var(--nav-h); left:0; right:0; z-index:190; background:var(--ivory);
    border-bottom:1px solid var(--card-border); box-shadow:0 20px 40px rgba(0,0,0,0.08);
    display:flex; flex-direction:column; padding:10px 24px 22px; gap:4px;
    transform:translateY(-120%); opacity:0; transition:transform .4s cubic-bezier(.16,.84,.44,1), opacity .4s ease;
  }
  #mobileMenu.open{ transform:translateY(0); opacity:1; }
  #mobileMenu a{ padding:14px 4px; font-size:1rem; border-bottom:1px solid var(--card-border); }
  @media(min-width:920px){ #mobileMenu{ display:none; } }

  /* ============ mobile quick-info bar ============ */
  #mobileBar{
    position:fixed; bottom:0; left:0; right:0; z-index:180;
    background:var(--emerald); color:var(--champagne);
    display:grid; grid-template-columns:1fr 1fr 1fr; align-items:stretch;
    padding-bottom:env(safe-area-inset-bottom,0);
    box-shadow:0 -10px 30px rgba(0,0,0,0.18);
  }
  @media(min-width:920px){ #mobileBar{ display:none; } }
  .mb-item{
    display:flex; flex-direction:column; align-items:center; justify-content:center; gap:2px;
    padding:10px 4px; border-right:1px solid rgba(255,255,255,0.12); font-size:.68rem; letter-spacing:.5px; text-align:center;
  }
  .mb-item:last-child{ border-right:none; }
  .mb-item svg{ width:18px; height:18px; color:var(--gold-bright); }
  .mb-item b{ font-size:.78rem; font-weight:600; }
  .mb-item.cta{ background:rgba(212,175,55,0.18); }

  /* ============ arch frame (signature motif) ============ */
  .arch-frame{
    position:relative;
    border-radius:50% 50% 6px 6px / 32% 32% 6px 6px;
    border:1px solid var(--card-border);
    background:linear-gradient(180deg, rgba(255,255,255,0.68), rgba(255,255,255,0.28));
    backdrop-filter:blur(14px);
    box-shadow:var(--shadow-soft);
  }
  html[data-theme="dark"] .arch-frame{ background:linear-gradient(180deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02)); }
  .arch-frame::before{
    content:""; position:absolute; inset:10px;
    border-radius:50% 50% 4px 4px / 30% 30% 4px 4px;
    border:1px solid var(--gold-soft); pointer-events:none;
  }

  /* ============ hero ============ */
  .hero{
    position:relative; min-height:100svh; display:flex; align-items:flex-start; justify-content:center;
    overflow:hidden; padding:calc(var(--nav-h) + 24px) 20px 60px;
    background: var(--ivory);
  }
  .hero-blob{
    position:absolute; border-radius:50%; filter:blur(70px); opacity:.5; pointer-events:none;
    animation:blobMove 16s ease-in-out infinite;
  }
  .hero-blob.b1{ width:420px; height:420px; background:rgba(212,175,55,0.22); top:-10%; left:-8%; }
  .hero-blob.b2{ width:480px; height:480px; background:rgba(15,81,50,0.14); bottom:-15%; right:-10%; animation-delay:-6s; }
  @keyframes blobMove{ 0%,100%{ transform:translate(0,0) scale(1);} 50%{ transform:translate(30px,-20px) scale(1.08);} }
  .hero-pattern{
    position:absolute; inset:0; opacity:.5;
    background-image:
      repeating-linear-gradient(45deg, rgba(212,175,55,0.05) 0 2px, transparent 2px 26px),
      repeating-linear-gradient(-45deg, rgba(15,81,50,0.05) 0 2px, transparent 2px 26px);
    mask-image: radial-gradient(ellipse at 50% 30%, black 0%, transparent 70%);
  }
  .rays{
    position:absolute; top:-20%; left:50%; width:1400px; height:1400px; transform:translateX(-50%);
    background:conic-gradient(from 0deg, transparent 0deg, rgba(212,175,55,0.09) 6deg, transparent 14deg, transparent 40deg, rgba(212,175,55,0.07) 46deg, transparent 54deg);
    animation:spin 60s linear infinite; pointer-events:none;
  }
  @keyframes spin{ to{ transform:translateX(-50%) rotate(360deg);} }

  .hero-inner{ position:relative; z-index:2; max-width:800px; text-align:center; }
  .bismillah{ font-size:clamp(1.8rem,5vw,3rem); color:var(--emerald); margin-bottom:8px; }
  html[data-theme="dark"] .bismillah{ color:var(--gold-bright); }
  .bismillah-en{ font-size:.8rem; letter-spacing:3px; text-transform:uppercase; color:var(--ink-soft); margin-bottom:30px; }

  .couple-names{ font-size:clamp(2.6rem, 8.5vw, 5.4rem); line-height:1.06; font-weight:600; margin:0 0 8px; }
  .couple-names .char{ display:inline-block; opacity:0; transform:translateY(30px) rotate(4deg); animation:charIn .7s cubic-bezier(.16,.84,.44,1) forwards; }
  @keyframes charIn{ to{ opacity:1; transform:translateY(0) rotate(0);} }
  .amp{ display:block; color:var(--gold); font-size:.48em; font-style:italic; margin:4px 0; opacity:0; animation:fadeUp .8s ease 1.1s forwards; }
  .hero-sub{ font-size:1.05rem; font-weight:300; color:var(--ink-soft); margin:14px 0 30px; letter-spacing:.5px; opacity:0; animation:fadeUp .8s ease 1.3s forwards; }

  .hero-guest{
    display:inline-flex; align-items:center; justify-content:center; gap:14px;
    margin:6px auto 4px; padding:12px 30px; border-radius:999px;
    font-family:'Cormorant Garamond', serif; font-size:clamp(1.5rem,4.5vw,2.1rem);
    color:var(--gold); background:linear-gradient(120deg, rgba(212,175,55,.18), rgba(212,175,55,.05));
    border:1px solid var(--gold-soft); box-shadow:0 12px 34px rgba(15,81,50,.10);
    opacity:0; animation:fadeUp .8s ease 1.25s forwards;
  }
  .hero-guest .hi{ color:var(--ink-soft); font-size:.6em; letter-spacing:3px; text-transform:uppercase; }
  .hero-guest .gn{ color:var(--emerald); font-weight:600; letter-spacing:.5px; }
  html[data-theme="dark"] .hero-guest .gn{ color:var(--gold-bright); }

  /* key info strip - THE readability element */
  .info-strip{ display:flex; gap:12px; justify-content:center; flex-wrap:wrap; margin-bottom:36px; opacity:0; animation:fadeUp .8s ease 1.5s forwards; }
  .info-pill{
    display:flex; align-items:center; gap:12px; padding:14px 22px; border-radius:16px;
    background:var(--card); border:1px solid var(--card-border); box-shadow:var(--shadow-soft);
    backdrop-filter:blur(10px); transition:transform .35s ease, box-shadow .35s ease;
  }
  .info-pill:hover{ transform:translateY(-4px); box-shadow:0 24px 50px rgba(15,81,50,0.14); }
  .info-pill svg{ width:20px; height:20px; color:var(--gold); flex-shrink:0; }
  .info-pill .txt{ text-align:left; }
  .info-pill .lbl{ font-size:.62rem; letter-spacing:2px; text-transform:uppercase; color:var(--ink-soft); }
  .info-pill .val{ font-size:1rem; font-weight:600; color:var(--emerald); }
  html[data-theme="dark"] .info-pill .val{ color:var(--gold-bright); }

  .countdown-row{ display:flex; gap:10px; justify-content:center; margin-bottom:38px; flex-wrap:wrap; opacity:0; animation:fadeUp .8s ease 1.7s forwards; }
  .cd-cell{
    width:76px; padding:0; border-radius:14px; overflow:hidden; position:relative; perspective:200px;
    background:var(--card); border:1px solid var(--card-border); box-shadow:var(--shadow-soft); backdrop-filter:blur(10px);
  }
  .cd-cell .cd-inner{ padding:14px 0; }
  .cd-num{ font-family:'Playfair Display', serif; font-size:1.9rem; font-weight:600; color:var(--emerald); display:inline-block; transform-origin:center 60%; }
  html[data-theme="dark"] .cd-num{ color:var(--gold-bright); }
  .cd-num.flip{ animation:flipNum .55s cubic-bezier(.5,0,.5,1); }
  @keyframes flipNum{ 0%{ transform:rotateX(0deg); } 45%{ transform:rotateX(90deg); opacity:.3; } 55%{ transform:rotateX(-90deg); opacity:.3; } 100%{ transform:rotateX(0deg); } }
  .cd-label{ font-size:.62rem; letter-spacing:2px; text-transform:uppercase; color:var(--ink-soft); margin-top:2px; }
  .cd-cell::after{ content:""; position:absolute; left:0; right:0; top:50%; height:1px; background:rgba(0,0,0,0.06); }

  .btn-open{
    position:relative; display:inline-flex; align-items:center; gap:10px;
    background:var(--emerald); color:var(--champagne); border:none; padding:17px 42px;
    border-radius:999px; font-size:.95rem; letter-spacing:2px; text-transform:uppercase;
    box-shadow:0 14px 34px rgba(15,81,50,0.35);
    transition:transform .25s ease, box-shadow .35s ease; opacity:0; animation:fadeUp .8s ease 1.9s forwards;
  }
  .btn-open::after{ content:""; position:absolute; inset:-2px; border-radius:999px; border:1px solid var(--gold-soft); animation:pulse 2.4s ease-in-out infinite; }
  @keyframes pulse{ 0%,100%{ opacity:.5; transform:scale(1);} 50%{ opacity:0; transform:scale(1.12);} }

  .scroll-cue{ position:absolute; bottom:22px; left:50%; transform:translateX(-50%); font-size:.68rem; letter-spacing:3px; color:var(--ink-soft); text-transform:uppercase; opacity:0; animation:fadeUp .8s ease 2.2s forwards; }
  .scroll-cue span{ display:block; width:1px; height:30px; background:var(--gold); margin:8px auto 0; animation:scrollpulse 1.8s ease-in-out infinite; }
  @keyframes scrollpulse{ 0%{ transform:scaleY(0); opacity:0; transform-origin:top;} 40%{ transform:scaleY(1); opacity:1; transform-origin:top;} 100%{ transform:scaleY(0); opacity:0; transform-origin:bottom;} }

  /* ============ wave divider ============ */
  .wave{ display:block; width:100%; height:60px; margin-bottom:-1px; }
  .wave path{ fill:var(--ivory); }
  .wave.to-champagne path{ fill:var(--champagne); }
  .wave.to-beige path{ fill:var(--beige); }
  .wave.to-ivory path{ fill:var(--ivory); }
  .wave.to-dark path{ fill:#0F5132; }

  /* ============ section shell ============ */
  section{ position:relative; padding:90px 20px; }
  @media(min-width:768px){ section{ padding:130px 20px; } }
  .container{ max-width:1080px; margin:0 auto; }
  .section-head{ text-align:center; margin-bottom:56px; }
  @media(min-width:768px){ .section-head{ margin-bottom:70px; } }
  .eyebrow{ font-size:.72rem; letter-spacing:4px; text-transform:uppercase; color:var(--gold); margin-bottom:14px; display:flex; align-items:center; justify-content:center; gap:10px; }
  .eyebrow::before, .eyebrow::after{ content:""; width:30px; height:1px; background:var(--gold-soft); }
  .section-title{ font-size:clamp(2rem,4.5vw,3.2rem); font-weight:600; }
  .section-desc{ max-width:560px; margin:16px auto 0; font-size:1rem; color:var(--ink-soft); line-height:1.7; }

  /* ============ story timeline ============ */
  .timeline{ position:relative; max-width:760px; margin:0 auto; }
  .timeline::before{ content:""; position:absolute; left:24px; top:0; bottom:0; width:1px; background:linear-gradient(180deg, transparent, var(--gold-soft) 10%, var(--gold-soft) 90%, transparent); }
  @media(min-width:768px){ .timeline::before{ left:50%; margin-left:-.5px; } }
  .t-item{ position:relative; padding:0 0 60px 62px; }
  @media(min-width:768px){ .t-item{ padding:0; width:50%; margin-bottom:64px; } .t-item.right{ margin-left:50%; padding-left:56px; } .t-item.left{ padding-right:56px; text-align:right; } }
  .t-dot{ position:absolute; left:16px; top:6px; width:18px; height:18px; border-radius:50%; background:var(--ivory); border:2px solid var(--gold); box-shadow:0 0 0 5px rgba(212,175,55,0.14); }
  @media(min-width:768px){ .t-item.left .t-dot{ left:auto; right:-9.5px; } .t-item.right .t-dot{ left:-9.5px; } }
  .t-card{ background:var(--card); border:1px solid var(--card-border); border-radius:18px; padding:26px 28px; box-shadow:var(--shadow-soft); backdrop-filter:blur(10px); transition:transform .4s ease, box-shadow .4s ease; }
  .t-card:hover{ transform:translateY(-8px) scale(1.015); box-shadow:0 30px 60px rgba(15,81,50,0.16); }
  .t-thumb{ width:100%; height:150px; border-radius:12px; margin-bottom:16px; background:linear-gradient(135deg, var(--champagne), var(--beige)); display:flex; align-items:center; justify-content:center; flex-direction:column; gap:6px; color:var(--gold); border:1px dashed var(--card-border); overflow:hidden; position:relative; }
  .t-thumb::after{ content:""; position:absolute; inset:0; background:linear-gradient(120deg, transparent 20%, rgba(255,255,255,0.5) 45%, transparent 60%); transform:translateX(-100%); }
  .t-card:hover .t-thumb::after{ animation:shine 1.1s ease; }
  @keyframes shine{ to{ transform:translateX(100%); } }
  .t-tag{ font-size:.68rem; letter-spacing:2px; text-transform:uppercase; color:var(--gold); margin-bottom:6px; }
  .t-title{ font-size:1.25rem; margin:0 0 8px; }
  .t-desc{ font-size:.9rem; color:var(--ink-soft); line-height:1.6; margin:0; }

  /* ============ invitation card ============ */
  .invite-wrap{ display:flex; justify-content:center; padding:0 10px; }
  .invite-card{ max-width:580px; width:100%; padding:52px 34px; text-align:center; position:relative; }
  @media(min-width:640px){ .invite-card{ padding:60px 50px; } }
  .invite-card .arch-frame{ position:absolute; inset:0; z-index:0; }
  .invite-content{ position:relative; z-index:1; }
  .invite-quote{ font-family:'Cormorant Garamond', serif; font-size:1.25rem; font-style:italic; line-height:1.75; margin-bottom:26px; color:var(--ink); }
  .invite-names{ font-size:clamp(1.6rem,4vw,2.1rem); margin:0; }
  .invite-divider{ width:70px; height:1px; background:var(--gold); margin:22px auto; }
  .invite-meta{ display:grid; gap:14px; font-size:1.02rem; }
  .invite-meta .row{ display:flex; align-items:center; justify-content:center; gap:10px; flex-wrap:wrap; }
  .invite-meta svg{ width:17px; height:17px; color:var(--gold); flex-shrink:0; }
  .invite-meta b{ color:var(--emerald); font-weight:600; }
  html[data-theme="dark"] .invite-meta b{ color:var(--gold-bright); }

  /* ============ event cards ============ */
  .grid-cards{ display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:22px; }
  .ev-card{ background:var(--card); border:1px solid var(--card-border); border-radius:20px; padding:34px 26px; box-shadow:var(--shadow-soft); backdrop-filter:blur(10px); text-align:center; transition:transform .4s ease, box-shadow .4s ease; }
  .ev-card:hover{ transform:translateY(-10px); box-shadow:0 34px 64px rgba(15,81,50,0.18); }
  .ev-icon-wrap{ width:56px; height:56px; margin:0 auto 18px; border-radius:50%; background:linear-gradient(135deg, var(--champagne), var(--beige)); display:flex; align-items:center; justify-content:center; }
  .ev-icon{ width:26px; height:26px; color:var(--emerald); }
  html[data-theme="dark"] .ev-icon{ color:var(--gold-bright); }
  .ev-title{ font-size:1.15rem; margin:0 0 12px; }
  .ev-value{ font-size:1.08rem; font-weight:600; color:var(--emerald); margin:4px 0; }
  html[data-theme="dark"] .ev-value{ color:var(--gold-bright); }
  .ev-line{ font-size:.88rem; color:var(--ink-soft); margin:2px 0; }

  /* ============ venue ============ */
  .venue-wrap{ display:grid; grid-template-columns:1fr; gap:26px; }
  @media(min-width:860px){ .venue-wrap{ grid-template-columns:1.1fr 1fr; align-items:stretch; } }
  .venue-info{ background:var(--card); border:1px solid var(--card-border); border-radius:20px; padding:40px; box-shadow:var(--shadow-soft); }
  .venue-map{ border-radius:20px; overflow:hidden; border:1px solid var(--card-border); box-shadow:var(--shadow-soft); min-height:280px; position:relative; }
  .venue-map iframe{ width:100%; height:100%; min-height:280px; border:0; filter:grayscale(.15) sepia(.08); }
  .marker-pin{ position:absolute; top:50%; left:50%; width:16px; height:16px; margin:-24px 0 0 -8px; background:var(--emerald); border-radius:50% 50% 50% 0; transform:rotate(-45deg); box-shadow:0 0 0 6px rgba(15,81,50,0.18); animation:bob 2s ease-in-out infinite; pointer-events:none; }
  @keyframes bob{ 0%,100%{ transform:rotate(-45deg) translateY(0);} 50%{ transform:rotate(-45deg) translateY(-8px);} }
  .btn-line{ display:inline-flex; align-items:center; gap:8px; padding:13px 26px; border-radius:999px; border:1px solid var(--gold); color:var(--emerald); font-size:.85rem; letter-spacing:1px; text-transform:uppercase; margin-top:12px; transition:background .3s ease, color .3s ease, transform .3s ease; background:transparent; }
  html[data-theme="dark"] .btn-line{ color:var(--gold-bright); }
  .btn-line:hover{ background:var(--gold); color:#20220f !important; transform:translateY(-2px); }

  /* ============ dark countdown ============ */
  .countdown-dark{ background:radial-gradient(ellipse at 50% 0%, #1b4732, #0F5132 55%, #082818 100%); color:var(--champagne); text-align:center; }
  .countdown-dark .eyebrow{ color:var(--gold); }
  .countdown-dark .eyebrow::before, .countdown-dark .eyebrow::after{ background:rgba(212,175,55,0.5); }
  .cd-row-lg{ display:flex; gap:16px; justify-content:center; flex-wrap:wrap; }
  .cd-cell-lg{ width:110px; padding:0; border-radius:18px; overflow:hidden; background:rgba(255,255,255,0.06); border:1px solid rgba(212,175,55,0.3); position:relative; }
  .cd-cell-lg .cd-inner{ padding:22px 0; }
  .cd-cell-lg::after{ content:""; position:absolute; left:0; right:0; top:50%; height:1px; background:rgba(0,0,0,0.25); }
  .cd-num-lg{ font-family:'Playfair Display', serif; font-size:2.6rem; font-weight:700; color:var(--gold-bright); display:inline-block; }
  .cd-num-lg.flip{ animation:flipNum .55s cubic-bezier(.5,0,.5,1); }
  @media(max-width:480px){ .cd-cell-lg{ width:78px; } .cd-num-lg{ font-size:1.9rem; } .cd-cell-lg .cd-inner{ padding:16px 0; } }
  .cd-note{ margin-top:36px; font-family:'Cormorant Garamond', serif; font-size:1.2rem; opacity:.9; }

  /* ============ gallery ============ */
  .gallery-filters{ display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-bottom:36px; }
  .g-filter{ padding:9px 20px; border-radius:999px; border:1px solid var(--card-border); font-size:.8rem; letter-spacing:1px; text-transform:uppercase; background:transparent; color:var(--ink); opacity:.7; transition:all .3s ease; }
  .g-filter.active, .g-filter:hover{ background:var(--emerald); color:var(--champagne); opacity:1; border-color:var(--emerald); }
  .masonry{ column-count:1; column-gap:16px; }
  @media(min-width:640px){ .masonry{ column-count:2; } }
  @media(min-width:960px){ .masonry{ column-count:3; } }
  .g-item{ break-inside:avoid; margin-bottom:16px; border-radius:16px; overflow:hidden; position:relative; border:1px solid var(--card-border); cursor:zoom-in; box-shadow:var(--shadow-soft); transform-style:preserve-3d; will-change:transform; }
  .g-ph{ width:100%; display:flex; align-items:center; justify-content:center; flex-direction:column; gap:8px; background:linear-gradient(135deg, var(--champagne), var(--beige)); color:var(--gold); transition:transform .6s ease; }
  .g-item:hover .g-ph{ transform:scale(1.08); }
  .g-overlay{ position:absolute; inset:0; display:flex; align-items:flex-end; padding:16px; background:linear-gradient(0deg, rgba(15,81,50,0.6), transparent 55%); opacity:0; transition:opacity .35s ease; color:#fff; font-size:.8rem; letter-spacing:1px; text-transform:uppercase; }
  .g-item:hover .g-overlay{ opacity:1; }
  #lightbox{ position:fixed; inset:0; background:rgba(10,15,10,0.92); z-index:999; display:none; align-items:center; justify-content:center; padding:40px; flex-direction:column; gap:16px; }
  #lightbox.open{ display:flex; }
  .lb-box{ width:min(90vw,520px); height:min(60vh,420px); border-radius:20px; }
  .lb-close{ position:absolute; top:24px; right:28px; color:#fff; font-size:1.6rem; background:none; border:none; }

  /* ============ families ============ */
  .fam-cols{ display:grid; grid-template-columns:1fr; gap:40px; }
  @media(min-width:768px){ .fam-cols{ grid-template-columns:1fr 1fr; } }
  .fam-col-title{ text-align:center; font-size:1.4rem; margin-bottom:26px; }
  .fam-member{ display:flex; align-items:center; gap:16px; padding:16px 20px; border-radius:16px; background:var(--card); border:1px solid var(--card-border); margin-bottom:14px; box-shadow:var(--shadow-soft); transition:transform .3s ease; }
  .fam-member:hover{ transform:translateX(4px); }
  .fam-avatar{ width:52px; height:52px; border-radius:50%; flex-shrink:0; background:linear-gradient(135deg, var(--gold), var(--champagne)); display:flex; align-items:center; justify-content:center; color:#fff; font-family:'Playfair Display',serif; font-size:1.1rem; box-shadow:0 0 0 3px var(--ivory), 0 0 0 4px var(--gold-soft); }
  .fam-name{ font-weight:500; font-size:.98rem; }
  .fam-role{ font-size:.78rem; color:var(--ink-soft); letter-spacing:1px; text-transform:uppercase; }

  /* ============ wishes ============ */
  .wish-form{ max-width:560px; margin:0 auto 50px; display:grid; gap:14px; }
  .field{ width:100%; padding:14px 18px; border-radius:12px; border:1px solid var(--card-border); background:var(--card); color:var(--ink); font-family:inherit; font-size:.95rem; transition:border-color .3s ease, box-shadow .3s ease; }
  .field:focus{ outline:none; border-color:var(--gold); box-shadow:0 0 0 4px rgba(212,175,55,0.15); }
  textarea.field{ resize:vertical; min-height:90px; }
  .btn-solid{ background:var(--emerald); color:var(--champagne); border:none; padding:15px; border-radius:12px; font-size:.9rem; letter-spacing:1px; text-transform:uppercase; transition:transform .3s ease, box-shadow .3s ease; }
  .btn-solid:hover{ transform:translateY(-2px); box-shadow:0 14px 30px rgba(15,81,50,0.3); }
  .wish-grid{ display:grid; grid-template-columns:1fr; gap:16px; }
  @media(min-width:700px){ .wish-grid{ grid-template-columns:1fr 1fr; } }
  .wish-card{ background:var(--card); border:1px solid var(--card-border); border-radius:16px; padding:20px 22px; box-shadow:var(--shadow-soft); }
  .wish-name{ font-weight:600; color:var(--emerald); margin-bottom:6px; }
  html[data-theme="dark"] .wish-name{ color:var(--gold-bright); }
  .wish-msg{ font-size:.9rem; color:var(--ink-soft); line-height:1.55; }

  /* ============ RSVP ============ */
  .rsvp-card{ max-width:620px; margin:0 auto; background:var(--card); border:1px solid var(--card-border); border-radius:24px; padding:44px 30px; box-shadow:var(--shadow-soft); }
  @media(min-width:600px){ .rsvp-card{ padding:44px 40px; } }
  .row2{ display:grid; grid-template-columns:1fr; gap:14px; }
  @media(min-width:560px){ .row2{ grid-template-columns:1fr 1fr; } }
  .rsvp-actions{ display:flex; gap:12px; margin-top:22px; flex-wrap:wrap; }
  .rsvp-actions button{ flex:1; min-width:160px; }
  .btn-outline{ background:transparent; border:1px solid var(--card-border); color:var(--ink); padding:15px; border-radius:12px; letter-spacing:1px; text-transform:uppercase; font-size:.85rem; transition:border-color .3s ease; }
  .btn-outline:hover{ border-color:var(--gold); }
  #rsvp-success{ display:none; text-align:center; padding:30px 10px; }
  #rsvp-success .check{ width:64px; height:64px; margin:0 auto 18px; }

  /* ============ quotes ============ */
  .quote-wrap{ max-width:680px; margin:0 auto; text-align:center; position:relative; min-height:170px; }
  .quote-item{ position:absolute; inset:0; opacity:0; transition:opacity 1s ease; display:flex; flex-direction:column; justify-content:center; }
  .quote-item.active{ opacity:1; position:relative; }
  .quote-text{ font-family:'Cormorant Garamond', serif; font-size:clamp(1.15rem,3vw,1.4rem); font-style:italic; line-height:1.75; }
  .quote-src{ margin-top:14px; color:var(--gold); font-size:.85rem; letter-spacing:2px; text-transform:uppercase; }
  .quote-dots{ display:flex; gap:8px; justify-content:center; margin-top:30px; }
  .qd{ width:7px; height:7px; border-radius:50%; background:var(--card-border); transition:background .3s ease; }
  .qd.active{ background:var(--gold); }

  /* ============ footer ============ */
  footer{ background:var(--black); color:var(--champagne); text-align:center; padding:70px 20px 40px; position:relative; }
  html[data-theme="dark"] footer{ background:#0c0a08; }
  .footer-mono{ font-size:2rem; margin-bottom:10px; }
  .footer-thanks{ font-family:'Cormorant Garamond', serif; font-style:italic; opacity:.85; max-width:420px; margin:0 auto 26px; }
  .footer-meta{ font-size:.85rem; opacity:.7; margin:5px 0; }
  .social-row{ display:flex; gap:16px; justify-content:center; margin:26px 0; }
  .social-row a{ width:38px; height:38px; border-radius:50%; border:1px solid rgba(212,175,55,0.4); display:flex; align-items:center; justify-content:center; color:var(--gold); transition:background .3s ease, transform .3s ease; }
  .social-row a:hover{ background:rgba(212,175,55,0.15); transform:translateY(-3px); }
  .footer-rule{ width:60px; height:1px; background:var(--gold-soft); margin:26px auto; }
  .footer-copy{ font-size:.72rem; opacity:.45; letter-spacing:1px; }

  /* ============ floating controls ============ */
  .fab-col{ position:fixed; right:16px; bottom:calc(18px + var(--mobile-bar-h)); display:flex; flex-direction:column; gap:12px; z-index:60; }
  @media(min-width:920px){ .fab-col{ bottom:18px; } }
  .fab{ width:46px; height:46px; border-radius:50%; background:var(--emerald); color:var(--champagne); display:flex; align-items:center; justify-content:center; box-shadow:0 12px 30px rgba(15,81,50,0.35); border:1px solid rgba(212,175,55,0.4); transition:transform .3s ease; }
  .fab:hover{ transform:scale(1.1); }
  .fab svg{ width:19px; height:19px; }

  .greeting-bar{ position:fixed; top:0; left:0; right:0; z-index:300; text-align:center; font-size:.78rem; letter-spacing:1px; padding:11px 12px; background:var(--emerald); color:var(--champagne); transform:translateY(-100%); transition:transform .6s ease; opacity:.98; }
  .greeting-bar.show{ transform:translateY(0); }

  /* magnetic hover for buttons (desktop, JS-driven translate handled inline) */
  .magnetic{ will-change:transform; }

  ::-webkit-scrollbar{ width:9px; }
  ::-webkit-scrollbar-track{ background:var(--beige); }
  ::-webkit-scrollbar-thumb{ background:var(--gold-soft); border-radius:10px; }

  @media (max-width: 768px) {
    .reveal-l, .reveal-r { transform: translateY(30px) !important; }
    .reveal-l.in, .reveal-r.in { transform: translateY(0) !important; }
  }

  /* ============ Mobile Responsiveness (Targeted for 438x865 and all mobile screens) ============ */
  @media (max-width: 600px) {
    section { padding: 50px 16px; overflow-x: clip; }
    .hero { padding: calc(var(--nav-h) + 16px) 14px 36px; min-height: 100svh; overflow-x: clip; }
    .hero-inner { width: 100%; max-width: 100%; overflow-x: clip; }
    .bismillah { font-size: clamp(1.4rem, 5vw, 2.2rem); margin-bottom: 4px; }
    .bismillah-en { font-size: 0.7rem; letter-spacing: 2px; margin-bottom: 16px; }
    .couple-names { font-size: clamp(1.9rem, 7vw, 3.2rem); margin-bottom: 4px; word-wrap: break-word; overflow-wrap: break-word; }
    .hero-sub { font-size: 0.9rem; margin: 8px 0 18px; line-height: 1.45; }
    .hero-guest { padding: 8px 18px; font-size: clamp(1.2rem, 4.5vw, 1.6rem); border-radius: 999px; max-width: 92vw; margin: 4px auto 6px; }

    /* Info pills layout for 438px mobile screen */
    .info-strip { gap: 8px; margin-bottom: 22px; justify-content: center; max-width: 100%; }
    .info-pill { padding: 9px 12px; border-radius: 12px; gap: 8px; flex: 1 1 auto; max-width: 100%; justify-content: center; }
    .info-pill svg { width: 16px; height: 16px; }
    .info-pill .lbl { font-size: 0.56rem; letter-spacing: 1.5px; }
    .info-pill .val { font-size: 0.85rem; white-space: normal; word-break: break-word; }

    /* Countdown row for mobile */
    .countdown-row { gap: 6px; margin-bottom: 24px; max-width: 100%; justify-content: center; }
    .cd-cell { width: 68px; border-radius: 12px; }
    .cd-cell .cd-inner { padding: 10px 0; }
    .cd-num { font-size: 1.55rem; }
    .cd-label { font-size: 0.55rem; letter-spacing: 1.5px; }

    .btn-open { padding: 13px 30px; font-size: 0.84rem; letter-spacing: 1.5px; max-width: 100%; }

    /* Invitation Card mobile optimization */
    .invite-wrap { padding: 0 4px; max-width: 100%; }
    .invite-card { padding: 36px 18px; border-radius: 20px; max-width: 100%; }
    .invite-quote { font-size: 1.05rem; line-height: 1.6; margin-bottom: 18px; }
    .invite-names { font-size: clamp(1.4rem, 5vw, 1.8rem); word-wrap: break-word; }
    .invite-meta { font-size: 0.88rem; gap: 10px; }
    .invite-meta .row { flex-wrap: wrap; justify-content: center; text-align: center; }

    /* Details & Venue mobile optimization */
    .grid-cards { grid-template-columns: 1fr; gap: 16px; }
    .ev-card { padding: 22px 16px; border-radius: 16px; }
    .ev-icon-wrap { width: 44px; height: 44px; margin-bottom: 12px; }
    .ev-icon { width: 22px; height: 22px; }
    .ev-title { font-size: 1.05rem; margin-bottom: 6px; }
    .ev-value { font-size: 0.95rem; word-break: break-word; }
    .ev-line { font-size: 0.84rem; word-break: break-word; }

    .venue-info { padding: 24px 18px; border-radius: 16px; }
    .venue-info h3 { font-size: 1.25rem; word-break: break-word; }
    .venue-map { min-height: 230px; border-radius: 16px; max-width: 100%; }

    /* Families mobile optimization */
    .fam-member { padding: 12px 14px; gap: 12px; border-radius: 12px; }
    .fam-avatar { width: 42px; height: 42px; font-size: 0.95rem; }
    .fam-name { font-size: 0.88rem; }
    .fam-role { font-size: 0.68rem; }

    /* Quick Info Bar for Mobile */
    #mobileBar { grid-template-columns: repeat(3, 1fr); max-width: 100vw; }
    .mb-item { padding: 8px 2px; }
    .mb-item svg { width: 16px; height: 16px; }
    .mb-item b { font-size: 0.7rem; line-height: 1.2; word-break: break-word; }

    footer { padding: 40px 16px 20px; overflow-x: clip; }
    .footer-mono { font-size: 1.45rem; }
    .footer-thanks { font-size: 0.88rem; }
    .footer-meta { font-size: 0.78rem; word-break: break-word; }
  }
</style>
</head>
<body class="loader-locked">

<div id="scrollbar"></div>
<div id="cursorGlow"></div>

<!-- ===================== LOADER ===================== -->
<div id="loader">
  <div class="loader-pattern"></div>
  <div class="crescent-wrap">
    <div class="crescent-glow"></div>
    <svg class="crescent" viewBox="0 0 100 100" fill="none">
      <path d="M62 12C40 12 22 30 22 52C22 74 40 92 62 92C68 92 74 90.6 79 88C67 91 53 84 46 71C39 58 41 42 51 32C58 25 68 22 78 23C73 16 68 12 62 12Z" fill="#D4AF37"/>
      <circle cx="80" cy="30" r="3" fill="#D4AF37" opacity="0.8"/>
      <circle cx="88" cy="46" r="1.6" fill="#D4AF37" opacity="0.6"/>
    </svg>
  </div>
  <p class="loader-mono arabic">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
  <p class="loader-sub cormorant">Bismillahir Rahmanir Rahim</p>
  <p class="loader-guest cormorant" id="loaderGuest" hidden></p>
  <p class="loader-line">You are cordially invited to the Nikkah ceremony of Fahad Gul &amp; Nimra Dewan.</p>
  <div class="loader-bar"></div>
  <button id="openCard" class="open-card cormorant magnetic">
    Open Card
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
  </button>
</div>

<canvas id="petals"></canvas>
<div class="greeting-bar" id="greetingBar"></div>

<!-- ===================== STICKY NAV ===================== -->
<nav id="mainNav">
  <a href="#home" class="nav-mono">F<span class="dot">&amp;</span>N</a>
  <div class="nav-links">
    <a href="#story" data-nav>Story</a>
    <a href="#invitation" data-nav>Invitation</a>
    <a href="#details" data-nav>Details</a>
    <a href="#venue" data-nav>Venue</a>
    <a href="#gallery" data-nav>Gallery</a>
    <a href="#rsvp" data-nav>RSVP</a>
  </div>
  <div class="nav-right">
    <div class="nav-chip">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>
      08 Aug 2026 · Marry Banquet, Lodhran
    </div>
    <a href="#rsvp" class="nav-cta">RSVP</a>
    <button class="nav-burger" id="burgerBtn" aria-label="Open menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>
<div id="mobileMenu">
  <a href="#story">Story</a>
  <a href="#invitation">Invitation</a>
  <a href="#details">Details</a>
  <a href="#venue">Venue</a>
  <a href="#gallery">Gallery</a>
  <a href="#family">Family</a>
  <a href="#rsvp">RSVP</a>
</div>

<!-- ===================== MOBILE QUICK-INFO BAR ===================== -->
<div id="mobileBar">
  <a class="mb-item" href="#invitation">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>
    <b>08 Aug 2026</b>
  </a>
  <a class="mb-item" href="#venue">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-8-4.5-8-11a5 5 0 019-3 5 5 0 019 3c0 6.5-8 11-8 11z"/></svg>
    <b>Marry Banquet</b>
  </a>
  <a class="mb-item cta" href="#rsvp">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 13l4 4L19 7"/></svg>
    <b>RSVP Now</b>
  </a>
</div>

<!-- ===================== HERO ===================== -->
<header class="hero" id="home">
  <div class="hero-blob b1"></div>
  <div class="hero-blob b2"></div>
  <div class="hero-pattern"></div>
  <div class="rays"></div>
  <div class="hero-inner">
    <p class="bismillah arabic reveal" data-r>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
    <p class="bismillah-en reveal" data-r>In the name of Allah, the Most Gracious, the Most Merciful</p>
    <p class="hero-guest" id="heroGuest" hidden><span class="hi">Dear </span><b class="gn"></b>,</p>
    <p class="hero-sub">you are cordially invited to the Nikkah ceremony of</p>
    <h1 class="couple-names" id="heroNames"></h1>

    <div class="info-strip">
      <div class="info-pill">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>
        <div class="txt"><div class="lbl">Date</div><div class="val">Sat, 08 Aug 2026</div></div>
      </div>
      <div class="info-pill">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
        <div class="txt"><div class="lbl">Time</div><div class="val">7:00 PM</div></div>
      </div>
      <div class="info-pill">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-8-4.5-8-11a5 5 0 019-3 5 5 0 019 3c0 6.5-8 11-8 11z"/></svg>
        <div class="txt"><div class="lbl">Venue</div><div class="val">Marry Banquet, Lodhran</div></div>
      </div>
    </div>

    <div class="countdown-row" id="cd-hero"></div>

    <button class="btn-open magnetic" id="openInvite">
      Open Invitation
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
    </button>
  </div>
  <div class="scroll-cue">Scroll<span></span></div>
</header>

<svg class="wave to-champagne" viewBox="0 0 1200 60" preserveAspectRatio="none"><path d="M0,30 C300,70 900,-10 1200,30 L1200,60 L0,60 Z"></path></svg>

<!-- ===================== COUPLE STORY =====================
<section id="story">
  <div class="container">
    <div class="section-head reveal" data-r>
      <p class="eyebrow">A Love Written by Qadr</p>
      <h2 class="section-title">Our Journey</h2>
      <p class="section-desc">Every love story is beautiful, but ours is our favourite — a path guided gently to this moment.</p>
    </div>

    <div class="timeline">
      <div class="t-item left reveal-l" data-r>
        <div class="t-dot"></div>
        <div class="t-card">
          <div class="t-thumb"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 21v-7a2 2 0 012-2h12a2 2 0 012 2v7M4 21h16M9 12V4a1 1 0 011-1h4a1 1 0 011 1v8"/></svg><span style="font-size:.7rem;letter-spacing:1px;">Photo</span></div>
          <p class="t-tag">2023</p>
          <h3 class="t-title">First Meeting</h3>
          <p class="t-desc">Through a mutual family introduction, two paths quietly began to align.</p>
        </div>
      </div>
      <div class="t-item right reveal-r" data-r>
        <div class="t-dot"></div>
        <div class="t-card">
          <div class="t-thumb"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-8-4.5-8-11a5 5 0 019-3 5 5 0 019 3c0 6.5-8 11-8 11z"/></svg><span style="font-size:.7rem;letter-spacing:1px;">Photo</span></div>
          <p class="t-tag">2024</p>
          <h3 class="t-title">Engagement</h3>
          <p class="t-desc">Surrounded by our families, a promise was made and a ring exchanged.</p>
        </div>
      </div>
      <div class="t-item left reveal-l" data-r>
        <div class="t-dot"></div>
        <div class="t-card">
          <div class="t-thumb"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87M9 7a4 4 0 118 0 4 4 0 01-8 0z"/></svg><span style="font-size:.7rem;letter-spacing:1px;">Photo</span></div>
          <p class="t-tag">2025</p>
          <h3 class="t-title">Family Gathering</h3>
          <p class="t-desc">Both families came together, sharing duas, laughter and warm tea.</p>
        </div>
      </div>
      <div class="t-item right reveal-r" data-r>
        <div class="t-dot"></div>
        <div class="t-card">
          <div class="t-thumb"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2l2.6 6.6L22 9l-5.4 4.9L18 22l-6-3.6L6 22l1.4-8.1L2 9l7.4-.4L12 2z"/></svg><span style="font-size:.7rem;letter-spacing:1px;">Photo</span></div>
          <p class="t-tag">15 Jan 2027</p>
          <h3 class="t-title">Nikkah Day</h3>
          <p class="t-desc">The day our journey is sealed, in the sight of Allah, with those we love.</p>
        </div>
      </div>
    </div>
  </div>
</section> -->

<svg class="wave to-ivory" viewBox="0 0 1200 60" preserveAspectRatio="none" style="background:var(--champagne);"><path d="M0,30 C300,-10 900,70 1200,30 L1200,60 L0,60 Z"></path></svg>

<!-- ===================== NIKKAH INVITATION CARD ===================== -->
<section id="invitation" style="background:var(--champagne);">
  <div class="container">
    <div class="section-head reveal" data-r>
      <p class="eyebrow">With Heartfelt Joy</p>
      <h2 class="section-title">The Invitation</h2>
    </div>
    <div class="invite-wrap reveal-scale" data-r>
      <div class="invite-card arch-frame">
        <div class="invite-content">
          <p class="arabic-deco gold-text" style="font-size:1.5rem;margin-bottom:18px;">﷽</p>
          <p class="invite-quote">"You are cordially invited to the Nikkah ceremony of Fahad Gul &amp; Nimra Dewan."</p>
          <h3 class="invite-names serif">Fahad Gul <span style="color:var(--gold);font-style:italic;">&amp;</span> Nimra Dewan</h3>
          <div class="invite-divider"></div>
          <div class="invite-meta">
            <div class="row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg><b>Saturday, 08 August 2026</b></div>
            <div class="row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg><b>7:00 PM Nikkah</b> · Dinner at Marry Banquet</div>
            <div class="row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-8-4.5-8-11a5 5 0 019-3 5 5 0 019 3c0 6.5-8 11-8 11z"/></svg><b>Marry Banquet</b>, Lodhran</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===================== EVENT DETAILS ===================== -->
<section id="details">
  <div class="container">
    <div class="section-head reveal" data-r>
      <p class="eyebrow">Please Join Us</p>
      <h2 class="section-title">Event Details</h2>
      <p class="section-desc">Everything you need to know — at a glance.</p>
    </div>
    <div class="grid-cards">
      <div class="ev-card reveal" data-r>
        <div class="ev-icon-wrap"><svg class="ev-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-8-4.5-8-11a5 5 0 019-3 5 5 0 019 3c0 6.5-8 11-8 11z"/></svg></div>
        <h3 class="ev-title">Nikkah Ceremony</h3>
        <p class="ev-value">Sat, 08 Aug 2026</p>
        <p class="ev-value">7:00 PM · Main Hall</p>
        <p class="ev-line">Marry Banquet, Lodhran</p>
      </div>
      <!-- <div class="ev-card reveal" data-r>
        <div class="ev-icon-wrap"><svg class="ev-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 20h16M6 20V10l6-6 6 6v10M9 20v-6h6v6"/></svg></div>
        <h3 class="ev-title">Dinner</h3>
        <p class="ev-value">Sat, 08 Aug 2026</p>
        {/* <p class="ev-value">Dinner at Marry Banquet</p> */}
        <p class="ev-line">Marry Banquet, Lodhran</p>
      </div> -->
      <!-- <div class="ev-card reveal" data-r>
        <div class="ev-icon-wrap"><svg class="ev-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16v4l-6 6v6l-4 2v-8L4 8V4z"/></svg></div>
        <h3 class="ev-title">Dress Code</h3>
        <p class="ev-value">Traditional / Formal</p>
        <p class="ev-line">Emerald &amp; Gold tones welcomed</p>
      </div> -->
      <div class="ev-card reveal" data-r>
        <div class="ev-icon-wrap"><svg class="ev-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014 2h3a2 2 0 012 1.7c.1 1 .3 2 .7 3a2 2 0 01-.4 2.1L8.1 10a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.4c1 .4 2 .6 3 .7a2 2 0 011.7 2z"/></svg></div>
        <h3 class="ev-title">Contact</h3>
        <p class="ev-value">0306 5150290</p>
        <p class="ev-line">Gulshad Ahmed</p>
      </div>
    </div>
  </div>
</section>

<!-- ===================== VENUE ===================== -->
<section id="venue" style="background:var(--beige);">
  <div class="container">
    <div class="section-head reveal" data-r>
      <p class="eyebrow">Find Us</p>
      <h2 class="section-title">Venue</h2>
    </div>
    <div class="venue-wrap">
      <div class="venue-info reveal-l" data-r>
        <h3 class="serif" style="margin-top:0;">Marry Banquet, Lodhran</h3>
        <p style="color:var(--ink-soft);line-height:1.7;">Marry Banquet, Lodhran, Punjab, Pakistan</p>
        <p class="cormorant" style="font-style:italic;color:var(--gold);margin-top:18px;">Tap to Navigate</p>
        <a class="btn-line" id="directionsBtn" href="https://www.google.com/maps/search/?api=1&query=Marry+Banquet+Lodhran+Pakistan" target="_blank" rel="noopener">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l19-9-9 19-2-8-8-2z"/></svg>
          Get Directions
        </a>
        <br>
        <a class="btn-line" id="calendarBtn" style="margin-top:12px;">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>
          Add to Calendar
        </a>
      </div>
      <div class="venue-map reveal-r" data-r>
        <iframe loading="lazy" title="Venue map" src="https://www.google.com/maps?q=Marry%20Banquet%2C%20Lodhran%2C%20Pakistan&output=embed"></iframe>
        <div class="marker-pin"></div>
      </div>
    </div>
  </div>
</section>

<svg class="wave to-dark" viewBox="0 0 1200 60" preserveAspectRatio="none" style="background:var(--beige);"><path d="M0,30 C300,70 900,-10 1200,30 L1200,60 L0,60 Z"></path></svg>

<!-- ===================== COUNTDOWN DARK ===================== -->
<!-- <section class="countdown-dark" id="countdown">
  <div class="container">
    <div class="section-head reveal" data-r>
      <p class="eyebrow">Almost Time</p>
      <h2 class="section-title" style="color:var(--champagne);">Counting Down to Our Nikkah</h2>
    </div>
    <div class="cd-row-lg reveal" data-r id="cd-main"></div>
    <p class="cd-note reveal" data-r>We eagerly await celebrating this blessed occasion with you.</p>
  </div>
</section> -->

<!-- ===================== GALLERY ===================== -->
<!-- <section id="gallery">
  <div class="container">
    <div class="section-head reveal" data-r>
      <p class="eyebrow">Captured Moments</p>
      <h2 class="section-title">Gallery</h2>
    </div>
    <div class="gallery-filters reveal" data-r>
      <button class="g-filter active" data-f="all">All</button>
      <button class="g-filter" data-f="engagement">Engagement</button>
      <button class="g-filter" data-f="family">Family</button>
      <button class="g-filter" data-f="prewedding">Pre-Wedding</button>
      <button class="g-filter" data-f="memories">Memories</button>
    </div>
    <div class="masonry" id="masonry"></div>
  </div>
</section> -->
<div id="lightbox">
  <button class="lb-close" id="lbClose">&times;</button>
  <div class="lb-box g-ph" id="lbContent" style="border-radius:20px;"></div>
</div>

<!-- ===================== FAMILY ===================== -->
<section id="family" style="background:var(--champagne);">
  <div class="container">
    <div class="section-head reveal" data-r>
      <p class="eyebrow">With Love &amp; Blessings</p>
      <h2 class="section-title">Our Families</h2>
    </div>
    <div class="fam-cols">
      <div class="reveal-l" data-r>
        <h3 class="fam-col-title serif emerald-text">Groom's Family</h3>
        <div class="fam-member"><div class="fam-avatar">R</div><div><div class="fam-name">Mr. Gulshad Ahmed</div><div class="fam-role">Father of the Groom</div></div></div>
        <div class="fam-member"><div class="fam-avatar">S</div><div><div class="fam-name">Mrs. Sobia Sadaf</div><div class="fam-role">Mother of the Groom</div></div></div>
        <div class="fam-member"><div class="fam-avatar">S</div><div><div class="fam-name"> Saad Gul</div><div class="fam-role">Brother of the Groom</div></div></div>
        <div class="fam-member"><div class="fam-avatar">S</div><div><div class="fam-name">Laraib Gull</div><div class="fam-role">Sister of the Groom</div></div></div>
        <div class="fam-member"><div class="fam-avatar">S</div><div><div class="fam-name">Misbah Gull</div><div class="fam-role">Sister of the Groom</div></div></div>
      </div>
      <div class="reveal-r" data-r>
        <h3 class="fam-col-title serif emerald-text">Bride's Family</h3>
        <div class="fam-member"><div class="fam-avatar">M</div><div><div class="fam-name">Mr. Rana Dewan</div><div class="fam-role">Father of the Bride</div></div></div>
        <div class="fam-member"><div class="fam-avatar">N</div><div><div class="fam-name">Mrs. Sarwari Dewan</div><div class="fam-role">Mother of the Bride</div></div></div>
        <div class="fam-member"><div class="fam-avatar">M</div><div><div class="fam-name">Mr. Amir</div><div class="fam-role">Brother of the Bride</div></div></div>
        <div class="fam-member"><div class="fam-avatar">M</div><div><div class="fam-name">Mr.  Asif</div><div class="fam-role">Brother  of the Bride</div></div></div>
        <div class="fam-member"><div class="fam-avatar">M</div><div><div class="fam-name">Mr. Umair</div><div class="fam-role">Brother  of the Bride</div></div></div>
      </div>
    </div>
  </div>
</section>

<!-- ===================== GUEST WISHES ===================== -->
<!-- <section id="wishes">
  <div class="container">
    <div class="section-head reveal" data-r>
      <p class="eyebrow">Leave a Blessing</p>
      <h2 class="section-title">Guest Wishes</h2>
      <p class="section-desc">Share your duas and warm wishes for Fahad &amp; Nimra Dewan.</p>
    </div>
    <form class="wish-form reveal" data-r id="wishForm">
      <input class="field" type="text" placeholder="Your Name" id="wishName" required>
      <textarea class="field" placeholder="Your message or dua..." id="wishMsg" required></textarea>
      <button class="btn-solid" type="submit">Send Wishes</button>
    </form>
    <div class="wish-grid" id="wishGrid"></div>
  </div>
</section> -->

<!-- ===================== RSVP ===================== -->
<!-- <section id="rsvp" style="background:var(--beige);">
  <div class="container">
    <div class="section-head reveal" data-r>
      <p class="eyebrow">Kindly Respond</p>
      <h2 class="section-title">RSVP</h2>
      <p class="section-desc">Please let us know if we may look forward to celebrating with you.</p>
    </div>
    <div class="rsvp-card reveal-scale" data-r>
      <form id="rsvpForm">
        <div class="row2">
          <input class="field" type="text" placeholder="Full Name" required>
          <input class="field" type="tel" placeholder="Phone Number" required>
        </div>
        <div class="row2" style="margin-top:14px;">
          <input class="field" type="number" min="1" placeholder="Number of Guests" required>
          <select class="field" id="attendSelect">
            <option value="">Attending?</option>
            <option value="yes">Yes, joyfully attending</option>
            <option value="no">Regretfully declining</option>
          </select>
        </div>
        <textarea class="field" placeholder="Special message (optional)" style="margin-top:14px;"></textarea>
        <div class="rsvp-actions">
          <button type="submit" class="btn-solid magnetic" id="confirmBtn">Confirm Attendance</button>
          <button type="button" class="btn-outline" id="declineBtn">Regretfully Decline</button>
        </div>
      </form>
      <div id="rsvp-success">
        <svg class="check" viewBox="0 0 24 24" fill="none" stroke="#0F5132" stroke-width="1.6"><circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-6"/></svg>
        <h3 class="serif">Jazakumullahu Khairan!</h3>
        <p style="color:var(--ink-soft);">Your response has been received. We can't wait to celebrate with you.</p>
      </div>
    </div>
  </div>
</section> -->

<!-- ===================== QUOTES ===================== -->
<section id="quotes">
  <div class="container">
    <div class="section-head reveal" data-r>
      <p class="eyebrow arabic-deco">﴿ وَمِنْ آيَاتِهِ ﴾</p>
      <h2 class="section-title">Words on Marriage</h2>
    </div>
    <div class="quote-wrap reveal" data-r id="quoteWrap"></div>
  </div>
</section>

<!-- ===================== FOOTER ===================== -->
<footer id="footer">
  <p class="footer-mono serif">Fahad <span class="gold-text">&amp;</span> Nimra Dewan</p>
  <p class="footer-thanks">Thank you for being part of our special day. Your presence and prayers mean the world to us.</p>
  <p class="footer-meta">Saturday, 08 August 2026 · Marry Banquet, Lodhran, Pakistan</p>
  <p class="footer-meta">Contact: Gulshad Ahmed (0306 5150290)</p>
  <div class="social-row">
    <a href="#" aria-label="Instagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>
    <a href="#" aria-label="WhatsApp"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 11.5a8.5 8.5 0 01-12.4 7.6L3 20l1-5.4A8.5 8.5 0 1121 11.5z"/></svg></a>
    <a href="#" aria-label="Facebook"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 8h2V5h-2a4 4 0 00-4 4v2H9v3h2v6h3v-6h2.2l.8-3H14V9a1 1 0 011-1z"/></svg></a>
  </div>
  <div class="footer-rule"></div>
  <p class="footer-copy">MADE WITH LOVE &amp; DUA · Fahad &amp; Nimra Dewan · 2026</p>
</footer>

<script>
(function(){
  "use strict";

  const CONFIG = {
    groom: "Fahad Gul",
    bride: "Nimra Dewan",
    eventDate: "2026-08-08T19:00:00",
    venueName: "Marry Banquet, Lodhran",
    venueAddress: "Marry Banquet, Lodhran, Punjab, Pakistan"
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none)").matches;

  let playing = false;
  const audio = new Audio("/audio.mp3");
  audio.loop = true;
  audio.preload = "auto";

  async function startMusic() {
    try {
      await audio.play();
      playing = true;
      return true;
    } catch {
      playing = false;
      return false;
    }
  }

  /* ============ LOADER ============ */
  function setScrollLock(on){
    document.documentElement.classList.toggle("loader-locked", on);
    document.body.classList.toggle("loader-locked", on);
  }
  window.addEventListener("load", () => {
    setScrollLock(true);
    document.getElementById("openCard").addEventListener("click", () => {
      document.getElementById("loader").classList.add("hide");
      setScrollLock(false);
      window.scrollTo(0, 0);
      startMusic();
    });
  });

  /* ============ SCROLL PROGRESS + NAV STATE ============ */
  const scrollbar = document.getElementById("scrollbar");
  const nav = document.getElementById("mainNav");
  function onScroll(){
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    scrollbar.style.width = scrolled + "%";
    nav.classList.toggle("scrolled", h.scrollTop > 60);
  }
  document.addEventListener("scroll", onScroll, { passive:true });
  onScroll();

  /* ============ MOBILE MENU ============ */
  const burger = document.getElementById("burgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  burger.addEventListener("click", () => mobileMenu.classList.toggle("open"));
  mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mobileMenu.classList.remove("open")));

  /* ============ NAV SCROLL-SPY ============ */
  const navLinks = document.querySelectorAll("[data-nav]");
  const spySections = ["story","invitation","details","venue","gallery","rsvp"].map(id => document.getElementById(id)).filter(Boolean);
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#"+e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  spySections.forEach(s => spyObserver.observe(s));

  /* body padding for mobile bar */
  document.body.classList.add("has-mobilebar");
  function syncMobileBarPadding(){
    const isDesktop = window.matchMedia("(min-width:920px)").matches;
    document.body.classList.toggle("has-mobilebar", !isDesktop);
  }
  syncMobileBarPadding();
  window.addEventListener("resize", syncMobileBarPadding);

  /* ============ REVEAL ON SCROLL ============ */
  const revealEls = document.querySelectorAll("[data-r]");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold:.15 });
  revealEls.forEach(el => io.observe(el));

  /* ============ HERO NAME LETTER REVEAL ============ */
  const heroNames = document.getElementById("heroNames");
  function buildChars(text, delayStart){
    let html = "";
    let delay = delayStart;
    for(const ch of text){
      html += \`<span class="char" style="animation-delay:\${delay}s">\${ch === " " ? "&nbsp;" : ch}</span>\`;
      delay += 0.035;
    }
    return { html, next: delay };
  }
  (function(){
    const g = buildChars(CONFIG.groom, 0.1);
    const b = buildChars(CONFIG.bride, g.next + 0.35);
    heroNames.innerHTML = \`\${g.html}<span class="amp cormorant">&amp;</span>\${b.html}\`;
  })();

  /* ============ PERSONALIZED GREETING ============ */
  function safeDecode(value){
    try{ return decodeURIComponent(value); }catch(e){ return value; }
  }
  function toTitleName(raw){
    return safeDecode(raw).trim().split(/[-_\\s]+/).filter(Boolean)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  }
  function getGuestName(){
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("name") || params.get("guest");
    if(fromQuery) return toTitleName(fromQuery);
    const seg = window.location.pathname.replace(/\\/+$/, "").split("/").pop() || "";
    if(!seg || seg === "index" || /\\.html?$/i.test(seg)) return null;
    return toTitleName(seg);
  }
  const guestName = getGuestName();
  if(guestName){
    const bar = document.getElementById("greetingBar");
    if(bar){
      bar.textContent = \`Dear \${guestName}, you are cordially invited to the Nikkah ceremony of \${CONFIG.groom} & \${CONFIG.bride}.\`;
      setTimeout(()=> bar.classList.add("show"), 2700);
      setTimeout(()=> bar.classList.remove("show"), 8200);
    }

    const loaderGuest = document.getElementById("loaderGuest");
    if(loaderGuest){
      loaderGuest.textContent = \`Dear \${guestName}\`;
      loaderGuest.hidden = false;
    }
    const heroGuest = document.getElementById("heroGuest");
    if(heroGuest){
      const gn = heroGuest.querySelector(".gn");
      if(gn) gn.textContent = guestName;
      heroGuest.hidden = false;
    }
    const heroSub = document.querySelector(".hero-sub");
    if(heroSub) heroSub.textContent = "you are cordially invited to the Nikkah ceremony of";
    const inviteQuote = document.querySelector(".invite-quote");
    if(inviteQuote) inviteQuote.innerHTML = \`"Dear \${guestName}, you are cordially invited to the Nikkah ceremony of \${CONFIG.groom} & \${CONFIG.bride}."\`;
  }

  /* ============ COUNTDOWN ============ */
  const target = new Date(CONFIG.eventDate).getTime();
  function renderCountdown(container, big){
    container.innerHTML = "";
    ["Days","Hours","Minutes","Seconds"].forEach(label => {
      const cell = document.createElement("div");
      cell.className = big ? "cd-cell-lg" : "cd-cell";
      cell.innerHTML = \`<div class="cd-inner"><div class="\${big?'cd-num-lg':'cd-num'}" data-unit="\${label}">00</div><div class="cd-label">\${label}</div></div>\`;
      container.appendChild(cell);
    });
  }
  const cdHero = document.getElementById("cd-hero");
  const cdMain = document.getElementById("cd-main");
  renderCountdown(cdHero, false);
  renderCountdown(cdMain, true);

  function tick(){
    const now = Date.now();
    let diff = Math.max(0, target - now);
    const d = Math.floor(diff/86400000);
    const h = Math.floor((diff%86400000)/3600000);
    const m = Math.floor((diff%3600000)/60000);
    const s = Math.floor((diff%60000)/1000);
    const vals = { Days:d, Hours:h, Minutes:m, Seconds:s };
    [cdHero, cdMain].forEach(container => {
      container.querySelectorAll("[data-unit]").forEach(el => {
        const unit = el.dataset.unit;
        const newVal = String(vals[unit]).padStart(2,"0");
        if(el.textContent !== newVal){
          el.textContent = newVal;
          if(!reduceMotion){ el.classList.remove("flip"); void el.offsetWidth; el.classList.add("flip"); }
        }
      });
    });
  }
  tick();
  setInterval(tick, 1000);

  /* ============ OPEN INVITATION BUTTON ============ */
  document.getElementById("openInvite").addEventListener("click", () => {
    document.getElementById("story").scrollIntoView({ behavior:"smooth" });
  });

  /* ============ MAGNETIC BUTTONS (desktop only) ============ */
  if(!isTouch && !reduceMotion){
    document.querySelectorAll(".magnetic").forEach(btn => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width/2;
        const y = e.clientY - r.top - r.height/2;
        btn.style.transform = \`translate(\${x*0.18}px, \${y*0.35}px)\`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = "translate(0,0)"; });
    });
  }

  /* ============ CURSOR GLOW (desktop only) ============ */
  if(!isTouch && !reduceMotion){
    const glow = document.getElementById("cursorGlow");
    let gx=0, gy=0, cx=0, cy=0;
    window.addEventListener("mousemove", (e) => {
      gx = e.clientX; gy = e.clientY; glow.style.opacity = "1";
    });
    document.querySelector(".hero").addEventListener("mouseleave", () => { glow.style.opacity = "0"; });
    function loop(){
      cx += (gx-cx)*0.12; cy += (gy-cy)*0.12;
      glow.style.transform = \`translate(\${cx}px, \${cy}px) translate(-50%,-50%)\`;
      requestAnimationFrame(loop);
    }
    loop();
  }

  /* ============ TILT ON CARDS (desktop only) ============ */
  if(!isTouch && !reduceMotion){
    document.querySelectorAll(".g-item, .ev-card, .t-card").forEach(card => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left)/r.width - 0.5;
        const py = (e.clientY - r.top)/r.height - 0.5;
        card.style.transform = \`perspective(700px) rotateX(\${py*-6}deg) rotateY(\${px*6}deg) translateY(-4px)\`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  /* ============ PETALS CANVAS ============ */
  const canvas = document.getElementById("petals");
  const ctx = canvas.getContext("2d");
  let W, H, petals = [];
  function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);

  function makePetal(){
    return {
      x: Math.random()*W, y: -20 - Math.random()*200, r: 5 + Math.random()*6,
      speed: .4 + Math.random()*.8, drift: Math.random()*1 - 0.5,
      rot: Math.random()*Math.PI, rotSpeed: (Math.random()-0.5)*0.02,
      opacity: .35 + Math.random()*.4
    };
  }
  if(!reduceMotion){
    for(let i=0;i<24;i++) petals.push(makePetal());
    function draw(){
      ctx.clearRect(0,0,W,H);
      petals.forEach(p => {
        p.y += p.speed; p.x += p.drift; p.rot += p.rotSpeed;
        if(p.y > H+20){ Object.assign(p, makePetal(), {y:-20}); }
        ctx.save();
        ctx.translate(p.x,p.y); ctx.rotate(p.rot);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = "#D4AF37";
        ctx.beginPath();
        ctx.ellipse(0,0,p.r,p.r*0.6,0,0,Math.PI*2);
        ctx.fill();
        ctx.restore();
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ============ GALLERY ============ */
  const galleryData = [
    {cat:"engagement", label:"Engagement", h:220},
    {cat:"engagement", label:"Ring Exchange", h:280},
    {cat:"family", label:"Family Gathering", h:250},
    {cat:"family", label:"Blessings", h:200},
    {cat:"prewedding", label:"Pre-Wedding", h:300},
    {cat:"prewedding", label:"Golden Hour", h:230},
    {cat:"memories", label:"Laughter", h:210},
    {cat:"memories", label:"Together", h:260},
    {cat:"engagement", label:"The Proposal", h:240},
    {cat:"memories", label:"Tea & Talks", h:220},
  ];
  const masonry = document.getElementById("masonry");
  function paintGallery(filter){
    masonry.innerHTML = "";
    galleryData.filter(g => filter==="all" || g.cat===filter).forEach((g) => {
      const item = document.createElement("div");
      item.className = "g-item reveal";
      item.dataset.r = "";
      item.innerHTML = \`
        <div class="g-ph" style="height:\${g.h}px;">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 21v-7a2 2 0 012-2h12a2 2 0 012 2v7M4 21h16M9 12V4a1 1 0 011-1h4a1 1 0 011 1v8"/></svg>
          <span style="font-size:.7rem;letter-spacing:1px;opacity:.75;">\${g.label}</span>
        </div>
        <div class="g-overlay">\${g.label}</div>\`;
      item.addEventListener("click", () => openLightbox(g.label));
      masonry.appendChild(item);
      io.observe(item);
      requestAnimationFrame(()=> item.classList.add("in"));
      if(!isTouch && !reduceMotion){
        item.addEventListener("mousemove", (e) => {
          const r = item.getBoundingClientRect();
          const px = (e.clientX - r.left)/r.width - 0.5;
          const py = (e.clientY - r.top)/r.height - 0.5;
          item.style.transform = \`perspective(700px) rotateX(\${py*-6}deg) rotateY(\${px*6}deg)\`;
        });
        item.addEventListener("mouseleave", () => { item.style.transform = ""; });
      }
    });
  }
  paintGallery("all");
  document.querySelectorAll(".g-filter").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".g-filter").forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");
      paintGallery(btn.dataset.f);
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lbContent = document.getElementById("lbContent");
  function openLightbox(label){
    lbContent.innerHTML = \`<span style="font-size:.85rem;letter-spacing:1px;opacity:.8;">\${label}</span>\`;
    lightbox.classList.add("open");
  }
  document.getElementById("lbClose").addEventListener("click", ()=> lightbox.classList.remove("open"));
  lightbox.addEventListener("click", (e)=> { if(e.target===lightbox) lightbox.classList.remove("open"); });

  /* ============ GUEST WISHES (session only) ============ */
  const wishGrid = document.getElementById("wishGrid");
  let wishes = [
    { name:"Uncle Bilal", msg:"May Allah bless this union with love, mercy and endless barakah. Congratulations to you both!" },
    { name:"Zainab", msg:"So happy for you two! Wishing you a lifetime of laughter and tranquility, insha'Allah." }
  ];
  function paintWishes(){
    wishGrid.innerHTML = "";
    wishes.forEach((w) => {
      const card = document.createElement("div");
      card.className = "wish-card reveal";
      card.dataset.r = "";
      card.innerHTML = \`<div class="wish-name">\${w.name}</div><div class="wish-msg">\${w.msg}</div>\`;
      wishGrid.appendChild(card);
      io.observe(card);
      requestAnimationFrame(()=> card.classList.add("in"));
    });
  }
  paintWishes();
  document.getElementById("wishForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("wishName").value.trim();
    const msg = document.getElementById("wishMsg").value.trim();
    if(!name || !msg) return;
    wishes.unshift({name, msg});
    paintWishes();
    e.target.reset();
  });

  /* ============ RSVP ============ */
  document.getElementById("rsvpForm").addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.style.display = "none";
    document.getElementById("rsvp-success").style.display = "block";
    fireConfetti();
  });
  document.getElementById("declineBtn").addEventListener("click", () => {
    document.getElementById("attendSelect").value = "no";
    document.getElementById("rsvpForm").requestSubmit();
  });

  function fireConfetti(){
    const colors = ["#D4AF37","#0F5132","#F7E7CE"];
    for(let i=0;i<60;i++){
      const el = document.createElement("div");
      const size = 6 + Math.random()*6;
      el.style.cssText = \`position:fixed;top:-20px;left:\${Math.random()*100}vw;width:\${size}px;height:\${size}px;
        background:\${colors[Math.floor(Math.random()*colors.length)]};z-index:9998;border-radius:\${Math.random()>0.5?"50%":"2px"};
        pointer-events:none;\`;
      document.body.appendChild(el);
      const fall = el.animate([
        { transform:\`translateY(0) rotate(0deg)\`, opacity:1 },
        { transform:\`translateY(\${window.innerHeight+40}px) rotate(\${360+Math.random()*360}deg)\`, opacity:0 }
      ], { duration: 2600 + Math.random()*1600, easing:"cubic-bezier(.2,.6,.4,1)" });
      fall.onfinish = () => el.remove();
    }
  }

  /* ============ QUOTES ROTATION ============ */
  const quotes = [
    { text:"And among His signs is that He created for you mates from among yourselves, that you may find tranquility in them, and He placed between you affection and mercy.", src:"Qur'an 30:21" },
    { text:"The best of you are those who are best to their wives, and I am the best among you to my wives.", src:"Prophet Muhammad ﷺ" },
    { text:"They are a garment for you and you are a garment for them.", src:"Qur'an 2:187" }
  ];
  const quoteWrap = document.getElementById("quoteWrap");
  quotes.forEach((q,i) => {
    const div = document.createElement("div");
    div.className = "quote-item" + (i===0?" active":"");
    div.innerHTML = \`<p class="quote-text">"\${q.text}"</p><p class="quote-src">\${q.src}</p>\`;
    quoteWrap.appendChild(div);
  });
  const dotsWrap = document.createElement("div");
  dotsWrap.className = "quote-dots";
  quotes.forEach((_,i) => {
    const d = document.createElement("span"); d.className = "qd"+(i===0?" active":"");
    dotsWrap.appendChild(d);
  });
  quoteWrap.parentElement.appendChild(dotsWrap);
  let qIndex = 0;
  setInterval(() => {
    const items = quoteWrap.querySelectorAll(".quote-item");
    const dots = dotsWrap.querySelectorAll(".qd");
    items[qIndex].classList.remove("active");
    dots[qIndex].classList.remove("active");
    qIndex = (qIndex+1) % quotes.length;
    items[qIndex].classList.add("active");
    dots[qIndex].classList.add("active");
  }, 5500);

  /* ============ ADD TO CALENDAR (.ics) ============ */
  document.getElementById("calendarBtn").addEventListener("click", () => {
    const start = "20270115T170000";
    const end   = "20270115T230000";
    const ics = [
      "BEGIN:VCALENDAR","VERSION:2.0","BEGIN:VEVENT",
      \`SUMMARY:\${CONFIG.groom} & \${CONFIG.bride} — Nikkah Ceremony\`,
      \`DTSTART:\${start}\`, \`DTEND:\${end}\`,
      \`LOCATION:\${CONFIG.venueAddress}\`,
      \`DESCRIPTION:Together with our families, we invite you to celebrate our Nikkah.\`,
      "END:VEVENT","END:VCALENDAR"
    ].join("\\n");
    const blob = new Blob([ics], { type:"text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "Nikkah-Ceremony.ics"; a.click();
    URL.revokeObjectURL(url);
  });

  /* ============ SHARE BUTTON ============ */
  document.getElementById("shareBtn").addEventListener("click", async () => {
    const shareData = {
      title: \`\${CONFIG.groom} & \${CONFIG.bride}'s Nikkah\`,
      text: "Together with our families, we invite you to celebrate our Nikkah.",
      url: window.location.href
    };
    try{
      if(navigator.share){ await navigator.share(shareData); }
      else{ await navigator.clipboard.writeText(shareData.url); alert("Invitation link copied to clipboard!"); }
    }catch(err){ /* user cancelled share, ignore */ }
  });

  /* ============ MUSIC TOGGLE ============ */
  let playing = false;
  const musicToggle = document.getElementById("musicToggle");
  const audio = new Audio("/audio.mp3");
  audio.loop = true;
  audio.preload = "auto";

  function setMusicButton(active){
    if(musicToggle) musicToggle.style.opacity = active ? "1" : ".7";
  }

  async function startMusic(){
    try{
      await audio.play();
      playing = true;
      setMusicButton(true);
      return true;
    }catch(err){
      playing = false;
      setMusicButton(false);
      return false;
    }
  }

  function stopMusic(){
    audio.pause();
    playing = false;
    setMusicButton(false);
  }

  musicToggle.addEventListener("click", () => {
    if(playing) stopMusic();
    else startMusic();
  });

  /* ============ THEME TOGGLE ============ */
  document.getElementById("themeToggle").addEventListener("click", () => {
    const html = document.documentElement;
    html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
  });

})();
<\/script>
</body>
</html>
`,Yu=bm.match(/<style>([\s\S]*?)<\/style>/),ju=bm.match(/<body[^>]*>([\s\S]*?)<script>/);function yh(){const t={groom:"Fahad Gul",bride:"Nimra Dewan",eventDate:"2026-08-08T19:00:00",venueAddress:"Marry Banquet, Lodhran, Punjab, Pakistan"};function e(b){try{return decodeURIComponent(b)}catch{return b}}function a(b){return e(b).trim().split(/[-_\s]+/).filter(Boolean).map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join(" ")}function n(){const b=new URLSearchParams(window.location.search),x=b.get("name")||b.get("guest");if(x)return a(x);const M=window.location.pathname.replace(/\/+$/,"").split("/").pop()||"";return!M||M==="index"||/\.html?$/i.test(M)?null:a(M)}const l=[],i=(b,x,M,H)=>{b&&(b.addEventListener(x,M,H),l.push(()=>b.removeEventListener(x,M,H)))},u=(b,x)=>{const M=window.setInterval(b,x);return l.push(()=>window.clearInterval(M)),M},c=(b,x)=>{const M=window.setTimeout(b,x);return l.push(()=>window.clearTimeout(M)),M},o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,s=window.matchMedia("(hover: none)").matches;let p=!1;const h=new Audio("/audio.mp3");h.loop=!0,h.preload="auto";async function d(){try{return await h.play(),p=!0,!0}catch{return p=!1,!1}}const v=b=>{document.documentElement.classList.toggle("loader-locked",b),document.body.classList.toggle("loader-locked",b)};v(!0),i(document.getElementById("openCard"),"click",()=>{var b;(b=document.getElementById("loader"))==null||b.classList.add("hide"),v(!1),window.scrollTo(0,0),d()});const S=document.getElementById("scrollbar"),A=document.getElementById("mainNav");function Y(){const b=document.documentElement,x=b.scrollHeight-b.clientHeight,M=x>0?b.scrollTop/x*100:0;S&&(S.style.width=`${M}%`),A==null||A.classList.toggle("scrolled",b.scrollTop>60)}i(document,"scroll",Y,{passive:!0}),Y();const f=document.getElementById("burgerBtn"),r=document.getElementById("mobileMenu");i(f,"click",()=>r==null?void 0:r.classList.toggle("open")),r==null||r.querySelectorAll("a").forEach(b=>{i(b,"click",()=>r.classList.remove("open"))});const m=document.querySelectorAll("[data-nav]"),g=["story","invitation","details","venue","gallery","rsvp"].map(b=>document.getElementById(b)).filter(Boolean),T=new IntersectionObserver(b=>{b.forEach(x=>{x.isIntersecting&&m.forEach(M=>M.classList.toggle("active",M.getAttribute("href")===`#${x.target.id}`))})},{rootMargin:"-45% 0px -45% 0px"});g.forEach(b=>T.observe(b)),l.push(()=>T.disconnect()),document.body.classList.add("has-mobilebar");function _(){const b=window.matchMedia("(min-width:920px)").matches;document.body.classList.toggle("has-mobilebar",!b)}_(),i(window,"resize",_);const E=document.querySelectorAll("[data-r]"),w=new IntersectionObserver(b=>{b.forEach(x=>{x.isIntersecting&&(x.target.classList.add("in"),w.unobserve(x.target))})},{threshold:.15});E.forEach(b=>w.observe(b)),l.push(()=>w.disconnect());const C=document.getElementById("heroNames");function q(b,x){let M="",H=x;for(const et of b)M+=`<span class="char" style="animation-delay:${H}s">${et===" "?"&nbsp;":et}</span>`,H+=.035;return{html:M,next:H}}if(C){const b=q(t.groom,.1),x=q(t.bride,b.next+.35);C.innerHTML=`${b.html}<span class="amp cormorant">&amp;</span>${x.html}`}const ht=n();if(ht){const b=document.getElementById("greetingBar");b&&(b.textContent=`Dear ${ht}, you are cordially invited to the Nikkah ceremony of ${t.groom} & ${t.bride}.`,c(()=>b.classList.add("show"),2700),c(()=>b.classList.remove("show"),8200));const x=document.getElementById("loaderGuest");x&&(x.textContent=`Dear ${ht}`,x.hidden=!1);const M=document.getElementById("heroGuest");if(M){const Ut=M.querySelector(".gn");Ut&&(Ut.textContent=ht),M.hidden=!1}const H=document.querySelector(".hero-sub");H&&(H.textContent="you are cordially invited to the Nikkah ceremony of");const et=document.querySelector(".invite-quote");et&&(et.innerHTML=`"Dear ${ht}, you are cordially invited to the Nikkah ceremony of ${t.groom} & ${t.bride}."`)}const ue=new Date(t.eventDate).getTime();function Mn(b,x){b&&(b.innerHTML="",["Days","Hours","Minutes","Seconds"].forEach(M=>{const H=document.createElement("div");H.className=x?"cd-cell-lg":"cd-cell",H.innerHTML=`<div class="cd-inner"><div class="${x?"cd-num-lg":"cd-num"}" data-unit="${M}">00</div><div class="cd-label">${M}</div></div>`,b.appendChild(H)}))}const Al=document.getElementById("cd-hero"),Na=document.getElementById("cd-main");Mn(Al,!1),Mn(Na,!0);function z(){let b=Math.max(0,ue-Date.now());const x=Math.floor(b/864e5),M=Math.floor(b%864e5/36e5),H=Math.floor(b%36e5/6e4),et=Math.floor(b%6e4/1e3),Ut={Days:x,Hours:M,Minutes:H,Seconds:et};[Al,Na].forEach(ae=>{ae==null||ae.querySelectorAll("[data-unit]").forEach(ut=>{const ra=ut.dataset.unit,kt=String(Ut[ra]).padStart(2,"0");ut.textContent!==kt&&(ut.textContent=kt,o||(ut.classList.remove("flip"),ut.offsetWidth,ut.classList.add("flip")))})})}if(z(),u(z,1e3),i(document.getElementById("openInvite"),"click",()=>{var b;(b=document.getElementById("story"))==null||b.scrollIntoView({behavior:"smooth"})}),!s&&!o){let b=function(){et+=(M-et)*.12,Ut+=(H-Ut)*.12,x&&(x.style.transform=`translate(${et}px, ${Ut}px) translate(-50%,-50%)`),ae=requestAnimationFrame(b)};document.querySelectorAll(".magnetic").forEach(ut=>{i(ut,"mousemove",ra=>{const kt=ut.getBoundingClientRect(),eu=ra.clientX-kt.left-kt.width/2,au=ra.clientY-kt.top-kt.height/2;ut.style.transform=`translate(${eu*.18}px, ${au*.35}px)`}),i(ut,"mouseleave",()=>{ut.style.transform="translate(0,0)"})});const x=document.getElementById("cursorGlow");let M=0,H=0,et=0,Ut=0,ae=0;i(window,"mousemove",ut=>{M=ut.clientX,H=ut.clientY,x&&(x.style.opacity="1")}),i(document.querySelector(".hero"),"mouseleave",()=>{x&&(x.style.opacity="0")}),b(),l.push(()=>cancelAnimationFrame(ae)),document.querySelectorAll(".g-item, .ev-card, .t-card").forEach(ut=>{i(ut,"mousemove",ra=>{const kt=ut.getBoundingClientRect(),eu=(ra.clientX-kt.left)/kt.width-.5,au=(ra.clientY-kt.top)/kt.height-.5;ut.style.transform=`perspective(700px) rotateX(${au*-6}deg) rotateY(${eu*6}deg) translateY(-4px)`}),i(ut,"mouseleave",()=>{ut.style.transform=""})})}const N=document.getElementById("petals"),O=N==null?void 0:N.getContext("2d");let W=0,nt=0,ca=[],oa=0;function Ba(){N&&(W=N.width=window.innerWidth,nt=N.height=window.innerHeight)}Ba(),i(window,"resize",Ba);function ce(){return{x:Math.random()*W,y:-20-Math.random()*200,r:5+Math.random()*6,speed:.4+Math.random()*.8,drift:Math.random()*1-.5,rot:Math.random()*Math.PI,rotSpeed:(Math.random()-.5)*.02,opacity:.35+Math.random()*.4}}if(O&&!o){let b=function(){O.clearRect(0,0,W,nt),ca.forEach(x=>{x.y+=x.speed,x.x+=x.drift,x.rot+=x.rotSpeed,x.y>nt+20&&Object.assign(x,ce(),{y:-20}),O.save(),O.translate(x.x,x.y),O.rotate(x.rot),O.globalAlpha=x.opacity,O.fillStyle="#D4AF37",O.beginPath(),O.ellipse(0,0,x.r,x.r*.6,0,0,Math.PI*2),O.fill(),O.restore()}),oa=requestAnimationFrame(b)};for(let x=0;x<24;x++)ca.push(ce());b(),l.push(()=>cancelAnimationFrame(oa))}const _a=[{cat:"engagement",label:"Engagement",h:220},{cat:"engagement",label:"Ring Exchange",h:280},{cat:"family",label:"Family Gathering",h:250},{cat:"family",label:"Blessings",h:200},{cat:"prewedding",label:"Pre-Wedding",h:300},{cat:"prewedding",label:"Golden Hour",h:230},{cat:"memories",label:"Laughter",h:210},{cat:"memories",label:"Together",h:260},{cat:"engagement",label:"The Proposal",h:240},{cat:"memories",label:"Tea & Talks",h:220}],Ii=document.getElementById("masonry"),ve=document.getElementById("lightbox"),Yo=document.getElementById("lbContent");function xm(b){Yo&&(Yo.innerHTML=`<span style="font-size:.85rem;letter-spacing:1px;opacity:.8;">${b}</span>`),ve==null||ve.classList.add("open")}function jo(b){Ii&&(Ii.innerHTML="",_a.filter(x=>b==="all"||x.cat===b).forEach(x=>{const M=document.createElement("div");M.className="g-item reveal",M.dataset.r="",M.innerHTML=`
          <div class="g-ph" style="height:${x.h}px;">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 21v-7a2 2 0 012-2h12a2 2 0 012 2v7M4 21h16M9 12V4a1 1 0 011-1h4a1 1 0 011 1v8"/></svg>
            <span style="font-size:.7rem;letter-spacing:1px;opacity:.75;">${x.label}</span>
          </div>
          <div class="g-overlay">${x.label}</div>`,i(M,"click",()=>xm(x.label)),Ii.appendChild(M),w.observe(M),requestAnimationFrame(()=>M.classList.add("in")),!s&&!o&&(i(M,"mousemove",H=>{const et=M.getBoundingClientRect(),Ut=(H.clientX-et.left)/et.width-.5,ae=(H.clientY-et.top)/et.height-.5;M.style.transform=`perspective(700px) rotateX(${ae*-6}deg) rotateY(${Ut*6}deg)`}),i(M,"mouseleave",()=>{M.style.transform=""}))}))}jo("all"),document.querySelectorAll(".g-filter").forEach(b=>{i(b,"click",()=>{document.querySelectorAll(".g-filter").forEach(x=>x.classList.remove("active")),b.classList.add("active"),jo(b.dataset.f)})}),i(document.getElementById("lbClose"),"click",()=>ve==null?void 0:ve.classList.remove("open")),i(ve,"click",b=>{b.target===ve&&ve.classList.remove("open")});const Pi=document.getElementById("wishGrid");let Xo=[{name:"Uncle Bilal",msg:"May Allah bless this union with love, mercy and endless barakah. Congratulations to you both!"},{name:"Zainab",msg:"So happy for you two! Wishing you a lifetime of laughter and tranquility, insha'Allah."}];function Qo(){Pi&&(Pi.innerHTML="",Xo.forEach(b=>{const x=document.createElement("div");x.className="wish-card reveal",x.dataset.r="",x.innerHTML=`<div class="wish-name">${b.name}</div><div class="wish-msg">${b.msg}</div>`,Pi.appendChild(x),w.observe(x),requestAnimationFrame(()=>x.classList.add("in"))}))}Qo(),i(document.getElementById("wishForm"),"submit",b=>{var H,et;b.preventDefault();const x=(H=document.getElementById("wishName"))==null?void 0:H.value.trim(),M=(et=document.getElementById("wishMsg"))==null?void 0:et.value.trim();!x||!M||(Xo.unshift({name:x,msg:M}),Qo(),b.target.reset())});function Sm(){const b=["#D4AF37","#0F5132","#F7E7CE"];for(let x=0;x<60;x++){const M=document.createElement("div"),H=6+Math.random()*6;M.style.cssText=`position:fixed;top:-20px;left:${Math.random()*100}vw;width:${H}px;height:${H}px;background:${b[Math.floor(Math.random()*b.length)]};z-index:9998;border-radius:${Math.random()>.5?"50%":"2px"};pointer-events:none;`,document.body.appendChild(M);const et=M.animate([{transform:"translateY(0) rotate(0deg)",opacity:1},{transform:`translateY(${window.innerHeight+40}px) rotate(${360+Math.random()*360}deg)`,opacity:0}],{duration:2600+Math.random()*1600,easing:"cubic-bezier(.2,.6,.4,1)"});et.onfinish=()=>M.remove()}}const wl=document.getElementById("rsvpForm");i(wl,"submit",b=>{b.preventDefault(),b.target.style.display="none";const x=document.getElementById("rsvp-success");x&&(x.style.display="block"),Sm()}),i(document.getElementById("declineBtn"),"click",()=>{const b=document.getElementById("attendSelect");b&&(b.value="no"),wl==null||wl.requestSubmit()});const tu=[{text:"And among His signs is that He created for you mates from among yourselves, that you may find tranquility in them, and He placed between you affection and mercy.",src:"Qur'an 30:21"},{text:"The best of you are those who are best to their wives, and I am the best among you to my wives.",src:"Prophet Muhammad ﷺ"},{text:"They are a garment for you and you are a garment for them.",src:"Qur'an 2:187"}],Tn=document.getElementById("quoteWrap");let Ca=0;if(Tn){Tn.innerHTML="",tu.forEach((x,M)=>{const H=document.createElement("div");H.className=`quote-item${M===0?" active":""}`,H.innerHTML=`<p class="quote-text">"${x.text}"</p><p class="quote-src">${x.src}</p>`,Tn.appendChild(H)});const b=document.createElement("div");b.className="quote-dots",tu.forEach((x,M)=>{const H=document.createElement("span");H.className=`qd${M===0?" active":""}`,b.appendChild(H)}),Tn.parentElement.appendChild(b),l.push(()=>b.remove()),u(()=>{var H,et,Ut,ae;const x=Tn.querySelectorAll(".quote-item"),M=b.querySelectorAll(".qd");(H=x[Ca])==null||H.classList.remove("active"),(et=M[Ca])==null||et.classList.remove("active"),Ca=(Ca+1)%tu.length,(Ut=x[Ca])==null||Ut.classList.add("active"),(ae=M[Ca])==null||ae.classList.add("active")},5500)}return i(document.getElementById("calendarBtn"),"click",()=>{const b=["BEGIN:VCALENDAR","VERSION:2.0","BEGIN:VEVENT",`SUMMARY:${t.groom} & ${t.bride} - Nikkah Ceremony`,"DTSTART:20260808T190000","DTEND:20260808T230000",`LOCATION:${t.venueAddress}`,"DESCRIPTION:Together with our families, we invite you to celebrate our Nikkah.","END:VEVENT","END:VCALENDAR"].join(`
`),x=new Blob([b],{type:"text/calendar"}),M=URL.createObjectURL(x),H=document.createElement("a");H.href=M,H.download="Nikkah-Ceremony.ics",H.click(),URL.revokeObjectURL(M)}),()=>{l.reverse().forEach(b=>b()),document.body.classList.remove("has-mobilebar")}}function bh(){const t=Pn.useMemo(()=>({css:(Yu==null?void 0:Yu[1])??"",body:(ju==null?void 0:ju[1])??""}),[]);return Pn.useEffect(()=>(document.title="Fahad & Nimra - Our Nikkah",yh()),[]),Cn.createElement(Cn.Fragment,null,Cn.createElement("style",{dangerouslySetInnerHTML:{__html:t.css}}),Cn.createElement("div",{dangerouslySetInnerHTML:{__html:t.body}}))}gh.createRoot(document.getElementById("root")).render(Cn.createElement(bh,null));
