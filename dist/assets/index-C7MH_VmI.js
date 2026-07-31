(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))l(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const u of i.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&l(u)}).observe(document,{childList:!0,subtree:!0});function a(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function l(n){if(n.ep)return;n.ep=!0;const i=a(n);fetch(n.href,i)}})();function Tm(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Sf={exports:{}},D={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yc=Symbol.for("react.transitional.element"),Mm=Symbol.for("react.portal"),Am=Symbol.for("react.fragment"),wm=Symbol.for("react.strict_mode"),Om=Symbol.for("react.profiler"),Dm=Symbol.for("react.consumer"),Nm=Symbol.for("react.context"),Bm=Symbol.for("react.forward_ref"),_m=Symbol.for("react.suspense"),Cm=Symbol.for("react.memo"),Ef=Symbol.for("react.lazy"),Um=Symbol.for("react.activity"),ko=Symbol.iterator;function Hm(t){return t===null||typeof t!="object"?null:(t=ko&&t[ko]||t["@@iterator"],typeof t=="function"?t:null)}var zf={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Tf=Object.assign,Mf={};function gl(t,e,a){this.props=t,this.context=e,this.refs=Mf,this.updater=a||zf}gl.prototype.isReactComponent={};gl.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};gl.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Af(){}Af.prototype=gl.prototype;function Xc(t,e,a){this.props=t,this.context=e,this.refs=Mf,this.updater=a||zf}var jc=Xc.prototype=new Af;jc.constructor=Xc;Tf(jc,gl.prototype);jc.isPureReactComponent=!0;var Ko=Array.isArray;function Vu(){}var I={H:null,A:null,T:null,S:null},wf=Object.prototype.hasOwnProperty;function Qc(t,e,a){var l=a.ref;return{$$typeof:Yc,type:t,key:e,ref:l!==void 0?l:null,props:a}}function qm(t,e){return Qc(t.type,e,t.props)}function Vc(t){return typeof t=="object"&&t!==null&&t.$$typeof===Yc}function Gm(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var Jo=/\/+/g;function iu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Gm(""+t.key):e.toString(36)}function Lm(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Vu,Vu):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Ga(t,e,a,l,n){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var u=!1;if(t===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(t.$$typeof){case Yc:case Mm:u=!0;break;case Ef:return u=t._init,Ga(u(t._payload),e,a,l,n)}}if(u)return n=n(t),u=l===""?"."+iu(t,0):l,Ko(n)?(a="",u!=null&&(a=u.replace(Jo,"$&/")+"/"),Ga(n,e,a,"",function(r){return r})):n!=null&&(Vc(n)&&(n=qm(n,a+(n.key==null||t&&t.key===n.key?"":(""+n.key).replace(Jo,"$&/")+"/")+u)),e.push(n)),1;u=0;var c=l===""?".":l+":";if(Ko(t))for(var o=0;o<t.length;o++)l=t[o],i=c+iu(l,o),u+=Ga(l,e,a,i,n);else if(o=Hm(t),typeof o=="function")for(t=o.call(t),o=0;!(l=t.next()).done;)l=l.value,i=c+iu(l,o++),u+=Ga(l,e,a,i,n);else if(i==="object"){if(typeof t.then=="function")return Ga(Lm(t),e,a,l,n);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return u}function Dn(t,e,a){if(t==null)return t;var l=[],n=0;return Ga(t,l,"","",function(i){return e.call(a,i,n++)}),l}function Rm(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var $o=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ym={map:Dn,forEach:function(t,e,a){Dn(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return Dn(t,function(){e++}),e},toArray:function(t){return Dn(t,function(e){return e})||[]},only:function(t){if(!Vc(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};D.Activity=Um;D.Children=Ym;D.Component=gl;D.Fragment=Am;D.Profiler=Om;D.PureComponent=Xc;D.StrictMode=wm;D.Suspense=_m;D.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I;D.__COMPILER_RUNTIME={__proto__:null,c:function(t){return I.H.useMemoCache(t)}};D.cache=function(t){return function(){return t.apply(null,arguments)}};D.cacheSignal=function(){return null};D.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var l=Tf({},t.props),n=t.key;if(e!=null)for(i in e.key!==void 0&&(n=""+e.key),e)!wf.call(e,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&e.ref===void 0||(l[i]=e[i]);var i=arguments.length-2;if(i===1)l.children=a;else if(1<i){for(var u=Array(i),c=0;c<i;c++)u[c]=arguments[c+2];l.children=u}return Qc(t.type,n,l)};D.createContext=function(t){return t={$$typeof:Nm,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:Dm,_context:t},t};D.createElement=function(t,e,a){var l,n={},i=null;if(e!=null)for(l in e.key!==void 0&&(i=""+e.key),e)wf.call(e,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(n[l]=e[l]);var u=arguments.length-2;if(u===1)n.children=a;else if(1<u){for(var c=Array(u),o=0;o<u;o++)c[o]=arguments[o+2];n.children=c}if(t&&t.defaultProps)for(l in u=t.defaultProps,u)n[l]===void 0&&(n[l]=u[l]);return Qc(t,i,n)};D.createRef=function(){return{current:null}};D.forwardRef=function(t){return{$$typeof:Bm,render:t}};D.isValidElement=Vc;D.lazy=function(t){return{$$typeof:Ef,_payload:{_status:-1,_result:t},_init:Rm}};D.memo=function(t,e){return{$$typeof:Cm,type:t,compare:e===void 0?null:e}};D.startTransition=function(t){var e=I.T,a={};I.T=a;try{var l=t(),n=I.S;n!==null&&n(a,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(Vu,$o)}catch(i){$o(i)}finally{e!==null&&a.types!==null&&(e.types=a.types),I.T=e}};D.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()};D.use=function(t){return I.H.use(t)};D.useActionState=function(t,e,a){return I.H.useActionState(t,e,a)};D.useCallback=function(t,e){return I.H.useCallback(t,e)};D.useContext=function(t){return I.H.useContext(t)};D.useDebugValue=function(){};D.useDeferredValue=function(t,e){return I.H.useDeferredValue(t,e)};D.useEffect=function(t,e){return I.H.useEffect(t,e)};D.useEffectEvent=function(t){return I.H.useEffectEvent(t)};D.useId=function(){return I.H.useId()};D.useImperativeHandle=function(t,e,a){return I.H.useImperativeHandle(t,e,a)};D.useInsertionEffect=function(t,e){return I.H.useInsertionEffect(t,e)};D.useLayoutEffect=function(t,e){return I.H.useLayoutEffect(t,e)};D.useMemo=function(t,e){return I.H.useMemo(t,e)};D.useOptimistic=function(t,e){return I.H.useOptimistic(t,e)};D.useReducer=function(t,e,a){return I.H.useReducer(t,e,a)};D.useRef=function(t){return I.H.useRef(t)};D.useState=function(t){return I.H.useState(t)};D.useSyncExternalStore=function(t,e,a){return I.H.useSyncExternalStore(t,e,a)};D.useTransition=function(){return I.H.useTransition()};D.version="19.2.7";Sf.exports=D;var Il=Sf.exports;const _l=Tm(Il);var Of={exports:{}},Hi={},Df={exports:{}},Nf={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(z,H){var C=z.length;z.push(H);t:for(;0<C;){var tt=C-1>>>1,it=z[tt];if(0<n(it,H))z[tt]=H,z[C]=it,C=tt;else break t}}function a(z){return z.length===0?null:z[0]}function l(z){if(z.length===0)return null;var H=z[0],C=z.pop();if(C!==H){z[0]=C;t:for(var tt=0,it=z.length,_a=it>>>1;tt<_a;){var qe=2*(tt+1)-1,Ht=z[qe],oe=qe+1,Ca=z[oe];if(0>n(Ht,C))oe<it&&0>n(Ca,Ht)?(z[tt]=Ca,z[oe]=C,tt=oe):(z[tt]=Ht,z[qe]=C,tt=qe);else if(oe<it&&0>n(Ca,C))z[tt]=Ca,z[oe]=C,tt=oe;else break t}}return H}function n(z,H){var C=z.sortIndex-H.sortIndex;return C!==0?C:z.id-H.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var u=Date,c=u.now();t.unstable_now=function(){return u.now()-c}}var o=[],r=[],g=1,h=null,d=3,v=!1,S=!1,A=!1,X=!1,f=typeof setTimeout=="function"?setTimeout:null,s=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;function p(z){for(var H=a(r);H!==null;){if(H.callback===null)l(r);else if(H.startTime<=z)l(r),H.sortIndex=H.expirationTime,e(o,H);else break;H=a(r)}}function M(z){if(A=!1,p(z),!S)if(a(o)!==null)S=!0,N||(N=!0,le());else{var H=a(r);H!==null&&fa(M,H.startTime-z)}}var N=!1,E=-1,O=5,B=-1;function q(){return X?!0:!(t.unstable_now()-B<O)}function zt(){if(X=!1,N){var z=t.unstable_now();B=z;var H=!0;try{t:{S=!1,A&&(A=!1,s(E),E=-1),v=!0;var C=d;try{e:{for(p(z),h=a(o);h!==null&&!(h.expirationTime>z&&q());){var tt=h.callback;if(typeof tt=="function"){h.callback=null,d=h.priorityLevel;var it=tt(h.expirationTime<=z);if(z=t.unstable_now(),typeof it=="function"){h.callback=it,p(z),H=!0;break e}h===a(o)&&l(o),p(z)}else l(o);h=a(o)}if(h!==null)H=!0;else{var _a=a(r);_a!==null&&fa(M,_a.startTime-z),H=!1}}break t}finally{h=null,d=C,v=!1}H=void 0}}finally{H?le():N=!1}}}var le;if(typeof m=="function")le=function(){m(zt)};else if(typeof MessageChannel<"u"){var ge=new MessageChannel,Ut=ge.port2;ge.port1.onmessage=zt,le=function(){Ut.postMessage(null)}}else le=function(){f(zt,0)};function fa(z,H){E=f(function(){z(t.unstable_now())},H)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(z){z.callback=null},t.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):O=0<z?Math.floor(1e3/z):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_next=function(z){switch(d){case 1:case 2:case 3:var H=3;break;default:H=d}var C=d;d=H;try{return z()}finally{d=C}},t.unstable_requestPaint=function(){X=!0},t.unstable_runWithPriority=function(z,H){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var C=d;d=z;try{return H()}finally{d=C}},t.unstable_scheduleCallback=function(z,H,C){var tt=t.unstable_now();switch(typeof C=="object"&&C!==null?(C=C.delay,C=typeof C=="number"&&0<C?tt+C:tt):C=tt,z){case 1:var it=-1;break;case 2:it=250;break;case 5:it=1073741823;break;case 4:it=1e4;break;default:it=5e3}return it=C+it,z={id:g++,callback:H,priorityLevel:z,startTime:C,expirationTime:it,sortIndex:-1},C>tt?(z.sortIndex=C,e(r,z),a(o)===null&&z===a(r)&&(A?(s(E),E=-1):A=!0,fa(M,C-tt))):(z.sortIndex=it,e(o,z),S||v||(S=!0,N||(N=!0,le()))),z},t.unstable_shouldYield=q,t.unstable_wrapCallback=function(z){var H=d;return function(){var C=d;d=H;try{return z.apply(this,arguments)}finally{d=C}}}})(Nf);Df.exports=Nf;var Xm=Df.exports,Bf={exports:{}},At={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jm=Il;function _f(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ge(){}var Mt={d:{f:Ge,r:function(){throw Error(_f(522))},D:Ge,C:Ge,L:Ge,m:Ge,X:Ge,S:Ge,M:Ge},p:0,findDOMNode:null},Qm=Symbol.for("react.portal");function Vm(t,e,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Qm,key:l==null?null:""+l,children:t,containerInfo:e,implementation:a}}var Ll=jm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function qi(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}At.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Mt;At.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(_f(299));return Vm(t,e,null,a)};At.flushSync=function(t){var e=Ll.T,a=Mt.p;try{if(Ll.T=null,Mt.p=2,t)return t()}finally{Ll.T=e,Mt.p=a,Mt.d.f()}};At.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Mt.d.C(t,e))};At.prefetchDNS=function(t){typeof t=="string"&&Mt.d.D(t)};At.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,l=qi(a,e.crossOrigin),n=typeof e.integrity=="string"?e.integrity:void 0,i=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?Mt.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:l,integrity:n,fetchPriority:i}):a==="script"&&Mt.d.X(t,{crossOrigin:l,integrity:n,fetchPriority:i,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};At.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=qi(e.as,e.crossOrigin);Mt.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&Mt.d.M(t)};At.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,l=qi(a,e.crossOrigin);Mt.d.L(t,a,{crossOrigin:l,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};At.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=qi(e.as,e.crossOrigin);Mt.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else Mt.d.m(t)};At.requestFormReset=function(t){Mt.d.r(t)};At.unstable_batchedUpdates=function(t,e){return t(e)};At.useFormState=function(t,e,a){return Ll.H.useFormState(t,e,a)};At.useFormStatus=function(){return Ll.H.useHostTransitionStatus()};At.version="19.2.7";function Cf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Cf)}catch(t){console.error(t)}}Cf(),Bf.exports=At;var Zm=Bf.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vt=Xm,Uf=Il,km=Zm;function y(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Hf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function vn(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function qf(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Gf(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Wo(t){if(vn(t)!==t)throw Error(y(188))}function Km(t){var e=t.alternate;if(!e){if(e=vn(t),e===null)throw Error(y(188));return e!==t?null:t}for(var a=t,l=e;;){var n=a.return;if(n===null)break;var i=n.alternate;if(i===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===a)return Wo(n),t;if(i===l)return Wo(n),e;i=i.sibling}throw Error(y(188))}if(a.return!==l.return)a=n,l=i;else{for(var u=!1,c=n.child;c;){if(c===a){u=!0,a=n,l=i;break}if(c===l){u=!0,l=n,a=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===a){u=!0,a=i,l=n;break}if(c===l){u=!0,l=i,a=n;break}c=c.sibling}if(!u)throw Error(y(189))}}if(a.alternate!==l)throw Error(y(190))}if(a.tag!==3)throw Error(y(188));return a.stateNode.current===a?t:e}function Lf(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=Lf(t),e!==null)return e;t=t.sibling}return null}var P=Object.assign,Jm=Symbol.for("react.element"),Nn=Symbol.for("react.transitional.element"),Cl=Symbol.for("react.portal"),Ya=Symbol.for("react.fragment"),Rf=Symbol.for("react.strict_mode"),Zu=Symbol.for("react.profiler"),Yf=Symbol.for("react.consumer"),Te=Symbol.for("react.context"),Zc=Symbol.for("react.forward_ref"),ku=Symbol.for("react.suspense"),Ku=Symbol.for("react.suspense_list"),kc=Symbol.for("react.memo"),Le=Symbol.for("react.lazy"),Ju=Symbol.for("react.activity"),$m=Symbol.for("react.memo_cache_sentinel"),Fo=Symbol.iterator;function Ml(t){return t===null||typeof t!="object"?null:(t=Fo&&t[Fo]||t["@@iterator"],typeof t=="function"?t:null)}var Wm=Symbol.for("react.client.reference");function $u(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Wm?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ya:return"Fragment";case Zu:return"Profiler";case Rf:return"StrictMode";case ku:return"Suspense";case Ku:return"SuspenseList";case Ju:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case Cl:return"Portal";case Te:return t.displayName||"Context";case Yf:return(t._context.displayName||"Context")+".Consumer";case Zc:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case kc:return e=t.displayName||null,e!==null?e:$u(t.type)||"Memo";case Le:e=t._payload,t=t._init;try{return $u(t(e))}catch{}}return null}var Ul=Array.isArray,w=Uf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=km.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pa={pending:!1,data:null,method:null,action:null},Wu=[],Xa=-1;function ve(t){return{current:t}}function pt(t){0>Xa||(t.current=Wu[Xa],Wu[Xa]=null,Xa--)}function $(t,e){Xa++,Wu[Xa]=t.current,t.current=e}var me=ve(null),Pl=ve(null),$e=ve(null),ui=ve(null);function ci(t,e){switch($($e,e),$(Pl,t),$(me,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?lf(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=lf(e),t=um(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}pt(me),$(me,t)}function il(){pt(me),pt(Pl),pt($e)}function Fu(t){t.memoizedState!==null&&$(ui,t);var e=me.current,a=um(e,t.type);e!==a&&($(Pl,t),$(me,a))}function oi(t){Pl.current===t&&(pt(me),pt(Pl)),ui.current===t&&(pt(ui),rn._currentValue=pa)}var uu,Io;function ma(t){if(uu===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);uu=e&&e[1]||"",Io=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+uu+t+Io}var cu=!1;function ou(t,e){if(!t||cu)return"";cu=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(v){var d=v}Reflect.construct(t,[],h)}else{try{h.call()}catch(v){d=v}t.call(h.prototype)}}else{try{throw Error()}catch(v){d=v}(h=t())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(v){if(v&&d&&typeof v.stack=="string")return[v.stack,d.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var o=u.split(`
`),r=c.split(`
`);for(n=l=0;l<o.length&&!o[l].includes("DetermineComponentFrameRoot");)l++;for(;n<r.length&&!r[n].includes("DetermineComponentFrameRoot");)n++;if(l===o.length||n===r.length)for(l=o.length-1,n=r.length-1;1<=l&&0<=n&&o[l]!==r[n];)n--;for(;1<=l&&0<=n;l--,n--)if(o[l]!==r[n]){if(l!==1||n!==1)do if(l--,n--,0>n||o[l]!==r[n]){var g=`
`+o[l].replace(" at new "," at ");return t.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",t.displayName)),g}while(1<=l&&0<=n);break}}}finally{cu=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?ma(a):""}function Fm(t,e){switch(t.tag){case 26:case 27:case 5:return ma(t.type);case 16:return ma("Lazy");case 13:return t.child!==e&&e!==null?ma("Suspense Fallback"):ma("Suspense");case 19:return ma("SuspenseList");case 0:case 15:return ou(t.type,!1);case 11:return ou(t.type.render,!1);case 1:return ou(t.type,!0);case 31:return ma("Activity");default:return""}}function Po(t){try{var e="",a=null;do e+=Fm(t,a),a=t,t=t.return;while(t);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Iu=Object.prototype.hasOwnProperty,Kc=vt.unstable_scheduleCallback,su=vt.unstable_cancelCallback,Im=vt.unstable_shouldYield,Pm=vt.unstable_requestPaint,Yt=vt.unstable_now,t0=vt.unstable_getCurrentPriorityLevel,Xf=vt.unstable_ImmediatePriority,jf=vt.unstable_UserBlockingPriority,si=vt.unstable_NormalPriority,e0=vt.unstable_LowPriority,Qf=vt.unstable_IdlePriority,a0=vt.log,l0=vt.unstable_setDisableYieldValue,hn=null,Xt=null;function Ve(t){if(typeof a0=="function"&&l0(t),Xt&&typeof Xt.setStrictMode=="function")try{Xt.setStrictMode(hn,t)}catch{}}var jt=Math.clz32?Math.clz32:u0,n0=Math.log,i0=Math.LN2;function u0(t){return t>>>=0,t===0?32:31-(n0(t)/i0|0)|0}var Bn=256,_n=262144,Cn=4194304;function va(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Gi(t,e,a){var l=t.pendingLanes;if(l===0)return 0;var n=0,i=t.suspendedLanes,u=t.pingedLanes;t=t.warmLanes;var c=l&134217727;return c!==0?(l=c&~i,l!==0?n=va(l):(u&=c,u!==0?n=va(u):a||(a=c&~t,a!==0&&(n=va(a))))):(c=l&~i,c!==0?n=va(c):u!==0?n=va(u):a||(a=l&~t,a!==0&&(n=va(a)))),n===0?0:e!==0&&e!==n&&!(e&i)&&(i=n&-n,a=e&-e,i>=a||i===32&&(a&4194048)!==0)?e:n}function gn(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function c0(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vf(){var t=Cn;return Cn<<=1,!(Cn&62914560)&&(Cn=4194304),t}function fu(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function pn(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function o0(t,e,a,l,n,i){var u=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var c=t.entanglements,o=t.expirationTimes,r=t.hiddenUpdates;for(a=u&~a;0<a;){var g=31-jt(a),h=1<<g;c[g]=0,o[g]=-1;var d=r[g];if(d!==null)for(r[g]=null,g=0;g<d.length;g++){var v=d[g];v!==null&&(v.lane&=-536870913)}a&=~h}l!==0&&Zf(t,l,0),i!==0&&n===0&&t.tag!==0&&(t.suspendedLanes|=i&~(u&~e))}function Zf(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var l=31-jt(e);t.entangledLanes|=e,t.entanglements[l]=t.entanglements[l]|1073741824|a&261930}function kf(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var l=31-jt(a),n=1<<l;n&e|t[l]&e&&(t[l]|=e),a&=~n}}function Kf(t,e){var a=e&-e;return a=a&42?1:Jc(a),a&(t.suspendedLanes|e)?0:a}function Jc(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function $c(t){return t&=-t,2<t?8<t?t&134217727?32:268435456:8:2}function Jf(){var t=Q.p;return t!==0?t:(t=window.event,t===void 0?32:pm(t.type))}function ts(t,e){var a=Q.p;try{return Q.p=t,e()}finally{Q.p=a}}var oa=Math.random().toString(36).slice(2),bt="__reactFiber$"+oa,_t="__reactProps$"+oa,pl="__reactContainer$"+oa,Pu="__reactEvents$"+oa,s0="__reactListeners$"+oa,f0="__reactHandles$"+oa,es="__reactResources$"+oa,yn="__reactMarker$"+oa;function Wc(t){delete t[bt],delete t[_t],delete t[Pu],delete t[s0],delete t[f0]}function ja(t){var e=t[bt];if(e)return e;for(var a=t.parentNode;a;){if(e=a[pl]||a[bt]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=sf(t);t!==null;){if(a=t[bt])return a;t=sf(t)}return e}t=a,a=t.parentNode}return null}function yl(t){if(t=t[bt]||t[pl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Hl(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(y(33))}function Ia(t){var e=t[es];return e||(e=t[es]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function gt(t){t[yn]=!0}var $f=new Set,Wf={};function wa(t,e){ul(t,e),ul(t+"Capture",e)}function ul(t,e){for(Wf[t]=e,t=0;t<e.length;t++)$f.add(e[t])}var r0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),as={},ls={};function d0(t){return Iu.call(ls,t)?!0:Iu.call(as,t)?!1:r0.test(t)?ls[t]=!0:(as[t]=!0,!1)}function Zn(t,e,a){if(d0(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function Un(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function pe(t,e,a,l){if(l===null)t.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+l)}}function Jt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ff(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function m0(t,e,a){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,i=l.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return n.call(this)},set:function(u){a=""+u,i.call(this,u)}}),Object.defineProperty(t,e,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(u){a=""+u},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function tc(t){if(!t._valueTracker){var e=Ff(t)?"checked":"value";t._valueTracker=m0(t,e,""+t[e])}}function If(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),l="";return t&&(l=Ff(t)?t.checked?"true":"false":t.value),t=l,t!==a?(e.setValue(t),!0):!1}function fi(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var v0=/[\n"\\]/g;function Ft(t){return t.replace(v0,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function ec(t,e,a,l,n,i,u,c){t.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?t.type=u:t.removeAttribute("type"),e!=null?u==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Jt(e)):t.value!==""+Jt(e)&&(t.value=""+Jt(e)):u!=="submit"&&u!=="reset"||t.removeAttribute("value"),e!=null?ac(t,u,Jt(e)):a!=null?ac(t,u,Jt(a)):l!=null&&t.removeAttribute("value"),n==null&&i!=null&&(t.defaultChecked=!!i),n!=null&&(t.checked=n&&typeof n!="function"&&typeof n!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.name=""+Jt(c):t.removeAttribute("name")}function Pf(t,e,a,l,n,i,u,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),e!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){tc(t);return}a=a!=null?""+Jt(a):"",e=e!=null?""+Jt(e):a,c||e===t.value||(t.value=e),t.defaultValue=e}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=c?t.checked:!!l,t.defaultChecked=!!l,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.name=u),tc(t)}function ac(t,e,a){e==="number"&&fi(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Pa(t,e,a,l){if(t=t.options,e){e={};for(var n=0;n<a.length;n++)e["$"+a[n]]=!0;for(a=0;a<t.length;a++)n=e.hasOwnProperty("$"+t[a].value),t[a].selected!==n&&(t[a].selected=n),n&&l&&(t[a].defaultSelected=!0)}else{for(a=""+Jt(a),e=null,n=0;n<t.length;n++){if(t[n].value===a){t[n].selected=!0,l&&(t[n].defaultSelected=!0);return}e!==null||t[n].disabled||(e=t[n])}e!==null&&(e.selected=!0)}}function tr(t,e,a){if(e!=null&&(e=""+Jt(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+Jt(a):""}function er(t,e,a,l){if(e==null){if(l!=null){if(a!=null)throw Error(y(92));if(Ul(l)){if(1<l.length)throw Error(y(93));l=l[0]}a=l}a==null&&(a=""),e=a}a=Jt(e),t.defaultValue=a,l=t.textContent,l===a&&l!==""&&l!==null&&(t.value=l),tc(t)}function cl(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var h0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ns(t,e,a){var l=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":l?t.setProperty(e,a):typeof a!="number"||a===0||h0.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function ar(t,e,a){if(e!=null&&typeof e!="object")throw Error(y(62));if(t=t.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="");for(var n in e)l=e[n],e.hasOwnProperty(n)&&a[n]!==l&&ns(t,n,l)}else for(var i in e)e.hasOwnProperty(i)&&ns(t,i,e[i])}function Fc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var g0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),p0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function kn(t){return p0.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Me(){}var lc=null;function Ic(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Qa=null,tl=null;function is(t){var e=yl(t);if(e&&(t=e.stateNode)){var a=t[_t]||null;t:switch(t=e.stateNode,e.type){case"input":if(ec(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ft(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var l=a[e];if(l!==t&&l.form===t.form){var n=l[_t]||null;if(!n)throw Error(y(90));ec(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(e=0;e<a.length;e++)l=a[e],l.form===t.form&&If(l)}break t;case"textarea":tr(t,a.value,a.defaultValue);break t;case"select":e=a.value,e!=null&&Pa(t,!!a.multiple,e,!1)}}}var ru=!1;function lr(t,e,a){if(ru)return t(e,a);ru=!0;try{var l=t(e);return l}finally{if(ru=!1,(Qa!==null||tl!==null)&&($i(),Qa&&(e=Qa,t=tl,tl=Qa=null,is(e),t)))for(e=0;e<t.length;e++)is(t[e])}}function tn(t,e){var a=t.stateNode;if(a===null)return null;var l=a[_t]||null;if(l===null)return null;a=l[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(y(231,e,typeof a));return a}var Ne=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nc=!1;if(Ne)try{var Al={};Object.defineProperty(Al,"passive",{get:function(){nc=!0}}),window.addEventListener("test",Al,Al),window.removeEventListener("test",Al,Al)}catch{nc=!1}var Ze=null,Pc=null,Kn=null;function nr(){if(Kn)return Kn;var t,e=Pc,a=e.length,l,n="value"in Ze?Ze.value:Ze.textContent,i=n.length;for(t=0;t<a&&e[t]===n[t];t++);var u=a-t;for(l=1;l<=u&&e[a-l]===n[i-l];l++);return Kn=n.slice(t,1<l?1-l:void 0)}function Jn(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Hn(){return!0}function us(){return!1}function Ct(t){function e(a,l,n,i,u){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(a=t[c],this[c]=a?a(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Hn:us,this.isPropagationStopped=us,this}return P(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hn)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hn)},persist:function(){},isPersistent:Hn}),e}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Li=Ct(Oa),bn=P({},Oa,{view:0,detail:0}),y0=Ct(bn),du,mu,wl,Ri=P({},bn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:to,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==wl&&(wl&&t.type==="mousemove"?(du=t.screenX-wl.screenX,mu=t.screenY-wl.screenY):mu=du=0,wl=t),du)},movementY:function(t){return"movementY"in t?t.movementY:mu}}),cs=Ct(Ri),b0=P({},Ri,{dataTransfer:0}),x0=Ct(b0),S0=P({},bn,{relatedTarget:0}),vu=Ct(S0),E0=P({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),z0=Ct(E0),T0=P({},Oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),M0=Ct(T0),A0=P({},Oa,{data:0}),os=Ct(A0),w0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},O0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},D0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function N0(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=D0[t])?!!e[t]:!1}function to(){return N0}var B0=P({},bn,{key:function(t){if(t.key){var e=w0[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Jn(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?O0[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:to,charCode:function(t){return t.type==="keypress"?Jn(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Jn(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),_0=Ct(B0),C0=P({},Ri,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ss=Ct(C0),U0=P({},bn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:to}),H0=Ct(U0),q0=P({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),G0=Ct(q0),L0=P({},Ri,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),R0=Ct(L0),Y0=P({},Oa,{newState:0,oldState:0}),X0=Ct(Y0),j0=[9,13,27,32],eo=Ne&&"CompositionEvent"in window,Rl=null;Ne&&"documentMode"in document&&(Rl=document.documentMode);var Q0=Ne&&"TextEvent"in window&&!Rl,ir=Ne&&(!eo||Rl&&8<Rl&&11>=Rl),fs=" ",rs=!1;function ur(t,e){switch(t){case"keyup":return j0.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cr(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Va=!1;function V0(t,e){switch(t){case"compositionend":return cr(e);case"keypress":return e.which!==32?null:(rs=!0,fs);case"textInput":return t=e.data,t===fs&&rs?null:t;default:return null}}function Z0(t,e){if(Va)return t==="compositionend"||!eo&&ur(t,e)?(t=nr(),Kn=Pc=Ze=null,Va=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ir&&e.locale!=="ko"?null:e.data;default:return null}}var k0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ds(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!k0[t.type]:e==="textarea"}function or(t,e,a,l){Qa?tl?tl.push(l):tl=[l]:Qa=l,e=Oi(e,"onChange"),0<e.length&&(a=new Li("onChange","change",null,a,l),t.push({event:a,listeners:e}))}var Yl=null,en=null;function K0(t){lm(t,0)}function Yi(t){var e=Hl(t);if(If(e))return t}function ms(t,e){if(t==="change")return e}var sr=!1;if(Ne){var hu;if(Ne){var gu="oninput"in document;if(!gu){var vs=document.createElement("div");vs.setAttribute("oninput","return;"),gu=typeof vs.oninput=="function"}hu=gu}else hu=!1;sr=hu&&(!document.documentMode||9<document.documentMode)}function hs(){Yl&&(Yl.detachEvent("onpropertychange",fr),en=Yl=null)}function fr(t){if(t.propertyName==="value"&&Yi(en)){var e=[];or(e,en,t,Ic(t)),lr(K0,e)}}function J0(t,e,a){t==="focusin"?(hs(),Yl=e,en=a,Yl.attachEvent("onpropertychange",fr)):t==="focusout"&&hs()}function $0(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Yi(en)}function W0(t,e){if(t==="click")return Yi(e)}function F0(t,e){if(t==="input"||t==="change")return Yi(e)}function I0(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Vt=typeof Object.is=="function"?Object.is:I0;function an(t,e){if(Vt(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),l=Object.keys(e);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!Iu.call(e,n)||!Vt(t[n],e[n]))return!1}return!0}function gs(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ps(t,e){var a=gs(t);t=0;for(var l;a;){if(a.nodeType===3){if(l=t+a.textContent.length,t<=e&&l>=e)return{node:a,offset:e-t};t=l}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=gs(a)}}function rr(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?rr(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function dr(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=fi(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=fi(t.document)}return e}function ao(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var P0=Ne&&"documentMode"in document&&11>=document.documentMode,Za=null,ic=null,Xl=null,uc=!1;function ys(t,e,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;uc||Za==null||Za!==fi(l)||(l=Za,"selectionStart"in l&&ao(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Xl&&an(Xl,l)||(Xl=l,l=Oi(ic,"onSelect"),0<l.length&&(e=new Li("onSelect","select",null,e,a),t.push({event:e,listeners:l}),e.target=Za)))}function da(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var ka={animationend:da("Animation","AnimationEnd"),animationiteration:da("Animation","AnimationIteration"),animationstart:da("Animation","AnimationStart"),transitionrun:da("Transition","TransitionRun"),transitionstart:da("Transition","TransitionStart"),transitioncancel:da("Transition","TransitionCancel"),transitionend:da("Transition","TransitionEnd")},pu={},mr={};Ne&&(mr=document.createElement("div").style,"AnimationEvent"in window||(delete ka.animationend.animation,delete ka.animationiteration.animation,delete ka.animationstart.animation),"TransitionEvent"in window||delete ka.transitionend.transition);function Da(t){if(pu[t])return pu[t];if(!ka[t])return t;var e=ka[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in mr)return pu[t]=e[a];return t}var vr=Da("animationend"),hr=Da("animationiteration"),gr=Da("animationstart"),tv=Da("transitionrun"),ev=Da("transitionstart"),av=Da("transitioncancel"),pr=Da("transitionend"),yr=new Map,cc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cc.push("scrollEnd");function ce(t,e){yr.set(t,e),wa(e,[t])}var ri=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Kt=[],Ka=0,lo=0;function Xi(){for(var t=Ka,e=lo=Ka=0;e<t;){var a=Kt[e];Kt[e++]=null;var l=Kt[e];Kt[e++]=null;var n=Kt[e];Kt[e++]=null;var i=Kt[e];if(Kt[e++]=null,l!==null&&n!==null){var u=l.pending;u===null?n.next=n:(n.next=u.next,u.next=n),l.pending=n}i!==0&&br(a,n,i)}}function ji(t,e,a,l){Kt[Ka++]=t,Kt[Ka++]=e,Kt[Ka++]=a,Kt[Ka++]=l,lo|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function no(t,e,a,l){return ji(t,e,a,l),di(t)}function Na(t,e){return ji(t,null,null,e),di(t)}function br(t,e,a){t.lanes|=a;var l=t.alternate;l!==null&&(l.lanes|=a);for(var n=!1,i=t.return;i!==null;)i.childLanes|=a,l=i.alternate,l!==null&&(l.childLanes|=a),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(n=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,n&&e!==null&&(n=31-jt(a),t=i.hiddenUpdates,l=t[n],l===null?t[n]=[e]:l.push(e),e.lane=a|536870912),i):null}function di(t){if(50<Wl)throw Wl=0,Oc=null,Error(y(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Ja={};function lv(t,e,a,l){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Lt(t,e,a,l){return new lv(t,e,a,l)}function io(t){return t=t.prototype,!(!t||!t.isReactComponent)}function we(t,e){var a=t.alternate;return a===null?(a=Lt(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function xr(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function $n(t,e,a,l,n,i){var u=0;if(l=t,typeof t=="function")io(t)&&(u=1);else if(typeof t=="string")u=oh(t,a,me.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case Ju:return t=Lt(31,a,e,n),t.elementType=Ju,t.lanes=i,t;case Ya:return ya(a.children,n,i,e);case Rf:u=8,n|=24;break;case Zu:return t=Lt(12,a,e,n|2),t.elementType=Zu,t.lanes=i,t;case ku:return t=Lt(13,a,e,n),t.elementType=ku,t.lanes=i,t;case Ku:return t=Lt(19,a,e,n),t.elementType=Ku,t.lanes=i,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Te:u=10;break t;case Yf:u=9;break t;case Zc:u=11;break t;case kc:u=14;break t;case Le:u=16,l=null;break t}u=29,a=Error(y(130,t===null?"null":typeof t,"")),l=null}return e=Lt(u,a,e,n),e.elementType=t,e.type=l,e.lanes=i,e}function ya(t,e,a,l){return t=Lt(7,t,l,e),t.lanes=a,t}function yu(t,e,a){return t=Lt(6,t,null,e),t.lanes=a,t}function Sr(t){var e=Lt(18,null,null,0);return e.stateNode=t,e}function bu(t,e,a){return e=Lt(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var bs=new WeakMap;function It(t,e){if(typeof t=="object"&&t!==null){var a=bs.get(t);return a!==void 0?a:(e={value:t,source:e,stack:Po(e)},bs.set(t,e),e)}return{value:t,source:e,stack:Po(e)}}var $a=[],Wa=0,mi=null,ln=0,$t=[],Wt=0,na=null,fe=1,re="";function Ee(t,e){$a[Wa++]=ln,$a[Wa++]=mi,mi=t,ln=e}function Er(t,e,a){$t[Wt++]=fe,$t[Wt++]=re,$t[Wt++]=na,na=t;var l=fe;t=re;var n=32-jt(l)-1;l&=~(1<<n),a+=1;var i=32-jt(e)+n;if(30<i){var u=n-n%5;i=(l&(1<<u)-1).toString(32),l>>=u,n-=u,fe=1<<32-jt(e)+n|a<<n|l,re=i+t}else fe=1<<i|a<<n|l,re=t}function uo(t){t.return!==null&&(Ee(t,1),Er(t,1,0))}function co(t){for(;t===mi;)mi=$a[--Wa],$a[Wa]=null,ln=$a[--Wa],$a[Wa]=null;for(;t===na;)na=$t[--Wt],$t[Wt]=null,re=$t[--Wt],$t[Wt]=null,fe=$t[--Wt],$t[Wt]=null}function zr(t,e){$t[Wt++]=fe,$t[Wt++]=re,$t[Wt++]=na,fe=e.id,re=e.overflow,na=t}var xt=null,F=null,Y=!1,We=null,Pt=!1,oc=Error(y(519));function ia(t){var e=Error(y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw nn(It(e,t)),oc}function xs(t){var e=t.stateNode,a=t.type,l=t.memoizedProps;switch(e[bt]=t,e[_t]=l,a){case"dialog":G("cancel",e),G("close",e);break;case"iframe":case"object":case"embed":G("load",e);break;case"video":case"audio":for(a=0;a<sn.length;a++)G(sn[a],e);break;case"source":G("error",e);break;case"img":case"image":case"link":G("error",e),G("load",e);break;case"details":G("toggle",e);break;case"input":G("invalid",e),Pf(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":G("invalid",e);break;case"textarea":G("invalid",e),er(e,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||l.suppressHydrationWarning===!0||im(e.textContent,a)?(l.popover!=null&&(G("beforetoggle",e),G("toggle",e)),l.onScroll!=null&&G("scroll",e),l.onScrollEnd!=null&&G("scrollend",e),l.onClick!=null&&(e.onclick=Me),e=!0):e=!1,e||ia(t,!0)}function Ss(t){for(xt=t.return;xt;)switch(xt.tag){case 5:case 31:case 13:Pt=!1;return;case 27:case 3:Pt=!0;return;default:xt=xt.return}}function Ha(t){if(t!==xt)return!1;if(!Y)return Ss(t),Y=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Cc(t.type,t.memoizedProps)),a=!a),a&&F&&ia(t),Ss(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(y(317));F=of(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(y(317));F=of(t)}else e===27?(e=F,sa(t.type)?(t=Gc,Gc=null,F=t):F=e):F=xt?ee(t.stateNode.nextSibling):null;return!0}function Ea(){F=xt=null,Y=!1}function xu(){var t=We;return t!==null&&(Nt===null?Nt=t:Nt.push.apply(Nt,t),We=null),t}function nn(t){We===null?We=[t]:We.push(t)}var sc=ve(null),Ba=null,Ae=null;function Ye(t,e,a){$(sc,e._currentValue),e._currentValue=a}function Oe(t){t._currentValue=sc.current,pt(sc)}function fc(t,e,a){for(;t!==null;){var l=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),t===a)break;t=t.return}}function rc(t,e,a,l){var n=t.child;for(n!==null&&(n.return=t);n!==null;){var i=n.dependencies;if(i!==null){var u=n.child;i=i.firstContext;t:for(;i!==null;){var c=i;i=n;for(var o=0;o<e.length;o++)if(c.context===e[o]){i.lanes|=a,c=i.alternate,c!==null&&(c.lanes|=a),fc(i.return,a,t),l||(u=null);break t}i=c.next}}else if(n.tag===18){if(u=n.return,u===null)throw Error(y(341));u.lanes|=a,i=u.alternate,i!==null&&(i.lanes|=a),fc(u,a,t),u=null}else u=n.child;if(u!==null)u.return=n;else for(u=n;u!==null;){if(u===t){u=null;break}if(n=u.sibling,n!==null){n.return=u.return,u=n;break}u=u.return}n=u}}function bl(t,e,a,l){t=null;for(var n=e,i=!1;n!==null;){if(!i){if(n.flags&524288)i=!0;else if(n.flags&262144)break}if(n.tag===10){var u=n.alternate;if(u===null)throw Error(y(387));if(u=u.memoizedProps,u!==null){var c=n.type;Vt(n.pendingProps.value,u.value)||(t!==null?t.push(c):t=[c])}}else if(n===ui.current){if(u=n.alternate,u===null)throw Error(y(387));u.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(t!==null?t.push(rn):t=[rn])}n=n.return}t!==null&&rc(e,t,a,l),e.flags|=262144}function vi(t){for(t=t.firstContext;t!==null;){if(!Vt(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function za(t){Ba=t,Ae=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function St(t){return Tr(Ba,t)}function qn(t,e){return Ba===null&&za(t),Tr(t,e)}function Tr(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},Ae===null){if(t===null)throw Error(y(308));Ae=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Ae=Ae.next=e;return a}var nv=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,l){t.push(l)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},iv=vt.unstable_scheduleCallback,uv=vt.unstable_NormalPriority,rt={$$typeof:Te,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function oo(){return{controller:new nv,data:new Map,refCount:0}}function xn(t){t.refCount--,t.refCount===0&&iv(uv,function(){t.controller.abort()})}var jl=null,dc=0,ol=0,el=null;function cv(t,e){if(jl===null){var a=jl=[];dc=0,ol=Uo(),el={status:"pending",value:void 0,then:function(l){a.push(l)}}}return dc++,e.then(Es,Es),e}function Es(){if(--dc===0&&jl!==null){el!==null&&(el.status="fulfilled");var t=jl;jl=null,ol=0,el=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function ov(t,e){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return t.then(function(){l.status="fulfilled",l.value=e;for(var n=0;n<a.length;n++)(0,a[n])(e)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var zs=w.S;w.S=function(t,e){Ld=Yt(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&cv(t,e),zs!==null&&zs(t,e)};var ba=ve(null);function so(){var t=ba.current;return t!==null?t:J.pooledCache}function Wn(t,e){e===null?$(ba,ba.current):$(ba,e.pool)}function Mr(){var t=so();return t===null?null:{parent:rt._currentValue,pool:t}}var xl=Error(y(460)),fo=Error(y(474)),Qi=Error(y(542)),hi={then:function(){}};function Ts(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Ar(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(Me,Me),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,As(t),t;default:if(typeof e.status=="string")e.then(Me,Me);else{if(t=J,t!==null&&100<t.shellSuspendCounter)throw Error(y(482));t=e,t.status="pending",t.then(function(l){if(e.status==="pending"){var n=e;n.status="fulfilled",n.value=l}},function(l){if(e.status==="pending"){var n=e;n.status="rejected",n.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,As(t),t}throw xa=e,xl}}function ha(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(xa=a,xl):a}}var xa=null;function Ms(){if(xa===null)throw Error(y(459));var t=xa;return xa=null,t}function As(t){if(t===xl||t===Qi)throw Error(y(483))}var al=null,un=0;function Gn(t){var e=un;return un+=1,al===null&&(al=[]),Ar(al,t,e)}function Ol(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Ln(t,e){throw e.$$typeof===Jm?Error(y(525)):(t=Object.prototype.toString.call(e),Error(y(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function wr(t){function e(f,s){if(t){var m=f.deletions;m===null?(f.deletions=[s],f.flags|=16):m.push(s)}}function a(f,s){if(!t)return null;for(;s!==null;)e(f,s),s=s.sibling;return null}function l(f){for(var s=new Map;f!==null;)f.key!==null?s.set(f.key,f):s.set(f.index,f),f=f.sibling;return s}function n(f,s){return f=we(f,s),f.index=0,f.sibling=null,f}function i(f,s,m){return f.index=m,t?(m=f.alternate,m!==null?(m=m.index,m<s?(f.flags|=67108866,s):m):(f.flags|=67108866,s)):(f.flags|=1048576,s)}function u(f){return t&&f.alternate===null&&(f.flags|=67108866),f}function c(f,s,m,p){return s===null||s.tag!==6?(s=yu(m,f.mode,p),s.return=f,s):(s=n(s,m),s.return=f,s)}function o(f,s,m,p){var M=m.type;return M===Ya?g(f,s,m.props.children,p,m.key):s!==null&&(s.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Le&&ha(M)===s.type)?(s=n(s,m.props),Ol(s,m),s.return=f,s):(s=$n(m.type,m.key,m.props,null,f.mode,p),Ol(s,m),s.return=f,s)}function r(f,s,m,p){return s===null||s.tag!==4||s.stateNode.containerInfo!==m.containerInfo||s.stateNode.implementation!==m.implementation?(s=bu(m,f.mode,p),s.return=f,s):(s=n(s,m.children||[]),s.return=f,s)}function g(f,s,m,p,M){return s===null||s.tag!==7?(s=ya(m,f.mode,p,M),s.return=f,s):(s=n(s,m),s.return=f,s)}function h(f,s,m){if(typeof s=="string"&&s!==""||typeof s=="number"||typeof s=="bigint")return s=yu(""+s,f.mode,m),s.return=f,s;if(typeof s=="object"&&s!==null){switch(s.$$typeof){case Nn:return m=$n(s.type,s.key,s.props,null,f.mode,m),Ol(m,s),m.return=f,m;case Cl:return s=bu(s,f.mode,m),s.return=f,s;case Le:return s=ha(s),h(f,s,m)}if(Ul(s)||Ml(s))return s=ya(s,f.mode,m,null),s.return=f,s;if(typeof s.then=="function")return h(f,Gn(s),m);if(s.$$typeof===Te)return h(f,qn(f,s),m);Ln(f,s)}return null}function d(f,s,m,p){var M=s!==null?s.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return M!==null?null:c(f,s,""+m,p);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Nn:return m.key===M?o(f,s,m,p):null;case Cl:return m.key===M?r(f,s,m,p):null;case Le:return m=ha(m),d(f,s,m,p)}if(Ul(m)||Ml(m))return M!==null?null:g(f,s,m,p,null);if(typeof m.then=="function")return d(f,s,Gn(m),p);if(m.$$typeof===Te)return d(f,s,qn(f,m),p);Ln(f,m)}return null}function v(f,s,m,p,M){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return f=f.get(m)||null,c(s,f,""+p,M);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Nn:return f=f.get(p.key===null?m:p.key)||null,o(s,f,p,M);case Cl:return f=f.get(p.key===null?m:p.key)||null,r(s,f,p,M);case Le:return p=ha(p),v(f,s,m,p,M)}if(Ul(p)||Ml(p))return f=f.get(m)||null,g(s,f,p,M,null);if(typeof p.then=="function")return v(f,s,m,Gn(p),M);if(p.$$typeof===Te)return v(f,s,m,qn(s,p),M);Ln(s,p)}return null}function S(f,s,m,p){for(var M=null,N=null,E=s,O=s=0,B=null;E!==null&&O<m.length;O++){E.index>O?(B=E,E=null):B=E.sibling;var q=d(f,E,m[O],p);if(q===null){E===null&&(E=B);break}t&&E&&q.alternate===null&&e(f,E),s=i(q,s,O),N===null?M=q:N.sibling=q,N=q,E=B}if(O===m.length)return a(f,E),Y&&Ee(f,O),M;if(E===null){for(;O<m.length;O++)E=h(f,m[O],p),E!==null&&(s=i(E,s,O),N===null?M=E:N.sibling=E,N=E);return Y&&Ee(f,O),M}for(E=l(E);O<m.length;O++)B=v(E,f,O,m[O],p),B!==null&&(t&&B.alternate!==null&&E.delete(B.key===null?O:B.key),s=i(B,s,O),N===null?M=B:N.sibling=B,N=B);return t&&E.forEach(function(zt){return e(f,zt)}),Y&&Ee(f,O),M}function A(f,s,m,p){if(m==null)throw Error(y(151));for(var M=null,N=null,E=s,O=s=0,B=null,q=m.next();E!==null&&!q.done;O++,q=m.next()){E.index>O?(B=E,E=null):B=E.sibling;var zt=d(f,E,q.value,p);if(zt===null){E===null&&(E=B);break}t&&E&&zt.alternate===null&&e(f,E),s=i(zt,s,O),N===null?M=zt:N.sibling=zt,N=zt,E=B}if(q.done)return a(f,E),Y&&Ee(f,O),M;if(E===null){for(;!q.done;O++,q=m.next())q=h(f,q.value,p),q!==null&&(s=i(q,s,O),N===null?M=q:N.sibling=q,N=q);return Y&&Ee(f,O),M}for(E=l(E);!q.done;O++,q=m.next())q=v(E,f,O,q.value,p),q!==null&&(t&&q.alternate!==null&&E.delete(q.key===null?O:q.key),s=i(q,s,O),N===null?M=q:N.sibling=q,N=q);return t&&E.forEach(function(le){return e(f,le)}),Y&&Ee(f,O),M}function X(f,s,m,p){if(typeof m=="object"&&m!==null&&m.type===Ya&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Nn:t:{for(var M=m.key;s!==null;){if(s.key===M){if(M=m.type,M===Ya){if(s.tag===7){a(f,s.sibling),p=n(s,m.props.children),p.return=f,f=p;break t}}else if(s.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Le&&ha(M)===s.type){a(f,s.sibling),p=n(s,m.props),Ol(p,m),p.return=f,f=p;break t}a(f,s);break}else e(f,s);s=s.sibling}m.type===Ya?(p=ya(m.props.children,f.mode,p,m.key),p.return=f,f=p):(p=$n(m.type,m.key,m.props,null,f.mode,p),Ol(p,m),p.return=f,f=p)}return u(f);case Cl:t:{for(M=m.key;s!==null;){if(s.key===M)if(s.tag===4&&s.stateNode.containerInfo===m.containerInfo&&s.stateNode.implementation===m.implementation){a(f,s.sibling),p=n(s,m.children||[]),p.return=f,f=p;break t}else{a(f,s);break}else e(f,s);s=s.sibling}p=bu(m,f.mode,p),p.return=f,f=p}return u(f);case Le:return m=ha(m),X(f,s,m,p)}if(Ul(m))return S(f,s,m,p);if(Ml(m)){if(M=Ml(m),typeof M!="function")throw Error(y(150));return m=M.call(m),A(f,s,m,p)}if(typeof m.then=="function")return X(f,s,Gn(m),p);if(m.$$typeof===Te)return X(f,s,qn(f,m),p);Ln(f,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,s!==null&&s.tag===6?(a(f,s.sibling),p=n(s,m),p.return=f,f=p):(a(f,s),p=yu(m,f.mode,p),p.return=f,f=p),u(f)):a(f,s)}return function(f,s,m,p){try{un=0;var M=X(f,s,m,p);return al=null,M}catch(E){if(E===xl||E===Qi)throw E;var N=Lt(29,E,null,f.mode);return N.lanes=p,N.return=f,N}finally{}}}var Ta=wr(!0),Or=wr(!1),Re=!1;function ro(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mc(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Fe(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ie(t,e,a){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,j&2){var n=l.pending;return n===null?e.next=e:(e.next=n.next,n.next=e),l.pending=e,e=di(t),br(t,null,a),e}return ji(t,l,e,a),di(t)}function Ql(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,kf(t,a)}}function Su(t,e){var a=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?n=i=u:i=i.next=u,a=a.next}while(a!==null);i===null?n=i=e:i=i.next=e}else n=i=e;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var vc=!1;function Vl(){if(vc){var t=el;if(t!==null)throw t}}function Zl(t,e,a,l){vc=!1;var n=t.updateQueue;Re=!1;var i=n.firstBaseUpdate,u=n.lastBaseUpdate,c=n.shared.pending;if(c!==null){n.shared.pending=null;var o=c,r=o.next;o.next=null,u===null?i=r:u.next=r,u=o;var g=t.alternate;g!==null&&(g=g.updateQueue,c=g.lastBaseUpdate,c!==u&&(c===null?g.firstBaseUpdate=r:c.next=r,g.lastBaseUpdate=o))}if(i!==null){var h=n.baseState;u=0,g=r=o=null,c=i;do{var d=c.lane&-536870913,v=d!==c.lane;if(v?(R&d)===d:(l&d)===d){d!==0&&d===ol&&(vc=!0),g!==null&&(g=g.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var S=t,A=c;d=e;var X=a;switch(A.tag){case 1:if(S=A.payload,typeof S=="function"){h=S.call(X,h,d);break t}h=S;break t;case 3:S.flags=S.flags&-65537|128;case 0:if(S=A.payload,d=typeof S=="function"?S.call(X,h,d):S,d==null)break t;h=P({},h,d);break t;case 2:Re=!0}}d=c.callback,d!==null&&(t.flags|=64,v&&(t.flags|=8192),v=n.callbacks,v===null?n.callbacks=[d]:v.push(d))}else v={lane:d,tag:c.tag,payload:c.payload,callback:c.callback,next:null},g===null?(r=g=v,o=h):g=g.next=v,u|=d;if(c=c.next,c===null){if(c=n.shared.pending,c===null)break;v=c,c=v.next,v.next=null,n.lastBaseUpdate=v,n.shared.pending=null}}while(!0);g===null&&(o=h),n.baseState=o,n.firstBaseUpdate=r,n.lastBaseUpdate=g,i===null&&(n.shared.lanes=0),ca|=u,t.lanes=u,t.memoizedState=h}}function Dr(t,e){if(typeof t!="function")throw Error(y(191,t));t.call(e)}function Nr(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Dr(a[t],e)}var sl=ve(null),gi=ve(0);function ws(t,e){t=Ue,$(gi,t),$(sl,e),Ue=t|e.baseLanes}function hc(){$(gi,Ue),$(sl,sl.current)}function mo(){Ue=gi.current,pt(sl),pt(gi)}var Zt=ve(null),te=null;function Xe(t){var e=t.alternate;$(ct,ct.current&1),$(Zt,t),te===null&&(e===null||sl.current!==null||e.memoizedState!==null)&&(te=t)}function gc(t){$(ct,ct.current),$(Zt,t),te===null&&(te=t)}function Br(t){t.tag===22?($(ct,ct.current),$(Zt,t),te===null&&(te=t)):je()}function je(){$(ct,ct.current),$(Zt,Zt.current)}function Gt(t){pt(Zt),te===t&&(te=null),pt(ct)}var ct=ve(0);function pi(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Hc(a)||qc(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Be=0,_=null,K=null,st=null,yi=!1,ll=!1,Ma=!1,bi=0,cn=0,nl=null,sv=0;function lt(){throw Error(y(321))}function vo(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Vt(t[a],e[a]))return!1;return!0}function ho(t,e,a,l,n,i){return Be=i,_=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,w.H=t===null||t.memoizedState===null?od:Ao,Ma=!1,i=a(l,n),Ma=!1,ll&&(i=Cr(e,a,l,n)),_r(t),i}function _r(t){w.H=on;var e=K!==null&&K.next!==null;if(Be=0,st=K=_=null,yi=!1,cn=0,nl=null,e)throw Error(y(300));t===null||dt||(t=t.dependencies,t!==null&&vi(t)&&(dt=!0))}function Cr(t,e,a,l){_=t;var n=0;do{if(ll&&(nl=null),cn=0,ll=!1,25<=n)throw Error(y(301));if(n+=1,st=K=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}w.H=sd,i=e(a,l)}while(ll);return i}function fv(){var t=w.H,e=t.useState()[0];return e=typeof e.then=="function"?Sn(e):e,t=t.useState()[0],(K!==null?K.memoizedState:null)!==t&&(_.flags|=1024),e}function go(){var t=bi!==0;return bi=0,t}function po(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function yo(t){if(yi){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}yi=!1}Be=0,st=K=_=null,ll=!1,cn=bi=0,nl=null}function Tt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return st===null?_.memoizedState=st=t:st=st.next=t,st}function ot(){if(K===null){var t=_.alternate;t=t!==null?t.memoizedState:null}else t=K.next;var e=st===null?_.memoizedState:st.next;if(e!==null)st=e,K=t;else{if(t===null)throw _.alternate===null?Error(y(467)):Error(y(310));K=t,t={memoizedState:K.memoizedState,baseState:K.baseState,baseQueue:K.baseQueue,queue:K.queue,next:null},st===null?_.memoizedState=st=t:st=st.next=t}return st}function Vi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Sn(t){var e=cn;return cn+=1,nl===null&&(nl=[]),t=Ar(nl,t,e),e=_,(st===null?e.memoizedState:st.next)===null&&(e=e.alternate,w.H=e===null||e.memoizedState===null?od:Ao),t}function Zi(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Sn(t);if(t.$$typeof===Te)return St(t)}throw Error(y(438,String(t)))}function bo(t){var e=null,a=_.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var l=_.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(n){return n.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=Vi(),_.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),l=0;l<t;l++)a[l]=$m;return e.index++,a}function _e(t,e){return typeof e=="function"?e(t):e}function Fn(t){var e=ot();return xo(e,K,t)}function xo(t,e,a){var l=t.queue;if(l===null)throw Error(y(311));l.lastRenderedReducer=a;var n=t.baseQueue,i=l.pending;if(i!==null){if(n!==null){var u=n.next;n.next=i.next,i.next=u}e.baseQueue=n=i,l.pending=null}if(i=t.baseState,n===null)t.memoizedState=i;else{e=n.next;var c=u=null,o=null,r=e,g=!1;do{var h=r.lane&-536870913;if(h!==r.lane?(R&h)===h:(Be&h)===h){var d=r.revertLane;if(d===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null}),h===ol&&(g=!0);else if((Be&d)===d){r=r.next,d===ol&&(g=!0);continue}else h={lane:0,revertLane:r.revertLane,gesture:null,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},o===null?(c=o=h,u=i):o=o.next=h,_.lanes|=d,ca|=d;h=r.action,Ma&&a(i,h),i=r.hasEagerState?r.eagerState:a(i,h)}else d={lane:h,revertLane:r.revertLane,gesture:r.gesture,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},o===null?(c=o=d,u=i):o=o.next=d,_.lanes|=h,ca|=h;r=r.next}while(r!==null&&r!==e);if(o===null?u=i:o.next=c,!Vt(i,t.memoizedState)&&(dt=!0,g&&(a=el,a!==null)))throw a;t.memoizedState=i,t.baseState=u,t.baseQueue=o,l.lastRenderedState=i}return n===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function Eu(t){var e=ot(),a=e.queue;if(a===null)throw Error(y(311));a.lastRenderedReducer=t;var l=a.dispatch,n=a.pending,i=e.memoizedState;if(n!==null){a.pending=null;var u=n=n.next;do i=t(i,u.action),u=u.next;while(u!==n);Vt(i,e.memoizedState)||(dt=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),a.lastRenderedState=i}return[i,l]}function Ur(t,e,a){var l=_,n=ot(),i=Y;if(i){if(a===void 0)throw Error(y(407));a=a()}else a=e();var u=!Vt((K||n).memoizedState,a);if(u&&(n.memoizedState=a,dt=!0),n=n.queue,So(Gr.bind(null,l,n,t),[t]),n.getSnapshot!==e||u||st!==null&&st.memoizedState.tag&1){if(l.flags|=2048,fl(9,{destroy:void 0},qr.bind(null,l,n,a,e),null),J===null)throw Error(y(349));i||Be&127||Hr(l,e,a)}return a}function Hr(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=_.updateQueue,e===null?(e=Vi(),_.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function qr(t,e,a,l){e.value=a,e.getSnapshot=l,Lr(e)&&Rr(t)}function Gr(t,e,a){return a(function(){Lr(e)&&Rr(t)})}function Lr(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Vt(t,a)}catch{return!0}}function Rr(t){var e=Na(t,2);e!==null&&Bt(e,t,2)}function pc(t){var e=Tt();if(typeof t=="function"){var a=t;if(t=a(),Ma){Ve(!0);try{a()}finally{Ve(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_e,lastRenderedState:t},e}function Yr(t,e,a,l){return t.baseState=a,xo(t,K,typeof l=="function"?l:_e)}function rv(t,e,a,l,n){if(Ki(t))throw Error(y(485));if(t=e.action,t!==null){var i={payload:n,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};w.T!==null?a(!0):i.isTransition=!1,l(i),a=e.pending,a===null?(i.next=e.pending=i,Xr(e,i)):(i.next=a.next,e.pending=a.next=i)}}function Xr(t,e){var a=e.action,l=e.payload,n=t.state;if(e.isTransition){var i=w.T,u={};w.T=u;try{var c=a(n,l),o=w.S;o!==null&&o(u,c),Os(t,e,c)}catch(r){yc(t,e,r)}finally{i!==null&&u.types!==null&&(i.types=u.types),w.T=i}}else try{i=a(n,l),Os(t,e,i)}catch(r){yc(t,e,r)}}function Os(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){Ds(t,e,l)},function(l){return yc(t,e,l)}):Ds(t,e,a)}function Ds(t,e,a){e.status="fulfilled",e.value=a,jr(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,Xr(t,a)))}function yc(t,e,a){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=a,jr(e),e=e.next;while(e!==l)}t.action=null}function jr(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Qr(t,e){return e}function Ns(t,e){if(Y){var a=J.formState;if(a!==null){t:{var l=_;if(Y){if(F){e:{for(var n=F,i=Pt;n.nodeType!==8;){if(!i){n=null;break e}if(n=ee(n.nextSibling),n===null){n=null;break e}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){F=ee(n.nextSibling),l=n.data==="F!";break t}}ia(l)}l=!1}l&&(e=a[0])}}return a=Tt(),a.memoizedState=a.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qr,lastRenderedState:e},a.queue=l,a=id.bind(null,_,l),l.dispatch=a,l=pc(!1),i=Mo.bind(null,_,!1,l.queue),l=Tt(),n={state:e,dispatch:null,action:t,pending:null},l.queue=n,a=rv.bind(null,_,n,i,a),n.dispatch=a,l.memoizedState=t,[e,a,!1]}function Bs(t){var e=ot();return Vr(e,K,t)}function Vr(t,e,a){if(e=xo(t,e,Qr)[0],t=Fn(_e)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=Sn(e)}catch(u){throw u===xl?Qi:u}else l=e;e=ot();var n=e.queue,i=n.dispatch;return a!==e.memoizedState&&(_.flags|=2048,fl(9,{destroy:void 0},dv.bind(null,n,a),null)),[l,i,t]}function dv(t,e){t.action=e}function _s(t){var e=ot(),a=K;if(a!==null)return Vr(e,a,t);ot(),e=e.memoizedState,a=ot();var l=a.queue.dispatch;return a.memoizedState=t,[e,l,!1]}function fl(t,e,a,l){return t={tag:t,create:a,deps:l,inst:e,next:null},e=_.updateQueue,e===null&&(e=Vi(),_.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(l=a.next,a.next=t,t.next=l,e.lastEffect=t),t}function Zr(){return ot().memoizedState}function In(t,e,a,l){var n=Tt();_.flags|=t,n.memoizedState=fl(1|e,{destroy:void 0},a,l===void 0?null:l)}function ki(t,e,a,l){var n=ot();l=l===void 0?null:l;var i=n.memoizedState.inst;K!==null&&l!==null&&vo(l,K.memoizedState.deps)?n.memoizedState=fl(e,i,a,l):(_.flags|=t,n.memoizedState=fl(1|e,i,a,l))}function Cs(t,e){In(8390656,8,t,e)}function So(t,e){ki(2048,8,t,e)}function mv(t){_.flags|=4;var e=_.updateQueue;if(e===null)e=Vi(),_.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function kr(t){var e=ot().memoizedState;return mv({ref:e,nextImpl:t}),function(){if(j&2)throw Error(y(440));return e.impl.apply(void 0,arguments)}}function Kr(t,e){return ki(4,2,t,e)}function Jr(t,e){return ki(4,4,t,e)}function $r(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Wr(t,e,a){a=a!=null?a.concat([t]):null,ki(4,4,$r.bind(null,e,t),a)}function Eo(){}function Fr(t,e){var a=ot();e=e===void 0?null:e;var l=a.memoizedState;return e!==null&&vo(e,l[1])?l[0]:(a.memoizedState=[t,e],t)}function Ir(t,e){var a=ot();e=e===void 0?null:e;var l=a.memoizedState;if(e!==null&&vo(e,l[1]))return l[0];if(l=t(),Ma){Ve(!0);try{t()}finally{Ve(!1)}}return a.memoizedState=[l,e],l}function zo(t,e,a){return a===void 0||Be&1073741824&&!(R&261930)?t.memoizedState=e:(t.memoizedState=a,t=Yd(),_.lanes|=t,ca|=t,a)}function Pr(t,e,a,l){return Vt(a,e)?a:sl.current!==null?(t=zo(t,a,l),Vt(t,e)||(dt=!0),t):!(Be&42)||Be&1073741824&&!(R&261930)?(dt=!0,t.memoizedState=a):(t=Yd(),_.lanes|=t,ca|=t,e)}function td(t,e,a,l,n){var i=Q.p;Q.p=i!==0&&8>i?i:8;var u=w.T,c={};w.T=c,Mo(t,!1,e,a);try{var o=n(),r=w.S;if(r!==null&&r(c,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var g=ov(o,l);kl(t,e,g,Qt(t))}else kl(t,e,l,Qt(t))}catch(h){kl(t,e,{then:function(){},status:"rejected",reason:h},Qt())}finally{Q.p=i,u!==null&&c.types!==null&&(u.types=c.types),w.T=u}}function vv(){}function bc(t,e,a,l){if(t.tag!==5)throw Error(y(476));var n=ed(t).queue;td(t,n,e,pa,a===null?vv:function(){return ad(t),a(l)})}function ed(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:pa,baseState:pa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_e,lastRenderedState:pa},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_e,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function ad(t){var e=ed(t);e.next===null&&(e=t.alternate.memoizedState),kl(t,e.next.queue,{},Qt())}function To(){return St(rn)}function ld(){return ot().memoizedState}function nd(){return ot().memoizedState}function hv(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Qt();t=Fe(a);var l=Ie(e,t,a);l!==null&&(Bt(l,e,a),Ql(l,e,a)),e={cache:oo()},t.payload=e;return}e=e.return}}function gv(t,e,a){var l=Qt();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ki(t)?ud(e,a):(a=no(t,e,a,l),a!==null&&(Bt(a,t,l),cd(a,e,l)))}function id(t,e,a){var l=Qt();kl(t,e,a,l)}function kl(t,e,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ki(t))ud(e,n);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var u=e.lastRenderedState,c=i(u,a);if(n.hasEagerState=!0,n.eagerState=c,Vt(c,u))return ji(t,e,n,0),J===null&&Xi(),!1}catch{}finally{}if(a=no(t,e,n,l),a!==null)return Bt(a,t,l),cd(a,e,l),!0}return!1}function Mo(t,e,a,l){if(l={lane:2,revertLane:Uo(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Ki(t)){if(e)throw Error(y(479))}else e=no(t,a,l,2),e!==null&&Bt(e,t,2)}function Ki(t){var e=t.alternate;return t===_||e!==null&&e===_}function ud(t,e){ll=yi=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function cd(t,e,a){if(a&4194048){var l=e.lanes;l&=t.pendingLanes,a|=l,e.lanes=a,kf(t,a)}}var on={readContext:St,use:Zi,useCallback:lt,useContext:lt,useEffect:lt,useImperativeHandle:lt,useLayoutEffect:lt,useInsertionEffect:lt,useMemo:lt,useReducer:lt,useRef:lt,useState:lt,useDebugValue:lt,useDeferredValue:lt,useTransition:lt,useSyncExternalStore:lt,useId:lt,useHostTransitionStatus:lt,useFormState:lt,useActionState:lt,useOptimistic:lt,useMemoCache:lt,useCacheRefresh:lt};on.useEffectEvent=lt;var od={readContext:St,use:Zi,useCallback:function(t,e){return Tt().memoizedState=[t,e===void 0?null:e],t},useContext:St,useEffect:Cs,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,In(4194308,4,$r.bind(null,e,t),a)},useLayoutEffect:function(t,e){return In(4194308,4,t,e)},useInsertionEffect:function(t,e){In(4,2,t,e)},useMemo:function(t,e){var a=Tt();e=e===void 0?null:e;var l=t();if(Ma){Ve(!0);try{t()}finally{Ve(!1)}}return a.memoizedState=[l,e],l},useReducer:function(t,e,a){var l=Tt();if(a!==void 0){var n=a(e);if(Ma){Ve(!0);try{a(e)}finally{Ve(!1)}}}else n=e;return l.memoizedState=l.baseState=n,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},l.queue=t,t=t.dispatch=gv.bind(null,_,t),[l.memoizedState,t]},useRef:function(t){var e=Tt();return t={current:t},e.memoizedState=t},useState:function(t){t=pc(t);var e=t.queue,a=id.bind(null,_,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:Eo,useDeferredValue:function(t,e){var a=Tt();return zo(a,t,e)},useTransition:function(){var t=pc(!1);return t=td.bind(null,_,t.queue,!0,!1),Tt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var l=_,n=Tt();if(Y){if(a===void 0)throw Error(y(407));a=a()}else{if(a=e(),J===null)throw Error(y(349));R&127||Hr(l,e,a)}n.memoizedState=a;var i={value:a,getSnapshot:e};return n.queue=i,Cs(Gr.bind(null,l,i,t),[t]),l.flags|=2048,fl(9,{destroy:void 0},qr.bind(null,l,i,a,e),null),a},useId:function(){var t=Tt(),e=J.identifierPrefix;if(Y){var a=re,l=fe;a=(l&~(1<<32-jt(l)-1)).toString(32)+a,e="_"+e+"R_"+a,a=bi++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=sv++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:To,useFormState:Ns,useActionState:Ns,useOptimistic:function(t){var e=Tt();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Mo.bind(null,_,!0,a),a.dispatch=e,[t,e]},useMemoCache:bo,useCacheRefresh:function(){return Tt().memoizedState=hv.bind(null,_)},useEffectEvent:function(t){var e=Tt(),a={impl:t};return e.memoizedState=a,function(){if(j&2)throw Error(y(440));return a.impl.apply(void 0,arguments)}}},Ao={readContext:St,use:Zi,useCallback:Fr,useContext:St,useEffect:So,useImperativeHandle:Wr,useInsertionEffect:Kr,useLayoutEffect:Jr,useMemo:Ir,useReducer:Fn,useRef:Zr,useState:function(){return Fn(_e)},useDebugValue:Eo,useDeferredValue:function(t,e){var a=ot();return Pr(a,K.memoizedState,t,e)},useTransition:function(){var t=Fn(_e)[0],e=ot().memoizedState;return[typeof t=="boolean"?t:Sn(t),e]},useSyncExternalStore:Ur,useId:ld,useHostTransitionStatus:To,useFormState:Bs,useActionState:Bs,useOptimistic:function(t,e){var a=ot();return Yr(a,K,t,e)},useMemoCache:bo,useCacheRefresh:nd};Ao.useEffectEvent=kr;var sd={readContext:St,use:Zi,useCallback:Fr,useContext:St,useEffect:So,useImperativeHandle:Wr,useInsertionEffect:Kr,useLayoutEffect:Jr,useMemo:Ir,useReducer:Eu,useRef:Zr,useState:function(){return Eu(_e)},useDebugValue:Eo,useDeferredValue:function(t,e){var a=ot();return K===null?zo(a,t,e):Pr(a,K.memoizedState,t,e)},useTransition:function(){var t=Eu(_e)[0],e=ot().memoizedState;return[typeof t=="boolean"?t:Sn(t),e]},useSyncExternalStore:Ur,useId:ld,useHostTransitionStatus:To,useFormState:_s,useActionState:_s,useOptimistic:function(t,e){var a=ot();return K!==null?Yr(a,K,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:bo,useCacheRefresh:nd};sd.useEffectEvent=kr;function zu(t,e,a,l){e=t.memoizedState,a=a(l,e),a=a==null?e:P({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var xc={enqueueSetState:function(t,e,a){t=t._reactInternals;var l=Qt(),n=Fe(l);n.payload=e,a!=null&&(n.callback=a),e=Ie(t,n,l),e!==null&&(Bt(e,t,l),Ql(e,t,l))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var l=Qt(),n=Fe(l);n.tag=1,n.payload=e,a!=null&&(n.callback=a),e=Ie(t,n,l),e!==null&&(Bt(e,t,l),Ql(e,t,l))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Qt(),l=Fe(a);l.tag=2,e!=null&&(l.callback=e),e=Ie(t,l,a),e!==null&&(Bt(e,t,a),Ql(e,t,a))}};function Us(t,e,a,l,n,i,u){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,i,u):e.prototype&&e.prototype.isPureReactComponent?!an(a,l)||!an(n,i):!0}function Hs(t,e,a,l){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,l),e.state!==t&&xc.enqueueReplaceState(e,e.state,null)}function Aa(t,e){var a=e;if("ref"in e){a={};for(var l in e)l!=="ref"&&(a[l]=e[l])}if(t=t.defaultProps){a===e&&(a=P({},a));for(var n in t)a[n]===void 0&&(a[n]=t[n])}return a}function fd(t){ri(t)}function rd(t){console.error(t)}function dd(t){ri(t)}function xi(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function qs(t,e,a){try{var l=t.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function Sc(t,e,a){return a=Fe(a),a.tag=3,a.payload={element:null},a.callback=function(){xi(t,e)},a}function md(t){return t=Fe(t),t.tag=3,t}function vd(t,e,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var i=l.value;t.payload=function(){return n(i)},t.callback=function(){qs(e,a,l)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(t.callback=function(){qs(e,a,l),typeof n!="function"&&(Pe===null?Pe=new Set([this]):Pe.add(this));var c=l.stack;this.componentDidCatch(l.value,{componentStack:c!==null?c:""})})}function pv(t,e,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=a.alternate,e!==null&&bl(e,a,n,!0),a=Zt.current,a!==null){switch(a.tag){case 31:case 13:return te===null?Mi():a.alternate===null&&nt===0&&(nt=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===hi?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([l]):e.add(l),Uu(t,l,n)),!1;case 22:return a.flags|=65536,l===hi?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([l]):a.add(l)),Uu(t,l,n)),!1}throw Error(y(435,a.tag))}return Uu(t,l,n),Mi(),!1}if(Y)return e=Zt.current,e!==null?(!(e.flags&65536)&&(e.flags|=256),e.flags|=65536,e.lanes=n,l!==oc&&(t=Error(y(422),{cause:l}),nn(It(t,a)))):(l!==oc&&(e=Error(y(423),{cause:l}),nn(It(e,a))),t=t.current.alternate,t.flags|=65536,n&=-n,t.lanes|=n,l=It(l,a),n=Sc(t.stateNode,l,n),Su(t,n),nt!==4&&(nt=2)),!1;var i=Error(y(520),{cause:l});if(i=It(i,a),$l===null?$l=[i]:$l.push(i),nt!==4&&(nt=2),e===null)return!0;l=It(l,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=n&-n,a.lanes|=t,t=Sc(a.stateNode,l,t),Su(a,t),!1;case 1:if(e=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Pe===null||!Pe.has(i))))return a.flags|=65536,n&=-n,a.lanes|=n,n=md(n),vd(n,t,a,l),Su(a,n),!1}a=a.return}while(a!==null);return!1}var wo=Error(y(461)),dt=!1;function yt(t,e,a,l){e.child=t===null?Or(e,null,a,l):Ta(e,t.child,a,l)}function Gs(t,e,a,l,n){a=a.render;var i=e.ref;if("ref"in l){var u={};for(var c in l)c!=="ref"&&(u[c]=l[c])}else u=l;return za(e),l=ho(t,e,a,u,i,n),c=go(),t!==null&&!dt?(po(t,e,n),Ce(t,e,n)):(Y&&c&&uo(e),e.flags|=1,yt(t,e,l,n),e.child)}function Ls(t,e,a,l,n){if(t===null){var i=a.type;return typeof i=="function"&&!io(i)&&i.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=i,hd(t,e,i,l,n)):(t=$n(a.type,null,l,e,e.mode,n),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!Oo(t,n)){var u=i.memoizedProps;if(a=a.compare,a=a!==null?a:an,a(u,l)&&t.ref===e.ref)return Ce(t,e,n)}return e.flags|=1,t=we(i,l),t.ref=e.ref,t.return=e,e.child=t}function hd(t,e,a,l,n){if(t!==null){var i=t.memoizedProps;if(an(i,l)&&t.ref===e.ref)if(dt=!1,e.pendingProps=l=i,Oo(t,n))t.flags&131072&&(dt=!0);else return e.lanes=t.lanes,Ce(t,e,n)}return Ec(t,e,a,l,n)}function gd(t,e,a,l){var n=l.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if(e.flags&128){if(i=i!==null?i.baseLanes|a:a,t!==null){for(l=e.child=t.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~i}else l=0,e.child=null;return Rs(t,e,i,a,l)}if(a&536870912)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Wn(e,i!==null?i.cachePool:null),i!==null?ws(e,i):hc(),Br(e);else return l=e.lanes=536870912,Rs(t,e,i!==null?i.baseLanes|a:a,a,l)}else i!==null?(Wn(e,i.cachePool),ws(e,i),je(),e.memoizedState=null):(t!==null&&Wn(e,null),hc(),je());return yt(t,e,n,a),e.child}function ql(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Rs(t,e,a,l,n){var i=so();return i=i===null?null:{parent:rt._currentValue,pool:i},e.memoizedState={baseLanes:a,cachePool:i},t!==null&&Wn(e,null),hc(),Br(e),t!==null&&bl(t,e,l,!0),e.childLanes=n,null}function Pn(t,e){return e=Si({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Ys(t,e,a){return Ta(e,t.child,null,a),t=Pn(e,e.pendingProps),t.flags|=2,Gt(e),e.memoizedState=null,t}function yv(t,e,a){var l=e.pendingProps,n=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Y){if(l.mode==="hidden")return t=Pn(e,l),e.lanes=536870912,ql(null,t);if(gc(e),(t=F)?(t=om(t,Pt),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:na!==null?{id:fe,overflow:re}:null,retryLane:536870912,hydrationErrors:null},a=Sr(t),a.return=e,e.child=a,xt=e,F=null)):t=null,t===null)throw ia(e);return e.lanes=536870912,null}return Pn(e,l)}var i=t.memoizedState;if(i!==null){var u=i.dehydrated;if(gc(e),n)if(e.flags&256)e.flags&=-257,e=Ys(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(y(558));else if(dt||bl(t,e,a,!1),n=(a&t.childLanes)!==0,dt||n){if(l=J,l!==null&&(u=Kf(l,a),u!==0&&u!==i.retryLane))throw i.retryLane=u,Na(t,u),Bt(l,t,u),wo;Mi(),e=Ys(t,e,a)}else t=i.treeContext,F=ee(u.nextSibling),xt=e,Y=!0,We=null,Pt=!1,t!==null&&zr(e,t),e=Pn(e,l),e.flags|=4096;return e}return t=we(t.child,{mode:l.mode,children:l.children}),t.ref=e.ref,e.child=t,t.return=e,t}function ti(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(y(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function Ec(t,e,a,l,n){return za(e),a=ho(t,e,a,l,void 0,n),l=go(),t!==null&&!dt?(po(t,e,n),Ce(t,e,n)):(Y&&l&&uo(e),e.flags|=1,yt(t,e,a,n),e.child)}function Xs(t,e,a,l,n,i){return za(e),e.updateQueue=null,a=Cr(e,l,a,n),_r(t),l=go(),t!==null&&!dt?(po(t,e,i),Ce(t,e,i)):(Y&&l&&uo(e),e.flags|=1,yt(t,e,a,i),e.child)}function js(t,e,a,l,n){if(za(e),e.stateNode===null){var i=Ja,u=a.contextType;typeof u=="object"&&u!==null&&(i=St(u)),i=new a(l,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=xc,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=l,i.state=e.memoizedState,i.refs={},ro(e),u=a.contextType,i.context=typeof u=="object"&&u!==null?St(u):Ja,i.state=e.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(zu(e,a,u,l),i.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&xc.enqueueReplaceState(i,i.state,null),Zl(e,l,i,n),Vl(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(t===null){i=e.stateNode;var c=e.memoizedProps,o=Aa(a,c);i.props=o;var r=i.context,g=a.contextType;u=Ja,typeof g=="object"&&g!==null&&(u=St(g));var h=a.getDerivedStateFromProps;g=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=e.pendingProps!==c,g||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||r!==u)&&Hs(e,i,l,u),Re=!1;var d=e.memoizedState;i.state=d,Zl(e,l,i,n),Vl(),r=e.memoizedState,c||d!==r||Re?(typeof h=="function"&&(zu(e,a,h,l),r=e.memoizedState),(o=Re||Us(e,a,o,l,d,r,u))?(g||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=r),i.props=l,i.state=r,i.context=u,l=o):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{i=e.stateNode,mc(t,e),u=e.memoizedProps,g=Aa(a,u),i.props=g,h=e.pendingProps,d=i.context,r=a.contextType,o=Ja,typeof r=="object"&&r!==null&&(o=St(r)),c=a.getDerivedStateFromProps,(r=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==h||d!==o)&&Hs(e,i,l,o),Re=!1,d=e.memoizedState,i.state=d,Zl(e,l,i,n),Vl();var v=e.memoizedState;u!==h||d!==v||Re||t!==null&&t.dependencies!==null&&vi(t.dependencies)?(typeof c=="function"&&(zu(e,a,c,l),v=e.memoizedState),(g=Re||Us(e,a,g,l,d,v,o)||t!==null&&t.dependencies!==null&&vi(t.dependencies))?(r||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,v,o),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,v,o)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=v),i.props=l,i.state=v,i.context=o,l=g):(typeof i.componentDidUpdate!="function"||u===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),l=!1)}return i=l,ti(t,e),l=(e.flags&128)!==0,i||l?(i=e.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,t!==null&&l?(e.child=Ta(e,t.child,null,n),e.child=Ta(e,null,a,n)):yt(t,e,a,n),e.memoizedState=i.state,t=e.child):t=Ce(t,e,n),t}function Qs(t,e,a,l){return Ea(),e.flags|=256,yt(t,e,a,l),e.child}var Tu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Mu(t){return{baseLanes:t,cachePool:Mr()}}function Au(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Rt),t}function pd(t,e,a){var l=e.pendingProps,n=!1,i=(e.flags&128)!==0,u;if((u=i)||(u=t!==null&&t.memoizedState===null?!1:(ct.current&2)!==0),u&&(n=!0,e.flags&=-129),u=(e.flags&32)!==0,e.flags&=-33,t===null){if(Y){if(n?Xe(e):je(),(t=F)?(t=om(t,Pt),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:na!==null?{id:fe,overflow:re}:null,retryLane:536870912,hydrationErrors:null},a=Sr(t),a.return=e,e.child=a,xt=e,F=null)):t=null,t===null)throw ia(e);return qc(t)?e.lanes=32:e.lanes=536870912,null}var c=l.children;return l=l.fallback,n?(je(),n=e.mode,c=Si({mode:"hidden",children:c},n),l=ya(l,n,a,null),c.return=e,l.return=e,c.sibling=l,e.child=c,l=e.child,l.memoizedState=Mu(a),l.childLanes=Au(t,u,a),e.memoizedState=Tu,ql(null,l)):(Xe(e),zc(e,c))}var o=t.memoizedState;if(o!==null&&(c=o.dehydrated,c!==null)){if(i)e.flags&256?(Xe(e),e.flags&=-257,e=wu(t,e,a)):e.memoizedState!==null?(je(),e.child=t.child,e.flags|=128,e=null):(je(),c=l.fallback,n=e.mode,l=Si({mode:"visible",children:l.children},n),c=ya(c,n,a,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Ta(e,t.child,null,a),l=e.child,l.memoizedState=Mu(a),l.childLanes=Au(t,u,a),e.memoizedState=Tu,e=ql(null,l));else if(Xe(e),qc(c)){if(u=c.nextSibling&&c.nextSibling.dataset,u)var r=u.dgst;u=r,l=Error(y(419)),l.stack="",l.digest=u,nn({value:l,source:null,stack:null}),e=wu(t,e,a)}else if(dt||bl(t,e,a,!1),u=(a&t.childLanes)!==0,dt||u){if(u=J,u!==null&&(l=Kf(u,a),l!==0&&l!==o.retryLane))throw o.retryLane=l,Na(t,l),Bt(u,t,l),wo;Hc(c)||Mi(),e=wu(t,e,a)}else Hc(c)?(e.flags|=192,e.child=t.child,e=null):(t=o.treeContext,F=ee(c.nextSibling),xt=e,Y=!0,We=null,Pt=!1,t!==null&&zr(e,t),e=zc(e,l.children),e.flags|=4096);return e}return n?(je(),c=l.fallback,n=e.mode,o=t.child,r=o.sibling,l=we(o,{mode:"hidden",children:l.children}),l.subtreeFlags=o.subtreeFlags&65011712,r!==null?c=we(r,c):(c=ya(c,n,a,null),c.flags|=2),c.return=e,l.return=e,l.sibling=c,e.child=l,ql(null,l),l=e.child,c=t.child.memoizedState,c===null?c=Mu(a):(n=c.cachePool,n!==null?(o=rt._currentValue,n=n.parent!==o?{parent:o,pool:o}:n):n=Mr(),c={baseLanes:c.baseLanes|a,cachePool:n}),l.memoizedState=c,l.childLanes=Au(t,u,a),e.memoizedState=Tu,ql(t.child,l)):(Xe(e),a=t.child,t=a.sibling,a=we(a,{mode:"visible",children:l.children}),a.return=e,a.sibling=null,t!==null&&(u=e.deletions,u===null?(e.deletions=[t],e.flags|=16):u.push(t)),e.child=a,e.memoizedState=null,a)}function zc(t,e){return e=Si({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Si(t,e){return t=Lt(22,t,null,e),t.lanes=0,t}function wu(t,e,a){return Ta(e,t.child,null,a),t=zc(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Vs(t,e,a){t.lanes|=e;var l=t.alternate;l!==null&&(l.lanes|=e),fc(t.return,e,a)}function Ou(t,e,a,l,n,i){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:i}:(u.isBackwards=e,u.rendering=null,u.renderingStartTime=0,u.last=l,u.tail=a,u.tailMode=n,u.treeForkCount=i)}function yd(t,e,a){var l=e.pendingProps,n=l.revealOrder,i=l.tail;l=l.children;var u=ct.current,c=(u&2)!==0;if(c?(u=u&1|2,e.flags|=128):u&=1,$(ct,u),yt(t,e,l,a),l=Y?ln:0,!c&&t!==null&&t.flags&128)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Vs(t,a,e);else if(t.tag===19)Vs(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(n){case"forwards":for(a=e.child,n=null;a!==null;)t=a.alternate,t!==null&&pi(t)===null&&(n=a),a=a.sibling;a=n,a===null?(n=e.child,e.child=null):(n=a.sibling,a.sibling=null),Ou(e,!1,n,a,i,l);break;case"backwards":case"unstable_legacy-backwards":for(a=null,n=e.child,e.child=null;n!==null;){if(t=n.alternate,t!==null&&pi(t)===null){e.child=n;break}t=n.sibling,n.sibling=a,a=n,n=t}Ou(e,!0,a,null,i,l);break;case"together":Ou(e,!1,null,null,void 0,l);break;default:e.memoizedState=null}return e.child}function Ce(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),ca|=e.lanes,!(a&e.childLanes))if(t!==null){if(bl(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(y(153));if(e.child!==null){for(t=e.child,a=we(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=we(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Oo(t,e){return t.lanes&e?!0:(t=t.dependencies,!!(t!==null&&vi(t)))}function bv(t,e,a){switch(e.tag){case 3:ci(e,e.stateNode.containerInfo),Ye(e,rt,t.memoizedState.cache),Ea();break;case 27:case 5:Fu(e);break;case 4:ci(e,e.stateNode.containerInfo);break;case 10:Ye(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,gc(e),null;break;case 13:var l=e.memoizedState;if(l!==null)return l.dehydrated!==null?(Xe(e),e.flags|=128,null):a&e.child.childLanes?pd(t,e,a):(Xe(e),t=Ce(t,e,a),t!==null?t.sibling:null);Xe(e);break;case 19:var n=(t.flags&128)!==0;if(l=(a&e.childLanes)!==0,l||(bl(t,e,a,!1),l=(a&e.childLanes)!==0),n){if(l)return yd(t,e,a);e.flags|=128}if(n=e.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),$(ct,ct.current),l)break;return null;case 22:return e.lanes=0,gd(t,e,a,e.pendingProps);case 24:Ye(e,rt,t.memoizedState.cache)}return Ce(t,e,a)}function bd(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)dt=!0;else{if(!Oo(t,a)&&!(e.flags&128))return dt=!1,bv(t,e,a);dt=!!(t.flags&131072)}else dt=!1,Y&&e.flags&1048576&&Er(e,ln,e.index);switch(e.lanes=0,e.tag){case 16:t:{var l=e.pendingProps;if(t=ha(e.elementType),e.type=t,typeof t=="function")io(t)?(l=Aa(t,l),e.tag=1,e=js(null,e,t,l,a)):(e.tag=0,e=Ec(null,e,t,l,a));else{if(t!=null){var n=t.$$typeof;if(n===Zc){e.tag=11,e=Gs(null,e,t,l,a);break t}else if(n===kc){e.tag=14,e=Ls(null,e,t,l,a);break t}}throw e=$u(t)||t,Error(y(306,e,""))}}return e;case 0:return Ec(t,e,e.type,e.pendingProps,a);case 1:return l=e.type,n=Aa(l,e.pendingProps),js(t,e,l,n,a);case 3:t:{if(ci(e,e.stateNode.containerInfo),t===null)throw Error(y(387));l=e.pendingProps;var i=e.memoizedState;n=i.element,mc(t,e),Zl(e,l,null,a);var u=e.memoizedState;if(l=u.cache,Ye(e,rt,l),l!==i.cache&&rc(e,[rt],a,!0),Vl(),l=u.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:u.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=Qs(t,e,l,a);break t}else if(l!==n){n=It(Error(y(424)),e),nn(n),e=Qs(t,e,l,a);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(F=ee(t.firstChild),xt=e,Y=!0,We=null,Pt=!0,a=Or(e,null,l,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Ea(),l===n){e=Ce(t,e,a);break t}yt(t,e,l,a)}e=e.child}return e;case 26:return ti(t,e),t===null?(a=rf(e.type,null,e.pendingProps,null))?e.memoizedState=a:Y||(a=e.type,t=e.pendingProps,l=Di($e.current).createElement(a),l[bt]=e,l[_t]=t,Et(l,a,t),gt(l),e.stateNode=l):e.memoizedState=rf(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Fu(e),t===null&&Y&&(l=e.stateNode=sm(e.type,e.pendingProps,$e.current),xt=e,Pt=!0,n=F,sa(e.type)?(Gc=n,F=ee(l.firstChild)):F=n),yt(t,e,e.pendingProps.children,a),ti(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Y&&((n=l=F)&&(l=$v(l,e.type,e.pendingProps,Pt),l!==null?(e.stateNode=l,xt=e,F=ee(l.firstChild),Pt=!1,n=!0):n=!1),n||ia(e)),Fu(e),n=e.type,i=e.pendingProps,u=t!==null?t.memoizedProps:null,l=i.children,Cc(n,i)?l=null:u!==null&&Cc(n,u)&&(e.flags|=32),e.memoizedState!==null&&(n=ho(t,e,fv,null,null,a),rn._currentValue=n),ti(t,e),yt(t,e,l,a),e.child;case 6:return t===null&&Y&&((t=a=F)&&(a=Wv(a,e.pendingProps,Pt),a!==null?(e.stateNode=a,xt=e,F=null,t=!0):t=!1),t||ia(e)),null;case 13:return pd(t,e,a);case 4:return ci(e,e.stateNode.containerInfo),l=e.pendingProps,t===null?e.child=Ta(e,null,l,a):yt(t,e,l,a),e.child;case 11:return Gs(t,e,e.type,e.pendingProps,a);case 7:return yt(t,e,e.pendingProps,a),e.child;case 8:return yt(t,e,e.pendingProps.children,a),e.child;case 12:return yt(t,e,e.pendingProps.children,a),e.child;case 10:return l=e.pendingProps,Ye(e,e.type,l.value),yt(t,e,l.children,a),e.child;case 9:return n=e.type._context,l=e.pendingProps.children,za(e),n=St(n),l=l(n),e.flags|=1,yt(t,e,l,a),e.child;case 14:return Ls(t,e,e.type,e.pendingProps,a);case 15:return hd(t,e,e.type,e.pendingProps,a);case 19:return yd(t,e,a);case 31:return yv(t,e,a);case 22:return gd(t,e,a,e.pendingProps);case 24:return za(e),l=St(rt),t===null?(n=so(),n===null&&(n=J,i=oo(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=a),n=i),e.memoizedState={parent:l,cache:n},ro(e),Ye(e,rt,n)):(t.lanes&a&&(mc(t,e),Zl(e,null,null,a),Vl()),n=t.memoizedState,i=e.memoizedState,n.parent!==l?(n={parent:l,cache:l},e.memoizedState=n,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=n),Ye(e,rt,l)):(l=i.cache,Ye(e,rt,l),l!==n.cache&&rc(e,[rt],a,!0))),yt(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(y(156,e.tag))}function ye(t){t.flags|=4}function Du(t,e,a,l,n){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(n&335544128)===n)if(t.stateNode.complete)t.flags|=8192;else if(Qd())t.flags|=8192;else throw xa=hi,fo}else t.flags&=-16777217}function Zs(t,e){if(e.type!=="stylesheet"||e.state.loading&4)t.flags&=-16777217;else if(t.flags|=16777216,!dm(e))if(Qd())t.flags|=8192;else throw xa=hi,fo}function Rn(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Vf():536870912,t.lanes|=e,rl|=e)}function Dl(t,e){if(!Y)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function W(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,l=0;if(e)for(var n=t.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&65011712,l|=n.flags&65011712,n.return=t,n=n.sibling;else for(n=t.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=t,n=n.sibling;return t.subtreeFlags|=l,t.childLanes=a,e}function xv(t,e,a){var l=e.pendingProps;switch(co(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return W(e),null;case 1:return W(e),null;case 3:return a=e.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),Oe(rt),il(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ha(e)?ye(e):t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,xu())),W(e),null;case 26:var n=e.type,i=e.memoizedState;return t===null?(ye(e),i!==null?(W(e),Zs(e,i)):(W(e),Du(e,n,null,l,a))):i?i!==t.memoizedState?(ye(e),W(e),Zs(e,i)):(W(e),e.flags&=-16777217):(t=t.memoizedProps,t!==l&&ye(e),W(e),Du(e,n,t,l,a)),null;case 27:if(oi(e),a=$e.current,n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&ye(e);else{if(!l){if(e.stateNode===null)throw Error(y(166));return W(e),null}t=me.current,Ha(e)?xs(e):(t=sm(n,l,a),e.stateNode=t,ye(e))}return W(e),null;case 5:if(oi(e),n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&ye(e);else{if(!l){if(e.stateNode===null)throw Error(y(166));return W(e),null}if(i=me.current,Ha(e))xs(e);else{var u=Di($e.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?u.createElement("select",{is:l.is}):u.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?u.createElement(n,{is:l.is}):u.createElement(n)}}i[bt]=e,i[_t]=l;t:for(u=e.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break t;for(;u.sibling===null;){if(u.return===null||u.return===e)break t;u=u.return}u.sibling.return=u.return,u=u.sibling}e.stateNode=i;t:switch(Et(i,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&ye(e)}}return W(e),Du(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==l&&ye(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(y(166));if(t=$e.current,Ha(e)){if(t=e.stateNode,a=e.memoizedProps,l=null,n=xt,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}t[bt]=e,t=!!(t.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||im(t.nodeValue,a)),t||ia(e,!0)}else t=Di(t).createTextNode(l),t[bt]=e,e.stateNode=t}return W(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(l=Ha(e),a!==null){if(t===null){if(!l)throw Error(y(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(y(557));t[bt]=e}else Ea(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;W(e),t=!1}else a=xu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(Gt(e),e):(Gt(e),null);if(e.flags&128)throw Error(y(558))}return W(e),null;case 13:if(l=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(n=Ha(e),l!==null&&l.dehydrated!==null){if(t===null){if(!n)throw Error(y(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(y(317));n[bt]=e}else Ea(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;W(e),n=!1}else n=xu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),n=!0;if(!n)return e.flags&256?(Gt(e),e):(Gt(e),null)}return Gt(e),e.flags&128?(e.lanes=a,e):(a=l!==null,t=t!==null&&t.memoizedState!==null,a&&(l=e.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==n&&(l.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),Rn(e,e.updateQueue),W(e),null);case 4:return il(),t===null&&Ho(e.stateNode.containerInfo),W(e),null;case 10:return Oe(e.type),W(e),null;case 19:if(pt(ct),l=e.memoizedState,l===null)return W(e),null;if(n=(e.flags&128)!==0,i=l.rendering,i===null)if(n)Dl(l,!1);else{if(nt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(i=pi(t),i!==null){for(e.flags|=128,Dl(l,!1),t=i.updateQueue,e.updateQueue=t,Rn(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)xr(a,t),a=a.sibling;return $(ct,ct.current&1|2),Y&&Ee(e,l.treeForkCount),e.child}t=t.sibling}l.tail!==null&&Yt()>zi&&(e.flags|=128,n=!0,Dl(l,!1),e.lanes=4194304)}else{if(!n)if(t=pi(i),t!==null){if(e.flags|=128,n=!0,t=t.updateQueue,e.updateQueue=t,Rn(e,t),Dl(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!Y)return W(e),null}else 2*Yt()-l.renderingStartTime>zi&&a!==536870912&&(e.flags|=128,n=!0,Dl(l,!1),e.lanes=4194304);l.isBackwards?(i.sibling=e.child,e.child=i):(t=l.last,t!==null?t.sibling=i:e.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Yt(),t.sibling=null,a=ct.current,$(ct,n?a&1|2:a&1),Y&&Ee(e,l.treeForkCount),t):(W(e),null);case 22:case 23:return Gt(e),mo(),l=e.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?a&536870912&&!(e.flags&128)&&(W(e),e.subtreeFlags&6&&(e.flags|=8192)):W(e),a=e.updateQueue,a!==null&&Rn(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==a&&(e.flags|=2048),t!==null&&pt(ba),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Oe(rt),W(e),null;case 25:return null;case 30:return null}throw Error(y(156,e.tag))}function Sv(t,e){switch(co(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Oe(rt),il(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return oi(e),null;case 31:if(e.memoizedState!==null){if(Gt(e),e.alternate===null)throw Error(y(340));Ea()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Gt(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(y(340));Ea()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return pt(ct),null;case 4:return il(),null;case 10:return Oe(e.type),null;case 22:case 23:return Gt(e),mo(),t!==null&&pt(ba),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Oe(rt),null;case 25:return null;default:return null}}function xd(t,e){switch(co(e),e.tag){case 3:Oe(rt),il();break;case 26:case 27:case 5:oi(e);break;case 4:il();break;case 31:e.memoizedState!==null&&Gt(e);break;case 13:Gt(e);break;case 19:pt(ct);break;case 10:Oe(e.type);break;case 22:case 23:Gt(e),mo(),t!==null&&pt(ba);break;case 24:Oe(rt)}}function En(t,e){try{var a=e.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&t)===t){l=void 0;var i=a.create,u=a.inst;l=i(),u.destroy=l}a=a.next}while(a!==n)}}catch(c){Z(e,e.return,c)}}function ua(t,e,a){try{var l=e.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var i=n.next;l=i;do{if((l.tag&t)===t){var u=l.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,n=e;var o=a,r=c;try{r()}catch(g){Z(n,o,g)}}}l=l.next}while(l!==i)}}catch(g){Z(e,e.return,g)}}function Sd(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{Nr(e,a)}catch(l){Z(t,t.return,l)}}}function Ed(t,e,a){a.props=Aa(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(l){Z(t,e,l)}}function Kl(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:l=t.stateNode;break;default:l=t.stateNode}typeof a=="function"?t.refCleanup=a(l):a.current=l}}catch(n){Z(t,e,n)}}function de(t,e){var a=t.ref,l=t.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){Z(t,e,n)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){Z(t,e,n)}else a.current=null}function zd(t){var e=t.type,a=t.memoizedProps,l=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break t;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){Z(t,t.return,n)}}function Nu(t,e,a){try{var l=t.stateNode;Qv(l,t.type,a,e),l[_t]=e}catch(n){Z(t,t.return,n)}}function Td(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&sa(t.type)||t.tag===4}function Bu(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Td(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&sa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Tc(t,e,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Me));else if(l!==4&&(l===27&&sa(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(Tc(t,e,a),t=t.sibling;t!==null;)Tc(t,e,a),t=t.sibling}function Ei(t,e,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(l!==4&&(l===27&&sa(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Ei(t,e,a),t=t.sibling;t!==null;)Ei(t,e,a),t=t.sibling}function Md(t){var e=t.stateNode,a=t.memoizedProps;try{for(var l=t.type,n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Et(e,l,a),e[bt]=t,e[_t]=a}catch(i){Z(t,t.return,i)}}var ze=!1,ft=!1,_u=!1,ks=typeof WeakSet=="function"?WeakSet:Set,ht=null;function Ev(t,e){if(t=t.containerInfo,Bc=Ci,t=dr(t),ao(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var n=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break t}var u=0,c=-1,o=-1,r=0,g=0,h=t,d=null;e:for(;;){for(var v;h!==a||n!==0&&h.nodeType!==3||(c=u+n),h!==i||l!==0&&h.nodeType!==3||(o=u+l),h.nodeType===3&&(u+=h.nodeValue.length),(v=h.firstChild)!==null;)d=h,h=v;for(;;){if(h===t)break e;if(d===a&&++r===n&&(c=u),d===i&&++g===l&&(o=u),(v=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=v}a=c===-1||o===-1?null:{start:c,end:o}}else a=null}a=a||{start:0,end:0}}else a=null;for(_c={focusedElem:t,selectionRange:a},Ci=!1,ht=e;ht!==null;)if(e=ht,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ht=t;else for(;ht!==null;){switch(e=ht,i=e.alternate,t=e.flags,e.tag){case 0:if(t&4&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)n=t[a],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if(t&1024&&i!==null){t=void 0,a=e,n=i.memoizedProps,i=i.memoizedState,l=a.stateNode;try{var S=Aa(a.type,n);t=l.getSnapshotBeforeUpdate(S,i),l.__reactInternalSnapshotBeforeUpdate=t}catch(A){Z(a,a.return,A)}}break;case 3:if(t&1024){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)Uc(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Uc(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(t&1024)throw Error(y(163))}if(t=e.sibling,t!==null){t.return=e.return,ht=t;break}ht=e.return}}function Ad(t,e,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:xe(t,a),l&4&&En(5,a);break;case 1:if(xe(t,a),l&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(u){Z(a,a.return,u)}else{var n=Aa(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(n,e,t.__reactInternalSnapshotBeforeUpdate)}catch(u){Z(a,a.return,u)}}l&64&&Sd(a),l&512&&Kl(a,a.return);break;case 3:if(xe(t,a),l&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{Nr(t,e)}catch(u){Z(a,a.return,u)}}break;case 27:e===null&&l&4&&Md(a);case 26:case 5:xe(t,a),e===null&&l&4&&zd(a),l&512&&Kl(a,a.return);break;case 12:xe(t,a);break;case 31:xe(t,a),l&4&&Dd(t,a);break;case 13:xe(t,a),l&4&&Nd(t,a),l&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Bv.bind(null,a),Fv(t,a))));break;case 22:if(l=a.memoizedState!==null||ze,!l){e=e!==null&&e.memoizedState!==null||ft,n=ze;var i=ft;ze=l,(ft=e)&&!i?Se(t,a,(a.subtreeFlags&8772)!==0):xe(t,a),ze=n,ft=i}break;case 30:break;default:xe(t,a)}}function wd(t){var e=t.alternate;e!==null&&(t.alternate=null,wd(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Wc(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var at=null,Dt=!1;function be(t,e,a){for(a=a.child;a!==null;)Od(t,e,a),a=a.sibling}function Od(t,e,a){if(Xt&&typeof Xt.onCommitFiberUnmount=="function")try{Xt.onCommitFiberUnmount(hn,a)}catch{}switch(a.tag){case 26:ft||de(a,e),be(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ft||de(a,e);var l=at,n=Dt;sa(a.type)&&(at=a.stateNode,Dt=!1),be(t,e,a),Fl(a.stateNode),at=l,Dt=n;break;case 5:ft||de(a,e);case 6:if(l=at,n=Dt,at=null,be(t,e,a),at=l,Dt=n,at!==null)if(Dt)try{(at.nodeType===9?at.body:at.nodeName==="HTML"?at.ownerDocument.body:at).removeChild(a.stateNode)}catch(i){Z(a,e,i)}else try{at.removeChild(a.stateNode)}catch(i){Z(a,e,i)}break;case 18:at!==null&&(Dt?(t=at,uf(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),hl(t)):uf(at,a.stateNode));break;case 4:l=at,n=Dt,at=a.stateNode.containerInfo,Dt=!0,be(t,e,a),at=l,Dt=n;break;case 0:case 11:case 14:case 15:ua(2,a,e),ft||ua(4,a,e),be(t,e,a);break;case 1:ft||(de(a,e),l=a.stateNode,typeof l.componentWillUnmount=="function"&&Ed(a,e,l)),be(t,e,a);break;case 21:be(t,e,a);break;case 22:ft=(l=ft)||a.memoizedState!==null,be(t,e,a),ft=l;break;default:be(t,e,a)}}function Dd(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{hl(t)}catch(a){Z(e,e.return,a)}}}function Nd(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{hl(t)}catch(a){Z(e,e.return,a)}}function zv(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new ks),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new ks),e;default:throw Error(y(435,t.tag))}}function Yn(t,e){var a=zv(t);e.forEach(function(l){if(!a.has(l)){a.add(l);var n=_v.bind(null,t,l);l.then(n,n)}})}function wt(t,e){var a=e.deletions;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l],i=t,u=e,c=u;t:for(;c!==null;){switch(c.tag){case 27:if(sa(c.type)){at=c.stateNode,Dt=!1;break t}break;case 5:at=c.stateNode,Dt=!1;break t;case 3:case 4:at=c.stateNode.containerInfo,Dt=!0;break t}c=c.return}if(at===null)throw Error(y(160));Od(i,u,n),at=null,Dt=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)Bd(e,t),e=e.sibling}var ue=null;function Bd(t,e){var a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:wt(e,t),Ot(t),l&4&&(ua(3,t,t.return),En(3,t),ua(5,t,t.return));break;case 1:wt(e,t),Ot(t),l&512&&(ft||a===null||de(a,a.return)),l&64&&ze&&(t=t.updateQueue,t!==null&&(l=t.callbacks,l!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?l:a.concat(l))));break;case 26:var n=ue;if(wt(e,t),Ot(t),l&512&&(ft||a===null||de(a,a.return)),l&4){var i=a!==null?a.memoizedState:null;if(l=t.memoizedState,a===null)if(l===null)if(t.stateNode===null){t:{l=t.type,a=t.memoizedProps,n=n.ownerDocument||n;e:switch(l){case"title":i=n.getElementsByTagName("title")[0],(!i||i[yn]||i[bt]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=n.createElement(l),n.head.insertBefore(i,n.querySelector("head > title"))),Et(i,l,a),i[bt]=t,gt(i),l=i;break t;case"link":var u=mf("link","href",n).get(l+(a.href||""));if(u){for(var c=0;c<u.length;c++)if(i=u[c],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(c,1);break e}}i=n.createElement(l),Et(i,l,a),n.head.appendChild(i);break;case"meta":if(u=mf("meta","content",n).get(l+(a.content||""))){for(c=0;c<u.length;c++)if(i=u[c],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(c,1);break e}}i=n.createElement(l),Et(i,l,a),n.head.appendChild(i);break;default:throw Error(y(468,l))}i[bt]=t,gt(i),l=i}t.stateNode=l}else vf(n,t.type,t.stateNode);else t.stateNode=df(n,l,t.memoizedProps);else i!==l?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,l===null?vf(n,t.type,t.stateNode):df(n,l,t.memoizedProps)):l===null&&t.stateNode!==null&&Nu(t,t.memoizedProps,a.memoizedProps)}break;case 27:wt(e,t),Ot(t),l&512&&(ft||a===null||de(a,a.return)),a!==null&&l&4&&Nu(t,t.memoizedProps,a.memoizedProps);break;case 5:if(wt(e,t),Ot(t),l&512&&(ft||a===null||de(a,a.return)),t.flags&32){n=t.stateNode;try{cl(n,"")}catch(S){Z(t,t.return,S)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,Nu(t,n,a!==null?a.memoizedProps:n)),l&1024&&(_u=!0);break;case 6:if(wt(e,t),Ot(t),l&4){if(t.stateNode===null)throw Error(y(162));l=t.memoizedProps,a=t.stateNode;try{a.nodeValue=l}catch(S){Z(t,t.return,S)}}break;case 3:if(li=null,n=ue,ue=Ni(e.containerInfo),wt(e,t),ue=n,Ot(t),l&4&&a!==null&&a.memoizedState.isDehydrated)try{hl(e.containerInfo)}catch(S){Z(t,t.return,S)}_u&&(_u=!1,_d(t));break;case 4:l=ue,ue=Ni(t.stateNode.containerInfo),wt(e,t),Ot(t),ue=l;break;case 12:wt(e,t),Ot(t);break;case 31:wt(e,t),Ot(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Yn(t,l)));break;case 13:wt(e,t),Ot(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ji=Yt()),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Yn(t,l)));break;case 22:n=t.memoizedState!==null;var o=a!==null&&a.memoizedState!==null,r=ze,g=ft;if(ze=r||n,ft=g||o,wt(e,t),ft=g,ze=r,Ot(t),l&8192)t:for(e=t.stateNode,e._visibility=n?e._visibility&-2:e._visibility|1,n&&(a===null||o||ze||ft||ga(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){o=a=e;try{if(i=o.stateNode,n)u=i.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{c=o.stateNode;var h=o.memoizedProps.style,d=h!=null&&h.hasOwnProperty("display")?h.display:null;c.style.display=d==null||typeof d=="boolean"?"":(""+d).trim()}}catch(S){Z(o,o.return,S)}}}else if(e.tag===6){if(a===null){o=e;try{o.stateNode.nodeValue=n?"":o.memoizedProps}catch(S){Z(o,o.return,S)}}}else if(e.tag===18){if(a===null){o=e;try{var v=o.stateNode;n?cf(v,!0):cf(o.stateNode,!1)}catch(S){Z(o,o.return,S)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}l&4&&(l=t.updateQueue,l!==null&&(a=l.retryQueue,a!==null&&(l.retryQueue=null,Yn(t,a))));break;case 19:wt(e,t),Ot(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,Yn(t,l)));break;case 30:break;case 21:break;default:wt(e,t),Ot(t)}}function Ot(t){var e=t.flags;if(e&2){try{for(var a,l=t.return;l!==null;){if(Td(l)){a=l;break}l=l.return}if(a==null)throw Error(y(160));switch(a.tag){case 27:var n=a.stateNode,i=Bu(t);Ei(t,i,n);break;case 5:var u=a.stateNode;a.flags&32&&(cl(u,""),a.flags&=-33);var c=Bu(t);Ei(t,c,u);break;case 3:case 4:var o=a.stateNode.containerInfo,r=Bu(t);Tc(t,r,o);break;default:throw Error(y(161))}}catch(g){Z(t,t.return,g)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function _d(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;_d(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function xe(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Ad(t,e.alternate,e),e=e.sibling}function ga(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:ua(4,e,e.return),ga(e);break;case 1:de(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&Ed(e,e.return,a),ga(e);break;case 27:Fl(e.stateNode);case 26:case 5:de(e,e.return),ga(e);break;case 22:e.memoizedState===null&&ga(e);break;case 30:ga(e);break;default:ga(e)}t=t.sibling}}function Se(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var l=e.alternate,n=t,i=e,u=i.flags;switch(i.tag){case 0:case 11:case 15:Se(n,i,a),En(4,i);break;case 1:if(Se(n,i,a),l=i,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(r){Z(l,l.return,r)}if(l=i,n=l.updateQueue,n!==null){var c=l.stateNode;try{var o=n.shared.hiddenCallbacks;if(o!==null)for(n.shared.hiddenCallbacks=null,n=0;n<o.length;n++)Dr(o[n],c)}catch(r){Z(l,l.return,r)}}a&&u&64&&Sd(i),Kl(i,i.return);break;case 27:Md(i);case 26:case 5:Se(n,i,a),a&&l===null&&u&4&&zd(i),Kl(i,i.return);break;case 12:Se(n,i,a);break;case 31:Se(n,i,a),a&&u&4&&Dd(n,i);break;case 13:Se(n,i,a),a&&u&4&&Nd(n,i);break;case 22:i.memoizedState===null&&Se(n,i,a),Kl(i,i.return);break;case 30:break;default:Se(n,i,a)}e=e.sibling}}function Do(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&xn(a))}function No(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&xn(t))}function ie(t,e,a,l){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Cd(t,e,a,l),e=e.sibling}function Cd(t,e,a,l){var n=e.flags;switch(e.tag){case 0:case 11:case 15:ie(t,e,a,l),n&2048&&En(9,e);break;case 1:ie(t,e,a,l);break;case 3:ie(t,e,a,l),n&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&xn(t)));break;case 12:if(n&2048){ie(t,e,a,l),t=e.stateNode;try{var i=e.memoizedProps,u=i.id,c=i.onPostCommit;typeof c=="function"&&c(u,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(o){Z(e,e.return,o)}}else ie(t,e,a,l);break;case 31:ie(t,e,a,l);break;case 13:ie(t,e,a,l);break;case 23:break;case 22:i=e.stateNode,u=e.alternate,e.memoizedState!==null?i._visibility&2?ie(t,e,a,l):Jl(t,e):i._visibility&2?ie(t,e,a,l):(i._visibility|=2,La(t,e,a,l,(e.subtreeFlags&10256)!==0||!1)),n&2048&&Do(u,e);break;case 24:ie(t,e,a,l),n&2048&&No(e.alternate,e);break;default:ie(t,e,a,l)}}function La(t,e,a,l,n){for(n=n&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=t,u=e,c=a,o=l,r=u.flags;switch(u.tag){case 0:case 11:case 15:La(i,u,c,o,n),En(8,u);break;case 23:break;case 22:var g=u.stateNode;u.memoizedState!==null?g._visibility&2?La(i,u,c,o,n):Jl(i,u):(g._visibility|=2,La(i,u,c,o,n)),n&&r&2048&&Do(u.alternate,u);break;case 24:La(i,u,c,o,n),n&&r&2048&&No(u.alternate,u);break;default:La(i,u,c,o,n)}e=e.sibling}}function Jl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,l=e,n=l.flags;switch(l.tag){case 22:Jl(a,l),n&2048&&Do(l.alternate,l);break;case 24:Jl(a,l),n&2048&&No(l.alternate,l);break;default:Jl(a,l)}e=e.sibling}}var Gl=8192;function qa(t,e,a){if(t.subtreeFlags&Gl)for(t=t.child;t!==null;)Ud(t,e,a),t=t.sibling}function Ud(t,e,a){switch(t.tag){case 26:qa(t,e,a),t.flags&Gl&&t.memoizedState!==null&&sh(a,ue,t.memoizedState,t.memoizedProps);break;case 5:qa(t,e,a);break;case 3:case 4:var l=ue;ue=Ni(t.stateNode.containerInfo),qa(t,e,a),ue=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=Gl,Gl=16777216,qa(t,e,a),Gl=l):qa(t,e,a));break;default:qa(t,e,a)}}function Hd(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Nl(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];ht=l,Gd(l,t)}Hd(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)qd(t),t=t.sibling}function qd(t){switch(t.tag){case 0:case 11:case 15:Nl(t),t.flags&2048&&ua(9,t,t.return);break;case 3:Nl(t);break;case 12:Nl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,ei(t)):Nl(t);break;default:Nl(t)}}function ei(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var a=0;a<e.length;a++){var l=e[a];ht=l,Gd(l,t)}Hd(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:ua(8,e,e.return),ei(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,ei(e));break;default:ei(e)}t=t.sibling}}function Gd(t,e){for(;ht!==null;){var a=ht;switch(a.tag){case 0:case 11:case 15:ua(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:xn(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,ht=l;else t:for(a=t;ht!==null;){l=ht;var n=l.sibling,i=l.return;if(wd(l),l===a){ht=null;break t}if(n!==null){n.return=i,ht=n;break t}ht=i}}}var Tv={getCacheForType:function(t){var e=St(rt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return St(rt).controller.signal}},Mv=typeof WeakMap=="function"?WeakMap:Map,j=0,J=null,L=null,R=0,V=0,qt=null,ke=!1,Sl=!1,Bo=!1,Ue=0,nt=0,ca=0,Sa=0,_o=0,Rt=0,rl=0,$l=null,Nt=null,Mc=!1,Ji=0,Ld=0,zi=1/0,Ti=null,Pe=null,mt=0,ta=null,dl=null,De=0,Ac=0,wc=null,Rd=null,Wl=0,Oc=null;function Qt(){return j&2&&R!==0?R&-R:w.T!==null?Uo():Jf()}function Yd(){if(Rt===0)if(!(R&536870912)||Y){var t=_n;_n<<=1,!(_n&3932160)&&(_n=262144),Rt=t}else Rt=536870912;return t=Zt.current,t!==null&&(t.flags|=32),Rt}function Bt(t,e,a){(t===J&&(V===2||V===9)||t.cancelPendingCommit!==null)&&(ml(t,0),Ke(t,R,Rt,!1)),pn(t,a),(!(j&2)||t!==J)&&(t===J&&(!(j&2)&&(Sa|=a),nt===4&&Ke(t,R,Rt,!1)),he(t))}function Xd(t,e,a){if(j&6)throw Error(y(327));var l=!a&&(e&127)===0&&(e&t.expiredLanes)===0||gn(t,e),n=l?Ov(t,e):Cu(t,e,!0),i=l;do{if(n===0){Sl&&!l&&Ke(t,e,0,!1);break}else{if(a=t.current.alternate,i&&!Av(a)){n=Cu(t,e,!1),i=!1;continue}if(n===2){if(i=e,t.errorRecoveryDisabledLanes&i)var u=0;else u=t.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){e=u;t:{var c=t;n=$l;var o=c.current.memoizedState.isDehydrated;if(o&&(ml(c,u).flags|=256),u=Cu(c,u,!1),u!==2){if(Bo&&!o){c.errorRecoveryDisabledLanes|=i,Sa|=i,n=4;break t}i=Nt,Nt=n,i!==null&&(Nt===null?Nt=i:Nt.push.apply(Nt,i))}n=u}if(i=!1,n!==2)continue}}if(n===1){ml(t,0),Ke(t,e,0,!0);break}t:{switch(l=t,i=n,i){case 0:case 1:throw Error(y(345));case 4:if((e&4194048)!==e)break;case 6:Ke(l,e,Rt,!ke);break t;case 2:Nt=null;break;case 3:case 5:break;default:throw Error(y(329))}if((e&62914560)===e&&(n=Ji+300-Yt(),10<n)){if(Ke(l,e,Rt,!ke),Gi(l,0,!0)!==0)break t;De=e,l.timeoutHandle=cm(Ks.bind(null,l,a,Nt,Ti,Mc,e,Rt,Sa,rl,ke,i,"Throttled",-0,0),n);break t}Ks(l,a,Nt,Ti,Mc,e,Rt,Sa,rl,ke,i,null,-0,0)}}break}while(!0);he(t)}function Ks(t,e,a,l,n,i,u,c,o,r,g,h,d,v){if(t.timeoutHandle=-1,h=e.subtreeFlags,h&8192||(h&16785408)===16785408){h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Me},Ud(e,i,h);var S=(i&62914560)===i?Ji-Yt():(i&4194048)===i?Ld-Yt():0;if(S=fh(h,S),S!==null){De=i,t.cancelPendingCommit=S($s.bind(null,t,e,i,a,l,n,u,c,o,g,h,null,d,v)),Ke(t,i,u,!r);return}}$s(t,e,i,a,l,n,u,c,o)}function Av(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],i=n.getSnapshot;n=n.value;try{if(!Vt(i(),n))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ke(t,e,a,l){e&=~_o,e&=~Sa,t.suspendedLanes|=e,t.pingedLanes&=~e,l&&(t.warmLanes|=e),l=t.expirationTimes;for(var n=e;0<n;){var i=31-jt(n),u=1<<i;l[i]=-1,n&=~u}a!==0&&Zf(t,a,e)}function $i(){return j&6?!0:(zn(0),!1)}function Co(){if(L!==null){if(V===0)var t=L.return;else t=L,Ae=Ba=null,yo(t),al=null,un=0,t=L;for(;t!==null;)xd(t.alternate,t),t=t.return;L=null}}function ml(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,kv(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),De=0,Co(),J=t,L=a=we(t.current,null),R=e,V=0,qt=null,ke=!1,Sl=gn(t,e),Bo=!1,rl=Rt=_o=Sa=ca=nt=0,Nt=$l=null,Mc=!1,e&8&&(e|=e&32);var l=t.entangledLanes;if(l!==0)for(t=t.entanglements,l&=e;0<l;){var n=31-jt(l),i=1<<n;e|=t[n],l&=~i}return Ue=e,Xi(),a}function jd(t,e){_=null,w.H=on,e===xl||e===Qi?(e=Ms(),V=3):e===fo?(e=Ms(),V=4):V=e===wo?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,qt=e,L===null&&(nt=1,xi(t,It(e,t.current)))}function Qd(){var t=Zt.current;return t===null?!0:(R&4194048)===R?te===null:(R&62914560)===R||R&536870912?t===te:!1}function Vd(){var t=w.H;return w.H=on,t===null?on:t}function Zd(){var t=w.A;return w.A=Tv,t}function Mi(){nt=4,ke||(R&4194048)!==R&&Zt.current!==null||(Sl=!0),!(ca&134217727)&&!(Sa&134217727)||J===null||Ke(J,R,Rt,!1)}function Cu(t,e,a){var l=j;j|=2;var n=Vd(),i=Zd();(J!==t||R!==e)&&(Ti=null,ml(t,e)),e=!1;var u=nt;t:do try{if(V!==0&&L!==null){var c=L,o=qt;switch(V){case 8:Co(),u=6;break t;case 3:case 2:case 9:case 6:Zt.current===null&&(e=!0);var r=V;if(V=0,qt=null,Fa(t,c,o,r),a&&Sl){u=0;break t}break;default:r=V,V=0,qt=null,Fa(t,c,o,r)}}wv(),u=nt;break}catch(g){jd(t,g)}while(!0);return e&&t.shellSuspendCounter++,Ae=Ba=null,j=l,w.H=n,w.A=i,L===null&&(J=null,R=0,Xi()),u}function wv(){for(;L!==null;)kd(L)}function Ov(t,e){var a=j;j|=2;var l=Vd(),n=Zd();J!==t||R!==e?(Ti=null,zi=Yt()+500,ml(t,e)):Sl=gn(t,e);t:do try{if(V!==0&&L!==null){e=L;var i=qt;e:switch(V){case 1:V=0,qt=null,Fa(t,e,i,1);break;case 2:case 9:if(Ts(i)){V=0,qt=null,Js(e);break}e=function(){V!==2&&V!==9||J!==t||(V=7),he(t)},i.then(e,e);break t;case 3:V=7;break t;case 4:V=5;break t;case 7:Ts(i)?(V=0,qt=null,Js(e)):(V=0,qt=null,Fa(t,e,i,7));break;case 5:var u=null;switch(L.tag){case 26:u=L.memoizedState;case 5:case 27:var c=L;if(u?dm(u):c.stateNode.complete){V=0,qt=null;var o=c.sibling;if(o!==null)L=o;else{var r=c.return;r!==null?(L=r,Wi(r)):L=null}break e}}V=0,qt=null,Fa(t,e,i,5);break;case 6:V=0,qt=null,Fa(t,e,i,6);break;case 8:Co(),nt=6;break t;default:throw Error(y(462))}}Dv();break}catch(g){jd(t,g)}while(!0);return Ae=Ba=null,w.H=l,w.A=n,j=a,L!==null?0:(J=null,R=0,Xi(),nt)}function Dv(){for(;L!==null&&!Im();)kd(L)}function kd(t){var e=bd(t.alternate,t,Ue);t.memoizedProps=t.pendingProps,e===null?Wi(t):L=e}function Js(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Xs(a,e,e.pendingProps,e.type,void 0,R);break;case 11:e=Xs(a,e,e.pendingProps,e.type.render,e.ref,R);break;case 5:yo(e);default:xd(a,e),e=L=xr(e,Ue),e=bd(a,e,Ue)}t.memoizedProps=t.pendingProps,e===null?Wi(t):L=e}function Fa(t,e,a,l){Ae=Ba=null,yo(e),al=null,un=0;var n=e.return;try{if(pv(t,n,e,a,R)){nt=1,xi(t,It(a,t.current)),L=null;return}}catch(i){if(n!==null)throw L=n,i;nt=1,xi(t,It(a,t.current)),L=null;return}e.flags&32768?(Y||l===1?t=!0:Sl||R&536870912?t=!1:(ke=t=!0,(l===2||l===9||l===3||l===6)&&(l=Zt.current,l!==null&&l.tag===13&&(l.flags|=16384))),Kd(e,t)):Wi(e)}function Wi(t){var e=t;do{if(e.flags&32768){Kd(e,ke);return}t=e.return;var a=xv(e.alternate,e,Ue);if(a!==null){L=a;return}if(e=e.sibling,e!==null){L=e;return}L=e=t}while(e!==null);nt===0&&(nt=5)}function Kd(t,e){do{var a=Sv(t.alternate,t);if(a!==null){a.flags&=32767,L=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){L=t;return}L=t=a}while(t!==null);nt=6,L=null}function $s(t,e,a,l,n,i,u,c,o){t.cancelPendingCommit=null;do Fi();while(mt!==0);if(j&6)throw Error(y(327));if(e!==null){if(e===t.current)throw Error(y(177));if(i=e.lanes|e.childLanes,i|=lo,o0(t,a,i,u,c,o),t===J&&(L=J=null,R=0),dl=e,ta=t,De=a,Ac=i,wc=n,Rd=l,e.subtreeFlags&10256||e.flags&10256?(t.callbackNode=null,t.callbackPriority=0,Cv(si,function(){return Id(),null})):(t.callbackNode=null,t.callbackPriority=0),l=(e.flags&13878)!==0,e.subtreeFlags&13878||l){l=w.T,w.T=null,n=Q.p,Q.p=2,u=j,j|=4;try{Ev(t,e,a)}finally{j=u,Q.p=n,w.T=l}}mt=1,Jd(),$d(),Wd()}}function Jd(){if(mt===1){mt=0;var t=ta,e=dl,a=(e.flags&13878)!==0;if(e.subtreeFlags&13878||a){a=w.T,w.T=null;var l=Q.p;Q.p=2;var n=j;j|=4;try{Bd(e,t);var i=_c,u=dr(t.containerInfo),c=i.focusedElem,o=i.selectionRange;if(u!==c&&c&&c.ownerDocument&&rr(c.ownerDocument.documentElement,c)){if(o!==null&&ao(c)){var r=o.start,g=o.end;if(g===void 0&&(g=r),"selectionStart"in c)c.selectionStart=r,c.selectionEnd=Math.min(g,c.value.length);else{var h=c.ownerDocument||document,d=h&&h.defaultView||window;if(d.getSelection){var v=d.getSelection(),S=c.textContent.length,A=Math.min(o.start,S),X=o.end===void 0?A:Math.min(o.end,S);!v.extend&&A>X&&(u=X,X=A,A=u);var f=ps(c,A),s=ps(c,X);if(f&&s&&(v.rangeCount!==1||v.anchorNode!==f.node||v.anchorOffset!==f.offset||v.focusNode!==s.node||v.focusOffset!==s.offset)){var m=h.createRange();m.setStart(f.node,f.offset),v.removeAllRanges(),A>X?(v.addRange(m),v.extend(s.node,s.offset)):(m.setEnd(s.node,s.offset),v.addRange(m))}}}}for(h=[],v=c;v=v.parentNode;)v.nodeType===1&&h.push({element:v,left:v.scrollLeft,top:v.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<h.length;c++){var p=h[c];p.element.scrollLeft=p.left,p.element.scrollTop=p.top}}Ci=!!Bc,_c=Bc=null}finally{j=n,Q.p=l,w.T=a}}t.current=e,mt=2}}function $d(){if(mt===2){mt=0;var t=ta,e=dl,a=(e.flags&8772)!==0;if(e.subtreeFlags&8772||a){a=w.T,w.T=null;var l=Q.p;Q.p=2;var n=j;j|=4;try{Ad(t,e.alternate,e)}finally{j=n,Q.p=l,w.T=a}}mt=3}}function Wd(){if(mt===4||mt===3){mt=0,Pm();var t=ta,e=dl,a=De,l=Rd;e.subtreeFlags&10256||e.flags&10256?mt=5:(mt=0,dl=ta=null,Fd(t,t.pendingLanes));var n=t.pendingLanes;if(n===0&&(Pe=null),$c(a),e=e.stateNode,Xt&&typeof Xt.onCommitFiberRoot=="function")try{Xt.onCommitFiberRoot(hn,e,void 0,(e.current.flags&128)===128)}catch{}if(l!==null){e=w.T,n=Q.p,Q.p=2,w.T=null;try{for(var i=t.onRecoverableError,u=0;u<l.length;u++){var c=l[u];i(c.value,{componentStack:c.stack})}}finally{w.T=e,Q.p=n}}De&3&&Fi(),he(t),n=t.pendingLanes,a&261930&&n&42?t===Oc?Wl++:(Wl=0,Oc=t):Wl=0,zn(0)}}function Fd(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,xn(e)))}function Fi(){return Jd(),$d(),Wd(),Id()}function Id(){if(mt!==5)return!1;var t=ta,e=Ac;Ac=0;var a=$c(De),l=w.T,n=Q.p;try{Q.p=32>a?32:a,w.T=null,a=wc,wc=null;var i=ta,u=De;if(mt=0,dl=ta=null,De=0,j&6)throw Error(y(331));var c=j;if(j|=4,qd(i.current),Cd(i,i.current,u,a),j=c,zn(0,!1),Xt&&typeof Xt.onPostCommitFiberRoot=="function")try{Xt.onPostCommitFiberRoot(hn,i)}catch{}return!0}finally{Q.p=n,w.T=l,Fd(t,e)}}function Ws(t,e,a){e=It(a,e),e=Sc(t.stateNode,e,2),t=Ie(t,e,2),t!==null&&(pn(t,2),he(t))}function Z(t,e,a){if(t.tag===3)Ws(t,t,a);else for(;e!==null;){if(e.tag===3){Ws(e,t,a);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Pe===null||!Pe.has(l))){t=It(a,t),a=md(2),l=Ie(e,a,2),l!==null&&(vd(a,l,e,t),pn(l,2),he(l));break}}e=e.return}}function Uu(t,e,a){var l=t.pingCache;if(l===null){l=t.pingCache=new Mv;var n=new Set;l.set(e,n)}else n=l.get(e),n===void 0&&(n=new Set,l.set(e,n));n.has(a)||(Bo=!0,n.add(a),t=Nv.bind(null,t,e,a),e.then(t,t))}function Nv(t,e,a){var l=t.pingCache;l!==null&&l.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,J===t&&(R&a)===a&&(nt===4||nt===3&&(R&62914560)===R&&300>Yt()-Ji?!(j&2)&&ml(t,0):_o|=a,rl===R&&(rl=0)),he(t)}function Pd(t,e){e===0&&(e=Vf()),t=Na(t,e),t!==null&&(pn(t,e),he(t))}function Bv(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),Pd(t,a)}function _v(t,e){var a=0;switch(t.tag){case 31:case 13:var l=t.stateNode,n=t.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(y(314))}l!==null&&l.delete(e),Pd(t,a)}function Cv(t,e){return Kc(t,e)}var Ai=null,Ra=null,Dc=!1,wi=!1,Hu=!1,Je=0;function he(t){t!==Ra&&t.next===null&&(Ra===null?Ai=Ra=t:Ra=Ra.next=t),wi=!0,Dc||(Dc=!0,Hv())}function zn(t,e){if(!Hu&&wi){Hu=!0;do for(var a=!1,l=Ai;l!==null;){if(t!==0){var n=l.pendingLanes;if(n===0)var i=0;else{var u=l.suspendedLanes,c=l.pingedLanes;i=(1<<31-jt(42|t)+1)-1,i&=n&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,Fs(l,i))}else i=R,i=Gi(l,l===J?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),!(i&3)||gn(l,i)||(a=!0,Fs(l,i));l=l.next}while(a);Hu=!1}}function Uv(){tm()}function tm(){wi=Dc=!1;var t=0;Je!==0&&Zv()&&(t=Je);for(var e=Yt(),a=null,l=Ai;l!==null;){var n=l.next,i=em(l,e);i===0?(l.next=null,a===null?Ai=n:a.next=n,n===null&&(Ra=a)):(a=l,(t!==0||i&3)&&(wi=!0)),l=n}mt!==0&&mt!==5||zn(t),Je!==0&&(Je=0)}function em(t,e){for(var a=t.suspendedLanes,l=t.pingedLanes,n=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var u=31-jt(i),c=1<<u,o=n[u];o===-1?(!(c&a)||c&l)&&(n[u]=c0(c,e)):o<=e&&(t.expiredLanes|=c),i&=~c}if(e=J,a=R,a=Gi(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,a===0||t===e&&(V===2||V===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&su(l),t.callbackNode=null,t.callbackPriority=0;if(!(a&3)||gn(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(l!==null&&su(l),$c(a)){case 2:case 8:a=jf;break;case 32:a=si;break;case 268435456:a=Qf;break;default:a=si}return l=am.bind(null,t),a=Kc(a,l),t.callbackPriority=e,t.callbackNode=a,e}return l!==null&&l!==null&&su(l),t.callbackPriority=2,t.callbackNode=null,2}function am(t,e){if(mt!==0&&mt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Fi()&&t.callbackNode!==a)return null;var l=R;return l=Gi(t,t===J?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(Xd(t,l,e),em(t,Yt()),t.callbackNode!=null&&t.callbackNode===a?am.bind(null,t):null)}function Fs(t,e){if(Fi())return null;Xd(t,e,!0)}function Hv(){Kv(function(){j&6?Kc(Xf,Uv):tm()})}function Uo(){if(Je===0){var t=ol;t===0&&(t=Bn,Bn<<=1,!(Bn&261888)&&(Bn=256)),Je=t}return Je}function Is(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:kn(""+t)}function Ps(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function qv(t,e,a,l,n){if(e==="submit"&&a&&a.stateNode===n){var i=Is((n[_t]||null).action),u=l.submitter;u&&(e=(e=u[_t]||null)?Is(e.formAction):u.getAttribute("formAction"),e!==null&&(i=e,u=null));var c=new Li("action","action",null,l,n);t.push({event:c,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Je!==0){var o=u?Ps(n,u):new FormData(n);bc(a,{pending:!0,data:o,method:n.method,action:i},null,o)}}else typeof i=="function"&&(c.preventDefault(),o=u?Ps(n,u):new FormData(n),bc(a,{pending:!0,data:o,method:n.method,action:i},i,o))},currentTarget:n}]})}}for(var qu=0;qu<cc.length;qu++){var Gu=cc[qu],Gv=Gu.toLowerCase(),Lv=Gu[0].toUpperCase()+Gu.slice(1);ce(Gv,"on"+Lv)}ce(vr,"onAnimationEnd");ce(hr,"onAnimationIteration");ce(gr,"onAnimationStart");ce("dblclick","onDoubleClick");ce("focusin","onFocus");ce("focusout","onBlur");ce(tv,"onTransitionRun");ce(ev,"onTransitionStart");ce(av,"onTransitionCancel");ce(pr,"onTransitionEnd");ul("onMouseEnter",["mouseout","mouseover"]);ul("onMouseLeave",["mouseout","mouseover"]);ul("onPointerEnter",["pointerout","pointerover"]);ul("onPointerLeave",["pointerout","pointerover"]);wa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));wa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));wa("onBeforeInput",["compositionend","keypress","textInput","paste"]);wa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));wa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));wa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Rv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sn));function lm(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var l=t[a],n=l.event;l=l.listeners;t:{var i=void 0;if(e)for(var u=l.length-1;0<=u;u--){var c=l[u],o=c.instance,r=c.currentTarget;if(c=c.listener,o!==i&&n.isPropagationStopped())break t;i=c,n.currentTarget=r;try{i(n)}catch(g){ri(g)}n.currentTarget=null,i=o}else for(u=0;u<l.length;u++){if(c=l[u],o=c.instance,r=c.currentTarget,c=c.listener,o!==i&&n.isPropagationStopped())break t;i=c,n.currentTarget=r;try{i(n)}catch(g){ri(g)}n.currentTarget=null,i=o}}}}function G(t,e){var a=e[Pu];a===void 0&&(a=e[Pu]=new Set);var l=t+"__bubble";a.has(l)||(nm(e,t,2,!1),a.add(l))}function Lu(t,e,a){var l=0;e&&(l|=4),nm(a,t,l,e)}var Xn="_reactListening"+Math.random().toString(36).slice(2);function Ho(t){if(!t[Xn]){t[Xn]=!0,$f.forEach(function(a){a!=="selectionchange"&&(Rv.has(a)||Lu(a,!1,t),Lu(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Xn]||(e[Xn]=!0,Lu("selectionchange",!1,e))}}function nm(t,e,a,l){switch(pm(e)){case 2:var n=mh;break;case 8:n=vh;break;default:n=Ro}a=n.bind(null,e,a,t),n=void 0,!nc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(n=!0),l?n!==void 0?t.addEventListener(e,a,{capture:!0,passive:n}):t.addEventListener(e,a,!0):n!==void 0?t.addEventListener(e,a,{passive:n}):t.addEventListener(e,a,!1)}function Ru(t,e,a,l,n){var i=l;if(!(e&1)&&!(e&2)&&l!==null)t:for(;;){if(l===null)return;var u=l.tag;if(u===3||u===4){var c=l.stateNode.containerInfo;if(c===n)break;if(u===4)for(u=l.return;u!==null;){var o=u.tag;if((o===3||o===4)&&u.stateNode.containerInfo===n)return;u=u.return}for(;c!==null;){if(u=ja(c),u===null)return;if(o=u.tag,o===5||o===6||o===26||o===27){l=i=u;continue t}c=c.parentNode}}l=l.return}lr(function(){var r=i,g=Ic(a),h=[];t:{var d=yr.get(t);if(d!==void 0){var v=Li,S=t;switch(t){case"keypress":if(Jn(a)===0)break t;case"keydown":case"keyup":v=_0;break;case"focusin":S="focus",v=vu;break;case"focusout":S="blur",v=vu;break;case"beforeblur":case"afterblur":v=vu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=cs;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=x0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=H0;break;case vr:case hr:case gr:v=z0;break;case pr:v=G0;break;case"scroll":case"scrollend":v=y0;break;case"wheel":v=R0;break;case"copy":case"cut":case"paste":v=M0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=ss;break;case"toggle":case"beforetoggle":v=X0}var A=(e&4)!==0,X=!A&&(t==="scroll"||t==="scrollend"),f=A?d!==null?d+"Capture":null:d;A=[];for(var s=r,m;s!==null;){var p=s;if(m=p.stateNode,p=p.tag,p!==5&&p!==26&&p!==27||m===null||f===null||(p=tn(s,f),p!=null&&A.push(fn(s,p,m))),X)break;s=s.return}0<A.length&&(d=new v(d,S,null,a,g),h.push({event:d,listeners:A}))}}if(!(e&7)){t:{if(d=t==="mouseover"||t==="pointerover",v=t==="mouseout"||t==="pointerout",d&&a!==lc&&(S=a.relatedTarget||a.fromElement)&&(ja(S)||S[pl]))break t;if((v||d)&&(d=g.window===g?g:(d=g.ownerDocument)?d.defaultView||d.parentWindow:window,v?(S=a.relatedTarget||a.toElement,v=r,S=S?ja(S):null,S!==null&&(X=vn(S),A=S.tag,S!==X||A!==5&&A!==27&&A!==6)&&(S=null)):(v=null,S=r),v!==S)){if(A=cs,p="onMouseLeave",f="onMouseEnter",s="mouse",(t==="pointerout"||t==="pointerover")&&(A=ss,p="onPointerLeave",f="onPointerEnter",s="pointer"),X=v==null?d:Hl(v),m=S==null?d:Hl(S),d=new A(p,s+"leave",v,a,g),d.target=X,d.relatedTarget=m,p=null,ja(g)===r&&(A=new A(f,s+"enter",S,a,g),A.target=m,A.relatedTarget=X,p=A),X=p,v&&S)e:{for(A=Yv,f=v,s=S,m=0,p=f;p;p=A(p))m++;p=0;for(var M=s;M;M=A(M))p++;for(;0<m-p;)f=A(f),m--;for(;0<p-m;)s=A(s),p--;for(;m--;){if(f===s||s!==null&&f===s.alternate){A=f;break e}f=A(f),s=A(s)}A=null}else A=null;v!==null&&tf(h,d,v,A,!1),S!==null&&X!==null&&tf(h,X,S,A,!0)}}t:{if(d=r?Hl(r):window,v=d.nodeName&&d.nodeName.toLowerCase(),v==="select"||v==="input"&&d.type==="file")var N=ms;else if(ds(d))if(sr)N=F0;else{N=$0;var E=J0}else v=d.nodeName,!v||v.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?r&&Fc(r.elementType)&&(N=ms):N=W0;if(N&&(N=N(t,r))){or(h,N,a,g);break t}E&&E(t,d,r),t==="focusout"&&r&&d.type==="number"&&r.memoizedProps.value!=null&&ac(d,"number",d.value)}switch(E=r?Hl(r):window,t){case"focusin":(ds(E)||E.contentEditable==="true")&&(Za=E,ic=r,Xl=null);break;case"focusout":Xl=ic=Za=null;break;case"mousedown":uc=!0;break;case"contextmenu":case"mouseup":case"dragend":uc=!1,ys(h,a,g);break;case"selectionchange":if(P0)break;case"keydown":case"keyup":ys(h,a,g)}var O;if(eo)t:{switch(t){case"compositionstart":var B="onCompositionStart";break t;case"compositionend":B="onCompositionEnd";break t;case"compositionupdate":B="onCompositionUpdate";break t}B=void 0}else Va?ur(t,a)&&(B="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(B="onCompositionStart");B&&(ir&&a.locale!=="ko"&&(Va||B!=="onCompositionStart"?B==="onCompositionEnd"&&Va&&(O=nr()):(Ze=g,Pc="value"in Ze?Ze.value:Ze.textContent,Va=!0)),E=Oi(r,B),0<E.length&&(B=new os(B,t,null,a,g),h.push({event:B,listeners:E}),O?B.data=O:(O=cr(a),O!==null&&(B.data=O)))),(O=Q0?V0(t,a):Z0(t,a))&&(B=Oi(r,"onBeforeInput"),0<B.length&&(E=new os("onBeforeInput","beforeinput",null,a,g),h.push({event:E,listeners:B}),E.data=O)),qv(h,t,r,a,g)}lm(h,e)})}function fn(t,e,a){return{instance:t,listener:e,currentTarget:a}}function Oi(t,e){for(var a=e+"Capture",l=[];t!==null;){var n=t,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=tn(t,a),n!=null&&l.unshift(fn(t,n,i)),n=tn(t,e),n!=null&&l.push(fn(t,n,i))),t.tag===3)return l;t=t.return}return[]}function Yv(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function tf(t,e,a,l,n){for(var i=e._reactName,u=[];a!==null&&a!==l;){var c=a,o=c.alternate,r=c.stateNode;if(c=c.tag,o!==null&&o===l)break;c!==5&&c!==26&&c!==27||r===null||(o=r,n?(r=tn(a,i),r!=null&&u.unshift(fn(a,r,o))):n||(r=tn(a,i),r!=null&&u.push(fn(a,r,o)))),a=a.return}u.length!==0&&t.push({event:e,listeners:u})}var Xv=/\r\n?/g,jv=/\u0000|\uFFFD/g;function ef(t){return(typeof t=="string"?t:""+t).replace(Xv,`
`).replace(jv,"")}function im(t,e){return e=ef(e),ef(t)===e}function k(t,e,a,l,n,i){switch(a){case"children":typeof l=="string"?e==="body"||e==="textarea"&&l===""||cl(t,l):(typeof l=="number"||typeof l=="bigint")&&e!=="body"&&cl(t,""+l);break;case"className":Un(t,"class",l);break;case"tabIndex":Un(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Un(t,a,l);break;case"style":ar(t,l,i);break;case"data":if(e!=="object"){Un(t,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=kn(""+l),t.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(e!=="input"&&k(t,e,"name",n.name,n,null),k(t,e,"formEncType",n.formEncType,n,null),k(t,e,"formMethod",n.formMethod,n,null),k(t,e,"formTarget",n.formTarget,n,null)):(k(t,e,"encType",n.encType,n,null),k(t,e,"method",n.method,n,null),k(t,e,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(a);break}l=kn(""+l),t.setAttribute(a,l);break;case"onClick":l!=null&&(t.onclick=Me);break;case"onScroll":l!=null&&G("scroll",t);break;case"onScrollEnd":l!=null&&G("scrollend",t);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(y(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(y(60));t.innerHTML=a}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}a=kn(""+l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,""+l):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":l===!0?t.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(a,l):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(a,l):t.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(a):t.setAttribute(a,l);break;case"popover":G("beforetoggle",t),G("toggle",t),Zn(t,"popover",l);break;case"xlinkActuate":pe(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":pe(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":pe(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":pe(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":pe(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":pe(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":pe(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":pe(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":pe(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Zn(t,"is",l);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=g0.get(a)||a,Zn(t,a,l))}}function Nc(t,e,a,l,n,i){switch(a){case"style":ar(t,l,i);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(y(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(y(60));t.innerHTML=a}}break;case"children":typeof l=="string"?cl(t,l):(typeof l=="number"||typeof l=="bigint")&&cl(t,""+l);break;case"onScroll":l!=null&&G("scroll",t);break;case"onScrollEnd":l!=null&&G("scrollend",t);break;case"onClick":l!=null&&(t.onclick=Me);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Wf.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),e=a.slice(2,n?a.length-7:void 0),i=t[_t]||null,i=i!=null?i[a]:null,typeof i=="function"&&t.removeEventListener(e,i,n),typeof l=="function")){typeof i!="function"&&i!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,l,n);break t}a in t?t[a]=l:l===!0?t.setAttribute(a,""):Zn(t,a,l)}}}function Et(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":G("error",t),G("load",t);var l=!1,n=!1,i;for(i in a)if(a.hasOwnProperty(i)){var u=a[i];if(u!=null)switch(i){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(y(137,e));default:k(t,e,i,u,a,null)}}n&&k(t,e,"srcSet",a.srcSet,a,null),l&&k(t,e,"src",a.src,a,null);return;case"input":G("invalid",t);var c=i=u=n=null,o=null,r=null;for(l in a)if(a.hasOwnProperty(l)){var g=a[l];if(g!=null)switch(l){case"name":n=g;break;case"type":u=g;break;case"checked":o=g;break;case"defaultChecked":r=g;break;case"value":i=g;break;case"defaultValue":c=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(y(137,e));break;default:k(t,e,l,g,a,null)}}Pf(t,i,c,o,r,u,n,!1);return;case"select":G("invalid",t),l=u=i=null;for(n in a)if(a.hasOwnProperty(n)&&(c=a[n],c!=null))switch(n){case"value":i=c;break;case"defaultValue":u=c;break;case"multiple":l=c;default:k(t,e,n,c,a,null)}e=i,a=u,t.multiple=!!l,e!=null?Pa(t,!!l,e,!1):a!=null&&Pa(t,!!l,a,!0);return;case"textarea":G("invalid",t),i=n=l=null;for(u in a)if(a.hasOwnProperty(u)&&(c=a[u],c!=null))switch(u){case"value":l=c;break;case"defaultValue":n=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(y(91));break;default:k(t,e,u,c,a,null)}er(t,l,n,i);return;case"option":for(o in a)if(a.hasOwnProperty(o)&&(l=a[o],l!=null))switch(o){case"selected":t.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:k(t,e,o,l,a,null)}return;case"dialog":G("beforetoggle",t),G("toggle",t),G("cancel",t),G("close",t);break;case"iframe":case"object":G("load",t);break;case"video":case"audio":for(l=0;l<sn.length;l++)G(sn[l],t);break;case"image":G("error",t),G("load",t);break;case"details":G("toggle",t);break;case"embed":case"source":case"link":G("error",t),G("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(r in a)if(a.hasOwnProperty(r)&&(l=a[r],l!=null))switch(r){case"children":case"dangerouslySetInnerHTML":throw Error(y(137,e));default:k(t,e,r,l,a,null)}return;default:if(Fc(e)){for(g in a)a.hasOwnProperty(g)&&(l=a[g],l!==void 0&&Nc(t,e,g,l,a,void 0));return}}for(c in a)a.hasOwnProperty(c)&&(l=a[c],l!=null&&k(t,e,c,l,a,null))}function Qv(t,e,a,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,u=null,c=null,o=null,r=null,g=null;for(v in a){var h=a[v];if(a.hasOwnProperty(v)&&h!=null)switch(v){case"checked":break;case"value":break;case"defaultValue":o=h;default:l.hasOwnProperty(v)||k(t,e,v,null,l,h)}}for(var d in l){var v=l[d];if(h=a[d],l.hasOwnProperty(d)&&(v!=null||h!=null))switch(d){case"type":i=v;break;case"name":n=v;break;case"checked":r=v;break;case"defaultChecked":g=v;break;case"value":u=v;break;case"defaultValue":c=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(y(137,e));break;default:v!==h&&k(t,e,d,v,l,h)}}ec(t,u,c,o,r,g,i,n);return;case"select":v=u=c=d=null;for(i in a)if(o=a[i],a.hasOwnProperty(i)&&o!=null)switch(i){case"value":break;case"multiple":v=o;default:l.hasOwnProperty(i)||k(t,e,i,null,l,o)}for(n in l)if(i=l[n],o=a[n],l.hasOwnProperty(n)&&(i!=null||o!=null))switch(n){case"value":d=i;break;case"defaultValue":c=i;break;case"multiple":u=i;default:i!==o&&k(t,e,n,i,l,o)}e=c,a=u,l=v,d!=null?Pa(t,!!a,d,!1):!!l!=!!a&&(e!=null?Pa(t,!!a,e,!0):Pa(t,!!a,a?[]:"",!1));return;case"textarea":v=d=null;for(c in a)if(n=a[c],a.hasOwnProperty(c)&&n!=null&&!l.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:k(t,e,c,null,l,n)}for(u in l)if(n=l[u],i=a[u],l.hasOwnProperty(u)&&(n!=null||i!=null))switch(u){case"value":d=n;break;case"defaultValue":v=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(y(91));break;default:n!==i&&k(t,e,u,n,l,i)}tr(t,d,v);return;case"option":for(var S in a)if(d=a[S],a.hasOwnProperty(S)&&d!=null&&!l.hasOwnProperty(S))switch(S){case"selected":t.selected=!1;break;default:k(t,e,S,null,l,d)}for(o in l)if(d=l[o],v=a[o],l.hasOwnProperty(o)&&d!==v&&(d!=null||v!=null))switch(o){case"selected":t.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:k(t,e,o,d,l,v)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var A in a)d=a[A],a.hasOwnProperty(A)&&d!=null&&!l.hasOwnProperty(A)&&k(t,e,A,null,l,d);for(r in l)if(d=l[r],v=a[r],l.hasOwnProperty(r)&&d!==v&&(d!=null||v!=null))switch(r){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(y(137,e));break;default:k(t,e,r,d,l,v)}return;default:if(Fc(e)){for(var X in a)d=a[X],a.hasOwnProperty(X)&&d!==void 0&&!l.hasOwnProperty(X)&&Nc(t,e,X,void 0,l,d);for(g in l)d=l[g],v=a[g],!l.hasOwnProperty(g)||d===v||d===void 0&&v===void 0||Nc(t,e,g,d,l,v);return}}for(var f in a)d=a[f],a.hasOwnProperty(f)&&d!=null&&!l.hasOwnProperty(f)&&k(t,e,f,null,l,d);for(h in l)d=l[h],v=a[h],!l.hasOwnProperty(h)||d===v||d==null&&v==null||k(t,e,h,d,l,v)}function af(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Vv(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],i=n.transferSize,u=n.initiatorType,c=n.duration;if(i&&c&&af(u)){for(u=0,c=n.responseEnd,l+=1;l<a.length;l++){var o=a[l],r=o.startTime;if(r>c)break;var g=o.transferSize,h=o.initiatorType;g&&af(h)&&(o=o.responseEnd,u+=g*(o<c?1:(c-r)/(o-r)))}if(--l,e+=8*(i+u)/(n.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Bc=null,_c=null;function Di(t){return t.nodeType===9?t:t.ownerDocument}function lf(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function um(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Cc(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Yu=null;function Zv(){var t=window.event;return t&&t.type==="popstate"?t===Yu?!1:(Yu=t,!0):(Yu=null,!1)}var cm=typeof setTimeout=="function"?setTimeout:void 0,kv=typeof clearTimeout=="function"?clearTimeout:void 0,nf=typeof Promise=="function"?Promise:void 0,Kv=typeof queueMicrotask=="function"?queueMicrotask:typeof nf<"u"?function(t){return nf.resolve(null).then(t).catch(Jv)}:cm;function Jv(t){setTimeout(function(){throw t})}function sa(t){return t==="head"}function uf(t,e){var a=e,l=0;do{var n=a.nextSibling;if(t.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){t.removeChild(n),hl(e);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")Fl(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Fl(a);for(var i=a.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[yn]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=u}}else a==="body"&&Fl(t.ownerDocument.body);a=n}while(a);hl(e)}function cf(t,e){var a=t;t=0;do{var l=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=l}while(a)}function Uc(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Uc(a),Wc(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function $v(t,e,a,l){for(;t.nodeType===1;){var n=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[yn])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==n.rel||t.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||t.getAttribute("title")!==(n.title==null?null:n.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(n.src==null?null:n.src)||t.getAttribute("type")!==(n.type==null?null:n.type)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=ee(t.nextSibling),t===null)break}return null}function Wv(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=ee(t.nextSibling),t===null))return null;return t}function om(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=ee(t.nextSibling),t===null))return null;return t}function Hc(t){return t.data==="$?"||t.data==="$~"}function qc(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Fv(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var l=function(){e(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function ee(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Gc=null;function of(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return ee(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function sf(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function sm(t,e,a){switch(e=Di(a),t){case"html":if(t=e.documentElement,!t)throw Error(y(452));return t;case"head":if(t=e.head,!t)throw Error(y(453));return t;case"body":if(t=e.body,!t)throw Error(y(454));return t;default:throw Error(y(451))}}function Fl(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Wc(t)}var ae=new Map,ff=new Set;function Ni(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var He=Q.d;Q.d={f:Iv,r:Pv,D:th,C:eh,L:ah,m:lh,X:ih,S:nh,M:uh};function Iv(){var t=He.f(),e=$i();return t||e}function Pv(t){var e=yl(t);e!==null&&e.tag===5&&e.type==="form"?ad(e):He.r(t)}var El=typeof document>"u"?null:document;function fm(t,e,a){var l=El;if(l&&typeof e=="string"&&e){var n=Ft(e);n='link[rel="'+t+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),ff.has(n)||(ff.add(n),t={rel:t,crossOrigin:a,href:e},l.querySelector(n)===null&&(e=l.createElement("link"),Et(e,"link",t),gt(e),l.head.appendChild(e)))}}function th(t){He.D(t),fm("dns-prefetch",t,null)}function eh(t,e){He.C(t,e),fm("preconnect",t,e)}function ah(t,e,a){He.L(t,e,a);var l=El;if(l&&t&&e){var n='link[rel="preload"][as="'+Ft(e)+'"]';e==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+Ft(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+Ft(a.imageSizes)+'"]')):n+='[href="'+Ft(t)+'"]';var i=n;switch(e){case"style":i=vl(t);break;case"script":i=zl(t)}ae.has(i)||(t=P({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),ae.set(i,t),l.querySelector(n)!==null||e==="style"&&l.querySelector(Tn(i))||e==="script"&&l.querySelector(Mn(i))||(e=l.createElement("link"),Et(e,"link",t),gt(e),l.head.appendChild(e)))}}function lh(t,e){He.m(t,e);var a=El;if(a&&t){var l=e&&typeof e.as=="string"?e.as:"script",n='link[rel="modulepreload"][as="'+Ft(l)+'"][href="'+Ft(t)+'"]',i=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=zl(t)}if(!ae.has(i)&&(t=P({rel:"modulepreload",href:t},e),ae.set(i,t),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Mn(i)))return}l=a.createElement("link"),Et(l,"link",t),gt(l),a.head.appendChild(l)}}}function nh(t,e,a){He.S(t,e,a);var l=El;if(l&&t){var n=Ia(l).hoistableStyles,i=vl(t);e=e||"default";var u=n.get(i);if(!u){var c={loading:0,preload:null};if(u=l.querySelector(Tn(i)))c.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":e},a),(a=ae.get(i))&&qo(t,a);var o=u=l.createElement("link");gt(o),Et(o,"link",t),o._p=new Promise(function(r,g){o.onload=r,o.onerror=g}),o.addEventListener("load",function(){c.loading|=1}),o.addEventListener("error",function(){c.loading|=2}),c.loading|=4,ai(u,e,l)}u={type:"stylesheet",instance:u,count:1,state:c},n.set(i,u)}}}function ih(t,e){He.X(t,e);var a=El;if(a&&t){var l=Ia(a).hoistableScripts,n=zl(t),i=l.get(n);i||(i=a.querySelector(Mn(n)),i||(t=P({src:t,async:!0},e),(e=ae.get(n))&&Go(t,e),i=a.createElement("script"),gt(i),Et(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function uh(t,e){He.M(t,e);var a=El;if(a&&t){var l=Ia(a).hoistableScripts,n=zl(t),i=l.get(n);i||(i=a.querySelector(Mn(n)),i||(t=P({src:t,async:!0,type:"module"},e),(e=ae.get(n))&&Go(t,e),i=a.createElement("script"),gt(i),Et(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function rf(t,e,a,l){var n=(n=$e.current)?Ni(n):null;if(!n)throw Error(y(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=vl(a.href),a=Ia(n).hoistableStyles,l=a.get(e),l||(l={type:"style",instance:null,count:0,state:null},a.set(e,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=vl(a.href);var i=Ia(n).hoistableStyles,u=i.get(t);if(u||(n=n.ownerDocument||n,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,u),(i=n.querySelector(Tn(t)))&&!i._p&&(u.instance=i,u.state.loading=5),ae.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ae.set(t,a),i||ch(n,t,a,u.state))),e&&l===null)throw Error(y(528,""));return u}if(e&&l!==null)throw Error(y(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=zl(a),a=Ia(n).hoistableScripts,l=a.get(e),l||(l={type:"script",instance:null,count:0,state:null},a.set(e,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(y(444,t))}}function vl(t){return'href="'+Ft(t)+'"'}function Tn(t){return'link[rel="stylesheet"]['+t+"]"}function rm(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function ch(t,e,a,l){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?l.loading=1:(e=t.createElement("link"),l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2}),Et(e,"link",a),gt(e),t.head.appendChild(e))}function zl(t){return'[src="'+Ft(t)+'"]'}function Mn(t){return"script[async]"+t}function df(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var l=t.querySelector('style[data-href~="'+Ft(a.href)+'"]');if(l)return e.instance=l,gt(l),l;var n=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),gt(l),Et(l,"style",n),ai(l,a.precedence,t),e.instance=l;case"stylesheet":n=vl(a.href);var i=t.querySelector(Tn(n));if(i)return e.state.loading|=4,e.instance=i,gt(i),i;l=rm(a),(n=ae.get(n))&&qo(l,n),i=(t.ownerDocument||t).createElement("link"),gt(i);var u=i;return u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),Et(i,"link",l),e.state.loading|=4,ai(i,a.precedence,t),e.instance=i;case"script":return i=zl(a.src),(n=t.querySelector(Mn(i)))?(e.instance=n,gt(n),n):(l=a,(n=ae.get(i))&&(l=P({},a),Go(l,n)),t=t.ownerDocument||t,n=t.createElement("script"),gt(n),Et(n,"link",l),t.head.appendChild(n),e.instance=n);case"void":return null;default:throw Error(y(443,e.type))}else e.type==="stylesheet"&&!(e.state.loading&4)&&(l=e.instance,e.state.loading|=4,ai(l,a.precedence,t));return e.instance}function ai(t,e,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,i=n,u=0;u<l.length;u++){var c=l[u];if(c.dataset.precedence===e)i=c;else if(i!==n)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function qo(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Go(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var li=null;function mf(t,e,a){if(li===null){var l=new Map,n=li=new Map;n.set(a,l)}else n=li,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(t))return l;for(l.set(t,null),a=a.getElementsByTagName(t),n=0;n<a.length;n++){var i=a[n];if(!(i[yn]||i[bt]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(e)||"";u=t+u;var c=l.get(u);c?c.push(i):l.set(u,[i])}}return l}function vf(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function oh(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function dm(t){return!(t.type==="stylesheet"&&!(t.state.loading&3))}function sh(t,e,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&!(a.state.loading&4)){if(a.instance===null){var n=vl(l.href),i=e.querySelector(Tn(n));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Bi.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=i,gt(i);return}i=e.ownerDocument||e,l=rm(l),(n=ae.get(n))&&qo(l,n),i=i.createElement("link"),gt(i);var u=i;u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),Et(i,"link",l),a.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&!(a.state.loading&3)&&(t.count++,a=Bi.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Xu=0;function fh(t,e){return t.stylesheets&&t.count===0&&ni(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var l=setTimeout(function(){if(t.stylesheets&&ni(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&&Xu===0&&(Xu=62500*Vv());var n=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ni(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>Xu?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function Bi(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ni(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var _i=null;function ni(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,_i=new Map,e.forEach(rh,t),_i=null,Bi.call(t))}function rh(t,e){if(!(e.state.loading&4)){var a=_i.get(t);if(a)var l=a.get(null);else{a=new Map,_i.set(t,a);for(var n=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var u=n[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),l=u)}l&&a.set(null,l)}n=e.instance,u=n.getAttribute("data-precedence"),i=a.get(u)||l,i===l&&a.set(null,n),a.set(u,n),this.count++,l=Bi.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),i?i.parentNode.insertBefore(n,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(n,t.firstChild)),e.state.loading|=4}}var rn={$$typeof:Te,Provider:null,Consumer:null,_currentValue:pa,_currentValue2:pa,_threadCount:0};function dh(t,e,a,l,n,i,u,c,o){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fu(0),this.hiddenUpdates=fu(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function mm(t,e,a,l,n,i,u,c,o,r,g,h){return t=new dh(t,e,a,u,o,r,g,h,c),e=1,i===!0&&(e|=24),i=Lt(3,null,null,e),t.current=i,i.stateNode=t,e=oo(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:l,isDehydrated:a,cache:e},ro(i),t}function vm(t){return t?(t=Ja,t):Ja}function hm(t,e,a,l,n,i){n=vm(n),l.context===null?l.context=n:l.pendingContext=n,l=Fe(e),l.payload={element:a},i=i===void 0?null:i,i!==null&&(l.callback=i),a=Ie(t,l,e),a!==null&&(Bt(a,t,e),Ql(a,t,e))}function hf(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Lo(t,e){hf(t,e),(t=t.alternate)&&hf(t,e)}function gm(t){if(t.tag===13||t.tag===31){var e=Na(t,67108864);e!==null&&Bt(e,t,67108864),Lo(t,67108864)}}function gf(t){if(t.tag===13||t.tag===31){var e=Qt();e=Jc(e);var a=Na(t,e);a!==null&&Bt(a,t,e),Lo(t,e)}}var Ci=!0;function mh(t,e,a,l){var n=w.T;w.T=null;var i=Q.p;try{Q.p=2,Ro(t,e,a,l)}finally{Q.p=i,w.T=n}}function vh(t,e,a,l){var n=w.T;w.T=null;var i=Q.p;try{Q.p=8,Ro(t,e,a,l)}finally{Q.p=i,w.T=n}}function Ro(t,e,a,l){if(Ci){var n=Lc(l);if(n===null)Ru(t,e,l,Ui,a),pf(t,l);else if(gh(n,t,e,a,l))l.stopPropagation();else if(pf(t,l),e&4&&-1<hh.indexOf(t)){for(;n!==null;){var i=yl(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=va(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var o=1<<31-jt(u);c.entanglements[1]|=o,u&=~o}he(i),!(j&6)&&(zi=Yt()+500,zn(0))}}break;case 31:case 13:c=Na(i,2),c!==null&&Bt(c,i,2),$i(),Lo(i,2)}if(i=Lc(l),i===null&&Ru(t,e,l,Ui,a),i===n)break;n=i}n!==null&&l.stopPropagation()}else Ru(t,e,l,null,a)}}function Lc(t){return t=Ic(t),Yo(t)}var Ui=null;function Yo(t){if(Ui=null,t=ja(t),t!==null){var e=vn(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=qf(e),t!==null)return t;t=null}else if(a===31){if(t=Gf(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Ui=t,null}function pm(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(t0()){case Xf:return 2;case jf:return 8;case si:case e0:return 32;case Qf:return 268435456;default:return 32}default:return 32}}var Rc=!1,ea=null,aa=null,la=null,dn=new Map,mn=new Map,Qe=[],hh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function pf(t,e){switch(t){case"focusin":case"focusout":ea=null;break;case"dragenter":case"dragleave":aa=null;break;case"mouseover":case"mouseout":la=null;break;case"pointerover":case"pointerout":dn.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":mn.delete(e.pointerId)}}function Bl(t,e,a,l,n,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:a,eventSystemFlags:l,nativeEvent:i,targetContainers:[n]},e!==null&&(e=yl(e),e!==null&&gm(e)),t):(t.eventSystemFlags|=l,e=t.targetContainers,n!==null&&e.indexOf(n)===-1&&e.push(n),t)}function gh(t,e,a,l,n){switch(e){case"focusin":return ea=Bl(ea,t,e,a,l,n),!0;case"dragenter":return aa=Bl(aa,t,e,a,l,n),!0;case"mouseover":return la=Bl(la,t,e,a,l,n),!0;case"pointerover":var i=n.pointerId;return dn.set(i,Bl(dn.get(i)||null,t,e,a,l,n)),!0;case"gotpointercapture":return i=n.pointerId,mn.set(i,Bl(mn.get(i)||null,t,e,a,l,n)),!0}return!1}function ym(t){var e=ja(t.target);if(e!==null){var a=vn(e);if(a!==null){if(e=a.tag,e===13){if(e=qf(a),e!==null){t.blockedOn=e,ts(t.priority,function(){gf(a)});return}}else if(e===31){if(e=Gf(a),e!==null){t.blockedOn=e,ts(t.priority,function(){gf(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ii(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=Lc(t.nativeEvent);if(a===null){a=t.nativeEvent;var l=new a.constructor(a.type,a);lc=l,a.target.dispatchEvent(l),lc=null}else return e=yl(a),e!==null&&gm(e),t.blockedOn=a,!1;e.shift()}return!0}function yf(t,e,a){ii(t)&&a.delete(e)}function ph(){Rc=!1,ea!==null&&ii(ea)&&(ea=null),aa!==null&&ii(aa)&&(aa=null),la!==null&&ii(la)&&(la=null),dn.forEach(yf),mn.forEach(yf)}function jn(t,e){t.blockedOn===e&&(t.blockedOn=null,Rc||(Rc=!0,vt.unstable_scheduleCallback(vt.unstable_NormalPriority,ph)))}var Qn=null;function bf(t){Qn!==t&&(Qn=t,vt.unstable_scheduleCallback(vt.unstable_NormalPriority,function(){Qn===t&&(Qn=null);for(var e=0;e<t.length;e+=3){var a=t[e],l=t[e+1],n=t[e+2];if(typeof l!="function"){if(Yo(l||a)===null)continue;break}var i=yl(a);i!==null&&(t.splice(e,3),e-=3,bc(i,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function hl(t){function e(o){return jn(o,t)}ea!==null&&jn(ea,t),aa!==null&&jn(aa,t),la!==null&&jn(la,t),dn.forEach(e),mn.forEach(e);for(var a=0;a<Qe.length;a++){var l=Qe[a];l.blockedOn===t&&(l.blockedOn=null)}for(;0<Qe.length&&(a=Qe[0],a.blockedOn===null);)ym(a),a.blockedOn===null&&Qe.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],i=a[l+1],u=n[_t]||null;if(typeof i=="function")u||bf(a);else if(u){var c=null;if(i&&i.hasAttribute("formAction")){if(n=i,u=i[_t]||null)c=u.formAction;else if(Yo(n)!==null)continue}else c=u.action;typeof c=="function"?a[l+1]=c:(a.splice(l,3),l-=3),bf(a)}}}function bm(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return n=u})},focusReset:"manual",scroll:"manual"})}function e(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),n!==null&&(n(),n=null)}}}function Xo(t){this._internalRoot=t}Ii.prototype.render=Xo.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(y(409));var a=e.current,l=Qt();hm(a,l,t,e,null,null)};Ii.prototype.unmount=Xo.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;hm(t.current,2,null,t,null,null),$i(),e[pl]=null}};function Ii(t){this._internalRoot=t}Ii.prototype.unstable_scheduleHydration=function(t){if(t){var e=Jf();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Qe.length&&e!==0&&e<Qe[a].priority;a++);Qe.splice(a,0,t),a===0&&ym(t)}};var xf=Uf.version;if(xf!=="19.2.7")throw Error(y(527,xf,"19.2.7"));Q.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(y(188)):(t=Object.keys(t).join(","),Error(y(268,t)));return t=Km(e),t=t!==null?Lf(t):null,t=t===null?null:t.stateNode,t};var yh={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:w,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vn=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vn.isDisabled&&Vn.supportsFiber)try{hn=Vn.inject(yh),Xt=Vn}catch{}}Hi.createRoot=function(t,e){if(!Hf(t))throw Error(y(299));var a=!1,l="",n=fd,i=rd,u=dd;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(n=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(u=e.onRecoverableError)),e=mm(t,1,!1,null,null,a,l,null,n,i,u,bm),t[pl]=e.current,Ho(t),new Xo(e)};Hi.hydrateRoot=function(t,e,a){if(!Hf(t))throw Error(y(299));var l=!1,n="",i=fd,u=rd,c=dd,o=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError),a.formState!==void 0&&(o=a.formState)),e=mm(t,1,!0,e,a??null,l,n,o,i,u,c,bm),e.context=vm(null),a=e.current,l=Qt(),l=Jc(l),n=Fe(l),n.callback=null,Ie(a,n,l),a=l,e.current.lanes=a,pn(e,a),he(e),t[pl]=e.current,Ho(t),new Ii(e)};Hi.version="19.2.7";function xm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xm)}catch(t){console.error(t)}}xm(),Of.exports=Hi;var bh=Of.exports;const Sm=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>Fahad & Nimra Dewan — Our Nikkah</title>
<meta name="description" content="Together with our families, we joyfully invite you to celebrate our Nikkah — Friday 15 January 2027, Emerald Gardens, Lahore.">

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
  html{scroll-behavior:smooth; scroll-padding-top:80px;}
  body{
    margin:0;
    background:var(--ivory);
    color:var(--ink);
    font-family:'Jost', sans-serif;
    font-weight:300;
    overflow-x:hidden;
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
  body.loader-locked{ overflow:hidden; }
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
    position:relative; min-height:100svh; display:flex; align-items:center; justify-content:center;
    overflow:hidden; padding:calc(var(--nav-h) + 60px) 20px 60px;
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

  @media(max-width:380px){
    .info-pill{ padding:10px 14px; }
    .cd-cell{ width:64px; }
    .cd-num{ font-size:1.5rem; }
  }
</style>
</head>
<body>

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
  <p class="loader-line">Together with our families, we invite you to celebrate our Nikkah.</p>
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
      15 Jan 2027 · Emerald Gardens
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
    <b>15 Jan 2027</b>
  </a>
  <a class="mb-item" href="#venue">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-8-4.5-8-11a5 5 0 019-3 5 5 0 019 3c0 6.5-8 11-8 11z"/></svg>
    <b>Emerald Gardens</b>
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
    <h1 class="couple-names" id="heroNames"></h1>
    <p class="hero-guest" id="heroGuest" hidden><span class="hi">Dear</span><b class="gn"></b></p>
    <p class="hero-sub">Joyfully invite you to their Nikkah Ceremony</p>

    <div class="info-strip">
      <div class="info-pill">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>
        <div class="txt"><div class="lbl">Date</div><div class="val">Fri, 15 Jan 2027</div></div>
      </div>
      <div class="info-pill">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
        <div class="txt"><div class="lbl">Time</div><div class="val">5:00 PM</div></div>
      </div>
      <div class="info-pill">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-8-4.5-8-11a5 5 0 019-3 5 5 0 019 3c0 6.5-8 11-8 11z"/></svg>
        <div class="txt"><div class="lbl">Venue</div><div class="val">Emerald Gardens, Lahore</div></div>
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
          <p class="invite-quote">"We request the honour of your presence as we begin a new chapter in our lives through the sacred bond of Nikkah."</p>
          <h3 class="invite-names serif">Fahad Gul <span style="color:var(--gold);font-style:italic;">&amp;</span> Nimra Dewan</h3>
          <div class="invite-divider"></div>
          <div class="invite-meta">
            <div class="row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg><b>Friday, 15 January 2027</b></div>
            <div class="row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg><b>5:00 PM Nikkah</b> · 8:00 PM Walima Dinner</div>
            <div class="row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-8-4.5-8-11a5 5 0 019-3 5 5 0 019 3c0 6.5-8 11-8 11z"/></svg><b>Emerald Gardens Banquet Hall</b>, Lahore</div>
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
        <p class="ev-value">Fri, 15 Jan 2027</p>
        <p class="ev-value">5:00 PM · Main Hall</p>
        <p class="ev-line">Emerald Gardens, Lahore</p>
      </div>
      <div class="ev-card reveal" data-r>
        <div class="ev-icon-wrap"><svg class="ev-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 20h16M6 20V10l6-6 6 6v10M9 20v-6h6v6"/></svg></div>
        <h3 class="ev-title">Walima / Dinner</h3>
        <p class="ev-value">Fri, 15 Jan 2027</p>
        <p class="ev-value">8:00 PM · Garden Lawn</p>
        <p class="ev-line">Emerald Gardens, Lahore</p>
      </div>
      <!-- <div class="ev-card reveal" data-r>
        <div class="ev-icon-wrap"><svg class="ev-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16v4l-6 6v6l-4 2v-8L4 8V4z"/></svg></div>
        <h3 class="ev-title">Dress Code</h3>
        <p class="ev-value">Traditional / Formal</p>
        <p class="ev-line">Emerald &amp; Gold tones welcomed</p>
      </div> -->
      <div class="ev-card reveal" data-r>
        <div class="ev-icon-wrap"><svg class="ev-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014 2h3a2 2 0 012 1.7c.1 1 .3 2 .7 3a2 2 0 01-.4 2.1L8.1 10a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.4c1 .4 2 .6 3 .7a2 2 0 011.7 2z"/></svg></div>
        <h3 class="ev-title">Contact</h3>
        <p class="ev-value">+92 300 1234567</p>
        <p class="ev-line">Uncle Bilal (Groom's side)</p>
        <p class="ev-value">+92 300 7654321</p>
        <p class="ev-line">Aunty Nadia (Bride's side)</p>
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
        <h3 class="serif" style="margin-top:0;">Emerald Gardens Banquet Hall</h3>
        <p style="color:var(--ink-soft);line-height:1.7;">123 Gulberg Boulevard, Gulberg III, Lahore, Punjab, Pakistan</p>
        <p class="cormorant" style="font-style:italic;color:var(--gold);margin-top:18px;">Tap to Navigate</p>
        <a class="btn-line" id="directionsBtn" href="https://www.google.com/maps/search/?api=1&query=Gulberg+III+Lahore+Pakistan" target="_blank" rel="noopener">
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
        <iframe loading="lazy" title="Venue map" src="https://www.google.com/maps?q=Gulberg%20III%2C%20Lahore%2C%20Pakistan&output=embed"></iframe>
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
  <p class="footer-meta">Friday, 15 January 2027 · Emerald Gardens, Lahore, Pakistan</p>
  <p class="footer-meta">Groom's Family: +92 300 1234567 · Bride's Family: +92 300 7654321</p>
  <div class="social-row">
    <a href="#" aria-label="Instagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>
    <a href="#" aria-label="WhatsApp"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 11.5a8.5 8.5 0 01-12.4 7.6L3 20l1-5.4A8.5 8.5 0 1121 11.5z"/></svg></a>
    <a href="#" aria-label="Facebook"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 8h2V5h-2a4 4 0 00-4 4v2H9v3h2v6h3v-6h2.2l.8-3H14V9a1 1 0 011-1z"/></svg></a>
  </div>
  <div class="footer-rule"></div>
  <p class="footer-copy">MADE WITH LOVE &amp; DUA · Fahad &amp; Nimra Dewan · 2027</p>
</footer>

<!-- ===================== FLOATING CONTROLS ===================== -->
<div class="fab-col">
  <button class="fab" id="musicToggle" title="Toggle music" aria-label="Toggle background music">
    <svg id="musicIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
  </button>
  <button class="fab" id="shareBtn" title="Share invitation" aria-label="Share invitation">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 3.9M15.4 6.6l-6.8 3.9"/></svg>
  </button>
  <button class="fab" id="themeToggle" title="Toggle dark mode" aria-label="Toggle dark mode">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z"/></svg>
  </button>
</div>

<script>
(function(){
  "use strict";

  const CONFIG = {
    groom: "Fahad Gul",
    bride: "Nimra Dewan",
    eventDate: "2027-01-15T17:00:00",
    venueName: "Emerald Gardens Banquet Hall",
    venueAddress: "123 Gulberg Boulevard, Gulberg III, Lahore, Punjab, Pakistan"
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none)").matches;

  /* ============ LOADER ============ */
  window.addEventListener("load", () => {
    document.body.classList.add("loader-locked");
    document.getElementById("openCard").addEventListener("click", () => {
      document.getElementById("loader").classList.add("hide");
      document.body.classList.remove("loader-locked");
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
    bar.textContent = \`Dear \${guestName}, you are cordially invited to our Nikkah Ceremony.\`;
    setTimeout(()=> bar.classList.add("show"), 2700);
    setTimeout(()=> bar.classList.remove("show"), 8200);

    const loaderGuest = document.getElementById("loaderGuest");
    if(loaderGuest){
      loaderGuest.textContent = \`Dear \${guestName}\`;
      loaderGuest.hidden = false;
    }
    const heroGuest = document.getElementById("heroGuest");
    if(heroGuest){
      heroGuest.querySelector(".gn").textContent = guestName;
      heroGuest.hidden = false;
    }
    const heroSub = document.querySelector(".hero-sub");
    if(heroSub) heroSub.textContent = "You are cordially invited to their Nikkah Ceremony";
    const inviteQuote = document.querySelector(".invite-quote");
    if(inviteQuote) inviteQuote.innerHTML = \`"Dear \${guestName}, we request the honour of your presence as we begin a new chapter in our lives through the sacred bond of Nikkah."\`;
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
`,ju=Sm.match(/<style>([\s\S]*?)<\/style>/),Qu=Sm.match(/<body[^>]*>([\s\S]*?)<script>/);function xh(){const t={groom:"Fahad Gul",bride:"Nimra Dewan",eventDate:"2027-01-15T17:00:00",venueAddress:"123 Gulberg Boulevard, Gulberg III, Lahore, Punjab, Pakistan"};function e(b){try{return decodeURIComponent(b)}catch{return b}}function a(b){return e(b).trim().split(/[-_\s]+/).filter(Boolean).map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join(" ")}function l(){const b=new URLSearchParams(window.location.search),x=b.get("name")||b.get("guest");if(x)return a(x);const T=window.location.pathname.replace(/\/+$/,"").split("/").pop()||"";return!T||T==="index"||/\.html?$/i.test(T)?null:a(T)}const n=[],i=(b,x,T,U)=>{b&&(b.addEventListener(x,T,U),n.push(()=>b.removeEventListener(x,T,U)))},u=(b,x)=>{const T=window.setInterval(b,x);return n.push(()=>window.clearInterval(T)),T},c=(b,x)=>{const T=window.setTimeout(b,x);return n.push(()=>window.clearTimeout(T)),T},o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=window.matchMedia("(hover: none)").matches;document.body.classList.add("loader-locked"),i(document.getElementById("openCard"),"click",()=>{var b;(b=document.getElementById("loader"))==null||b.classList.add("hide"),document.body.classList.remove("loader-locked"),Zo()});const g=document.getElementById("scrollbar"),h=document.getElementById("mainNav");function d(){const b=document.documentElement,x=b.scrollHeight-b.clientHeight,T=x>0?b.scrollTop/x*100:0;g&&(g.style.width=`${T}%`),h==null||h.classList.toggle("scrolled",b.scrollTop>60)}i(document,"scroll",d,{passive:!0}),d();const v=document.getElementById("burgerBtn"),S=document.getElementById("mobileMenu");i(v,"click",()=>S==null?void 0:S.classList.toggle("open")),S==null||S.querySelectorAll("a").forEach(b=>{i(b,"click",()=>S.classList.remove("open"))});const A=document.querySelectorAll("[data-nav]"),X=["story","invitation","details","venue","gallery","rsvp"].map(b=>document.getElementById(b)).filter(Boolean),f=new IntersectionObserver(b=>{b.forEach(x=>{x.isIntersecting&&A.forEach(T=>T.classList.toggle("active",T.getAttribute("href")===`#${x.target.id}`))})},{rootMargin:"-45% 0px -45% 0px"});X.forEach(b=>f.observe(b)),n.push(()=>f.disconnect()),document.body.classList.add("has-mobilebar");function s(){const b=window.matchMedia("(min-width:920px)").matches;document.body.classList.toggle("has-mobilebar",!b)}s(),i(window,"resize",s);const m=document.querySelectorAll("[data-r]"),p=new IntersectionObserver(b=>{b.forEach(x=>{x.isIntersecting&&(x.target.classList.add("in"),p.unobserve(x.target))})},{threshold:.15});m.forEach(b=>p.observe(b)),n.push(()=>p.disconnect());const M=document.getElementById("heroNames");function N(b,x){let T="",U=x;for(const et of b)T+=`<span class="char" style="animation-delay:${U}s">${et===" "?"&nbsp;":et}</span>`,U+=.035;return{html:T,next:U}}if(M){const b=N(t.groom,.1),x=N(t.bride,b.next+.35);M.innerHTML=`${b.html}<span class="amp cormorant">&amp;</span>${x.html}`}const E=l();if(E){const b=document.getElementById("greetingBar");b&&(b.textContent=`Dear ${E}, you are cordially invited to our Nikkah Ceremony.`,c(()=>b.classList.add("show"),2700),c(()=>b.classList.remove("show"),8200));const x=document.getElementById("loaderGuest");x&&(x.textContent=`Dear ${E}`,x.hidden=!1);const T=document.getElementById("heroGuest");T&&(T.querySelector(".gn").textContent=E,T.hidden=!1);const U=document.querySelector(".hero-sub");U&&(U.textContent="You are cordially invited to their Nikkah Ceremony");const et=document.querySelector(".invite-quote");et&&(et.innerHTML=`"Dear ${E}, we request the honour of your presence as we begin a new chapter in our lives through the sacred bond of Nikkah."`)}const O=new Date(t.eventDate).getTime();function B(b,x){b&&(b.innerHTML="",["Days","Hours","Minutes","Seconds"].forEach(T=>{const U=document.createElement("div");U.className=x?"cd-cell-lg":"cd-cell",U.innerHTML=`<div class="cd-inner"><div class="${x?"cd-num-lg":"cd-num"}" data-unit="${T}">00</div><div class="cd-label">${T}</div></div>`,b.appendChild(U)}))}const q=document.getElementById("cd-hero"),zt=document.getElementById("cd-main");B(q,!1),B(zt,!0);function le(){let b=Math.max(0,O-Date.now());const x=Math.floor(b/864e5),T=Math.floor(b%864e5/36e5),U=Math.floor(b%36e5/6e4),et=Math.floor(b%6e4/1e3),se={Days:x,Hours:T,Minutes:U,Seconds:et};[q,zt].forEach(ne=>{ne==null||ne.querySelectorAll("[data-unit]").forEach(ut=>{const ra=ut.dataset.unit,kt=String(se[ra]).padStart(2,"0");ut.textContent!==kt&&(ut.textContent=kt,o||(ut.classList.remove("flip"),ut.offsetWidth,ut.classList.add("flip")))})})}if(le(),u(le,1e3),i(document.getElementById("openInvite"),"click",()=>{var b;(b=document.getElementById("story"))==null||b.scrollIntoView({behavior:"smooth"})}),!r&&!o){let b=function(){et+=(T-et)*.12,se+=(U-se)*.12,x&&(x.style.transform=`translate(${et}px, ${se}px) translate(-50%,-50%)`),ne=requestAnimationFrame(b)};document.querySelectorAll(".magnetic").forEach(ut=>{i(ut,"mousemove",ra=>{const kt=ut.getBoundingClientRect(),lu=ra.clientX-kt.left-kt.width/2,nu=ra.clientY-kt.top-kt.height/2;ut.style.transform=`translate(${lu*.18}px, ${nu*.35}px)`}),i(ut,"mouseleave",()=>{ut.style.transform="translate(0,0)"})});const x=document.getElementById("cursorGlow");let T=0,U=0,et=0,se=0,ne=0;i(window,"mousemove",ut=>{T=ut.clientX,U=ut.clientY,x&&(x.style.opacity="1")}),i(document.querySelector(".hero"),"mouseleave",()=>{x&&(x.style.opacity="0")}),b(),n.push(()=>cancelAnimationFrame(ne)),document.querySelectorAll(".g-item, .ev-card, .t-card").forEach(ut=>{i(ut,"mousemove",ra=>{const kt=ut.getBoundingClientRect(),lu=(ra.clientX-kt.left)/kt.width-.5,nu=(ra.clientY-kt.top)/kt.height-.5;ut.style.transform=`perspective(700px) rotateX(${nu*-6}deg) rotateY(${lu*6}deg) translateY(-4px)`}),i(ut,"mouseleave",()=>{ut.style.transform=""})})}const ge=document.getElementById("petals"),Ut=ge==null?void 0:ge.getContext("2d");let fa=0,z=0,H=[],C=0;function tt(){ge&&(fa=ge.width=window.innerWidth,z=ge.height=window.innerHeight)}tt(),i(window,"resize",tt);function it(){return{x:Math.random()*fa,y:-20-Math.random()*200,r:5+Math.random()*6,speed:.4+Math.random()*.8,drift:Math.random()*1-.5,rot:Math.random()*Math.PI,rotSpeed:(Math.random()-.5)*.02,opacity:.35+Math.random()*.4}}if(Ut&&!o){let b=function(){Ut.clearRect(0,0,fa,z),H.forEach(x=>{x.y+=x.speed,x.x+=x.drift,x.rot+=x.rotSpeed,x.y>z+20&&Object.assign(x,it(),{y:-20}),Ut.save(),Ut.translate(x.x,x.y),Ut.rotate(x.rot),Ut.globalAlpha=x.opacity,Ut.fillStyle="#D4AF37",Ut.beginPath(),Ut.ellipse(0,0,x.r,x.r*.6,0,0,Math.PI*2),Ut.fill(),Ut.restore()}),C=requestAnimationFrame(b)};for(let x=0;x<24;x++)H.push(it());b(),n.push(()=>cancelAnimationFrame(C))}const _a=[{cat:"engagement",label:"Engagement",h:220},{cat:"engagement",label:"Ring Exchange",h:280},{cat:"family",label:"Family Gathering",h:250},{cat:"family",label:"Blessings",h:200},{cat:"prewedding",label:"Pre-Wedding",h:300},{cat:"prewedding",label:"Golden Hour",h:230},{cat:"memories",label:"Laughter",h:210},{cat:"memories",label:"Together",h:260},{cat:"engagement",label:"The Proposal",h:240},{cat:"memories",label:"Tea & Talks",h:220}],qe=document.getElementById("masonry"),Ht=document.getElementById("lightbox"),oe=document.getElementById("lbContent");function Ca(b){oe&&(oe.innerHTML=`<span style="font-size:.85rem;letter-spacing:1px;opacity:.8;">${b}</span>`),Ht==null||Ht.classList.add("open")}function jo(b){qe&&(qe.innerHTML="",_a.filter(x=>b==="all"||x.cat===b).forEach(x=>{const T=document.createElement("div");T.className="g-item reveal",T.dataset.r="",T.innerHTML=`
          <div class="g-ph" style="height:${x.h}px;">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 21v-7a2 2 0 012-2h12a2 2 0 012 2v7M4 21h16M9 12V4a1 1 0 011-1h4a1 1 0 011 1v8"/></svg>
            <span style="font-size:.7rem;letter-spacing:1px;opacity:.75;">${x.label}</span>
          </div>
          <div class="g-overlay">${x.label}</div>`,i(T,"click",()=>Ca(x.label)),qe.appendChild(T),p.observe(T),requestAnimationFrame(()=>T.classList.add("in")),!r&&!o&&(i(T,"mousemove",U=>{const et=T.getBoundingClientRect(),se=(U.clientX-et.left)/et.width-.5,ne=(U.clientY-et.top)/et.height-.5;T.style.transform=`perspective(700px) rotateX(${ne*-6}deg) rotateY(${se*6}deg)`}),i(T,"mouseleave",()=>{T.style.transform=""}))}))}jo("all"),document.querySelectorAll(".g-filter").forEach(b=>{i(b,"click",()=>{document.querySelectorAll(".g-filter").forEach(x=>x.classList.remove("active")),b.classList.add("active"),jo(b.dataset.f)})}),i(document.getElementById("lbClose"),"click",()=>Ht==null?void 0:Ht.classList.remove("open")),i(Ht,"click",b=>{b.target===Ht&&Ht.classList.remove("open")});const Pi=document.getElementById("wishGrid");let Qo=[{name:"Uncle Bilal",msg:"May Allah bless this union with love, mercy and endless barakah. Congratulations to you both!"},{name:"Zainab",msg:"So happy for you two! Wishing you a lifetime of laughter and tranquility, insha'Allah."}];function Vo(){Pi&&(Pi.innerHTML="",Qo.forEach(b=>{const x=document.createElement("div");x.className="wish-card reveal",x.dataset.r="",x.innerHTML=`<div class="wish-name">${b.name}</div><div class="wish-msg">${b.msg}</div>`,Pi.appendChild(x),p.observe(x),requestAnimationFrame(()=>x.classList.add("in"))}))}Vo(),i(document.getElementById("wishForm"),"submit",b=>{var U,et;b.preventDefault();const x=(U=document.getElementById("wishName"))==null?void 0:U.value.trim(),T=(et=document.getElementById("wishMsg"))==null?void 0:et.value.trim();!x||!T||(Qo.unshift({name:x,msg:T}),Vo(),b.target.reset())});function Em(){const b=["#D4AF37","#0F5132","#F7E7CE"];for(let x=0;x<60;x++){const T=document.createElement("div"),U=6+Math.random()*6;T.style.cssText=`position:fixed;top:-20px;left:${Math.random()*100}vw;width:${U}px;height:${U}px;background:${b[Math.floor(Math.random()*b.length)]};z-index:9998;border-radius:${Math.random()>.5?"50%":"2px"};pointer-events:none;`,document.body.appendChild(T);const et=T.animate([{transform:"translateY(0) rotate(0deg)",opacity:1},{transform:`translateY(${window.innerHeight+40}px) rotate(${360+Math.random()*360}deg)`,opacity:0}],{duration:2600+Math.random()*1600,easing:"cubic-bezier(.2,.6,.4,1)"});et.onfinish=()=>T.remove()}}const An=document.getElementById("rsvpForm");i(An,"submit",b=>{b.preventDefault(),b.target.style.display="none";const x=document.getElementById("rsvp-success");x&&(x.style.display="block"),Em()}),i(document.getElementById("declineBtn"),"click",()=>{const b=document.getElementById("attendSelect");b&&(b.value="no"),An==null||An.requestSubmit()});const tu=[{text:"And among His signs is that He created for you mates from among yourselves, that you may find tranquility in them, and He placed between you affection and mercy.",src:"Qur'an 30:21"},{text:"The best of you are those who are best to their wives, and I am the best among you to my wives.",src:"Prophet Muhammad ﷺ"},{text:"They are a garment for you and you are a garment for them.",src:"Qur'an 2:187"}],Tl=document.getElementById("quoteWrap");let Ua=0;if(Tl){Tl.innerHTML="",tu.forEach((x,T)=>{const U=document.createElement("div");U.className=`quote-item${T===0?" active":""}`,U.innerHTML=`<p class="quote-text">"${x.text}"</p><p class="quote-src">${x.src}</p>`,Tl.appendChild(U)});const b=document.createElement("div");b.className="quote-dots",tu.forEach((x,T)=>{const U=document.createElement("span");U.className=`qd${T===0?" active":""}`,b.appendChild(U)}),Tl.parentElement.appendChild(b),n.push(()=>b.remove()),u(()=>{var U,et,se,ne;const x=Tl.querySelectorAll(".quote-item"),T=b.querySelectorAll(".qd");(U=x[Ua])==null||U.classList.remove("active"),(et=T[Ua])==null||et.classList.remove("active"),Ua=(Ua+1)%tu.length,(se=x[Ua])==null||se.classList.add("active"),(ne=T[Ua])==null||ne.classList.add("active")},5500)}i(document.getElementById("calendarBtn"),"click",()=>{const b=["BEGIN:VCALENDAR","VERSION:2.0","BEGIN:VEVENT",`SUMMARY:${t.groom} & ${t.bride} - Nikkah Ceremony`,"DTSTART:20270115T170000","DTEND:20270115T230000",`LOCATION:${t.venueAddress}`,"DESCRIPTION:Together with our families, we invite you to celebrate our Nikkah.","END:VEVENT","END:VCALENDAR"].join(`
`),x=new Blob([b],{type:"text/calendar"}),T=URL.createObjectURL(x),U=document.createElement("a");U.href=T,U.download="Nikkah-Ceremony.ics",U.click(),URL.revokeObjectURL(T)}),i(document.getElementById("shareBtn"),"click",async()=>{const b={title:`${t.groom} & ${t.bride}'s Nikkah`,text:"Together with our families, we invite you to celebrate our Nikkah.",url:window.location.href};try{navigator.share?await navigator.share(b):(await navigator.clipboard.writeText(b.url),alert("Invitation link copied to clipboard!"))}catch{}});let wn=!1;const eu=document.getElementById("musicToggle"),On=new Audio("/audio.mp3");On.loop=!0,On.preload="auto";function au(b){eu&&(eu.style.opacity=b?"1":".7")}async function Zo(){try{return await On.play(),wn=!0,au(!0),!0}catch{return wn=!1,au(!1),!1}}function zm(){On.pause(),wn=!1,au(!1)}return i(eu,"click",()=>{wn?zm():Zo()}),i(document.getElementById("themeToggle"),"click",()=>{const b=document.documentElement;b.dataset.theme=b.dataset.theme==="dark"?"light":"dark"}),()=>{n.reverse().forEach(b=>b()),document.body.classList.remove("has-mobilebar")}}function Sh(){const t=Il.useMemo(()=>({css:(ju==null?void 0:ju[1])??"",body:(Qu==null?void 0:Qu[1])??""}),[]);return Il.useEffect(()=>(document.title="Fahad & Nimra - Our Nikkah",xh()),[]),_l.createElement(_l.Fragment,null,_l.createElement("style",{dangerouslySetInnerHTML:{__html:t.css}}),_l.createElement("div",{dangerouslySetInnerHTML:{__html:t.body}}))}bh.createRoot(document.getElementById("root")).render(_l.createElement(Sh,null));
