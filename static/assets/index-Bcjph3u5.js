(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))a(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&a(d)}).observe(document,{childList:!0,subtree:!0});function n(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(l){if(l.ep)return;l.ep=!0;const c=n(l);fetch(l.href,c)}})();function zT(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Fp={exports:{}},tc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var py;function BT(){if(py)return tc;py=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function n(a,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:s,type:a,key:d,ref:l!==void 0?l:null,props:c}}return tc.Fragment=e,tc.jsx=n,tc.jsxs=n,tc}var my;function FT(){return my||(my=1,Fp.exports=BT()),Fp.exports}var E=FT(),Hp={exports:{}},ft={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gy;function HT(){if(gy)return ft;gy=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),S=Symbol.iterator;function M(C){return C===null||typeof C!="object"?null:(C=S&&C[S]||C["@@iterator"],typeof C=="function"?C:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,y={};function I(C,Y,ve){this.props=C,this.context=Y,this.refs=y,this.updater=ve||A}I.prototype.isReactComponent={},I.prototype.setState=function(C,Y){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,Y,"setState")},I.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function P(){}P.prototype=I.prototype;function U(C,Y,ve){this.props=C,this.context=Y,this.refs=y,this.updater=ve||A}var Z=U.prototype=new P;Z.constructor=U,b(Z,I.prototype),Z.isPureReactComponent=!0;var F=Array.isArray;function B(){}var W={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function N(C,Y,ve){var pe=ve.ref;return{$$typeof:s,type:C,key:Y,ref:pe!==void 0?pe:null,props:ve}}function G(C,Y){return N(C.type,Y,C.props)}function fe(C){return typeof C=="object"&&C!==null&&C.$$typeof===s}function oe(C){var Y={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(ve){return Y[ve]})}var ce=/\/+/g;function he(C,Y){return typeof C=="object"&&C!==null&&C.key!=null?oe(""+C.key):Y.toString(36)}function K(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(B,B):(C.status="pending",C.then(function(Y){C.status==="pending"&&(C.status="fulfilled",C.value=Y)},function(Y){C.status==="pending"&&(C.status="rejected",C.reason=Y)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function k(C,Y,ve,pe,De){var Ue=typeof C;(Ue==="undefined"||Ue==="boolean")&&(C=null);var He=!1;if(C===null)He=!0;else switch(Ue){case"bigint":case"string":case"number":He=!0;break;case"object":switch(C.$$typeof){case s:case e:He=!0;break;case g:return He=C._init,k(He(C._payload),Y,ve,pe,De)}}if(He)return De=De(C),He=pe===""?"."+he(C,0):pe,F(De)?(ve="",He!=null&&(ve=He.replace(ce,"$&/")+"/"),k(De,Y,ve,"",function(St){return St})):De!=null&&(fe(De)&&(De=G(De,ve+(De.key==null||C&&C.key===De.key?"":(""+De.key).replace(ce,"$&/")+"/")+He)),Y.push(De)),1;He=0;var Ce=pe===""?".":pe+":";if(F(C))for(var Le=0;Le<C.length;Le++)pe=C[Le],Ue=Ce+he(pe,Le),He+=k(pe,Y,ve,Ue,De);else if(Le=M(C),typeof Le=="function")for(C=Le.call(C),Le=0;!(pe=C.next()).done;)pe=pe.value,Ue=Ce+he(pe,Le++),He+=k(pe,Y,ve,Ue,De);else if(Ue==="object"){if(typeof C.then=="function")return k(K(C),Y,ve,pe,De);throw Y=String(C),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return He}function H(C,Y,ve){if(C==null)return C;var pe=[],De=0;return k(C,pe,"","",function(Ue){return Y.call(ve,Ue,De++)}),pe}function de(C){if(C._status===-1){var Y=C._result,ve=Y();ve.then(function(pe){(C._status===0||C._status===-1)&&(C._status=1,C._result=pe,ve.status===void 0&&(ve.status="fulfilled",ve.value=pe))},function(pe){(C._status===0||C._status===-1)&&(C._status=2,C._result=pe,ve.status===void 0&&(ve.status="rejected",ve.reason=pe))}),C._status===-1&&(C._status=0,C._result=ve)}if(C._status===1)return C._result.default;throw C._result}var Se=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)};function Ne(C){var Y=W.T,ve={};ve.types=Y!==null?Y.types:null,W.T=ve;try{var pe=C(),De=W.S;De!==null&&De(ve,pe),typeof pe=="object"&&pe!==null&&typeof pe.then=="function"&&pe.then(B,Se)}catch(Ue){Se(Ue)}finally{Y!==null&&ve.types!==null&&(Y.types=ve.types),W.T=Y}}function Be(C){var Y=W.T;if(Y!==null){var ve=Y.types;ve===null?Y.types=[C]:ve.indexOf(C)===-1&&ve.push(C)}else Ne(Be.bind(null,C))}var Je={map:H,forEach:function(C,Y,ve){H(C,function(){Y.apply(this,arguments)},ve)},count:function(C){var Y=0;return H(C,function(){Y++}),Y},toArray:function(C){return H(C,function(Y){return Y})||[]},only:function(C){if(!fe(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return ft.Activity=_,ft.Children=Je,ft.Component=I,ft.Fragment=n,ft.Profiler=l,ft.PureComponent=U,ft.StrictMode=a,ft.Suspense=p,ft.ViewTransition=v,ft.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=W,ft.__COMPILER_RUNTIME={__proto__:null,c:function(C){return W.H.useMemoCache(C)}},ft.addTransitionType=Be,ft.cache=function(C){return function(){return C.apply(null,arguments)}},ft.cacheSignal=function(){return null},ft.cloneElement=function(C,Y,ve){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var pe=b({},C.props),De=C.key;if(Y!=null)for(Ue in Y.key!==void 0&&(De=""+Y.key),Y)!D.call(Y,Ue)||Ue==="key"||Ue==="__self"||Ue==="__source"||Ue==="ref"&&Y.ref===void 0||(pe[Ue]=Y[Ue]);var Ue=arguments.length-2;if(Ue===1)pe.children=ve;else if(1<Ue){for(var He=Array(Ue),Ce=0;Ce<Ue;Ce++)He[Ce]=arguments[Ce+2];pe.children=He}return N(C.type,De,pe)},ft.createContext=function(C){return C={$$typeof:d,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:c,_context:C},C},ft.createElement=function(C,Y,ve){var pe,De={},Ue=null;if(Y!=null)for(pe in Y.key!==void 0&&(Ue=""+Y.key),Y)D.call(Y,pe)&&pe!=="key"&&pe!=="__self"&&pe!=="__source"&&(De[pe]=Y[pe]);var He=arguments.length-2;if(He===1)De.children=ve;else if(1<He){for(var Ce=Array(He),Le=0;Le<He;Le++)Ce[Le]=arguments[Le+2];De.children=Ce}if(C&&C.defaultProps)for(pe in He=C.defaultProps,He)De[pe]===void 0&&(De[pe]=He[pe]);return N(C,Ue,De)},ft.createRef=function(){return{current:null}},ft.forwardRef=function(C){return{$$typeof:h,render:C}},ft.isValidElement=fe,ft.lazy=function(C){return{$$typeof:g,_payload:{_status:-1,_result:C},_init:de}},ft.memo=function(C,Y){return{$$typeof:m,type:C,compare:Y===void 0?null:Y}},ft.startTransition=Ne,ft.unstable_useCacheRefresh=function(){return W.H.useCacheRefresh()},ft.use=function(C){return W.H.use(C)},ft.useActionState=function(C,Y,ve){return W.H.useActionState(C,Y,ve)},ft.useCallback=function(C,Y){return W.H.useCallback(C,Y)},ft.useContext=function(C){return W.H.useContext(C)},ft.useDebugValue=function(){},ft.useDeferredValue=function(C,Y){return W.H.useDeferredValue(C,Y)},ft.useEffect=function(C,Y){return W.H.useEffect(C,Y)},ft.useEffectEvent=function(C){return W.H.useEffectEvent(C)},ft.useId=function(){return W.H.useId()},ft.useImperativeHandle=function(C,Y,ve){return W.H.useImperativeHandle(C,Y,ve)},ft.useInsertionEffect=function(C,Y){return W.H.useInsertionEffect(C,Y)},ft.useLayoutEffect=function(C,Y){return W.H.useLayoutEffect(C,Y)},ft.useMemo=function(C,Y){return W.H.useMemo(C,Y)},ft.useOptimistic=function(C,Y){return W.H.useOptimistic(C,Y)},ft.useReducer=function(C,Y,ve){return W.H.useReducer(C,Y,ve)},ft.useRef=function(C){return W.H.useRef(C)},ft.useState=function(C){return W.H.useState(C)},ft.useSyncExternalStore=function(C,Y,ve){return W.H.useSyncExternalStore(C,Y,ve)},ft.useTransition=function(){return W.H.useTransition()},ft.version="19.3.1",ft}var _y;function Ug(){return _y||(_y=1,Hp.exports=HT()),Hp.exports}var we=Ug();const Lg=zT(we);var kp={exports:{}},nc={},Vp={exports:{}},Gp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vy;function kT(){return vy||(vy=1,(function(s){function e(K,k){var H=K.length;K.push(k);e:for(;0<H;){var de=H-1>>>1,Se=K[de];if(0<l(Se,k))K[de]=k,K[H]=Se,H=de;else break e}}function n(K){return K.length===0?null:K[0]}function a(K){if(K.length===0)return null;var k=K[0],H=K.pop();if(H!==k){K[0]=H;e:for(var de=0,Se=K.length,Ne=Se>>>1;de<Ne;){var Be=2*(de+1)-1,Je=K[Be],C=Be+1,Y=K[C];if(0>l(Je,H))C<Se&&0>l(Y,Je)?(K[de]=Y,K[C]=H,de=C):(K[de]=Je,K[Be]=H,de=Be);else if(C<Se&&0>l(Y,H))K[de]=Y,K[C]=H,de=C;else break e}}return k}function l(K,k){var H=K.sortIndex-k.sortIndex;return H!==0?H:K.id-k.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();s.unstable_now=function(){return d.now()-h}}var p=[],m=[],g=1,_=null,v=3,S=!1,M=!1,A=!1,b=!1,y=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function U(K){for(var k=n(m);k!==null;){if(k.callback===null)a(m);else if(k.startTime<=K)a(m),k.sortIndex=k.expirationTime,e(p,k);else break;k=n(m)}}function Z(K){if(A=!1,U(K),!M)if(n(p)!==null)M=!0,F||(F=!0,fe());else{var k=n(m);k!==null&&he(Z,k.startTime-K)}}var F=!1,B=-1,W=5,D=-1;function N(){return b?!0:!(s.unstable_now()-D<W)}function G(){if(b=!1,F){var K=s.unstable_now();D=K;var k=!0;try{e:{M=!1,A&&(A=!1,I(B),B=-1),S=!0;var H=v;try{t:{for(U(K),_=n(p);_!==null&&!(_.expirationTime>K&&N());){var de=_.callback;if(typeof de=="function"){_.callback=null,v=_.priorityLevel;var Se=de(_.expirationTime<=K);if(K=s.unstable_now(),typeof Se=="function"){_.callback=Se,U(K),k=!0;break t}_===n(p)&&a(p),U(K)}else a(p);_=n(p)}if(_!==null)k=!0;else{var Ne=n(m);Ne!==null&&he(Z,Ne.startTime-K),k=!1}}break e}finally{_=null,v=H,S=!1}k=void 0}}finally{k?fe():F=!1}}}var fe;if(typeof P=="function")fe=function(){P(G)};else if(typeof MessageChannel<"u"){var oe=new MessageChannel,ce=oe.port2;oe.port1.onmessage=G,fe=function(){ce.postMessage(null)}}else fe=function(){y(G,0)};function he(K,k){B=y(function(){K(s.unstable_now())},k)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(K){K.callback=null},s.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<K?Math.floor(1e3/K):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_next=function(K){switch(v){case 1:case 2:case 3:var k=3;break;default:k=v}var H=v;v=k;try{return K()}finally{v=H}},s.unstable_requestPaint=function(){b=!0},s.unstable_runWithPriority=function(K,k){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var H=v;v=K;try{return k()}finally{v=H}},s.unstable_scheduleCallback=function(K,k,H){var de=s.unstable_now();switch(typeof H=="object"&&H!==null?(H=H.delay,H=typeof H=="number"&&0<H?de+H:de):H=de,K){case 1:var Se=-1;break;case 2:Se=250;break;case 5:Se=1073741823;break;case 4:Se=1e4;break;default:Se=5e3}return Se=H+Se,K={id:g++,callback:k,priorityLevel:K,startTime:H,expirationTime:Se,sortIndex:-1},H>de?(K.sortIndex=H,e(m,K),n(p)===null&&K===n(m)&&(A?(I(B),B=-1):A=!0,he(Z,H-de))):(K.sortIndex=Se,e(p,K),M||S||(M=!0,F||(F=!0,fe()))),K},s.unstable_shouldYield=N,s.unstable_wrapCallback=function(K){var k=v;return function(){var H=v;v=k;try{return K.apply(this,arguments)}finally{v=H}}}})(Gp)),Gp}var xy;function VT(){return xy||(xy=1,Vp.exports=kT()),Vp.exports}var jp={exports:{}},Un={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yy;function GT(){if(yy)return Un;yy=1;var s=Ug();function e(g){var _="https://react.dev/errors/"+g;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+g+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(e(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(g,_,v){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===d?d:""+S,children:g,containerInfo:_,implementation:v}}var p=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(g,_){if(g==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Un.browser=function(g){return{$$typeof:c,_reason:g}},Un.createPortal=function(g,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return h(g,_,null,v)},Un.flushSync=function(g){var _=p.T,v=a.p;try{if(p.T=null,a.p=2,g)return g()}finally{p.T=_,a.p=v,a.d.f()}},Un.preconnect=function(g,_){typeof g=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,a.d.C(g,_))},Un.prefetchDNS=function(g){typeof g=="string"&&a.d.D(g)},Un.preinit=function(g,_){if(typeof g=="string"&&_&&typeof _.as=="string"){var v=_.as,S=m(v,_.crossOrigin),M=typeof _.integrity=="string"?_.integrity:void 0,A=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?a.d.S(g,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:S,integrity:M,fetchPriority:A}):v==="script"&&a.d.X(g,{crossOrigin:S,integrity:M,fetchPriority:A,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Un.preinitModule=function(g,_){if(typeof g=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=m(_.as,_.crossOrigin);a.d.M(g,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&a.d.M(g)},Un.preload=function(g,_){if(typeof g=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,S=m(v,_.crossOrigin);a.d.L(g,v,{crossOrigin:S,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Un.preloadModule=function(g,_){if(typeof g=="string")if(_){var v=m(_.as,_.crossOrigin);a.d.m(g,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else a.d.m(g)},Un.requestFormReset=function(g){a.d.r(g)},Un.unstable_batchedUpdates=function(g,_){return g(_)},Un.useFormState=function(g,_,v){return p.H.useFormState(g,_,v)},Un.useFormStatus=function(){return p.H.useHostTransitionStatus()},Un.version="19.3.1",Un}var by;function jT(){if(by)return jp.exports;by=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),jp.exports=GT(),jp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sy;function XT(){if(Sy)return nc;Sy=1;var s=VT(),e=Ug(),n=jT();function a(t){var i="https://react.dev/errors/"+t;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)i+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var i=t,r=i;r&&!r.alternate;)i=r,(i.flags&4098)!==0&&(t=i.return),r=i.return;for(;i.return;)i=i.return;return i.tag===3?t:null}function d(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function h(t){if(t.tag===31){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(a(188))}function m(t){var i=t.alternate;if(!i){if(i=c(t),i===null)throw Error(a(188));return i!==t?null:t}for(var r=t,o=i;;){var u=r.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){r=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===r)return p(u),t;if(f===o)return p(u),i;f=f.sibling}throw Error(a(188))}if(r.return!==o.return)r=u,o=f;else{for(var x=!1,T=u.child;T;){if(T===r){x=!0,r=u,o=f;break}if(T===o){x=!0,o=u,r=f;break}T=T.sibling}if(!x){for(T=f.child;T;){if(T===r){x=!0,r=f,o=u;break}if(T===o){x=!0,o=f,r=u;break}T=T.sibling}if(!x)throw Error(a(189))}}if(r.alternate!==o)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?t:i}function g(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t;for(t=t.child;t!==null;){if(i=g(t),i!==null)return i;t=t.sibling}return null}function _(t,i,r,o,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&r(t,o,u,f)||(t.tag!==22||t.memoizedState===null)&&(i||t.tag!==5&&t.tag!==27)&&_(t.child,i,r,o,u,f))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var i=!1;for(t=t.return;t!==null&&(t.tag===4&&(i=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return i}function M(t){var i=[null,null],r=v(t);return r===null||A(i,t,r.child,{foundSelf:!1}),i}function A(t,i,r,o){for(;r!==null;){if(r===i)o.foundSelf=!0;else if(r.tag===5||r.tag===27||r.tag===6){if(o.foundSelf)return t[1]=r,!0;t[0]=r}else if((r.tag!==22||r.memoizedState===null)&&A(t,i,r.child,o))return!0;r=r.sibling}return!1}function b(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(a(559))}}var y=null,I=null;function P(t,i,r){return t===r?!0:t===i?(y=t,!0):!1}function U(t,i,r){return t===r?(I=t,!1):t===i?(I!==null&&(y=t),!0):!1}function Z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,i,r){for(var o=0,u=t;u;u=r(u))o++;u=0;for(var f=i;f;f=r(f))u++;for(;0<o-u;)t=r(t),o--;for(;0<u-o;)i=r(i),u--;for(;o--;){if(t===i||i!==null&&t===i.alternate)return t;t=r(t),i=r(i)}return null}var B=Object.assign,W=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),N=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),fe=Symbol.for("react.strict_mode"),oe=Symbol.for("react.profiler"),ce=Symbol.for("react.consumer"),he=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),Se=Symbol.for("react.lazy"),Ne=Symbol.for("react.activity"),Be=Symbol.for("react.legacy_hidden"),Je=Symbol.for("react.memo_cache_sentinel"),C=Symbol.for("react.view_transition"),Y=Symbol.for("react.recoverable"),ve=Symbol.iterator;function pe(t){return t===null||typeof t!="object"?null:(t=ve&&t[ve]||t["@@iterator"],typeof t=="function"?t:null)}var De=Symbol.for("react.client.reference");function Ue(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===De?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case oe:return"Profiler";case fe:return"StrictMode";case k:return"Suspense";case H:return"SuspenseList";case Ne:return"Activity";case C:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case N:return"Portal";case he:return t.displayName||"Context";case ce:return(t._context.displayName||"Context")+".Consumer";case K:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case de:return i=t.displayName||null,i!==null?i:Ue(t.type)||"Memo";case Se:i=t._payload,t=t._init;try{return Ue(t(i))}catch{}}return null}var He=Array.isArray,Ce=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Le=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,St={pending:!1,data:null,method:null,action:null},J=[],Jt=-1;function ot(t){return{current:t}}function nt(t){0>Jt||(t.current=J[Jt],J[Jt]=null,Jt--)}function Ie(t,i){Jt++,J[Jt]=t.current,t.current=i}var pt=ot(null),Qe=ot(null),L=ot(null),w=ot(null);function re(t,i){switch(Ie(L,i),Ie(Qe,t),Ie(pt,null),i.nodeType){case 9:case 11:t=(t=i.documentElement)&&(t=t.namespaceURI)?Ex(t):0;break;default:if(t=i.tagName,i=i.namespaceURI)i=Ex(i),t=Mx(i,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}nt(pt),Ie(pt,t)}function be(){nt(pt),nt(Qe),nt(L)}function Me(t){var i=t.memoizedState;i!==null&&(So._currentValue=i.memoizedState,Ie(w,t)),i=pt.current;var r=Mx(i,t.type);i!==r&&(Ie(Qe,t),Ie(pt,r))}function _e(t){Qe.current===t&&(nt(pt),nt(Qe)),w.current===t&&(nt(w),So._currentValue=St)}var We,Oe;function Te(t){if(We===void 0)try{throw Error()}catch(r){var i=r.stack.trim().match(/\n( *(at )?)/);We=i&&i[1]||"",Oe=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+We+t+Oe}var mt=!1;function Ae(t,i){if(!t||mt)return"";mt=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(i){var ye=function(){throw Error()};if(Object.defineProperty(ye.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ye,[])}catch(Fe){var $=Fe}Reflect.construct(t,[],ye)}else{try{ye.call()}catch(Fe){$=Fe}ye=!1;try{var se=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ye=!0,new t}finally{ye&&(se!==void 0?Object.defineProperty(t.prototype,"props",se):delete t.prototype.props)}}}else{try{throw Error()}catch(Fe){$=Fe}(ye=t())&&typeof ye.catch=="function"&&ye.catch(function(){})}}catch(Fe){if(Fe&&$&&typeof Fe.stack=="string")return[Fe.stack,$.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),x=f[0],T=f[1];if(x&&T){var z=x.split(`
`),te=T.split(`
`);for(u=o=0;o<z.length&&!z[o].includes("DetermineComponentFrameRoot");)o++;for(;u<te.length&&!te[u].includes("DetermineComponentFrameRoot");)u++;if(o===z.length||u===te.length)for(o=z.length-1,u=te.length-1;1<=o&&0<=u&&z[o]!==te[u];)u--;for(;1<=o&&0<=u;o--,u--)if(z[o]!==te[u]){if(o!==1||u!==1)do if(o--,u--,0>u||z[o]!==te[u]){var le=`
`+z[o].replace(" at new "," at ");return t.displayName&&le.includes("<anonymous>")&&(le=le.replace("<anonymous>",t.displayName)),le}while(1<=o&&0<=u);break}}}finally{mt=!1,Error.prepareStackTrace=r}return(r=t?t.displayName||t.name:"")?Te(r):""}function Xe(t,i){switch(t.tag){case 26:case 27:case 5:return Te(t.type);case 16:return Te("Lazy");case 13:return t.child!==i&&i!==null?Te("Suspense Fallback"):Te("Suspense");case 19:return Te("SuspenseList");case 0:case 15:return Ae(t.type,!1);case 11:return Ae(t.type.render,!1);case 1:return Ae(t.type,!0);case 31:return Te("Activity");case 30:return Te("ViewTransition");default:return""}}function it(t){try{var i="",r=null;do i+=Xe(t,r),r=t,t=t.return;while(t);return i}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var st=Object.prototype.hasOwnProperty,je=s.unstable_scheduleCallback,dt=s.unstable_cancelCallback,Ke=s.unstable_shouldYield,Et=s.unstable_requestPaint,q=s.unstable_now,me=s.unstable_getCurrentPriorityLevel,ae=s.unstable_ImmediatePriority,ue=s.unstable_UserBlockingPriority,ge=s.unstable_NormalPriority,Pe=s.unstable_LowPriority,Ye=s.unstable_IdlePriority,Nt=s.log,At=s.unstable_setDisableYieldValue,gt=null,Lt=null;function rn(t){if(typeof Nt=="function"&&At(t),Lt&&typeof Lt.setStrictMode=="function")try{Lt.setStrictMode(gt,t)}catch{}}var bn=Math.clz32?Math.clz32:Ys,zr=Math.log,ni=Math.LN2;function Ys(t){return t>>>=0,t===0?32:31-(zr(t)/ni|0)|0}var va=256,Ji=262144,Pi=4194304;function ii(t){var i=t&42;if(i!==0)return i;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function zi(t,i,r){var o=t.pendingLanes;if(o===0)return 0;var u=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var T=o&134217727;return T!==0?(o=T&~f,o!==0?u=ii(o):(x&=T,x!==0?u=ii(x):r||(r=T&~t,r!==0&&(u=ii(r))))):(T=o&~f,T!==0?u=ii(T):x!==0?u=ii(x):r||(r=o&~t,r!==0&&(u=ii(r)))),u===0?0:i!==0&&i!==u&&(i&f)===0&&(f=u&-u,r=i&-i,f>=r||f===32&&(r&4194048)!==0)?i:u}function ea(t,i){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&i)===0}function Zs(t,i){(i&8)!==0&&(i|=i&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=i;0<r;){var o=31-bn(r),u=1<<o;i|=t[o],r&=~u}return i}function Br(t,i){switch(t){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ks(){var t=Pi;return Pi<<=1,(Pi&62914560)===0&&(Pi=4194304),t}function $a(t){for(var i=[],r=0;31>r;r++)i.push(t);return i}function R(t,i){t.pendingLanes|=i,i!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function O(t,i,r,o,u,f){var x=t.pendingLanes;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=r,t.entangledLanes&=r,t.errorRecoveryDisabledLanes&=r,t.shellSuspendCounter=0;var T=t.entanglements,z=t.expirationTimes,te=t.hiddenUpdates;for(r=x&~r;0<r;){var le=31-bn(r),ye=1<<le;T[le]=0,z[le]=-1;var $=te[le];if($!==null)for(te[le]=null,le=0;le<$.length;le++){var se=$[le];se!==null&&(se.lane&=-536870913)}r&=~ye}o!==0&&X(t,o,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~i))}function X(t,i,r){t.pendingLanes|=i,t.suspendedLanes&=~i;var o=31-bn(i);t.entangledLanes|=i,t.entanglements[o]=t.entanglements[o]|1073741824|r&261930}function Q(t,i){var r=t.entangledLanes|=i;for(t=t.entanglements;r;){var o=31-bn(r),u=1<<o;u&i|t[o]&i&&(t[o]|=i),r&=~u}}function V(t,i){var r=i&-i;return r=(r&42)!==0?1:Ee(r),(r&(t.suspendedLanes|i))!==0?0:r}function Ee(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Re(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function ke(){var t=Le.p;return t!==0?t:(t=window.event,t===void 0?32:oy(t.type))}function Ve(t,i){var r=Le.p;try{return Le.p=t,i()}finally{Le.p=r}}var $e=Math.random().toString(36).slice(2),qe="__reactFiber$"+$e,ze="__reactProps$"+$e,rt="__reactContainer$"+$e,Dt="__reactEvents$"+$e,Ft="__reactListeners$"+$e,Sn="__reactHandles$"+$e,It="__reactResources$"+$e,tt="__reactMarker$"+$e,Yn="__reactLoad$"+$e;function Ut(t){delete t[qe],delete t[ze],delete t[Ft],delete t[Sn]}function pn(t){var i;if(i=t[qe])return i;for(var r=t.parentNode;r;){if(i=r[rt]||r[qe]){if(r=i.alternate,i.child!==null||r!==null&&r.child!==null)for(t=kx(t);t!==null;){if(r=t[qe])return r;t=kx(t)}return i}t=r,r=t.parentNode}return null}function ai(t){if(t=t[qe]||t[rt]){var i=t.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return t}return null}function mn(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t.stateNode;throw Error(a(33))}function xi(t){var i=t[It];return i||(i=t[It]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function ht(t){t[tt]=!0}function si(t){t[Yn]=void 0}var Ja=new Set,Bn={};function Ln(t,i){Fn(t,i),Fn(t+"Capture",i)}function Fn(t,i){for(Bn[t]=i,t=0;t<i.length;t++)Ja.add(i[t])}var Bc=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),o_={},l_={};function nE(t){return st.call(l_,t)?!0:st.call(o_,t)?!1:Bc.test(t)?l_[t]=!0:(o_[t]=!0,!1)}var zt=!1;function c_(){var t=zt;return zt=!1,t}function Fc(t,i,r){if(nE(i))if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":t.removeAttribute(i);return;case"boolean":var o=i.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(i);return}}t.setAttribute(i,r)}}function Hc(t,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttribute(i,r)}}function xa(t,i,r,o){if(o===null)t.removeAttribute(r);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(r);return}t.setAttributeNS(i,r,o)}}function ri(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function u_(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function iE(t,i,r){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,i);if(!t.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return u.call(this)},set:function(x){r=""+x,f.call(this,x)}}),Object.defineProperty(t,i,{enumerable:o.enumerable}),{getValue:function(){return r},setValue:function(x){r=""+x},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function md(t){if(!t._valueTracker){var i=u_(t)?"checked":"value";t._valueTracker=iE(t,i,""+t[i])}}function f_(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var r=i.getValue(),o="";return t&&(o=u_(t)?t.checked?"true":"false":t.value),t=o,t!==r?(i.setValue(t),!0):!1}var aE=/[\n"\\]/g;function yi(t){return t.replace(aE,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function gd(t,i,r,o,u,f,x,T){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),i!=null?x==="number"?(i===0&&t.value===""||t.value!=i)&&(t.value=""+ri(i)):t.value!==""+ri(i)&&(t.value=""+ri(i)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),i!=null?x==="number"&&t.value==i?_d(t,ri(t.value)):_d(t,ri(i)):r!=null?_d(t,ri(r)):o!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ri(T):t.removeAttribute("name")}function d_(t,i,r,o,u,f,x,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),i!=null||r!=null){if(!(f!=="submit"&&f!=="reset"||i!=null)){md(t);return}r=r!=null?""+ri(r):"",i=i!=null?""+ri(i):r,T||i===t.value||(t.value=i),t.defaultValue=i}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=T?t.checked:!!o,t.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),md(t)}function _d(t,i){t.defaultValue!==""+i&&(t.defaultValue=""+i)}function Fr(t,i,r,o){if(t=t.options,i){i={};for(var u=0;u<r.length;u++)i["$"+r[u]]=!0;for(r=0;r<t.length;r++)u=i.hasOwnProperty("$"+t[r].value),t[r].selected!==u&&(t[r].selected=u),u&&o&&(t[r].defaultSelected=!0)}else{for(r=""+ri(r),i=null,u=0;u<t.length;u++){if(t[u].value===r){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}i!==null||t[u].disabled||(i=t[u])}i!==null&&(i.selected=!0)}}function h_(t,i,r){if(i!=null&&(i=""+ri(i),i!==t.value&&(t.value=i),r==null)){t.defaultValue!==i&&(t.defaultValue=i);return}t.defaultValue=r!=null?""+ri(r):""}function p_(t,i,r,o){if(i==null){if(o!=null){if(r!=null)throw Error(a(92));if(He(o)){if(1<o.length)throw Error(a(93));o=o[0]}r=o}r==null&&(r=""),i=r}r=ri(i),t.defaultValue=r,o=t.textContent,o===r&&o!==""&&o!==null&&(t.value=o),md(t)}function Hr(t,i){if(i){var r=t.firstChild;if(r&&r===t.lastChild&&r.nodeType===3){r.nodeValue=i;return}}t.textContent=i}var sE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function m_(t,i,r){var o=i.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?o?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="":o?t.setProperty(i,r):typeof r!="number"||r===0||sE.has(i)?i==="float"?t.cssFloat=r:t[i]=(""+r).trim():t[i]=r+"px"}function g_(t,i,r){if(i!=null&&typeof i!="object")throw Error(a(62));if(t=t.style,r!=null){for(var o in r)!r.hasOwnProperty(o)||i!=null&&i.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",zt=!0);for(var u in i)o=i[u],i.hasOwnProperty(u)&&r[u]!==o&&(m_(t,u,o),zt=!0)}else for(var f in i)i.hasOwnProperty(f)&&m_(t,f,i[f])}function vd(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var rE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),oE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function kc(t){return oE.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ta(){}var xd=null;function yd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var kr=null,Vr=null;function __(t){var i=ai(t);if(i&&(t=i.stateNode)){var r=t[ze]||null;e:switch(t=i.stateNode,i.type){case"input":if(gd(t,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),i=r.name,r.type==="radio"&&i!=null){for(r=t;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+yi(""+i)+'"][type="radio"]'),i=0;i<r.length;i++){var o=r[i];if(o!==t&&o.form===t.form){var u=o[ze]||null;if(!u)throw Error(a(90));gd(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(i=0;i<r.length;i++)o=r[i],o.form===t.form&&f_(o)}break e;case"textarea":h_(t,r.value,r.defaultValue);break e;case"select":i=r.value,i!=null&&Fr(t,!!r.multiple,i,!1)}}}var bd=!1;function v_(t,i,r){if(bd)return t(i,r);bd=!0;try{var o=t(i);return o}finally{if(bd=!1,(kr!==null||Vr!==null)&&(ku(),kr&&(i=kr,t=Vr,Vr=kr=null,__(i),t)))for(i=0;i<t.length;i++)__(t[i])}}function hl(t,i){var r=t.stateNode;if(r===null)return null;var o=r[ze]||null;if(o===null)return null;r=o[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(r&&typeof r!="function")throw Error(a(231,i,typeof r));return r}var ya=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Sd=!1;if(ya)try{var pl={};Object.defineProperty(pl,"passive",{get:function(){Sd=!0}}),window.addEventListener("test",pl,pl),window.removeEventListener("test",pl,pl)}catch{Sd=!1}var es=null,Ed=null,Vc=null;function x_(){if(Vc)return Vc;var t,i=Ed,r=i.length,o,u="value"in es?es.value:es.textContent,f=u.length;for(t=0;t<r&&i[t]===u[t];t++);var x=r-t;for(o=1;o<=x&&i[r-o]===u[f-o];o++);return Vc=u.slice(t,1<o?1-o:void 0)}function Gc(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function jc(){return!0}function y_(){return!1}function Hn(t){function i(r,o,u,f,x){this._reactName=r,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(r=t[T],this[T]=r?r(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?jc:y_,this.isPropagationStopped=y_,this}return B(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=jc)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=jc)},persist:function(){},isPersistent:jc}),i}var ts={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xc=Hn(ts),ml=B({},ts,{view:0,detail:0}),lE=Hn(ml),Md,Td,gl,qc=B({},ml,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==gl&&(gl&&t.type==="mousemove"?(Md=t.screenX-gl.screenX,Td=t.screenY-gl.screenY):Td=Md=0,gl=t),Md)},movementY:function(t){return"movementY"in t?t.movementY:Td}}),b_=Hn(qc),cE=B({},qc,{dataTransfer:0}),uE=Hn(cE),fE=B({},ml,{relatedTarget:0}),Ad=Hn(fE),dE=B({},ts,{animationName:0,elapsedTime:0,pseudoElement:0}),hE=Hn(dE),pE=B({},ts,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),mE=Hn(pE),gE=B({},ts,{data:0}),S_=Hn(gE),_E={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yE(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=xE[t])?!!i[t]:!1}function wd(){return yE}var bE=B({},ml,{key:function(t){if(t.key){var i=_E[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=Gc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?vE[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wd,charCode:function(t){return t.type==="keypress"?Gc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Gc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),SE=Hn(bE),EE=B({},qc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),E_=Hn(EE),ME=B({},ts,{submitter:0}),TE=Hn(ME),AE=B({},ml,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wd}),wE=Hn(AE),CE=B({},ts,{propertyName:0,elapsedTime:0,pseudoElement:0}),RE=Hn(CE),NE=B({},qc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),DE=Hn(NE),UE=B({},ts,{newState:0,oldState:0,source:0}),LE=Hn(UE),OE=[9,13,27,32],Cd=ya&&"CompositionEvent"in window,_l=null;ya&&"documentMode"in document&&(_l=document.documentMode);var IE=ya&&"TextEvent"in window&&!_l,M_=ya&&(!Cd||_l&&8<_l&&11>=_l),T_=" ",A_=!1;function w_(t,i){switch(t){case"keyup":return OE.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function C_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Gr=!1;function PE(t,i){switch(t){case"compositionend":return C_(i);case"keypress":return i.which!==32?null:(A_=!0,T_);case"textInput":return t=i.data,t===T_&&A_?null:t;default:return null}}function zE(t,i){if(Gr)return t==="compositionend"||!Cd&&w_(t,i)?(t=x_(),Vc=Ed=es=null,Gr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return M_&&i.locale!=="ko"?null:i.data;default:return null}}var BE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function R_(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!BE[t.type]:i==="textarea"}function N_(t,i,r,o){kr?Vr?Vr.push(o):Vr=[o]:kr=o,i=Wu(i,"onChange"),0<i.length&&(r=new Xc("onChange","change",null,r,o),t.push({event:r,listeners:i}))}var vl=null,xl=null;function FE(t){_x(t,0)}function Wc(t){var i=mn(t);if(f_(i))return t}function D_(t,i){if(t==="change")return i}var U_=!1;if(ya){var Rd;if(ya){var Nd="oninput"in document;if(!Nd){var L_=document.createElement("div");L_.setAttribute("oninput","return;"),Nd=typeof L_.oninput=="function"}Rd=Nd}else Rd=!1;U_=Rd&&(!document.documentMode||9<document.documentMode)}function O_(){vl&&(vl.detachEvent("onpropertychange",I_),xl=vl=null)}function I_(t){if(t.propertyName==="value"&&Wc(xl)){var i=[];N_(i,xl,t,yd(t)),v_(FE,i)}}function HE(t,i,r){t==="focusin"?(O_(),vl=i,xl=r,vl.attachEvent("onpropertychange",I_)):t==="focusout"&&O_()}function kE(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Wc(xl)}function VE(t,i){if(t==="click")return Wc(i)}function GE(t,i){if(t==="input"||t==="change")return Wc(i)}function jE(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var oi=typeof Object.is=="function"?Object.is:jE;function yl(t,i){if(oi(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var r=Object.keys(t),o=Object.keys(i);if(r.length!==o.length)return!1;for(o=0;o<r.length;o++){var u=r[o];if(!st.call(i,u)||!oi(t[u],i[u]))return!1}return!0}function Dd(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function P_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function z_(t,i){var r=P_(t);t=0;for(var o;r;){if(r.nodeType===3){if(o=t+r.textContent.length,t<=i&&o>=i)return{node:r,offset:i-t};t=o}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=P_(r)}}function B_(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?B_(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function F_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var i=Dd(t.document);i instanceof t.HTMLIFrameElement;){try{var r=typeof i.contentWindow.location.href=="string"}catch{r=!1}if(r)t=i.contentWindow;else break;i=Dd(t.document)}return i}function Ud(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}var XE=ya&&"documentMode"in document&&11>=document.documentMode,jr=null,Ld=null,bl=null,Od=!1;function H_(t,i,r){var o=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Od||jr==null||jr!==Dd(o)||(o=jr,"selectionStart"in o&&Ud(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),bl&&yl(bl,o)||(bl=o,o=Wu(Ld,"onSelect"),0<o.length&&(i=new Xc("onSelect","select",null,i,r),t.push({event:i,listeners:o}),i.target=jr)))}function Qs(t,i){var r={};return r[t.toLowerCase()]=i.toLowerCase(),r["Webkit"+t]="webkit"+i,r["Moz"+t]="moz"+i,r}var Xr={animationend:Qs("Animation","AnimationEnd"),animationiteration:Qs("Animation","AnimationIteration"),animationstart:Qs("Animation","AnimationStart"),transitionrun:Qs("Transition","TransitionRun"),transitionstart:Qs("Transition","TransitionStart"),transitioncancel:Qs("Transition","TransitionCancel"),transitionend:Qs("Transition","TransitionEnd")},Id={},k_={};ya&&(k_=document.createElement("div").style,"AnimationEvent"in window||(delete Xr.animationend.animation,delete Xr.animationiteration.animation,delete Xr.animationstart.animation),"TransitionEvent"in window||delete Xr.transitionend.transition);function $s(t){if(Id[t])return Id[t];if(!Xr[t])return t;var i=Xr[t],r;for(r in i)if(i.hasOwnProperty(r)&&r in k_)return Id[t]=i[r];return t}var V_=$s("animationend"),G_=$s("animationiteration"),j_=$s("animationstart"),qE=$s("transitionrun"),WE=$s("transitionstart"),YE=$s("transitioncancel"),X_=$s("transitionend"),q_=new Map,Pd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Pd.push("scrollEnd");function Bi(t,i){q_.set(t,i),Ln(i,[t])}var ZE=0;function ba(t,i){if(t.name!=null&&t.name!=="auto")return t.name;if(i.autoName!==null)return i.autoName;t=Vi.identifierPrefix;var r=ZE++;return t="_"+t+"t_"+r.toString(32)+"_",i.autoName=t}function W_(t){if(t==null||typeof t=="string")return t;var i=null,r=fo;if(r!==null)for(var o=0;o<r.length;o++){var u=t[r[o]];if(u!=null){if(u==="none")return"none";i=i==null?u:i+(" "+u)}}return i??t.default}function Sa(t,i){return t=W_(t),i=W_(i),i==null?t==="auto"?null:t:i==="auto"?null:i}var Yc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},bi=[],qr=0,zd=0;function Zc(){for(var t=qr,i=zd=qr=0;i<t;){var r=bi[i];bi[i++]=null;var o=bi[i];bi[i++]=null;var u=bi[i];bi[i++]=null;var f=bi[i];if(bi[i++]=null,o!==null&&u!==null){var x=o.pending;x===null?u.next=u:(u.next=x.next,x.next=u),o.pending=u}f!==0&&Y_(r,u,f)}}function Kc(t,i,r,o){bi[qr++]=t,bi[qr++]=i,bi[qr++]=r,bi[qr++]=o,zd|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Bd(t,i,r,o){return Kc(t,i,r,o),Qc(t)}function Js(t,i){return Kc(t,null,null,i),Qc(t)}function Y_(t,i,r){t.lanes|=r;var o=t.alternate;o!==null&&(o.lanes|=r);for(var u=!1,f=t.return;f!==null;)f.childLanes|=r,o=f.alternate,o!==null&&(o.childLanes|=r),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&i!==null&&(u=31-bn(r),t=f.hiddenUpdates,o=t[u],o===null?t[u]=[i]:o.push(i),i.lane=r|536870912),f):null}function Qc(t){if(50<Gl)throw Gl=0,Hu=null,Error(a(185));for(var i=t.return;i!==null;)t=i,i=t.return;return t.tag===3?t.stateNode:null}var Wr={};function KE(t,i,r,o){this.tag=t,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,i,r,o){return new KE(t,i,r,o)}function Fd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ea(t,i){var r=t.alternate;return r===null?(r=Zn(t.tag,i,t.key,t.mode),r.elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=i,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=t.flags&1206910976,r.childLanes=t.childLanes,r.lanes=t.lanes,r.child=t.child,r.memoizedProps=t.memoizedProps,r.memoizedState=t.memoizedState,r.updateQueue=t.updateQueue,i=t.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},r.sibling=t.sibling,r.index=t.index,r.ref=t.ref,r.refCleanup=t.refCleanup,r}function Z_(t,i){t.flags&=1206910978;var r=t.alternate;return r===null?(t.childLanes=0,t.lanes=i,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=r.childLanes,t.lanes=r.lanes,t.child=r.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=r.memoizedProps,t.memoizedState=r.memoizedState,t.updateQueue=r.updateQueue,t.type=r.type,i=r.dependencies,t.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),t}function $c(t,i,r,o,u,f){var x=0;if(o=t,typeof o=="function")Fd(o)&&(x=1);else if(typeof o=="string")x=MT(t,r,pt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(o){case Ne:return t=Zn(31,r,i,u),t.elementType=Ne,t.lanes=f,t;case G:return er(r.children,u,f,i);case fe:x=8,u|=24;break;case oe:return t=Zn(12,r,i,u|2),t.elementType=oe,t.lanes=f,t;case k:return t=Zn(13,r,i,u),t.elementType=k,t.lanes=f,t;case H:return t=Zn(19,r,i,u),t.elementType=H,t.lanes=f,t;case Be:case C:return t=u|32,t=Zn(30,r,i,t),t.elementType=C,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case he:x=10;break e;case ce:x=9;break e;case K:x=11;break e;case de:x=14;break e;case Se:x=16,o=null;break e}x=29,r=Error(a(130,t===null?"null":typeof t,"")),o=null}return i=Zn(x,r,i,u),i.elementType=t,i.type=o,i.lanes=f,i}function er(t,i,r,o){return t=Zn(7,t,o,i),t.lanes=r,t}function Hd(t,i,r){return t=Zn(6,t,null,i),t.lanes=r,t}function K_(t){var i=Zn(18,null,null,0);return i.stateNode=t,i}function kd(t,i,r){return i=Zn(4,t.children!==null?t.children:[],t.key,i),i.lanes=r,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}var Q_=new WeakMap;function Si(t,i){if(typeof t=="object"&&t!==null){var r=Q_.get(t);return r!==void 0?r:(i={value:t,source:i,stack:it(i)},Q_.set(t,i),i)}return{value:t,source:i,stack:it(i)}}var Yr=[],Zr=0,Jc=null,Sl=0,Ei=[],Mi=0,ns=null,na=1,ia="";function Ma(t,i){Yr[Zr++]=Sl,Yr[Zr++]=Jc,Jc=t,Sl=i}function $_(t,i,r){Ei[Mi++]=na,Ei[Mi++]=ia,Ei[Mi++]=ns,ns=t;var o=na;t=ia;var u=32-bn(o)-1;o&=~(1<<u),r+=1;var f=32-bn(i)+u;if(30<f){var x=u-u%5;f=(o&(1<<x)-1).toString(32),o>>=x,u-=x,na=1<<32-bn(i)+u|r<<u|o,ia=f+t}else na=1<<f|r<<u|o,ia=t}function eu(t){t.return!==null&&(Ma(t,1),$_(t,1,0))}function Vd(t){for(;t===Jc;)Jc=Yr[--Zr],Yr[Zr]=null,Sl=Yr[--Zr],Yr[Zr]=null;for(;t===ns;)ns=Ei[--Mi],Ei[Mi]=null,ia=Ei[--Mi],Ei[Mi]=null,na=Ei[--Mi],Ei[Mi]=null}function J_(t,i){Ei[Mi++]=na,Ei[Mi++]=ia,Ei[Mi++]=ns,na=i.id,ia=i.overflow,ns=t}var En=null,Kt=null,bt=!1,is=null,Ti=!1,Gd=Error(a(519));function as(t){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw El(Si(i,t)),Gd}function ev(t){var i=t.stateNode,r=t.type,o=t.memoizedProps;switch(i[qe]=t,i[ze]=o,r){case"dialog":Tt("cancel",i),Tt("close",i);break;case"iframe":case"object":case"embed":Tt("load",i);break;case"video":case"audio":for(r=0;r<Xl.length;r++)Tt(Xl[r],i);break;case"source":Tt("error",i);break;case"img":case"image":case"link":Tt("error",i),Tt("load",i);break;case"details":Tt("toggle",i);break;case"input":Tt("invalid",i),d_(i,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":Tt("invalid",i);break;case"textarea":Tt("invalid",i),p_(i,o.value,o.defaultValue,o.children)}r=o.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||i.textContent===""+r||o.suppressHydrationWarning===!0||bx(i.textContent,r)?(o.popover!=null&&(Tt("beforetoggle",i),Tt("toggle",i)),o.onScroll!=null&&Tt("scroll",i),o.onScrollEnd!=null&&Tt("scrollend",i),o.onClick!=null&&(i.onclick=ta),i=!0):i=!1,i||as(t,!0)}function tu(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:En=En.return}}function Kr(t){if(t!==En)return!1;if(!bt)return tu(t),bt=!0,!1;var i=t.tag,r;if((r=i!==3&&i!==27)&&((r=i===5)&&(r=t.type,r=!(r!=="form"&&r!=="button")||xp(t.type,t.memoizedProps)),r=!r),r&&Kt&&as(t),tu(t),i===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));Kt=Hx(t)}else if(i===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));Kt=Hx(t)}else i===27?(i=Kt,ys(t.type)?(t=Cp,Cp=null,Kt=t):Kt=i):Kt=En?wi(t.stateNode.nextSibling):null;return!0}function tr(){Kt=En=null,bt=!1}function jd(){var t=is;return t!==null&&($n===null?$n=t:$n.push.apply($n,t),is=null),t}function El(t){is===null?is=[t]:is.push(t)}var Xd=ot(null),nr=null,Ta=null;function ss(t,i,r){Ie(Xd,i._currentValue),i._currentValue=r}function Aa(t){t._currentValue=Xd.current,nt(Xd)}function nu(t,i,r){for(;t!==null;){var o=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,o!==null&&(o.childLanes|=i)):o!==null&&(o.childLanes&i)!==i&&(o.childLanes|=i),t===r)break;t=t.return}}function qd(t,i,r,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;e:for(;f!==null;){var T=f;f=u;for(var z=0;z<i.length;z++)if(T.context===i[z]){f.lanes|=r,T=f.alternate,T!==null&&(T.lanes|=r),nu(f.return,r,t),o||(x=null);break e}f=T.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(a(341));x.lanes|=r,f=x.alternate,f!==null&&(f.lanes|=r),nu(x,r,t),x=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=r,x=u.alternate,x!==null&&(x.lanes|=r),nu(u.return,r,t),x=u.child,x=x!==null?x.sibling:null):x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===t){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function ir(t,i,r,o){t=null;for(var u=i,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(a(387));if(x=x.memoizedProps,x!==null){var T=u.type;oi(u.pendingProps.value,x.value)||(t!==null?t.push(T):t=[T])}}else if(u===w.current){if(x=u.alternate,x===null)throw Error(a(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(So):t=[So])}u=u.return}return t!==null&&qd(i,t,r,o),i.flags|=262144,t!==null}function iu(t){for(t=t.firstContext;t!==null;){if(!oi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ar(t){nr=t,Ta=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return tv(nr,t)}function au(t,i){return nr===null&&ar(t),tv(t,i)}function tv(t,i){var r=i._currentValue;if(i={context:i,memoizedValue:r,next:null},Ta===null){if(t===null)throw Error(a(308));Ta=i,t.dependencies={lanes:0,firstContext:i},t.flags|=524288}else Ta=Ta.next=i;return r}var QE=typeof AbortController<"u"?AbortController:function(){var t=[],i=this.signal={aborted:!1,addEventListener:function(r,o){t.push(o)}};this.abort=function(){i.aborted=!0,t.forEach(function(r){return r()})}},$E=s.unstable_scheduleCallback,JE=s.unstable_NormalPriority,cn={$$typeof:he,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Wd(){return{controller:new QE,data:new Map,refCount:0}}function Ml(t){t.refCount--,t.refCount===0&&$E(JE,function(){t.controller.abort()})}function nv(t,i){if((t.pendingLanes&4194048)!==0){var r=t.transitionTypes;for(r===null&&(r=t.transitionTypes=[]),t=0;t<i.length;t++){var o=i[t];r.indexOf(o)===-1&&r.push(o)}}}var Tl=null;function eM(t){var i=t.transitionTypes;return t.transitionTypes=null,i}var Al=null,Yd=0,sr=0,Qr=null;function tM(t,i){if(Al===null){var r=Al=[];Yd=0,sr=up(),Qr={status:"pending",value:void 0,then:function(o){r.push(o)}}}return Yd++,i.then(iv,iv),i}function iv(){if(--Yd===0&&(Tl=null,Al!==null)){Qr!==null&&(Qr.status="fulfilled");var t=Al;Al=null,sr=0,Qr=null;for(var i=0;i<t.length;i++)(0,t[i])()}}function nM(t,i){var r=[],o={status:"pending",value:null,reason:null,then:function(u){r.push(u)}};return t.then(function(){o.status="fulfilled",o.value=i;for(var u=0;u<r.length;u++)(0,r[u])(i)},function(u){for(o.status="rejected",o.reason=u,u=0;u<r.length;u++)(0,r[u])(void 0)}),o}var av=Ce.S;Ce.S=function(t,i){if(K0=q(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&tM(t,i),Tl!==null)for(var r=go;r!==null;)nv(r,Tl),r=r.next;if(r=t.types,r!==null){for(var o=go;o!==null;)nv(o,r),o=o.next;if(sr!==0){o=Tl,o===null&&(o=Tl=[]);for(var u=0;u<r.length;u++){var f=r[u];o.indexOf(f)===-1&&o.push(f)}}}av!==null&&av(t,i)};var rr=ot(null);function Zd(){var t=rr.current;return t!==null?t:Yt.pooledCache}function su(t,i){i===null?Ie(rr,rr.current):Ie(rr,i.pool)}function sv(){var t=Zd();return t===null?null:{parent:cn._currentValue,pool:t}}var $r=Error(a(460)),Kd=Error(a(474)),ru=Error(a(542)),ou={then:function(){}};function rv(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ov(t,i,r){switch(r=t[r],r===void 0?t.push(i):r!==i&&(i.then(ta,ta),i=r),i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,cv(t),t===void 0&&!("reason"in i)?Error(a(600)):t;default:if(typeof i.status=="string")i.then(ta,ta);else{if(t=Yt,t!==null&&100<t.shellSuspendCounter)throw Error(a(482));t=i,t.status="pending",t.then(function(o){if(i.status==="pending"){var u=i;u.status="fulfilled",u.value=o}},function(o){if(i.status==="pending"){var u=i;u.status="rejected",u.reason=o}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,cv(t),t}throw lr=i,$r}}function or(t){try{var i=t._init;return i(t._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(lr=r,$r):r}}var lr=null;function lv(){if(lr===null)throw Error(a(459));var t=lr;return lr=null,t}function cv(t){if(t===$r||t===ru)throw Error(a(483))}var Jr=null,wl=0;function lu(t){var i=wl;return wl+=1,Jr===null&&(Jr=[]),ov(Jr,t,i)}function rs(t,i){i=i.props.ref,t.ref=i!==void 0?i:null}function cu(t,i){throw i.$$typeof===W?Error(a(525)):(t=Object.prototype.toString.call(i),Error(a(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t)))}function uv(t){function i(ee,j){if(t){var ie=ee.deletions;ie===null?(ee.deletions=[j],ee.flags|=16):ie.push(j)}}function r(ee,j){if(!t)return null;for(;j!==null;)i(ee,j),j=j.sibling;return null}function o(ee){for(var j=new Map;ee!==null;)ee.key===null?j.set(ee.index,ee):j.set(ee.key,ee),ee=ee.sibling;return j}function u(ee,j){return ee=Ea(ee,j),ee.index=0,ee.sibling=null,ee}function f(ee,j,ie){return ee.index=ie,t?(ie=ee.alternate,ie!==null?(ie=ie.index,ie<j?(ee.flags|=2,j):ie):(ee.flags|=134217730,j)):(ee.flags|=1048576,j)}function x(ee){return t&&ee.alternate===null&&(ee.flags|=134217730),ee}function T(ee,j,ie,xe){return j===null||j.tag!==6?(j=Hd(ie,ee.mode,xe),j.return=ee,j):(j=u(j,ie),j.return=ee,j)}function z(ee,j,ie,xe){var Ze=ie.type;return Ze===G?(ee=le(ee,j,ie.props.children,xe,ie.key),rs(ee,ie),ee):j!==null&&(j.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===Se&&or(Ze)===j.type)?(j=u(j,ie.props),rs(j,ie),j.return=ee,j):(j=$c(ie.type,ie.key,ie.props,null,ee.mode,xe),rs(j,ie),j.return=ee,j)}function te(ee,j,ie,xe){return j===null||j.tag!==4||j.stateNode.containerInfo!==ie.containerInfo||j.stateNode.implementation!==ie.implementation?(j=kd(ie,ee.mode,xe),j.return=ee,j):(j=u(j,ie.children||[]),j.return=ee,j)}function le(ee,j,ie,xe,Ze){return j===null||j.tag!==7?(j=er(ie,ee.mode,xe,Ze),j.return=ee,j):(j=u(j,ie),j.return=ee,j)}function ye(ee,j,ie){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=Hd(""+j,ee.mode,ie),j.return=ee,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case D:return ie=$c(j.type,j.key,j.props,null,ee.mode,ie),rs(ie,j),ie.return=ee,ie;case N:return j=kd(j,ee.mode,ie),j.return=ee,j;case Se:return j=or(j),ye(ee,j,ie)}if(He(j)||pe(j))return j=er(j,ee.mode,ie,null),j.return=ee,j;if(typeof j.then=="function")return ye(ee,lu(j),ie);if(j.$$typeof===he)return ye(ee,au(ee,j),ie);cu(ee,j)}return null}function $(ee,j,ie,xe){var Ze=j!==null?j.key:null;if(typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint")return Ze!==null?null:T(ee,j,""+ie,xe);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case D:return ie.key===Ze?z(ee,j,ie,xe):null;case N:return ie.key===Ze?te(ee,j,ie,xe):null;case Se:return ie=or(ie),$(ee,j,ie,xe)}if(He(ie)||pe(ie))return Ze!==null?null:le(ee,j,ie,xe,null);if(typeof ie.then=="function")return $(ee,j,lu(ie),xe);if(ie.$$typeof===he)return $(ee,j,au(ee,ie),xe);cu(ee,ie)}return null}function se(ee,j,ie,xe,Ze){if(typeof xe=="string"&&xe!==""||typeof xe=="number"||typeof xe=="bigint")return ee=ee.get(ie)||null,T(j,ee,""+xe,Ze);if(typeof xe=="object"&&xe!==null){switch(xe.$$typeof){case D:return ee=ee.get(xe.key===null?ie:xe.key)||null,z(j,ee,xe,Ze);case N:return ee=ee.get(xe.key===null?ie:xe.key)||null,te(j,ee,xe,Ze);case Se:return xe=or(xe),se(ee,j,ie,xe,Ze)}if(He(xe)||pe(xe))return ee=ee.get(ie)||null,le(j,ee,xe,Ze,null);if(typeof xe.then=="function")return se(ee,j,ie,lu(xe),Ze);if(xe.$$typeof===he)return se(ee,j,ie,au(j,xe),Ze);cu(j,xe)}return null}function Fe(ee,j,ie,xe){for(var Ze=null,Ct=null,at=j,lt=j=0,dn=null;at!==null&&lt<ie.length;lt++){at.index>lt?(dn=at,at=null):dn=at.sibling;var Ot=$(ee,at,ie[lt],xe);if(Ot===null){at===null&&(at=dn);break}t&&at&&Ot.alternate===null&&i(ee,at),j=f(Ot,j,lt),Ct===null?Ze=Ot:Ct.sibling=Ot,Ct=Ot,at=dn}if(lt===ie.length)return r(ee,at),bt&&Ma(ee,lt),Ze;if(at===null){for(;lt<ie.length;lt++)at=ye(ee,ie[lt],xe),at!==null&&(j=f(at,j,lt),Ct===null?Ze=at:Ct.sibling=at,Ct=at);return bt&&Ma(ee,lt),Ze}for(at=o(at);lt<ie.length;lt++)dn=se(at,ee,lt,ie[lt],xe),dn!==null&&(t&&(Ot=dn.alternate,Ot!==null&&at.delete(Ot.key===null?lt:Ot.key)),j=f(dn,j,lt),Ct===null?Ze=dn:Ct.sibling=dn,Ct=dn);return t&&at.forEach(function(Ts){return i(ee,Ts)}),bt&&Ma(ee,lt),Ze}function et(ee,j,ie,xe){if(ie==null)throw Error(a(151));for(var Ze=null,Ct=null,at=j,lt=j=0,dn=null,Ot=ie.next();at!==null&&!Ot.done;lt++,Ot=ie.next()){at.index>lt?(dn=at,at=null):dn=at.sibling;var Ts=$(ee,at,Ot.value,xe);if(Ts===null){at===null&&(at=dn);break}t&&at&&Ts.alternate===null&&i(ee,at),j=f(Ts,j,lt),Ct===null?Ze=Ts:Ct.sibling=Ts,Ct=Ts,at=dn}if(Ot.done)return r(ee,at),bt&&Ma(ee,lt),Ze;if(at===null){for(;!Ot.done;lt++,Ot=ie.next())Ot=ye(ee,Ot.value,xe),Ot!==null&&(j=f(Ot,j,lt),Ct===null?Ze=Ot:Ct.sibling=Ot,Ct=Ot);return bt&&Ma(ee,lt),Ze}for(at=o(at);!Ot.done;lt++,Ot=ie.next())Ot=se(at,ee,lt,Ot.value,xe),Ot!==null&&(t&&(dn=Ot.alternate,dn!==null&&at.delete(dn.key===null?lt:dn.key)),j=f(Ot,j,lt),Ct===null?Ze=Ot:Ct.sibling=Ot,Ct=Ot);return t&&at.forEach(function(PT){return i(ee,PT)}),bt&&Ma(ee,lt),Ze}function vt(ee,j,ie,xe){if(typeof ie=="object"&&ie!==null&&ie.type===G&&ie.key===null&&ie.props.ref===void 0&&(ie=ie.props.children),typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case D:e:{for(var Ze=ie.key;j!==null;){if(j.key===Ze){if(Ze=ie.type,Ze===G){if(j.tag===7){r(ee,j.sibling),xe=u(j,ie.props.children),rs(xe,ie),xe.return=ee,ee=xe;break e}}else if(j.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===Se&&or(Ze)===j.type){r(ee,j.sibling),xe=u(j,ie.props),rs(xe,ie),xe.return=ee,ee=xe;break e}r(ee,j);break}else i(ee,j);j=j.sibling}ie.type===G?(xe=er(ie.props.children,ee.mode,xe,ie.key),rs(xe,ie),xe.return=ee,ee=xe):(xe=$c(ie.type,ie.key,ie.props,null,ee.mode,xe),rs(xe,ie),xe.return=ee,ee=xe)}return x(ee);case N:e:{for(Ze=ie.key;j!==null;){if(j.key===Ze)if(j.tag===4&&j.stateNode.containerInfo===ie.containerInfo&&j.stateNode.implementation===ie.implementation){r(ee,j.sibling),xe=u(j,ie.children||[]),xe.return=ee,ee=xe;break e}else{r(ee,j);break}else i(ee,j);j=j.sibling}xe=kd(ie,ee.mode,xe),xe.return=ee,ee=xe}return x(ee);case Se:return ie=or(ie),vt(ee,j,ie,xe)}if(He(ie))return Fe(ee,j,ie,xe);if(pe(ie)){if(Ze=pe(ie),typeof Ze!="function")throw Error(a(150));return ie=Ze.call(ie),et(ee,j,ie,xe)}if(typeof ie.then=="function")return vt(ee,j,lu(ie),xe);if(ie.$$typeof===he)return vt(ee,j,au(ee,ie),xe);cu(ee,ie)}return typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint"?(ie=""+ie,j!==null&&j.tag===6?(r(ee,j.sibling),xe=u(j,ie),xe.return=ee,ee=xe):(r(ee,j),xe=Hd(ie,ee.mode,xe),xe.return=ee,ee=xe),x(ee)):r(ee,j)}return function(ee,j,ie,xe){try{wl=0;var Ze=vt(ee,j,ie,xe);return Jr=null,Ze}catch(at){if(at===$r||at===ru)throw at;var Ct=Zn(29,at,null,ee.mode);return Ct.lanes=xe,Ct.return=ee,Ct}finally{}}}var cr=uv(!0),fv=uv(!1),os=!1;function Qd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function $d(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ls(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function cs(t,i,r){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Bt&2)!==0){var u=o.pending;return u===null?i.next=i:(i.next=u.next,u.next=i),o.pending=i,i=Qc(t),Y_(t,null,r),i}return Kc(t,o,i,r),Qc(t)}function Cl(t,i,r){if(i=i.updateQueue,i!==null&&(i=i.shared,(r&4194048)!==0)){var o=i.lanes;o&=t.pendingLanes,r|=o,i.lanes=r,Q(t,r)}}function Jd(t,i){var r=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,r===o)){var u=null,f=null;if(r=r.firstBaseUpdate,r!==null){do{var x={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,r=r.next}while(r!==null);f===null?u=f=i:f=f.next=i}else u=f=i;r={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=r;return}t=r.lastBaseUpdate,t===null?r.firstBaseUpdate=i:t.next=i,r.lastBaseUpdate=i}var eh=!1;function Rl(){if(eh){var t=Qr;if(t!==null)throw t}}function Nl(t,i,r,o){eh=!1;var u=t.updateQueue;os=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var z=T,te=z.next;z.next=null,x===null?f=te:x.next=te,x=z;var le=t.alternate;le!==null&&(le=le.updateQueue,T=le.lastBaseUpdate,T!==x&&(T===null?le.firstBaseUpdate=te:T.next=te,le.lastBaseUpdate=z))}if(f!==null){var ye=u.baseState;x=0,le=te=z=null,T=f;do{var $=T.lane&-536870913,se=$!==T.lane;if(se?(wt&$)===$:(o&$)===$){$!==0&&$===sr&&(eh=!0),le!==null&&(le=le.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});e:{var Fe=t,et=T;$=i;var vt=r;switch(et.tag){case 1:if(Fe=et.payload,typeof Fe=="function"){ye=Fe.call(vt,ye,$);break e}ye=Fe;break e;case 3:Fe.flags=Fe.flags&-65537|128;case 0:if(Fe=et.payload,$=typeof Fe=="function"?Fe.call(vt,ye,$):Fe,$==null)break e;ye=B({},ye,$);break e;case 2:os=!0}}$=T.callback,$!==null&&(t.flags|=64,se&&(t.flags|=8192),se=u.callbacks,se===null?u.callbacks=[$]:se.push($))}else se={lane:$,tag:T.tag,payload:T.payload,callback:T.callback,next:null},le===null?(te=le=se,z=ye):le=le.next=se,x|=$;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;se=T,T=se.next,se.next=null,u.lastBaseUpdate=se,u.shared.pending=null}}while(!0);le===null&&(z=ye),u.baseState=z,u.firstBaseUpdate=te,u.lastBaseUpdate=le,f===null&&(u.shared.lanes=0),gs|=x,t.lanes=x,t.memoizedState=ye}}function dv(t,i){if(typeof t!="function")throw Error(a(191,t));t.call(i)}function hv(t,i){var r=t.callbacks;if(r!==null)for(t.callbacks=null,t=0;t<r.length;t++)dv(r[t],i)}var us=ot(null),uu=ot(0);function pv(t,i){t=Da,Ie(uu,t),Ie(us,i),Da=t|i.baseLanes}function th(){Ie(uu,Da),Ie(us,us.current)}function nh(){Da=uu.current,nt(us),nt(uu)}var Cn=ot(null),On=null;function fs(t){var i=t.alternate;Ie(Rn,Rn.current&1),Ie(Cn,t),On===null&&(i===null||us.current!==null||i.memoizedState!==null)&&(On=t)}function ih(t){Ie(Rn,Rn.current),Ie(Cn,t),On===null&&(On=t)}function mv(t){t.tag===22?(Ie(Rn,Rn.current),Ie(Cn,t),On===null&&(On=t)):ds()}function ds(){Ie(Rn,Rn.current),Ie(Cn,Cn.current)}function li(t){nt(Cn),On===t&&(On=null),nt(Rn)}var Rn=ot(0);function Dl(t,i){Ie(Cn,Cn.current),Ie(Rn,i)}function ah(t){nt(Rn),nt(Cn),On===t&&(On=null)}function fu(t){for(var i=t;i!==null;){if(i.tag===13){var r=i.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||Ap(r)||wp(r)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!=="independent"){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var wa=0,_t=null,Xt=null,un=null,du=!1,eo=!1,ur=!1,hu=0,Ul=0,to=null,iM=0;function nn(){throw Error(a(321))}function sh(t,i){if(i===null)return!1;for(var r=0;r<i.length&&r<t.length;r++)if(!oi(t[r],i[r]))return!1;return!0}function rh(t,i,r,o,u,f){return wa=f,_t=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ce.H=t===null||t.memoizedState===null?$v:Jv,ur=!1,f=r(o,u),ur=!1,eo&&(f=_v(i,r,o,u)),gv(t),f}function gv(t){Ce.H=yu;var i=Xt!==null&&Xt.next!==null;if(wa=0,un=Xt=_t=null,du=!1,Ul=0,to=null,i)throw Error(a(300));t===null||fn||(t=t.dependencies,t!==null&&iu(t)&&(fn=!0))}function _v(t,i,r,o){_t=t;var u=0;do{if(eo&&(to=null),Ul=0,eo=!1,25<=u)throw Error(a(301));if(u+=1,un=Xt=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Ce.H=fM,f=i(r,o)}while(eo);return f}function aM(){var t=Ce.H,i=t.useState()[0];return i=typeof i.then=="function"?Ll(i):i,t=t.useState()[0],(Xt!==null?Xt.memoizedState:null)!==t&&(_t.flags|=1024),i}function oh(){var t=hu!==0;return hu=0,t}function lh(t,i,r){i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~r}function ch(t){if(du){for(t=t.memoizedState;t!==null;){var i=t.queue;i!==null&&(i.pending=null),t=t.next}du=!1}wa=0,un=Xt=_t=null,eo=!1,Ul=hu=0,to=null}function kn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?_t.memoizedState=un=t:un=un.next=t,un}function on(){if(Xt===null){var t=_t.alternate;t=t!==null?t.memoizedState:null}else t=Xt.next;var i=un===null?_t.memoizedState:un.next;if(i!==null)un=i,Xt=t;else{if(t===null)throw _t.alternate===null?Error(a(467)):Error(a(310));Xt=t,t={memoizedState:Xt.memoizedState,baseState:Xt.baseState,baseQueue:Xt.baseQueue,queue:Xt.queue,next:null},un===null?_t.memoizedState=un=t:un=un.next=t}return un}function pu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ll(t){var i=Ul;return Ul+=1,to===null&&(to=[]),t=ov(to,t,i),i=_t,(un===null?i.memoizedState:un.next)===null&&(i=i.alternate,Ce.H=i===null||i.memoizedState===null?$v:Jv),t}function mu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Ll(t);if(t.$$typeof===Y)return;if(t.$$typeof===he)return wn(t)}throw Error(a(438,String(t)))}function uh(t){var i=null,r=_t.updateQueue;if(r!==null&&(i=r.memoCache),i==null){var o=_t.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(i={data:o.data.map(function(u){return u.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),r===null&&(r=pu(),_t.updateQueue=r),r.memoCache=i,r=i.data[i.index],r===void 0)for(r=i.data[i.index]=Array(t),o=0;o<t;o++)r[o]=Je;return i.index++,r}function Ca(t,i){return typeof i=="function"?i(t):i}function gu(t){var i=on();return fh(i,Xt,t)}function fh(t,i,r){var o=t.queue;if(o===null)throw Error(a(311));o.lastRenderedReducer=r;var u=t.baseQueue,f=o.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}i.baseQueue=u=f,o.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{i=u.next;var T=x=null,z=null,te=i,le=!1;do{var ye=te.lane&-536870913;if(ye!==te.lane?(wt&ye)===ye:(wa&ye)===ye){var $=te.revertLane;if($===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null}),ye===sr&&(le=!0);else if((wa&$)===$){te=te.next,$===sr&&(le=!0);continue}else ye={lane:0,revertLane:te.revertLane,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},z===null?(T=z=ye,x=f):z=z.next=ye,_t.lanes|=$,gs|=$;ye=te.action,ur&&r(f,ye),f=te.hasEagerState?te.eagerState:r(f,ye)}else $={lane:ye,revertLane:te.revertLane,gesture:te.gesture,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},z===null?(T=z=$,x=f):z=z.next=$,_t.lanes|=ye,gs|=ye;te=te.next}while(te!==null&&te!==i);if(z===null?x=f:z.next=T,!oi(f,t.memoizedState)&&(fn=!0,le&&(r=Qr,r!==null)))throw r;t.memoizedState=f,t.baseState=x,t.baseQueue=z,o.lastRenderedState=f}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function dh(t){var i=on(),r=i.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=t;var o=r.dispatch,u=r.pending,f=i.memoizedState;if(u!==null){r.pending=null;var x=u=u.next;do f=t(f,x.action),x=x.next;while(x!==u);oi(f,i.memoizedState)||(fn=!0),i.memoizedState=f,i.baseQueue===null&&(i.baseState=f),r.lastRenderedState=f}return[f,o]}function vv(t,i,r){var o=_t,u=on(),f=bt;if(f){if(r===void 0)throw Error(a(407));r=r()}else r=i();var x=!oi((Xt||u).memoizedState,r);if(x&&(u.memoizedState=r,fn=!0),u=u.queue,mh(bv.bind(null,o,u,t),[t]),t=u.getSnapshot!==i||x||un!==null&&(un.memoizedState.tag&1)!==0,no(t?9:8,{destroy:void 0},yv.bind(null,o,u,r,i),null),t){if(o.flags|=2048,Yt===null)throw Error(a(349));f||(wa&127)!==0||xv(o,i,r)}return r}function xv(t,i,r){t.flags|=16384,t={getSnapshot:i,value:r},i=_t.updateQueue,i===null?(i=pu(),_t.updateQueue=i,i.stores=[t]):(r=i.stores,r===null?i.stores=[t]:r.push(t))}function yv(t,i,r,o){i.value=r,i.getSnapshot=o,Sv(i)&&Ev(t)}function bv(t,i,r){return r(function(){Sv(i)&&Ev(t)})}function Sv(t){var i=t.getSnapshot;t=t.value;try{var r=i();return!oi(t,r)}catch{return!0}}function Ev(t){var i=Js(t,2);i!==null&&Jn(i,t,2)}function hh(t){var i=kn();if(typeof t=="function"){var r=t;if(t=r(),ur){rn(!0);try{r()}finally{rn(!1)}}}return i.memoizedState=i.baseState=t,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:t},i}function Mv(t,i,r,o){return t.baseState=r,fh(t,Xt,typeof o=="function"?o:Ca)}function sM(t,i,r,o,u){if(xu(t))throw Error(a(485));if(t=i.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};Ce.T!==null?r(!0):f.isTransition=!1,o(f),r=i.pending,r===null?(f.next=i.pending=f,Tv(i,f)):(f.next=r.next,i.pending=r.next=f)}}function Tv(t,i){var r=i.action,o=i.payload,u=t.state;if(i.isTransition){var f=Ce.T,x={};x.types=f!==null?f.types:null,Ce.T=x;try{var T=r(u,o),z=Ce.S;z!==null&&z(x,T),Av(t,i,T)}catch(te){ph(t,i,te)}finally{f!==null&&x.types!==null&&(f.types=x.types),Ce.T=f}}else try{f=r(u,o),Av(t,i,f)}catch(te){ph(t,i,te)}}function Av(t,i,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(o){wv(t,i,o)},function(o){return ph(t,i,o)}):wv(t,i,r)}function wv(t,i,r){i.status="fulfilled",i.value=r,Cv(i),t.state=r,i=t.pending,i!==null&&(r=i.next,r===i?t.pending=null:(r=r.next,i.next=r,Tv(t,r)))}function ph(t,i,r){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do i.status="rejected",i.reason=r,Cv(i),i=i.next;while(i!==o)}t.action=null}function Cv(t){t=t.listeners;for(var i=0;i<t.length;i++)(0,t[i])()}function Rv(t,i){return i}function Nv(t,i){if(bt){var r=Yt.formState;if(r!==null){e:{var o=_t;if(bt){if(Kt){t:{for(var u=Kt,f=Ti;u.nodeType!==8;){if(!f){u=null;break t}if(u=wi(u.nextSibling),u===null){u=null;break t}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Kt=wi(u.nextSibling),o=u.data==="F!";break e}}as(o)}o=!1}o&&(i=r[0])}}return r=kn(),r.memoizedState=r.baseState=i,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rv,lastRenderedState:i},r.queue=o,r=Zv.bind(null,_t,o),o.dispatch=r,o=hh(!1),f=yh.bind(null,_t,!1,o.queue),o=kn(),u={state:i,dispatch:null,action:t,pending:null},o.queue=u,r=sM.bind(null,_t,u,f,r),u.dispatch=r,o.memoizedState=t,[i,r,!1]}function Dv(t){var i=on();return Uv(i,Xt,t)}function Uv(t,i,r){if(i=fh(t,i,Rv)[0],t=gu(Ca)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var o=Ll(i)}catch(x){throw x===$r?ru:x}else o=i;i=on();var u=i.queue,f=u.dispatch;return r!==i.memoizedState&&(_t.flags|=2048,no(9,{destroy:void 0},rM.bind(null,u,r),null)),[o,f,t]}function rM(t,i){t.action=i}function Lv(t){var i=on(),r=Xt;if(r!==null)return Uv(i,r,t);on(),i=i.memoizedState,r=on();var o=r.queue.dispatch;return r.memoizedState=t,[i,o,!1]}function no(t,i,r,o){return t={tag:t,create:r,deps:o,inst:i,next:null},i=_t.updateQueue,i===null&&(i=pu(),_t.updateQueue=i),r=i.lastEffect,r===null?i.lastEffect=t.next=t:(o=r.next,r.next=t,t.next=o,i.lastEffect=t),t}function Ov(){return on().memoizedState}function _u(t,i,r,o){var u=kn();_t.flags|=t,u.memoizedState=no(1|i,{destroy:void 0},r,o===void 0?null:o)}function vu(t,i,r,o){var u=on();o=o===void 0?null:o;var f=u.memoizedState.inst;Xt!==null&&o!==null&&sh(o,Xt.memoizedState.deps)?u.memoizedState=no(i,f,r,o):(_t.flags|=t,u.memoizedState=no(1|i,f,r,o))}function Iv(t,i){_u(8390656,8,t,i)}function mh(t,i){vu(2048,8,t,i)}function oM(t){_t.flags|=4;var i=_t.updateQueue;if(i===null)i=pu(),_t.updateQueue=i,i.events=[t];else{var r=i.events;r===null?i.events=[t]:r.push(t)}}function Pv(t){var i=on().memoizedState;return oM({ref:i,nextImpl:t}),function(){if((Bt&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function zv(t,i){return vu(4,2,t,i)}function Bv(t,i){return vu(4,4,t,i)}function Fv(t,i){if(typeof i=="function"){t=t();var r=i(t);return function(){typeof r=="function"?r():i(null)}}if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Hv(t,i,r){r=r!=null?r.concat([t]):null,vu(4,4,Fv.bind(null,i,t),r)}function gh(){}function kv(t,i){var r=on();i=i===void 0?null:i;var o=r.memoizedState;return i!==null&&sh(i,o[1])?o[0]:(r.memoizedState=[t,i],t)}function Vv(t,i){var r=on();i=i===void 0?null:i;var o=r.memoizedState;if(i!==null&&sh(i,o[1]))return o[0];if(o=t(),ur){rn(!0);try{t()}finally{rn(!1)}}return r.memoizedState=[o,i],o}function _h(t,i,r){return r===void 0||(wa&1073741824)!==0&&(wt&261930)===0?t.memoizedState=i:(t.memoizedState=r,t=$0(),_t.lanes|=t,gs|=t,r)}function Gv(t,i,r,o){return oi(r,i)?r:us.current!==null?(t=_h(t,r,o),oi(t,i)||(fn=!0),t):(wa&106)===0||(wa&1073741824)!==0&&(wt&261930)===0?(fn=!0,t.memoizedState=r):(t=$0(),_t.lanes|=t,gs|=t,i)}function jv(t,i,r,o,u){var f=Le.p;Le.p=f!==0&&8>f?f:8;var x=Ce.T,T={};T.types=x!==null?x.types:null,Ce.T=T,yh(t,!1,i,r);try{var z=u(),te=Ce.S;if(te!==null&&te(T,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var le=nM(z,o);Ol(t,i,le,di(t))}else Ol(t,i,o,di(t))}catch(ye){Ol(t,i,{then:function(){},status:"rejected",reason:ye},di())}finally{Le.p=f,x!==null&&T.types!==null&&(x.types=T.types),Ce.T=x}}function lM(){}function vh(t,i,r,o){if(t.tag!==5)throw Error(a(476));var u=Xv(t).queue;jv(t,u,i,St,r===null?lM:function(){return qv(t),r(o)})}function Xv(t){var i=t.memoizedState;if(i!==null)return i;i={memoizedState:St,baseState:St,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:St},next:null};var r={};return i.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:r},next:null},t.memoizedState=i,t=t.alternate,t!==null&&(t.memoizedState=i),i}function qv(t){var i=Xv(t);i.next===null&&(i=t.alternate.memoizedState),Ol(t,i.next.queue,{},di())}function xh(){return wn(So)}function Wv(){return on().memoizedState}function Yv(){return on().memoizedState}function cM(t){for(var i=t.return;i!==null;){switch(i.tag){case 24:case 3:var r=di();t=ls(r);var o=cs(i,t,r);o!==null&&(Jn(o,i,r),Cl(o,i,r)),i={cache:Wd()},t.payload=i;return}i=i.return}}function uM(t,i,r){var o=di();r={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},xu(t)?Kv(i,r):(r=Bd(t,i,r,o),r!==null&&(Jn(r,t,o),Qv(r,i,o)))}function Zv(t,i,r){var o=di();Ol(t,i,r,o)}function Ol(t,i,r,o){var u={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(xu(t))Kv(i,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=i.lastRenderedReducer,f!==null))try{var x=i.lastRenderedState,T=f(x,r);if(u.hasEagerState=!0,u.eagerState=T,oi(T,x))return Kc(t,i,u,0),Yt===null&&Zc(),!1}catch{}finally{}if(r=Bd(t,i,u,o),r!==null)return Jn(r,t,o),Qv(r,i,o),!0}return!1}function yh(t,i,r,o){if(o={lane:2,revertLane:up(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},xu(t)){if(i)throw Error(a(479))}else i=Bd(t,r,o,2),i!==null&&Jn(i,t,2)}function xu(t){var i=t.alternate;return t===_t||i!==null&&i===_t}function Kv(t,i){eo=du=!0;var r=t.pending;r===null?i.next=i:(i.next=r.next,r.next=i),t.pending=i}function Qv(t,i,r){if((r&4194048)!==0){var o=i.lanes;o&=t.pendingLanes,r|=o,i.lanes=r,Q(t,r)}}var yu={readContext:wn,use:mu,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},$v={readContext:wn,use:mu,useCallback:function(t,i){return kn().memoizedState=[t,i===void 0?null:i],t},useContext:wn,useEffect:Iv,useImperativeHandle:function(t,i,r){r=r!=null?r.concat([t]):null,_u(4194308,4,Fv.bind(null,i,t),r)},useLayoutEffect:function(t,i){return _u(4194308,4,t,i)},useInsertionEffect:function(t,i){_u(4,2,t,i)},useMemo:function(t,i){var r=kn();i=i===void 0?null:i;var o=t();if(ur){rn(!0);try{t()}finally{rn(!1)}}return r.memoizedState=[o,i],o},useReducer:function(t,i,r){var o=kn();if(r!==void 0){var u=r(i);if(ur){rn(!0);try{r(i)}finally{rn(!1)}}}else u=i;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=uM.bind(null,_t,t),[o.memoizedState,t]},useRef:function(t){var i=kn();return t={current:t},i.memoizedState=t},useState:function(t){t=hh(t);var i=t.queue,r=Zv.bind(null,_t,i);return i.dispatch=r,[t.memoizedState,r]},useDebugValue:gh,useDeferredValue:function(t,i){var r=kn();return _h(r,t,i)},useTransition:function(){var t=hh(!1);return t=jv.bind(null,_t,t.queue,!0,!1),kn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,i,r){var o=_t,u=kn();if(bt){if(r===void 0)throw Error(a(407));r=r()}else{if(r=i(),Yt===null)throw Error(a(349));(wt&127)!==0||xv(o,i,r)}u.memoizedState=r;var f={value:r,getSnapshot:i};return u.queue=f,Iv(bv.bind(null,o,f,t),[t]),o.flags|=2048,no(9,{destroy:void 0},yv.bind(null,o,f,r,i),null),r},useId:function(){var t=kn(),i=Yt.identifierPrefix;if(bt){var r=ia,o=na;r=(o&~(1<<32-bn(o)-1)).toString(32)+r,i="_"+i+"R_"+r,r=hu++,0<r&&(i+="H"+r.toString(32)),i+="_"}else r=iM++,i="_"+i+"r_"+r.toString(32)+"_";return t.memoizedState=i},useHostTransitionStatus:xh,useFormState:Nv,useActionState:Nv,useOptimistic:function(t){var i=kn();i.memoizedState=i.baseState=t;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=r,i=yh.bind(null,_t,!0,r),r.dispatch=i,[t,i]},useMemoCache:uh,useCacheRefresh:function(){return kn().memoizedState=cM.bind(null,_t)},useEffectEvent:function(t){var i=kn(),r={impl:t};return i.memoizedState=r,function(){if((Bt&2)!==0)throw Error(a(440));return r.impl.apply(void 0,arguments)}}},Jv={readContext:wn,use:mu,useCallback:kv,useContext:wn,useEffect:mh,useImperativeHandle:Hv,useInsertionEffect:zv,useLayoutEffect:Bv,useMemo:Vv,useReducer:gu,useRef:Ov,useState:function(){return gu(Ca)},useDebugValue:gh,useDeferredValue:function(t,i){var r=on();return Gv(r,Xt.memoizedState,t,i)},useTransition:function(){var t=gu(Ca)[0],i=on().memoizedState;return[typeof t=="boolean"?t:Ll(t),i]},useSyncExternalStore:vv,useId:Wv,useHostTransitionStatus:xh,useFormState:Dv,useActionState:Dv,useOptimistic:function(t,i){var r=on();return Mv(r,Xt,t,i)},useMemoCache:uh,useCacheRefresh:Yv,useEffectEvent:Pv},fM={readContext:wn,use:mu,useCallback:kv,useContext:wn,useEffect:mh,useImperativeHandle:Hv,useInsertionEffect:zv,useLayoutEffect:Bv,useMemo:Vv,useReducer:dh,useRef:Ov,useState:function(){return dh(Ca)},useDebugValue:gh,useDeferredValue:function(t,i){var r=on();return Xt===null?_h(r,t,i):Gv(r,Xt.memoizedState,t,i)},useTransition:function(){var t=dh(Ca)[0],i=on().memoizedState;return[typeof t=="boolean"?t:Ll(t),i]},useSyncExternalStore:vv,useId:Wv,useHostTransitionStatus:xh,useFormState:Lv,useActionState:Lv,useOptimistic:function(t,i){var r=on();return Xt!==null?Mv(r,Xt,t,i):(r.baseState=t,[t,r.queue.dispatch])},useMemoCache:uh,useCacheRefresh:Yv,useEffectEvent:Pv};function bh(t,i,r,o){i=t.memoizedState,r=r(o,i),r=r==null?i:B({},i,r),t.memoizedState=r,t.lanes===0&&(t.updateQueue.baseState=r)}var Sh={enqueueSetState:function(t,i,r){t=t._reactInternals;var o=di(),u=ls(o);u.payload=i,r!=null&&(u.callback=r),i=cs(t,u,o),i!==null&&(Jn(i,t,o),Cl(i,t,o))},enqueueReplaceState:function(t,i,r){t=t._reactInternals;var o=di(),u=ls(o);u.tag=1,u.payload=i,r!=null&&(u.callback=r),i=cs(t,u,o),i!==null&&(Jn(i,t,o),Cl(i,t,o))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var r=di(),o=ls(r);o.tag=2,i!=null&&(o.callback=i),i=cs(t,o,r),i!==null&&(Jn(i,t,r),Cl(i,t,r))}};function e0(t,i,r,o,u,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,x):i.prototype&&i.prototype.isPureReactComponent?!yl(r,o)||!yl(u,f):!0}function t0(t,i,r,o){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(r,o),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(r,o),i.state!==t&&Sh.enqueueReplaceState(i,i.state,null)}function fr(t,i){var r=i;if("ref"in i){r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}if(t=t.defaultProps){r===i&&(r=B({},r));for(var u in t)r[u]===void 0&&(r[u]=t[u])}return r}function n0(t){Yc(t)}function i0(t){console.error(t)}function a0(t){Yc(t)}function bu(t,i){try{var r=t.onUncaughtError;r(i.value,{componentStack:i.stack})}catch(o){setTimeout(function(){throw o})}}function s0(t,i,r){try{var o=t.onCaughtError;o(r.value,{componentStack:r.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Eh(t,i,r){return r=ls(r),r.tag=3,r.payload={element:null},r.callback=function(){bu(t,i)},r}function r0(t){return t=ls(t),t.tag=3,t}function o0(t,i,r,o){var u=r.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;t.payload=function(){return u(f)},t.callback=function(){s0(i,r,o)}}var x=r.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){s0(i,r,o),typeof u!="function"&&(_s===null?_s=new Set([this]):_s.add(this));var T=o.stack;this.componentDidCatch(o.value,{componentStack:T!==null?T:""})})}function dM(t,i,r,o,u){if(r.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(i=r.alternate,i!==null&&ir(i,r,u,!0),r=Cn.current,r!==null){switch(r.tag){case 31:case 13:case 19:return On===null?Vu():r.alternate===null&&an===0&&(an=3),r.flags&=-257,r.flags|=65536,r.lanes=u,o===ou?r.flags|=16384:(i=r.updateQueue,i===null?r.updateQueue=new Set([o]):i.add(o),op(t,o,u)),!1;case 22:return r.flags|=65536,o===ou?r.flags|=16384:(i=r.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([o])},r.updateQueue=i):(r=i.retryQueue,r===null?i.retryQueue=new Set([o]):r.add(o)),op(t,o,u)),!1}throw Error(a(435,r.tag))}return op(t,o,u),Vu(),!1}if(bt)return i=Cn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=u,o!==Gd&&(t=Error(a(422),{cause:o}),El(Si(t,r)))):(o!==Gd&&(i=Error(a(423),{cause:o}),El(Si(i,r))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=Si(o,r),u=Eh(t.stateNode,o,u),Jd(t,u),an!==4&&(an=2)),!1;var f=Error(a(520),{cause:o});if(f=Si(f,r),Vl===null?Vl=[f]:Vl.push(f),an!==4&&(an=2),i===null)return!0;o=Si(o,r),r=i;do{switch(r.tag){case 3:return r.flags|=65536,t=u&-u,r.lanes|=t,t=Eh(r.stateNode,o,t),Jd(r,t),!1;case 1:if(i=r.type,f=r.stateNode,(r.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(_s===null||!_s.has(f))))return r.flags|=65536,u&=-u,r.lanes|=u,u=r0(u),o0(u,t,r,o),Jd(r,u),!1;break;case 22:if(r.memoizedState!==null)return r.flags|=65536,!1}r=r.return}while(r!==null);return!1}var Mh=Error(a(461)),fn=!1;function gn(t,i,r,o){i.child=t===null?fv(i,null,r,o):cr(i,t.child,r,o)}function l0(t,i,r,o,u){r=r.render;var f=i.ref;if("ref"in o){var x={};for(var T in o)T!=="ref"&&(x[T]=o[T])}else x=o;return ar(i),o=rh(t,i,r,x,f,u),T=oh(),t!==null&&!fn?(lh(t,i,u),Ra(t,i,u)):(bt&&T&&eu(i),i.flags|=1,gn(t,i,o,u),i.child)}function c0(t,i,r,o,u){if(t===null){var f=r.type;return typeof f=="function"&&!Fd(f)&&f.defaultProps===void 0&&r.compare===null?(i.tag=15,i.type=f,u0(t,i,f,o,u)):(t=$c(r.type,null,o,i,i.mode,u),t.ref=i.ref,t.return=i,i.child=t)}if(f=t.child,!Uh(t,u)){var x=f.memoizedProps;if(r=r.compare,r=r!==null?r:yl,r(x,o)&&t.ref===i.ref)return Ra(t,i,u)}return i.flags|=1,t=Ea(f,o),t.ref=i.ref,t.return=i,i.child=t}function u0(t,i,r,o,u){if(t!==null){var f=t.memoizedProps;if(yl(f,o)&&t.ref===i.ref)if(fn=!1,i.pendingProps=o=f,Uh(t,u))(t.flags&131072)!==0&&(fn=!0);else return i.lanes=t.lanes,Ra(t,i,u)}return Th(t,i,r,o,u)}function f0(t,i,r,o){var u=o.children,f=t!==null?t.memoizedState:null;if(t===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((i.flags&128)!==0){if(f=f!==null?f.baseLanes|r:r,t!==null){for(o=i.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,i.child=null;return d0(t,i,f,r,o)}if((r&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},t!==null&&su(i,f!==null?f.cachePool:null),f!==null?pv(i,f):th(),mv(i);else return o=i.lanes=536870912,d0(t,i,f!==null?f.baseLanes|r:r,r,o)}else f!==null?(su(i,f.cachePool),pv(i,f),ds(),i.memoizedState=null):(t!==null&&su(i,null),th(),ds());return gn(t,i,u,r),i.child}function Il(t,i){return t!==null&&t.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function d0(t,i,r,o,u){var f=Zd();return f=f===null?null:{parent:cn._currentValue,pool:f},i.memoizedState={baseLanes:r,cachePool:f},t!==null&&su(i,null),th(),mv(i),t!==null&&ir(t,i,o,!0),i.childLanes=u,null}function Su(t,i){return i=Eu({mode:i.mode,children:i.children},t.mode),i.ref=t.ref,t.child=i,i.return=t,i}function h0(t,i,r){return cr(i,t.child,null,r),t=Su(i,i.pendingProps),t.flags|=2,li(i),i.memoizedState=null,t}function hM(t,i,r){var o=i.pendingProps,u=(i.flags&128)!==0;if(i.flags&=-129,t===null){if(bt){if(o.mode==="hidden")return t=Su(i,o),i.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Il(null,t);if(ih(i),(t=Kt)?(t=Fx(t,Ti),t=t!==null&&t.data==="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:ns!==null?{id:na,overflow:ia}:null,retryLane:536870912,hydrationErrors:null},r=K_(t),r.return=i,i.child=r,En=i,Kt=null)):t=null,t===null)throw as(i);return i.lanes=536870912,null}return Su(i,o)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(ih(i),u)if(i.flags&256)i.flags&=-257,i=h0(t,i,r);else if(i.memoizedState!==null)i.child=t.child,i.flags|=128,i=null;else throw Error(a(558));else if(fn||ir(t,i,r,!1),u=(r&t.childLanes)!==0,fn||u){if(us.current===null){if(o=Yt,o!==null&&(x=V(o,r),x!==0&&x!==f.retryLane))throw f.retryLane=x,Js(t,x),Jn(o,t,x),Mh;Vu()}i=h0(t,i,r)}else t=f.treeContext,Kt=wi(x.nextSibling),En=i,bt=!0,is=null,Ti=!1,t!==null&&J_(i,t),i=Su(i,o),i.flags|=134221824;return i}return t=Ea(t.child,{mode:o.mode,children:o.children}),t.ref=i.ref,i.child=t,t.return=i,t}function io(t,i){var r=i.ref;if(r===null)t!==null&&t.ref!==null&&(i.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(a(284));(t===null||t.ref!==r)&&(i.flags|=4194816)}}function Th(t,i,r,o,u){return ar(i),r=rh(t,i,r,o,void 0,u),o=oh(),t!==null&&!fn?(lh(t,i,u),Ra(t,i,u)):(bt&&o&&eu(i),i.flags|=1,gn(t,i,r,u),i.child)}function p0(t,i,r,o,u,f){return ar(i),i.updateQueue=null,r=_v(i,o,r,u),gv(t),o=oh(),t!==null&&!fn?(lh(t,i,f),Ra(t,i,f)):(bt&&o&&eu(i),i.flags|=1,gn(t,i,r,f),i.child)}function m0(t,i,r,o,u){if(ar(i),i.stateNode===null){var f=Wr,x=r.contextType;typeof x=="object"&&x!==null&&(f=wn(x)),f=new r(o,f),i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Sh,i.stateNode=f,f._reactInternals=i,f=i.stateNode,f.props=o,f.state=i.memoizedState,f.refs={},Qd(i),x=r.contextType,f.context=typeof x=="object"&&x!==null?wn(x):Wr,f.state=i.memoizedState,x=r.getDerivedStateFromProps,typeof x=="function"&&(bh(i,r,x,o),f.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&Sh.enqueueReplaceState(f,f.state,null),Nl(i,o,f,u),Rl(),f.state=i.memoizedState),typeof f.componentDidMount=="function"&&(i.flags|=4194308),o=!0}else if(t===null){f=i.stateNode;var T=i.memoizedProps,z=fr(r,T);f.props=z;var te=f.context,le=r.contextType;x=Wr,typeof le=="object"&&le!==null&&(x=wn(le));var ye=r.getDerivedStateFromProps;le=typeof ye=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=i.pendingProps!==T,le||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||te!==x)&&t0(i,f,o,x),os=!1;var $=i.memoizedState;f.state=$,Nl(i,o,f,u),Rl(),te=i.memoizedState,T||$!==te||os?(typeof ye=="function"&&(bh(i,r,ye,o),te=i.memoizedState),(z=os||e0(i,r,z,o,$,te,x))?(le||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(i.flags|=4194308)):(typeof f.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=o,i.memoizedState=te),f.props=o,f.state=te,f.context=x,o=z):(typeof f.componentDidMount=="function"&&(i.flags|=4194308),o=!1)}else{f=i.stateNode,$d(t,i),x=i.memoizedProps,le=fr(r,x),f.props=le,ye=i.pendingProps,$=f.context,te=r.contextType,z=Wr,typeof te=="object"&&te!==null&&(z=wn(te)),T=r.getDerivedStateFromProps,(te=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==ye||$!==z)&&t0(i,f,o,z),os=!1,$=i.memoizedState,f.state=$,Nl(i,o,f,u),Rl();var se=i.memoizedState;x!==ye||$!==se||os||t!==null&&t.dependencies!==null&&iu(t.dependencies)?(typeof T=="function"&&(bh(i,r,T,o),se=i.memoizedState),(le=os||e0(i,r,le,o,$,se,z)||t!==null&&t.dependencies!==null&&iu(t.dependencies))?(te||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,se,z),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,se,z)),typeof f.componentDidUpdate=="function"&&(i.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&$===t.memoizedState||(i.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&$===t.memoizedState||(i.flags|=1024),i.memoizedProps=o,i.memoizedState=se),f.props=o,f.state=se,f.context=z,o=le):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&$===t.memoizedState||(i.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&$===t.memoizedState||(i.flags|=1024),o=!1)}return f=o,io(t,i),o=(i.flags&128)!==0,f||o?(f=i.stateNode,r=o&&typeof r.getDerivedStateFromError!="function"?null:f.render(),i.flags|=1,t!==null&&o?(i.child=cr(i,t.child,null,u),i.child=cr(i,null,r,u)):gn(t,i,r,u),i.memoizedState=f.state,t=i.child):t=Ra(t,i,u),t}function g0(t,i,r,o){return tr(),i.flags|=256,gn(t,i,r,o),i.child}var Ah={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wh(t){return{baseLanes:t,cachePool:sv()}}function Ch(t,i,r){return t=t!==null?t.childLanes&~r:0,i&&(t|=fi),t}function _0(t,i,r){var o=i.pendingProps,u=!1,f=(i.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(Rn.current&2)!==0),x&&(u=!0,i.flags&=-129),x=(i.flags&32)!==0,i.flags&=-33,t===null){if(bt){if(u?fs(i):ds(),(t=Kt)?(t=Fx(t,Ti),t=t!==null&&t.data!=="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:ns!==null?{id:na,overflow:ia}:null,retryLane:536870912,hydrationErrors:null},r=K_(t),r.return=i,i.child=r,En=i,Kt=null)):t=null,t===null)throw as(i);return wp(t)?i.lanes=32:i.lanes=536870912,null}return f=o.children,o=o.fallback,u?(ds(),u=i.mode,f=Eu({mode:"hidden",children:f},u),o=er(o,u,r,null),f.return=i,o.return=i,f.sibling=o,i.child=f,o=i.child,o.memoizedState=wh(r),o.childLanes=Ch(t,x,r),i.memoizedState=Ah,Il(null,o)):(fs(i),Rh(i,f))}var T=t.memoizedState;if(T!==null){var z=T.dehydrated;if(z!==null)return pM(t,i,f,x,o,z,T,r)}return u?(ds(),u=o.fallback,f=i.mode,T=t.child,z=T.sibling,o=Ea(T,{mode:"hidden",children:o.children}),o.subtreeFlags=T.subtreeFlags&1206910976,z!==null?u=Ea(z,u):(u=er(u,f,r,null),u.flags|=2),u.return=i,o.return=i,o.sibling=u,i.child=o,Il(null,o),o=i.child,u=t.child.memoizedState,u===null?u=wh(r):(f=u.cachePool,f!==null?(T=cn._currentValue,f=f.parent!==T?{parent:T,pool:T}:f):f=sv(),u={baseLanes:u.baseLanes|r,cachePool:f}),o.memoizedState=u,o.childLanes=Ch(t,x,r),i.memoizedState=Ah,Il(t.child,o)):(fs(i),r=t.child,t=r.sibling,r=Ea(r,{mode:"visible",children:o.children}),r.return=i,r.sibling=null,t!==null&&(x=i.deletions,x===null?(i.deletions=[t],i.flags|=16):x.push(t)),i.child=r,i.memoizedState=null,r)}function Rh(t,i){return i=Eu({mode:"visible",children:i},t.mode),i.return=t,t.child=i}function Eu(t,i){return t=Zn(22,t,null,i),t.lanes=0,t}function Mu(t,i,r){return cr(i,t.child,null,r),t=Rh(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function pM(t,i,r,o,u,f,x,T){if(r)return i.flags&256?(fs(i),i.flags&=-257,Mu(t,i,T)):i.memoizedState!==null?(ds(),i.child=t.child,i.flags|=128,null):(ds(),f=u.fallback,x=i.mode,u=Eu({mode:"visible",children:u.children},x),f=er(f,x,T,null),f.flags|=2,u.return=i,f.return=i,u.sibling=f,i.child=u,cr(i,t.child,null,T),u=i.child,u.memoizedState=wh(T),u.childLanes=Ch(t,o,T),i.memoizedState=Ah,Il(null,u));if(fs(i),wp(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var z=o.dgst;return o=z,o!==""&&(u=Error(a(419)),u.stack="",u.digest=o,El({value:u,source:null,stack:null})),Mu(t,i,T)}if(fn||ir(t,i,T,!1),o=(T&t.childLanes)!==0,fn||o){if(us.current!==null)return Mu(t,i,T);if(o=Yt,o!==null&&(u=V(o,T),u!==0&&u!==x.retryLane))throw x.retryLane=u,Js(t,u),Jn(o,t,u),Mh;return Ap(f)||Vu(),Mu(t,i,T)}return Ap(f)?(i.flags|=192,i.child=t.child,null):(t=x.treeContext,Kt=wi(f.nextSibling),En=i,bt=!0,is=null,Ti=!1,t!==null&&J_(i,t),i=Rh(i,u.children),i.flags|=134221824,i)}function v0(t,i,r){t.lanes|=i;var o=t.alternate;o!==null&&(o.lanes|=i),nu(t.return,i,r)}function x0(t){for(var i=null;t!==null;){var r=t.alternate;r!==null&&fu(r)===null&&(i=t),t=t.sibling}return i}function Tu(t,i,r,o,u,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:o,tail:r,tailMode:u,treeForkCount:f}:(x.isBackwards=i,x.rendering=null,x.renderingStartTime=0,x.last=o,x.tail=r,x.tailMode=u,x.treeForkCount=f)}function Nh(t){var i=t.child;for(t.child=null;i!==null;){var r=i.sibling;i.sibling=t.child,t.child=i,i=r}}function Dh(t,i,r){var o=i.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var x=Rn.current;if(i.flags&128)return Dl(i,x),null;var T=(x&2)!==0;if(T?(x=x&1|2,i.flags|=128):x&=1,Dl(i,x),u==="backwards"&&t!==null?(Nh(t),gn(t,i,o,r),Nh(t)):gn(t,i,o,r),o=bt?Sl:0,!T&&t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&v0(t,r,i);else if(t.tag===19)v0(t,r,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":r=x0(i.child),r===null?(u=i.child,i.child=null):(u=r.sibling,r.sibling=null,Nh(i)),Tu(i,!0,u,null,f,o);break;case"unstable_legacy-backwards":for(r=null,u=i.child,i.child=null;u!==null;){if(t=u.alternate,t!==null&&fu(t)===null){i.child=u;break}t=u.sibling,u.sibling=r,r=u,u=t}Tu(i,!0,r,null,f,o);break;case"together":Tu(i,!1,null,null,void 0,o);break;case"independent":i.memoizedState=null;break;default:r=x0(i.child),r===null?(u=i.child,i.child=null):(u=r.sibling,r.sibling=null),Tu(i,!1,u,r,f,o)}return i.child}function y0(t,i,r){var o=i.pendingProps;return ss(i,i.type,o.value),gn(t,i,o.children,r),i.child}function Ra(t,i,r){if(t!==null&&(i.dependencies=t.dependencies),gs|=i.lanes,(r&i.childLanes)===0)if(t!==null){if(ir(t,i,r,!1),(r&i.childLanes)===0)return null}else return null;if(t!==null&&i.child!==t.child)throw Error(a(153));if(i.child!==null){for(t=i.child,r=Ea(t,t.pendingProps),i.child=r,r.return=i;t.sibling!==null;)t=t.sibling,r=r.sibling=Ea(t,t.pendingProps),r.return=i;r.sibling=null}return i.child}function Uh(t,i){return(t.lanes&i)!==0?!0:(t=t.dependencies,!!(t!==null&&iu(t)))}function mM(t,i,r){switch(i.tag){case 3:re(i,i.stateNode.containerInfo),ss(i,cn,t.memoizedState.cache),tr();break;case 27:case 5:Me(i);break;case 4:re(i,i.stateNode.containerInfo);break;case 10:ss(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,ih(i),null;break;case 13:var o=i.memoizedState;if(o!==null){if(o.dehydrated!==null)return fs(i),i.flags|=128,null;o=ir(t,i,r,!1);var u=i.child.childLanes;return o||(r&u)!==0?_0(t,i,r):(fs(i),t=Ra(t,i,r),t!==null?t.sibling:null)}fs(i);break;case 19:if(i.flags&128)return Dh(t,i,r);if(u=(t.flags&128)!==0,o=(r&i.childLanes)!==0,o||(ir(t,i,r,!1),o=(r&i.childLanes)!==0),u){if(o)return Dh(t,i,r);i.flags|=128}if(u=i.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Dl(i,Rn.current),o)break;return null;case 22:return i.lanes=0,f0(t,i,r,i.pendingProps);case 24:ss(i,cn,t.memoizedState.cache)}return Ra(t,i,r)}function b0(t,i,r){if(t!==null)if(t.memoizedProps!==i.pendingProps)fn=!0;else{if(!Uh(t,r)&&(i.flags&128)===0)return fn=!1,mM(t,i,r);fn=(t.flags&131072)!==0}else fn=!1,bt&&(i.flags&1048576)!==0&&$_(i,Sl,i.index);switch(i.lanes=0,i.tag){case 16:e:{var o=i.pendingProps;if(t=or(i.elementType),i.type=t,typeof t=="function")Fd(t)?(o=fr(t,o),i.tag=1,i=m0(null,i,t,o,r)):(i.tag=0,i=Th(null,i,t,o,r));else{if(t!=null){var u=t.$$typeof;if(u===K){i.tag=11,i=l0(null,i,t,o,r);break e}else if(u===de){i.tag=14,i=c0(null,i,t,o,r);break e}else if(u===he){i.tag=10,i.type=t,i=y0(null,i,r);break e}}throw i=Ue(t)||t,Error(a(306,i,""))}}return i;case 0:return Th(t,i,i.type,i.pendingProps,r);case 1:return o=i.type,u=fr(o,i.pendingProps),m0(t,i,o,u,r);case 3:e:{if(re(i,i.stateNode.containerInfo),t===null)throw Error(a(387));o=i.pendingProps;var f=i.memoizedState;u=f.element,$d(t,i),Nl(i,o,null,r);var x=i.memoizedState;if(o=x.cache,ss(i,cn,o),o!==f.cache&&qd(i,[cn],r,!0),Rl(),o=x.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:x.cache},i.updateQueue.baseState=f,i.memoizedState=f,i.flags&256){i=g0(t,i,o,r);break e}else if(o!==u){u=Si(Error(a(424)),i),El(u),i=g0(t,i,o,r);break e}else{switch(t=i.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Kt=wi(t.firstChild),En=i,bt=!0,is=null,Ti=!0,r=fv(i,null,o,r),i.child=r;r;)r.flags=r.flags&-3|134221824,r=r.sibling}else{if(tr(),o===u){i=Ra(t,i,r);break e}gn(t,i,o,r)}i=i.child}return i;case 26:return io(t,i),t===null?(r=qx(i.type,null,i.pendingProps,null))?i.memoizedState=r:bt||(i.stateNode=Tx(i.type,i.pendingProps,L.current,i)):i.memoizedState=qx(i.type,t.memoizedProps,i.pendingProps,t.memoizedState),null;case 27:return Me(i),t===null&&bt&&(o=i.stateNode=Vx(i.type,i.pendingProps,L.current),En=i,Ti=!0,u=Kt,ys(i.type)?(Cp=u,Kt=wi(o.firstChild)):Kt=u),gn(t,i,i.pendingProps.children,r),io(t,i),t===null&&(i.flags|=4194304),i.child;case 5:return t===null&&bt&&((u=o=Kt)&&(o=cT(o,i.type,i.pendingProps,Ti),o!==null?(i.stateNode=o,En=i,Kt=wi(o.firstChild),Ti=!1,u=!0):u=!1),u||as(i)),Me(i),u=i.type,f=i.pendingProps,x=t!==null?t.memoizedProps:null,o=f.children,xp(u,f)?o=null:x!==null&&xp(u,x)&&(i.flags|=32),i.memoizedState!==null&&(u=rh(t,i,aM,null,null,r),So._currentValue=u),io(t,i),gn(t,i,o,r),i.child;case 6:return t===null&&bt&&((t=r=Kt)&&(r=uT(r,i.pendingProps,Ti),r!==null?(i.stateNode=r,En=i,Kt=null,t=!0):t=!1),t||as(i)),null;case 13:return _0(t,i,r);case 4:return re(i,i.stateNode.containerInfo),o=i.pendingProps,t===null?i.child=cr(i,null,o,r):gn(t,i,o,r),i.child;case 11:return l0(t,i,i.type,i.pendingProps,r);case 7:return o=i.pendingProps,io(t,i),gn(t,i,o,r),i.child;case 8:return gn(t,i,i.pendingProps.children,r),i.child;case 12:return gn(t,i,i.pendingProps.children,r),i.child;case 10:return y0(t,i,r);case 9:return u=i.type._context,o=i.pendingProps.children,ar(i),u=wn(u),o=o(u),i.flags|=1,gn(t,i,o,r),i.child;case 14:return c0(t,i,i.type,i.pendingProps,r);case 15:return u0(t,i,i.type,i.pendingProps,r);case 19:return Dh(t,i,r);case 31:return hM(t,i,r);case 22:return f0(t,i,r,i.pendingProps);case 24:return ar(i),o=wn(cn),t===null?(u=Zd(),u===null&&(u=Yt,f=Wd(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=r),u=f),i.memoizedState={parent:o,cache:u},Qd(i),ss(i,cn,u)):((t.lanes&r)!==0&&($d(t,i),Nl(i,null,null,r),Rl()),u=t.memoizedState,f=i.memoizedState,u.parent!==o?(u={parent:o,cache:o},i.memoizedState=u,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=u),ss(i,cn,o)):(o=f.cache,ss(i,cn,o),o!==u.cache&&qd(i,[cn],r,!0))),gn(t,i,i.pendingProps.children,r),i.child;case 30:return i.stateNode===null&&(i.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=i.pendingProps,o.name!=null&&o.name!=="auto"?i.flags|=t===null?18882560:18874368:bt&&eu(i),t!==null&&t.memoizedProps.name!==o.name?i.flags|=4194816:io(t,i),gn(t,i,o.children,r),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function Na(t){t.flags|=4}function Lh(t,i,r,o,u){var f;if((f=(t.mode&32)!==0)&&(f=r===null?Kx(i,o):Kx(i,o)&&(o.src!==r.src||o.srcSet!==r.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(nx())t.flags|=8192;else throw lr=ou,Kd}else t.flags&=-16777217}function S0(t,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Qx(i))if(nx())t.flags|=8192;else throw lr=ou,Kd}function Au(t,i){i!==null&&(t.flags|=4),t.flags&16384&&(i=t.tag!==22?Ks():536870912,t.lanes|=i,lo|=i)}function Pl(t,i){if(!bt)switch(t.tailMode){case"visible":break;case"collapsed":for(var r=t.tail,o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?t.tail=null:r.sibling=null}}function Qt(t){var i=t.alternate!==null&&t.alternate.child===t.child,r=0,o=0;if(i)for(var u=t.child;u!==null;)r|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)r|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=r,i}function gM(t,i,r){var o=i.pendingProps;switch(Vd(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qt(i),null;case 1:return Qt(i),null;case 3:return r=i.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),i.memoizedState.cache!==o&&(i.flags|=2048),Aa(cn),be(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(Kr(i)?Na(i):t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,jd())),Qt(i),null;case 26:var u=i.type,f=i.memoizedState;return t===null?(Na(i),f!==null?(Qt(i),S0(i,f)):(Qt(i),Lh(i,u,null,o,r))):f?f!==t.memoizedState?(Na(i),Qt(i),S0(i,f)):(Qt(i),i.flags&=-16777217):(t=t.memoizedProps,t!==o&&Na(i),Qt(i),Lh(i,u,t,o,r)),null;case 27:if(_e(i),r=L.current,u=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==o&&Na(i);else{if(!o){if(i.stateNode===null)throw Error(a(166));return Qt(i),i.subtreeFlags&=-33554433,null}t=pt.current,Kr(i)?ev(i):(t=Vx(u,o,r),i.stateNode=t,Na(i))}return Qt(i),i.subtreeFlags&=-33554433,null;case 5:if(_e(i),u=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==o&&Na(i);else{if(!o){if(i.stateNode===null)throw Error(a(166));return Qt(i),i.subtreeFlags&=-33554433,null}if(f=pt.current,Kr(i))ev(i);else{var x=Wl(L.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?x.createElement("select",{is:o.is}):x.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?x.createElement(u,{is:o.is}):x.createElement(u)}}f[qe]=i,f[ze]=o;e:for(x=i.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===i)break e;for(;x.sibling===null;){if(x.return===null||x.return===i)break e;x=x.return}x.sibling.return=x.return,x=x.sibling}i.stateNode=f;e:switch(Dn(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&Na(i)}}return Qt(i),i.subtreeFlags&=-33554433,Lh(i,i.type,t===null?null:t.memoizedProps,i.pendingProps,r),null;case 6:if(t&&i.stateNode!=null)t.memoizedProps!==o&&Na(i);else{if(typeof o!="string"&&i.stateNode===null)throw Error(a(166));if(t=L.current,Kr(i)){if(t=i.stateNode,r=i.memoizedProps,o=null,u=En,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[qe]=i,t=!!(t.nodeValue===r||o!==null&&o.suppressHydrationWarning===!0||bx(t.nodeValue,r)),t||as(i,!0)}else t=Wl(t).createTextNode(o),t[qe]=i,i.stateNode=t}return Qt(i),null;case 31:if(r=i.memoizedState,t===null||t.memoizedState!==null){if(o=Kr(i),r!==null){if(t===null){if(!o)throw Error(a(318));if(t=i.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(557));t[qe]=i}else tr(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Qt(i),t=!1}else r=jd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),t=!0;if(!t)return i.flags&256?(li(i),i):(li(i),null);if((i.flags&128)!==0)throw Error(a(558))}return Qt(i),null;case 13:if(o=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Kr(i),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(a(318));if(u=i.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[qe]=i}else tr(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Qt(i),u=!1}else u=jd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return i.flags&256?(li(i),i):(li(i),null)}return li(i),(i.flags&128)!==0?(i.lanes=r,i):(r=o!==null,t=t!==null&&t.memoizedState!==null,r&&(o=i.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),r!==t&&r&&(i.child.flags|=8192),Au(i,i.updateQueue),Qt(i),null);case 4:return be(),t===null&&pp(i.stateNode.containerInfo),i.flags|=67108864,Qt(i),null;case 10:return Aa(i.type),Qt(i),null;case 19:if(ah(i),o=i.memoizedState,o===null)return Qt(i),null;if(u=(i.flags&128)!==0,f=o.rendering,f===null)if(u)Pl(o,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(f=fu(t),f!==null){for(i.flags|=128,Pl(o,!1),t=f.updateQueue,i.updateQueue=t,Au(i,t),i.subtreeFlags=0,t=r,r=i.child;r!==null;)Z_(r,t),r=r.sibling;return Dl(i,Rn.current&1|2),bt&&Ma(i,o.treeForkCount),i.child}t=t.sibling}o.tail!==null&&q()>Bu&&(i.flags|=128,u=!0,Pl(o,!1),i.lanes=4194304)}else{if(!u)if(t=fu(f),t!==null){if(i.flags|=128,u=!0,t=t.updateQueue,i.updateQueue=t,Au(i,t),Pl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!bt)return Qt(i),null}else 2*q()-o.renderingStartTime>Bu&&r!==536870912&&(i.flags|=128,u=!0,Pl(o,!1),i.lanes=4194304);o.isBackwards?(f.sibling=i.child,i.child=f):(t=o.last,t!==null?t.sibling=f:i.child=f,o.last=f)}if(o.tail!==null){t=o.tail;e:{for(r=t;r!==null;){if(r.alternate!==null){r=!1;break e}r=r.sibling}r=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=q(),t.sibling=null,f=Rn.current,f=u?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!r||bt?Dl(i,f):(r=f,Ie(Cn,i),Ie(Rn,r),On===null&&(On=i)),bt&&Ma(i,o.treeForkCount),t}return Qt(i),null;case 22:case 23:return li(i),nh(),o=i.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(i.flags|=8192):o&&(i.flags|=8192),o?(r&536870912)!==0&&(i.flags&128)===0&&(Qt(i),i.subtreeFlags&6&&(i.flags|=8192)):Qt(i),r=i.updateQueue,r!==null&&Au(i,r.retryQueue),r=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),o=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(o=i.memoizedState.cachePool.pool),o!==r&&(i.flags|=2048),t!==null&&nt(rr),null;case 24:return r=null,t!==null&&(r=t.memoizedState.cache),i.memoizedState.cache!==r&&(i.flags|=2048),Aa(cn),Qt(i),null;case 25:return null;case 30:return i.flags|=33554432,Qt(i),null}throw Error(a(156,i.tag))}function _M(t,i){switch(Vd(i),i.tag){case 1:return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return Aa(cn),be(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 26:case 27:case 5:return _e(i),null;case 31:if(i.memoizedState!==null){if(li(i),i.alternate===null)throw Error(a(340));tr()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 13:if(li(i),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(a(340));tr()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return ah(i),t=i.flags,t&65536?(i.flags=t&-65537|128,t=i.memoizedState,t!==null&&(t.rendering=null,t.tail=null),i.flags|=4,i):null;case 4:return be(),null;case 10:return Aa(i.type),null;case 22:case 23:return li(i),nh(),t!==null&&nt(rr),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 24:return Aa(cn),null;case 25:return null;default:return null}}function E0(t,i){switch(Vd(i),i.tag){case 3:Aa(cn),be();break;case 26:case 27:case 5:_e(i);break;case 4:be();break;case 31:i.memoizedState!==null&&li(i);break;case 13:li(i);break;case 19:ah(i);break;case 10:Aa(i.type);break;case 22:case 23:li(i),nh(),t!==null&&nt(rr);break;case 24:Aa(cn)}}function zl(t,i){try{var r=i.updateQueue,o=r!==null?r.lastEffect:null;if(o!==null){var u=o.next;r=u;do{if((r.tag&t)===t){o=void 0;var f=r.create,x=r.inst;o=f(),x.destroy=o}r=r.next}while(r!==u)}}catch(T){Vt(i,i.return,T)}}function hs(t,i,r){try{var o=i.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&t)===t){var x=o.inst,T=x.destroy;if(T!==void 0){x.destroy=void 0,u=i;var z=r,te=T;try{te()}catch(le){Vt(u,z,le)}}}o=o.next}while(o!==f)}}catch(le){Vt(i,i.return,le)}}function M0(t){var i=t.updateQueue;if(i!==null){var r=t.stateNode;try{hv(i,r)}catch(o){Vt(t,t.return,o)}}}function T0(t,i,r){r.props=fr(t.type,t.memoizedProps),r.state=t.memoizedState;try{r.componentWillUnmount()}catch(o){Vt(t,i,o)}}function aa(t,i){try{var r=t.ref;if(r!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var u=t.stateNode,f=ba(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Ux(f)),o=u.ref;break;case 7:if(t.stateNode===null){var x=new hi(t);_(t.child,!1,oT,x,void 0,void 0),t.stateNode=x}o=t.stateNode;break;default:o=t.stateNode}typeof r=="function"?t.refCleanup=r(o):r.current=o}}catch(T){Vt(t,i,T)}}function Nn(t,i){var r=t.ref,o=t.refCleanup;if(r!==null)if(typeof o=="function")try{o()}catch(u){Vt(t,i,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(u){Vt(t,i,u)}else r.current=null}function wu(t,i){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&i!==null)for(var r=0;r<i.length;r++)Bx(t.stateNode,i[r])}function A0(t){for(var i=t.return;i!==null&&(Ih(i)&&Bx(t.stateNode,i.stateNode),!Oh(i));)i=i.return}function Bl(t){for(var i=t.return;i!==null&&(Ih(i)&&lT(t.stateNode,i.stateNode),!Oh(i));)i=i.return}function Oh(t){return t.tag===5||t.tag===3||t.tag===27}function Ih(t){return t&&t.tag===7&&t.stateNode!==null}function Ph(t){var i=t.type,r=t.memoizedProps,o=t.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":r.autoFocus&&o.focus();break e;case"img":r.src?o.src=r.src:r.srcSet&&(o.srcset=r.srcSet)}}catch(u){Vt(t,t.return,u)}}function zh(t,i,r){try{var o=t.stateNode;GM(o,t.type,r,i),o[ze]=i}catch(u){Vt(t,t.return,u)}}function w0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ys(t.type)||t.tag===4}function Bh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||w0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ys(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Fh(t,i,r,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,i?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(u,i):(i=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,i.appendChild(u),r=r._reactRootContainer,r!=null||i.onclick!==null||(i.onclick=ta)),wu(t,o),zt=!0;else if(u!==4&&(u===27&&(wu(t,o),o=null,ys(t.type)&&(r=t.stateNode,i=null)),t=t.child,t!==null))for(Fh(t,i,r,o),t=t.sibling;t!==null;)Fh(t,i,r,o),t=t.sibling}function Cu(t,i,r,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,i?r.insertBefore(u,i):r.appendChild(u),wu(t,o),zt=!0;else if(u!==4&&(u===27&&(wu(t,o),o=null,ys(t.type)&&(r=t.stateNode)),t=t.child,t!==null))for(Cu(t,i,r,o),t=t.sibling;t!==null;)Cu(t,i,r,o),t=t.sibling}function C0(t){var i=t.stateNode,r=t.memoizedProps;try{for(var o=t.type,u=i.attributes;u.length;)i.removeAttributeNode(u[0]);Dn(i,o,r),i[qe]=t,i[ze]=r}catch(f){Vt(t,t.return,f)}}var Ru=!1,ci=null;function R0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Ru=!0)}var sa=null;function N0(){var t=sa;return sa=null,t}var Kn=0;function ao(t,i,r,o,u){return Kn=0,D0(t.child,i,r,o,u)}function D0(t,i,r,o,u){for(var f=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(o!==null){var T=Sp(x);o.push(T),T.view&&(f=!0)}else f||Sp(x).view&&(f=!0);Ru=!0,Nx(x,Kn===0?i:i+"_"+Kn,r),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||D0(t.child,i,r,o,u)&&(f=!0));t=t.sibling}return f}function ra(t,i){for(;t!==null;)t.tag===5?Dx(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||ra(t.child,i)),t=t.sibling}function Nu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Nu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var i=t.memoizedProps;if(i.name==null||i.name==="auto")throw Error(a(544));var r=i.name;i=Sa(i.default,i.share),i!=="none"&&(ao(t,r,i,null,!1)||ra(t.child,!1))}t=t.sibling}}function Hh(t,i){if(t.tag===30){var r=t.stateNode,o=t.memoizedProps,u=ba(o,r),f=Sa(o.default,r.paired?o.share:o.enter);f!=="none"?ao(t,u,f,null,!1)?(Nu(t),r.paired||i||ho(t,o.onEnter)):ra(t.child,!1):Nu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Hh(t,i),t=t.sibling;else Nu(t)}function kh(t){if(ci!==null&&ci.size!==0){var i=ci;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var r=t.memoizedProps,o=r.name;if(o!=null&&o!=="auto"){var u=i.get(o);if(u!==void 0){var f=Sa(r.default,r.share);if(f!=="none"&&(ao(t,o,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,ho(t,r.onShare)):ra(t.child,!1)),i.delete(o),i.size===0)break}}}kh(t)}t=t.sibling}}}function Vh(t){if(t.tag===30){var i=t.memoizedProps,r=ba(i,t.stateNode),o=ci!==null?ci.get(r):void 0,u=Sa(i.default,o!==void 0?i.share:i.exit);u!=="none"&&(ao(t,r,u,null,!1)?o!==void 0?(u=t.stateNode,o.paired=u,u.paired=o,ci.delete(r),ho(t,i.onShare)):ho(t,i.onExit):ra(t.child,!1)),ci!==null&&kh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Vh(t),t=t.sibling;else ci!==null&&kh(t)}function U0(t){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=ba(i,t.stateNode);i=Sa(i.default,i.update),t.flags&=-5,i!=="none"&&ao(t,r,i,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&U0(t);t=t.sibling}}function Gh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.stateNode;i.paired!==null&&(i.paired=null,ra(t.child,!1))}Gh(t)}t=t.sibling}}function Du(t){if(t.tag===30)t.stateNode.paired=null,ra(t.child,!1),Gh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Du(t),t=t.sibling;else Gh(t)}function L0(t){for(t=t.child;t!==null;)t.tag===30?ra(t.child,!1):(t.subtreeFlags&33554432)!==0&&L0(t),t=t.sibling}function jh(t,i,r,o,u,f,x){for(var T=!1;i!==null;){if(i.tag===5){var z=i.stateNode;if(f!==null&&Kn<f.length){var te=f[Kn],le=Sp(z);(te.view||le.view)&&(T=!0);var ye;if(ye=(t.flags&4)===0)if(le.clip)ye=!0;else{ye=te.rect;var $=le.rect;ye=ye.y!==$.y||ye.x!==$.x||ye.height!==$.height||ye.width!==$.width}ye&&(t.flags|=4),le.abs?le=!te.abs:(te=te.rect,le=le.rect,le=te.height!==le.height||te.width!==le.width),le&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Nx(z,Kn===0?r:r+"_"+Kn,u),T&&(t.flags&4)!==0||(sa===null&&(sa=[]),sa.push(z,Kn===0?o:o+"_"+Kn,i.memoizedProps)),Kn++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&x?t.flags|=i.flags&32:jh(t,i.child,r,o,u,f,x)&&(T=!0));i=i.sibling}return T}function O0(t,i){for(t=t.child;t!==null;){if(t.tag===30){var r=t.memoizedProps,o=t.stateNode,u=ba(r,o),f=Sa(r.default,r.update),x;x=t.memoizedState,t.memoizedState=null,o=t;var T=t.child;Kn=0,u=jh(o,T,u,u,f,x,!1),(t.flags&4)!==0&&u&&ho(t,r.onUpdate)}else(t.subtreeFlags&33554432)!==0&&O0(t);t=t.sibling}}var Mn=!1,Ht=!1,oa=!1,Xh=!1,I0=typeof WeakSet=="function"?WeakSet:Set,Tn=null,la=!1,Fl=!1,Uu=!1,qh=!1;function vM(t,i,r){if(t=t.containerInfo,_p=Eo,t=F_(t),Ud(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var f=u.anchorOffset,x=u.focusNode;u=u.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break e}var T=0,z=-1,te=-1,le=0,ye=0,$=t,se=null;t:for(;;){for(var Fe;$!==o||f!==0&&$.nodeType!==3||(z=T+f),$!==x||u!==0&&$.nodeType!==3||(te=T+u),$.nodeType===3&&(T+=$.nodeValue.length),(Fe=$.firstChild)!==null;)se=$,$=Fe;for(;;){if($===t)break t;if(se===o&&++le===f&&(z=T),se===x&&++ye===u&&(te=T),(Fe=$.nextSibling)!==null)break;$=se,se=$.parentNode}$=Fe}o=z===-1||te===-1?null:{start:z,end:te}}else o=null}o=o||{start:0,end:0}}else o=null;for(vp={focusedElem:t,selectionRange:o},Eo=!1,r=(r&335544064)===r,Tn=i,i=r?9270:1024;Tn!==null;){if(t=Tn,r&&(o=t.deletions,o!==null))for(f=0;f<o.length;f++)r&&Vh(o[f]);if(t.alternate===null&&(t.flags&2)!==0)r&&R0(t),Lu(r);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&r&&Vh(o),Lu(r);continue}else if(o!==null&&o.memoizedState!==null){r&&R0(t),Lu(r);continue}}o=t.child,(t.subtreeFlags&i)!==0&&o!==null?(o.return=t,Tn=o):(r&&U0(t),Lu(r))}}ci=null}function Lu(t){for(;Tn!==null;){var i=Tn,r=t,o=i.alternate,u=i.flags;switch(i.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&o!==null){r=void 0,u=o.memoizedProps,o=o.memoizedState;var f=i.stateNode;try{var x=fr(i.type,u);r=f.getSnapshotBeforeUpdate(x,o),f.__reactInternalSnapshotBeforeUpdate=r}catch(T){Vt(i,i.return,T)}}break;case 3:if((u&1024)!==0){if(o=i.stateNode.containerInfo,r=o.nodeType,r===9)Tp(o);else if(r===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Tp(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&o!==null&&(r=ba(o.memoizedProps,o.stateNode),u=i.memoizedProps,u=Sa(u.default,u.update),u!=="none"&&ao(o,r,u,o.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(a(163))}if(o=i.sibling,o!==null){o.return=i.return,Tn=o;break}Tn=i.return}}function P0(t,i,r){var o=r.flags;switch(r.tag){case 0:case 11:case 15:ca(t,r),o&4&&zl(5,r);break;case 1:if(ca(t,r),o&4)if(t=r.stateNode,i===null)try{t.componentDidMount()}catch(x){Vt(r,r.return,x)}else{var u=fr(r.type,i.memoizedProps);i=i.memoizedState;try{t.componentDidUpdate(u,i,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Vt(r,r.return,x)}}o&64&&M0(r),o&512&&aa(r,r.return);break;case 3:if(ca(t,r),o&64&&(t=r.updateQueue,t!==null)){if(i=null,r.child!==null)switch(r.child.tag){case 27:case 5:i=r.child.stateNode;break;case 1:i=r.child.stateNode}try{hv(t,i)}catch(x){Vt(r,r.return,x)}}break;case 27:i===null&&o&4&&C0(r);case 26:case 5:ca(t,r),i===null&&o&4&&Ph(r),o&512&&aa(r,r.return);break;case 12:ca(t,r);break;case 31:ca(t,r),o&4&&H0(t,r);break;case 13:ca(t,r),o&4&&k0(t,r),o&64&&(t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(r=NM.bind(null,r),fT(t,r))));break;case 22:if(o=r.memoizedState!==null||Mn,!o){var f=i!==null&&i.memoizedState!==null||Ht;i=Mn,u=Ht,Mn=o,(Ht=f)&&!u?(o=2,(r.subtreeFlags&8772)!==0&&(o|=1),ki(t,r,o)):ca(t,r),Mn=i,Ht=u}break;case 30:ca(t,r),o&512&&aa(r,r.return);break;case 7:o&512&&aa(r,r.return);default:ca(t,r)}}function Wh(t,i){for(t=t.child;t!==null;)z0(t,i),t=t.sibling}function z0(t,i){switch(t.tag){case 5:case 26:try{var r=t.stateNode;if(i){var o=r.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(z){Vt(t,t.return,z)}Yh(t,i);break;case 6:try{t.stateNode.nodeValue=i?"":t.memoizedProps,zt=!0}catch(z){Vt(t,t.return,z)}break;case 18:try{var T=t.stateNode;i?Rx(T,!0):Rx(t.stateNode,!1)}catch(z){Vt(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&Wh(t,i);break;default:Wh(t,i)}}function Yh(t,i){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var r=t,o=i;switch(r.tag){case 4:z0(r,o);break e;case 22:r.memoizedState===null&&Yh(r,o);break e;default:Yh(r,o)}}t=t.sibling}}function B0(t){var i=t.alternate;i!==null&&(t.alternate=null,B0(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&Ut(i)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,Qn=!1;function Fi(t,i,r){for(r=r.child;r!==null;)F0(t,i,r),r=r.sibling}function F0(t,i,r){if(Lt&&typeof Lt.onCommitFiberUnmount=="function")try{Lt.onCommitFiberUnmount(gt,r)}catch{}switch(r.tag){case 26:Ht||Nn(r,i),Fi(t,i,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!Ht&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:Ht||Nn(r,i),Bl(r);var o=en,u=Qn;ys(r.type)&&(en=r.stateNode,Qn=!1),Fi(t,i,r),Gx(r.stateNode,r.type,r.memoizedProps),en=o,Qn=u;break;case 5:Ht||Nn(r,i),Bl(r);case 6:if(r.tag===6&&Bl(r),o=en,u=Qn,en=null,Fi(t,i,r),en=o,Qn=u,en!==null)if(Qn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(r.stateNode),zt=!0}catch(f){Vt(r,i,f)}else try{en.removeChild(r.stateNode),zt=!0}catch(f){Vt(r,i,f)}break;case 18:en!==null&&(Qn?(t=en,Cx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,r.stateNode),Mo(t)):Cx(en,r.stateNode));break;case 4:o=en,u=Qn,en=r.stateNode.containerInfo,Qn=!0,Fi(t,i,r),en=o,Qn=u;break;case 0:case 11:case 14:case 15:hs(2,r,i),Ht||hs(4,r,i),Fi(t,i,r);break;case 1:Ht||(Nn(r,i),o=r.stateNode,typeof o.componentWillUnmount=="function"&&T0(r,i,o)),Fi(t,i,r);break;case 21:Fi(t,i,r);break;case 22:Ht=(o=Ht)||r.memoizedState!==null,Fi(t,i,r),Ht=o;break;case 30:Nn(r,i),Fi(t,i,r);break;case 7:Ht||Nn(r,i),Fi(t,i,r);break;default:Fi(t,i,r)}}function H0(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Mo(t)}catch(r){Vt(i,i.return,r)}}}function k0(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Mo(t)}catch(r){Vt(i,i.return,r)}}function xM(t){switch(t.tag){case 31:case 13:case 19:var i=t.stateNode;return i===null&&(i=t.stateNode=new I0),i;case 22:return t=t.stateNode,i=t._retryCache,i===null&&(i=t._retryCache=new I0),i;default:throw Error(a(435,t.tag))}}function Ou(t,i){var r=xM(t);i.forEach(function(o){if(!r.has(o)){r.add(o);var u=DM.bind(null,t,o);o.then(u,u)}})}function Vn(t,i,r){var o=i.deletions;if(o!==null)for(var u=0;u<o.length;u++){var f=o[u],x=t,T=i,z=T;e:for(;z!==null;){switch(z.tag){case 27:if(ys(z.type)){en=z.stateNode,Qn=!1;break e}break;case 5:en=z.stateNode,Qn=!1;break e;case 3:case 4:en=z.stateNode.containerInfo,Qn=!0;break e}z=z.return}if(en===null)throw Error(a(160));F0(x,T,f),en=null,Qn=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)V0(i,t,r),i=i.sibling}var Hi=null;function V0(t,i,r){var o=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var x=o[f];x.ref.impl=x.nextImpl}Vn(i,t,r),Gn(t),u&4&&(hs(3,t,t.return),zl(3,t),hs(5,t,t.return));break;case 1:Vn(i,t,r),Gn(t),u&512&&(Ht||o===null||Nn(o,o.return)),u&64&&Mn&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(r=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=r===null?i:r.concat(i))));break;case 26:if(f=Hi,Vn(i,t,r),Gn(t),u&512&&(Ht||o===null||Nn(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,r=t.memoizedState,o===null)if(r===null)if(t.stateNode===null)if(Mn)t.stateNode=Tx(t.type,t.memoizedProps,i.containerInfo,t);else{e:{i=t.type,r=t.memoizedProps,u=f.ownerDocument||f;t:switch(i){case"title":o=u.getElementsByTagName("title")[0],(!o||o[tt]||o[qe]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(i),u.head.insertBefore(o,u.querySelector("head > title"))),Dn(o,i,r),o[qe]=t,ht(o),i=o;break e;case"link":if(f=Zx("link","href",u).get(i+(r.href||""))){for(x=0;x<f.length;x++)if(o=f[x],o.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&o.getAttribute("rel")===(r.rel==null?null:r.rel)&&o.getAttribute("title")===(r.title==null?null:r.title)&&o.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){f.splice(x,1);break t}}o=u.createElement(i),Dn(o,i,r),u.head.appendChild(o);break;case"meta":if(f=Zx("meta","content",u).get(i+(r.content||""))){for(x=0;x<f.length;x++)if(o=f[x],o.getAttribute("content")===(r.content==null?null:""+r.content)&&o.getAttribute("name")===(r.name==null?null:r.name)&&o.getAttribute("property")===(r.property==null?null:r.property)&&o.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&o.getAttribute("charset")===(r.charSet==null?null:r.charSet)){f.splice(x,1);break t}}o=u.createElement(i),Dn(o,i,r),u.head.appendChild(o);break;default:throw Error(a(468,i))}o[qe]=t,ht(o),i=o}t.stateNode=i}else Mn||Up(f,t.type,t.stateNode);else t.stateNode=Yx(f,r,t.memoizedProps);else u!==r?(u===null?(i=o.stateNode,i===null||Ht||i.parentNode.removeChild(i)):u.count--,r===null?Mn||Up(f,t.type,t.stateNode):Yx(f,r,t.memoizedProps)):r===null&&t.stateNode!==null&&zh(t,t.memoizedProps,o.memoizedProps);break;case 27:Vn(i,t,r),Gn(t),u&512&&(Ht||o===null||Nn(o,o.return)),o!==null&&u&4&&zh(t,t.memoizedProps,o.memoizedProps);break;case 5:if(f=oa,oa=!1,Vn(i,t,r),oa=f,Gn(t),u&512&&(Ht||o===null||Nn(o,o.return)),t.flags&32){i=t.stateNode;try{Hr(i,""),zt=!0}catch(le){Vt(t,t.return,le)}}u&4&&t.stateNode!=null&&(i=t.memoizedProps,zh(t,i,o!==null?o.memoizedProps:i)),u&1024&&(Xh=!0);break;case 6:if(Vn(i,t,r),Gn(t),u&4){if(t.stateNode===null)throw Error(a(162));i=t.memoizedProps,r=t.stateNode;try{r.nodeValue=i,zt=!0}catch(le){Vt(t,t.return,le)}}break;case 3:if(zt=!1,Zu=null,f=Hi,Hi=Yl(i.containerInfo),Vn(i,t,r),Hi=f,Gn(t),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Mo(i.containerInfo)}catch(le){Vt(t,t.return,le)}Xh&&(Xh=!1,G0(t)),zt=!1;break;case 4:u=oa,oa=Mn,o=c_(),f=Hi,Hi=Yl(t.stateNode.containerInfo),Vn(i,t,r),Gn(t),Hi=f,zt&&Fl&&(Uu=!0),zt=o,oa=u;break;case 12:Vn(i,t,r),Gn(t);break;case 31:Vn(i,t,r),Gn(t),u&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Ou(t,i)));break;case 13:Vn(i,t,r),Gn(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(zu=q()),u&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Ou(t,i)));break;case 22:f=t.memoizedState!==null,x=o!==null&&o.memoizedState!==null;var T=Mn,z=Ht,te=oa;Mn=T||f,oa=te||f,Ht=z||x,Vn(i,t,r),Ht=z,oa=te,Mn=T,Gn(t),u&8192&&(i=t.stateNode,i._visibility=f?i._visibility&-2:i._visibility|1,!f||o===null||x||Mn||Ht||(i=x||Ht,r=Mn,o=Ht,Mn=f||Mn,Ht=i,ps(t,2),Mn=r,Ht=o),!f&&oa||Wh(t,f)),u&4&&(i=t.updateQueue,i!==null&&(r=i.retryQueue,r!==null&&(i.retryQueue=null,Ou(t,r))));break;case 19:Vn(i,t,r),Gn(t),u&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Ou(t,i)));break;case 30:u&512&&(Ht||o===null||Nn(o,o.return)),u=c_(),f=Fl,x=(r&335544064)===r,T=t.memoizedProps,Fl=x&&Sa(T.default,T.update)!=="none",Vn(i,t,r),Gn(t),x&&o!==null&&zt&&(t.flags|=4),Fl=f,zt=u;break;case 21:break;case 7:u&512&&(Ht||o===null||Nn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:Vn(i,t,r),Gn(t)}}function Gn(t){var i=t.flags;if(i&2){try{for(var r,o=t.return;o!==null;){if(w0(o)){r=o;break}o=o.return}o=null;for(var u=t.return;u!==null;){if(Ih(u)){var f=u.stateNode;o===null?o=[f]:o.push(f)}if(Oh(u))break;u=u.return}var x=o;if(r==null)throw Error(a(160));switch(r.tag){case 27:var T=r.stateNode,z=Bh(t);Cu(t,z,T,x);break;case 5:var te=r.stateNode;r.flags&32&&(Hr(te,""),r.flags&=-33);var le=Bh(t);Cu(t,le,te,x);break;case 3:case 4:var ye=r.stateNode.containerInfo,$=Bh(t);Fh(t,$,ye,x);break;default:throw Error(a(161))}}catch(se){Vt(t,t.return,se)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function G0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var i=t;G0(i),i.tag===5&&i.flags&1024&&(i=i.stateNode,Eo=!0,i.reset(),Eo=!1),t=t.sibling}}function so(t,i){if(i.subtreeFlags&9270)for(i=i.child;i!==null;)j0(i,t),i=i.sibling;else O0(i)}function j0(t,i){var r=t.alternate;if(r===null)Hh(t,!1);else switch(t.tag){case 3:if(qh=la=!1,N0(),so(i,t),!la&&!Uu){if(t=sa,t!==null)for(var o=0;o<t.length;o+=3){r=t[o];var u=t[o+1];Dx(r,t[o+2]),r=r.ownerDocument.documentElement,r!==null&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=i.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),qh=!0}sa=null;break;case 5:so(i,t);break;case 4:o=la,la=!1,so(i,t),la&&(Uu=!0),la=o;break;case 22:t.memoizedState===null&&(r.memoizedState!==null?Hh(t,!1):so(i,t));break;case 30:o=la,u=N0(),la=!1,so(i,t),la&&(t.flags|=4);var f=t.memoizedProps,x=t.stateNode;i=ba(f,x),x=ba(r.memoizedProps,x);var T=Sa(f.default,f.update);T==="none"?i=!1:(f=r.memoizedState,r.memoizedState=null,r=t.child,Kn=0,i=jh(t,r,i,x,T,f,!0),Kn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&i?(ho(t,t.memoizedProps.onUpdate),sa=u):u!==null&&(u.push.apply(u,sa),sa=u),la=(t.flags&32)!==0?!0:o;break;default:so(i,t)}}function ca(t,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)P0(t,i.alternate,i),i=i.sibling}function ps(t,i){for(t=t.child;t!==null;){var r=t,o=i;switch(r.tag){case 0:case 11:case 14:case 15:hs(4,r,r.return),ps(r,o);break;case 1:Nn(r,r.return);var u=r.stateNode;typeof u.componentWillUnmount=="function"&&T0(r,r.return,u),ps(r,o);break;case 27:(o&2)!==0&&Gx(r.stateNode,r.type,r.memoizedProps);case 5:Nn(r,r.return),r.tag!==5&&r.tag!==27||Bl(r),ps(r,o);break;case 6:Bl(r);break;case 26:Nn(r,r.return),u=r.stateNode,r.memoizedState!==null||u===null||Ht||u.parentNode.removeChild(u),ps(r,o);break;case 22:r.memoizedState===null&&ps(r,o);break;case 30:Nn(r,r.return),ps(r,o);break;case 7:Nn(r,r.return);default:ps(r,o)}t=t.sibling}}function ki(t,i,r){for(r=(i.subtreeFlags&8772)!==0?r:r&-2,i=i.child;i!==null;){var o=i.alternate,u=t,f=i,x=f.flags,T=(r&1)!==0;switch(f.tag){case 0:case 11:case 15:ki(u,f,r),zl(4,f);break;case 1:if(ki(u,f,r),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(le){Vt(o,o.return,le)}if(o=f,u=o.updateQueue,u!==null){var z=o.stateNode;try{var te=u.shared.hiddenCallbacks;if(te!==null)for(u.shared.hiddenCallbacks=null,u=0;u<te.length;u++)dv(te[u],z)}catch(le){Vt(o,o.return,le)}}T&&x&64&&M0(f),aa(f,f.return);break;case 27:(r&2)!==0&&C0(f);case 5:f.tag!==5&&f.tag!==27||A0(f),ki(u,f,r),T&&o===null&&x&4&&Ph(f),aa(f,f.return);break;case 6:A0(f);break;case 26:z=f.stateNode,f.memoizedState!==null||z===null||Mn||Up(Yl(z.ownerDocument),f.type,z),ki(u,f,r),T&&o===null&&x&4&&Ph(f),aa(f,f.return);break;case 12:ki(u,f,r);break;case 31:ki(u,f,r),T&&x&4&&H0(u,f);break;case 13:ki(u,f,r),T&&x&4&&k0(u,f);break;case 22:f.memoizedState===null&&ki(u,f,r),aa(f,f.return);break;case 30:ki(u,f,r),aa(f,f.return);break;case 7:aa(f,f.return);default:ki(u,f,r)}i=i.sibling}}function Zh(t,i){var r=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),t=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(t=i.memoizedState.cachePool.pool),t!==r&&(t!=null&&t.refCount++,r!=null&&Ml(r))}function Kh(t,i){t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&Ml(t))}function Ai(t,i,r,o){var u=(r&335544064)===r;if(i.subtreeFlags&(u?10262:10256))for(i=i.child;i!==null;)X0(t,i,r,o),i=i.sibling;else u&&L0(i)}function X0(t,i,r,o){var u=(r&335544064)===r;u&&i.alternate===null&&i.return!==null&&i.return.alternate!==null&&Du(i);var f=i.flags;switch(i.tag){case 0:case 11:case 15:Ai(t,i,r,o),f&2048&&zl(9,i);break;case 1:Ai(t,i,r,o);break;case 3:Ai(t,i,r,o),u&&qh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,i.alternate!==null&&(f=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==f&&(i.refCount++,f!=null&&Ml(f)));break;case 12:if(f&2048){Ai(t,i,r,o),f=i.stateNode;try{var x=i.memoizedProps,T=x.id,z=x.onPostCommit;typeof z=="function"&&z(T,i.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(te){Vt(i,i.return,te)}}else Ai(t,i,r,o);break;case 31:Ai(t,i,r,o);break;case 13:Ai(t,i,r,o);break;case 23:break;case 22:x=i.stateNode,T=i.alternate,i.memoizedState!==null?(u&&T!==null&&T.memoizedState===null&&Du(T),x._visibility&2?Ai(t,i,r,o):Hl(t,i)):(u&&T!==null&&T.memoizedState!==null&&Du(i),x._visibility&2?Ai(t,i,r,o):(x._visibility|=2,ro(t,i,r,o,(i.subtreeFlags&10256)!==0||!1))),f&2048&&Zh(T,i);break;case 24:Ai(t,i,r,o),f&2048&&Kh(i.alternate,i);break;case 30:u&&(f=i.alternate,f!==null&&(ra(f.child,!0),ra(i.child,!0))),Ai(t,i,r,o);break;default:Ai(t,i,r,o)}}function ro(t,i,r,o,u){for(u=u&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var f=t,x=i,T=r,z=o,te=x.flags;switch(x.tag){case 0:case 11:case 15:ro(f,x,T,z,u),zl(8,x);break;case 23:break;case 22:var le=x.stateNode;x.memoizedState!==null?le._visibility&2?ro(f,x,T,z,u):Hl(f,x):(le._visibility|=2,ro(f,x,T,z,u)),u&&te&2048&&Zh(x.alternate,x);break;case 24:ro(f,x,T,z,u),u&&te&2048&&Kh(x.alternate,x);break;default:ro(f,x,T,z,u)}i=i.sibling}}function Hl(t,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var r=t,o=i,u=o.flags;switch(o.tag){case 22:Hl(r,o),u&2048&&Zh(o.alternate,o);break;case 24:Hl(r,o),u&2048&&Kh(o.alternate,o);break;default:Hl(r,o)}i=i.sibling}}var dr=8192;function hr(t,i,r){if(t.subtreeFlags&dr)for(t=t.child;t!==null;)q0(t,i,r),t=t.sibling}function q0(t,i,r){switch(t.tag){case 26:hr(t,i,r),t.flags&dr&&(t.memoizedState!==null?TT(r,Hi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(i&335544128)===i&&Jx(r,t)));break;case 5:hr(t,i,r),t.flags&dr&&(t=t.stateNode,(i&335544128)===i&&Jx(r,t));break;case 3:case 4:var o=Hi;Hi=Yl(t.stateNode.containerInfo),hr(t,i,r),Hi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=dr,dr=16777216,hr(t,i,r),dr=o):hr(t,i,r));break;case 30:if((t.flags&dr)!==0&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var u=t.stateNode;u.paired=null,ci===null&&(ci=new Map),ci.set(o,u)}hr(t,i,r);break;default:hr(t,i,r)}}function W0(t){var i=t.alternate;if(i!==null&&(t=i.child,t!==null)){i.child=null;do i=t.sibling,t.sibling=null,t=i;while(t!==null)}}function kl(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var o=i[r];Tn=o,Z0(o,t)}W0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Y0(t),t=t.sibling}function Y0(t){switch(t.tag){case 0:case 11:case 15:kl(t),t.flags&2048&&hs(9,t,t.return);break;case 3:kl(t);break;case 12:kl(t);break;case 22:var i=t.stateNode;t.memoizedState!==null&&i._visibility&2&&(t.return===null||t.return.tag!==13)?(i._visibility&=-3,Iu(t)):kl(t);break;default:kl(t)}}function Iu(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var o=i[r];Tn=o,Z0(o,t)}W0(t)}for(t=t.child;t!==null;){switch(i=t,i.tag){case 0:case 11:case 15:hs(8,i,i.return),Iu(i);break;case 22:r=i.stateNode,r._visibility&2&&(r._visibility&=-3,Iu(i));break;default:Iu(i)}t=t.sibling}}function Z0(t,i){for(;Tn!==null;){var r=Tn;switch(r.tag){case 0:case 11:case 15:hs(8,r,i);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var o=r.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Ml(r.memoizedState.cache)}if(o=r.child,o!==null)o.return=r,Tn=o;else e:for(r=t;Tn!==null;){o=Tn;var u=o.sibling,f=o.return;if(B0(o),o===r){Tn=null;break e}if(u!==null){u.return=f,Tn=u;break e}Tn=f}}}var yM={getCacheForType:function(t){var i=wn(cn),r=i.data.get(t);return r===void 0&&(r=t(),i.data.set(t,r)),r},cacheSignal:function(){return wn(cn).controller.signal}},bM=typeof WeakMap=="function"?WeakMap:Map,Bt=0,Yt=null,Mt=null,wt=0,kt=0,ui=null,ms=!1,oo=!1,Qh=!1,Da=0,an=0,gs=0,pr=0,Pu=0,fi=0,lo=0,Vl=null,$n=null,$h=!1,zu=0,K0=0,Bu=1/0,Fu=null,_s=null,tn=0,Vi=null,mr=null,ua=0,Jh=0,ep=null,Q0=null,co=null,uo=null,fo=null,Gl=0,Hu=null;function di(){return(Bt&2)!==0&&wt!==0?wt&-wt:Ce.T!==null?up():ke()}function $0(){if(fi===0)if((wt&536870912)===0||bt){var t=Ji;Ji<<=1,(Ji&3932160)===0&&(Ji=262144),fi=t}else fi=536870912;return t=Cn.current,t!==null&&(t.flags|=32),fi}function ho(t,i){if(i!=null){var r=t.stateNode,o=r.ref;o===null&&(o=r.ref=Ux(ba(t.memoizedProps,r))),uo===null&&(uo=[]),uo.push(i.bind(null,o))}}function Jn(t,i,r){(t===Yt&&(kt===2||kt===9)||t.cancelPendingCommit!==null)&&(po(t,0),vs(t,wt,fi,!1)),R(t,r),((Bt&2)===0||t!==Yt)&&(t===Yt&&((Bt&2)===0&&(pr|=r),an===4&&vs(t,wt,fi,!1)),fa(t))}function J0(t,i,r){if((Bt&6)!==0)throw Error(a(327));var o=!r&&(i&127)===0&&(i&t.expiredLanes)===0||ea(t,i),u=o?MM(t,i):np(t,i,!0),f=o;do{if(u===0){oo&&!o&&vs(t,i,0,!1);break}else{if(r=t.current.alternate,f&&!SM(r)){u=np(t,i,!1),f=!1;continue}if(u===2){if(f=i,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){i=x;e:{var T=t;u=Vl;var z=T.current.memoizedState.isDehydrated;if(z&&(po(T,x).flags|=256),x=np(T,x,!1),x!==2&&x!==6){if(Qh&&!z){T.errorRecoveryDisabledLanes|=f,pr|=f,u=4;break e}f=$n,$n=u,f!==null&&($n===null?$n=f:$n.push.apply($n,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){po(t,0),vs(t,i,0,!0);break}e:{switch(o=t,f=u,f){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i&&(i&62914560)!==i)break;case 6:vs(o,i,fi,!ms);break e;case 2:$n=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(u=zu+300-q(),10<u)){if(vs(o,i,fi,!ms),zi(o,0,!0)!==0)break e;ua=i,o.timeoutHandle=bp(ex.bind(null,o,r,$n,Fu,$h,i,fi,pr,lo,ms,f,"Throttled",-0,0),u);break e}ex(o,r,$n,Fu,$h,i,fi,pr,lo,ms,f,null,-0,0)}}break}while(!0);fa(t)}function ex(t,i,r,o,u,f,x,T,z,te,le,ye,$,se){t.timeoutHandle=-1;var Fe=i.subtreeFlags,et=(f&335544064)===f;if(ye=null,(et||Fe&8192||(Fe&16785408)===16785408)&&(ye={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ta},ci=null,q0(i,f,ye),et&&(Fe=ye,et=t.containerInfo,et=(et.nodeType===9?et:et.ownerDocument).__reactViewTransition,et!=null&&(Fe.count++,Fe.waitingForViewTransition=!0,Fe=Ql.bind(Fe),et.finished.then(Fe,Fe))),Fe=(f&62914560)===f?zu-q():(f&4194048)===f?K0-q():0,Fe=AT(ye,Fe),Fe!==null)){ua=f,t.cancelPendingCommit=Fe(lx.bind(null,t,i,f,r,o,u,x,T,z,te,le,ye,null,$,se)),vs(t,f,x,!te);return}lx(t,i,f,r,o,u,x,T,z,te,le,ye)}function SM(t){for(var i=t;;){var r=i.tag;if((r===0||r===11||r===15)&&i.flags&16384&&(r=i.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var o=0;o<r.length;o++){var u=r[o],f=u.getSnapshot;u=u.value;try{if(!oi(f(),u))return!1}catch{return!1}}if(r=i.child,i.subtreeFlags&16384&&r!==null)r.return=i,i=r;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function vs(t,i,r,o){i=Zs(t,i),i&=~Pu,i&=~pr,t.suspendedLanes|=i,t.pingedLanes&=~i,o&&(t.warmLanes|=i),o=t.expirationTimes;for(var u=i;0<u;){var f=31-bn(u),x=1<<f;o[f]=-1,u&=~x}r!==0&&X(t,r,i)}function ku(){return(Bt&6)===0?(jl(0),!1):!0}function tp(){if(Mt!==null){if(kt===0)var t=Mt.return;else t=Mt,Ta=nr=null,ch(t),Jr=null,wl=0,t=Mt;for(;t!==null;)E0(t.alternate,t),t=t.return;Mt=null}}function po(t,i){var r=t.timeoutHandle;return r!==-1&&(t.timeoutHandle=-1,qM(r)),r=t.cancelPendingCommit,r!==null&&(t.cancelPendingCommit=null,r()),ua=0,tp(),Yt=t,Mt=r=Ea(t.current,null),wt=i,kt=0,ui=null,ms=!1,oo=ea(t,i),Qh=!1,lo=fi=Pu=pr=gs=an=0,$n=Vl=null,$h=!1,Da=Zs(t,i),Zc(),r}function tx(t,i){_t=null,Ce.H=yu,i===$r||i===ru?(i=lv(),kt=3):i===Kd?(i=lv(),kt=4):kt=i===Mh?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,ui=i,Mt===null&&(an=1,bu(t,Si(i,t.current)))}function nx(){var t=Cn.current;return t===null?!0:(wt&4194048)===wt?On===null:(wt&62914560)===wt||(wt&536870912)!==0?t===On:!1}function ix(){var t=Ce.H;return Ce.H=yu,t===null?yu:t}function ax(){var t=Ce.A;return Ce.A=yM,t}function Vu(){an=4,ms||(wt&4194048)!==wt&&Cn.current!==null||(oo=!0),(gs&134217727)===0&&(pr&134217727)===0||Yt===null||vs(Yt,wt,fi,!1)}function np(t,i,r){var o=Bt;Bt|=2;var u=ix(),f=ax();(Yt!==t||wt!==i)&&(Fu=null,po(t,i)),i=!1;var x=an;e:do try{if(kt!==0&&Mt!==null){var T=Mt,z=ui;switch(kt){case 8:tp(),x=6;break e;case 3:case 2:case 9:case 6:Cn.current===null&&(i=!0);var te=kt;if(kt=0,ui=null,mo(t,T,z,te),r&&oo){x=0;break e}break;default:te=kt,kt=0,ui=null,mo(t,T,z,te)}}EM(),x=an;break}catch(le){tx(t,le)}while(!0);return i&&t.shellSuspendCounter++,Ta=nr=null,Bt=o,Ce.H=u,Ce.A=f,Mt===null&&(Yt=null,wt=0,Zc()),x}function EM(){for(;Mt!==null;)sx(Mt)}function MM(t,i){var r=Bt;Bt|=2;var o=ix(),u=ax();Yt!==t||wt!==i?(Fu=null,Bu=q()+500,po(t,i)):oo=ea(t,i);e:do try{if(kt!==0&&Mt!==null){i=Mt;var f=ui;t:switch(kt){case 1:kt=0,ui=null,mo(t,i,f,1);break;case 2:case 9:if(rv(f)){kt=0,ui=null,rx(i);break}i=function(){kt!==2&&kt!==9||Yt!==t||(kt=7),fa(t)},f.then(i,i);break e;case 3:kt=7;break e;case 4:kt=5;break e;case 7:rv(f)?(kt=0,ui=null,rx(i)):(kt=0,ui=null,mo(t,i,f,7));break;case 5:var x=null;switch(Mt.tag){case 26:x=Mt.memoizedState;case 5:case 27:var T=Mt;if(x?Qx(x):T.stateNode.complete){kt=0,ui=null;var z=T.sibling;if(z!==null)Mt=z;else{var te=T.return;te!==null?(Mt=te,Gu(te)):Mt=null}break t}}kt=0,ui=null,mo(t,i,f,5);break;case 6:kt=0,ui=null,mo(t,i,f,6);break;case 8:tp(),an=6;break e;default:throw Error(a(462))}}TM();break}catch(le){tx(t,le)}while(!0);return Ta=nr=null,Ce.H=o,Ce.A=u,Bt=r,Mt!==null?0:(Yt=null,wt=0,Zc(),an)}function TM(){for(;Mt!==null&&!Ke();)sx(Mt)}function sx(t){var i=b0(t.alternate,t,Da);t.memoizedProps=t.pendingProps,i===null?Gu(t):Mt=i}function rx(t){var i=t,r=i.alternate;switch(i.tag){case 15:case 0:i=p0(r,i,i.pendingProps,i.type,void 0,wt);break;case 11:i=p0(r,i,i.pendingProps,i.type.render,i.ref,wt);break;case 5:ch(i);var o=i;o===En&&(bt?(tu(o),o.tag===5&&o.stateNode!=null&&(Kt=o.stateNode)):(tu(o),bt=!0));default:E0(r,i),i=Mt=Z_(i,Da),i=b0(r,i,Da)}t.memoizedProps=t.pendingProps,i===null?Gu(t):Mt=i}function mo(t,i,r,o){Ta=nr=null,ch(i),Jr=null,wl=0;var u=i.return;try{if(dM(t,u,i,r,wt)){an=1,bu(t,Si(r,t.current)),Mt=null;return}}catch(f){if(u!==null)throw Mt=u,f;an=1,bu(t,Si(r,t.current)),Mt=null;return}i.flags&32768?(bt||o===1?t=!0:oo||(wt&536870912)!==0?t=!1:(ms=t=!0,(o===2||o===9||o===3||o===6)&&(o=Cn.current,o!==null&&o.tag===13&&(o.flags|=16384))),ox(i,t)):Gu(i)}function Gu(t){var i=t;do{if((i.flags&32768)!==0){ox(i,ms);return}t=i.return;var r=gM(i.alternate,i,Da);if(r!==null){Mt=r;return}if(i=i.sibling,i!==null){Mt=i;return}Mt=i=t}while(i!==null);an===0&&(an=5)}function ox(t,i){do{var r=_M(t.alternate,t);if(r!==null){r.flags&=32767,Mt=r;return}if(r=t.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!i&&(t=t.sibling,t!==null)){Mt=t;return}Mt=t=r}while(t!==null);an=6,Mt=null}function lx(t,i,r,o,u,f,x,T,z,te,le,ye){t.cancelPendingCommit=null;do ju();while(tn!==0);if((Bt&6)!==0)throw Error(a(327));if(i!==null){if(i===t.current)throw Error(a(177));t===Yt&&(Mt=Yt=null,wt=0),mr=i,Vi=t,ua=r,ep=u,Q0=o,AM(t,i,r,x,T,z,ye)}}function AM(t,i,r,o,u,f,x){var T=i.lanes|i.childLanes;if(Jh=T,T|=zd,O(t,r,T,o,u,f),uo=null,(r&335544064)===r?(fo=eM(t),o=10262):(fo=null,o=10256),(i.subtreeFlags&o)!==0||(i.flags&o)!==0?(t.callbackNode=null,t.callbackPriority=0,UM(ge,function(){return rp(),null})):(t.callbackNode=null,t.callbackPriority=0),Ru=!1,o=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||o){o=Ce.T,Ce.T=null,u=Le.p,Le.p=2,f=Bt,Bt|=4;try{vM(t,i,r)}finally{Bt=f,Le.p=u,Ce.T=o}}tn=1,Ru?co=$M(x,t.containerInfo,fo,ip,ap,CM,sp,rp,wM):(ip(),ap(),sp())}function wM(t){if(tn!==0){var i=Vi.onRecoverableError;i(t,{componentStack:null})}}function CM(){tn===3&&(tn=0,j0(mr,Vi),tn=4)}function ip(){if(tn===1){tn=0;var t=Vi,i=mr,r=ua,o=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||o){o=Ce.T,Ce.T=null;var u=Le.p;Le.p=2;var f=Bt;Bt|=4;try{Fl=Uu=!1,V0(i,t,r),r=vp;var x=F_(t.containerInfo),T=r.focusedElem,z=r.selectionRange;if(x!==T&&T&&T.ownerDocument&&B_(T.ownerDocument.documentElement,T)){if(z!==null&&Ud(T)){var te=z.start,le=z.end;if(le===void 0&&(le=te),"selectionStart"in T)T.selectionStart=te,T.selectionEnd=Math.min(le,T.value.length);else{var ye=T.ownerDocument||document,$=ye&&ye.defaultView||window;if($.getSelection){var se=$.getSelection(),Fe=T.textContent.length,et=Math.min(z.start,Fe),vt=z.end===void 0?et:Math.min(z.end,Fe);!se.extend&&et>vt&&(x=vt,vt=et,et=x);var ee=z_(T,et),j=z_(T,vt);if(ee&&j&&(se.rangeCount!==1||se.anchorNode!==ee.node||se.anchorOffset!==ee.offset||se.focusNode!==j.node||se.focusOffset!==j.offset)){var ie=ye.createRange();ie.setStart(ee.node,ee.offset),se.removeAllRanges(),et>vt?(se.addRange(ie),se.extend(j.node,j.offset)):(ie.setEnd(j.node,j.offset),se.addRange(ie))}}}}for(ye=[],se=T;se=se.parentNode;)se.nodeType===1&&ye.push({element:se,left:se.scrollLeft,top:se.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<ye.length;T++){var xe=ye[T];xe.element.scrollLeft=xe.left,xe.element.scrollTop=xe.top}}Eo=!!_p,vp=_p=null}finally{Bt=f,Le.p=u,Ce.T=o}}t.current=i,tn=2}}function ap(){if(tn===2){tn=0;var t=Vi,i=mr,r=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||r){r=Ce.T,Ce.T=null;var o=Le.p;Le.p=2;var u=Bt;Bt|=4;try{P0(t,i.alternate,i)}finally{Bt=u,Le.p=o,Ce.T=r}}tn=3}}function sp(){if(tn===4||tn===3){tn=0;var t=co;co=null,Et();var i=Vi,r=mr,o=ua,u=Q0,f=(o&335544064)===o?10262:10256;if((r.subtreeFlags&f)!==0||(r.flags&f)!==0?tn=5:(tn=0,mr=Vi=null,cx(i,i.pendingLanes)),f=i.pendingLanes,f===0&&(_s=null),Re(o),r=r.stateNode,Lt&&typeof Lt.onCommitFiberRoot=="function")try{Lt.onCommitFiberRoot(gt,r,void 0,(r.current.flags&128)===128)}catch{}if(u!==null){r=Ce.T,f=Le.p,Le.p=2,Ce.T=null;try{for(var x=i.onRecoverableError,T=0;T<u.length;T++){var z=u[T];x(z.value,{componentStack:z.stack})}}finally{Ce.T=r,Le.p=f}}if(u=uo,x=fo,fo=null,u!==null&&(uo=null,x===null&&(x=[]),t!==null))for(z=0;z<u.length;z++)r=(0,u[z])(x),r!==void 0&&t.finished.finally(r);(ua&3)!==0&&ju(),fa(i),f=i.pendingLanes,(o&261930)!==0&&(f&42)!==0?i===Hu?Gl++:(Gl=0,Hu=i):(Gl=0,Hu=null),jl(0)}}function cx(t,i){(t.pooledCacheLanes&=i)===0&&(i=t.pooledCache,i!=null&&(t.pooledCache=null,Ml(i)))}function ju(){return co!==null&&(co.skipTransition(),co=null),ip(),ap(),sp(),rp()}function rp(){if(tn!==5)return!1;var t=Vi,i=Jh;Jh=0;var r=Re(ua),o=Ce.T,u=Le.p;try{Le.p=32>r?32:r,Ce.T=null,r=ep,ep=null;var f=Vi,x=ua;if(tn=0,mr=Vi=null,ua=0,(Bt&6)!==0)throw Error(a(331));var T=Bt;if(Bt|=4,Y0(f.current),X0(f,f.current,x,r),Bt=T,jl(0,!1),Lt&&typeof Lt.onPostCommitFiberRoot=="function")try{Lt.onPostCommitFiberRoot(gt,f)}catch{}return!0}finally{Le.p=u,Ce.T=o,cx(t,i)}}function ux(t,i,r){i=Si(r,i),i=Eh(t.stateNode,i,2),t=cs(t,i,2),t!==null&&(R(t,2),fa(t))}function Vt(t,i,r){if(t.tag===3)ux(t,t,r);else for(;i!==null;){if(i.tag===3){ux(i,t,r);break}else if(i.tag===1){var o=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(_s===null||!_s.has(o))){t=Si(r,t),r=r0(2),o=cs(i,r,2),o!==null&&(o0(r,o,i,t),R(o,2),fa(o));break}}i=i.return}}function op(t,i,r){var o=t.pingCache;if(o===null){o=t.pingCache=new bM;var u=new Set;o.set(i,u)}else u=o.get(i),u===void 0&&(u=new Set,o.set(i,u));u.has(r)||(Qh=!0,u.add(r),t=RM.bind(null,t,i,r),i.then(t,t))}function RM(t,i,r){var o=t.pingCache;o!==null&&o.delete(i),t.pingedLanes|=t.suspendedLanes&r,t.warmLanes&=~r,Yt===t&&(wt&r)===r&&((an===4||an===3&&(wt&62914560)===wt&&300>q()-zu)&&(Bt&2)===0?po(t,0):Pu|=r,lo===wt&&(lo=0)),fa(t)}function fx(t,i){i===0&&(i=Ks()),t=Js(t,i),t!==null&&(R(t,i),fa(t))}function NM(t){var i=t.memoizedState,r=0;i!==null&&(r=i.retryLane),fx(t,r)}function DM(t,i){var r=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(r=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(a(314))}o!==null&&o.delete(i),fx(t,r)}function UM(t,i){return je(t,i)}var go=null,_o=null,lp=!1,Xu=!1,cp=!1,xs=0;function fa(t){t!==_o&&t.next===null&&(_o===null?go=_o=t:_o=_o.next=t),Xu=!0,lp||(lp=!0,OM())}function jl(t,i){if(!cp&&Xu){cp=!0;do for(var r=!1,o=go;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var x=o.suspendedLanes,T=o.pingedLanes;f=(1<<31-bn(42|t)+1)-1,f&=u&~(x&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(r=!0,mx(o,f))}else f=wt,f=zi(o,o===Yt?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||ea(o,f)||(r=!0,mx(o,f));o=o.next}while(r);cp=!1}}function LM(){dx()}function dx(){Xu=lp=!1;var t=0;xs!==0&&XM()&&(t=xs);for(var i=q(),r=null,o=go;o!==null;){var u=o.next,f=hx(o,i);f===0?(o.next=null,r===null?go=u:r.next=u,u===null&&(_o=r)):(r=o,(t!==0||(f&3)!==0)&&(Xu=!0)),o=u}tn!==0&&tn!==5||jl(t),xs!==0&&(xs=0)}function hx(t,i){for(var r=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-bn(f),T=1<<x,z=u[x];z===-1?((T&r)===0||(T&o)!==0)&&(u[x]=Br(T,i)):z<=i&&(t.expiredLanes|=T),f&=~T}if(i=Yt,r=wt,r=zi(t,t===i?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,r===0||t===i&&(kt===2||kt===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&dt(o),t.callbackNode=null,t.callbackPriority=0;if((r&3)===0||ea(t,r)){if(i=r&-r,i===t.callbackPriority)return i;switch(o!==null&&dt(o),Re(r)){case 2:case 8:r=ue;break;case 32:r=ge;break;case 268435456:r=Ye;break;default:r=ge}return o=px.bind(null,t),r=je(r,o),t.callbackPriority=i,t.callbackNode=r,i}return o!==null&&o!==null&&dt(o),t.callbackPriority=2,t.callbackNode=null,2}function px(t,i){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var r=t.callbackNode;if(ju()&&t.callbackNode!==r)return null;var o=wt;return o=zi(t,t===Yt?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(J0(t,o,i),hx(t,q()),t.callbackNode!=null&&t.callbackNode===r?px.bind(null,t):null)}function mx(t,i){if(ju())return null;J0(t,i,!0)}function OM(){WM(function(){(Bt&6)!==0?je(ae,LM):dx()})}function up(){if(xs===0){var t=sr;t===0&&(t=va,va<<=1,(va&261888)===0&&(va=256)),xs=t}return xs}function gx(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:kc(t)}function IM(t,i,r,o,u){if(i==="submit"&&r&&r.stateNode===u){var f=gx((u[ze]||null).action),x=o.submitter;x&&(i=(i=x[ze]||null)?gx(i.formAction):x.getAttribute("formAction"),i!==null&&(f=i,x=null));var T=new Xc("action","action",null,o,u);t.push({event:T,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(xs!==0){var z=new FormData(u,x);vh(r,{pending:!0,data:z,method:u.method,action:f},null,z)}}else typeof f=="function"&&(T.preventDefault(),z=new FormData(u,x),vh(r,{pending:!0,data:z,method:u.method,action:f},f,z))},currentTarget:u}]})}}for(var fp=0;fp<Pd.length;fp++){var dp=Pd[fp],PM=dp.toLowerCase(),zM=dp[0].toUpperCase()+dp.slice(1);Bi(PM,"on"+zM)}Bi(V_,"onAnimationEnd"),Bi(G_,"onAnimationIteration"),Bi(j_,"onAnimationStart"),Bi("dblclick","onDoubleClick"),Bi("focusin","onFocus"),Bi("focusout","onBlur"),Bi(qE,"onTransitionRun"),Bi(WE,"onTransitionStart"),Bi(YE,"onTransitionCancel"),Bi(X_,"onTransitionEnd"),Fn("onMouseEnter",["mouseout","mouseover"]),Fn("onMouseLeave",["mouseout","mouseover"]),Fn("onPointerEnter",["pointerout","pointerover"]),Fn("onPointerLeave",["pointerout","pointerover"]),Ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ln("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),BM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Xl));function _x(t,i){i=(i&4)!==0;for(var r=0;r<t.length;r++){var o=t[r],u=o.event;o=o.listeners;e:{var f=void 0;if(i)for(var x=o.length-1;0<=x;x--){var T=o[x],z=T.instance,te=T.currentTarget;if(T=T.listener,z!==f&&u.isPropagationStopped())break e;f=T,u.currentTarget=te;try{f(u)}catch(le){Yc(le)}u.currentTarget=null,f=z}else for(x=0;x<o.length;x++){if(T=o[x],z=T.instance,te=T.currentTarget,T=T.listener,z!==f&&u.isPropagationStopped())break e;f=T,u.currentTarget=te;try{f(u)}catch(le){Yc(le)}u.currentTarget=null,f=z}}}}function Tt(t,i){var r=i[Dt];r===void 0&&(r=i[Dt]=new Set);var o=t+"__bubble";r.has(o)||(vx(i,t,2,!1),r.add(o))}function hp(t,i,r){var o=0;i&&(o|=4),vx(r,t,o,i)}var qu="_reactListening"+Math.random().toString(36).slice(2);function pp(t){if(!t[qu]){t[qu]=!0,Ja.forEach(function(r){r!=="selectionchange"&&(BM.has(r)||hp(r,!1,t),hp(r,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[qu]||(i[qu]=!0,hp("selectionchange",!1,i))}}function vx(t,i,r,o){switch(oy(i)){case 2:var u=NT;break;case 8:u=DT;break;default:u=Op}r=u.bind(null,i,r,t),u=void 0,!Sd||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(i,r,{capture:!0,passive:u}):t.addEventListener(i,r,!0):u!==void 0?t.addEventListener(i,r,{passive:u}):t.addEventListener(i,r,!1)}function mp(t,i,r,o,u){var f=o;if((i&1)===0&&(i&2)===0&&o!==null)e:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var T=o.stateNode.containerInfo;if(T===u)break;if(x===4)for(x=o.return;x!==null;){var z=x.tag;if((z===3||z===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;T!==null;){if(x=pn(T),x===null)return;if(z=x.tag,z===5||z===6||z===26||z===27){o=f=x;continue e}T=T.parentNode}}o=o.return}v_(function(){var te=f,le=yd(r),ye=[];e:{var $=q_.get(t);if($!==void 0){var se=Xc,Fe=t;switch(t){case"keypress":if(Gc(r)===0)break e;case"keydown":case"keyup":se=SE;break;case"focusin":Fe="focus",se=Ad;break;case"focusout":Fe="blur",se=Ad;break;case"beforeblur":case"afterblur":se=Ad;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":se=b_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":se=uE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":se=wE;break;case V_:case G_:case j_:se=hE;break;case X_:se=RE;break;case"scroll":case"scrollend":se=lE;break;case"wheel":se=DE;break;case"copy":case"cut":case"paste":se=mE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":se=E_;break;case"submit":se=TE;break;case"toggle":case"beforetoggle":se=LE}var et=(i&4)!==0,vt=!et&&(t==="scroll"||t==="scrollend"),ee=et?$!==null?$+"Capture":null:$;et=[];for(var j=te,ie;j!==null;){var xe=j;if(ie=xe.stateNode,xe=xe.tag,xe!==5&&xe!==26&&xe!==27||ie===null||ee===null||(xe=hl(j,ee),xe!=null&&et.push(ql(j,xe,ie))),vt)break;j=j.return}0<et.length&&($=new se($,Fe,null,r,le),ye.push({event:$,listeners:et}))}}if((i&7)===0){e:{if(se=t==="mouseover"||t==="pointerover",$=t==="mouseout"||t==="pointerout",se&&r!==xd&&(Fe=r.relatedTarget||r.fromElement)&&(pn(Fe)||Fe[rt]))break e;($||se)&&(Fe=le.window===le?le:(se=le.ownerDocument)?se.defaultView||se.parentWindow:window,$?(se=r.relatedTarget||r.toElement,$=te,se=se?pn(se):null,se!==null&&(vt=c(se),et=se.tag,se!==vt||et!==5&&et!==27&&et!==6)&&(se=null)):($=null,se=te),$!==se&&(et=b_,xe="onMouseLeave",ee="onMouseEnter",j="mouse",(t==="pointerout"||t==="pointerover")&&(et=E_,xe="onPointerLeave",ee="onPointerEnter",j="pointer"),vt=$==null?Fe:mn($),ie=se==null?Fe:mn(se),Fe=new et(xe,j+"leave",$,r,le),Fe.target=vt,Fe.relatedTarget=ie,xe=null,pn(le)===te&&(et=new et(ee,j+"enter",se,r,le),et.target=ie,et.relatedTarget=vt,xe=et),vt=xe,et=$&&se?F($,se,FM):null,$!==null&&xx(ye,Fe,$,et,!1),se!==null&&vt!==null&&xx(ye,vt,se,et,!0)))}e:{if($=te?mn(te):window,se=$.nodeName&&$.nodeName.toLowerCase(),se==="select"||se==="input"&&$.type==="file")var Ze=D_;else if(R_($))if(U_)Ze=GE;else{Ze=kE;var Ct=HE}else se=$.nodeName,!se||se.toLowerCase()!=="input"||$.type!=="checkbox"&&$.type!=="radio"?te&&vd(te.elementType)&&(Ze=D_):Ze=VE;if(Ze&&(Ze=Ze(t,te))){N_(ye,Ze,r,le);break e}Ct&&Ct(t,$,te)}switch(Ct=te?mn(te):window,t){case"focusin":(R_(Ct)||Ct.contentEditable==="true")&&(jr=Ct,Ld=te,bl=null);break;case"focusout":bl=Ld=jr=null;break;case"mousedown":Od=!0;break;case"contextmenu":case"mouseup":case"dragend":Od=!1,H_(ye,r,le);break;case"selectionchange":if(XE)break;case"keydown":case"keyup":H_(ye,r,le)}var at;if(Cd)e:{switch(t){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else Gr?w_(t,r)&&(lt="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(lt="onCompositionStart");lt&&(M_&&r.locale!=="ko"&&(Gr||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&Gr&&(at=x_()):(es=le,Ed="value"in es?es.value:es.textContent,Gr=!0)),Ct=Wu(te,lt),0<Ct.length&&(lt=new S_(lt,t,null,r,le),ye.push({event:lt,listeners:Ct}),at?lt.data=at:(at=C_(r),at!==null&&(lt.data=at)))),(at=IE?PE(t,r):zE(t,r))&&(lt=Wu(te,"onBeforeInput"),0<lt.length&&(Ct=new S_("onBeforeInput","beforeinput",null,r,le),ye.push({event:Ct,listeners:lt}),Ct.data=at)),IM(ye,t,te,r,le)}_x(ye,i)})}function ql(t,i,r){return{instance:t,listener:i,currentTarget:r}}function Wu(t,i){for(var r=i+"Capture",o=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=hl(t,r),u!=null&&o.unshift(ql(t,u,f)),u=hl(t,i),u!=null&&o.push(ql(t,u,f))),t.tag===3)return o;t=t.return}return[]}function FM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function xx(t,i,r,o,u){for(var f=i._reactName,x=[];r!==null&&r!==o;){var T=r,z=T.alternate,te=T.stateNode;if(T=T.tag,z!==null&&z===o)break;T!==5&&T!==26&&T!==27||te===null||(z=te,u?(te=hl(r,f),te!=null&&x.unshift(ql(r,te,z))):u||(te=hl(r,f),te!=null&&x.push(ql(r,te,z)))),r=r.return}x.length!==0&&t.push({event:i,listeners:x})}var HM=/\r\n?/g,kM=/\u0000|\uFFFD/g;function yx(t){return(typeof t=="string"?t:""+t).replace(HM,`
`).replace(kM,"")}function bx(t,i){return i=yx(i),yx(t)===i}function Gt(t,i,r,o,u,f){switch(r){case"children":if(typeof o=="string")i==="body"||i==="textarea"&&o===""||Hr(t,o);else if(typeof o=="number"||typeof o=="bigint")i!=="body"&&Hr(t,""+o);else return;break;case"className":Hc(t,"class",o);break;case"tabIndex":Hc(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Hc(t,r,o);break;case"style":g_(t,o,f);return;case"data":if(i!=="object"){Hc(t,"data",o);break}case"src":case"href":if(o===""&&(i!=="a"||r!=="href")){t.removeAttribute(r);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(r);break}o=kc(o),t.setAttribute(r,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(r==="formAction"?(i!=="input"&&Gt(t,i,"name",u.name,u,null),Gt(t,i,"formEncType",u.formEncType,u,null),Gt(t,i,"formMethod",u.formMethod,u,null),Gt(t,i,"formTarget",u.formTarget,u,null)):(Gt(t,i,"encType",u.encType,u,null),Gt(t,i,"method",u.method,u,null),Gt(t,i,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(r);break}o=kc(o),t.setAttribute(r,o);break;case"onClick":o!=null&&(t.onclick=ta);return;case"onScroll":o!=null&&Tt("scroll",t);return;case"onScrollEnd":o!=null&&Tt("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(a(61));if(r=o.__html,r!=null){if(u.children!=null)throw Error(a(60));(f!=null?f.__html:void 0)!==r&&(t.innerHTML=r)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}r=kc(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,o):t.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,""):t.removeAttribute(r);break;case"capture":case"download":o===!0?t.setAttribute(r,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,o):t.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(r,o):t.removeAttribute(r);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(r):t.setAttribute(r,o);break;case"popover":Tt("beforetoggle",t),Tt("toggle",t),Fc(t,"popover",o);break;case"xlinkActuate":xa(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":xa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":xa(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":xa(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":xa(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":xa(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":xa(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":xa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":xa(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Fc(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")r=rE.get(r)||r,Fc(t,r,o);else return}zt=!0}function gp(t,i,r,o,u,f){switch(r){case"style":g_(t,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(a(61));if(r=o.__html,r!=null){if(u.children!=null)throw Error(a(60));(f!=null?f.__html:void 0)!==r&&(t.innerHTML=r)}}break;case"children":if(typeof o=="string")Hr(t,o);else if(typeof o=="number"||typeof o=="bigint")Hr(t,""+o);else return;break;case"onScroll":o!=null&&Tt("scroll",t);return;case"onScrollEnd":o!=null&&Tt("scrollend",t);return;case"onClick":o!=null&&(t.onclick=ta);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Bn.hasOwnProperty(r))e:{if(r[0]==="o"&&r[1]==="n"&&(u=r.endsWith("Capture"),f=r.slice(2,u?r.length-7:void 0),i=t[ze]||null,i=i!=null?i[r]:null,typeof i=="function"&&t.removeEventListener(f,i,u),typeof o=="function")){typeof i!="function"&&i!==null&&(r in t?t[r]=null:t.hasAttribute(r)&&t.removeAttribute(r)),t.addEventListener(f,o,u);break e}zt=!0,r in t?t[r]=o:o===!0?t.setAttribute(r,""):Fc(t,r,o)}return}zt=!0}function Dn(t,i,r){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Tt("error",t),Tt("load",t);var o=!1,u=!1,f;for(f in r)if(r.hasOwnProperty(f)){var x=r[f];if(x!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Gt(t,i,f,x,r,null)}}u&&Gt(t,i,"srcSet",r.srcSet,r,null),o&&Gt(t,i,"src",r.src,r,null);return;case"input":Tt("invalid",t);var T=f=x=u=null,z=null,te=null;for(o in r)if(r.hasOwnProperty(o)){var le=r[o];if(le!=null)switch(o){case"name":u=le;break;case"type":x=le;break;case"checked":z=le;break;case"defaultChecked":te=le;break;case"value":f=le;break;case"defaultValue":T=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(a(137,i));break;default:Gt(t,i,o,le,r,null)}}d_(t,f,T,z,te,x,u,!1);return;case"select":Tt("invalid",t),o=x=f=null;for(u in r)if(r.hasOwnProperty(u)&&(T=r[u],T!=null))switch(u){case"value":f=T;break;case"defaultValue":x=T;break;case"multiple":o=T;default:Gt(t,i,u,T,r,null)}i=f,r=x,t.multiple=!!o,i!=null?Fr(t,!!o,i,!1):r!=null&&Fr(t,!!o,r,!0);return;case"textarea":Tt("invalid",t),f=u=o=null;for(x in r)if(r.hasOwnProperty(x)&&(T=r[x],T!=null))switch(x){case"value":o=T;break;case"defaultValue":u=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(a(91));break;default:Gt(t,i,x,T,r,null)}p_(t,o,u,f);return;case"option":for(z in r)if(r.hasOwnProperty(z)&&(o=r[z],o!=null))switch(z){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Gt(t,i,z,o,r,null)}return;case"dialog":Tt("beforetoggle",t),Tt("toggle",t),Tt("cancel",t),Tt("close",t);break;case"iframe":case"object":Tt("load",t);break;case"video":case"audio":for(o=0;o<Xl.length;o++)Tt(Xl[o],t);break;case"image":Tt("error",t),Tt("load",t);break;case"details":Tt("toggle",t);break;case"embed":case"source":case"link":Tt("error",t),Tt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(te in r)if(r.hasOwnProperty(te)&&(o=r[te],o!=null))switch(te){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Gt(t,i,te,o,r,null)}return;default:if(vd(i)){for(le in r)r.hasOwnProperty(le)&&(o=r[le],o!==void 0&&gp(t,i,le,o,r,void 0));return}}for(T in r)r.hasOwnProperty(T)&&(o=r[T],o!=null&&Gt(t,i,T,o,r,null))}var VM={};function GM(t,i,r,o){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,T=null,z=null,te=null,le=null;for(se in r){var ye=r[se];if(r.hasOwnProperty(se)&&ye!=null)switch(se){case"checked":break;case"value":break;case"defaultValue":z=ye;default:o.hasOwnProperty(se)||Gt(t,i,se,null,o,ye)}}for(var $ in o){var se=o[$];if(ye=r[$],o.hasOwnProperty($)&&(se!=null||ye!=null))switch($){case"type":se!==ye&&(zt=!0),f=se;break;case"name":se!==ye&&(zt=!0),u=se;break;case"checked":se!==ye&&(zt=!0),te=se;break;case"defaultChecked":se!==ye&&(zt=!0),le=se;break;case"value":se!==ye&&(zt=!0),x=se;break;case"defaultValue":se!==ye&&(zt=!0),T=se;break;case"children":case"dangerouslySetInnerHTML":if(se!=null)throw Error(a(137,i));break;default:se!==ye&&Gt(t,i,$,se,o,ye)}}gd(t,x,T,z,te,le,f,u);return;case"select":se=x=T=$=null;for(f in r)if(z=r[f],r.hasOwnProperty(f)&&z!=null)switch(f){case"value":break;case"multiple":se=z;default:o.hasOwnProperty(f)||Gt(t,i,f,null,o,z)}for(u in o)if(f=o[u],z=r[u],o.hasOwnProperty(u)&&(f!=null||z!=null))switch(u){case"value":f!==z&&(zt=!0),$=f;break;case"defaultValue":f!==z&&(zt=!0),T=f;break;case"multiple":f!==z&&(zt=!0),x=f;default:f!==z&&Gt(t,i,u,f,o,z)}i=T,r=x,o=se,$!=null?Fr(t,!!r,$,!1):!!o!=!!r&&(i!=null?Fr(t,!!r,i,!0):Fr(t,!!r,r?[]:"",!1));return;case"textarea":se=$=null;for(T in r)if(u=r[T],r.hasOwnProperty(T)&&u!=null&&!o.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Gt(t,i,T,null,o,u)}for(x in o)if(u=o[x],f=r[x],o.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":u!==f&&(zt=!0),$=u;break;case"defaultValue":u!==f&&(zt=!0),se=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(a(91));break;default:u!==f&&Gt(t,i,x,u,o,f)}h_(t,$,se);return;case"option":for(var Fe in r)if($=r[Fe],r.hasOwnProperty(Fe)&&$!=null&&!o.hasOwnProperty(Fe))switch(Fe){case"selected":t.selected=!1;break;default:Gt(t,i,Fe,null,o,$)}for(z in o)if($=o[z],se=r[z],o.hasOwnProperty(z)&&$!==se&&($!=null||se!=null))switch(z){case"selected":$!==se&&(zt=!0),t.selected=$&&typeof $!="function"&&typeof $!="symbol";break;default:Gt(t,i,z,$,o,se)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var et in r)$=r[et],r.hasOwnProperty(et)&&$!=null&&!o.hasOwnProperty(et)&&Gt(t,i,et,null,o,$);for(te in o)if($=o[te],se=r[te],o.hasOwnProperty(te)&&$!==se&&($!=null||se!=null))switch(te){case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(a(137,i));break;default:Gt(t,i,te,$,o,se)}return;default:if(vd(i)){for(var vt in r)$=r[vt],r.hasOwnProperty(vt)&&$!==void 0&&!o.hasOwnProperty(vt)&&gp(t,i,vt,void 0,o,$);for(le in o)$=o[le],se=r[le],!o.hasOwnProperty(le)||$===se||$===void 0&&se===void 0||gp(t,i,le,$,o,se);return}}for(var ee in r)$=r[ee],r.hasOwnProperty(ee)&&$!=null&&!o.hasOwnProperty(ee)&&Gt(t,i,ee,null,o,$);for(ye in o)$=o[ye],se=r[ye],!o.hasOwnProperty(ye)||$===se||$==null&&se==null||Gt(t,i,ye,$,o,se)}function Sx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function jM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,i=0,r=performance.getEntriesByType("resource"),o=0;o<r.length;o++){var u=r[o],f=u.transferSize,x=u.initiatorType,T=u.duration;if(f&&T&&Sx(x)){for(x=0,T=u.responseEnd,o+=1;o<r.length;o++){var z=r[o],te=z.startTime;if(te>T)break;var le=z.transferSize,ye=z.initiatorType;le&&Sx(ye)&&(z=z.responseEnd,x+=le*(z<T?1:(T-te)/(z-te)))}if(--o,i+=8*(f+x)/(u.duration/1e3),t++,10<t)break}}if(0<t)return i/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var _p=null,vp=null;function Wl(t){return t.nodeType===9?t:t.ownerDocument}function Ex(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Mx(t,i){if(t===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&i==="foreignObject"?0:t}function Tx(t,i,r,o){return r=Wl(r).createElement(t),r[qe]=o,r[ze]=i,Dn(r,t,i),ht(r),r}function xp(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var yp=null;function XM(){var t=window.event;return t&&t.type==="popstate"?t===yp?!1:(yp=t,!0):(yp=null,!1)}var bp=typeof setTimeout=="function"?setTimeout:void 0,qM=typeof clearTimeout=="function"?clearTimeout:void 0,Ax=typeof Promise=="function"?Promise:void 0,wx=typeof requestAnimationFrame=="function"?requestAnimationFrame:bp,WM=typeof queueMicrotask=="function"?queueMicrotask:typeof Ax<"u"?function(t){return Ax.resolve(null).then(t).catch(YM)}:bp;function YM(t){setTimeout(function(){throw t})}function ys(t){return t==="head"}function Cx(t,i){var r=i,o=0;do{var u=r.nextSibling;if(t.removeChild(r),u&&u.nodeType===8)if(r=u.data,r==="/$"||r==="/&"){if(o===0){t.removeChild(u),Mo(i);return}o--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")o++;else if(r==="html")Rp(t.ownerDocument.documentElement);else if(r==="head"){r=t.ownerDocument.head,Rp(r);for(var f=r.firstChild;f;){var x=f.nextSibling,T=f.nodeName;f[tt]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||r.removeChild(f),f=x}}else r==="body"&&Rp(t.ownerDocument.body);r=u}while(r);Mo(i)}function Rx(t,i){var r=t;t=0;do{var o=r.nextSibling;if(r.nodeType===1?i?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(i?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),o&&o.nodeType===8)if(r=o.data,r==="/$"){if(t===0)break;t--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||t++;r=o}while(r)}function Nx(t,i,r){if(i=CSS.escape(i)!==i?"r-"+btoa(i).replace(/=/g,""):i,t.style.viewTransitionName=i,r!=null&&(t.style.viewTransitionClass=r),r=getComputedStyle(t),r.display==="inline"){if(i=t.getClientRects(),i.length===1)var o=1;else for(var u=o=0;u<i.length;u++){var f=i[u];0<f.width&&0<f.height&&o++}o===1&&(t=t.style,t.display=i.length===1?"inline-block":"block",t.marginTop="-"+r.paddingTop,t.marginBottom="-"+r.paddingBottom)}}function Dx(t,i){t=t.style,i=i.style;var r=i!=null?i.hasOwnProperty("viewTransitionName")?i.viewTransitionName:i.hasOwnProperty("view-transition-name")?i["view-transition-name"]:null:null;t.viewTransitionName=r==null||typeof r=="boolean"?"":(""+r).trim(),r=i!=null?i.hasOwnProperty("viewTransitionClass")?i.viewTransitionClass:i.hasOwnProperty("view-transition-class")?i["view-transition-class"]:null:null,t.viewTransitionClass=r==null||typeof r=="boolean"?"":(""+r).trim(),t.display==="inline-block"&&(i==null?t.display=t.margin="":(r=i.display,t.display=r==null||typeof r=="boolean"?"":r,r=i.margin,r!=null?t.margin=r:(r=i.hasOwnProperty("marginTop")?i.marginTop:i["margin-top"],t.marginTop=r==null||typeof r=="boolean"?"":r,i=i.hasOwnProperty("marginBottom")?i.marginBottom:i["margin-bottom"],t.marginBottom=i==null||typeof i=="boolean"?"":i)))}function ZM(t,i,r){return r=r.ownerDocument.defaultView,{rect:t,abs:i.position==="absolute"||i.position==="fixed",clip:i.clipPath!=="none"||i.overflow!=="visible"||i.filter!=="none"||i.mask!=="none"||i.mask!=="none"||i.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=r.innerHeight&&t.left<=r.innerWidth}}function Sp(t){var i=t.getBoundingClientRect(),r=getComputedStyle(t);return ZM(i,r,t)}function KM(t){return t.documentElement.clientHeight}function QM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function $M(t,i,r,o,u,f,x,T,z){var te=i.nodeType===9?i:i.ownerDocument;try{var le=te.startViewTransition({update:function(){var $=te.defaultView,se=$.navigation&&$.navigation.transition,Fe=te.fonts.status;o();var et=[];if(Fe==="loaded"&&(KM(te),te.fonts.status==="loading"&&et.push(te.fonts.ready)),Fe=et.length,t!==null)for(var vt=t.suspenseyImages,ee=0,j=0;j<vt.length;j++){var ie=vt[j];if(!ie.complete){var xe=ie.getBoundingClientRect();if(0<xe.bottom&&0<xe.right&&xe.top<$.innerHeight&&xe.left<$.innerWidth){if(ee+=$x(ie),ee>Ku){et.length=Fe;break}ie=new Promise(QM.bind(ie)),et.push(ie)}}}if(0<et.length)return $=Promise.race([Promise.all(et),new Promise(function(Ze){return setTimeout(Ze,500)})]).then(u,u),(se?Promise.allSettled([se.finished,$]):$).then(f,f);if(u(),se)return se.finished.then(f,f);f()},types:r});te.__reactViewTransition=le;var ye=[];return le.ready.then(function(){for(var $=te.documentElement.getAnimations({subtree:!0}),se=0;se<$.length;se++){var Fe=$[se],et=Fe.effect,vt=et.pseudoElement;if(vt!=null&&vt.startsWith("::view-transition")){ye.push(Fe),Fe=et.getKeyframes();for(var ee=vt=void 0,j=!0,ie=0;ie<Fe.length;ie++){var xe=Fe[ie],Ze=xe.width;if(vt===void 0)vt=Ze;else if(vt!==Ze){j=!1;break}if(Ze=xe.height,ee===void 0)ee=Ze;else if(ee!==Ze){j=!1;break}delete xe.width,delete xe.height,xe.transform==="none"&&delete xe.transform}j&&vt!==void 0&&ee!==void 0&&(et.setKeyframes(Fe),j=getComputedStyle(et.target,et.pseudoElement),j.width!==vt||j.height!==ee)&&(j=Fe[0],j.width=vt,j.height=ee,j=Fe[Fe.length-1],j.width=vt,j.height=ee,et.setKeyframes(Fe))}}x()},function($){te.__reactViewTransition===le&&(te.__reactViewTransition=null);try{if(typeof $=="object"&&$!==null)switch($.name){case"InvalidStateError":($.message==="View transition was skipped because document visibility state is hidden."||$.message==="Skipping view transition because document visibility state has become hidden."||$.message==="Skipping view transition because viewport size changed."||$.message==="Transition was aborted because of invalid state")&&($=null)}$!==null&&z($)}finally{o(),u(),x()}}),le.finished.finally(function(){for(var $=0;$<ye.length;$++)ye[$].cancel();te.__reactViewTransition===le&&(te.__reactViewTransition=null),T()}),le}catch{return o(),u(),x(),null}}function gr(t,i){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+i+")"}gr.prototype.animate=function(t,i){return i=typeof i=="number"?{duration:i}:B({},i),i.pseudoElement=this._selector,this._scope.animate(t,i)},gr.prototype.getAnimations=function(){for(var t=this._scope,i=this._selector,r=t.getAnimations({subtree:!0}),o=[],u=0;u<r.length;u++){var f=r[u].effect;f!==null&&f.target===t&&f.pseudoElement===i&&o.push(r[u])}return o},gr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Ux(t){return{name:t,group:new gr("group",t),imagePair:new gr("image-pair",t),old:new gr("old",t),new:new gr("new",t)}}function hi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}hi.prototype.addEventListener=function(t,i,r){var o=null,u=null;if(!(r!=null&&typeof r!="boolean"&&(o=r.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Ox(f,t,i,r)===-1){var x=this,T=i;r!=null&&typeof r!="boolean"&&r.once===!0&&(T=function(z){x.removeEventListener(t,i,r),typeof i=="function"?i.call(this,z):i.handleEvent(z)}),o!==null&&(u=x.removeEventListener.bind(x,t,i,r),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=vo(r),f.push({type:t,listener:i,optionsOrUseCapture:r,attachedListener:T,cleanup:u}),_(this._fragmentFiber.child,!1,JM,t,T,o)}this._eventListeners=f}};function JM(t,i,r,o){return b(t).addEventListener(i,r,o),!1}hi.prototype.removeEventListener=function(t,i,r){var o=this._eventListeners;if(o!==null&&(i=Ox(o,t,i,r),i!==-1)){var u=o[i];r=u.attachedListener;var f=u.cleanup;u=vo(u.optionsOrUseCapture),_(this._fragmentFiber.child,!1,eT,t,r,u),o.splice(i,1),f!==null&&f()}};function eT(t,i,r,o){return b(t).removeEventListener(i,r,o),!1}function vo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Lx(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Ox(t,i,r,o){if(t.length===0)return-1;o=Lx(o);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===i&&f.listener===r&&Lx(f.optionsOrUseCapture)===o)return u}return-1}hi.prototype.dispatchEvent=function(t){var i=v(this._fragmentFiber);if(i===null)return!0;i=b(i);var r=this._eventListeners;if(r!==null&&0<r.length||!t.bubbles){var o=i.nodeType===9?i.createComment(""):document.createTextNode("");if(r)for(var u=0;u<r.length;u++){var f=r[u];o.addEventListener(f.type,f.attachedListener,vo(f.optionsOrUseCapture))}if(i.appendChild(o),t=o.dispatchEvent(t),r)for(u=0;u<r.length;u++)f=r[u],o.removeEventListener(f.type,f.attachedListener,vo(f.optionsOrUseCapture));return i.removeChild(o),t}return i.dispatchEvent(t)},hi.prototype.focus=function(t){_(this._fragmentFiber.child,!0,Ix,t,void 0,void 0)};function Ix(t,i){return t.tag===6?!1:(t=b(t),dT(t,i))}hi.prototype.focusLast=function(t){var i=[];_(this._fragmentFiber.child,!0,Ep,i,void 0,void 0);for(var r=i.length-1;0<=r&&!Ix(i[r],t);r--);};function Ep(t,i){return i.push(t),!1}hi.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=b(t),t=Wl(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,tT,t,void 0,void 0))};function tT(t,i){return t.tag===6?!1:(t=b(t),t===i||t.contains(i)?(i.blur(),!0):!1)}hi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,nT,t,void 0,void 0)};function nT(t,i){return t.tag===6||(t=b(t),i.observe(t)),!1}hi.prototype.unobserveUsing=function(t){var i=this._observers;if(i!==null&&i.has(t)){i.delete(t),_(this._fragmentFiber.child,!1,iT,t,void 0,void 0);for(var r=i=0;r<Gi.length;r++){var o=Gi[r];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):Gi[i++]=o}Gi.length=i}};function iT(t,i){return t.tag===6||(t=b(t),i.unobserve(t)),!1}var Gi=[],Mp=!1;function aT(t,i,r){Gi.push({fragmentInstance:t,observer:i,instance:r}),Mp||(Mp=!0,hT(function(){Mp=!1;var o=Gi;Gi=[];for(var u=0;u<o.length;u++){var f=o[u];f.observer.unobserve(f.instance)}}))}hi.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,sT,t,void 0,void 0),t};function sT(t,i){if(t.tag===6){t=t.stateNode;var r=t.ownerDocument.createRange();r.selectNodeContents(t),i.push.apply(i,r.getClientRects())}else t=b(t),i.push.apply(i,t.getClientRects());return!1}hi.prototype.getRootNode=function(t){var i=v(this._fragmentFiber);return i===null?this:b(i).getRootNode(t)},hi.prototype.compareDocumentPosition=function(t){var i=v(this._fragmentFiber);if(i===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];_(this._fragmentFiber.child,!1,Ep,r,void 0,void 0);var o=b(i);if(r.length===0){if(r=o,S(this._fragmentFiber)){e:{for(i=this._fragmentFiber.return;i!==null;){if(i.tag===4){i=i.stateNode.containerInfo;break e}if(i.tag===3||i.tag===5||i.tag===27)break;i=i.return}i=null}i!=null&&(r=i)}i=this._fragmentFiber;var u=o=r.compareDocumentPosition(t);return r===t?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(r=M(i)[1],r===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=b(r).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}i=b(r[0]),u=b(r[r.length-1]);var f=S(this._fragmentFiber)?i.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=i.compareDocumentPosition(t),T=u.compareDocumentPosition(t),z=x&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=o&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,i=o&&i===t||f&&u===t||z||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&i===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,i&Node.DOCUMENT_POSITION_DISCONNECTED||i&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||rT(i,this._fragmentFiber,r[0],r[r.length-1],t)?i:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function rT(t,i,r,o,u){var f=pn(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!f)e:{for(;f!==null;){if(f.tag===7&&(f===i||f.alternate===i)){r=!0;break e}f=f.return}r=!1}return r}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;e:{for(f=i,i=v(i);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==i&&f.alternate!==i)){f=!0;break e}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((i=!!f)&&!(i=f===r)&&(i=F(r,f,Z),i===null?i=!1:(_(i,!0,P,f,r),f=y,y=null,i=f!==null)),i):t&Node.DOCUMENT_POSITION_FOLLOWING?((i=!!f)&&!(i=f===o)&&(i=F(o,f,Z),i===null?i=!1:(_(i,!0,U,f,o),f=y,I=y=null,i=f!==null)),i):!1}function Px(t,i){var r=t.ownerDocument.createRange();r.selectNodeContents(t),t=r.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,i?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}hi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(a(566));var i=[];_(this._fragmentFiber.child,!1,Ep,i,void 0,void 0);var r=t!==!1;if(i.length===0){var o=M(this._fragmentFiber);if(o=r?o[1]||o[0]||v(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=b(o),Px(t,r);return}if(o=b(o),o.nodeType!==9){if(o.nodeType===11){r="host"in o?o.host:null,r!==null&&r.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=r?i.length-1:0;o!==(r?-1:i.length);){var u=i[o];u.tag===6?(u=b(u),Px(u,r)):b(u).scrollIntoView(t),o+=r?-1:1}};function oT(t,i){return t=b(t),zx(t,i),!1}function zx(t,i){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(i)}function Bx(t,i){var r=i._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var u=r[o];t.addEventListener(u.type,u.attachedListener,vo(u.optionsOrUseCapture))}t.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(f){for(var x=0,T=0;T<Gi.length;T++){var z=Gi[T];(z.fragmentInstance!==i||z.observer!==f||z.instance!==t)&&(Gi[x++]=z)}Gi.length=x,f.observe(t)}),zx(t,i))}function lT(t,i){var r=i._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var u=r[o];t.removeEventListener(u.type,u.attachedListener,vo(u.optionsOrUseCapture))}t.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(f){typeof f.rootMargin=="string"?aT(i,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(i))}function Tp(t){var i=t.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var r=i;switch(i=i.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":Tp(r),Ut(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}t.removeChild(r)}}function cT(t,i,r,o){for(;t.nodeType===1;){var u=r;if(t.nodeName.toLowerCase()!==i.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[tt])switch(i){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(i==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=wi(t.nextSibling),t===null)break}return null}function uT(t,i,r){if(i==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!r||(t=wi(t.nextSibling),t===null))return null;return t}function Fx(t,i){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=wi(t.nextSibling),t===null))return null;return t}function Ap(t){return t.data==="$?"||t.data==="$~"}function wp(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function fT(t,i){var r=t.ownerDocument;if(t.data==="$~")t._reactRetry=i;else if(t.data!=="$?"||r.readyState!=="loading")i();else{var o=function(){i(),r.removeEventListener("DOMContentLoaded",o)};r.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function wi(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return t}var Cp=null;function Hx(t){t=t.nextSibling;for(var i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="/$"||r==="/&"){if(i===0)return wi(t.nextSibling);i--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||i++}t=t.nextSibling}return null}function kx(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(i===0)return t;i--}else r!=="/$"&&r!=="/&"||i++}t=t.previousSibling}return null}function dT(t,i){function r(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",r,!0),(t.focus||HTMLElement.prototype.focus).call(t,i)}finally{t.ownerDocument.removeEventListener("focus",r,!0)}return o}function hT(t){wx(function(){wx(function(i){return t(i)})})}function Vx(t,i,r){switch(i=Wl(r),t){case"html":if(t=i.documentElement,!t)throw Error(a(452));return t;case"head":if(t=i.head,!t)throw Error(a(453));return t;case"body":if(t=i.body,!t)throw Error(a(454));return t;default:throw Error(a(451))}}function Gx(t,i,r){for(var o in r){var u=r[o];r.hasOwnProperty(o)&&u!=null&&Gt(t,i,o,null,VM,u)}r.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ta&&(t.onclick=null),Ut(t)}function Rp(t){for(var i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Ut(t)}var Ci=new Map,jx=new Set;function Yl(t){if(typeof t.getRootNode=="function"){var i=t.getRootNode();if(i.nodeType===9||i.nodeType===11)return i}return t.nodeType===9?t:t.ownerDocument}var Ua=Le.d;Le.d={f:pT,r:mT,D:gT,C:_T,L:vT,m:xT,X:bT,S:yT,M:ST};function pT(){var t=Ua.f(),i=ku();return t||i}function mT(t){var i=ai(t);i!==null&&i.tag===5&&i.type==="form"?qv(i):Ua.r(t)}var xo=typeof document>"u"?null:document;function Xx(t,i,r){var o=xo;if(o&&typeof i=="string"&&i){var u=yi(i);u='link[rel="'+t+'"][href="'+u+'"]',typeof r=="string"&&(u+='[crossorigin="'+r+'"]'),jx.has(u)||(jx.add(u),t={rel:t,crossOrigin:r,href:i},o.querySelector(u)===null&&(i=o.createElement("link"),Dn(i,"link",t),ht(i),o.head.appendChild(i)))}}function gT(t){Ua.D(t),Xx("dns-prefetch",t,null)}function _T(t,i){Ua.C(t,i),Xx("preconnect",t,i)}function vT(t,i,r){Ua.L(t,i,r);var o=xo;if(o&&t&&i){var u='link[rel="preload"][as="'+yi(i)+'"]';i==="image"&&r&&r.imageSrcSet?(u+='[imagesrcset="'+yi(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(u+='[imagesizes="'+yi(r.imageSizes)+'"]')):u+='[href="'+yi(t)+'"]';var f=u;switch(i){case"style":f=yo(t);break;case"script":f=bo(t)}if(!(Ci.has(f)||(t=B({rel:"preload",href:i==="image"&&r&&r.imageSrcSet?void 0:t,as:i},r),Ci.set(f,t),o.querySelector(u)!==null||i==="style"&&o.querySelector(Zl(f))||i==="script"&&o.querySelector(Kl(f))))){var x=o.createElement("link");Dn(x,"link",t),i==="style"&&(x[Yn]=!0,x.onload=x.onerror=function(){si(x)}),ht(x),o.head.appendChild(x)}}}function xT(t,i){Ua.m(t,i);var r=xo;if(r&&t){var o=i&&typeof i.as=="string"?i.as:"script",u='link[rel="modulepreload"][as="'+yi(o)+'"][href="'+yi(t)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=bo(t)}if(!Ci.has(f)&&(t=B({rel:"modulepreload",href:t},i),Ci.set(f,t),r.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(Kl(f)))return}o=r.createElement("link"),Dn(o,"link",t),ht(o),r.head.appendChild(o)}}}function yT(t,i,r){Ua.S(t,i,r);var o=xo;if(o&&t){var u=xi(o).hoistableStyles,f=yo(t);i=i||"default";var x=u.get(f);if(!x){var T={loading:0,preload:null};if(x=o.querySelector(Zl(f)))T.loading=5;else{t=B({rel:"stylesheet",href:t,"data-precedence":i},r),(r=Ci.get(f))&&Np(t,r);var z=x=o.createElement("link");ht(z),Dn(z,"link",t),z._p=new Promise(function(te,le){z.onload=te,z.onerror=le}),z.addEventListener("load",function(){T.loading|=1}),z.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Yu(x,i,o)}x={type:"stylesheet",instance:x,count:1,state:T},u.set(f,x)}}}function bT(t,i){Ua.X(t,i);var r=xo;if(r&&t){var o=xi(r).hoistableScripts,u=bo(t),f=o.get(u);f||(f=r.querySelector(Kl(u)),f||(t=B({src:t,async:!0},i),(i=Ci.get(u))&&Dp(t,i),f=r.createElement("script"),ht(f),Dn(f,"link",t),r.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function ST(t,i){Ua.M(t,i);var r=xo;if(r&&t){var o=xi(r).hoistableScripts,u=bo(t),f=o.get(u);f||(f=r.querySelector(Kl(u)),f||(t=B({src:t,async:!0,type:"module"},i),(i=Ci.get(u))&&Dp(t,i),f=r.createElement("script"),ht(f),Dn(f,"link",t),r.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function qx(t,i,r,o){var u=(u=L.current)?Yl(u):null;if(!u)throw Error(a(446));switch(t){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(r=yo(r.href),i=xi(u).hoistableStyles,o=i.get(r),o||(o={type:"style",instance:null,count:0,state:null},i.set(r,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){t=yo(r.href);var f=xi(u).hoistableStyles,x=f.get(t);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=u.querySelector(Zl(t)))?f._p||(x.instance=f,x.state.loading=5):(f=Ci.get(t),f||(f={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},Ci.set(t,f)),ET(u,t,f,x.state))),i&&o===null)throw Error(a(528,""));return x}if(i&&o!==null)throw Error(a(529,""));return null;case"script":return i=r.async,r=r.src,typeof r=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(r=bo(r),i=xi(u).hoistableScripts,o=i.get(r),o||(o={type:"script",instance:null,count:0,state:null},i.set(r,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,t))}}function yo(t){return'href="'+yi(t)+'"'}function Zl(t){return'link[rel="stylesheet"]['+t+"]"}function Wx(t){return B({},t,{"data-precedence":t.precedence,precedence:null})}function ET(t,i,r,o){if(i=t.querySelector('link[rel="preload"][as="style"]['+i+"]")){if(i[Yn]!==!0){o.loading=1;return}}else i=t.createElement("link"),i[Yn]=!0,i.onload=i.onerror=si.bind(null,i),Dn(i,"link",r),ht(i),t.head.appendChild(i);o.preload=i,i.addEventListener("load",function(){return o.loading|=1}),i.addEventListener("error",function(){return o.loading|=2})}function bo(t){return'[src="'+yi(t)+'"]'}function Kl(t){return"script[async]"+t}function Yx(t,i,r){if(i.count++,i.instance===null)switch(i.type){case"style":var o=t.querySelector('style[data-href~="'+yi(r.href)+'"]');if(o)return i.instance=o,ht(o),o;var u=B({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),ht(o),Dn(o,"style",u),Yu(o,r.precedence,t),i.instance=o;case"stylesheet":u=yo(r.href);var f=t.querySelector(Zl(u));if(f)return i.state.loading|=4,i.instance=f,ht(f),f;o=Wx(r),(u=Ci.get(u))&&Np(o,u),f=(t.ownerDocument||t).createElement("link"),ht(f);var x=f;return x._p=new Promise(function(T,z){x.onload=T,x.onerror=z}),Dn(f,"link",o),i.state.loading|=4,Yu(f,r.precedence,t),i.instance=f;case"script":return f=bo(r.src),(u=t.querySelector(Kl(f)))?(i.instance=u,ht(u),u):(o=r,(u=Ci.get(f))&&(o=B({},r),Dp(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),ht(u),Dn(u,"link",o),t.head.appendChild(u),i.instance=u);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(o=i.instance,i.state.loading|=4,Yu(o,r.precedence,t));return i.instance}function Yu(t,i,r){for(var o=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,x=0;x<o.length;x++){var T=o[x];if(T.dataset.precedence===i)f=T;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(i=r.nodeType===9?r.head:r,i.insertBefore(t,i.firstChild))}function Np(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.title==null&&(t.title=i.title)}function Dp(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.integrity==null&&(t.integrity=i.integrity)}var Zu=null;function Zx(t,i,r){if(Zu===null){var o=new Map,u=Zu=new Map;u.set(r,o)}else u=Zu,o=u.get(r),o||(o=new Map,u.set(r,o));if(o.has(t))return o;for(o.set(t,null),r=r.getElementsByTagName(t),u=0;u<r.length;u++){var f=r[u];if(!(f[tt]||f[qe]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(i)||"";x=t+x;var T=o.get(x);T?T.push(f):o.set(x,[f])}}return o}function Up(t,i,r){t=t.ownerDocument||t,t.head.insertBefore(r,i==="title"?t.querySelector("head > title"):null)}function MT(t,i,r){if(r===1||i.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return t=i.disabled,typeof i.precedence=="string"&&t==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function Kx(t,i){return t==="img"&&i.src!=null&&i.src!==""&&i.onLoad==null&&i.loading!=="lazy"}function Qx(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function $x(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Jx(t,i){typeof i.decode=="function"&&(t.imgCount++,i.complete||(t.imgBytes+=$x(i),t.suspenseyImages.push(i)),t=wT.bind(t),i.decode().then(t,t))}function TT(t,i,r,o){if(r.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var u=yo(o.href),f=i.querySelector(Zl(u));if(f){i=f._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(t.count++,t=Ql.bind(t),i.then(t,t)),r.state.loading|=4,r.instance=f,ht(f);return}f=i.ownerDocument||i,o=Wx(o),(u=Ci.get(u))&&Np(o,u),f=f.createElement("link"),ht(f);var x=f;x._p=new Promise(function(T,z){x.onload=T,x.onerror=z}),Dn(f,"link",o),r.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(r,i),(i=r.state.preload)&&(r.state.loading&3)===0&&(t.count++,r=Ql.bind(t),i.addEventListener("load",r),i.addEventListener("error",r))}}var Ku=0;function AT(t,i){return t.stylesheets&&t.count===0&&$u(t,t.stylesheets),0<t.count||0<t.imgCount?function(r){var o=setTimeout(function(){if(t.stylesheets&&$u(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+i);0<t.imgBytes&&Ku===0&&(Ku=62500*jM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&$u(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Ku?50:800)+i);return t.unsuspend=r,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function ey(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)$u(t,t.stylesheets);else if(t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}}}function Ql(){this.count--,ey(this)}function wT(){this.imgCount--,ey(this)}var Qu=null;function $u(t,i){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Qu=new Map,i.forEach(CT,t),Qu=null,Ql.call(t))}function CT(t,i){if(!(i.state.loading&4)){var r=Qu.get(t);if(r)var o=r.get(null);else{r=new Map,Qu.set(t,r);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(r.set(x.dataset.precedence,x),o=x)}o&&r.set(null,o)}u=i.instance,x=u.getAttribute("data-precedence"),f=r.get(x)||o,f===o&&r.set(null,u),r.set(x,u),this.count++,o=Ql.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),i.state.loading|=4}}var So={$$typeof:he,Provider:null,Consumer:null,_currentValue:St,_currentValue2:St,_threadCount:0};function RT(t,i,r,o,u,f,x,T,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=$a(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$a(0),this.hiddenUpdates=$a(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function ty(t,i,r,o,u,f,x,T,z,te,le,ye){return t=new RT(t,i,r,x,z,te,le,ye,T),i=1,f===!0&&(i|=24),f=Zn(3,null,null,i),t.current=f,f.stateNode=t,i=Wd(),i.refCount++,t.pooledCache=i,i.refCount++,f.memoizedState={element:o,isDehydrated:r,cache:i},Qd(f),t}function ny(t){return t?(t=Wr,t):Wr}function iy(t,i,r,o,u,f){u=ny(u),o.context===null?o.context=u:o.pendingContext=u,o=ls(i),o.payload={element:r},f=f===void 0?null:f,f!==null&&(o.callback=f),r=cs(t,o,i),r!==null&&(Jn(r,t,i),Cl(r,t,i))}function ay(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var r=t.retryLane;t.retryLane=r!==0&&r<i?r:i}}function Lp(t,i){ay(t,i),(t=t.alternate)&&ay(t,i)}function sy(t){if(t.tag===13||t.tag===31){var i=Js(t,67108864);i!==null&&Jn(i,t,67108864),Lp(t,67108864)}}function ry(t){if(t.tag===13||t.tag===31){var i=di();i=Ee(i);var r=Js(t,i);r!==null&&Jn(r,t,i),Lp(t,i)}}var Eo=!0;function NT(t,i,r,o){var u=Ce.T;Ce.T=null;var f=Le.p;try{Le.p=2,Op(t,i,r,o)}finally{Le.p=f,Ce.T=u}}function DT(t,i,r,o){var u=Ce.T;Ce.T=null;var f=Le.p;try{Le.p=8,Op(t,i,r,o)}finally{Le.p=f,Ce.T=u}}function Op(t,i,r,o){if(Eo){var u=Ip(o);if(u===null)mp(t,i,o,Ju,r),ly(t,o);else if(LT(u,t,i,r,o))o.stopPropagation();else if(ly(t,o),i&4&&-1<UT.indexOf(t)){for(;u!==null;){var f=ai(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=ii(f.pendingLanes);if(x!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;x;){var z=1<<31-bn(x);T.entanglements[1]|=z,x&=~z}fa(f),(Bt&6)===0&&(Bu=q()+500,jl(0))}}break;case 31:case 13:T=Js(f,2),T!==null&&Jn(T,f,2),ku(),Lp(f,2)}if(f=Ip(o),f===null&&mp(t,i,o,Ju,r),f===u)break;u=f}u!==null&&o.stopPropagation()}else mp(t,i,o,null,r)}}function Ip(t){return t=yd(t),Pp(t)}var Ju=null;function Pp(t){if(Ju=null,t=pn(t),t!==null){var i=c(t);if(i===null)t=null;else{var r=i.tag;if(r===13){if(t=d(i),t!==null)return t;t=null}else if(r===31){if(t=h(i),t!==null)return t;t=null}else if(r===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null)}}return Ju=t,null}function oy(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(me()){case ae:return 2;case ue:return 8;case ge:case Pe:return 32;case Ye:return 268435456;default:return 32}default:return 32}}var zp=!1,bs=null,Ss=null,Es=null,$l=new Map,Jl=new Map,Ms=[],UT="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ly(t,i){switch(t){case"focusin":case"focusout":bs=null;break;case"dragenter":case"dragleave":Ss=null;break;case"mouseover":case"mouseout":Es=null;break;case"pointerover":case"pointerout":$l.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Jl.delete(i.pointerId)}}function ec(t,i,r,o,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:i,domEventName:r,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},i!==null&&(i=ai(i),i!==null&&sy(i)),t):(t.eventSystemFlags|=o,i=t.targetContainers,u!==null&&i.indexOf(u)===-1&&i.push(u),t)}function LT(t,i,r,o,u){switch(i){case"focusin":return bs=ec(bs,t,i,r,o,u),!0;case"dragenter":return Ss=ec(Ss,t,i,r,o,u),!0;case"mouseover":return Es=ec(Es,t,i,r,o,u),!0;case"pointerover":var f=u.pointerId;return $l.set(f,ec($l.get(f)||null,t,i,r,o,u)),!0;case"gotpointercapture":return f=u.pointerId,Jl.set(f,ec(Jl.get(f)||null,t,i,r,o,u)),!0}return!1}function cy(t){var i=pn(t.target);if(i!==null){var r=c(i);if(r!==null){if(i=r.tag,i===13){if(i=d(r),i!==null){t.blockedOn=i,Ve(t.priority,function(){ry(r)});return}}else if(i===31){if(i=h(r),i!==null){t.blockedOn=i,Ve(t.priority,function(){ry(r)});return}}else if(i===3&&r.stateNode.current.memoizedState.isDehydrated){t.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ef(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var r=Ip(t.nativeEvent);if(r===null){r=t.nativeEvent;var o=new r.constructor(r.type,r);xd=o,r.target.dispatchEvent(o),xd=null}else return i=ai(r),i!==null&&sy(i),t.blockedOn=r,!1;i.shift()}return!0}function uy(t,i,r){ef(t)&&r.delete(i)}function OT(){zp=!1,bs!==null&&ef(bs)&&(bs=null),Ss!==null&&ef(Ss)&&(Ss=null),Es!==null&&ef(Es)&&(Es=null),$l.forEach(uy),Jl.forEach(uy)}function tf(t,i){t.blockedOn===i&&(t.blockedOn=null,zp||(zp=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,OT)))}var nf=null;function fy(t){nf!==t&&(nf=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){nf===t&&(nf=null);for(var i=0;i<t.length;i+=3){var r=t[i],o=t[i+1],u=t[i+2];if(typeof o!="function"){if(Pp(o||r)===null)continue;break}var f=ai(r);f!==null&&(t.splice(i,3),i-=3,vh(f,{pending:!0,data:u,method:r.method,action:o},o,u))}}))}function Mo(t){function i(z){return tf(z,t)}bs!==null&&tf(bs,t),Ss!==null&&tf(Ss,t),Es!==null&&tf(Es,t),$l.forEach(i),Jl.forEach(i);for(var r=0;r<Ms.length;r++){var o=Ms[r];o.blockedOn===t&&(o.blockedOn=null)}for(;0<Ms.length&&(r=Ms[0],r.blockedOn===null);)cy(r),r.blockedOn===null&&Ms.shift();if(r=(t.ownerDocument||t).$$reactFormReplay,r!=null)for(o=0;o<r.length;o+=3){var u=r[o],f=r[o+1],x=u[ze]||null;if(typeof f=="function")x||fy(r);else if(x){var T=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[ze]||null)T=x.formAction;else if(Pp(u)!==null)continue}else T=x.action;typeof T=="function"?r[o+1]=T:(r.splice(o,3),o-=3),fy(r)}}}function dy(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function i(){u!==null&&(u(),u=null),o||setTimeout(r,20)}function r(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(r,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),u!==null&&(u(),u=null)}}}function Bp(t){this._internalRoot=t}af.prototype.render=Bp.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(a(409));var r=i.current,o=di();iy(r,o,t,i,null,null)},af.prototype.unmount=Bp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;iy(t.current,2,null,t,null,null),ku(),i[rt]=null}};function af(t){this._internalRoot=t}af.prototype.unstable_scheduleHydration=function(t){if(t){var i=ke();t={blockedOn:null,target:t,priority:i};for(var r=0;r<Ms.length&&i!==0&&i<Ms[r].priority;r++);Ms.splice(r,0,t),r===0&&cy(t)}};var hy=e.version;if(hy!=="19.3.1")throw Error(a(527,hy,"19.3.1"));Le.findDOMNode=function(t){var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(a(188)):(t=Object.keys(t).join(","),Error(a(268,t)));return t=m(i),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var IT={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ce,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sf=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sf.isDisabled&&sf.supportsFiber)try{gt=sf.inject(IT),Lt=sf}catch{}}return nc.createRoot=function(t,i){if(!l(t))throw Error(a(299));var r=!1,o="",u=n0,f=i0,x=a0;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(o=i.identifierPrefix),i.onUncaughtError!==void 0&&(u=i.onUncaughtError),i.onCaughtError!==void 0&&(f=i.onCaughtError),i.onRecoverableError!==void 0&&(x=i.onRecoverableError)),i=ty(t,1,!1,null,null,r,o,null,u,f,x,dy),t[rt]=i.current,pp(t),new Bp(i)},nc.hydrateRoot=function(t,i,r){if(!l(t))throw Error(a(299));var o=!1,u="",f=n0,x=i0,T=a0,z=null;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onUncaughtError!==void 0&&(f=r.onUncaughtError),r.onCaughtError!==void 0&&(x=r.onCaughtError),r.onRecoverableError!==void 0&&(T=r.onRecoverableError),r.formState!==void 0&&(z=r.formState)),i=ty(t,1,!0,i,r??null,o,u,z,f,x,T,dy),i.context=ny(null),r=i.current,o=di(),o=Ee(o),u=ls(o),u.callback=null,cs(r,u,o),r=o,i.current.lanes=r,R(i,r),fa(i),t[rt]=i.current,pp(t),new af(i)},nc.version="19.3.1",nc}var Ey;function qT(){if(Ey)return kp.exports;Ey=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),kp.exports=XT(),kp.exports}var WT=qT();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YT=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),yS=(...s)=>s.filter((e,n,a)=>!!e&&e.trim()!==""&&a.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ZT={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KT=we.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:a,className:l="",children:c,iconNode:d,...h},p)=>we.createElement("svg",{ref:p,...ZT,width:e,height:e,stroke:s,strokeWidth:a?Number(n)*24/Number(e):n,className:yS("lucide",l),...h},[...d.map(([m,g])=>we.createElement(m,g)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ln=(s,e)=>{const n=we.forwardRef(({className:a,...l},c)=>we.createElement(KT,{ref:c,iconNode:e,className:yS(`lucide-${YT(s)}`,a),...l}));return n.displayName=`${s}`,n};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QT=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],$T=ln("ArrowUp",QT);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JT=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],bS=ln("BookOpen",JT);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eA=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],SS=ln("Check",eA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tA=[["path",{d:"M12 13v8",key:"1l5pq0"}],["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"m8 17 4-4 4 4",key:"1quai1"}]],ES=ln("CloudUpload",tA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nA=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Lm=ln("Compass",nA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iA=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],aA=ln("Copy",iA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sA=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],rA=ln("FileText",sA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oA=[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]],lA=ln("List",oA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cA=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],uA=ln("MapPin",cA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fA=[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]],dA=ln("Maximize2",fA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hA=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],Og=ln("MessageCircle",hA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pA=[["path",{d:"M5 12h14",key:"1ays0h"}]],mA=ln("Minus",pA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gA=[["path",{d:"M13.234 20.252 21 12.3",key:"1cbrk9"}],["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486",key:"1pkts6"}]],_A=ln("Paperclip",gA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vA=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],MS=ln("Plus",vA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xA=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],yA=ln("Search",xA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bA=[["path",{d:"M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5",key:"1uzm8b"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],sd=ln("SquareCheckBig",bA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SA=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],EA=ln("Square",SA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MA=[["path",{d:"M7 10v12",key:"1qc93n"}],["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",key:"emmmcr"}]],TA=ln("ThumbsUp",MA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AA=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],wA=ln("Trash2",AA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CA=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],My=ln("User",CA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RA=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],rd=ln("X",RA),NA=[{id:"map",label:"Map",icon:Lm},{id:"ask",label:"Ask",icon:Og},{id:"quiz",label:"Quiz",icon:sd},{id:"library",label:"Library",icon:bS}];function DA({activeTab:s,onSelectTab:e,user:n,onOpenAuth:a}){const l=((n==null?void 0:n.displayName)||(n==null?void 0:n.email)||"S").charAt(0).toUpperCase();return E.jsxs("aside",{"aria-label":"Primary Navigation",className:"anim-rail-in fixed bottom-0 inset-x-0 z-30 h-[68px] bg-[#1f2024] border-t border-[#2f3137] flex items-center justify-around px-2 min-[820px]:static min-[820px]:h-full min-[820px]:w-[76px] min-[820px]:flex-col min-[820px]:justify-between min-[820px]:border-t-0 min-[820px]:border-r min-[820px]:py-5 min-[820px]:px-2 shrink-0",children:[E.jsx("div",{className:"hidden min-[820px]:flex flex-col items-center gap-1",children:E.jsx("div",{"aria-hidden":"true",className:"w-10 h-10 rounded-full bg-[#d6b88d] text-[#161719] flex items-center justify-center font-heading italic font-semibold text-[20px] shadow-warm transition-transform duration-300 hover:scale-105",children:"s"})}),E.jsxs("nav",{role:"tablist","aria-label":"StudyBuddy views",className:"flex items-center justify-around w-full min-[820px]:flex-col min-[820px]:gap-2",children:[NA.map(c=>{const d=c.icon,h=s===c.id;return E.jsxs("button",{type:"button",role:"tab","aria-selected":h,"aria-label":c.label,onClick:()=>e(c.id),style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-[16px] flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-all duration-300 active:scale-95 cursor-pointer ${h?"bg-[#2e2820] text-[#d6b88d] ring-1 ring-[#d6b88d]/35":"text-[#bdb4a4] hover:bg-[#282a30] hover:text-[#f2ece1]"}`,children:[E.jsx(d,{className:"w-[19px] h-[19px]",strokeWidth:h?2.2:1.8}),E.jsx("span",{children:c.label})]},c.id)}),E.jsx("button",{type:"button",onClick:a,"aria-label":n?`Account: ${n.email||n.displayName}`:"Sign in or register",className:"min-[820px]:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full cursor-pointer active:scale-95 transition-transform",children:n!=null&&n.photoURL?E.jsx("img",{src:n.photoURL,alt:"",referrerPolicy:"no-referrer",className:"w-8 h-8 rounded-full object-cover border border-[#2f3137]"}):E.jsx("span",{className:`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold ${n?"bg-[#d6b88d] text-[#161719]":"bg-[#111214] text-[#bdb4a4] border border-[#2f3137]"}`,children:n?l:E.jsx(My,{className:"w-4 h-4"})})})]}),E.jsx("div",{className:"hidden min-[820px]:flex flex-col items-center",children:E.jsx("button",{type:"button",onClick:a,"aria-label":n?`Account: ${n.email||n.displayName}`:"Sign in or register",title:n?`${n.displayName||n.email} (click to manage)`:"Sign in / Register",className:"min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer",children:n!=null&&n.photoURL?E.jsx("img",{src:n.photoURL,alt:"",referrerPolicy:"no-referrer",className:"w-10 h-10 rounded-full object-cover border border-[#d6b88d]/45 shadow-warm"}):E.jsx("span",{className:`w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-semibold border transition-colors ${n?"bg-[#d6b88d] text-[#161719] border-[#d6b88d]":"bg-[#111214] text-[#bdb4a4] border-[#2f3137] hover:border-[#d6b88d]"}`,children:n?l:E.jsx(My,{className:"w-4 h-4"})})})})]})}const Ty={map:{title:"Knowledge Map",subtitle:"Explore connected concepts from your uploaded study notes"},ask:{title:"Study Tutor",subtitle:"RAG-powered answers grounded in your notes with inline citations"},quiz:{title:"Practice Quiz",subtitle:"Targeted 5-question checks prioritizing your weakest topics"},library:{title:"Notes Library",subtitle:"Upload PDFs, Markdown, or text files and track study progress"}};function UA({activeTab:s,searchQuery:e,onSearchChange:n,onOpenUpload:a}){const l=we.useRef(null),c=Ty[s]||Ty.map;return we.useEffect(()=>{const d=h=>{var p;(h.metaKey||h.ctrlKey)&&h.key.toLowerCase()==="k"&&(h.preventDefault(),(p=l.current)==null||p.focus())};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[]),E.jsxs("header",{className:"anim-rise shrink-0 bg-[#1f2024] border-b border-[#2f3137] px-4 py-3 min-[820px]:px-7 min-[820px]:py-3.5 flex items-center justify-between gap-4",style:{"--stagger":"60ms"},children:[E.jsxs("div",{className:"anim-title min-w-0",children:[E.jsx("h1",{className:"font-heading text-[21px] min-[820px]:text-[24px] font-semibold tracking-tight text-[#f2ece1] leading-tight truncate",children:c.title}),E.jsx("p",{className:"text-[12.5px] text-[#bdb4a4] truncate hidden sm:block",children:c.subtitle})]},s),E.jsxs("div",{className:"flex items-center gap-2.5 shrink-0",children:[E.jsxs("div",{className:"hidden min-[820px]:flex items-center gap-2 bg-[#111214] border border-[#2f3137] rounded-full px-3.5 min-h-[44px] w-[260px] lg:w-[300px] focus-within:border-[#d6b88d] transition-colors",children:[E.jsx(yA,{className:"w-4 h-4 text-[#878073] shrink-0","aria-hidden":"true"}),E.jsx("input",{ref:l,type:"search",value:e,onChange:d=>n(d.target.value),placeholder:"Search concepts or notes...","aria-label":"Search concepts or notes",className:"w-full bg-transparent text-[13.5px] text-[#f2ece1] placeholder-[#878073] focus:outline-none"}),e?E.jsx("button",{type:"button",onClick:()=>n(""),"aria-label":"Clear search",className:"text-[#878073] hover:text-[#f2ece1] p-1 cursor-pointer",children:E.jsx(rd,{className:"w-3.5 h-3.5"})}):E.jsx("kbd",{className:"text-[11px] font-medium text-[#bdb4a4] bg-[#1f2024] border border-[#2f3137] rounded-full px-2 py-0.5 shrink-0",children:"⌘K"})]}),E.jsxs("button",{type:"button",onClick:a,style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:"min-h-[44px] px-4 py-2 rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold flex items-center gap-1.5 shadow-warm hover:bg-[#e3c9a2] hover:-translate-y-[1px] active:scale-[0.97] transition-all duration-250 cursor-pointer",children:[E.jsx(MS,{className:"w-4 h-4","aria-hidden":"true"}),E.jsx("span",{children:"Upload notes"})]})]})]})}function LA({activeTab:s,onSelectTab:e,searchQuery:n,onSearchChange:a,onOpenUpload:l,user:c,onOpenAuth:d,children:h}){return E.jsxs("div",{className:"h-screen w-screen overflow-hidden bg-[#161719] text-[#f2ece1] flex flex-col min-[820px]:flex-row",children:[E.jsx(DA,{activeTab:s,onSelectTab:e,user:c,onOpenAuth:d}),E.jsxs("div",{className:"flex-1 min-w-0 flex flex-col pb-[68px] min-[820px]:pb-0 overflow-hidden",children:[E.jsx(UA,{activeTab:s,searchQuery:n,onSearchChange:a,onOpenUpload:l}),E.jsx("main",{className:"flex-1 min-h-0 relative flex flex-col overflow-hidden",children:h})]})]})}function OA({isOpen:s,user:e,authEnabled:n,onClose:a,onGoogleSignIn:l,onEmailAuth:c,onSignOut:d}){const[h,p]=we.useState("login"),[m,g]=we.useState(""),[_,v]=we.useState(""),[S,M]=we.useState(""),[A,b]=we.useState(!1),[y,I]=we.useState("");if(we.useEffect(()=>{if(!s)return;I("");const Z=F=>{F.key==="Escape"&&a()};return window.addEventListener("keydown",Z),()=>window.removeEventListener("keydown",Z)},[s,a]),!s)return null;const P=async Z=>{Z.preventDefault(),I(""),b(!0);try{await c({mode:h,name:m.trim(),email:_.trim(),password:S}),a()}catch(F){I(F.message||"Authentication failed.")}finally{b(!1)}},U=async()=>{I(""),b(!0);try{await l(),a()}catch(Z){I(Z.message||"Google sign-in failed.")}finally{b(!1)}};return E.jsx("div",{role:"dialog","aria-modal":"true","aria-labelledby":"authModalHeading",onClick:Z=>{Z.target===Z.currentTarget&&a()},className:"anim-backdrop fixed inset-0 z-50 bg-[#0b0c0d]/70 backdrop-blur-md flex items-center justify-center p-4",children:E.jsxs("div",{className:"anim-modal w-full max-w-[390px] bg-[#1f2024] border border-[#2f3137] rounded-[28px] shadow-warm-lg p-6",children:[E.jsxs("div",{className:"flex items-start justify-between gap-3 mb-4",children:[E.jsxs("div",{children:[E.jsx("h2",{id:"authModalHeading",className:"font-heading text-[22px] font-semibold text-[#f2ece1]",children:e?"Your account":"Welcome to StudyBuddy"}),E.jsx("p",{className:"text-[13px] text-[#bdb4a4] mt-0.5",children:e?"Your notes and quizzes sync privately to Firebase.":"Sign in to sync your 3D map, notes, and quiz mastery."})]}),E.jsx("button",{type:"button",onClick:a,"aria-label":"Close sign in dialog",className:"min-h-[44px] min-w-[44px] -mt-2 -mr-2 rounded-full flex items-center justify-center text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1] active:scale-[0.94] transition-all duration-200 cursor-pointer",children:E.jsx(rd,{className:"w-4 h-4"})})]}),e?E.jsxs("div",{className:"space-y-4",children:[E.jsxs("div",{className:"rounded-[16px] bg-[#111214] border border-[#2f3137] p-4 flex items-center gap-3",children:[e.photoURL?E.jsx("img",{src:e.photoURL,alt:"",referrerPolicy:"no-referrer",className:"w-11 h-11 rounded-full object-cover border border-[#2f3137]"}):E.jsx("span",{className:"w-11 h-11 rounded-full bg-[#d6b88d] text-[#161719] flex items-center justify-center font-semibold",children:(e.displayName||e.email||"S").charAt(0).toUpperCase()}),E.jsxs("div",{className:"min-w-0",children:[E.jsx("div",{className:"text-[14px] font-semibold text-[#f2ece1] truncate",children:e.displayName||"Learner"}),E.jsx("div",{className:"text-[12.5px] text-[#bdb4a4] truncate",children:e.email})]})]}),E.jsx("button",{type:"button",onClick:async()=>{await d(),a()},className:"w-full min-h-[44px] rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e5cba4] active:scale-[0.98] transition-all duration-200 cursor-pointer",children:"Sign out"})]}):n?E.jsxs("div",{className:"space-y-4",children:[E.jsxs("div",{role:"tablist",className:"grid grid-cols-2 p-1 rounded-full bg-[#111214] border border-[#2f3137]",children:[E.jsx("button",{type:"button",role:"tab","aria-selected":h==="login",onClick:()=>{p("login"),I("")},className:`min-h-[38px] rounded-full text-[13px] font-medium transition-colors cursor-pointer ${h==="login"?"bg-[#27292f] text-[#f2ece1] shadow-warm":"text-[#878073] hover:text-[#f2ece1]"}`,children:"Sign in"}),E.jsx("button",{type:"button",role:"tab","aria-selected":h==="register",onClick:()=>{p("register"),I("")},className:`min-h-[38px] rounded-full text-[13px] font-medium transition-colors cursor-pointer ${h==="register"?"bg-[#27292f] text-[#f2ece1] shadow-warm":"text-[#878073] hover:text-[#f2ece1]"}`,children:"Register"})]}),E.jsxs("button",{type:"button",disabled:A,onClick:U,className:"w-full min-h-[44px] px-4 rounded-full bg-[#161719] border border-[#2f3137] hover:border-[#d6b88d] text-[13.5px] font-medium text-[#f2ece1] flex items-center justify-center gap-2.5 shadow-warm active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-60",children:[E.jsxs("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true",children:[E.jsx("path",{fill:"#EA4335",d:"M12 10.2v3.9h5.4c-.2 1.3-1.5 3.8-5.4 3.8-3.3 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"}),E.jsx("path",{fill:"#34A853",d:"M3.6 7.4l3.2 2.3C7.7 7.6 9.7 6 12 6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 8.3 2.5 5.1 4.6 3.6 7.4z"}),E.jsx("path",{fill:"#FBBC05",d:"M12 21.5c2.5 0 4.7-.8 6.3-2.3l-2.9-2.4c-.8.6-1.9 1-3.4 1-3.8 0-5.1-2.5-5.4-3.8l-3.2 2.5c1.5 3 4.7 5 8.6 5z"}),E.jsx("path",{fill:"#4285F4",d:"M21.1 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.4c-.3 1.4-1.1 2.5-2.1 3.1l2.9 2.4c1.7-1.6 2.9-4.1 2.9-7.8z"})]}),E.jsx("span",{children:"Continue with Google"})]}),E.jsxs("div",{className:"flex items-center gap-3 text-[12px] text-[#878073]",children:[E.jsx("span",{className:"h-px flex-1 bg-[#2f3137]"}),E.jsx("span",{children:"or use email"}),E.jsx("span",{className:"h-px flex-1 bg-[#2f3137]"})]}),E.jsxs("form",{onSubmit:P,className:"space-y-3",children:[h==="register"&&E.jsxs("label",{className:"block space-y-1",children:[E.jsx("span",{className:"text-[12.5px] font-medium text-[#bdb4a4]",children:"Name"}),E.jsx("input",{type:"text",value:m,onChange:Z=>g(Z.target.value),placeholder:"Alex Rivera",className:"w-full min-h-[44px] px-3.5 rounded-[14px] bg-[#111214] border border-[#2f3137] text-[14px] text-[#f2ece1] placeholder-[#878073] focus:bg-[#161719] focus:border-[#d6b88d] focus:outline-none"})]}),E.jsxs("label",{className:"block space-y-1",children:[E.jsx("span",{className:"text-[12.5px] font-medium text-[#bdb4a4]",children:"Email"}),E.jsx("input",{type:"email",required:!0,value:_,onChange:Z=>v(Z.target.value),placeholder:"you@example.com",className:"w-full min-h-[44px] px-3.5 rounded-[14px] bg-[#111214] border border-[#2f3137] text-[14px] text-[#f2ece1] placeholder-[#878073] focus:bg-[#161719] focus:border-[#d6b88d] focus:outline-none"})]}),E.jsxs("label",{className:"block space-y-1",children:[E.jsx("span",{className:"text-[12.5px] font-medium text-[#bdb4a4]",children:"Password"}),E.jsx("input",{type:"password",required:!0,minLength:6,value:S,onChange:Z=>M(Z.target.value),placeholder:"At least 6 characters",className:"w-full min-h-[44px] px-3.5 rounded-[14px] bg-[#111214] border border-[#2f3137] text-[14px] text-[#f2ece1] placeholder-[#878073] focus:bg-[#161719] focus:border-[#d6b88d] focus:outline-none"})]}),y&&E.jsx("div",{role:"alert",className:"rounded-[12px] bg-[#301f1b] border border-[#d47459]/40 px-3 py-2 text-[12.5px] text-[#d47459]",children:y}),E.jsx("button",{type:"submit",disabled:A,className:"w-full min-h-[44px] rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e5cba4] active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-60",children:A?"Please wait...":h==="register"?"Create account":"Sign in"})]}),E.jsx("button",{type:"button",onClick:a,className:"w-full min-h-[44px] rounded-full text-[13px] font-medium text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1] transition-colors cursor-pointer",children:"Not now"})]}):E.jsxs("div",{className:"space-y-4",children:[E.jsx("p",{className:"text-[13.5px] text-[#bdb4a4]",children:"Firebase Authentication is disabled in this local environment."}),E.jsx("button",{type:"button",onClick:a,className:"w-full min-h-[44px] rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e5cba4] cursor-pointer",children:"Continue locally"})]})]})})}function IA({number:s,citation:e,onOpenSource:n}){return E.jsx("button",{type:"button",onClick:()=>n==null?void 0:n(e),title:e?`Open ${e.source_file} (p.${e.page??1}) in Library`:`Source ${s}`,"aria-label":`Open source ${s} in Library`,className:"inline-flex items-center justify-center w-[22px] h-[22px] mx-0.5 align-baseline rounded-full bg-[#2e2820] border border-[#d6b88d]/30 text-[#d6b88d] text-[11px] font-semibold hover:bg-[#d6b88d] hover:text-[#161719] active:scale-[0.92] transition-all duration-200 cursor-pointer",children:s})}function PA(s,e,n){const a=(s||"").replace(/\r\n/g,`
`).split(`
`);return a.map((l,c)=>{const d=[],h=/(\*\*[^*]+\*\*|`[^`]+`|\[\d+\])/g;let p=0,m;for(;(m=h.exec(l))!==null;){m.index>p&&d.push(l.slice(p,m.index));const g=m[0];if(g.startsWith("**")&&g.endsWith("**"))d.push(E.jsx("strong",{className:"font-semibold text-[#f2ece1]",children:g.slice(2,-2)},`${c}-${m.index}`));else if(g.startsWith("`")&&g.endsWith("`"))d.push(E.jsx("code",{className:"px-1.5 py-0.5 rounded bg-[#111214] border border-[#2f3137] text-[#d6b88d] text-[13.5px] font-mono",children:g.slice(1,-1)},`${c}-${m.index}`));else if(/^\[\d+\]$/.test(g)){const _=Number(g.slice(1,-1)),v=e==null?void 0:e[_-1];v?d.push(E.jsx(IA,{number:_,citation:v,onOpenSource:n},`${c}-${m.index}`)):d.push(g)}p=h.lastIndex}return p<l.length&&d.push(l.slice(p)),E.jsxs(Lg.Fragment,{children:[d,c<a.length-1&&E.jsx("br",{})]},c)})}function zA({answer:s,citations:e=[],isPending:n=!1,isStreaming:a=!1,onOpenSource:l,onShowOnMap:c,onQuizCluster:d,onCopySuccess:h}){const[p,m]=we.useState(!1),[g,_]=we.useState(!1),v=e[0],S=async()=>{try{await navigator.clipboard.writeText(s||""),m(!0),h==null||h("Answer copied"),setTimeout(()=>m(!1),1500)}catch{}};return E.jsxs("div",{className:"group flex items-start gap-3.5 anim-rise",children:[E.jsx("div",{"aria-hidden":"true",className:"w-7 h-7 mt-1 rounded-full bg-[#d6b88d] text-[#161719] font-semibold flex items-center justify-center font-heading italic text-[14px] shrink-0 shadow-warm",children:"s"}),E.jsxs("div",{className:"flex-1 min-w-0",children:[n?E.jsxs("div",{"aria-label":"Thinking",className:"flex items-center gap-1.5 py-2.5",children:[E.jsx("span",{className:"anim-dot w-2 h-2 rounded-full bg-[#d6b88d]"}),E.jsx("span",{className:"anim-dot w-2 h-2 rounded-full bg-[#d6b88d]",style:{animationDelay:"140ms"}}),E.jsx("span",{className:"anim-dot w-2 h-2 rounded-full bg-[#d6b88d]",style:{animationDelay:"280ms"}})]}):E.jsxs("div",{className:"text-[15.5px] leading-[1.72] text-[#f2ece1] break-words",children:[PA(s,e,l),a&&E.jsx("span",{"aria-hidden":"true",className:"anim-caret inline-block w-[2px] h-[18px] bg-[#d6b88d] align-middle ml-1"})]}),!n&&e.length>0&&E.jsx("div",{className:"flex flex-wrap items-center gap-1.5 mt-3",children:e.map((M,A)=>E.jsxs("button",{type:"button",onClick:()=>l==null?void 0:l(M),className:"min-h-[34px] pl-1.5 pr-3 py-1 rounded-full bg-[#1f2024] border border-[#2f3137] hover:border-[#d6b88d] text-[12px] text-[#bdb4a4] hover:text-[#f2ece1] hover:-translate-y-0.5 active:scale-[0.97] flex items-center gap-1.5 transition-all duration-200 cursor-pointer",children:[E.jsx("span",{className:"w-5 h-5 rounded-full bg-[#2e2820] text-[#d6b88d] text-[11px] font-semibold flex items-center justify-center",children:A+1}),E.jsx("span",{className:"truncate max-w-[180px] font-medium",children:M.source_file})]},M.chunk_id||A))}),!n&&!a&&s&&E.jsxs("div",{className:"mt-2.5 flex flex-wrap items-center justify-between gap-2",children:[E.jsxs("div",{className:"flex items-center gap-1 opacity-100 min-[820px]:opacity-0 min-[820px]:group-hover:opacity-100 min-[820px]:group-focus-within:opacity-100 transition-opacity duration-200",children:[E.jsxs("button",{type:"button",onClick:S,"aria-label":"Copy answer",title:"Copy",className:"min-h-[36px] min-w-[36px] px-2.5 rounded-full text-[12px] text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1] active:scale-[0.95] flex items-center gap-1 transition-all duration-200 cursor-pointer",children:[p?E.jsx(SS,{className:"w-3.5 h-3.5 text-[#6fa388]"}):E.jsx(aA,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:p?"Copied":"Copy"})]}),E.jsx("button",{type:"button",onClick:()=>_(M=>!M),"aria-label":"Helpful answer","aria-pressed":g,title:"Thumbs up",className:`min-h-[36px] min-w-[36px] px-2.5 rounded-full text-[12px] active:scale-[0.95] flex items-center gap-1 transition-all duration-200 cursor-pointer ${g?"bg-[#1c2a23] text-[#6fa388] border border-[#6fa388]/30":"text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1]"}`,children:E.jsx(TA,{className:"w-3.5 h-3.5"})}),v&&E.jsxs("button",{type:"button",onClick:()=>c==null?void 0:c(v),"aria-label":"Show source on map",title:"Show on map",className:"min-h-[36px] px-2.5 rounded-full text-[12px] text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1] active:scale-[0.95] flex items-center gap-1 transition-all duration-200 cursor-pointer",children:[E.jsx(uA,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:"Show on map"})]})]}),v&&E.jsxs("div",{className:"flex items-center gap-1.5 flex-wrap",children:[E.jsx("button",{type:"button",onClick:()=>c==null?void 0:c(v),className:"min-h-[34px] px-3 py-1 rounded-full bg-[#27292f] hover:bg-[#2f3137] border border-[#2f3137] text-[12px] font-medium text-[#f2ece1] active:scale-[0.96] transition-all duration-200 cursor-pointer",children:"Show me on the map"}),E.jsx("button",{type:"button",onClick:()=>d==null?void 0:d(v.topic_cluster),className:"min-h-[34px] px-3 py-1 rounded-full bg-[#2e2820] hover:bg-[#d6b88d]/20 border border-[#d6b88d]/30 text-[12px] font-medium text-[#d6b88d] active:scale-[0.96] transition-all duration-200 cursor-pointer",children:"Quiz me on this"})]})]})]})]})}function BA({value:s,onChange:e,onSend:n,onStop:a,onAttach:l,onUploadFiles:c,isStreaming:d,disabled:h,isUploading:p=!1,documentCount:m=0,uploadLimits:g={maxFileSizeMB:10,maxFilesPerUser:15,maxBatchFiles:3}}){const _=we.useRef(null),v=we.useRef(null),S=(g==null?void 0:g.maxFilesPerUser)??15,M=(g==null?void 0:g.maxFileSizeMB)??10,A=m>=S,b=()=>{const F=_.current;F&&(F.style.height="auto",F.style.height=`${Math.min(160,F.scrollHeight)}px`)},y=F=>{e(F.target.value),b()},I=F=>{F.key==="Enter"&&!F.shiftKey&&(F.preventDefault(),!d&&s.trim()&&!h&&(n(),_.current&&(_.current.style.height="auto")))},P=F=>{if(F.preventDefault(),d){a();return}!s.trim()||h||(n(),_.current&&(_.current.style.height="auto"))},U=()=>{p||(c&&v.current?v.current.click():l==null||l())},Z=s.trim().length>0&&!h;return E.jsxs("form",{onSubmit:P,className:"bg-[#1f2024] border border-[#2f3137] rounded-[28px] shadow-warm-lg p-2 flex items-end gap-2 focus-within:border-[#d6b88d] transition-colors",children:[E.jsx("input",{ref:v,type:"file",accept:".pdf,.md,.txt",multiple:!0,className:"hidden",onChange:F=>{var B;(B=F.target.files)!=null&&B.length&&(c==null||c(Array.from(F.target.files)),F.target.value="")}}),E.jsxs("button",{type:"button",onClick:U,disabled:p,"aria-label":A?`File limit reached (${m}/${S})`:`Upload PDF, .md, or .txt notes (max ${M} MB)`,title:A?`Limit reached (${m}/${S} files)`:`Attach notes (${m}/${S} · max ${M} MB)`,className:`min-h-[44px] px-3 rounded-full border flex items-center justify-center gap-1.5 transition-all duration-200 shrink-0 ${p?"bg-[#111214] border-[#2f3137] text-[#878073] cursor-wait":A?"bg-[#301f1b]/60 border-[#d47459]/40 text-[#d47459] hover:bg-[#301f1b] cursor-pointer":"bg-[#111214] border-[#2f3137] text-[#f2ece1] hover:border-[#d6b88d] hover:text-[#d6b88d] active:scale-[0.95] cursor-pointer"}`,children:[E.jsx(_A,{className:"w-4 h-4 shrink-0"}),E.jsx("span",{className:"hidden sm:inline text-[12px] font-medium",children:p?"Uploading...":A?`${m}/${S}`:"Upload"})]}),E.jsx("textarea",{ref:_,rows:1,value:s,onChange:y,onKeyDown:I,placeholder:"Ask a question about your notes, or drop a file here...","aria-label":"Ask a question",className:"flex-1 min-w-0 max-h-[160px] resize-none bg-transparent py-2.5 px-1 text-[14.5px] text-[#f2ece1] placeholder-[#878073] focus:outline-none leading-relaxed"}),E.jsx("button",{type:"submit",disabled:!d&&!Z,"aria-label":d?"Stop streaming answer":"Send message",title:d?"Stop":"Send",style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition-all duration-250 shrink-0 ${d?"bg-[#d47459] text-[#161719] active:scale-[0.94] cursor-pointer":Z?"bg-[#d6b88d] text-[#161719] hover:bg-[#e5cba4] hover:-translate-y-0.5 active:scale-[0.95] cursor-pointer":"bg-[#111214] text-[#878073] cursor-not-allowed"}`,children:d?E.jsx(EA,{className:"w-3.5 h-3.5 fill-current"}):E.jsx($T,{className:"w-4 h-4"})})]})}function el({icon:s,title:e,description:n,ctaLabel:a,onCta:l,secondaryLabel:c,onSecondary:d}){return E.jsxs("div",{className:"anim-rise card-3d-hover bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-7 max-w-md w-full text-center shadow-warm",children:[s&&E.jsx("div",{className:"w-11 h-11 mx-auto mb-3.5 rounded-full bg-[#2e2820] border border-[#d6b88d]/30 text-[#d6b88d] flex items-center justify-center",children:s}),E.jsx("h2",{className:"font-heading text-[21px] font-semibold text-[#f2ece1] leading-snug mb-2",children:e}),E.jsx("p",{className:"text-[14px] text-[#bdb4a4] leading-relaxed mb-5",children:n}),E.jsxs("div",{className:"flex items-center justify-center gap-2.5 flex-wrap",children:[a&&l&&E.jsx("button",{type:"button",onClick:l,className:"min-h-[44px] px-5 py-2.5 rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e3c9a2] active:scale-[0.97] transition-all cursor-pointer",children:a}),c&&d&&E.jsx("button",{type:"button",onClick:d,className:"min-h-[44px] px-4 py-2.5 rounded-full bg-[#111214] border border-[#2f3137] text-[#f2ece1] text-[13.5px] font-medium hover:border-[#d6b88d] transition-colors cursor-pointer",children:c})]})]})}function FA({text:s}){return E.jsx("div",{className:"flex justify-end anim-rise",children:E.jsx("div",{className:"max-w-[78%] rounded-[22px] bg-[#27292f] border border-[#2f3137] text-[#f2ece1] px-5 py-3.5 text-[14.5px] leading-relaxed whitespace-pre-wrap break-words shadow-warm",children:s})})}function gi({className:s="",count:e=1}){return e>1?E.jsx("div",{className:"space-y-3","aria-busy":"true","aria-label":"Loading",children:Array.from({length:e}).map((n,a)=>E.jsx("div",{className:`skeleton-shimmer rounded-[16px] border border-[#2f3137]/70 ${s}`},a))}):E.jsx("div",{"aria-busy":"true","aria-label":"Loading",className:`skeleton-shimmer rounded-[16px] border border-[#2f3137]/70 ${s}`})}function yc({label:s="Loading..."}){return E.jsxs("div",{role:"status","aria-live":"polite",className:"flex flex-col items-center justify-center gap-3.5 py-6",children:[E.jsxs("div",{className:"relative w-12 h-12 flex items-center justify-center","aria-hidden":"true",children:[E.jsx("span",{className:"orbit-ring-cw absolute inset-0 rounded-full border-2 border-transparent border-t-[#d6b88d] border-r-[#d6b88d]/30"}),E.jsx("span",{className:"orbit-ring-ccw absolute inset-2 rounded-full border-2 border-transparent border-b-[#f2ece1] border-l-[#f2ece1]/25"}),E.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-[#d6b88d]"})]}),E.jsx("span",{className:"text-[12.5px] font-medium text-[#bdb4a4] tracking-wide",children:s})]})}function HA({value:s,onChange:e,documentCount:n=0,uploadLimits:a={maxFileSizeMB:10,maxFilesPerUser:15}}){const l=[3,5,8],c=(a==null?void 0:a.maxFilesPerUser)??15,d=(a==null?void 0:a.maxFileSizeMB)??10;return E.jsxs("div",{className:"flex flex-col items-center gap-1.5 mt-2.5",children:[E.jsxs("div",{className:"flex items-center gap-2.5 flex-wrap justify-center",children:[E.jsx("div",{role:"radiogroup","aria-label":"Source retrieval depth",className:"inline-flex items-center p-1 rounded-full bg-[#111214] border border-[#2f3137]",children:l.map(h=>{const p=s===h;return E.jsxs("button",{type:"button",role:"radio","aria-checked":p,onClick:()=>e(h),className:`min-h-[34px] px-3 rounded-full text-[12px] font-medium active:scale-[0.96] transition-all duration-200 cursor-pointer ${p?"bg-[#d6b88d] text-[#161719] shadow-warm font-semibold":"text-[#bdb4a4] hover:text-[#f2ece1]"}`,children:["Top ",h]},h)})}),E.jsx("span",{className:"text-[12px] font-medium text-[#bdb4a4] px-2.5 py-1 rounded-full bg-[#1f2024] border border-[#2f3137]",children:"Tutor mode"})]}),E.jsxs("p",{className:"text-[11.5px] text-[#878073] text-center",children:["StudyBuddy answers from your notes · ",n,"/",c," files · PDF, .md, .txt up to ",d," MB"]})]})}function kA({hasDocuments:s,onSelectPrompt:e}){const n=s?[{label:"Core Summary",question:"Summarize the key concepts from my uploaded notes."},{label:"Deep Dive",question:"Explain the most complex concept in my notes step-by-step."},{label:"Active Recall",question:"Give me 3 short practice questions based on my notes."},{label:"Revision Sheet",question:"Create a quick bulleted revision sheet of definitions and terms."}]:[{label:"Intuition",question:"Explain gradient descent using a simple everyday analogy."},{label:"Compare & Contrast",question:"Compare mitosis and meiosis in key stages and outcomes."},{label:"Concept Breakdown",question:"How do transformers use self-attention to process sequences?"},{label:"Study Plan",question:"Build a 5-day active recall plan for mastering a dense textbook chapter."}];return E.jsxs("div",{className:"my-auto py-8 px-2 max-w-[680px] mx-auto w-full text-center",children:[E.jsxs("h2",{className:"anim-rise font-heading text-[28px] min-[820px]:text-[34px] font-semibold tracking-tight text-[#f2ece1] mb-6",children:["What are we ",E.jsx("span",{className:"text-[#d6b88d] italic",children:"studying"})," today?"]}),E.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 text-left",children:n.map((a,l)=>E.jsxs("button",{type:"button",onClick:()=>e(a.question),style:{"--stagger":`${(l+1)*60}ms`,transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:"anim-rise card-3d-hover bg-[#1f2024] border border-[#2f3137] rounded-[16px] p-4 shadow-warm hover:border-[#d6b88d] cursor-pointer min-h-[44px]",children:[E.jsx("div",{className:"text-[13px] font-semibold text-[#f2ece1] mb-1",children:a.label}),E.jsx("div",{className:"text-[13px] text-[#bdb4a4] leading-snug",children:a.question})]},a.label))})]})}const Xp=["uploading","chunking","embedding","clustering"];function VA({messages:s=[],loading:e,error:n,onRetry:a,hasDocuments:l,documents:c=[],activeUpload:d=null,uploadLimits:h={maxFileSizeMB:10,maxFilesPerUser:15,maxBatchFiles:3},inputValue:p,onInputChange:m,topK:g,onTopKChange:_,isSending:v,isStreaming:S,onSend:M,onStopStreaming:A,onOpenUpload:b,onUploadFiles:y,onOpenSource:I,onShowOnMap:P,onQuizCluster:U,onCopySuccess:Z}){const F=we.useRef(null),[B,W]=we.useState(!1);we.useEffect(()=>{var ce;(ce=F.current)==null||ce.scrollIntoView({behavior:"smooth",block:"end"})},[s,v,S,d]);const D=ce=>{var he,K;(K=(he=ce.dataTransfer)==null?void 0:he.types)!=null&&K.includes("Files")&&(ce.preventDefault(),W(!0))},N=ce=>{ce.currentTarget.contains(ce.relatedTarget)||W(!1)},G=ce=>{var he,K;if(ce.preventDefault(),W(!1),(K=(he=ce.dataTransfer)==null?void 0:he.files)!=null&&K.length){const k=Array.from(ce.dataTransfer.files);y?y(k):b==null||b()}};if(e)return E.jsxs("div",{className:"h-full max-w-[780px] mx-auto px-4 py-8 flex flex-col gap-5",children:[E.jsx("div",{className:"flex justify-center pt-4",children:E.jsx(yc,{size:"md",label:"Loading tutor session..."})}),E.jsx(gi,{count:3,className:"h-24"})]});if(n)return E.jsx("div",{className:"h-full flex items-center justify-center p-6",children:E.jsx(el,{icon:E.jsx(Og,{className:"w-5 h-5"}),title:"Could not load chat history",description:n,ctaLabel:"Retry",onCta:a})});const fe=(h==null?void 0:h.maxFilesPerUser)??15,oe=(h==null?void 0:h.maxFileSizeMB)??10;return E.jsxs("div",{onDragOver:D,onDragLeave:N,onDrop:G,className:"relative h-full flex flex-col max-w-[800px] mx-auto px-4 pt-4 pb-3",children:[B&&E.jsxs("div",{className:"anim-backdrop absolute inset-3 z-20 rounded-[24px] border-2 border-dashed border-[#d6b88d] bg-[#161719]/90 backdrop-blur-md flex flex-col items-center justify-center gap-2 p-6 text-center pointer-events-none",children:[E.jsx("div",{className:"w-12 h-12 rounded-full bg-[#2e2820] border border-[#d6b88d]/40 flex items-center justify-center text-[#d6b88d]",children:E.jsx(ES,{className:"w-6 h-6"})}),E.jsx("p",{className:"font-heading text-[20px] font-semibold text-[#f2ece1]",children:"Drop notes to add to chat"}),E.jsxs("p",{className:"text-[12.5px] text-[#bdb4a4]",children:["PDF, .md, or .txt · up to ",oe," MB each · ",c.length,"/",fe," files used"]})]}),E.jsxs("div",{className:"flex-1 min-h-0 overflow-y-auto space-y-6 pr-1 pb-4",children:[s.length===0?E.jsx(kA,{hasDocuments:l,onSelectPrompt:ce=>M(ce)}):s.map(ce=>E.jsxs("div",{className:"space-y-4",children:[E.jsx(FA,{text:ce.question}),E.jsx(zA,{answer:ce.displayedAnswer??ce.answer,citations:ce.citations,isPending:ce.isPending,isStreaming:ce.isStreaming,onOpenSource:I,onShowOnMap:P,onQuizCluster:U,onCopySuccess:Z})]},ce.id)),E.jsx("div",{ref:F})]}),d?E.jsxs("div",{className:"anim-rise mb-2 rounded-[18px] bg-[#1f2024] border border-[#d6b88d]/40 px-4 py-3 shadow-warm space-y-2",children:[E.jsxs("div",{className:"flex items-center justify-between gap-3",children:[E.jsx(yc,{size:"sm",label:`Indexing ${d.filename}`}),E.jsx("div",{className:"hidden sm:flex items-center gap-1 text-[11px]",children:Xp.map(ce=>{const he=Xp.indexOf(d.stage),K=Xp.indexOf(ce),k=d.stage==="done"||he>=0&&K<he,H=d.stage===ce;return E.jsx("span",{className:`px-2 py-0.5 rounded-full capitalize font-medium ${H?"bg-[#d6b88d] text-[#161719] font-semibold":k?"bg-[#1c2a23] text-[#6fa388]":"bg-[#111214] text-[#878073]"}`,children:ce},ce)})})]}),E.jsx("div",{className:"h-1.5 w-full rounded-full bg-[#111214] overflow-hidden",children:E.jsx("div",{className:"h-full rounded-full bg-[#d6b88d] transition-all duration-300",style:{width:`${d.progress||15}%`}})})]}):c.length>0?E.jsxs("div",{className:"mb-2 flex items-center gap-1.5 overflow-x-auto pb-0.5",children:[c.slice(0,4).map(ce=>E.jsxs("button",{type:"button",onClick:()=>I==null?void 0:I({doc_id:ce.id,source_file:ce.filename}),title:`Open ${ce.filename} in Library`,className:"shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1f2024] border border-[#2f3137] hover:border-[#d6b88d] text-[11.5px] text-[#bdb4a4] hover:text-[#f2ece1] transition-colors cursor-pointer",children:[E.jsx(rA,{className:"w-3 h-3 text-[#d6b88d]"}),E.jsx("span",{className:"max-w-[140px] truncate",children:ce.filename})]},ce.id)),c.length>4&&E.jsxs("span",{className:"shrink-0 text-[11.5px] text-[#878073] px-1.5",children:["+",c.length-4," more"]})]}):null,E.jsxs("div",{className:"shrink-0 pt-1",children:[E.jsx(BA,{value:p,onChange:m,onSend:()=>M(p),onStop:A,onAttach:b,onUploadFiles:y,isStreaming:S,disabled:v,isUploading:!!d,documentCount:c.length,uploadLimits:h}),E.jsx(HA,{value:g,onChange:_,documentCount:c.length,uploadLimits:h})]})]})}const Ay={clusterPalette:["#d6b88d","#6fa388","#d47459","#7b8ec8","#c2879e","#d9a84e","#6aa8b3","#a89882"]},GA={maxFileSizeMB:10,maxFilesPerUser:15,maxBatchFiles:3,acceptedExtensions:[".pdf",".md",".txt"]};function Xo(s=0){const e=Math.abs(Number(s)||0)%Ay.clusterPalette.length;return Ay.clusterPalette[e]}function jA({clusters:s=[],selectedClusterId:e,onSelectCluster:n}){return E.jsxs("div",{className:"anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm",style:{"--stagger":"60ms"},children:[E.jsxs("div",{className:"flex items-center justify-between mb-4",children:[E.jsx("h2",{className:"font-heading text-[18px] font-semibold text-[#f2ece1]",children:"Weakest first"}),E.jsxs("span",{className:"text-[12px] text-[#878073]",children:[s.length," ",s.length===1?"topic":"topics"]})]}),E.jsx("div",{className:"space-y-2.5",children:s.map((a,l)=>{const c=a.id===e,d=l===0,h=Math.round(a.masteryPct??0),p=Xo(a.id);return E.jsxs("button",{type:"button",onClick:()=>n(a),style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`card-3d-hover w-full text-left rounded-[16px] border p-3.5 cursor-pointer min-h-[44px] ${c?"border-[#d6b88d] bg-[#2e2820]":"border-[#2f3137] bg-[#161719]/60 hover:border-[#d6b88d]/60 hover:bg-[#27292f]"}`,children:[E.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1.5",children:[E.jsxs("span",{className:"flex items-center gap-2 min-w-0",children:[E.jsx("span",{className:"w-2.5 h-2.5 rounded-full shrink-0",style:{backgroundColor:p},"aria-hidden":"true"}),E.jsx("span",{className:"text-[13.5px] font-semibold text-[#f2ece1] truncate",children:a.label})]}),E.jsxs("span",{className:"text-[12.5px] font-semibold text-[#bdb4a4] shrink-0",children:[h,"%"]})]}),E.jsx("div",{className:"h-1.5 w-full rounded-full bg-[#111214] overflow-hidden",children:E.jsx("div",{className:"anim-bar-x h-full rounded-full",style:{width:`${Math.max(4,h)}%`,backgroundColor:p,"--stagger":`${l*60}ms`}})}),d&&E.jsx("div",{className:"mt-2 text-[11.5px] font-medium text-[#d6b88d]",children:"Start here · lowest mastery"})]},a.id)})})]})}const XA={pdf:"bg-[#2e2820] text-[#d6b88d]",md:"bg-[#1c2a23] text-[#6fa388]",txt:"bg-[#2e271b] text-[#d9a84e]"};function qA(s){if(!s)return"Not studied yet";const e=new Date(s);return Number.isNaN(e.getTime())?"Not studied yet":`Studied ${e.toLocaleDateString(void 0,{month:"short",day:"numeric"})}`}function WA({doc:s,scorePct:e,isHighlighted:n,onDelete:a}){const l=(s.file_type||"txt").toLowerCase(),c=XA[l]||"bg-[#27292f] text-[#bdb4a4]";let d={text:"Unquizzed",cls:"text-[#878073] bg-[#111214]"};return typeof e=="number"&&(e>=75?d={text:`${Math.round(e)}%`,cls:"text-[#6fa388] bg-[#1c2a23]"}:e>=45?d={text:`${Math.round(e)}%`,cls:"text-[#d9a84e] bg-[#2e271b]"}:d={text:`${Math.round(e)}%`,cls:"text-[#d47459] bg-[#301f1b]"}),E.jsxs("div",{className:`rounded-[16px] border px-3.5 py-3 flex items-center justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 ${n?"border-[#d6b88d] bg-[#2e2820]":"border-[#2f3137] bg-[#161719]/60 hover:border-[#d6b88d]/60 hover:bg-[#27292f]/60"}`,children:[E.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[E.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wide shrink-0 ${c}`,children:l}),E.jsxs("div",{className:"min-w-0",children:[E.jsx("div",{className:"text-[13.5px] font-medium text-[#f2ece1] truncate",children:s.filename}),E.jsxs("div",{className:"text-[12px] text-[#878073]",children:[s.num_chunks," ",s.num_chunks===1?"chunk":"chunks"," ·"," ",qA(s.last_studied_at)]})]})]}),E.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[E.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11.5px] font-medium ${d.cls}`,children:d.text}),E.jsx("button",{type:"button",onClick:()=>a(s.id),"aria-label":`Remove ${s.filename}`,title:"Remove document",className:"min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#878073] hover:bg-[#301f1b] hover:text-[#d47459] active:scale-[0.94] transition-all duration-200 cursor-pointer",children:E.jsx(wA,{className:"w-4 h-4"})})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ig="170",qo={ROTATE:0,DOLLY:1,PAN:2},Go={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},YA=0,wy=1,ZA=2,TS=1,KA=2,Ba=3,Vs=0,ti=1,Fa=2,Bs=0,Wo=1,Cy=2,Ry=3,Ny=4,QA=5,Tr=100,$A=101,JA=102,ew=103,tw=104,nw=200,iw=201,aw=202,sw=203,Om=204,Im=205,rw=206,ow=207,lw=208,cw=209,uw=210,fw=211,dw=212,hw=213,pw=214,Pm=0,zm=1,Bm=2,tl=3,Fm=4,Hm=5,km=6,Vm=7,AS=0,mw=1,gw=2,Fs=0,_w=1,vw=2,xw=3,yw=4,bw=5,Sw=6,Ew=7,wS=300,nl=301,il=302,Gm=303,jm=304,od=306,Xm=1e3,wr=1001,qm=1002,Qi=1003,Mw=1004,rf=1005,Yi=1006,qp=1007,Cr=1008,Ya=1009,CS=1010,RS=1011,bc=1012,Pg=1013,Nr=1014,ka=1015,wc=1016,zg=1017,Bg=1018,al=1020,NS=35902,DS=1021,US=1022,Zi=1023,LS=1024,OS=1025,Yo=1026,sl=1027,IS=1028,Fg=1029,PS=1030,Hg=1031,kg=1033,Bf=33776,Ff=33777,Hf=33778,kf=33779,Wm=35840,Ym=35841,Zm=35842,Km=35843,Qm=36196,$m=37492,Jm=37496,eg=37808,tg=37809,ng=37810,ig=37811,ag=37812,sg=37813,rg=37814,og=37815,lg=37816,cg=37817,ug=37818,fg=37819,dg=37820,hg=37821,Vf=36492,pg=36494,mg=36495,zS=36283,gg=36284,_g=36285,vg=36286,Tw=3200,Aw=3201,BS=0,ww=1,Os="",Ni="srgb",ul="srgb-linear",ld="linear",qt="srgb",To=7680,Dy=519,Cw=512,Rw=513,Nw=514,FS=515,Dw=516,Uw=517,Lw=518,Ow=519,xg=35044,Uy="300 es",Va=2e3,Yf=2001;class Pr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(n)===-1&&a[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const a=this._listeners;return a[e]!==void 0&&a[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const c=l.indexOf(n);c!==-1&&l.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const a=this._listeners[e.type];if(a!==void 0){e.target=this;const l=a.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ly=1234567;const gc=Math.PI/180,Sc=180/Math.PI;function Xa(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[n&63|128]+In[n>>8&255]+"-"+In[n>>16&255]+In[n>>24&255]+In[a&255]+In[a>>8&255]+In[a>>16&255]+In[a>>24&255]).toLowerCase()}function zn(s,e,n){return Math.max(e,Math.min(n,s))}function Vg(s,e){return(s%e+e)%e}function Iw(s,e,n,a,l){return a+(s-e)*(l-a)/(n-e)}function Pw(s,e,n){return s!==e?(n-s)/(e-s):0}function _c(s,e,n){return(1-n)*s+n*e}function zw(s,e,n,a){return _c(s,e,1-Math.exp(-n*a))}function Bw(s,e=1){return e-Math.abs(Vg(s,e*2)-e)}function Fw(s,e,n){return s<=e?0:s>=n?1:(s=(s-e)/(n-e),s*s*(3-2*s))}function Hw(s,e,n){return s<=e?0:s>=n?1:(s=(s-e)/(n-e),s*s*s*(s*(s*6-15)+10))}function kw(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Vw(s,e){return s+Math.random()*(e-s)}function Gw(s){return s*(.5-Math.random())}function jw(s){s!==void 0&&(Ly=s);let e=Ly+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xw(s){return s*gc}function qw(s){return s*Sc}function Ww(s){return(s&s-1)===0&&s!==0}function Yw(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Zw(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Kw(s,e,n,a,l){const c=Math.cos,d=Math.sin,h=c(n/2),p=d(n/2),m=c((e+a)/2),g=d((e+a)/2),_=c((e-a)/2),v=d((e-a)/2),S=c((a-e)/2),M=d((a-e)/2);switch(l){case"XYX":s.set(h*g,p*_,p*v,h*m);break;case"YZY":s.set(p*v,h*g,p*_,h*m);break;case"ZXZ":s.set(p*_,p*v,h*g,h*m);break;case"XZX":s.set(h*g,p*M,p*S,h*m);break;case"YXY":s.set(p*S,h*g,p*M,h*m);break;case"ZYZ":s.set(p*M,p*S,h*g,h*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Wi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function jt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const HS={DEG2RAD:gc,RAD2DEG:Sc,generateUUID:Xa,clamp:zn,euclideanModulo:Vg,mapLinear:Iw,inverseLerp:Pw,lerp:_c,damp:zw,pingpong:Bw,smoothstep:Fw,smootherstep:Hw,randInt:kw,randFloat:Vw,randFloatSpread:Gw,seededRandom:jw,degToRad:Xw,radToDeg:qw,isPowerOfTwo:Ww,ceilPowerOfTwo:Yw,floorPowerOfTwo:Zw,setQuaternionFromProperEuler:Kw,normalize:jt,denormalize:Wi};class ct{constructor(e=0,n=0){ct.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,a=this.y,l=e.elements;return this.x=l[0]*n+l[3]*a+l[6],this.y=l[1]*n+l[4]*a+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(e,Math.min(n,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(e)/n;return Math.acos(zn(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,a=this.y-e.y;return n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const a=Math.cos(n),l=Math.sin(n),c=this.x-e.x,d=this.y-e.y;return this.x=c*a-d*l+e.x,this.y=c*l+d*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xt{constructor(e,n,a,l,c,d,h,p,m){xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,a,l,c,d,h,p,m)}set(e,n,a,l,c,d,h,p,m){const g=this.elements;return g[0]=e,g[1]=l,g[2]=h,g[3]=n,g[4]=c,g[5]=p,g[6]=a,g[7]=d,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,a=e.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(e,n,a){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const a=e.elements,l=n.elements,c=this.elements,d=a[0],h=a[3],p=a[6],m=a[1],g=a[4],_=a[7],v=a[2],S=a[5],M=a[8],A=l[0],b=l[3],y=l[6],I=l[1],P=l[4],U=l[7],Z=l[2],F=l[5],B=l[8];return c[0]=d*A+h*I+p*Z,c[3]=d*b+h*P+p*F,c[6]=d*y+h*U+p*B,c[1]=m*A+g*I+_*Z,c[4]=m*b+g*P+_*F,c[7]=m*y+g*U+_*B,c[2]=v*A+S*I+M*Z,c[5]=v*b+S*P+M*F,c[8]=v*y+S*U+M*B,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],a=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],g=e[8];return n*d*g-n*h*m-a*c*g+a*h*p+l*c*m-l*d*p}invert(){const e=this.elements,n=e[0],a=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],g=e[8],_=g*d-h*m,v=h*p-g*c,S=m*c-d*p,M=n*_+a*v+l*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/M;return e[0]=_*A,e[1]=(l*m-g*a)*A,e[2]=(h*a-l*d)*A,e[3]=v*A,e[4]=(g*n-l*p)*A,e[5]=(l*c-h*n)*A,e[6]=S*A,e[7]=(a*p-m*n)*A,e[8]=(d*n-a*c)*A,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,a,l,c,d,h){const p=Math.cos(c),m=Math.sin(c);return this.set(a*p,a*m,-a*(p*d+m*h)+d+e,-l*m,l*p,-l*(-m*d+p*h)+h+n,0,0,1),this}scale(e,n){return this.premultiply(Wp.makeScale(e,n)),this}rotate(e){return this.premultiply(Wp.makeRotation(-e)),this}translate(e,n){return this.premultiply(Wp.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,a=e.elements;for(let l=0;l<9;l++)if(n[l]!==a[l])return!1;return!0}fromArray(e,n=0){for(let a=0;a<9;a++)this.elements[a]=e[a+n];return this}toArray(e=[],n=0){const a=this.elements;return e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2],e[n+3]=a[3],e[n+4]=a[4],e[n+5]=a[5],e[n+6]=a[6],e[n+7]=a[7],e[n+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Wp=new xt;function kS(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Zf(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qw(){const s=Zf("canvas");return s.style.display="block",s}const Oy={};function fc(s){s in Oy||(Oy[s]=!0,console.warn(s))}function $w(s,e,n){return new Promise(function(a,l){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:a()}}setTimeout(c,n)})}function Jw(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function e2(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Pt={enabled:!0,workingColorSpace:ul,spaces:{},convert:function(s,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===qt&&(s.r=qa(s.r),s.g=qa(s.g),s.b=qa(s.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===qt&&(s.r=Zo(s.r),s.g=Zo(s.g),s.b=Zo(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?ld:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,n){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function qa(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Iy=[.64,.33,.3,.6,.15,.06],Py=[.2126,.7152,.0722],zy=[.3127,.329],By=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fy=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pt.define({[ul]:{primaries:Iy,whitePoint:zy,transfer:ld,toXYZ:By,fromXYZ:Fy,luminanceCoefficients:Py,workingColorSpaceConfig:{unpackColorSpace:Ni},outputColorSpaceConfig:{drawingBufferColorSpace:Ni}},[Ni]:{primaries:Iy,whitePoint:zy,transfer:qt,toXYZ:By,fromXYZ:Fy,luminanceCoefficients:Py,outputColorSpaceConfig:{drawingBufferColorSpace:Ni}}});let Ao;class t2{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ao===void 0&&(Ao=Zf("canvas")),Ao.width=e.width,Ao.height=e.height;const a=Ao.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=Ao}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Zf("canvas");n.width=e.width,n.height=e.height;const a=n.getContext("2d");a.drawImage(e,0,0,e.width,e.height);const l=a.getImageData(0,0,e.width,e.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=qa(c[d]/255)*255;return a.putImageData(l,0,0),n}else if(e.data){const n=e.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(qa(n[a]/255)*255):n[a]=qa(n[a]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let n2=0;class VS{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n2++}),this.uuid=Xa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const a={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(Yp(l[d].image)):c.push(Yp(l[d]))}else c=Yp(l);a.url=c}return n||(e.images[this.uuid]=a),a}}function Yp(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?t2.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let i2=0;class qn extends Pr{constructor(e=qn.DEFAULT_IMAGE,n=qn.DEFAULT_MAPPING,a=wr,l=wr,c=Yi,d=Cr,h=Zi,p=Ya,m=qn.DEFAULT_ANISOTROPY,g=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i2++}),this.uuid=Xa(),this.name="",this.source=new VS(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const a={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xm:e.x=e.x-Math.floor(e.x);break;case wr:e.x=e.x<0?0:1;break;case qm:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xm:e.y=e.y-Math.floor(e.y);break;case wr:e.y=e.y<0?0:1;break;case qm:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=wS;qn.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,n=0,a=0,l=1){sn.prototype.isVector4=!0,this.x=e,this.y=n,this.z=a,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,a,l){return this.x=e,this.y=n,this.z=a,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,a=this.y,l=this.z,c=this.w,d=e.elements;return this.x=d[0]*n+d[4]*a+d[8]*l+d[12]*c,this.y=d[1]*n+d[5]*a+d[9]*l+d[13]*c,this.z=d[2]*n+d[6]*a+d[10]*l+d[14]*c,this.w=d[3]*n+d[7]*a+d[11]*l+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,a,l,c;const p=e.elements,m=p[0],g=p[4],_=p[8],v=p[1],S=p[5],M=p[9],A=p[2],b=p[6],y=p[10];if(Math.abs(g-v)<.01&&Math.abs(_-A)<.01&&Math.abs(M-b)<.01){if(Math.abs(g+v)<.1&&Math.abs(_+A)<.1&&Math.abs(M+b)<.1&&Math.abs(m+S+y-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const P=(m+1)/2,U=(S+1)/2,Z=(y+1)/2,F=(g+v)/4,B=(_+A)/4,W=(M+b)/4;return P>U&&P>Z?P<.01?(a=0,l=.707106781,c=.707106781):(a=Math.sqrt(P),l=F/a,c=B/a):U>Z?U<.01?(a=.707106781,l=0,c=.707106781):(l=Math.sqrt(U),a=F/l,c=W/l):Z<.01?(a=.707106781,l=.707106781,c=0):(c=Math.sqrt(Z),a=B/c,l=W/c),this.set(a,l,c,n),this}let I=Math.sqrt((b-M)*(b-M)+(_-A)*(_-A)+(v-g)*(v-g));return Math.abs(I)<.001&&(I=1),this.x=(b-M)/I,this.y=(_-A)/I,this.z=(v-g)/I,this.w=Math.acos((m+S+y-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(e,Math.min(n,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this.z=e.z+(n.z-e.z)*a,this.w=e.w+(n.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class a2 extends Pr{constructor(e=1,n=1,a={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new sn(0,0,e,n),this.scissorTest=!1,this.viewport=new sn(0,0,e,n);const l={width:e,height:n,depth:1};a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},a);const c=new qn(l,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace);c.flipY=!1,c.generateMipmaps=a.generateMipmaps,c.internalFormat=a.internalFormat,this.textures=[];const d=a.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.depthTexture=a.depthTexture,this.samples=a.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,a=1){if(this.width!==e||this.height!==n||this.depth!==a){this.width=e,this.height=n,this.depth=a;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=n,this.textures[l].image.depth=a;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,l=e.textures.length;a<l;a++)this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new VS(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dr extends a2{constructor(e=1,n=1,a={}){super(e,n,a),this.isWebGLRenderTarget=!0}}class GS extends qn{constructor(e=null,n=1,a=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:a,depth:l},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class s2 extends qn{constructor(e=null,n=1,a=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:a,depth:l},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ur{constructor(e=0,n=0,a=0,l=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=a,this._w=l}static slerpFlat(e,n,a,l,c,d,h){let p=a[l+0],m=a[l+1],g=a[l+2],_=a[l+3];const v=c[d+0],S=c[d+1],M=c[d+2],A=c[d+3];if(h===0){e[n+0]=p,e[n+1]=m,e[n+2]=g,e[n+3]=_;return}if(h===1){e[n+0]=v,e[n+1]=S,e[n+2]=M,e[n+3]=A;return}if(_!==A||p!==v||m!==S||g!==M){let b=1-h;const y=p*v+m*S+g*M+_*A,I=y>=0?1:-1,P=1-y*y;if(P>Number.EPSILON){const Z=Math.sqrt(P),F=Math.atan2(Z,y*I);b=Math.sin(b*F)/Z,h=Math.sin(h*F)/Z}const U=h*I;if(p=p*b+v*U,m=m*b+S*U,g=g*b+M*U,_=_*b+A*U,b===1-h){const Z=1/Math.sqrt(p*p+m*m+g*g+_*_);p*=Z,m*=Z,g*=Z,_*=Z}}e[n]=p,e[n+1]=m,e[n+2]=g,e[n+3]=_}static multiplyQuaternionsFlat(e,n,a,l,c,d){const h=a[l],p=a[l+1],m=a[l+2],g=a[l+3],_=c[d],v=c[d+1],S=c[d+2],M=c[d+3];return e[n]=h*M+g*_+p*S-m*v,e[n+1]=p*M+g*v+m*_-h*S,e[n+2]=m*M+g*S+h*v-p*_,e[n+3]=g*M-h*_-p*v-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,a,l){return this._x=e,this._y=n,this._z=a,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const a=e._x,l=e._y,c=e._z,d=e._order,h=Math.cos,p=Math.sin,m=h(a/2),g=h(l/2),_=h(c/2),v=p(a/2),S=p(l/2),M=p(c/2);switch(d){case"XYZ":this._x=v*g*_+m*S*M,this._y=m*S*_-v*g*M,this._z=m*g*M+v*S*_,this._w=m*g*_-v*S*M;break;case"YXZ":this._x=v*g*_+m*S*M,this._y=m*S*_-v*g*M,this._z=m*g*M-v*S*_,this._w=m*g*_+v*S*M;break;case"ZXY":this._x=v*g*_-m*S*M,this._y=m*S*_+v*g*M,this._z=m*g*M+v*S*_,this._w=m*g*_-v*S*M;break;case"ZYX":this._x=v*g*_-m*S*M,this._y=m*S*_+v*g*M,this._z=m*g*M-v*S*_,this._w=m*g*_+v*S*M;break;case"YZX":this._x=v*g*_+m*S*M,this._y=m*S*_+v*g*M,this._z=m*g*M-v*S*_,this._w=m*g*_-v*S*M;break;case"XZY":this._x=v*g*_-m*S*M,this._y=m*S*_-v*g*M,this._z=m*g*M+v*S*_,this._w=m*g*_+v*S*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const a=n/2,l=Math.sin(a);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,a=n[0],l=n[4],c=n[8],d=n[1],h=n[5],p=n[9],m=n[2],g=n[6],_=n[10],v=a+h+_;if(v>0){const S=.5/Math.sqrt(v+1);this._w=.25/S,this._x=(g-p)*S,this._y=(c-m)*S,this._z=(d-l)*S}else if(a>h&&a>_){const S=2*Math.sqrt(1+a-h-_);this._w=(g-p)/S,this._x=.25*S,this._y=(l+d)/S,this._z=(c+m)/S}else if(h>_){const S=2*Math.sqrt(1+h-a-_);this._w=(c-m)/S,this._x=(l+d)/S,this._y=.25*S,this._z=(p+g)/S}else{const S=2*Math.sqrt(1+_-a-h);this._w=(d-l)/S,this._x=(c+m)/S,this._y=(p+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let a=e.dot(n)+1;return a<Number.EPSILON?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zn(this.dot(e),-1,1)))}rotateTowards(e,n){const a=this.angleTo(e);if(a===0)return this;const l=Math.min(1,n/a);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const a=e._x,l=e._y,c=e._z,d=e._w,h=n._x,p=n._y,m=n._z,g=n._w;return this._x=a*g+d*h+l*m-c*p,this._y=l*g+d*p+c*h-a*m,this._z=c*g+d*m+a*p-l*h,this._w=d*g-a*h-l*p-c*m,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const a=this._x,l=this._y,c=this._z,d=this._w;let h=d*e._w+a*e._x+l*e._y+c*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=a,this._y=l,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const S=1-n;return this._w=S*d+n*this._w,this._x=S*a+n*this._x,this._y=S*l+n*this._y,this._z=S*c+n*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,h),_=Math.sin((1-n)*g)/m,v=Math.sin(n*g)/m;return this._w=d*_+this._w*v,this._x=a*_+this._x*v,this._y=l*_+this._y*v,this._z=c*_+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,n,a){return this.copy(e).slerp(n,a)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),l=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(n),c*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,n=0,a=0){ne.prototype.isVector3=!0,this.x=e,this.y=n,this.z=a}set(e,n,a){return a===void 0&&(a=this.z),this.x=e,this.y=n,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Hy.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Hy.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,a=this.y,l=this.z,c=e.elements;return this.x=c[0]*n+c[3]*a+c[6]*l,this.y=c[1]*n+c[4]*a+c[7]*l,this.z=c[2]*n+c[5]*a+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,a=this.y,l=this.z,c=e.elements,d=1/(c[3]*n+c[7]*a+c[11]*l+c[15]);return this.x=(c[0]*n+c[4]*a+c[8]*l+c[12])*d,this.y=(c[1]*n+c[5]*a+c[9]*l+c[13])*d,this.z=(c[2]*n+c[6]*a+c[10]*l+c[14])*d,this}applyQuaternion(e){const n=this.x,a=this.y,l=this.z,c=e.x,d=e.y,h=e.z,p=e.w,m=2*(d*l-h*a),g=2*(h*n-c*l),_=2*(c*a-d*n);return this.x=n+p*m+d*_-h*g,this.y=a+p*g+h*m-c*_,this.z=l+p*_+c*g-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,a=this.y,l=this.z,c=e.elements;return this.x=c[0]*n+c[4]*a+c[8]*l,this.y=c[1]*n+c[5]*a+c[9]*l,this.z=c[2]*n+c[6]*a+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(e,Math.min(n,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this.z=e.z+(n.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const a=e.x,l=e.y,c=e.z,d=n.x,h=n.y,p=n.z;return this.x=l*p-c*h,this.y=c*d-a*p,this.z=a*h-l*d,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const a=e.dot(this)/n;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Zp.copy(this).projectOnVector(e),this.sub(Zp)}reflect(e){return this.sub(Zp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(e)/n;return Math.acos(zn(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,a=this.y-e.y,l=this.z-e.z;return n*n+a*a+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,a){const l=Math.sin(n)*e;return this.x=l*Math.sin(a),this.y=Math.cos(n)*e,this.z=l*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,a){return this.x=e*Math.sin(n),this.y=a,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=a,this.z=l,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(e),this.y=n,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zp=new ne,Hy=new Ur;class Lr{constructor(e=new ne(1/0,1/0,1/0),n=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,a=e.length;n<a;n+=3)this.expandByPoint(ji.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,a=e.count;n<a;n++)this.expandByPoint(ji.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,a=e.length;n<a;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const a=ji.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const a=e.geometry;if(a!==void 0){const c=a.getAttribute("position");if(n===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,ji):ji.fromBufferAttribute(c,d),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),of.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),of.copy(a.boundingBox)),of.applyMatrix4(e.matrixWorld),this.union(of)}const l=e.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,a;return e.normal.x>0?(n=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),n<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ic),lf.subVectors(this.max,ic),wo.subVectors(e.a,ic),Co.subVectors(e.b,ic),Ro.subVectors(e.c,ic),As.subVectors(Co,wo),ws.subVectors(Ro,Co),_r.subVectors(wo,Ro);let n=[0,-As.z,As.y,0,-ws.z,ws.y,0,-_r.z,_r.y,As.z,0,-As.x,ws.z,0,-ws.x,_r.z,0,-_r.x,-As.y,As.x,0,-ws.y,ws.x,0,-_r.y,_r.x,0];return!Kp(n,wo,Co,Ro,lf)||(n=[1,0,0,0,1,0,0,0,1],!Kp(n,wo,Co,Ro,lf))?!1:(cf.crossVectors(As,ws),n=[cf.x,cf.y,cf.z],Kp(n,wo,Co,Ro,lf))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(La[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),La[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),La[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),La[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),La[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),La[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),La[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),La[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(La),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const La=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],ji=new ne,of=new Lr,wo=new ne,Co=new ne,Ro=new ne,As=new ne,ws=new ne,_r=new ne,ic=new ne,lf=new ne,cf=new ne,vr=new ne;function Kp(s,e,n,a,l){for(let c=0,d=s.length-3;c<=d;c+=3){vr.fromArray(s,c);const h=l.x*Math.abs(vr.x)+l.y*Math.abs(vr.y)+l.z*Math.abs(vr.z),p=e.dot(vr),m=n.dot(vr),g=a.dot(vr);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>h)return!1}return!0}const r2=new Lr,ac=new ne,Qp=new ne;class Cc{constructor(e=new ne,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const a=this.center;n!==void 0?a.copy(n):r2.setFromPoints(e).getCenter(a);let l=0;for(let c=0,d=e.length;c<d;c++)l=Math.max(l,a.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const a=this.center.distanceToSquared(e);return n.copy(e),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ac.subVectors(e,this.center);const n=ac.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),l=(a-this.radius)*.5;this.center.addScaledVector(ac,l/a),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ac.copy(e.center).add(Qp)),this.expandByPoint(ac.copy(e.center).sub(Qp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Oa=new ne,$p=new ne,uf=new ne,Cs=new ne,Jp=new ne,ff=new ne,em=new ne;class Rc{constructor(e=new ne,n=new ne(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oa)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Oa.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Oa.copy(this.origin).addScaledVector(this.direction,n),Oa.distanceToSquared(e))}distanceSqToSegment(e,n,a,l){$p.copy(e).add(n).multiplyScalar(.5),uf.copy(n).sub(e).normalize(),Cs.copy(this.origin).sub($p);const c=e.distanceTo(n)*.5,d=-this.direction.dot(uf),h=Cs.dot(this.direction),p=-Cs.dot(uf),m=Cs.lengthSq(),g=Math.abs(1-d*d);let _,v,S,M;if(g>0)if(_=d*p-h,v=d*h-p,M=c*g,_>=0)if(v>=-M)if(v<=M){const A=1/g;_*=A,v*=A,S=_*(_+d*v+2*h)+v*(d*_+v+2*p)+m}else v=c,_=Math.max(0,-(d*v+h)),S=-_*_+v*(v+2*p)+m;else v=-c,_=Math.max(0,-(d*v+h)),S=-_*_+v*(v+2*p)+m;else v<=-M?(_=Math.max(0,-(-d*c+h)),v=_>0?-c:Math.min(Math.max(-c,-p),c),S=-_*_+v*(v+2*p)+m):v<=M?(_=0,v=Math.min(Math.max(-c,-p),c),S=v*(v+2*p)+m):(_=Math.max(0,-(d*c+h)),v=_>0?c:Math.min(Math.max(-c,-p),c),S=-_*_+v*(v+2*p)+m);else v=d>0?-c:c,_=Math.max(0,-(d*v+h)),S=-_*_+v*(v+2*p)+m;return a&&a.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy($p).addScaledVector(uf,v),S}intersectSphere(e,n){Oa.subVectors(e.center,this.origin);const a=Oa.dot(this.direction),l=Oa.dot(Oa)-a*a,c=e.radius*e.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=a-d,p=a+d;return p<0?null:h<0?this.at(p,n):this.at(h,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(e.normal)+e.constant)/n;return a>=0?a:null}intersectPlane(e,n){const a=this.distanceToPlane(e);return a===null?null:this.at(a,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let a,l,c,d,h,p;const m=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,v=this.origin;return m>=0?(a=(e.min.x-v.x)*m,l=(e.max.x-v.x)*m):(a=(e.max.x-v.x)*m,l=(e.min.x-v.x)*m),g>=0?(c=(e.min.y-v.y)*g,d=(e.max.y-v.y)*g):(c=(e.max.y-v.y)*g,d=(e.min.y-v.y)*g),a>d||c>l||((c>a||isNaN(a))&&(a=c),(d<l||isNaN(l))&&(l=d),_>=0?(h=(e.min.z-v.z)*_,p=(e.max.z-v.z)*_):(h=(e.max.z-v.z)*_,p=(e.min.z-v.z)*_),a>p||h>l)||((h>a||a!==a)&&(a=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(a>=0?a:l,n)}intersectsBox(e){return this.intersectBox(e,Oa)!==null}intersectTriangle(e,n,a,l,c){Jp.subVectors(n,e),ff.subVectors(a,e),em.crossVectors(Jp,ff);let d=this.direction.dot(em),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Cs.subVectors(this.origin,e);const p=h*this.direction.dot(ff.crossVectors(Cs,ff));if(p<0)return null;const m=h*this.direction.dot(Jp.cross(Cs));if(m<0||p+m>d)return null;const g=-h*Cs.dot(em);return g<0?null:this.at(g/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(e,n,a,l,c,d,h,p,m,g,_,v,S,M,A,b){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,a,l,c,d,h,p,m,g,_,v,S,M,A,b)}set(e,n,a,l,c,d,h,p,m,g,_,v,S,M,A,b){const y=this.elements;return y[0]=e,y[4]=n,y[8]=a,y[12]=l,y[1]=c,y[5]=d,y[9]=h,y[13]=p,y[2]=m,y[6]=g,y[10]=_,y[14]=v,y[3]=S,y[7]=M,y[11]=A,y[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(e){const n=this.elements,a=e.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(e){const n=this.elements,a=e.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,a){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(e,n,a){return this.set(e.x,n.x,a.x,0,e.y,n.y,a.y,0,e.z,n.z,a.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,a=e.elements,l=1/No.setFromMatrixColumn(e,0).length(),c=1/No.setFromMatrixColumn(e,1).length(),d=1/No.setFromMatrixColumn(e,2).length();return n[0]=a[0]*l,n[1]=a[1]*l,n[2]=a[2]*l,n[3]=0,n[4]=a[4]*c,n[5]=a[5]*c,n[6]=a[6]*c,n[7]=0,n[8]=a[8]*d,n[9]=a[9]*d,n[10]=a[10]*d,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,a=e.x,l=e.y,c=e.z,d=Math.cos(a),h=Math.sin(a),p=Math.cos(l),m=Math.sin(l),g=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const v=d*g,S=d*_,M=h*g,A=h*_;n[0]=p*g,n[4]=-p*_,n[8]=m,n[1]=S+M*m,n[5]=v-A*m,n[9]=-h*p,n[2]=A-v*m,n[6]=M+S*m,n[10]=d*p}else if(e.order==="YXZ"){const v=p*g,S=p*_,M=m*g,A=m*_;n[0]=v+A*h,n[4]=M*h-S,n[8]=d*m,n[1]=d*_,n[5]=d*g,n[9]=-h,n[2]=S*h-M,n[6]=A+v*h,n[10]=d*p}else if(e.order==="ZXY"){const v=p*g,S=p*_,M=m*g,A=m*_;n[0]=v-A*h,n[4]=-d*_,n[8]=M+S*h,n[1]=S+M*h,n[5]=d*g,n[9]=A-v*h,n[2]=-d*m,n[6]=h,n[10]=d*p}else if(e.order==="ZYX"){const v=d*g,S=d*_,M=h*g,A=h*_;n[0]=p*g,n[4]=M*m-S,n[8]=v*m+A,n[1]=p*_,n[5]=A*m+v,n[9]=S*m-M,n[2]=-m,n[6]=h*p,n[10]=d*p}else if(e.order==="YZX"){const v=d*p,S=d*m,M=h*p,A=h*m;n[0]=p*g,n[4]=A-v*_,n[8]=M*_+S,n[1]=_,n[5]=d*g,n[9]=-h*g,n[2]=-m*g,n[6]=S*_+M,n[10]=v-A*_}else if(e.order==="XZY"){const v=d*p,S=d*m,M=h*p,A=h*m;n[0]=p*g,n[4]=-_,n[8]=m*g,n[1]=v*_+A,n[5]=d*g,n[9]=S*_-M,n[2]=M*_-S,n[6]=h*g,n[10]=A*_+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o2,e,l2)}lookAt(e,n,a){const l=this.elements;return pi.subVectors(e,n),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Rs.crossVectors(a,pi),Rs.lengthSq()===0&&(Math.abs(a.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Rs.crossVectors(a,pi)),Rs.normalize(),df.crossVectors(pi,Rs),l[0]=Rs.x,l[4]=df.x,l[8]=pi.x,l[1]=Rs.y,l[5]=df.y,l[9]=pi.y,l[2]=Rs.z,l[6]=df.z,l[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const a=e.elements,l=n.elements,c=this.elements,d=a[0],h=a[4],p=a[8],m=a[12],g=a[1],_=a[5],v=a[9],S=a[13],M=a[2],A=a[6],b=a[10],y=a[14],I=a[3],P=a[7],U=a[11],Z=a[15],F=l[0],B=l[4],W=l[8],D=l[12],N=l[1],G=l[5],fe=l[9],oe=l[13],ce=l[2],he=l[6],K=l[10],k=l[14],H=l[3],de=l[7],Se=l[11],Ne=l[15];return c[0]=d*F+h*N+p*ce+m*H,c[4]=d*B+h*G+p*he+m*de,c[8]=d*W+h*fe+p*K+m*Se,c[12]=d*D+h*oe+p*k+m*Ne,c[1]=g*F+_*N+v*ce+S*H,c[5]=g*B+_*G+v*he+S*de,c[9]=g*W+_*fe+v*K+S*Se,c[13]=g*D+_*oe+v*k+S*Ne,c[2]=M*F+A*N+b*ce+y*H,c[6]=M*B+A*G+b*he+y*de,c[10]=M*W+A*fe+b*K+y*Se,c[14]=M*D+A*oe+b*k+y*Ne,c[3]=I*F+P*N+U*ce+Z*H,c[7]=I*B+P*G+U*he+Z*de,c[11]=I*W+P*fe+U*K+Z*Se,c[15]=I*D+P*oe+U*k+Z*Ne,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],a=e[4],l=e[8],c=e[12],d=e[1],h=e[5],p=e[9],m=e[13],g=e[2],_=e[6],v=e[10],S=e[14],M=e[3],A=e[7],b=e[11],y=e[15];return M*(+c*p*_-l*m*_-c*h*v+a*m*v+l*h*S-a*p*S)+A*(+n*p*S-n*m*v+c*d*v-l*d*S+l*m*g-c*p*g)+b*(+n*m*_-n*h*S-c*d*_+a*d*S+c*h*g-a*m*g)+y*(-l*h*g-n*p*_+n*h*v+l*d*_-a*d*v+a*p*g)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,a){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=n,l[14]=a),this}invert(){const e=this.elements,n=e[0],a=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],g=e[8],_=e[9],v=e[10],S=e[11],M=e[12],A=e[13],b=e[14],y=e[15],I=_*b*m-A*v*m+A*p*S-h*b*S-_*p*y+h*v*y,P=M*v*m-g*b*m-M*p*S+d*b*S+g*p*y-d*v*y,U=g*A*m-M*_*m+M*h*S-d*A*S-g*h*y+d*_*y,Z=M*_*p-g*A*p-M*h*v+d*A*v+g*h*b-d*_*b,F=n*I+a*P+l*U+c*Z;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/F;return e[0]=I*B,e[1]=(A*v*c-_*b*c-A*l*S+a*b*S+_*l*y-a*v*y)*B,e[2]=(h*b*c-A*p*c+A*l*m-a*b*m-h*l*y+a*p*y)*B,e[3]=(_*p*c-h*v*c-_*l*m+a*v*m+h*l*S-a*p*S)*B,e[4]=P*B,e[5]=(g*b*c-M*v*c+M*l*S-n*b*S-g*l*y+n*v*y)*B,e[6]=(M*p*c-d*b*c-M*l*m+n*b*m+d*l*y-n*p*y)*B,e[7]=(d*v*c-g*p*c+g*l*m-n*v*m-d*l*S+n*p*S)*B,e[8]=U*B,e[9]=(M*_*c-g*A*c-M*a*S+n*A*S+g*a*y-n*_*y)*B,e[10]=(d*A*c-M*h*c+M*a*m-n*A*m-d*a*y+n*h*y)*B,e[11]=(g*h*c-d*_*c-g*a*m+n*_*m+d*a*S-n*h*S)*B,e[12]=Z*B,e[13]=(g*A*l-M*_*l+M*a*v-n*A*v-g*a*b+n*_*b)*B,e[14]=(M*h*l-d*A*l-M*a*p+n*A*p+d*a*b-n*h*b)*B,e[15]=(d*_*l-g*h*l+g*a*p-n*_*p-d*a*v+n*h*v)*B,this}scale(e){const n=this.elements,a=e.x,l=e.y,c=e.z;return n[0]*=a,n[4]*=l,n[8]*=c,n[1]*=a,n[5]*=l,n[9]*=c,n[2]*=a,n[6]*=l,n[10]*=c,n[3]*=a,n[7]*=l,n[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,a,l))}makeTranslation(e,n,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const a=Math.cos(n),l=Math.sin(n),c=1-a,d=e.x,h=e.y,p=e.z,m=c*d,g=c*h;return this.set(m*d+a,m*h-l*p,m*p+l*h,0,m*h+l*p,g*h+a,g*p-l*d,0,m*p-l*h,g*p+l*d,c*p*p+a,0,0,0,0,1),this}makeScale(e,n,a){return this.set(e,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,n,a,l,c,d){return this.set(1,a,c,0,e,1,d,0,n,l,1,0,0,0,0,1),this}compose(e,n,a){const l=this.elements,c=n._x,d=n._y,h=n._z,p=n._w,m=c+c,g=d+d,_=h+h,v=c*m,S=c*g,M=c*_,A=d*g,b=d*_,y=h*_,I=p*m,P=p*g,U=p*_,Z=a.x,F=a.y,B=a.z;return l[0]=(1-(A+y))*Z,l[1]=(S+U)*Z,l[2]=(M-P)*Z,l[3]=0,l[4]=(S-U)*F,l[5]=(1-(v+y))*F,l[6]=(b+I)*F,l[7]=0,l[8]=(M+P)*B,l[9]=(b-I)*B,l[10]=(1-(v+A))*B,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,n,a){const l=this.elements;let c=No.set(l[0],l[1],l[2]).length();const d=No.set(l[4],l[5],l[6]).length(),h=No.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Xi.copy(this);const m=1/c,g=1/d,_=1/h;return Xi.elements[0]*=m,Xi.elements[1]*=m,Xi.elements[2]*=m,Xi.elements[4]*=g,Xi.elements[5]*=g,Xi.elements[6]*=g,Xi.elements[8]*=_,Xi.elements[9]*=_,Xi.elements[10]*=_,n.setFromRotationMatrix(Xi),a.x=c,a.y=d,a.z=h,this}makePerspective(e,n,a,l,c,d,h=Va){const p=this.elements,m=2*c/(n-e),g=2*c/(a-l),_=(n+e)/(n-e),v=(a+l)/(a-l);let S,M;if(h===Va)S=-(d+c)/(d-c),M=-2*d*c/(d-c);else if(h===Yf)S=-d/(d-c),M=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=g,p[9]=v,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=M,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,a,l,c,d,h=Va){const p=this.elements,m=1/(n-e),g=1/(a-l),_=1/(d-c),v=(n+e)*m,S=(a+l)*g;let M,A;if(h===Va)M=(d+c)*_,A=-2*_;else if(h===Yf)M=c*_,A=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-v,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=A,p[14]=-M,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,a=e.elements;for(let l=0;l<16;l++)if(n[l]!==a[l])return!1;return!0}fromArray(e,n=0){for(let a=0;a<16;a++)this.elements[a]=e[a+n];return this}toArray(e=[],n=0){const a=this.elements;return e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2],e[n+3]=a[3],e[n+4]=a[4],e[n+5]=a[5],e[n+6]=a[6],e[n+7]=a[7],e[n+8]=a[8],e[n+9]=a[9],e[n+10]=a[10],e[n+11]=a[11],e[n+12]=a[12],e[n+13]=a[13],e[n+14]=a[14],e[n+15]=a[15],e}}const No=new ne,Xi=new $t,o2=new ne(0,0,0),l2=new ne(1,1,1),Rs=new ne,df=new ne,pi=new ne,ky=new $t,Vy=new Ur;class ga{constructor(e=0,n=0,a=0,l=ga.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=a,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,a,l=this._order){return this._x=e,this._y=n,this._z=a,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,a=!0){const l=e.elements,c=l[0],d=l[4],h=l[8],p=l[1],m=l[5],g=l[9],_=l[2],v=l[6],S=l[10];switch(n){case"XYZ":this._y=Math.asin(zn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-zn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(zn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,S),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-zn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,S),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(zn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(h,S));break;case"XZY":this._z=Math.asin(-zn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,a){return ky.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ky,n,a)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Vy.setFromEuler(this),this.setFromQuaternion(Vy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ga.DEFAULT_ORDER="XYZ";class Gg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let c2=0;const Gy=new ne,Do=new Ur,Ia=new $t,hf=new ne,sc=new ne,u2=new ne,f2=new Ur,jy=new ne(1,0,0),Xy=new ne(0,1,0),qy=new ne(0,0,1),Wy={type:"added"},d2={type:"removed"},Uo={type:"childadded",child:null},tm={type:"childremoved",child:null};class vn extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=Xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();const e=new ne,n=new ga,a=new Ur,l=new ne(1,1,1);function c(){a.setFromEuler(n,!1)}function d(){n.setFromQuaternion(a,void 0,!1)}n._onChange(c),a._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new $t},normalMatrix:{value:new xt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Do.setFromAxisAngle(e,n),this.quaternion.multiply(Do),this}rotateOnWorldAxis(e,n){return Do.setFromAxisAngle(e,n),this.quaternion.premultiply(Do),this}rotateX(e){return this.rotateOnAxis(jy,e)}rotateY(e){return this.rotateOnAxis(Xy,e)}rotateZ(e){return this.rotateOnAxis(qy,e)}translateOnAxis(e,n){return Gy.copy(e).applyQuaternion(this.quaternion),this.position.add(Gy.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(jy,e)}translateY(e){return this.translateOnAxis(Xy,e)}translateZ(e){return this.translateOnAxis(qy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ia.copy(this.matrixWorld).invert())}lookAt(e,n,a){e.isVector3?hf.copy(e):hf.set(e,n,a);const l=this.parent;this.updateWorldMatrix(!0,!1),sc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ia.lookAt(sc,hf,this.up):Ia.lookAt(hf,sc,this.up),this.quaternion.setFromRotationMatrix(Ia),l&&(Ia.extractRotation(l.matrixWorld),Do.setFromRotationMatrix(Ia),this.quaternion.premultiply(Do.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wy),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(d2),tm.child=e,this.dispatchEvent(tm),tm.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ia.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ia.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ia),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wy),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let a=0,l=this.children.length;a<l;a++){const d=this.children[a].getObjectByProperty(e,n);if(d!==void 0)return d}}getObjectsByProperty(e,n,a=[]){this[e]===n&&a.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(e,n,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sc,e,u2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sc,f2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let a=0,l=n.length;a<l;a++)n[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let a=0,l=n.length;a<l;a++)n[a].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let a=0,l=n.length;a<l;a++)n[a].updateMatrixWorld(e)}updateWorldMatrix(e,n){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",a={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const _=p[m];c(e.shapes,_)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(e.materials,this.material[p]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(e.animations,p))}}if(n){const h=d(e.geometries),p=d(e.materials),m=d(e.textures),g=d(e.images),_=d(e.shapes),v=d(e.skeletons),S=d(e.animations),M=d(e.nodes);h.length>0&&(a.geometries=h),p.length>0&&(a.materials=p),m.length>0&&(a.textures=m),g.length>0&&(a.images=g),_.length>0&&(a.shapes=_),v.length>0&&(a.skeletons=v),S.length>0&&(a.animations=S),M.length>0&&(a.nodes=M)}return a.object=l,a;function d(h){const p=[];for(const m in h){const g=h[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let a=0;a<e.children.length;a++){const l=e.children[a];this.add(l.clone())}return this}}vn.DEFAULT_UP=new ne(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qi=new ne,Pa=new ne,nm=new ne,za=new ne,Lo=new ne,Oo=new ne,Yy=new ne,im=new ne,am=new ne,sm=new ne,rm=new sn,om=new sn,lm=new sn;class Ui{constructor(e=new ne,n=new ne,a=new ne){this.a=e,this.b=n,this.c=a}static getNormal(e,n,a,l){l.subVectors(a,n),qi.subVectors(e,n),l.cross(qi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,n,a,l,c){qi.subVectors(l,n),Pa.subVectors(a,n),nm.subVectors(e,n);const d=qi.dot(qi),h=qi.dot(Pa),p=qi.dot(nm),m=Pa.dot(Pa),g=Pa.dot(nm),_=d*m-h*h;if(_===0)return c.set(0,0,0),null;const v=1/_,S=(m*p-h*g)*v,M=(d*g-h*p)*v;return c.set(1-S-M,M,S)}static containsPoint(e,n,a,l){return this.getBarycoord(e,n,a,l,za)===null?!1:za.x>=0&&za.y>=0&&za.x+za.y<=1}static getInterpolation(e,n,a,l,c,d,h,p){return this.getBarycoord(e,n,a,l,za)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,za.x),p.addScaledVector(d,za.y),p.addScaledVector(h,za.z),p)}static getInterpolatedAttribute(e,n,a,l,c,d){return rm.setScalar(0),om.setScalar(0),lm.setScalar(0),rm.fromBufferAttribute(e,n),om.fromBufferAttribute(e,a),lm.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(rm,c.x),d.addScaledVector(om,c.y),d.addScaledVector(lm,c.z),d}static isFrontFacing(e,n,a,l){return qi.subVectors(a,n),Pa.subVectors(e,n),qi.cross(Pa).dot(l)<0}set(e,n,a){return this.a.copy(e),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(e,n,a,l){return this.a.copy(e[n]),this.b.copy(e[a]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,n,a,l){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),Pa.subVectors(this.a,this.b),qi.cross(Pa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ui.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,a,l,c){return Ui.getInterpolation(e,this.a,this.b,this.c,n,a,l,c)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const a=this.a,l=this.b,c=this.c;let d,h;Lo.subVectors(l,a),Oo.subVectors(c,a),im.subVectors(e,a);const p=Lo.dot(im),m=Oo.dot(im);if(p<=0&&m<=0)return n.copy(a);am.subVectors(e,l);const g=Lo.dot(am),_=Oo.dot(am);if(g>=0&&_<=g)return n.copy(l);const v=p*_-g*m;if(v<=0&&p>=0&&g<=0)return d=p/(p-g),n.copy(a).addScaledVector(Lo,d);sm.subVectors(e,c);const S=Lo.dot(sm),M=Oo.dot(sm);if(M>=0&&S<=M)return n.copy(c);const A=S*m-p*M;if(A<=0&&m>=0&&M<=0)return h=m/(m-M),n.copy(a).addScaledVector(Oo,h);const b=g*M-S*_;if(b<=0&&_-g>=0&&S-M>=0)return Yy.subVectors(c,l),h=(_-g)/(_-g+(S-M)),n.copy(l).addScaledVector(Yy,h);const y=1/(b+A+v);return d=A*y,h=v*y,n.copy(a).addScaledVector(Lo,d).addScaledVector(Oo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const jS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},pf={h:0,s:0,l:0};function cm(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class Rt{constructor(e,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,a)}set(e,n,a){if(n===void 0&&a===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,n,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.toWorkingColorSpace(this,n),this}setRGB(e,n,a,l=Pt.workingColorSpace){return this.r=e,this.g=n,this.b=a,Pt.toWorkingColorSpace(this,l),this}setHSL(e,n,a,l=Pt.workingColorSpace){if(e=Vg(e,1),n=zn(n,0,1),a=zn(a,0,1),n===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+n):a+n-a*n,d=2*a-c;this.r=cm(d,c,e+1/3),this.g=cm(d,c,e),this.b=cm(d,c,e-1/3)}return Pt.toWorkingColorSpace(this,l),this}setStyle(e,n=Ni){function a(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(d===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Ni){const a=jS[e.toLowerCase()];return a!==void 0?this.setHex(a,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qa(e.r),this.g=qa(e.g),this.b=qa(e.b),this}copyLinearToSRGB(e){return this.r=Zo(e.r),this.g=Zo(e.g),this.b=Zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ni){return Pt.fromWorkingColorSpace(Pn.copy(this),e),Math.round(zn(Pn.r*255,0,255))*65536+Math.round(zn(Pn.g*255,0,255))*256+Math.round(zn(Pn.b*255,0,255))}getHexString(e=Ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Pt.workingColorSpace){Pt.fromWorkingColorSpace(Pn.copy(this),n);const a=Pn.r,l=Pn.g,c=Pn.b,d=Math.max(a,l,c),h=Math.min(a,l,c);let p,m;const g=(h+d)/2;if(h===d)p=0,m=0;else{const _=d-h;switch(m=g<=.5?_/(d+h):_/(2-d-h),d){case a:p=(l-c)/_+(l<c?6:0);break;case l:p=(c-a)/_+2;break;case c:p=(a-l)/_+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,n=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(Pn.copy(this),n),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Ni){Pt.fromWorkingColorSpace(Pn.copy(this),e);const n=Pn.r,a=Pn.g,l=Pn.b;return e!==Ni?`color(${e} ${n.toFixed(3)} ${a.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(l*255)})`}offsetHSL(e,n,a){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+n,Ns.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,a){return this.r=e.r+(n.r-e.r)*a,this.g=e.g+(n.g-e.g)*a,this.b=e.b+(n.b-e.b)*a,this}lerpHSL(e,n){this.getHSL(Ns),e.getHSL(pf);const a=_c(Ns.h,pf.h,n),l=_c(Ns.s,pf.s,n),c=_c(Ns.l,pf.l,n);return this.setHSL(a,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,a=this.g,l=this.b,c=e.elements;return this.r=c[0]*n+c[3]*a+c[6]*l,this.g=c[1]*n+c[4]*a+c[7]*l,this.b=c[2]*n+c[5]*a+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Rt;Rt.NAMES=jS;let h2=0;class js extends Pr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h2++}),this.uuid=Xa(),this.name="",this.blending=Wo,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Om,this.blendDst=Im,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const a=e[n];if(a===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const l=this[n];if(l===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(a):l&&l.isVector3&&a&&a.isVector3?l.copy(a):this[n]=a}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const a={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==Wo&&(a.blending=this.blending),this.side!==Vs&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==Om&&(a.blendSrc=this.blendSrc),this.blendDst!==Im&&(a.blendDst=this.blendDst),this.blendEquation!==Tr&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==tl&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dy&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==To&&(a.stencilFail=this.stencilFail),this.stencilZFail!==To&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==To&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function l(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}if(n){const c=l(e.textures),d=l(e.images);c.length>0&&(a.textures=c),d.length>0&&(a.images=d)}return a}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let a=null;if(n!==null){const l=n.length;a=new Array(l);for(let c=0;c!==l;++c)a[c]=n[c].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class XS extends js{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ga,this.combine=AS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new ne,mf=new ct;class Oi{constructor(e,n,a=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=a,this.usage=xg,this.updateRanges=[],this.gpuType=ka,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,a){e*=this.itemSize,a*=n.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=n.array[a+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)mf.fromBufferAttribute(this,n),mf.applyMatrix3(e),this.setXY(n,mf.x,mf.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)hn.fromBufferAttribute(this,n),hn.applyMatrix3(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let n=0,a=this.count;n<a;n++)hn.fromBufferAttribute(this,n),hn.applyMatrix4(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let n=0,a=this.count;n<a;n++)hn.fromBufferAttribute(this,n),hn.applyNormalMatrix(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let n=0,a=this.count;n<a;n++)hn.fromBufferAttribute(this,n),hn.transformDirection(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let a=this.array[e*this.itemSize+n];return this.normalized&&(a=Wi(a,this.array)),a}setComponent(e,n,a){return this.normalized&&(a=jt(a,this.array)),this.array[e*this.itemSize+n]=a,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Wi(n,this.array)),n}setX(e,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Wi(n,this.array)),n}setY(e,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Wi(n,this.array)),n}setZ(e,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Wi(n,this.array)),n}setW(e,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,a){return e*=this.itemSize,this.normalized&&(n=jt(n,this.array),a=jt(a,this.array)),this.array[e+0]=n,this.array[e+1]=a,this}setXYZ(e,n,a,l){return e*=this.itemSize,this.normalized&&(n=jt(n,this.array),a=jt(a,this.array),l=jt(l,this.array)),this.array[e+0]=n,this.array[e+1]=a,this.array[e+2]=l,this}setXYZW(e,n,a,l,c){return e*=this.itemSize,this.normalized&&(n=jt(n,this.array),a=jt(a,this.array),l=jt(l,this.array),c=jt(c,this.array)),this.array[e+0]=n,this.array[e+1]=a,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xg&&(e.usage=this.usage),e}}class qS extends Oi{constructor(e,n,a){super(new Uint16Array(e),n,a)}}class WS extends Oi{constructor(e,n,a){super(new Uint32Array(e),n,a)}}class _i extends Oi{constructor(e,n,a){super(new Float32Array(e),n,a)}}let p2=0;const Ri=new $t,um=new vn,Io=new ne,mi=new Lr,rc=new Lr,An=new ne;class vi extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p2++}),this.uuid=Xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kS(e)?WS:qS)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,a=0){this.groups.push({start:e,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new xt().getNormalMatrix(e);a.applyNormalMatrix(c),a.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,n,a){return Ri.makeTranslation(e,n,a),this.applyMatrix4(Ri),this}scale(e,n,a){return Ri.makeScale(e,n,a),this.applyMatrix4(Ri),this}lookAt(e){return um.lookAt(e),um.updateMatrix(),this.applyMatrix4(um.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];a.push(d.x,d.y,d.z||0)}this.setAttribute("position",new _i(a,3))}else{for(let a=0,l=n.count;a<l;a++){const c=e[a];n.setXYZ(a,c.x,c.y,c.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let a=0,l=n.length;a<l;a++){const c=n[a];mi.setFromBufferAttribute(c),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const a=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),n)for(let c=0,d=n.length;c<d;c++){const h=n[c];rc.setFromBufferAttribute(h),this.morphTargetsRelative?(An.addVectors(mi.min,rc.min),mi.expandByPoint(An),An.addVectors(mi.max,rc.max),mi.expandByPoint(An)):(mi.expandByPoint(rc.min),mi.expandByPoint(rc.max))}mi.getCenter(a);let l=0;for(let c=0,d=e.count;c<d;c++)An.fromBufferAttribute(e,c),l=Math.max(l,a.distanceToSquared(An));if(n)for(let c=0,d=n.length;c<d;c++){const h=n[c],p=this.morphTargetsRelative;for(let m=0,g=h.count;m<g;m++)An.fromBufferAttribute(h,m),p&&(Io.fromBufferAttribute(e,m),An.add(Io)),l=Math.max(l,a.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,l=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oi(new Float32Array(4*a.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let W=0;W<a.count;W++)h[W]=new ne,p[W]=new ne;const m=new ne,g=new ne,_=new ne,v=new ct,S=new ct,M=new ct,A=new ne,b=new ne;function y(W,D,N){m.fromBufferAttribute(a,W),g.fromBufferAttribute(a,D),_.fromBufferAttribute(a,N),v.fromBufferAttribute(c,W),S.fromBufferAttribute(c,D),M.fromBufferAttribute(c,N),g.sub(m),_.sub(m),S.sub(v),M.sub(v);const G=1/(S.x*M.y-M.x*S.y);isFinite(G)&&(A.copy(g).multiplyScalar(M.y).addScaledVector(_,-S.y).multiplyScalar(G),b.copy(_).multiplyScalar(S.x).addScaledVector(g,-M.x).multiplyScalar(G),h[W].add(A),h[D].add(A),h[N].add(A),p[W].add(b),p[D].add(b),p[N].add(b))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let W=0,D=I.length;W<D;++W){const N=I[W],G=N.start,fe=N.count;for(let oe=G,ce=G+fe;oe<ce;oe+=3)y(e.getX(oe+0),e.getX(oe+1),e.getX(oe+2))}const P=new ne,U=new ne,Z=new ne,F=new ne;function B(W){Z.fromBufferAttribute(l,W),F.copy(Z);const D=h[W];P.copy(D),P.sub(Z.multiplyScalar(Z.dot(D))).normalize(),U.crossVectors(F,D);const G=U.dot(p[W])<0?-1:1;d.setXYZW(W,P.x,P.y,P.z,G)}for(let W=0,D=I.length;W<D;++W){const N=I[W],G=N.start,fe=N.count;for(let oe=G,ce=G+fe;oe<ce;oe+=3)B(e.getX(oe+0)),B(e.getX(oe+1)),B(e.getX(oe+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new Oi(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let v=0,S=a.count;v<S;v++)a.setXYZ(v,0,0,0);const l=new ne,c=new ne,d=new ne,h=new ne,p=new ne,m=new ne,g=new ne,_=new ne;if(e)for(let v=0,S=e.count;v<S;v+=3){const M=e.getX(v+0),A=e.getX(v+1),b=e.getX(v+2);l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,A),d.fromBufferAttribute(n,b),g.subVectors(d,c),_.subVectors(l,c),g.cross(_),h.fromBufferAttribute(a,M),p.fromBufferAttribute(a,A),m.fromBufferAttribute(a,b),h.add(g),p.add(g),m.add(g),a.setXYZ(M,h.x,h.y,h.z),a.setXYZ(A,p.x,p.y,p.z),a.setXYZ(b,m.x,m.y,m.z)}else for(let v=0,S=n.count;v<S;v+=3)l.fromBufferAttribute(n,v+0),c.fromBufferAttribute(n,v+1),d.fromBufferAttribute(n,v+2),g.subVectors(d,c),_.subVectors(l,c),g.cross(_),a.setXYZ(v+0,g.x,g.y,g.z),a.setXYZ(v+1,g.x,g.y,g.z),a.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,a=e.count;n<a;n++)An.fromBufferAttribute(e,n),An.normalize(),e.setXYZ(n,An.x,An.y,An.z)}toNonIndexed(){function e(h,p){const m=h.array,g=h.itemSize,_=h.normalized,v=new m.constructor(p.length*g);let S=0,M=0;for(let A=0,b=p.length;A<b;A++){h.isInterleavedBufferAttribute?S=p[A]*h.data.stride+h.offset:S=p[A]*g;for(let y=0;y<g;y++)v[M++]=m[S++]}return new Oi(v,g,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new vi,a=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=e(p,a);n.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let g=0,_=m.length;g<_;g++){const v=m[g],S=e(v,a);p.push(S)}n.morphAttributes[h]=p}n.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const p in a){const m=a[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let _=0,v=m.length;_<v;_++){const S=m[_];g.push(S.toJSON(e.data))}g.length>0&&(l[p]=g,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const a=e.index;a!==null&&this.setIndex(a.clone(n));const l=e.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(n))}const c=e.morphAttributes;for(const m in c){const g=[],_=c[m];for(let v=0,S=_.length;v<S;v++)g.push(_[v].clone(n));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,g=d.length;m<g;m++){const _=d[m];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zy=new $t,xr=new Rc,gf=new Cc,Ky=new ne,_f=new ne,vf=new ne,xf=new ne,fm=new ne,yf=new ne,Qy=new ne,bf=new ne;class pa extends vn{constructor(e=new vi,n=new XS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const l=n[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,n){const a=this.geometry,l=a.attributes.position,c=a.morphAttributes.position,d=a.morphTargetsRelative;n.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){yf.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=h[p],_=c[p];g!==0&&(fm.fromBufferAttribute(_,e),d?yf.addScaledVector(fm,g):yf.addScaledVector(fm.sub(n),g))}n.add(yf)}return n}raycast(e,n){const a=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),gf.copy(a.boundingSphere),gf.applyMatrix4(c),xr.copy(e.ray).recast(e.near),!(gf.containsPoint(xr.origin)===!1&&(xr.intersectSphere(gf,Ky)===null||xr.origin.distanceToSquared(Ky)>(e.far-e.near)**2))&&(Zy.copy(c).invert(),xr.copy(e.ray).applyMatrix4(Zy),!(a.boundingBox!==null&&xr.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,n,xr)))}_computeIntersections(e,n,a){let l;const c=this.geometry,d=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,_=c.attributes.normal,v=c.groups,S=c.drawRange;if(h!==null)if(Array.isArray(d))for(let M=0,A=v.length;M<A;M++){const b=v[M],y=d[b.materialIndex],I=Math.max(b.start,S.start),P=Math.min(h.count,Math.min(b.start+b.count,S.start+S.count));for(let U=I,Z=P;U<Z;U+=3){const F=h.getX(U),B=h.getX(U+1),W=h.getX(U+2);l=Sf(this,y,e,a,m,g,_,F,B,W),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=b.materialIndex,n.push(l))}}else{const M=Math.max(0,S.start),A=Math.min(h.count,S.start+S.count);for(let b=M,y=A;b<y;b+=3){const I=h.getX(b),P=h.getX(b+1),U=h.getX(b+2);l=Sf(this,d,e,a,m,g,_,I,P,U),l&&(l.faceIndex=Math.floor(b/3),n.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let M=0,A=v.length;M<A;M++){const b=v[M],y=d[b.materialIndex],I=Math.max(b.start,S.start),P=Math.min(p.count,Math.min(b.start+b.count,S.start+S.count));for(let U=I,Z=P;U<Z;U+=3){const F=U,B=U+1,W=U+2;l=Sf(this,y,e,a,m,g,_,F,B,W),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=b.materialIndex,n.push(l))}}else{const M=Math.max(0,S.start),A=Math.min(p.count,S.start+S.count);for(let b=M,y=A;b<y;b+=3){const I=b,P=b+1,U=b+2;l=Sf(this,d,e,a,m,g,_,I,P,U),l&&(l.faceIndex=Math.floor(b/3),n.push(l))}}}}function m2(s,e,n,a,l,c,d,h){let p;if(e.side===ti?p=a.intersectTriangle(d,c,l,!0,h):p=a.intersectTriangle(l,c,d,e.side===Vs,h),p===null)return null;bf.copy(h),bf.applyMatrix4(s.matrixWorld);const m=n.ray.origin.distanceTo(bf);return m<n.near||m>n.far?null:{distance:m,point:bf.clone(),object:s}}function Sf(s,e,n,a,l,c,d,h,p,m){s.getVertexPosition(h,_f),s.getVertexPosition(p,vf),s.getVertexPosition(m,xf);const g=m2(s,e,n,a,_f,vf,xf,Qy);if(g){const _=new ne;Ui.getBarycoord(Qy,_f,vf,xf,_),l&&(g.uv=Ui.getInterpolatedAttribute(l,h,p,m,_,new ct)),c&&(g.uv1=Ui.getInterpolatedAttribute(c,h,p,m,_,new ct)),d&&(g.normal=Ui.getInterpolatedAttribute(d,h,p,m,_,new ne),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const v={a:h,b:p,c:m,normal:new ne,materialIndex:0};Ui.getNormal(_f,vf,xf,v.normal),g.face=v,g.barycoord=_}return g}class Nc extends vi{constructor(e=1,n=1,a=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:a,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const p=[],m=[],g=[],_=[];let v=0,S=0;M("z","y","x",-1,-1,a,n,e,d,c,0),M("z","y","x",1,-1,a,n,-e,d,c,1),M("x","z","y",1,1,e,a,n,l,d,2),M("x","z","y",1,-1,e,a,-n,l,d,3),M("x","y","z",1,-1,e,n,a,l,c,4),M("x","y","z",-1,-1,e,n,-a,l,c,5),this.setIndex(p),this.setAttribute("position",new _i(m,3)),this.setAttribute("normal",new _i(g,3)),this.setAttribute("uv",new _i(_,2));function M(A,b,y,I,P,U,Z,F,B,W,D){const N=U/B,G=Z/W,fe=U/2,oe=Z/2,ce=F/2,he=B+1,K=W+1;let k=0,H=0;const de=new ne;for(let Se=0;Se<K;Se++){const Ne=Se*G-oe;for(let Be=0;Be<he;Be++){const Je=Be*N-fe;de[A]=Je*I,de[b]=Ne*P,de[y]=ce,m.push(de.x,de.y,de.z),de[A]=0,de[b]=0,de[y]=F>0?1:-1,g.push(de.x,de.y,de.z),_.push(Be/B),_.push(1-Se/W),k+=1}}for(let Se=0;Se<W;Se++)for(let Ne=0;Ne<B;Ne++){const Be=v+Ne+he*Se,Je=v+Ne+he*(Se+1),C=v+(Ne+1)+he*(Se+1),Y=v+(Ne+1)+he*Se;p.push(Be,Je,Y),p.push(Je,C,Y),H+=6}h.addGroup(S,H,D),S+=H,v+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nc(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function rl(s){const e={};for(const n in s){e[n]={};for(const a in s[n]){const l=s[n][a];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][a]=null):e[n][a]=l.clone():Array.isArray(l)?e[n][a]=l.slice():e[n][a]=l}}return e}function Xn(s){const e={};for(let n=0;n<s.length;n++){const a=rl(s[n]);for(const l in a)e[l]=a[l]}return e}function g2(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function YS(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}const _2={clone:rl,merge:Xn};var v2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gs extends js{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v2,this.fragmentShader=x2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rl(e.uniforms),this.uniformsGroups=g2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?n.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?n.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?n.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?n.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?n.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?n.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?n.uniforms[l]={type:"m4",value:d.toArray()}:n.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const l in this.extensions)this.extensions[l]===!0&&(a[l]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}}class ZS extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Va}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ds=new ne,$y=new ct,Jy=new ct;class Di extends ZS{constructor(e=50,n=1,a=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=l,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Sc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,a){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,n){return this.getViewBounds(e,$y,Jy),n.subVectors(Jy,$y)}setViewOffset(e,n,a,l,c,d){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(gc*.5*this.fov)/this.zoom,a=2*n,l=this.aspect*a,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;c+=d.offsetX*l/p,n-=d.offsetY*a/m,l*=d.width/p,a*=d.height/m}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,n,n-a,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Po=-90,zo=1;class y2 extends vn{constructor(e,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Di(Po,zo,e,n);l.layers=this.layers,this.add(l);const c=new Di(Po,zo,e,n);c.layers=this.layers,this.add(c);const d=new Di(Po,zo,e,n);d.layers=this.layers,this.add(d);const h=new Di(Po,zo,e,n);h.layers=this.layers,this.add(h);const p=new Di(Po,zo,e,n);p.layers=this.layers,this.add(p);const m=new Di(Po,zo,e,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[a,l,c,d,h,p]=n;for(const m of n)this.remove(m);if(e===Va)a.up.set(0,1,0),a.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Yf)a.up.set(0,-1,0),a.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of n)this.add(m),m.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,p,m,g]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const A=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,e.setRenderTarget(a,0,l),e.render(n,c),e.setRenderTarget(a,1,l),e.render(n,d),e.setRenderTarget(a,2,l),e.render(n,h),e.setRenderTarget(a,3,l),e.render(n,p),e.setRenderTarget(a,4,l),e.render(n,m),a.texture.generateMipmaps=A,e.setRenderTarget(a,5,l),e.render(n,g),e.setRenderTarget(_,v,S),e.xr.enabled=M,a.texture.needsPMREMUpdate=!0}}class KS extends qn{constructor(e,n,a,l,c,d,h,p,m,g){e=e!==void 0?e:[],n=n!==void 0?n:nl,super(e,n,a,l,c,d,h,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class b2 extends Dr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const a={width:e,height:e,depth:1},l=[a,a,a,a,a,a];this.texture=new KS(l,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Yi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Nc(5,5,5),c=new Gs({name:"CubemapFromEquirect",uniforms:rl(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:ti,blending:Bs});c.uniforms.tEquirect.value=n;const d=new pa(l,c),h=n.minFilter;return n.minFilter===Cr&&(n.minFilter=Yi),new y2(1,10,this).update(e,d),n.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,n,a,l){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(n,a,l);e.setRenderTarget(c)}}const dm=new ne,S2=new ne,E2=new xt;class Ls{constructor(e=new ne(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,a,l){return this.normal.set(e,n,a),this.constant=l,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,a){const l=dm.subVectors(a,n).cross(S2.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const a=e.delta(dm),l=this.normal.dot(a);if(l===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:n.copy(e.start).addScaledVector(a,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return n<0&&a>0||a<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const a=n||E2.getNormalMatrix(e),l=this.coplanarPoint(dm).applyMatrix4(e),c=this.normal.applyMatrix3(a).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yr=new Cc,Ef=new ne;class jg{constructor(e=new Ls,n=new Ls,a=new Ls,l=new Ls,c=new Ls,d=new Ls){this.planes=[e,n,a,l,c,d]}set(e,n,a,l,c,d){const h=this.planes;return h[0].copy(e),h[1].copy(n),h[2].copy(a),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(e){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,n=Va){const a=this.planes,l=e.elements,c=l[0],d=l[1],h=l[2],p=l[3],m=l[4],g=l[5],_=l[6],v=l[7],S=l[8],M=l[9],A=l[10],b=l[11],y=l[12],I=l[13],P=l[14],U=l[15];if(a[0].setComponents(p-c,v-m,b-S,U-y).normalize(),a[1].setComponents(p+c,v+m,b+S,U+y).normalize(),a[2].setComponents(p+d,v+g,b+M,U+I).normalize(),a[3].setComponents(p-d,v-g,b-M,U-I).normalize(),a[4].setComponents(p-h,v-_,b-A,U-P).normalize(),n===Va)a[5].setComponents(p+h,v+_,b+A,U+P).normalize();else if(n===Yf)a[5].setComponents(h,_,A,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){return yr.center.set(0,0,0),yr.radius=.7071067811865476,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){const n=this.planes,a=e.center,l=-e.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(a)<l)return!1;return!0}intersectsBox(e){const n=this.planes;for(let a=0;a<6;a++){const l=n[a];if(Ef.x=l.normal.x>0?e.max.x:e.min.x,Ef.y=l.normal.y>0?e.max.y:e.min.y,Ef.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Ef)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function QS(){let s=null,e=!1,n=null,a=null;function l(c,d){n(c,d),a=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&n!==null&&(a=s.requestAnimationFrame(l),e=!0)},stop:function(){s.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(c){n=c},setContext:function(c){s=c}}}function M2(s){const e=new WeakMap;function n(h,p){const m=h.array,g=h.usage,_=m.byteLength,v=s.createBuffer();s.bindBuffer(p,v),s.bufferData(p,m,g),h.onUploadCallback();let S;if(m instanceof Float32Array)S=s.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=s.SHORT;else if(m instanceof Uint32Array)S=s.UNSIGNED_INT;else if(m instanceof Int32Array)S=s.INT;else if(m instanceof Int8Array)S=s.BYTE;else if(m instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:_}}function a(h,p,m){const g=p.array,_=p.updateRanges;if(s.bindBuffer(m,h),_.length===0)s.bufferSubData(m,0,g);else{_.sort((S,M)=>S.start-M.start);let v=0;for(let S=1;S<_.length;S++){const M=_[v],A=_[S];A.start<=M.start+M.count+1?M.count=Math.max(M.count,A.start+A.count-M.start):(++v,_[v]=A)}_.length=v+1;for(let S=0,M=_.length;S<M;S++){const A=_[S];s.bufferSubData(m,A.start*g.BYTES_PER_ELEMENT,g,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(s.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=e.get(h);(!g||g.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,n(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(m.buffer,h,p),m.version=h.version}}return{get:l,remove:c,update:d}}class cd extends vi{constructor(e=1,n=1,a=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:a,heightSegments:l};const c=e/2,d=n/2,h=Math.floor(a),p=Math.floor(l),m=h+1,g=p+1,_=e/h,v=n/p,S=[],M=[],A=[],b=[];for(let y=0;y<g;y++){const I=y*v-d;for(let P=0;P<m;P++){const U=P*_-c;M.push(U,-I,0),A.push(0,0,1),b.push(P/h),b.push(1-y/p)}}for(let y=0;y<p;y++)for(let I=0;I<h;I++){const P=I+m*y,U=I+m*(y+1),Z=I+1+m*(y+1),F=I+1+m*y;S.push(P,U,F),S.push(U,Z,F)}this.setIndex(S),this.setAttribute("position",new _i(M,3)),this.setAttribute("normal",new _i(A,3)),this.setAttribute("uv",new _i(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cd(e.width,e.height,e.widthSegments,e.heightSegments)}}var T2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,w2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,U2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,O2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,B2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,F2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,H2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,k2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,q2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,W2=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Y2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Z2=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,K2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Q2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tC="gl_FragColor = linearToOutputTexel( gl_FragColor );",nC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iC=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,aC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sC=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,rC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oC=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dC=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mC=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gC=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_C=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xC=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bC=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,SC=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,EC=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,MC=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,TC=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,AC=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wC=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,CC=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RC=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NC=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,UC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,LC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,OC=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,IC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,PC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,BC=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,FC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HC=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,kC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,GC=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,WC=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,YC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ZC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,KC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,QC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$C=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,JC=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,eR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rR=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,oR=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,cR=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,uR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fR=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,dR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hR=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_R=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,vR=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xR=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,yR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,SR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ER=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const MR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TR=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wR=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NR=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,DR=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,UR=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,LR=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,OR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PR=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zR=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,BR=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,FR=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HR=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kR=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VR=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,GR=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jR=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,XR=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qR=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,WR=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YR=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ZR=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KR=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QR=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$R=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,JR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,n3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,i3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yt={alphahash_fragment:T2,alphahash_pars_fragment:A2,alphamap_fragment:w2,alphamap_pars_fragment:C2,alphatest_fragment:R2,alphatest_pars_fragment:N2,aomap_fragment:D2,aomap_pars_fragment:U2,batching_pars_vertex:L2,batching_vertex:O2,begin_vertex:I2,beginnormal_vertex:P2,bsdfs:z2,iridescence_fragment:B2,bumpmap_pars_fragment:F2,clipping_planes_fragment:H2,clipping_planes_pars_fragment:k2,clipping_planes_pars_vertex:V2,clipping_planes_vertex:G2,color_fragment:j2,color_pars_fragment:X2,color_pars_vertex:q2,color_vertex:W2,common:Y2,cube_uv_reflection_fragment:Z2,defaultnormal_vertex:K2,displacementmap_pars_vertex:Q2,displacementmap_vertex:$2,emissivemap_fragment:J2,emissivemap_pars_fragment:eC,colorspace_fragment:tC,colorspace_pars_fragment:nC,envmap_fragment:iC,envmap_common_pars_fragment:aC,envmap_pars_fragment:sC,envmap_pars_vertex:rC,envmap_physical_pars_fragment:_C,envmap_vertex:oC,fog_vertex:lC,fog_pars_vertex:cC,fog_fragment:uC,fog_pars_fragment:fC,gradientmap_pars_fragment:dC,lightmap_pars_fragment:hC,lights_lambert_fragment:pC,lights_lambert_pars_fragment:mC,lights_pars_begin:gC,lights_toon_fragment:vC,lights_toon_pars_fragment:xC,lights_phong_fragment:yC,lights_phong_pars_fragment:bC,lights_physical_fragment:SC,lights_physical_pars_fragment:EC,lights_fragment_begin:MC,lights_fragment_maps:TC,lights_fragment_end:AC,logdepthbuf_fragment:wC,logdepthbuf_pars_fragment:CC,logdepthbuf_pars_vertex:RC,logdepthbuf_vertex:NC,map_fragment:DC,map_pars_fragment:UC,map_particle_fragment:LC,map_particle_pars_fragment:OC,metalnessmap_fragment:IC,metalnessmap_pars_fragment:PC,morphinstance_vertex:zC,morphcolor_vertex:BC,morphnormal_vertex:FC,morphtarget_pars_vertex:HC,morphtarget_vertex:kC,normal_fragment_begin:VC,normal_fragment_maps:GC,normal_pars_fragment:jC,normal_pars_vertex:XC,normal_vertex:qC,normalmap_pars_fragment:WC,clearcoat_normal_fragment_begin:YC,clearcoat_normal_fragment_maps:ZC,clearcoat_pars_fragment:KC,iridescence_pars_fragment:QC,opaque_fragment:$C,packing:JC,premultiplied_alpha_fragment:eR,project_vertex:tR,dithering_fragment:nR,dithering_pars_fragment:iR,roughnessmap_fragment:aR,roughnessmap_pars_fragment:sR,shadowmap_pars_fragment:rR,shadowmap_pars_vertex:oR,shadowmap_vertex:lR,shadowmask_pars_fragment:cR,skinbase_vertex:uR,skinning_pars_vertex:fR,skinning_vertex:dR,skinnormal_vertex:hR,specularmap_fragment:pR,specularmap_pars_fragment:mR,tonemapping_fragment:gR,tonemapping_pars_fragment:_R,transmission_fragment:vR,transmission_pars_fragment:xR,uv_pars_fragment:yR,uv_pars_vertex:bR,uv_vertex:SR,worldpos_vertex:ER,background_vert:MR,background_frag:TR,backgroundCube_vert:AR,backgroundCube_frag:wR,cube_vert:CR,cube_frag:RR,depth_vert:NR,depth_frag:DR,distanceRGBA_vert:UR,distanceRGBA_frag:LR,equirect_vert:OR,equirect_frag:IR,linedashed_vert:PR,linedashed_frag:zR,meshbasic_vert:BR,meshbasic_frag:FR,meshlambert_vert:HR,meshlambert_frag:kR,meshmatcap_vert:VR,meshmatcap_frag:GR,meshnormal_vert:jR,meshnormal_frag:XR,meshphong_vert:qR,meshphong_frag:WR,meshphysical_vert:YR,meshphysical_frag:ZR,meshtoon_vert:KR,meshtoon_frag:QR,points_vert:$R,points_frag:JR,shadow_vert:e3,shadow_frag:t3,sprite_vert:n3,sprite_frag:i3},Ge={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},ha={basic:{uniforms:Xn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Xn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Rt(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Xn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Xn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Xn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Rt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Xn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Xn([Ge.points,Ge.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Xn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Xn([Ge.common,Ge.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Xn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Xn([Ge.sprite,Ge.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:Xn([Ge.common,Ge.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:Xn([Ge.lights,Ge.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};ha.physical={uniforms:Xn([ha.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};const Mf={r:0,b:0,g:0},br=new ga,a3=new $t;function s3(s,e,n,a,l,c,d){const h=new Rt(0);let p=c===!0?0:1,m,g,_=null,v=0,S=null;function M(I){let P=I.isScene===!0?I.background:null;return P&&P.isTexture&&(P=(I.backgroundBlurriness>0?n:e).get(P)),P}function A(I){let P=!1;const U=M(I);U===null?y(h,p):U&&U.isColor&&(y(U,1),P=!0);const Z=s.xr.getEnvironmentBlendMode();Z==="additive"?a.buffers.color.setClear(0,0,0,1,d):Z==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,d),(s.autoClear||P)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(I,P){const U=M(P);U&&(U.isCubeTexture||U.mapping===od)?(g===void 0&&(g=new pa(new Nc(1,1,1),new Gs({name:"BackgroundCubeMaterial",uniforms:rl(ha.backgroundCube.uniforms),vertexShader:ha.backgroundCube.vertexShader,fragmentShader:ha.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(Z,F,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),br.copy(P.backgroundRotation),br.x*=-1,br.y*=-1,br.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),g.material.uniforms.envMap.value=U,g.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(a3.makeRotationFromEuler(br)),g.material.toneMapped=Pt.getTransfer(U.colorSpace)!==qt,(_!==U||v!==U.version||S!==s.toneMapping)&&(g.material.needsUpdate=!0,_=U,v=U.version,S=s.toneMapping),g.layers.enableAll(),I.unshift(g,g.geometry,g.material,0,0,null)):U&&U.isTexture&&(m===void 0&&(m=new pa(new cd(2,2),new Gs({name:"BackgroundMaterial",uniforms:rl(ha.background.uniforms),vertexShader:ha.background.vertexShader,fragmentShader:ha.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=U,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.toneMapped=Pt.getTransfer(U.colorSpace)!==qt,U.matrixAutoUpdate===!0&&U.updateMatrix(),m.material.uniforms.uvTransform.value.copy(U.matrix),(_!==U||v!==U.version||S!==s.toneMapping)&&(m.material.needsUpdate=!0,_=U,v=U.version,S=s.toneMapping),m.layers.enableAll(),I.unshift(m,m.geometry,m.material,0,0,null))}function y(I,P){I.getRGB(Mf,YS(s)),a.buffers.color.setClear(Mf.r,Mf.g,Mf.b,P,d)}return{getClearColor:function(){return h},setClearColor:function(I,P=1){h.set(I),p=P,y(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(I){p=I,y(h,p)},render:A,addToRenderList:b}}function r3(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),a={},l=v(null);let c=l,d=!1;function h(N,G,fe,oe,ce){let he=!1;const K=_(oe,fe,G);c!==K&&(c=K,m(c.object)),he=S(N,oe,fe,ce),he&&M(N,oe,fe,ce),ce!==null&&e.update(ce,s.ELEMENT_ARRAY_BUFFER),(he||d)&&(d=!1,U(N,G,fe,oe),ce!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function p(){return s.createVertexArray()}function m(N){return s.bindVertexArray(N)}function g(N){return s.deleteVertexArray(N)}function _(N,G,fe){const oe=fe.wireframe===!0;let ce=a[N.id];ce===void 0&&(ce={},a[N.id]=ce);let he=ce[G.id];he===void 0&&(he={},ce[G.id]=he);let K=he[oe];return K===void 0&&(K=v(p()),he[oe]=K),K}function v(N){const G=[],fe=[],oe=[];for(let ce=0;ce<n;ce++)G[ce]=0,fe[ce]=0,oe[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:fe,attributeDivisors:oe,object:N,attributes:{},index:null}}function S(N,G,fe,oe){const ce=c.attributes,he=G.attributes;let K=0;const k=fe.getAttributes();for(const H in k)if(k[H].location>=0){const Se=ce[H];let Ne=he[H];if(Ne===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(Ne=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(Ne=N.instanceColor)),Se===void 0||Se.attribute!==Ne||Ne&&Se.data!==Ne.data)return!0;K++}return c.attributesNum!==K||c.index!==oe}function M(N,G,fe,oe){const ce={},he=G.attributes;let K=0;const k=fe.getAttributes();for(const H in k)if(k[H].location>=0){let Se=he[H];Se===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(Se=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(Se=N.instanceColor));const Ne={};Ne.attribute=Se,Se&&Se.data&&(Ne.data=Se.data),ce[H]=Ne,K++}c.attributes=ce,c.attributesNum=K,c.index=oe}function A(){const N=c.newAttributes;for(let G=0,fe=N.length;G<fe;G++)N[G]=0}function b(N){y(N,0)}function y(N,G){const fe=c.newAttributes,oe=c.enabledAttributes,ce=c.attributeDivisors;fe[N]=1,oe[N]===0&&(s.enableVertexAttribArray(N),oe[N]=1),ce[N]!==G&&(s.vertexAttribDivisor(N,G),ce[N]=G)}function I(){const N=c.newAttributes,G=c.enabledAttributes;for(let fe=0,oe=G.length;fe<oe;fe++)G[fe]!==N[fe]&&(s.disableVertexAttribArray(fe),G[fe]=0)}function P(N,G,fe,oe,ce,he,K){K===!0?s.vertexAttribIPointer(N,G,fe,ce,he):s.vertexAttribPointer(N,G,fe,oe,ce,he)}function U(N,G,fe,oe){A();const ce=oe.attributes,he=fe.getAttributes(),K=G.defaultAttributeValues;for(const k in he){const H=he[k];if(H.location>=0){let de=ce[k];if(de===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(de=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(de=N.instanceColor)),de!==void 0){const Se=de.normalized,Ne=de.itemSize,Be=e.get(de);if(Be===void 0)continue;const Je=Be.buffer,C=Be.type,Y=Be.bytesPerElement,ve=C===s.INT||C===s.UNSIGNED_INT||de.gpuType===Pg;if(de.isInterleavedBufferAttribute){const pe=de.data,De=pe.stride,Ue=de.offset;if(pe.isInstancedInterleavedBuffer){for(let He=0;He<H.locationSize;He++)y(H.location+He,pe.meshPerAttribute);N.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let He=0;He<H.locationSize;He++)b(H.location+He);s.bindBuffer(s.ARRAY_BUFFER,Je);for(let He=0;He<H.locationSize;He++)P(H.location+He,Ne/H.locationSize,C,Se,De*Y,(Ue+Ne/H.locationSize*He)*Y,ve)}else{if(de.isInstancedBufferAttribute){for(let pe=0;pe<H.locationSize;pe++)y(H.location+pe,de.meshPerAttribute);N.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let pe=0;pe<H.locationSize;pe++)b(H.location+pe);s.bindBuffer(s.ARRAY_BUFFER,Je);for(let pe=0;pe<H.locationSize;pe++)P(H.location+pe,Ne/H.locationSize,C,Se,Ne*Y,Ne/H.locationSize*pe*Y,ve)}}else if(K!==void 0){const Se=K[k];if(Se!==void 0)switch(Se.length){case 2:s.vertexAttrib2fv(H.location,Se);break;case 3:s.vertexAttrib3fv(H.location,Se);break;case 4:s.vertexAttrib4fv(H.location,Se);break;default:s.vertexAttrib1fv(H.location,Se)}}}}I()}function Z(){W();for(const N in a){const G=a[N];for(const fe in G){const oe=G[fe];for(const ce in oe)g(oe[ce].object),delete oe[ce];delete G[fe]}delete a[N]}}function F(N){if(a[N.id]===void 0)return;const G=a[N.id];for(const fe in G){const oe=G[fe];for(const ce in oe)g(oe[ce].object),delete oe[ce];delete G[fe]}delete a[N.id]}function B(N){for(const G in a){const fe=a[G];if(fe[N.id]===void 0)continue;const oe=fe[N.id];for(const ce in oe)g(oe[ce].object),delete oe[ce];delete fe[N.id]}}function W(){D(),d=!0,c!==l&&(c=l,m(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:W,resetDefaultState:D,dispose:Z,releaseStatesOfGeometry:F,releaseStatesOfProgram:B,initAttributes:A,enableAttribute:b,disableUnusedAttributes:I}}function o3(s,e,n){let a;function l(m){a=m}function c(m,g){s.drawArrays(a,m,g),n.update(g,a,1)}function d(m,g,_){_!==0&&(s.drawArraysInstanced(a,m,g,_),n.update(g,a,_))}function h(m,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,m,0,g,0,_);let S=0;for(let M=0;M<_;M++)S+=g[M];n.update(S,a,1)}function p(m,g,_,v){if(_===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let M=0;M<m.length;M++)d(m[M],g[M],v[M]);else{S.multiDrawArraysInstancedWEBGL(a,m,0,g,0,v,0,_);let M=0;for(let A=0;A<_;A++)M+=g[A]*v[A];n.update(M,a,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function l3(s,e,n,a){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(B){return!(B!==Zi&&a.convert(B)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(B){const W=B===wc&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==Ya&&a.convert(B)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==ka&&!W)}function p(B){if(B==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const _=n.logarithmicDepthBuffer===!0,v=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_TEXTURE_SIZE),b=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),I=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),P=s.getParameter(s.MAX_VARYING_VECTORS),U=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),Z=M>0,F=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:_,reverseDepthBuffer:v,maxTextures:S,maxVertexTextures:M,maxTextureSize:A,maxCubemapSize:b,maxAttributes:y,maxVertexUniforms:I,maxVaryings:P,maxFragmentUniforms:U,vertexTextures:Z,maxSamples:F}}function c3(s){const e=this;let n=null,a=0,l=!1,c=!1;const d=new Ls,h=new xt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const S=_.length!==0||v||a!==0||l;return l=v,a=_.length,S},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,v){n=g(_,v,0)},this.setState=function(_,v,S){const M=_.clippingPlanes,A=_.clipIntersection,b=_.clipShadows,y=s.get(_);if(!l||M===null||M.length===0||c&&!b)c?g(null):m();else{const I=c?0:a,P=I*4;let U=y.clippingState||null;p.value=U,U=g(M,v,P,S);for(let Z=0;Z!==P;++Z)U[Z]=n[Z];y.clippingState=U,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=I}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function g(_,v,S,M){const A=_!==null?_.length:0;let b=null;if(A!==0){if(b=p.value,M!==!0||b===null){const y=S+A*4,I=v.matrixWorldInverse;h.getNormalMatrix(I),(b===null||b.length<y)&&(b=new Float32Array(y));for(let P=0,U=S;P!==A;++P,U+=4)d.copy(_[P]).applyMatrix4(I,h),d.normal.toArray(b,U),b[U+3]=d.constant}p.value=b,p.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,b}}function u3(s){let e=new WeakMap;function n(d,h){return h===Gm?d.mapping=nl:h===jm&&(d.mapping=il),d}function a(d){if(d&&d.isTexture){const h=d.mapping;if(h===Gm||h===jm)if(e.has(d)){const p=e.get(d).texture;return n(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const m=new b2(p.height);return m.fromEquirectangularTexture(s,d),e.set(d,m),d.addEventListener("dispose",l),n(m.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function c(){e=new WeakMap}return{get:a,dispose:c}}class $S extends ZS{constructor(e=-1,n=1,a=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=a,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,a,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=a-e,d=a+e,h=l+n,p=l-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,d=c+m*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const jo=4,eb=[.125,.215,.35,.446,.526,.582],Ar=20,hm=new $S,tb=new Rt;let pm=null,mm=0,gm=0,_m=!1;const Er=(1+Math.sqrt(5))/2,Bo=1/Er,nb=[new ne(-Er,Bo,0),new ne(Er,Bo,0),new ne(-Bo,0,Er),new ne(Bo,0,Er),new ne(0,Er,-Bo),new ne(0,Er,Bo),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class ib{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,a=.1,l=100){pm=this._renderer.getRenderTarget(),mm=this._renderer.getActiveCubeFace(),gm=this._renderer.getActiveMipmapLevel(),_m=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,a,l,c),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rb(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sb(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pm,mm,gm),this._renderer.xr.enabled=_m,e.scissorTest=!1,Tf(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===nl||e.mapping===il?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pm=this._renderer.getRenderTarget(),mm=this._renderer.getActiveCubeFace(),gm=this._renderer.getActiveMipmapLevel(),_m=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=n||this._allocateTargets();return this._textureToCubeUV(e,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:Yi,minFilter:Yi,generateMipmaps:!1,type:wc,format:Zi,colorSpace:ul,depthBuffer:!1},l=ab(e,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ab(e,n,a);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f3(c)),this._blurMaterial=d3(c,e,n)}return l}_compileMaterial(e){const n=new pa(this._lodPlanes[0],e);this._renderer.compile(n,hm)}_sceneToCubeUV(e,n,a,l){const h=new Di(90,1,n,a),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,_=g.autoClear,v=g.toneMapping;g.getClearColor(tb),g.toneMapping=Fs,g.autoClear=!1;const S=new XS({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),M=new pa(new Nc,S);let A=!1;const b=e.background;b?b.isColor&&(S.color.copy(b),e.background=null,A=!0):(S.color.copy(tb),A=!0);for(let y=0;y<6;y++){const I=y%3;I===0?(h.up.set(0,p[y],0),h.lookAt(m[y],0,0)):I===1?(h.up.set(0,0,p[y]),h.lookAt(0,m[y],0)):(h.up.set(0,p[y],0),h.lookAt(0,0,m[y]));const P=this._cubeSize;Tf(l,I*P,y>2?P:0,P,P),g.setRenderTarget(l),A&&g.render(M,h),g.render(e,h)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=v,g.autoClear=_,e.background=b}_textureToCubeUV(e,n){const a=this._renderer,l=e.mapping===nl||e.mapping===il;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=rb()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sb());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new pa(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=e;const p=this._cubeSize;Tf(n,0,0,3*p,2*p),a.setRenderTarget(n),a.render(d,hm)}_applyPMREM(e){const n=this._renderer,a=n.autoClear;n.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=nb[(l-c-1)%nb.length];this._blur(e,c-1,c,d,h)}n.autoClear=a}_blur(e,n,a,l,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,n,a,l,"latitudinal",c),this._halfBlur(d,e,a,a,l,"longitudinal",c)}_halfBlur(e,n,a,l,c,d,h){const p=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,_=new pa(this._lodPlanes[l],m),v=m.uniforms,S=this._sizeLods[a]-1,M=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Ar-1),A=c/M,b=isFinite(c)?1+Math.floor(g*A):Ar;b>Ar&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${Ar}`);const y=[];let I=0;for(let B=0;B<Ar;++B){const W=B/A,D=Math.exp(-W*W/2);y.push(D),B===0?I+=D:B<b&&(I+=2*D)}for(let B=0;B<y.length;B++)y[B]=y[B]/I;v.envMap.value=e.texture,v.samples.value=b,v.weights.value=y,v.latitudinal.value=d==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:P}=this;v.dTheta.value=M,v.mipInt.value=P-a;const U=this._sizeLods[l],Z=3*U*(l>P-jo?l-P+jo:0),F=4*(this._cubeSize-U);Tf(n,Z,F,3*U,2*U),p.setRenderTarget(n),p.render(_,hm)}}function f3(s){const e=[],n=[],a=[];let l=s;const c=s-jo+1+eb.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);n.push(h);let p=1/h;d>s-jo?p=eb[d-s+jo-1]:d===0&&(p=0),a.push(p);const m=1/(h-2),g=-m,_=1+m,v=[g,g,_,g,_,_,g,g,_,_,g,_],S=6,M=6,A=3,b=2,y=1,I=new Float32Array(A*M*S),P=new Float32Array(b*M*S),U=new Float32Array(y*M*S);for(let F=0;F<S;F++){const B=F%3*2/3-1,W=F>2?0:-1,D=[B,W,0,B+2/3,W,0,B+2/3,W+1,0,B,W,0,B+2/3,W+1,0,B,W+1,0];I.set(D,A*M*F),P.set(v,b*M*F);const N=[F,F,F,F,F,F];U.set(N,y*M*F)}const Z=new vi;Z.setAttribute("position",new Oi(I,A)),Z.setAttribute("uv",new Oi(P,b)),Z.setAttribute("faceIndex",new Oi(U,y)),e.push(Z),l>jo&&l--}return{lodPlanes:e,sizeLods:n,sigmas:a}}function ab(s,e,n){const a=new Dr(s,e,n);return a.texture.mapping=od,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Tf(s,e,n,a,l){s.viewport.set(e,n,a,l),s.scissor.set(e,n,a,l)}function d3(s,e,n){const a=new Float32Array(Ar),l=new ne(0,1,0);return new Gs({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Xg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function sb(){return new Gs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function rb(){return new Gs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function Xg(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function h3(s){let e=new WeakMap,n=null;function a(h){if(h&&h.isTexture){const p=h.mapping,m=p===Gm||p===jm,g=p===nl||p===il;if(m||g){let _=e.get(h);const v=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return n===null&&(n=new ib(s)),_=m?n.fromEquirectangular(h,_):n.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),_.texture;if(_!==void 0)return _.texture;{const S=h.image;return m&&S&&S.height>0||g&&S&&l(S)?(n===null&&(n=new ib(s)),_=m?n.fromEquirectangular(h):n.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),h.addEventListener("dispose",c),_.texture):null}}}return h}function l(h){let p=0;const m=6;for(let g=0;g<m;g++)h[g]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:d}}function p3(s){const e={};function n(a){if(e[a]!==void 0)return e[a];let l;switch(a){case"WEBGL_depth_texture":l=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=s.getExtension(a)}return e[a]=l,l}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const l=n(a);return l===null&&fc("THREE.WebGLRenderer: "+a+" extension not supported."),l}}}function m3(s,e,n,a){const l={},c=new WeakMap;function d(_){const v=_.target;v.index!==null&&e.remove(v.index);for(const M in v.attributes)e.remove(v.attributes[M]);for(const M in v.morphAttributes){const A=v.morphAttributes[M];for(let b=0,y=A.length;b<y;b++)e.remove(A[b])}v.removeEventListener("dispose",d),delete l[v.id];const S=c.get(v);S&&(e.remove(S),c.delete(v)),a.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function h(_,v){return l[v.id]===!0||(v.addEventListener("dispose",d),l[v.id]=!0,n.memory.geometries++),v}function p(_){const v=_.attributes;for(const M in v)e.update(v[M],s.ARRAY_BUFFER);const S=_.morphAttributes;for(const M in S){const A=S[M];for(let b=0,y=A.length;b<y;b++)e.update(A[b],s.ARRAY_BUFFER)}}function m(_){const v=[],S=_.index,M=_.attributes.position;let A=0;if(S!==null){const I=S.array;A=S.version;for(let P=0,U=I.length;P<U;P+=3){const Z=I[P+0],F=I[P+1],B=I[P+2];v.push(Z,F,F,B,B,Z)}}else if(M!==void 0){const I=M.array;A=M.version;for(let P=0,U=I.length/3-1;P<U;P+=3){const Z=P+0,F=P+1,B=P+2;v.push(Z,F,F,B,B,Z)}}else return;const b=new(kS(v)?WS:qS)(v,1);b.version=A;const y=c.get(_);y&&e.remove(y),c.set(_,b)}function g(_){const v=c.get(_);if(v){const S=_.index;S!==null&&v.version<S.version&&m(_)}else m(_);return c.get(_)}return{get:h,update:p,getWireframeAttribute:g}}function g3(s,e,n){let a;function l(v){a=v}let c,d;function h(v){c=v.type,d=v.bytesPerElement}function p(v,S){s.drawElements(a,S,c,v*d),n.update(S,a,1)}function m(v,S,M){M!==0&&(s.drawElementsInstanced(a,S,c,v*d,M),n.update(S,a,M))}function g(v,S,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,S,0,c,v,0,M);let b=0;for(let y=0;y<M;y++)b+=S[y];n.update(b,a,1)}function _(v,S,M,A){if(M===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let y=0;y<v.length;y++)m(v[y]/d,S[y],A[y]);else{b.multiDrawElementsInstancedWEBGL(a,S,0,c,v,0,A,0,M);let y=0;for(let I=0;I<M;I++)y+=S[I]*A[I];n.update(y,a,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function _3(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,d,h){switch(n.calls++,d){case s.TRIANGLES:n.triangles+=h*(c/3);break;case s.LINES:n.lines+=h*(c/2);break;case s.LINE_STRIP:n.lines+=h*(c-1);break;case s.LINE_LOOP:n.lines+=h*c;break;case s.POINTS:n.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:l,update:a}}function v3(s,e,n){const a=new WeakMap,l=new sn;function c(d,h,p){const m=d.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=g!==void 0?g.length:0;let v=a.get(h);if(v===void 0||v.count!==_){let N=function(){W.dispose(),a.delete(h),h.removeEventListener("dispose",N)};var S=N;v!==void 0&&v.texture.dispose();const M=h.morphAttributes.position!==void 0,A=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],I=h.morphAttributes.normal||[],P=h.morphAttributes.color||[];let U=0;M===!0&&(U=1),A===!0&&(U=2),b===!0&&(U=3);let Z=h.attributes.position.count*U,F=1;Z>e.maxTextureSize&&(F=Math.ceil(Z/e.maxTextureSize),Z=e.maxTextureSize);const B=new Float32Array(Z*F*4*_),W=new GS(B,Z,F,_);W.type=ka,W.needsUpdate=!0;const D=U*4;for(let G=0;G<_;G++){const fe=y[G],oe=I[G],ce=P[G],he=Z*F*4*G;for(let K=0;K<fe.count;K++){const k=K*D;M===!0&&(l.fromBufferAttribute(fe,K),B[he+k+0]=l.x,B[he+k+1]=l.y,B[he+k+2]=l.z,B[he+k+3]=0),A===!0&&(l.fromBufferAttribute(oe,K),B[he+k+4]=l.x,B[he+k+5]=l.y,B[he+k+6]=l.z,B[he+k+7]=0),b===!0&&(l.fromBufferAttribute(ce,K),B[he+k+8]=l.x,B[he+k+9]=l.y,B[he+k+10]=l.z,B[he+k+11]=ce.itemSize===4?l.w:1)}}v={count:_,texture:W,size:new ct(Z,F)},a.set(h,v),h.addEventListener("dispose",N)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",d.morphTexture,n);else{let M=0;for(let b=0;b<m.length;b++)M+=m[b];const A=h.morphTargetsRelative?1:1-M;p.getUniforms().setValue(s,"morphTargetBaseInfluence",A),p.getUniforms().setValue(s,"morphTargetInfluences",m)}p.getUniforms().setValue(s,"morphTargetsTexture",v.texture,n),p.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:c}}function x3(s,e,n,a){let l=new WeakMap;function c(p){const m=a.render.frame,g=p.geometry,_=e.get(p,g);if(l.get(_)!==m&&(e.update(_),l.set(_,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==m&&(n.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const v=p.skeleton;l.get(v)!==m&&(v.update(),l.set(v,m))}return _}function d(){l=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:c,dispose:d}}class JS extends qn{constructor(e,n,a,l,c,d,h,p,m,g=Yo){if(g!==Yo&&g!==sl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");a===void 0&&g===Yo&&(a=Nr),a===void 0&&g===sl&&(a=al),super(null,l,c,d,h,p,g,a,m),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=h!==void 0?h:Qi,this.minFilter=p!==void 0?p:Qi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const e1=new qn,ob=new JS(1,1),t1=new GS,n1=new s2,i1=new KS,lb=[],cb=[],ub=new Float32Array(16),fb=new Float32Array(9),db=new Float32Array(4);function fl(s,e,n){const a=s[0];if(a<=0||a>0)return s;const l=e*n;let c=lb[l];if(c===void 0&&(c=new Float32Array(l),lb[l]=c),e!==0){a.toArray(c,0);for(let d=1,h=0;d!==e;++d)h+=n,s[d].toArray(c,h)}return c}function xn(s,e){if(s.length!==e.length)return!1;for(let n=0,a=s.length;n<a;n++)if(s[n]!==e[n])return!1;return!0}function yn(s,e){for(let n=0,a=e.length;n<a;n++)s[n]=e[n]}function ud(s,e){let n=cb[e];n===void 0&&(n=new Int32Array(e),cb[e]=n);for(let a=0;a!==e;++a)n[a]=s.allocateTextureUnit();return n}function y3(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function b3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(xn(n,e))return;s.uniform2fv(this.addr,e),yn(n,e)}}function S3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(xn(n,e))return;s.uniform3fv(this.addr,e),yn(n,e)}}function E3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(xn(n,e))return;s.uniform4fv(this.addr,e),yn(n,e)}}function M3(s,e){const n=this.cache,a=e.elements;if(a===void 0){if(xn(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),yn(n,e)}else{if(xn(n,a))return;db.set(a),s.uniformMatrix2fv(this.addr,!1,db),yn(n,a)}}function T3(s,e){const n=this.cache,a=e.elements;if(a===void 0){if(xn(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),yn(n,e)}else{if(xn(n,a))return;fb.set(a),s.uniformMatrix3fv(this.addr,!1,fb),yn(n,a)}}function A3(s,e){const n=this.cache,a=e.elements;if(a===void 0){if(xn(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),yn(n,e)}else{if(xn(n,a))return;ub.set(a),s.uniformMatrix4fv(this.addr,!1,ub),yn(n,a)}}function w3(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function C3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(xn(n,e))return;s.uniform2iv(this.addr,e),yn(n,e)}}function R3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(xn(n,e))return;s.uniform3iv(this.addr,e),yn(n,e)}}function N3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(xn(n,e))return;s.uniform4iv(this.addr,e),yn(n,e)}}function D3(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function U3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(xn(n,e))return;s.uniform2uiv(this.addr,e),yn(n,e)}}function L3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(xn(n,e))return;s.uniform3uiv(this.addr,e),yn(n,e)}}function O3(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(xn(n,e))return;s.uniform4uiv(this.addr,e),yn(n,e)}}function I3(s,e,n){const a=this.cache,l=n.allocateTextureUnit();a[0]!==l&&(s.uniform1i(this.addr,l),a[0]=l);let c;this.type===s.SAMPLER_2D_SHADOW?(ob.compareFunction=FS,c=ob):c=e1,n.setTexture2D(e||c,l)}function P3(s,e,n){const a=this.cache,l=n.allocateTextureUnit();a[0]!==l&&(s.uniform1i(this.addr,l),a[0]=l),n.setTexture3D(e||n1,l)}function z3(s,e,n){const a=this.cache,l=n.allocateTextureUnit();a[0]!==l&&(s.uniform1i(this.addr,l),a[0]=l),n.setTextureCube(e||i1,l)}function B3(s,e,n){const a=this.cache,l=n.allocateTextureUnit();a[0]!==l&&(s.uniform1i(this.addr,l),a[0]=l),n.setTexture2DArray(e||t1,l)}function F3(s){switch(s){case 5126:return y3;case 35664:return b3;case 35665:return S3;case 35666:return E3;case 35674:return M3;case 35675:return T3;case 35676:return A3;case 5124:case 35670:return w3;case 35667:case 35671:return C3;case 35668:case 35672:return R3;case 35669:case 35673:return N3;case 5125:return D3;case 36294:return U3;case 36295:return L3;case 36296:return O3;case 35678:case 36198:case 36298:case 36306:case 35682:return I3;case 35679:case 36299:case 36307:return P3;case 35680:case 36300:case 36308:case 36293:return z3;case 36289:case 36303:case 36311:case 36292:return B3}}function H3(s,e){s.uniform1fv(this.addr,e)}function k3(s,e){const n=fl(e,this.size,2);s.uniform2fv(this.addr,n)}function V3(s,e){const n=fl(e,this.size,3);s.uniform3fv(this.addr,n)}function G3(s,e){const n=fl(e,this.size,4);s.uniform4fv(this.addr,n)}function j3(s,e){const n=fl(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function X3(s,e){const n=fl(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function q3(s,e){const n=fl(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function W3(s,e){s.uniform1iv(this.addr,e)}function Y3(s,e){s.uniform2iv(this.addr,e)}function Z3(s,e){s.uniform3iv(this.addr,e)}function K3(s,e){s.uniform4iv(this.addr,e)}function Q3(s,e){s.uniform1uiv(this.addr,e)}function $3(s,e){s.uniform2uiv(this.addr,e)}function J3(s,e){s.uniform3uiv(this.addr,e)}function eN(s,e){s.uniform4uiv(this.addr,e)}function tN(s,e,n){const a=this.cache,l=e.length,c=ud(n,l);xn(a,c)||(s.uniform1iv(this.addr,c),yn(a,c));for(let d=0;d!==l;++d)n.setTexture2D(e[d]||e1,c[d])}function nN(s,e,n){const a=this.cache,l=e.length,c=ud(n,l);xn(a,c)||(s.uniform1iv(this.addr,c),yn(a,c));for(let d=0;d!==l;++d)n.setTexture3D(e[d]||n1,c[d])}function iN(s,e,n){const a=this.cache,l=e.length,c=ud(n,l);xn(a,c)||(s.uniform1iv(this.addr,c),yn(a,c));for(let d=0;d!==l;++d)n.setTextureCube(e[d]||i1,c[d])}function aN(s,e,n){const a=this.cache,l=e.length,c=ud(n,l);xn(a,c)||(s.uniform1iv(this.addr,c),yn(a,c));for(let d=0;d!==l;++d)n.setTexture2DArray(e[d]||t1,c[d])}function sN(s){switch(s){case 5126:return H3;case 35664:return k3;case 35665:return V3;case 35666:return G3;case 35674:return j3;case 35675:return X3;case 35676:return q3;case 5124:case 35670:return W3;case 35667:case 35671:return Y3;case 35668:case 35672:return Z3;case 35669:case 35673:return K3;case 5125:return Q3;case 36294:return $3;case 36295:return J3;case 36296:return eN;case 35678:case 36198:case 36298:case 36306:case 35682:return tN;case 35679:case 36299:case 36307:return nN;case 35680:case 36300:case 36308:case 36293:return iN;case 36289:case 36303:case 36311:case 36292:return aN}}class rN{constructor(e,n,a){this.id=e,this.addr=a,this.cache=[],this.type=n.type,this.setValue=F3(n.type)}}class oN{constructor(e,n,a){this.id=e,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=sN(n.type)}}class lN{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,a){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(e,n[h.id],a)}}}const vm=/(\w+)(\])?(\[|\.)?/g;function hb(s,e){s.seq.push(e),s.map[e.id]=e}function cN(s,e,n){const a=s.name,l=a.length;for(vm.lastIndex=0;;){const c=vm.exec(a),d=vm.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===l){hb(n,m===void 0?new rN(h,s,e):new oN(h,s,e));break}else{let _=n.map[h];_===void 0&&(_=new lN(h),hb(n,_)),n=_}}}class Gf{constructor(e,n){this.seq=[],this.map={};const a=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let l=0;l<a;++l){const c=e.getActiveUniform(n,l),d=e.getUniformLocation(n,c.name);cN(c,d,this)}}setValue(e,n,a,l){const c=this.map[n];c!==void 0&&c.setValue(e,a,l)}setOptional(e,n,a){const l=n[a];l!==void 0&&this.setValue(e,a,l)}static upload(e,n,a,l){for(let c=0,d=n.length;c!==d;++c){const h=n[c],p=a[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,n){const a=[];for(let l=0,c=e.length;l!==c;++l){const d=e[l];d.id in n&&a.push(d)}return a}}function pb(s,e,n){const a=s.createShader(e);return s.shaderSource(a,n),s.compileShader(a),a}const uN=37297;let fN=0;function dN(s,e){const n=s.split(`
`),a=[],l=Math.max(e-6,0),c=Math.min(e+6,n.length);for(let d=l;d<c;d++){const h=d+1;a.push(`${h===e?">":" "} ${h}: ${n[d]}`)}return a.join(`
`)}const mb=new xt;function hN(s){Pt._getMatrix(mb,Pt.workingColorSpace,s);const e=`mat3( ${mb.elements.map(n=>n.toFixed(4))} )`;switch(Pt.getTransfer(s)){case ld:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function gb(s,e,n){const a=s.getShaderParameter(e,s.COMPILE_STATUS),l=s.getShaderInfoLog(e).trim();if(a&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return n.toUpperCase()+`

`+l+`

`+dN(s.getShaderSource(e),d)}else return l}function pN(s,e){const n=hN(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function mN(s,e){let n;switch(e){case _w:n="Linear";break;case vw:n="Reinhard";break;case xw:n="Cineon";break;case yw:n="ACESFilmic";break;case Sw:n="AgX";break;case Ew:n="Neutral";break;case bw:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Af=new ne;function gN(){Pt.getLuminanceCoefficients(Af);const s=Af.x.toFixed(4),e=Af.y.toFixed(4),n=Af.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _N(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dc).join(`
`)}function vN(s){const e=[];for(const n in s){const a=s[n];a!==!1&&e.push("#define "+n+" "+a)}return e.join(`
`)}function xN(s,e){const n={},a=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<a;l++){const c=s.getActiveAttrib(e,l),d=c.name;let h=1;c.type===s.FLOAT_MAT2&&(h=2),c.type===s.FLOAT_MAT3&&(h=3),c.type===s.FLOAT_MAT4&&(h=4),n[d]={type:c.type,location:s.getAttribLocation(e,d),locationSize:h}}return n}function dc(s){return s!==""}function _b(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vb(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yN=/^[ \t]*#include +<([\w\d./]+)>/gm;function yg(s){return s.replace(yN,SN)}const bN=new Map;function SN(s,e){let n=yt[e];if(n===void 0){const a=bN.get(e);if(a!==void 0)n=yt[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,a);else throw new Error("Can not resolve #include <"+e+">")}return yg(n)}const EN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xb(s){return s.replace(EN,MN)}function MN(s,e,n,a){let l="";for(let c=parseInt(e);c<parseInt(n);c++)l+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function yb(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function TN(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===TS?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===KA?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ba&&(e="SHADOWMAP_TYPE_VSM"),e}function AN(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case nl:case il:e="ENVMAP_TYPE_CUBE";break;case od:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wN(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case il:e="ENVMAP_MODE_REFRACTION";break}return e}function CN(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case AS:e="ENVMAP_BLENDING_MULTIPLY";break;case mw:e="ENVMAP_BLENDING_MIX";break;case gw:e="ENVMAP_BLENDING_ADD";break}return e}function RN(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,a=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:a,maxMip:n}}function NN(s,e,n,a){const l=s.getContext(),c=n.defines;let d=n.vertexShader,h=n.fragmentShader;const p=TN(n),m=AN(n),g=wN(n),_=CN(n),v=RN(n),S=_N(n),M=vN(c),A=l.createProgram();let b,y,I=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M].filter(dc).join(`
`),b.length>0&&(b+=`
`),y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M].filter(dc).join(`
`),y.length>0&&(y+=`
`)):(b=[yb(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dc).join(`
`),y=[yb(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+g:"",n.envMap?"#define "+_:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Fs?"#define TONE_MAPPING":"",n.toneMapping!==Fs?yt.tonemapping_pars_fragment:"",n.toneMapping!==Fs?mN("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,pN("linearToOutputTexel",n.outputColorSpace),gN(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(dc).join(`
`)),d=yg(d),d=_b(d,n),d=vb(d,n),h=yg(h),h=_b(h,n),h=vb(h,n),d=xb(d),h=xb(h),n.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,b=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,y=["#define varying in",n.glslVersion===Uy?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Uy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=I+b+d,U=I+y+h,Z=pb(l,l.VERTEX_SHADER,P),F=pb(l,l.FRAGMENT_SHADER,U);l.attachShader(A,Z),l.attachShader(A,F),n.index0AttributeName!==void 0?l.bindAttribLocation(A,0,n.index0AttributeName):n.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function B(G){if(s.debug.checkShaderErrors){const fe=l.getProgramInfoLog(A).trim(),oe=l.getShaderInfoLog(Z).trim(),ce=l.getShaderInfoLog(F).trim();let he=!0,K=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(he=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,A,Z,F);else{const k=gb(l,Z,"vertex"),H=gb(l,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+fe+`
`+k+`
`+H)}else fe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",fe):(oe===""||ce==="")&&(K=!1);K&&(G.diagnostics={runnable:he,programLog:fe,vertexShader:{log:oe,prefix:b},fragmentShader:{log:ce,prefix:y}})}l.deleteShader(Z),l.deleteShader(F),W=new Gf(l,A),D=xN(l,A)}let W;this.getUniforms=function(){return W===void 0&&B(this),W};let D;this.getAttributes=function(){return D===void 0&&B(this),D};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=l.getProgramParameter(A,uN)),N},this.destroy=function(){a.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fN++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=Z,this.fragmentShader=F,this}let DN=0;class UN{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,a=e.fragmentShader,l=this._getShaderStage(n),c=this._getShaderStage(a),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let a=n.get(e);return a===void 0&&(a=new Set,n.set(e,a)),a}_getShaderStage(e){const n=this.shaderCache;let a=n.get(e);return a===void 0&&(a=new LN(e),n.set(e,a)),a}}class LN{constructor(e){this.id=DN++,this.code=e,this.usedTimes=0}}function ON(s,e,n,a,l,c,d){const h=new Gg,p=new UN,m=new Set,g=[],_=l.logarithmicDepthBuffer,v=l.vertexTextures;let S=l.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(D){return m.add(D),D===0?"uv":`uv${D}`}function b(D,N,G,fe,oe){const ce=fe.fog,he=oe.geometry,K=D.isMeshStandardMaterial?fe.environment:null,k=(D.isMeshStandardMaterial?n:e).get(D.envMap||K),H=k&&k.mapping===od?k.image.height:null,de=M[D.type];D.precision!==null&&(S=l.getMaxPrecision(D.precision),S!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",S,"instead."));const Se=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Ne=Se!==void 0?Se.length:0;let Be=0;he.morphAttributes.position!==void 0&&(Be=1),he.morphAttributes.normal!==void 0&&(Be=2),he.morphAttributes.color!==void 0&&(Be=3);let Je,C,Y,ve;if(de){const gt=ha[de];Je=gt.vertexShader,C=gt.fragmentShader}else Je=D.vertexShader,C=D.fragmentShader,p.update(D),Y=p.getVertexShaderID(D),ve=p.getFragmentShaderID(D);const pe=s.getRenderTarget(),De=s.state.buffers.depth.getReversed(),Ue=oe.isInstancedMesh===!0,He=oe.isBatchedMesh===!0,Ce=!!D.map,Le=!!D.matcap,St=!!k,J=!!D.aoMap,Jt=!!D.lightMap,ot=!!D.bumpMap,nt=!!D.normalMap,Ie=!!D.displacementMap,pt=!!D.emissiveMap,Qe=!!D.metalnessMap,L=!!D.roughnessMap,w=D.anisotropy>0,re=D.clearcoat>0,be=D.dispersion>0,Me=D.iridescence>0,_e=D.sheen>0,We=D.transmission>0,Oe=w&&!!D.anisotropyMap,Te=re&&!!D.clearcoatMap,mt=re&&!!D.clearcoatNormalMap,Ae=re&&!!D.clearcoatRoughnessMap,Xe=Me&&!!D.iridescenceMap,it=Me&&!!D.iridescenceThicknessMap,st=_e&&!!D.sheenColorMap,je=_e&&!!D.sheenRoughnessMap,dt=!!D.specularMap,Ke=!!D.specularColorMap,Et=!!D.specularIntensityMap,q=We&&!!D.transmissionMap,me=We&&!!D.thicknessMap,ae=!!D.gradientMap,ue=!!D.alphaMap,ge=D.alphaTest>0,Pe=!!D.alphaHash,Ye=!!D.extensions;let Nt=Fs;D.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Nt=s.toneMapping);const At={shaderID:de,shaderType:D.type,shaderName:D.name,vertexShader:Je,fragmentShader:C,defines:D.defines,customVertexShaderID:Y,customFragmentShaderID:ve,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:S,batching:He,batchingColor:He&&oe._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&oe.instanceColor!==null,instancingMorph:Ue&&oe.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:pe===null?s.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:ul,alphaToCoverage:!!D.alphaToCoverage,map:Ce,matcap:Le,envMap:St,envMapMode:St&&k.mapping,envMapCubeUVHeight:H,aoMap:J,lightMap:Jt,bumpMap:ot,normalMap:nt,displacementMap:v&&Ie,emissiveMap:pt,normalMapObjectSpace:nt&&D.normalMapType===ww,normalMapTangentSpace:nt&&D.normalMapType===BS,metalnessMap:Qe,roughnessMap:L,anisotropy:w,anisotropyMap:Oe,clearcoat:re,clearcoatMap:Te,clearcoatNormalMap:mt,clearcoatRoughnessMap:Ae,dispersion:be,iridescence:Me,iridescenceMap:Xe,iridescenceThicknessMap:it,sheen:_e,sheenColorMap:st,sheenRoughnessMap:je,specularMap:dt,specularColorMap:Ke,specularIntensityMap:Et,transmission:We,transmissionMap:q,thicknessMap:me,gradientMap:ae,opaque:D.transparent===!1&&D.blending===Wo&&D.alphaToCoverage===!1,alphaMap:ue,alphaTest:ge,alphaHash:Pe,combine:D.combine,mapUv:Ce&&A(D.map.channel),aoMapUv:J&&A(D.aoMap.channel),lightMapUv:Jt&&A(D.lightMap.channel),bumpMapUv:ot&&A(D.bumpMap.channel),normalMapUv:nt&&A(D.normalMap.channel),displacementMapUv:Ie&&A(D.displacementMap.channel),emissiveMapUv:pt&&A(D.emissiveMap.channel),metalnessMapUv:Qe&&A(D.metalnessMap.channel),roughnessMapUv:L&&A(D.roughnessMap.channel),anisotropyMapUv:Oe&&A(D.anisotropyMap.channel),clearcoatMapUv:Te&&A(D.clearcoatMap.channel),clearcoatNormalMapUv:mt&&A(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&A(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Xe&&A(D.iridescenceMap.channel),iridescenceThicknessMapUv:it&&A(D.iridescenceThicknessMap.channel),sheenColorMapUv:st&&A(D.sheenColorMap.channel),sheenRoughnessMapUv:je&&A(D.sheenRoughnessMap.channel),specularMapUv:dt&&A(D.specularMap.channel),specularColorMapUv:Ke&&A(D.specularColorMap.channel),specularIntensityMapUv:Et&&A(D.specularIntensityMap.channel),transmissionMapUv:q&&A(D.transmissionMap.channel),thicknessMapUv:me&&A(D.thicknessMap.channel),alphaMapUv:ue&&A(D.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(nt||w),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:oe.isPoints===!0&&!!he.attributes.uv&&(Ce||ue),fog:!!ce,useFog:D.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:De,skinning:oe.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Be,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:D.dithering,shadowMapEnabled:s.shadowMap.enabled&&G.length>0,shadowMapType:s.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Ce&&D.map.isVideoTexture===!0&&Pt.getTransfer(D.map.colorSpace)===qt,decodeVideoTextureEmissive:pt&&D.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(D.emissiveMap.colorSpace)===qt,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Fa,flipSided:D.side===ti,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Ye&&D.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&D.extensions.multiDraw===!0||He)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return At.vertexUv1s=m.has(1),At.vertexUv2s=m.has(2),At.vertexUv3s=m.has(3),m.clear(),At}function y(D){const N=[];if(D.shaderID?N.push(D.shaderID):(N.push(D.customVertexShaderID),N.push(D.customFragmentShaderID)),D.defines!==void 0)for(const G in D.defines)N.push(G),N.push(D.defines[G]);return D.isRawShaderMaterial===!1&&(I(N,D),P(N,D),N.push(s.outputColorSpace)),N.push(D.customProgramCacheKey),N.join()}function I(D,N){D.push(N.precision),D.push(N.outputColorSpace),D.push(N.envMapMode),D.push(N.envMapCubeUVHeight),D.push(N.mapUv),D.push(N.alphaMapUv),D.push(N.lightMapUv),D.push(N.aoMapUv),D.push(N.bumpMapUv),D.push(N.normalMapUv),D.push(N.displacementMapUv),D.push(N.emissiveMapUv),D.push(N.metalnessMapUv),D.push(N.roughnessMapUv),D.push(N.anisotropyMapUv),D.push(N.clearcoatMapUv),D.push(N.clearcoatNormalMapUv),D.push(N.clearcoatRoughnessMapUv),D.push(N.iridescenceMapUv),D.push(N.iridescenceThicknessMapUv),D.push(N.sheenColorMapUv),D.push(N.sheenRoughnessMapUv),D.push(N.specularMapUv),D.push(N.specularColorMapUv),D.push(N.specularIntensityMapUv),D.push(N.transmissionMapUv),D.push(N.thicknessMapUv),D.push(N.combine),D.push(N.fogExp2),D.push(N.sizeAttenuation),D.push(N.morphTargetsCount),D.push(N.morphAttributeCount),D.push(N.numDirLights),D.push(N.numPointLights),D.push(N.numSpotLights),D.push(N.numSpotLightMaps),D.push(N.numHemiLights),D.push(N.numRectAreaLights),D.push(N.numDirLightShadows),D.push(N.numPointLightShadows),D.push(N.numSpotLightShadows),D.push(N.numSpotLightShadowsWithMaps),D.push(N.numLightProbes),D.push(N.shadowMapType),D.push(N.toneMapping),D.push(N.numClippingPlanes),D.push(N.numClipIntersection),D.push(N.depthPacking)}function P(D,N){h.disableAll(),N.supportsVertexTextures&&h.enable(0),N.instancing&&h.enable(1),N.instancingColor&&h.enable(2),N.instancingMorph&&h.enable(3),N.matcap&&h.enable(4),N.envMap&&h.enable(5),N.normalMapObjectSpace&&h.enable(6),N.normalMapTangentSpace&&h.enable(7),N.clearcoat&&h.enable(8),N.iridescence&&h.enable(9),N.alphaTest&&h.enable(10),N.vertexColors&&h.enable(11),N.vertexAlphas&&h.enable(12),N.vertexUv1s&&h.enable(13),N.vertexUv2s&&h.enable(14),N.vertexUv3s&&h.enable(15),N.vertexTangents&&h.enable(16),N.anisotropy&&h.enable(17),N.alphaHash&&h.enable(18),N.batching&&h.enable(19),N.dispersion&&h.enable(20),N.batchingColor&&h.enable(21),D.push(h.mask),h.disableAll(),N.fog&&h.enable(0),N.useFog&&h.enable(1),N.flatShading&&h.enable(2),N.logarithmicDepthBuffer&&h.enable(3),N.reverseDepthBuffer&&h.enable(4),N.skinning&&h.enable(5),N.morphTargets&&h.enable(6),N.morphNormals&&h.enable(7),N.morphColors&&h.enable(8),N.premultipliedAlpha&&h.enable(9),N.shadowMapEnabled&&h.enable(10),N.doubleSided&&h.enable(11),N.flipSided&&h.enable(12),N.useDepthPacking&&h.enable(13),N.dithering&&h.enable(14),N.transmission&&h.enable(15),N.sheen&&h.enable(16),N.opaque&&h.enable(17),N.pointsUvs&&h.enable(18),N.decodeVideoTexture&&h.enable(19),N.decodeVideoTextureEmissive&&h.enable(20),N.alphaToCoverage&&h.enable(21),D.push(h.mask)}function U(D){const N=M[D.type];let G;if(N){const fe=ha[N];G=_2.clone(fe.uniforms)}else G=D.uniforms;return G}function Z(D,N){let G;for(let fe=0,oe=g.length;fe<oe;fe++){const ce=g[fe];if(ce.cacheKey===N){G=ce,++G.usedTimes;break}}return G===void 0&&(G=new NN(s,N,D,c),g.push(G)),G}function F(D){if(--D.usedTimes===0){const N=g.indexOf(D);g[N]=g[g.length-1],g.pop(),D.destroy()}}function B(D){p.remove(D)}function W(){p.dispose()}return{getParameters:b,getProgramCacheKey:y,getUniforms:U,acquireProgram:Z,releaseProgram:F,releaseShaderCache:B,programs:g,dispose:W}}function IN(){let s=new WeakMap;function e(d){return s.has(d)}function n(d){let h=s.get(d);return h===void 0&&(h={},s.set(d,h)),h}function a(d){s.delete(d)}function l(d,h,p){s.get(d)[h]=p}function c(){s=new WeakMap}return{has:e,get:n,remove:a,update:l,dispose:c}}function PN(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function bb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Sb(){const s=[];let e=0;const n=[],a=[],l=[];function c(){e=0,n.length=0,a.length=0,l.length=0}function d(_,v,S,M,A,b){let y=s[e];return y===void 0?(y={id:_.id,object:_,geometry:v,material:S,groupOrder:M,renderOrder:_.renderOrder,z:A,group:b},s[e]=y):(y.id=_.id,y.object=_,y.geometry=v,y.material=S,y.groupOrder=M,y.renderOrder=_.renderOrder,y.z=A,y.group=b),e++,y}function h(_,v,S,M,A,b){const y=d(_,v,S,M,A,b);S.transmission>0?a.push(y):S.transparent===!0?l.push(y):n.push(y)}function p(_,v,S,M,A,b){const y=d(_,v,S,M,A,b);S.transmission>0?a.unshift(y):S.transparent===!0?l.unshift(y):n.unshift(y)}function m(_,v){n.length>1&&n.sort(_||PN),a.length>1&&a.sort(v||bb),l.length>1&&l.sort(v||bb)}function g(){for(let _=e,v=s.length;_<v;_++){const S=s[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:n,transmissive:a,transparent:l,init:c,push:h,unshift:p,finish:g,sort:m}}function zN(){let s=new WeakMap;function e(a,l){const c=s.get(a);let d;return c===void 0?(d=new Sb,s.set(a,[d])):l>=c.length?(d=new Sb,c.push(d)):d=c[l],d}function n(){s=new WeakMap}return{get:e,dispose:n}}function BN(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new ne,color:new Rt};break;case"SpotLight":n={position:new ne,direction:new ne,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ne,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ne,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":n={color:new Rt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return s[e.id]=n,n}}}function FN(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let HN=0;function kN(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function VN(s){const e=new BN,n=FN(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)a.probe.push(new ne);const l=new ne,c=new $t,d=new $t;function h(m){let g=0,_=0,v=0;for(let D=0;D<9;D++)a.probe[D].set(0,0,0);let S=0,M=0,A=0,b=0,y=0,I=0,P=0,U=0,Z=0,F=0,B=0;m.sort(kN);for(let D=0,N=m.length;D<N;D++){const G=m[D],fe=G.color,oe=G.intensity,ce=G.distance,he=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)g+=fe.r*oe,_+=fe.g*oe,v+=fe.b*oe;else if(G.isLightProbe){for(let K=0;K<9;K++)a.probe[K].addScaledVector(G.sh.coefficients[K],oe);B++}else if(G.isDirectionalLight){const K=e.get(G);if(K.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const k=G.shadow,H=n.get(G);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,a.directionalShadow[S]=H,a.directionalShadowMap[S]=he,a.directionalShadowMatrix[S]=G.shadow.matrix,I++}a.directional[S]=K,S++}else if(G.isSpotLight){const K=e.get(G);K.position.setFromMatrixPosition(G.matrixWorld),K.color.copy(fe).multiplyScalar(oe),K.distance=ce,K.coneCos=Math.cos(G.angle),K.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),K.decay=G.decay,a.spot[A]=K;const k=G.shadow;if(G.map&&(a.spotLightMap[Z]=G.map,Z++,k.updateMatrices(G),G.castShadow&&F++),a.spotLightMatrix[A]=k.matrix,G.castShadow){const H=n.get(G);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,a.spotShadow[A]=H,a.spotShadowMap[A]=he,U++}A++}else if(G.isRectAreaLight){const K=e.get(G);K.color.copy(fe).multiplyScalar(oe),K.halfWidth.set(G.width*.5,0,0),K.halfHeight.set(0,G.height*.5,0),a.rectArea[b]=K,b++}else if(G.isPointLight){const K=e.get(G);if(K.color.copy(G.color).multiplyScalar(G.intensity),K.distance=G.distance,K.decay=G.decay,G.castShadow){const k=G.shadow,H=n.get(G);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,H.shadowCameraNear=k.camera.near,H.shadowCameraFar=k.camera.far,a.pointShadow[M]=H,a.pointShadowMap[M]=he,a.pointShadowMatrix[M]=G.shadow.matrix,P++}a.point[M]=K,M++}else if(G.isHemisphereLight){const K=e.get(G);K.skyColor.copy(G.color).multiplyScalar(oe),K.groundColor.copy(G.groundColor).multiplyScalar(oe),a.hemi[y]=K,y++}}b>0&&(s.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Ge.LTC_FLOAT_1,a.rectAreaLTC2=Ge.LTC_FLOAT_2):(a.rectAreaLTC1=Ge.LTC_HALF_1,a.rectAreaLTC2=Ge.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=_,a.ambient[2]=v;const W=a.hash;(W.directionalLength!==S||W.pointLength!==M||W.spotLength!==A||W.rectAreaLength!==b||W.hemiLength!==y||W.numDirectionalShadows!==I||W.numPointShadows!==P||W.numSpotShadows!==U||W.numSpotMaps!==Z||W.numLightProbes!==B)&&(a.directional.length=S,a.spot.length=A,a.rectArea.length=b,a.point.length=M,a.hemi.length=y,a.directionalShadow.length=I,a.directionalShadowMap.length=I,a.pointShadow.length=P,a.pointShadowMap.length=P,a.spotShadow.length=U,a.spotShadowMap.length=U,a.directionalShadowMatrix.length=I,a.pointShadowMatrix.length=P,a.spotLightMatrix.length=U+Z-F,a.spotLightMap.length=Z,a.numSpotLightShadowsWithMaps=F,a.numLightProbes=B,W.directionalLength=S,W.pointLength=M,W.spotLength=A,W.rectAreaLength=b,W.hemiLength=y,W.numDirectionalShadows=I,W.numPointShadows=P,W.numSpotShadows=U,W.numSpotMaps=Z,W.numLightProbes=B,a.version=HN++)}function p(m,g){let _=0,v=0,S=0,M=0,A=0;const b=g.matrixWorldInverse;for(let y=0,I=m.length;y<I;y++){const P=m[y];if(P.isDirectionalLight){const U=a.directional[_];U.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(b),_++}else if(P.isSpotLight){const U=a.spot[S];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(b),U.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(b),S++}else if(P.isRectAreaLight){const U=a.rectArea[M];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(b),d.identity(),c.copy(P.matrixWorld),c.premultiply(b),d.extractRotation(c),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),U.halfWidth.applyMatrix4(d),U.halfHeight.applyMatrix4(d),M++}else if(P.isPointLight){const U=a.point[v];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(b),v++}else if(P.isHemisphereLight){const U=a.hemi[A];U.direction.setFromMatrixPosition(P.matrixWorld),U.direction.transformDirection(b),A++}}}return{setup:h,setupView:p,state:a}}function Eb(s){const e=new VN(s),n=[],a=[];function l(g){m.camera=g,n.length=0,a.length=0}function c(g){n.push(g)}function d(g){a.push(g)}function h(){e.setup(n)}function p(g){e.setupView(n,g)}const m={lightsArray:n,shadowsArray:a,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:d}}function GN(s){let e=new WeakMap;function n(l,c=0){const d=e.get(l);let h;return d===void 0?(h=new Eb(s),e.set(l,[h])):c>=d.length?(h=new Eb(s),d.push(h)):h=d[c],h}function a(){e=new WeakMap}return{get:n,dispose:a}}class jN extends js{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Tw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class XN extends js{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const qN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WN=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function YN(s,e,n){let a=new jg;const l=new ct,c=new ct,d=new sn,h=new jN({depthPacking:Aw}),p=new XN,m={},g=n.maxTextureSize,_={[Vs]:ti,[ti]:Vs,[Fa]:Fa},v=new Gs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:qN,fragmentShader:WN}),S=v.clone();S.defines.HORIZONTAL_PASS=1;const M=new vi;M.setAttribute("position",new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new pa(M,v),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=TS;let y=this.type;this.render=function(F,B,W){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||F.length===0)return;const D=s.getRenderTarget(),N=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),fe=s.state;fe.setBlending(Bs),fe.buffers.color.setClear(1,1,1,1),fe.buffers.depth.setTest(!0),fe.setScissorTest(!1);const oe=y!==Ba&&this.type===Ba,ce=y===Ba&&this.type!==Ba;for(let he=0,K=F.length;he<K;he++){const k=F[he],H=k.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;l.copy(H.mapSize);const de=H.getFrameExtents();if(l.multiply(de),c.copy(H.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/de.x),l.x=c.x*de.x,H.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/de.y),l.y=c.y*de.y,H.mapSize.y=c.y)),H.map===null||oe===!0||ce===!0){const Ne=this.type!==Ba?{minFilter:Qi,magFilter:Qi}:{};H.map!==null&&H.map.dispose(),H.map=new Dr(l.x,l.y,Ne),H.map.texture.name=k.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const Se=H.getViewportCount();for(let Ne=0;Ne<Se;Ne++){const Be=H.getViewport(Ne);d.set(c.x*Be.x,c.y*Be.y,c.x*Be.z,c.y*Be.w),fe.viewport(d),H.updateMatrices(k,Ne),a=H.getFrustum(),U(B,W,H.camera,k,this.type)}H.isPointLightShadow!==!0&&this.type===Ba&&I(H,W),H.needsUpdate=!1}y=this.type,b.needsUpdate=!1,s.setRenderTarget(D,N,G)};function I(F,B){const W=e.update(A);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,S.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,S.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Dr(l.x,l.y)),v.uniforms.shadow_pass.value=F.map.texture,v.uniforms.resolution.value=F.mapSize,v.uniforms.radius.value=F.radius,s.setRenderTarget(F.mapPass),s.clear(),s.renderBufferDirect(B,null,W,v,A,null),S.uniforms.shadow_pass.value=F.mapPass.texture,S.uniforms.resolution.value=F.mapSize,S.uniforms.radius.value=F.radius,s.setRenderTarget(F.map),s.clear(),s.renderBufferDirect(B,null,W,S,A,null)}function P(F,B,W,D){let N=null;const G=W.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(G!==void 0)N=G;else if(N=W.isPointLight===!0?p:h,s.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const fe=N.uuid,oe=B.uuid;let ce=m[fe];ce===void 0&&(ce={},m[fe]=ce);let he=ce[oe];he===void 0&&(he=N.clone(),ce[oe]=he,B.addEventListener("dispose",Z)),N=he}if(N.visible=B.visible,N.wireframe=B.wireframe,D===Ba?N.side=B.shadowSide!==null?B.shadowSide:B.side:N.side=B.shadowSide!==null?B.shadowSide:_[B.side],N.alphaMap=B.alphaMap,N.alphaTest=B.alphaTest,N.map=B.map,N.clipShadows=B.clipShadows,N.clippingPlanes=B.clippingPlanes,N.clipIntersection=B.clipIntersection,N.displacementMap=B.displacementMap,N.displacementScale=B.displacementScale,N.displacementBias=B.displacementBias,N.wireframeLinewidth=B.wireframeLinewidth,N.linewidth=B.linewidth,W.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const fe=s.properties.get(N);fe.light=W}return N}function U(F,B,W,D,N){if(F.visible===!1)return;if(F.layers.test(B.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&N===Ba)&&(!F.frustumCulled||a.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,F.matrixWorld);const oe=e.update(F),ce=F.material;if(Array.isArray(ce)){const he=oe.groups;for(let K=0,k=he.length;K<k;K++){const H=he[K],de=ce[H.materialIndex];if(de&&de.visible){const Se=P(F,de,D,N);F.onBeforeShadow(s,F,B,W,oe,Se,H),s.renderBufferDirect(W,null,oe,Se,F,H),F.onAfterShadow(s,F,B,W,oe,Se,H)}}}else if(ce.visible){const he=P(F,ce,D,N);F.onBeforeShadow(s,F,B,W,oe,he,null),s.renderBufferDirect(W,null,oe,he,F,null),F.onAfterShadow(s,F,B,W,oe,he,null)}}const fe=F.children;for(let oe=0,ce=fe.length;oe<ce;oe++)U(fe[oe],B,W,D,N)}function Z(F){F.target.removeEventListener("dispose",Z);for(const W in m){const D=m[W],N=F.target.uuid;N in D&&(D[N].dispose(),delete D[N])}}}const ZN={[Pm]:zm,[Bm]:km,[Fm]:Vm,[tl]:Hm,[zm]:Pm,[km]:Bm,[Vm]:Fm,[Hm]:tl};function KN(s,e){function n(){let q=!1;const me=new sn;let ae=null;const ue=new sn(0,0,0,0);return{setMask:function(ge){ae!==ge&&!q&&(s.colorMask(ge,ge,ge,ge),ae=ge)},setLocked:function(ge){q=ge},setClear:function(ge,Pe,Ye,Nt,At){At===!0&&(ge*=Nt,Pe*=Nt,Ye*=Nt),me.set(ge,Pe,Ye,Nt),ue.equals(me)===!1&&(s.clearColor(ge,Pe,Ye,Nt),ue.copy(me))},reset:function(){q=!1,ae=null,ue.set(-1,0,0,0)}}}function a(){let q=!1,me=!1,ae=null,ue=null,ge=null;return{setReversed:function(Pe){if(me!==Pe){const Ye=e.get("EXT_clip_control");me?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const Nt=ge;ge=null,this.setClear(Nt)}me=Pe},getReversed:function(){return me},setTest:function(Pe){Pe?pe(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(Pe){ae!==Pe&&!q&&(s.depthMask(Pe),ae=Pe)},setFunc:function(Pe){if(me&&(Pe=ZN[Pe]),ue!==Pe){switch(Pe){case Pm:s.depthFunc(s.NEVER);break;case zm:s.depthFunc(s.ALWAYS);break;case Bm:s.depthFunc(s.LESS);break;case tl:s.depthFunc(s.LEQUAL);break;case Fm:s.depthFunc(s.EQUAL);break;case Hm:s.depthFunc(s.GEQUAL);break;case km:s.depthFunc(s.GREATER);break;case Vm:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ue=Pe}},setLocked:function(Pe){q=Pe},setClear:function(Pe){ge!==Pe&&(me&&(Pe=1-Pe),s.clearDepth(Pe),ge=Pe)},reset:function(){q=!1,ae=null,ue=null,ge=null,me=!1}}}function l(){let q=!1,me=null,ae=null,ue=null,ge=null,Pe=null,Ye=null,Nt=null,At=null;return{setTest:function(gt){q||(gt?pe(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(gt){me!==gt&&!q&&(s.stencilMask(gt),me=gt)},setFunc:function(gt,Lt,rn){(ae!==gt||ue!==Lt||ge!==rn)&&(s.stencilFunc(gt,Lt,rn),ae=gt,ue=Lt,ge=rn)},setOp:function(gt,Lt,rn){(Pe!==gt||Ye!==Lt||Nt!==rn)&&(s.stencilOp(gt,Lt,rn),Pe=gt,Ye=Lt,Nt=rn)},setLocked:function(gt){q=gt},setClear:function(gt){At!==gt&&(s.clearStencil(gt),At=gt)},reset:function(){q=!1,me=null,ae=null,ue=null,ge=null,Pe=null,Ye=null,Nt=null,At=null}}}const c=new n,d=new a,h=new l,p=new WeakMap,m=new WeakMap;let g={},_={},v=new WeakMap,S=[],M=null,A=!1,b=null,y=null,I=null,P=null,U=null,Z=null,F=null,B=new Rt(0,0,0),W=0,D=!1,N=null,G=null,fe=null,oe=null,ce=null;const he=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,k=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(H)[1]),K=k>=1):H.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),K=k>=2);let de=null,Se={};const Ne=s.getParameter(s.SCISSOR_BOX),Be=s.getParameter(s.VIEWPORT),Je=new sn().fromArray(Ne),C=new sn().fromArray(Be);function Y(q,me,ae,ue){const ge=new Uint8Array(4),Pe=s.createTexture();s.bindTexture(q,Pe),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ye=0;Ye<ae;Ye++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(me,0,s.RGBA,1,1,ue,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage2D(me+Ye,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge);return Pe}const ve={};ve[s.TEXTURE_2D]=Y(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=Y(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=Y(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=Y(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),pe(s.DEPTH_TEST),d.setFunc(tl),ot(!1),nt(wy),pe(s.CULL_FACE),J(Bs);function pe(q){g[q]!==!0&&(s.enable(q),g[q]=!0)}function De(q){g[q]!==!1&&(s.disable(q),g[q]=!1)}function Ue(q,me){return _[q]!==me?(s.bindFramebuffer(q,me),_[q]=me,q===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=me),q===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=me),!0):!1}function He(q,me){let ae=S,ue=!1;if(q){ae=v.get(me),ae===void 0&&(ae=[],v.set(me,ae));const ge=q.textures;if(ae.length!==ge.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let Pe=0,Ye=ge.length;Pe<Ye;Pe++)ae[Pe]=s.COLOR_ATTACHMENT0+Pe;ae.length=ge.length,ue=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,ue=!0);ue&&s.drawBuffers(ae)}function Ce(q){return M!==q?(s.useProgram(q),M=q,!0):!1}const Le={[Tr]:s.FUNC_ADD,[$A]:s.FUNC_SUBTRACT,[JA]:s.FUNC_REVERSE_SUBTRACT};Le[ew]=s.MIN,Le[tw]=s.MAX;const St={[nw]:s.ZERO,[iw]:s.ONE,[aw]:s.SRC_COLOR,[Om]:s.SRC_ALPHA,[uw]:s.SRC_ALPHA_SATURATE,[lw]:s.DST_COLOR,[rw]:s.DST_ALPHA,[sw]:s.ONE_MINUS_SRC_COLOR,[Im]:s.ONE_MINUS_SRC_ALPHA,[cw]:s.ONE_MINUS_DST_COLOR,[ow]:s.ONE_MINUS_DST_ALPHA,[fw]:s.CONSTANT_COLOR,[dw]:s.ONE_MINUS_CONSTANT_COLOR,[hw]:s.CONSTANT_ALPHA,[pw]:s.ONE_MINUS_CONSTANT_ALPHA};function J(q,me,ae,ue,ge,Pe,Ye,Nt,At,gt){if(q===Bs){A===!0&&(De(s.BLEND),A=!1);return}if(A===!1&&(pe(s.BLEND),A=!0),q!==QA){if(q!==b||gt!==D){if((y!==Tr||U!==Tr)&&(s.blendEquation(s.FUNC_ADD),y=Tr,U=Tr),gt)switch(q){case Wo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cy:s.blendFunc(s.ONE,s.ONE);break;case Ry:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ny:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Wo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cy:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ry:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ny:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}I=null,P=null,Z=null,F=null,B.set(0,0,0),W=0,b=q,D=gt}return}ge=ge||me,Pe=Pe||ae,Ye=Ye||ue,(me!==y||ge!==U)&&(s.blendEquationSeparate(Le[me],Le[ge]),y=me,U=ge),(ae!==I||ue!==P||Pe!==Z||Ye!==F)&&(s.blendFuncSeparate(St[ae],St[ue],St[Pe],St[Ye]),I=ae,P=ue,Z=Pe,F=Ye),(Nt.equals(B)===!1||At!==W)&&(s.blendColor(Nt.r,Nt.g,Nt.b,At),B.copy(Nt),W=At),b=q,D=!1}function Jt(q,me){q.side===Fa?De(s.CULL_FACE):pe(s.CULL_FACE);let ae=q.side===ti;me&&(ae=!ae),ot(ae),q.blending===Wo&&q.transparent===!1?J(Bs):J(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),d.setFunc(q.depthFunc),d.setTest(q.depthTest),d.setMask(q.depthWrite),c.setMask(q.colorWrite);const ue=q.stencilWrite;h.setTest(ue),ue&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),pt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?pe(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function ot(q){N!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),N=q)}function nt(q){q!==YA?(pe(s.CULL_FACE),q!==G&&(q===wy?s.cullFace(s.BACK):q===ZA?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),G=q}function Ie(q){q!==fe&&(K&&s.lineWidth(q),fe=q)}function pt(q,me,ae){q?(pe(s.POLYGON_OFFSET_FILL),(oe!==me||ce!==ae)&&(s.polygonOffset(me,ae),oe=me,ce=ae)):De(s.POLYGON_OFFSET_FILL)}function Qe(q){q?pe(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function L(q){q===void 0&&(q=s.TEXTURE0+he-1),de!==q&&(s.activeTexture(q),de=q)}function w(q,me,ae){ae===void 0&&(de===null?ae=s.TEXTURE0+he-1:ae=de);let ue=Se[ae];ue===void 0&&(ue={type:void 0,texture:void 0},Se[ae]=ue),(ue.type!==q||ue.texture!==me)&&(de!==ae&&(s.activeTexture(ae),de=ae),s.bindTexture(q,me||ve[q]),ue.type=q,ue.texture=me)}function re(){const q=Se[de];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function be(){try{s.compressedTexImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Me(){try{s.compressedTexImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _e(){try{s.texSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function We(){try{s.texSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Oe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Te(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{s.texStorage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ae(){try{s.texStorage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Xe(){try{s.texImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function it(){try{s.texImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function st(q){Je.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),Je.copy(q))}function je(q){C.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),C.copy(q))}function dt(q,me){let ae=m.get(me);ae===void 0&&(ae=new WeakMap,m.set(me,ae));let ue=ae.get(q);ue===void 0&&(ue=s.getUniformBlockIndex(me,q.name),ae.set(q,ue))}function Ke(q,me){const ue=m.get(me).get(q);p.get(me)!==ue&&(s.uniformBlockBinding(me,ue,q.__bindingPointIndex),p.set(me,ue))}function Et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},de=null,Se={},_={},v=new WeakMap,S=[],M=null,A=!1,b=null,y=null,I=null,P=null,U=null,Z=null,F=null,B=new Rt(0,0,0),W=0,D=!1,N=null,G=null,fe=null,oe=null,ce=null,Je.set(0,0,s.canvas.width,s.canvas.height),C.set(0,0,s.canvas.width,s.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:pe,disable:De,bindFramebuffer:Ue,drawBuffers:He,useProgram:Ce,setBlending:J,setMaterial:Jt,setFlipSided:ot,setCullFace:nt,setLineWidth:Ie,setPolygonOffset:pt,setScissorTest:Qe,activeTexture:L,bindTexture:w,unbindTexture:re,compressedTexImage2D:be,compressedTexImage3D:Me,texImage2D:Xe,texImage3D:it,updateUBOMapping:dt,uniformBlockBinding:Ke,texStorage2D:mt,texStorage3D:Ae,texSubImage2D:_e,texSubImage3D:We,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Te,scissor:st,viewport:je,reset:Et}}function Mb(s,e,n,a){const l=QN(a);switch(n){case DS:return s*e;case LS:return s*e;case OS:return s*e*2;case IS:return s*e/l.components*l.byteLength;case Fg:return s*e/l.components*l.byteLength;case PS:return s*e*2/l.components*l.byteLength;case Hg:return s*e*2/l.components*l.byteLength;case US:return s*e*3/l.components*l.byteLength;case Zi:return s*e*4/l.components*l.byteLength;case kg:return s*e*4/l.components*l.byteLength;case Bf:case Ff:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hf:case kf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ym:case Km:return Math.max(s,16)*Math.max(e,8)/4;case Wm:case Zm:return Math.max(s,8)*Math.max(e,8)/2;case Qm:case $m:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Jm:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case eg:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case tg:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ng:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ig:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ag:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case sg:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case rg:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case og:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case lg:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case cg:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ug:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case fg:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case dg:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case hg:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Vf:case pg:case mg:return Math.ceil(s/4)*Math.ceil(e/4)*16;case zS:case gg:return Math.ceil(s/4)*Math.ceil(e/4)*8;case _g:case vg:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function QN(s){switch(s){case Ya:case CS:return{byteLength:1,components:1};case bc:case RS:case wc:return{byteLength:2,components:1};case zg:case Bg:return{byteLength:2,components:4};case Nr:case Pg:case ka:return{byteLength:4,components:1};case NS:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function $N(s,e,n,a,l,c,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ct,g=new WeakMap;let _;const v=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(L,w){return S?new OffscreenCanvas(L,w):Zf("canvas")}function A(L,w,re){let be=1;const Me=Qe(L);if((Me.width>re||Me.height>re)&&(be=re/Math.max(Me.width,Me.height)),be<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const _e=Math.floor(be*Me.width),We=Math.floor(be*Me.height);_===void 0&&(_=M(_e,We));const Oe=w?M(_e,We):_;return Oe.width=_e,Oe.height=We,Oe.getContext("2d").drawImage(L,0,0,_e,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+_e+"x"+We+")."),Oe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),L;return L}function b(L){return L.generateMipmaps}function y(L){s.generateMipmap(L)}function I(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function P(L,w,re,be,Me=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let _e=w;if(w===s.RED&&(re===s.FLOAT&&(_e=s.R32F),re===s.HALF_FLOAT&&(_e=s.R16F),re===s.UNSIGNED_BYTE&&(_e=s.R8)),w===s.RED_INTEGER&&(re===s.UNSIGNED_BYTE&&(_e=s.R8UI),re===s.UNSIGNED_SHORT&&(_e=s.R16UI),re===s.UNSIGNED_INT&&(_e=s.R32UI),re===s.BYTE&&(_e=s.R8I),re===s.SHORT&&(_e=s.R16I),re===s.INT&&(_e=s.R32I)),w===s.RG&&(re===s.FLOAT&&(_e=s.RG32F),re===s.HALF_FLOAT&&(_e=s.RG16F),re===s.UNSIGNED_BYTE&&(_e=s.RG8)),w===s.RG_INTEGER&&(re===s.UNSIGNED_BYTE&&(_e=s.RG8UI),re===s.UNSIGNED_SHORT&&(_e=s.RG16UI),re===s.UNSIGNED_INT&&(_e=s.RG32UI),re===s.BYTE&&(_e=s.RG8I),re===s.SHORT&&(_e=s.RG16I),re===s.INT&&(_e=s.RG32I)),w===s.RGB_INTEGER&&(re===s.UNSIGNED_BYTE&&(_e=s.RGB8UI),re===s.UNSIGNED_SHORT&&(_e=s.RGB16UI),re===s.UNSIGNED_INT&&(_e=s.RGB32UI),re===s.BYTE&&(_e=s.RGB8I),re===s.SHORT&&(_e=s.RGB16I),re===s.INT&&(_e=s.RGB32I)),w===s.RGBA_INTEGER&&(re===s.UNSIGNED_BYTE&&(_e=s.RGBA8UI),re===s.UNSIGNED_SHORT&&(_e=s.RGBA16UI),re===s.UNSIGNED_INT&&(_e=s.RGBA32UI),re===s.BYTE&&(_e=s.RGBA8I),re===s.SHORT&&(_e=s.RGBA16I),re===s.INT&&(_e=s.RGBA32I)),w===s.RGB&&re===s.UNSIGNED_INT_5_9_9_9_REV&&(_e=s.RGB9_E5),w===s.RGBA){const We=Me?ld:Pt.getTransfer(be);re===s.FLOAT&&(_e=s.RGBA32F),re===s.HALF_FLOAT&&(_e=s.RGBA16F),re===s.UNSIGNED_BYTE&&(_e=We===qt?s.SRGB8_ALPHA8:s.RGBA8),re===s.UNSIGNED_SHORT_4_4_4_4&&(_e=s.RGBA4),re===s.UNSIGNED_SHORT_5_5_5_1&&(_e=s.RGB5_A1)}return(_e===s.R16F||_e===s.R32F||_e===s.RG16F||_e===s.RG32F||_e===s.RGBA16F||_e===s.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function U(L,w){let re;return L?w===null||w===Nr||w===al?re=s.DEPTH24_STENCIL8:w===ka?re=s.DEPTH32F_STENCIL8:w===bc&&(re=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Nr||w===al?re=s.DEPTH_COMPONENT24:w===ka?re=s.DEPTH_COMPONENT32F:w===bc&&(re=s.DEPTH_COMPONENT16),re}function Z(L,w){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qi&&L.minFilter!==Yi?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function F(L){const w=L.target;w.removeEventListener("dispose",F),W(w),w.isVideoTexture&&g.delete(w)}function B(L){const w=L.target;w.removeEventListener("dispose",B),N(w)}function W(L){const w=a.get(L);if(w.__webglInit===void 0)return;const re=L.source,be=v.get(re);if(be){const Me=be[w.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&D(L),Object.keys(be).length===0&&v.delete(re)}a.remove(L)}function D(L){const w=a.get(L);s.deleteTexture(w.__webglTexture);const re=L.source,be=v.get(re);delete be[w.__cacheKey],d.memory.textures--}function N(L){const w=a.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),a.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(w.__webglFramebuffer[be]))for(let Me=0;Me<w.__webglFramebuffer[be].length;Me++)s.deleteFramebuffer(w.__webglFramebuffer[be][Me]);else s.deleteFramebuffer(w.__webglFramebuffer[be]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[be])}else{if(Array.isArray(w.__webglFramebuffer))for(let be=0;be<w.__webglFramebuffer.length;be++)s.deleteFramebuffer(w.__webglFramebuffer[be]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let be=0;be<w.__webglColorRenderbuffer.length;be++)w.__webglColorRenderbuffer[be]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[be]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const re=L.textures;for(let be=0,Me=re.length;be<Me;be++){const _e=a.get(re[be]);_e.__webglTexture&&(s.deleteTexture(_e.__webglTexture),d.memory.textures--),a.remove(re[be])}a.remove(L)}let G=0;function fe(){G=0}function oe(){const L=G;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),G+=1,L}function ce(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function he(L,w){const re=a.get(L);if(L.isVideoTexture&&Ie(L),L.isRenderTargetTexture===!1&&L.version>0&&re.__version!==L.version){const be=L.image;if(be===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(re,L,w);return}}n.bindTexture(s.TEXTURE_2D,re.__webglTexture,s.TEXTURE0+w)}function K(L,w){const re=a.get(L);if(L.version>0&&re.__version!==L.version){C(re,L,w);return}n.bindTexture(s.TEXTURE_2D_ARRAY,re.__webglTexture,s.TEXTURE0+w)}function k(L,w){const re=a.get(L);if(L.version>0&&re.__version!==L.version){C(re,L,w);return}n.bindTexture(s.TEXTURE_3D,re.__webglTexture,s.TEXTURE0+w)}function H(L,w){const re=a.get(L);if(L.version>0&&re.__version!==L.version){Y(re,L,w);return}n.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture,s.TEXTURE0+w)}const de={[Xm]:s.REPEAT,[wr]:s.CLAMP_TO_EDGE,[qm]:s.MIRRORED_REPEAT},Se={[Qi]:s.NEAREST,[Mw]:s.NEAREST_MIPMAP_NEAREST,[rf]:s.NEAREST_MIPMAP_LINEAR,[Yi]:s.LINEAR,[qp]:s.LINEAR_MIPMAP_NEAREST,[Cr]:s.LINEAR_MIPMAP_LINEAR},Ne={[Cw]:s.NEVER,[Ow]:s.ALWAYS,[Rw]:s.LESS,[FS]:s.LEQUAL,[Nw]:s.EQUAL,[Lw]:s.GEQUAL,[Dw]:s.GREATER,[Uw]:s.NOTEQUAL};function Be(L,w){if(w.type===ka&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Yi||w.magFilter===qp||w.magFilter===rf||w.magFilter===Cr||w.minFilter===Yi||w.minFilter===qp||w.minFilter===rf||w.minFilter===Cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,de[w.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,de[w.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,de[w.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,Se[w.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,Se[w.minFilter]),w.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Ne[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qi||w.minFilter!==rf&&w.minFilter!==Cr||w.type===ka&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||a.get(w).__currentAnisotropy){const re=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),a.get(w).__currentAnisotropy=w.anisotropy}}}function Je(L,w){let re=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",F));const be=w.source;let Me=v.get(be);Me===void 0&&(Me={},v.set(be,Me));const _e=ce(w);if(_e!==L.__cacheKey){Me[_e]===void 0&&(Me[_e]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,re=!0),Me[_e].usedTimes++;const We=Me[L.__cacheKey];We!==void 0&&(Me[L.__cacheKey].usedTimes--,We.usedTimes===0&&D(w)),L.__cacheKey=_e,L.__webglTexture=Me[_e].texture}return re}function C(L,w,re){let be=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(be=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(be=s.TEXTURE_3D);const Me=Je(L,w),_e=w.source;n.bindTexture(be,L.__webglTexture,s.TEXTURE0+re);const We=a.get(_e);if(_e.version!==We.__version||Me===!0){n.activeTexture(s.TEXTURE0+re);const Oe=Pt.getPrimaries(Pt.workingColorSpace),Te=w.colorSpace===Os?null:Pt.getPrimaries(w.colorSpace),mt=w.colorSpace===Os||Oe===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Ae=A(w.image,!1,l.maxTextureSize);Ae=pt(w,Ae);const Xe=c.convert(w.format,w.colorSpace),it=c.convert(w.type);let st=P(w.internalFormat,Xe,it,w.colorSpace,w.isVideoTexture);Be(be,w);let je;const dt=w.mipmaps,Ke=w.isVideoTexture!==!0,Et=We.__version===void 0||Me===!0,q=_e.dataReady,me=Z(w,Ae);if(w.isDepthTexture)st=U(w.format===sl,w.type),Et&&(Ke?n.texStorage2D(s.TEXTURE_2D,1,st,Ae.width,Ae.height):n.texImage2D(s.TEXTURE_2D,0,st,Ae.width,Ae.height,0,Xe,it,null));else if(w.isDataTexture)if(dt.length>0){Ke&&Et&&n.texStorage2D(s.TEXTURE_2D,me,st,dt[0].width,dt[0].height);for(let ae=0,ue=dt.length;ae<ue;ae++)je=dt[ae],Ke?q&&n.texSubImage2D(s.TEXTURE_2D,ae,0,0,je.width,je.height,Xe,it,je.data):n.texImage2D(s.TEXTURE_2D,ae,st,je.width,je.height,0,Xe,it,je.data);w.generateMipmaps=!1}else Ke?(Et&&n.texStorage2D(s.TEXTURE_2D,me,st,Ae.width,Ae.height),q&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae.width,Ae.height,Xe,it,Ae.data)):n.texImage2D(s.TEXTURE_2D,0,st,Ae.width,Ae.height,0,Xe,it,Ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ke&&Et&&n.texStorage3D(s.TEXTURE_2D_ARRAY,me,st,dt[0].width,dt[0].height,Ae.depth);for(let ae=0,ue=dt.length;ae<ue;ae++)if(je=dt[ae],w.format!==Zi)if(Xe!==null)if(Ke){if(q)if(w.layerUpdates.size>0){const ge=Mb(je.width,je.height,w.format,w.type);for(const Pe of w.layerUpdates){const Ye=je.data.subarray(Pe*ge/je.data.BYTES_PER_ELEMENT,(Pe+1)*ge/je.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,Pe,je.width,je.height,1,Xe,Ye)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,je.width,je.height,Ae.depth,Xe,je.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ae,st,je.width,je.height,Ae.depth,0,je.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?q&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,je.width,je.height,Ae.depth,Xe,it,je.data):n.texImage3D(s.TEXTURE_2D_ARRAY,ae,st,je.width,je.height,Ae.depth,0,Xe,it,je.data)}else{Ke&&Et&&n.texStorage2D(s.TEXTURE_2D,me,st,dt[0].width,dt[0].height);for(let ae=0,ue=dt.length;ae<ue;ae++)je=dt[ae],w.format!==Zi?Xe!==null?Ke?q&&n.compressedTexSubImage2D(s.TEXTURE_2D,ae,0,0,je.width,je.height,Xe,je.data):n.compressedTexImage2D(s.TEXTURE_2D,ae,st,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?q&&n.texSubImage2D(s.TEXTURE_2D,ae,0,0,je.width,je.height,Xe,it,je.data):n.texImage2D(s.TEXTURE_2D,ae,st,je.width,je.height,0,Xe,it,je.data)}else if(w.isDataArrayTexture)if(Ke){if(Et&&n.texStorage3D(s.TEXTURE_2D_ARRAY,me,st,Ae.width,Ae.height,Ae.depth),q)if(w.layerUpdates.size>0){const ae=Mb(Ae.width,Ae.height,w.format,w.type);for(const ue of w.layerUpdates){const ge=Ae.data.subarray(ue*ae/Ae.data.BYTES_PER_ELEMENT,(ue+1)*ae/Ae.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ue,Ae.width,Ae.height,1,Xe,it,ge)}w.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Xe,it,Ae.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,st,Ae.width,Ae.height,Ae.depth,0,Xe,it,Ae.data);else if(w.isData3DTexture)Ke?(Et&&n.texStorage3D(s.TEXTURE_3D,me,st,Ae.width,Ae.height,Ae.depth),q&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Xe,it,Ae.data)):n.texImage3D(s.TEXTURE_3D,0,st,Ae.width,Ae.height,Ae.depth,0,Xe,it,Ae.data);else if(w.isFramebufferTexture){if(Et)if(Ke)n.texStorage2D(s.TEXTURE_2D,me,st,Ae.width,Ae.height);else{let ae=Ae.width,ue=Ae.height;for(let ge=0;ge<me;ge++)n.texImage2D(s.TEXTURE_2D,ge,st,ae,ue,0,Xe,it,null),ae>>=1,ue>>=1}}else if(dt.length>0){if(Ke&&Et){const ae=Qe(dt[0]);n.texStorage2D(s.TEXTURE_2D,me,st,ae.width,ae.height)}for(let ae=0,ue=dt.length;ae<ue;ae++)je=dt[ae],Ke?q&&n.texSubImage2D(s.TEXTURE_2D,ae,0,0,Xe,it,je):n.texImage2D(s.TEXTURE_2D,ae,st,Xe,it,je);w.generateMipmaps=!1}else if(Ke){if(Et){const ae=Qe(Ae);n.texStorage2D(s.TEXTURE_2D,me,st,ae.width,ae.height)}q&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Xe,it,Ae)}else n.texImage2D(s.TEXTURE_2D,0,st,Xe,it,Ae);b(w)&&y(be),We.__version=_e.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Y(L,w,re){if(w.image.length!==6)return;const be=Je(L,w),Me=w.source;n.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+re);const _e=a.get(Me);if(Me.version!==_e.__version||be===!0){n.activeTexture(s.TEXTURE0+re);const We=Pt.getPrimaries(Pt.workingColorSpace),Oe=w.colorSpace===Os?null:Pt.getPrimaries(w.colorSpace),Te=w.colorSpace===Os||We===Oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const mt=w.isCompressedTexture||w.image[0].isCompressedTexture,Ae=w.image[0]&&w.image[0].isDataTexture,Xe=[];for(let ue=0;ue<6;ue++)!mt&&!Ae?Xe[ue]=A(w.image[ue],!0,l.maxCubemapSize):Xe[ue]=Ae?w.image[ue].image:w.image[ue],Xe[ue]=pt(w,Xe[ue]);const it=Xe[0],st=c.convert(w.format,w.colorSpace),je=c.convert(w.type),dt=P(w.internalFormat,st,je,w.colorSpace),Ke=w.isVideoTexture!==!0,Et=_e.__version===void 0||be===!0,q=Me.dataReady;let me=Z(w,it);Be(s.TEXTURE_CUBE_MAP,w);let ae;if(mt){Ke&&Et&&n.texStorage2D(s.TEXTURE_CUBE_MAP,me,dt,it.width,it.height);for(let ue=0;ue<6;ue++){ae=Xe[ue].mipmaps;for(let ge=0;ge<ae.length;ge++){const Pe=ae[ge];w.format!==Zi?st!==null?Ke?q&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge,0,0,Pe.width,Pe.height,st,Pe.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge,dt,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?q&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge,0,0,Pe.width,Pe.height,st,je,Pe.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge,dt,Pe.width,Pe.height,0,st,je,Pe.data)}}}else{if(ae=w.mipmaps,Ke&&Et){ae.length>0&&me++;const ue=Qe(Xe[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,me,dt,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(Ae){Ke?q&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Xe[ue].width,Xe[ue].height,st,je,Xe[ue].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,dt,Xe[ue].width,Xe[ue].height,0,st,je,Xe[ue].data);for(let ge=0;ge<ae.length;ge++){const Ye=ae[ge].image[ue].image;Ke?q&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge+1,0,0,Ye.width,Ye.height,st,je,Ye.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge+1,dt,Ye.width,Ye.height,0,st,je,Ye.data)}}else{Ke?q&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,st,je,Xe[ue]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,dt,st,je,Xe[ue]);for(let ge=0;ge<ae.length;ge++){const Pe=ae[ge];Ke?q&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge+1,0,0,st,je,Pe.image[ue]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge+1,dt,st,je,Pe.image[ue])}}}b(w)&&y(s.TEXTURE_CUBE_MAP),_e.__version=Me.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ve(L,w,re,be,Me,_e){const We=c.convert(re.format,re.colorSpace),Oe=c.convert(re.type),Te=P(re.internalFormat,We,Oe,re.colorSpace),mt=a.get(w),Ae=a.get(re);if(Ae.__renderTarget=w,!mt.__hasExternalTextures){const Xe=Math.max(1,w.width>>_e),it=Math.max(1,w.height>>_e);Me===s.TEXTURE_3D||Me===s.TEXTURE_2D_ARRAY?n.texImage3D(Me,_e,Te,Xe,it,w.depth,0,We,Oe,null):n.texImage2D(Me,_e,Te,Xe,it,0,We,Oe,null)}n.bindFramebuffer(s.FRAMEBUFFER,L),nt(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,Me,Ae.__webglTexture,0,ot(w)):(Me===s.TEXTURE_2D||Me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,be,Me,Ae.__webglTexture,_e),n.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(L,w,re){if(s.bindRenderbuffer(s.RENDERBUFFER,L),w.depthBuffer){const be=w.depthTexture,Me=be&&be.isDepthTexture?be.type:null,_e=U(w.stencilBuffer,Me),We=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=ot(w);nt(w)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Oe,_e,w.width,w.height):re?s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,_e,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,_e,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,We,s.RENDERBUFFER,L)}else{const be=w.textures;for(let Me=0;Me<be.length;Me++){const _e=be[Me],We=c.convert(_e.format,_e.colorSpace),Oe=c.convert(_e.type),Te=P(_e.internalFormat,We,Oe,_e.colorSpace),mt=ot(w);re&&nt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,Te,w.width,w.height):nt(w)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,Te,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Te,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const be=a.get(w.depthTexture);be.__renderTarget=w,(!be.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),he(w.depthTexture,0);const Me=be.__webglTexture,_e=ot(w);if(w.depthTexture.format===Yo)nt(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Me,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Me,0);else if(w.depthTexture.format===sl)nt(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Me,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function Ue(L){const w=a.get(L),re=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const be=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),be){const Me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,be.removeEventListener("dispose",Me)};be.addEventListener("dispose",Me),w.__depthDisposeCallback=Me}w.__boundDepthTexture=be}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");De(w.__webglFramebuffer,L)}else if(re){w.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(n.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[be]),w.__webglDepthbuffer[be]===void 0)w.__webglDepthbuffer[be]=s.createRenderbuffer(),pe(w.__webglDepthbuffer[be],L,!1);else{const Me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer[be];s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,_e)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),pe(w.__webglDepthbuffer,L,!1);else{const be=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,Me)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function He(L,w,re){const be=a.get(L);w!==void 0&&ve(be.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),re!==void 0&&Ue(L)}function Ce(L){const w=L.texture,re=a.get(L),be=a.get(w);L.addEventListener("dispose",B);const Me=L.textures,_e=L.isWebGLCubeRenderTarget===!0,We=Me.length>1;if(We||(be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture()),be.__version=w.version,d.memory.textures++),_e){re.__webglFramebuffer=[];for(let Oe=0;Oe<6;Oe++)if(w.mipmaps&&w.mipmaps.length>0){re.__webglFramebuffer[Oe]=[];for(let Te=0;Te<w.mipmaps.length;Te++)re.__webglFramebuffer[Oe][Te]=s.createFramebuffer()}else re.__webglFramebuffer[Oe]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){re.__webglFramebuffer=[];for(let Oe=0;Oe<w.mipmaps.length;Oe++)re.__webglFramebuffer[Oe]=s.createFramebuffer()}else re.__webglFramebuffer=s.createFramebuffer();if(We)for(let Oe=0,Te=Me.length;Oe<Te;Oe++){const mt=a.get(Me[Oe]);mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture(),d.memory.textures++)}if(L.samples>0&&nt(L)===!1){re.__webglMultisampledFramebuffer=s.createFramebuffer(),re.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Oe=0;Oe<Me.length;Oe++){const Te=Me[Oe];re.__webglColorRenderbuffer[Oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,re.__webglColorRenderbuffer[Oe]);const mt=c.convert(Te.format,Te.colorSpace),Ae=c.convert(Te.type),Xe=P(Te.internalFormat,mt,Ae,Te.colorSpace,L.isXRRenderTarget===!0),it=ot(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,Xe,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,re.__webglColorRenderbuffer[Oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(re.__webglDepthRenderbuffer=s.createRenderbuffer(),pe(re.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_e){n.bindTexture(s.TEXTURE_CUBE_MAP,be.__webglTexture),Be(s.TEXTURE_CUBE_MAP,w);for(let Oe=0;Oe<6;Oe++)if(w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)ve(re.__webglFramebuffer[Oe][Te],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Te);else ve(re.__webglFramebuffer[Oe],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0);b(w)&&y(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(We){for(let Oe=0,Te=Me.length;Oe<Te;Oe++){const mt=Me[Oe],Ae=a.get(mt);n.bindTexture(s.TEXTURE_2D,Ae.__webglTexture),Be(s.TEXTURE_2D,mt),ve(re.__webglFramebuffer,L,mt,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,0),b(mt)&&y(s.TEXTURE_2D)}n.unbindTexture()}else{let Oe=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Oe=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Oe,be.__webglTexture),Be(Oe,w),w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)ve(re.__webglFramebuffer[Te],L,w,s.COLOR_ATTACHMENT0,Oe,Te);else ve(re.__webglFramebuffer,L,w,s.COLOR_ATTACHMENT0,Oe,0);b(w)&&y(Oe),n.unbindTexture()}L.depthBuffer&&Ue(L)}function Le(L){const w=L.textures;for(let re=0,be=w.length;re<be;re++){const Me=w[re];if(b(Me)){const _e=I(L),We=a.get(Me).__webglTexture;n.bindTexture(_e,We),y(_e),n.unbindTexture()}}}const St=[],J=[];function Jt(L){if(L.samples>0){if(nt(L)===!1){const w=L.textures,re=L.width,be=L.height;let Me=s.COLOR_BUFFER_BIT;const _e=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,We=a.get(L),Oe=w.length>1;if(Oe)for(let Te=0;Te<w.length;Te++)n.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Te=0;Te<w.length;Te++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Me|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Me|=s.STENCIL_BUFFER_BIT)),Oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,We.__webglColorRenderbuffer[Te]);const mt=a.get(w[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,mt,0)}s.blitFramebuffer(0,0,re,be,0,0,re,be,Me,s.NEAREST),p===!0&&(St.length=0,J.length=0,St.push(s.COLOR_ATTACHMENT0+Te),L.depthBuffer&&L.resolveDepthBuffer===!1&&(St.push(_e),J.push(_e),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,J)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,St))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Oe)for(let Te=0;Te<w.length;Te++){n.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,We.__webglColorRenderbuffer[Te]);const mt=a.get(w[Te]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,mt,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const w=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ot(L){return Math.min(l.maxSamples,L.samples)}function nt(L){const w=a.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ie(L){const w=d.render.frame;g.get(L)!==w&&(g.set(L,w),L.update())}function pt(L,w){const re=L.colorSpace,be=L.format,Me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||re!==ul&&re!==Os&&(Pt.getTransfer(re)===qt?(be!==Zi||Me!==Ya)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),w}function Qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=oe,this.resetTextureUnits=fe,this.setTexture2D=he,this.setTexture2DArray=K,this.setTexture3D=k,this.setTextureCube=H,this.rebindTextures=He,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=nt}function JN(s,e){function n(a,l=Os){let c;const d=Pt.getTransfer(l);if(a===Ya)return s.UNSIGNED_BYTE;if(a===zg)return s.UNSIGNED_SHORT_4_4_4_4;if(a===Bg)return s.UNSIGNED_SHORT_5_5_5_1;if(a===NS)return s.UNSIGNED_INT_5_9_9_9_REV;if(a===CS)return s.BYTE;if(a===RS)return s.SHORT;if(a===bc)return s.UNSIGNED_SHORT;if(a===Pg)return s.INT;if(a===Nr)return s.UNSIGNED_INT;if(a===ka)return s.FLOAT;if(a===wc)return s.HALF_FLOAT;if(a===DS)return s.ALPHA;if(a===US)return s.RGB;if(a===Zi)return s.RGBA;if(a===LS)return s.LUMINANCE;if(a===OS)return s.LUMINANCE_ALPHA;if(a===Yo)return s.DEPTH_COMPONENT;if(a===sl)return s.DEPTH_STENCIL;if(a===IS)return s.RED;if(a===Fg)return s.RED_INTEGER;if(a===PS)return s.RG;if(a===Hg)return s.RG_INTEGER;if(a===kg)return s.RGBA_INTEGER;if(a===Bf||a===Ff||a===Hf||a===kf)if(d===qt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===Bf)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Ff)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Hf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===kf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===Bf)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Ff)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Hf)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===kf)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Wm||a===Ym||a===Zm||a===Km)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===Wm)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Ym)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Zm)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Km)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Qm||a===$m||a===Jm)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(a===Qm||a===$m)return d===qt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===Jm)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===eg||a===tg||a===ng||a===ig||a===ag||a===sg||a===rg||a===og||a===lg||a===cg||a===ug||a===fg||a===dg||a===hg)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(a===eg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===tg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===ng)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===ig)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===ag)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===sg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===rg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===og)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===lg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===cg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===ug)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===fg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===dg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===hg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Vf||a===pg||a===mg)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(a===Vf)return d===qt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===pg)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===mg)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===zS||a===gg||a===_g||a===vg)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(a===Vf)return c.COMPRESSED_RED_RGTC1_EXT;if(a===gg)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===_g)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===vg)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===al?s.UNSIGNED_INT_24_8:s[a]!==void 0?s[a]:null}return{convert:n}}class eD extends Di{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class hc extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tD={type:"move"};class xm{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const a of e.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,a){let l=null,c=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const A of e.hand.values()){const b=n.getJointPose(A,a),y=this._getHandJoint(m,A);b!==null&&(y.matrix.fromArray(b.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=b.radius),y.visible=b!==null}const g=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],v=g.position.distanceTo(_.position),S=.02,M=.005;m.inputState.pinching&&v>S+M?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=S-M&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=n.getPose(e.gripSpace,a),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=n.getPose(e.targetRaySpace,a),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(tD)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const a=new hc;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[n.jointName]=a,e.add(a)}return e.joints[n.jointName]}}const nD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iD=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class aD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,a){if(this.texture===null){const l=new qn,c=e.properties.get(l);c.__webglTexture=n.texture,(n.depthNear!=a.depthNear||n.depthFar!=a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,a=new Gs({vertexShader:nD,fragmentShader:iD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new pa(new cd(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sD extends Pr{constructor(e,n){super();const a=this;let l=null,c=1,d=null,h="local-floor",p=1,m=null,g=null,_=null,v=null,S=null,M=null;const A=new aD,b=n.getContextAttributes();let y=null,I=null;const P=[],U=[],Z=new ct;let F=null;const B=new Di;B.viewport=new sn;const W=new Di;W.viewport=new sn;const D=[B,W],N=new eD;let G=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let Y=P[C];return Y===void 0&&(Y=new xm,P[C]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(C){let Y=P[C];return Y===void 0&&(Y=new xm,P[C]=Y),Y.getGripSpace()},this.getHand=function(C){let Y=P[C];return Y===void 0&&(Y=new xm,P[C]=Y),Y.getHandSpace()};function oe(C){const Y=U.indexOf(C.inputSource);if(Y===-1)return;const ve=P[Y];ve!==void 0&&(ve.update(C.inputSource,C.frame,m||d),ve.dispatchEvent({type:C.type,data:C.inputSource}))}function ce(){l.removeEventListener("select",oe),l.removeEventListener("selectstart",oe),l.removeEventListener("selectend",oe),l.removeEventListener("squeeze",oe),l.removeEventListener("squeezestart",oe),l.removeEventListener("squeezeend",oe),l.removeEventListener("end",ce),l.removeEventListener("inputsourceschange",he);for(let C=0;C<P.length;C++){const Y=U[C];Y!==null&&(U[C]=null,P[C].disconnect(Y))}G=null,fe=null,A.reset(),e.setRenderTarget(y),S=null,v=null,_=null,l=null,I=null,Je.stop(),a.isPresenting=!1,e.setPixelRatio(F),e.setSize(Z.width,Z.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){c=C,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){h=C,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(C){m=C},this.getBaseLayer=function(){return v!==null?v:S},this.getBinding=function(){return _},this.getFrame=function(){return M},this.getSession=function(){return l},this.setSession=async function(C){if(l=C,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",oe),l.addEventListener("selectstart",oe),l.addEventListener("selectend",oe),l.addEventListener("squeeze",oe),l.addEventListener("squeezestart",oe),l.addEventListener("squeezeend",oe),l.addEventListener("end",ce),l.addEventListener("inputsourceschange",he),b.xrCompatible!==!0&&await n.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(Z),l.renderState.layers===void 0){const Y={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,n,Y),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),I=new Dr(S.framebufferWidth,S.framebufferHeight,{format:Zi,type:Ya,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil})}else{let Y=null,ve=null,pe=null;b.depth&&(pe=b.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Y=b.stencil?sl:Yo,ve=b.stencil?al:Nr);const De={colorFormat:n.RGBA8,depthFormat:pe,scaleFactor:c};_=new XRWebGLBinding(l,n),v=_.createProjectionLayer(De),l.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),I=new Dr(v.textureWidth,v.textureHeight,{format:Zi,type:Ya,depthTexture:new JS(v.textureWidth,v.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await l.requestReferenceSpace(h),Je.setContext(l),Je.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function he(C){for(let Y=0;Y<C.removed.length;Y++){const ve=C.removed[Y],pe=U.indexOf(ve);pe>=0&&(U[pe]=null,P[pe].disconnect(ve))}for(let Y=0;Y<C.added.length;Y++){const ve=C.added[Y];let pe=U.indexOf(ve);if(pe===-1){for(let Ue=0;Ue<P.length;Ue++)if(Ue>=U.length){U.push(ve),pe=Ue;break}else if(U[Ue]===null){U[Ue]=ve,pe=Ue;break}if(pe===-1)break}const De=P[pe];De&&De.connect(ve)}}const K=new ne,k=new ne;function H(C,Y,ve){K.setFromMatrixPosition(Y.matrixWorld),k.setFromMatrixPosition(ve.matrixWorld);const pe=K.distanceTo(k),De=Y.projectionMatrix.elements,Ue=ve.projectionMatrix.elements,He=De[14]/(De[10]-1),Ce=De[14]/(De[10]+1),Le=(De[9]+1)/De[5],St=(De[9]-1)/De[5],J=(De[8]-1)/De[0],Jt=(Ue[8]+1)/Ue[0],ot=He*J,nt=He*Jt,Ie=pe/(-J+Jt),pt=Ie*-J;if(Y.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(pt),C.translateZ(Ie),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),De[10]===-1)C.projectionMatrix.copy(Y.projectionMatrix),C.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const Qe=He+Ie,L=Ce+Ie,w=ot-pt,re=nt+(pe-pt),be=Le*Ce/L*Qe,Me=St*Ce/L*Qe;C.projectionMatrix.makePerspective(w,re,be,Me,Qe,L),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function de(C,Y){Y===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(Y.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(l===null)return;let Y=C.near,ve=C.far;A.texture!==null&&(A.depthNear>0&&(Y=A.depthNear),A.depthFar>0&&(ve=A.depthFar)),N.near=W.near=B.near=Y,N.far=W.far=B.far=ve,(G!==N.near||fe!==N.far)&&(l.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,fe=N.far),B.layers.mask=C.layers.mask|2,W.layers.mask=C.layers.mask|4,N.layers.mask=B.layers.mask|W.layers.mask;const pe=C.parent,De=N.cameras;de(N,pe);for(let Ue=0;Ue<De.length;Ue++)de(De[Ue],pe);De.length===2?H(N,B,W):N.projectionMatrix.copy(B.projectionMatrix),Se(C,N,pe)};function Se(C,Y,ve){ve===null?C.matrix.copy(Y.matrixWorld):(C.matrix.copy(ve.matrixWorld),C.matrix.invert(),C.matrix.multiply(Y.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(Y.projectionMatrix),C.projectionMatrixInverse.copy(Y.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Sc*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(v===null&&S===null))return p},this.setFoveation=function(C){p=C,v!==null&&(v.fixedFoveation=C),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=C)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(N)};let Ne=null;function Be(C,Y){if(g=Y.getViewerPose(m||d),M=Y,g!==null){const ve=g.views;S!==null&&(e.setRenderTargetFramebuffer(I,S.framebuffer),e.setRenderTarget(I));let pe=!1;ve.length!==N.cameras.length&&(N.cameras.length=0,pe=!0);for(let Ue=0;Ue<ve.length;Ue++){const He=ve[Ue];let Ce=null;if(S!==null)Ce=S.getViewport(He);else{const St=_.getViewSubImage(v,He);Ce=St.viewport,Ue===0&&(e.setRenderTargetTextures(I,St.colorTexture,v.ignoreDepthValues?void 0:St.depthStencilTexture),e.setRenderTarget(I))}let Le=D[Ue];Le===void 0&&(Le=new Di,Le.layers.enable(Ue),Le.viewport=new sn,D[Ue]=Le),Le.matrix.fromArray(He.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(He.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Ue===0&&(N.matrix.copy(Le.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),pe===!0&&N.cameras.push(Le)}const De=l.enabledFeatures;if(De&&De.includes("depth-sensing")){const Ue=_.getDepthInformation(ve[0]);Ue&&Ue.isValid&&Ue.texture&&A.init(e,Ue,l.renderState)}}for(let ve=0;ve<P.length;ve++){const pe=U[ve],De=P[ve];pe!==null&&De!==void 0&&De.update(pe,Y,m||d)}Ne&&Ne(C,Y),Y.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:Y}),M=null}const Je=new QS;Je.setAnimationLoop(Be),this.setAnimationLoop=function(C){Ne=C},this.dispose=function(){}}}const Sr=new ga,rD=new $t;function oD(s,e){function n(b,y){b.matrixAutoUpdate===!0&&b.updateMatrix(),y.value.copy(b.matrix)}function a(b,y){y.color.getRGB(b.fogColor.value,YS(s)),y.isFog?(b.fogNear.value=y.near,b.fogFar.value=y.far):y.isFogExp2&&(b.fogDensity.value=y.density)}function l(b,y,I,P,U){y.isMeshBasicMaterial||y.isMeshLambertMaterial?c(b,y):y.isMeshToonMaterial?(c(b,y),_(b,y)):y.isMeshPhongMaterial?(c(b,y),g(b,y)):y.isMeshStandardMaterial?(c(b,y),v(b,y),y.isMeshPhysicalMaterial&&S(b,y,U)):y.isMeshMatcapMaterial?(c(b,y),M(b,y)):y.isMeshDepthMaterial?c(b,y):y.isMeshDistanceMaterial?(c(b,y),A(b,y)):y.isMeshNormalMaterial?c(b,y):y.isLineBasicMaterial?(d(b,y),y.isLineDashedMaterial&&h(b,y)):y.isPointsMaterial?p(b,y,I,P):y.isSpriteMaterial?m(b,y):y.isShadowMaterial?(b.color.value.copy(y.color),b.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(b,y){b.opacity.value=y.opacity,y.color&&b.diffuse.value.copy(y.color),y.emissive&&b.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(b.map.value=y.map,n(y.map,b.mapTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,n(y.alphaMap,b.alphaMapTransform)),y.bumpMap&&(b.bumpMap.value=y.bumpMap,n(y.bumpMap,b.bumpMapTransform),b.bumpScale.value=y.bumpScale,y.side===ti&&(b.bumpScale.value*=-1)),y.normalMap&&(b.normalMap.value=y.normalMap,n(y.normalMap,b.normalMapTransform),b.normalScale.value.copy(y.normalScale),y.side===ti&&b.normalScale.value.negate()),y.displacementMap&&(b.displacementMap.value=y.displacementMap,n(y.displacementMap,b.displacementMapTransform),b.displacementScale.value=y.displacementScale,b.displacementBias.value=y.displacementBias),y.emissiveMap&&(b.emissiveMap.value=y.emissiveMap,n(y.emissiveMap,b.emissiveMapTransform)),y.specularMap&&(b.specularMap.value=y.specularMap,n(y.specularMap,b.specularMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest);const I=e.get(y),P=I.envMap,U=I.envMapRotation;P&&(b.envMap.value=P,Sr.copy(U),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),b.envMapRotation.value.setFromMatrix4(rD.makeRotationFromEuler(Sr)),b.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=y.reflectivity,b.ior.value=y.ior,b.refractionRatio.value=y.refractionRatio),y.lightMap&&(b.lightMap.value=y.lightMap,b.lightMapIntensity.value=y.lightMapIntensity,n(y.lightMap,b.lightMapTransform)),y.aoMap&&(b.aoMap.value=y.aoMap,b.aoMapIntensity.value=y.aoMapIntensity,n(y.aoMap,b.aoMapTransform))}function d(b,y){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,y.map&&(b.map.value=y.map,n(y.map,b.mapTransform))}function h(b,y){b.dashSize.value=y.dashSize,b.totalSize.value=y.dashSize+y.gapSize,b.scale.value=y.scale}function p(b,y,I,P){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,b.size.value=y.size*I,b.scale.value=P*.5,y.map&&(b.map.value=y.map,n(y.map,b.uvTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,n(y.alphaMap,b.alphaMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest)}function m(b,y){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,b.rotation.value=y.rotation,y.map&&(b.map.value=y.map,n(y.map,b.mapTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,n(y.alphaMap,b.alphaMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest)}function g(b,y){b.specular.value.copy(y.specular),b.shininess.value=Math.max(y.shininess,1e-4)}function _(b,y){y.gradientMap&&(b.gradientMap.value=y.gradientMap)}function v(b,y){b.metalness.value=y.metalness,y.metalnessMap&&(b.metalnessMap.value=y.metalnessMap,n(y.metalnessMap,b.metalnessMapTransform)),b.roughness.value=y.roughness,y.roughnessMap&&(b.roughnessMap.value=y.roughnessMap,n(y.roughnessMap,b.roughnessMapTransform)),y.envMap&&(b.envMapIntensity.value=y.envMapIntensity)}function S(b,y,I){b.ior.value=y.ior,y.sheen>0&&(b.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),b.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(b.sheenColorMap.value=y.sheenColorMap,n(y.sheenColorMap,b.sheenColorMapTransform)),y.sheenRoughnessMap&&(b.sheenRoughnessMap.value=y.sheenRoughnessMap,n(y.sheenRoughnessMap,b.sheenRoughnessMapTransform))),y.clearcoat>0&&(b.clearcoat.value=y.clearcoat,b.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(b.clearcoatMap.value=y.clearcoatMap,n(y.clearcoatMap,b.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,n(y.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(b.clearcoatNormalMap.value=y.clearcoatNormalMap,n(y.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ti&&b.clearcoatNormalScale.value.negate())),y.dispersion>0&&(b.dispersion.value=y.dispersion),y.iridescence>0&&(b.iridescence.value=y.iridescence,b.iridescenceIOR.value=y.iridescenceIOR,b.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(b.iridescenceMap.value=y.iridescenceMap,n(y.iridescenceMap,b.iridescenceMapTransform)),y.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=y.iridescenceThicknessMap,n(y.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),y.transmission>0&&(b.transmission.value=y.transmission,b.transmissionSamplerMap.value=I.texture,b.transmissionSamplerSize.value.set(I.width,I.height),y.transmissionMap&&(b.transmissionMap.value=y.transmissionMap,n(y.transmissionMap,b.transmissionMapTransform)),b.thickness.value=y.thickness,y.thicknessMap&&(b.thicknessMap.value=y.thicknessMap,n(y.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=y.attenuationDistance,b.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(b.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(b.anisotropyMap.value=y.anisotropyMap,n(y.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=y.specularIntensity,b.specularColor.value.copy(y.specularColor),y.specularColorMap&&(b.specularColorMap.value=y.specularColorMap,n(y.specularColorMap,b.specularColorMapTransform)),y.specularIntensityMap&&(b.specularIntensityMap.value=y.specularIntensityMap,n(y.specularIntensityMap,b.specularIntensityMapTransform))}function M(b,y){y.matcap&&(b.matcap.value=y.matcap)}function A(b,y){const I=e.get(y).light;b.referencePosition.value.setFromMatrixPosition(I.matrixWorld),b.nearDistance.value=I.shadow.camera.near,b.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:l}}function lD(s,e,n,a){let l={},c={},d=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(I,P){const U=P.program;a.uniformBlockBinding(I,U)}function m(I,P){let U=l[I.id];U===void 0&&(M(I),U=g(I),l[I.id]=U,I.addEventListener("dispose",b));const Z=P.program;a.updateUBOMapping(I,Z);const F=e.render.frame;c[I.id]!==F&&(v(I),c[I.id]=F)}function g(I){const P=_();I.__bindingPointIndex=P;const U=s.createBuffer(),Z=I.__size,F=I.usage;return s.bindBuffer(s.UNIFORM_BUFFER,U),s.bufferData(s.UNIFORM_BUFFER,Z,F),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,P,U),U}function _(){for(let I=0;I<h;I++)if(d.indexOf(I)===-1)return d.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(I){const P=l[I.id],U=I.uniforms,Z=I.__cache;s.bindBuffer(s.UNIFORM_BUFFER,P);for(let F=0,B=U.length;F<B;F++){const W=Array.isArray(U[F])?U[F]:[U[F]];for(let D=0,N=W.length;D<N;D++){const G=W[D];if(S(G,F,D,Z)===!0){const fe=G.__offset,oe=Array.isArray(G.value)?G.value:[G.value];let ce=0;for(let he=0;he<oe.length;he++){const K=oe[he],k=A(K);typeof K=="number"||typeof K=="boolean"?(G.__data[0]=K,s.bufferSubData(s.UNIFORM_BUFFER,fe+ce,G.__data)):K.isMatrix3?(G.__data[0]=K.elements[0],G.__data[1]=K.elements[1],G.__data[2]=K.elements[2],G.__data[3]=0,G.__data[4]=K.elements[3],G.__data[5]=K.elements[4],G.__data[6]=K.elements[5],G.__data[7]=0,G.__data[8]=K.elements[6],G.__data[9]=K.elements[7],G.__data[10]=K.elements[8],G.__data[11]=0):(K.toArray(G.__data,ce),ce+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,fe,G.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(I,P,U,Z){const F=I.value,B=P+"_"+U;if(Z[B]===void 0)return typeof F=="number"||typeof F=="boolean"?Z[B]=F:Z[B]=F.clone(),!0;{const W=Z[B];if(typeof F=="number"||typeof F=="boolean"){if(W!==F)return Z[B]=F,!0}else if(W.equals(F)===!1)return W.copy(F),!0}return!1}function M(I){const P=I.uniforms;let U=0;const Z=16;for(let B=0,W=P.length;B<W;B++){const D=Array.isArray(P[B])?P[B]:[P[B]];for(let N=0,G=D.length;N<G;N++){const fe=D[N],oe=Array.isArray(fe.value)?fe.value:[fe.value];for(let ce=0,he=oe.length;ce<he;ce++){const K=oe[ce],k=A(K),H=U%Z,de=H%k.boundary,Se=H+de;U+=de,Se!==0&&Z-Se<k.storage&&(U+=Z-Se),fe.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),fe.__offset=U,U+=k.storage}}}const F=U%Z;return F>0&&(U+=Z-F),I.__size=U,I.__cache={},this}function A(I){const P={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(P.boundary=4,P.storage=4):I.isVector2?(P.boundary=8,P.storage=8):I.isVector3||I.isColor?(P.boundary=16,P.storage=12):I.isVector4?(P.boundary=16,P.storage=16):I.isMatrix3?(P.boundary=48,P.storage=48):I.isMatrix4?(P.boundary=64,P.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),P}function b(I){const P=I.target;P.removeEventListener("dispose",b);const U=d.indexOf(P.__bindingPointIndex);d.splice(U,1),s.deleteBuffer(l[P.id]),delete l[P.id],delete c[P.id]}function y(){for(const I in l)s.deleteBuffer(l[I]);d=[],l={},c={}}return{bind:p,update:m,dispose:y}}class cD{constructor(e={}){const{canvas:n=Qw(),context:a=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let S;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=a.getContextAttributes().alpha}else S=d;const M=new Uint32Array(4),A=new Int32Array(4);let b=null,y=null;const I=[],P=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ni,this.toneMapping=Fs,this.toneMappingExposure=1;const U=this;let Z=!1,F=0,B=0,W=null,D=-1,N=null;const G=new sn,fe=new sn;let oe=null;const ce=new Rt(0);let he=0,K=n.width,k=n.height,H=1,de=null,Se=null;const Ne=new sn(0,0,K,k),Be=new sn(0,0,K,k);let Je=!1;const C=new jg;let Y=!1,ve=!1;const pe=new $t,De=new $t,Ue=new ne,He=new sn,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Le=!1;function St(){return W===null?H:1}let J=a;function Jt(R,O){return n.getContext(R,O)}try{const R={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Ig}`),n.addEventListener("webglcontextlost",ue,!1),n.addEventListener("webglcontextrestored",ge,!1),n.addEventListener("webglcontextcreationerror",Pe,!1),J===null){const O="webgl2";if(J=Jt(O,R),J===null)throw Jt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ot,nt,Ie,pt,Qe,L,w,re,be,Me,_e,We,Oe,Te,mt,Ae,Xe,it,st,je,dt,Ke,Et,q;function me(){ot=new p3(J),ot.init(),Ke=new JN(J,ot),nt=new l3(J,ot,e,Ke),Ie=new KN(J,ot),nt.reverseDepthBuffer&&v&&Ie.buffers.depth.setReversed(!0),pt=new _3(J),Qe=new IN,L=new $N(J,ot,Ie,Qe,nt,Ke,pt),w=new u3(U),re=new h3(U),be=new M2(J),Et=new r3(J,be),Me=new m3(J,be,pt,Et),_e=new x3(J,Me,be,pt),st=new v3(J,nt,L),Ae=new c3(Qe),We=new ON(U,w,re,ot,nt,Et,Ae),Oe=new oD(U,Qe),Te=new zN,mt=new GN(ot),it=new s3(U,w,re,Ie,_e,S,p),Xe=new YN(U,_e,nt),q=new lD(J,pt,nt,Ie),je=new o3(J,ot,pt),dt=new g3(J,ot,pt),pt.programs=We.programs,U.capabilities=nt,U.extensions=ot,U.properties=Qe,U.renderLists=Te,U.shadowMap=Xe,U.state=Ie,U.info=pt}me();const ae=new sD(U,J);this.xr=ae,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const R=ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(R){R!==void 0&&(H=R,this.setSize(K,k,!1))},this.getSize=function(R){return R.set(K,k)},this.setSize=function(R,O,X=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=R,k=O,n.width=Math.floor(R*H),n.height=Math.floor(O*H),X===!0&&(n.style.width=R+"px",n.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(K*H,k*H).floor()},this.setDrawingBufferSize=function(R,O,X){K=R,k=O,H=X,n.width=Math.floor(R*X),n.height=Math.floor(O*X),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(G)},this.getViewport=function(R){return R.copy(Ne)},this.setViewport=function(R,O,X,Q){R.isVector4?Ne.set(R.x,R.y,R.z,R.w):Ne.set(R,O,X,Q),Ie.viewport(G.copy(Ne).multiplyScalar(H).round())},this.getScissor=function(R){return R.copy(Be)},this.setScissor=function(R,O,X,Q){R.isVector4?Be.set(R.x,R.y,R.z,R.w):Be.set(R,O,X,Q),Ie.scissor(fe.copy(Be).multiplyScalar(H).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(R){Ie.setScissorTest(Je=R)},this.setOpaqueSort=function(R){de=R},this.setTransparentSort=function(R){Se=R},this.getClearColor=function(R){return R.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(R=!0,O=!0,X=!0){let Q=0;if(R){let V=!1;if(W!==null){const Ee=W.texture.format;V=Ee===kg||Ee===Hg||Ee===Fg}if(V){const Ee=W.texture.type,Re=Ee===Ya||Ee===Nr||Ee===bc||Ee===al||Ee===zg||Ee===Bg,ke=it.getClearColor(),Ve=it.getClearAlpha(),$e=ke.r,qe=ke.g,ze=ke.b;Re?(M[0]=$e,M[1]=qe,M[2]=ze,M[3]=Ve,J.clearBufferuiv(J.COLOR,0,M)):(A[0]=$e,A[1]=qe,A[2]=ze,A[3]=Ve,J.clearBufferiv(J.COLOR,0,A))}else Q|=J.COLOR_BUFFER_BIT}O&&(Q|=J.DEPTH_BUFFER_BIT),X&&(Q|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ue,!1),n.removeEventListener("webglcontextrestored",ge,!1),n.removeEventListener("webglcontextcreationerror",Pe,!1),Te.dispose(),mt.dispose(),Qe.dispose(),w.dispose(),re.dispose(),_e.dispose(),Et.dispose(),q.dispose(),We.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",bn),ae.removeEventListener("sessionend",zr),ni.stop()};function ue(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Z=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),Z=!1;const R=pt.autoReset,O=Xe.enabled,X=Xe.autoUpdate,Q=Xe.needsUpdate,V=Xe.type;me(),pt.autoReset=R,Xe.enabled=O,Xe.autoUpdate=X,Xe.needsUpdate=Q,Xe.type=V}function Pe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ye(R){const O=R.target;O.removeEventListener("dispose",Ye),Nt(O)}function Nt(R){At(R),Qe.remove(R)}function At(R){const O=Qe.get(R).programs;O!==void 0&&(O.forEach(function(X){We.releaseProgram(X)}),R.isShaderMaterial&&We.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,X,Q,V,Ee){O===null&&(O=Ce);const Re=V.isMesh&&V.matrixWorld.determinant()<0,ke=Br(R,O,X,Q,V);Ie.setMaterial(Q,Re);let Ve=X.index,$e=1;if(Q.wireframe===!0){if(Ve=Me.getWireframeAttribute(X),Ve===void 0)return;$e=2}const qe=X.drawRange,ze=X.attributes.position;let rt=qe.start*$e,Dt=(qe.start+qe.count)*$e;Ee!==null&&(rt=Math.max(rt,Ee.start*$e),Dt=Math.min(Dt,(Ee.start+Ee.count)*$e)),Ve!==null?(rt=Math.max(rt,0),Dt=Math.min(Dt,Ve.count)):ze!=null&&(rt=Math.max(rt,0),Dt=Math.min(Dt,ze.count));const Ft=Dt-rt;if(Ft<0||Ft===1/0)return;Et.setup(V,Q,ke,X,Ve);let Sn,It=je;if(Ve!==null&&(Sn=be.get(Ve),It=dt,It.setIndex(Sn)),V.isMesh)Q.wireframe===!0?(Ie.setLineWidth(Q.wireframeLinewidth*St()),It.setMode(J.LINES)):It.setMode(J.TRIANGLES);else if(V.isLine){let tt=Q.linewidth;tt===void 0&&(tt=1),Ie.setLineWidth(tt*St()),V.isLineSegments?It.setMode(J.LINES):V.isLineLoop?It.setMode(J.LINE_LOOP):It.setMode(J.LINE_STRIP)}else V.isPoints?It.setMode(J.POINTS):V.isSprite&&It.setMode(J.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)It.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))It.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const tt=V._multiDrawStarts,Yn=V._multiDrawCounts,Ut=V._multiDrawCount,pn=Ve?be.get(Ve).bytesPerElement:1,ai=Qe.get(Q).currentProgram.getUniforms();for(let mn=0;mn<Ut;mn++)ai.setValue(J,"_gl_DrawID",mn),It.render(tt[mn]/pn,Yn[mn])}else if(V.isInstancedMesh)It.renderInstances(rt,Ft,V.count);else if(X.isInstancedBufferGeometry){const tt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Yn=Math.min(X.instanceCount,tt);It.renderInstances(rt,Ft,Yn)}else It.render(rt,Ft)};function gt(R,O,X){R.transparent===!0&&R.side===Fa&&R.forceSinglePass===!1?(R.side=ti,R.needsUpdate=!0,zi(R,O,X),R.side=Vs,R.needsUpdate=!0,zi(R,O,X),R.side=Fa):zi(R,O,X)}this.compile=function(R,O,X=null){X===null&&(X=R),y=mt.get(X),y.init(O),P.push(y),X.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),R!==X&&R.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),y.setupLights();const Q=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Ee=V.material;if(Ee)if(Array.isArray(Ee))for(let Re=0;Re<Ee.length;Re++){const ke=Ee[Re];gt(ke,X,V),Q.add(ke)}else gt(Ee,X,V),Q.add(Ee)}),P.pop(),y=null,Q},this.compileAsync=function(R,O,X=null){const Q=this.compile(R,O,X);return new Promise(V=>{function Ee(){if(Q.forEach(function(Re){Qe.get(Re).currentProgram.isReady()&&Q.delete(Re)}),Q.size===0){V(R);return}setTimeout(Ee,10)}ot.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Lt=null;function rn(R){Lt&&Lt(R)}function bn(){ni.stop()}function zr(){ni.start()}const ni=new QS;ni.setAnimationLoop(rn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(R){Lt=R,ae.setAnimationLoop(R),R===null?ni.stop():ni.start()},ae.addEventListener("sessionstart",bn),ae.addEventListener("sessionend",zr),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),R.isScene===!0&&R.onBeforeRender(U,R,O,W),y=mt.get(R,P.length),y.init(O),P.push(y),De.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),C.setFromProjectionMatrix(De),ve=this.localClippingEnabled,Y=Ae.init(this.clippingPlanes,ve),b=Te.get(R,I.length),b.init(),I.push(b),ae.enabled===!0&&ae.isPresenting===!0){const Ee=U.xr.getDepthSensingMesh();Ee!==null&&Ys(Ee,O,-1/0,U.sortObjects)}Ys(R,O,0,U.sortObjects),b.finish(),U.sortObjects===!0&&b.sort(de,Se),Le=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Le&&it.addToRenderList(b,R),this.info.render.frame++,Y===!0&&Ae.beginShadows();const X=y.state.shadowsArray;Xe.render(X,R,O),Y===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=b.opaque,V=b.transmissive;if(y.setupLights(),O.isArrayCamera){const Ee=O.cameras;if(V.length>0)for(let Re=0,ke=Ee.length;Re<ke;Re++){const Ve=Ee[Re];Ji(Q,V,R,Ve)}Le&&it.render(R);for(let Re=0,ke=Ee.length;Re<ke;Re++){const Ve=Ee[Re];va(b,R,Ve,Ve.viewport)}}else V.length>0&&Ji(Q,V,R,O),Le&&it.render(R),va(b,R,O);W!==null&&(L.updateMultisampleRenderTarget(W),L.updateRenderTargetMipmap(W)),R.isScene===!0&&R.onAfterRender(U,R,O),Et.resetDefaultState(),D=-1,N=null,P.pop(),P.length>0?(y=P[P.length-1],Y===!0&&Ae.setGlobalState(U.clippingPlanes,y.state.camera)):y=null,I.pop(),I.length>0?b=I[I.length-1]:b=null};function Ys(R,O,X,Q){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||C.intersectsSprite(R)){Q&&He.setFromMatrixPosition(R.matrixWorld).applyMatrix4(De);const Re=_e.update(R),ke=R.material;ke.visible&&b.push(R,Re,ke,X,He.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||C.intersectsObject(R))){const Re=_e.update(R),ke=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),He.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),He.copy(Re.boundingSphere.center)),He.applyMatrix4(R.matrixWorld).applyMatrix4(De)),Array.isArray(ke)){const Ve=Re.groups;for(let $e=0,qe=Ve.length;$e<qe;$e++){const ze=Ve[$e],rt=ke[ze.materialIndex];rt&&rt.visible&&b.push(R,Re,rt,X,He.z,ze)}}else ke.visible&&b.push(R,Re,ke,X,He.z,null)}}const Ee=R.children;for(let Re=0,ke=Ee.length;Re<ke;Re++)Ys(Ee[Re],O,X,Q)}function va(R,O,X,Q){const V=R.opaque,Ee=R.transmissive,Re=R.transparent;y.setupLightsView(X),Y===!0&&Ae.setGlobalState(U.clippingPlanes,X),Q&&Ie.viewport(G.copy(Q)),V.length>0&&Pi(V,O,X),Ee.length>0&&Pi(Ee,O,X),Re.length>0&&Pi(Re,O,X),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Ji(R,O,X,Q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[Q.id]===void 0&&(y.state.transmissionRenderTarget[Q.id]=new Dr(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?wc:Ya,minFilter:Cr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));const Ee=y.state.transmissionRenderTarget[Q.id],Re=Q.viewport||G;Ee.setSize(Re.z,Re.w);const ke=U.getRenderTarget();U.setRenderTarget(Ee),U.getClearColor(ce),he=U.getClearAlpha(),he<1&&U.setClearColor(16777215,.5),U.clear(),Le&&it.render(X);const Ve=U.toneMapping;U.toneMapping=Fs;const $e=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),y.setupLightsView(Q),Y===!0&&Ae.setGlobalState(U.clippingPlanes,Q),Pi(R,X,Q),L.updateMultisampleRenderTarget(Ee),L.updateRenderTargetMipmap(Ee),ot.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let ze=0,rt=O.length;ze<rt;ze++){const Dt=O[ze],Ft=Dt.object,Sn=Dt.geometry,It=Dt.material,tt=Dt.group;if(It.side===Fa&&Ft.layers.test(Q.layers)){const Yn=It.side;It.side=ti,It.needsUpdate=!0,ii(Ft,X,Q,Sn,It,tt),It.side=Yn,It.needsUpdate=!0,qe=!0}}qe===!0&&(L.updateMultisampleRenderTarget(Ee),L.updateRenderTargetMipmap(Ee))}U.setRenderTarget(ke),U.setClearColor(ce,he),$e!==void 0&&(Q.viewport=$e),U.toneMapping=Ve}function Pi(R,O,X){const Q=O.isScene===!0?O.overrideMaterial:null;for(let V=0,Ee=R.length;V<Ee;V++){const Re=R[V],ke=Re.object,Ve=Re.geometry,$e=Q===null?Re.material:Q,qe=Re.group;ke.layers.test(X.layers)&&ii(ke,O,X,Ve,$e,qe)}}function ii(R,O,X,Q,V,Ee){R.onBeforeRender(U,O,X,Q,V,Ee),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(U,O,X,Q,R,Ee),V.transparent===!0&&V.side===Fa&&V.forceSinglePass===!1?(V.side=ti,V.needsUpdate=!0,U.renderBufferDirect(X,O,Q,V,R,Ee),V.side=Vs,V.needsUpdate=!0,U.renderBufferDirect(X,O,Q,V,R,Ee),V.side=Fa):U.renderBufferDirect(X,O,Q,V,R,Ee),R.onAfterRender(U,O,X,Q,V,Ee)}function zi(R,O,X){O.isScene!==!0&&(O=Ce);const Q=Qe.get(R),V=y.state.lights,Ee=y.state.shadowsArray,Re=V.state.version,ke=We.getParameters(R,V.state,Ee,O,X),Ve=We.getProgramCacheKey(ke);let $e=Q.programs;Q.environment=R.isMeshStandardMaterial?O.environment:null,Q.fog=O.fog,Q.envMap=(R.isMeshStandardMaterial?re:w).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,$e===void 0&&(R.addEventListener("dispose",Ye),$e=new Map,Q.programs=$e);let qe=$e.get(Ve);if(qe!==void 0){if(Q.currentProgram===qe&&Q.lightsStateVersion===Re)return Zs(R,ke),qe}else ke.uniforms=We.getUniforms(R),R.onBeforeCompile(ke,U),qe=We.acquireProgram(ke,Ve),$e.set(Ve,qe),Q.uniforms=ke.uniforms;const ze=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=Ae.uniform),Zs(R,ke),Q.needsLights=$a(R),Q.lightsStateVersion=Re,Q.needsLights&&(ze.ambientLightColor.value=V.state.ambient,ze.lightProbe.value=V.state.probe,ze.directionalLights.value=V.state.directional,ze.directionalLightShadows.value=V.state.directionalShadow,ze.spotLights.value=V.state.spot,ze.spotLightShadows.value=V.state.spotShadow,ze.rectAreaLights.value=V.state.rectArea,ze.ltc_1.value=V.state.rectAreaLTC1,ze.ltc_2.value=V.state.rectAreaLTC2,ze.pointLights.value=V.state.point,ze.pointLightShadows.value=V.state.pointShadow,ze.hemisphereLights.value=V.state.hemi,ze.directionalShadowMap.value=V.state.directionalShadowMap,ze.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ze.spotShadowMap.value=V.state.spotShadowMap,ze.spotLightMatrix.value=V.state.spotLightMatrix,ze.spotLightMap.value=V.state.spotLightMap,ze.pointShadowMap.value=V.state.pointShadowMap,ze.pointShadowMatrix.value=V.state.pointShadowMatrix),Q.currentProgram=qe,Q.uniformsList=null,qe}function ea(R){if(R.uniformsList===null){const O=R.currentProgram.getUniforms();R.uniformsList=Gf.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Zs(R,O){const X=Qe.get(R);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Br(R,O,X,Q,V){O.isScene!==!0&&(O=Ce),L.resetTextureUnits();const Ee=O.fog,Re=Q.isMeshStandardMaterial?O.environment:null,ke=W===null?U.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ul,Ve=(Q.isMeshStandardMaterial?re:w).get(Q.envMap||Re),$e=Q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qe=!!X.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ze=!!X.morphAttributes.position,rt=!!X.morphAttributes.normal,Dt=!!X.morphAttributes.color;let Ft=Fs;Q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ft=U.toneMapping);const Sn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,It=Sn!==void 0?Sn.length:0,tt=Qe.get(Q),Yn=y.state.lights;if(Y===!0&&(ve===!0||R!==N)){const Bn=R===N&&Q.id===D;Ae.setState(Q,R,Bn)}let Ut=!1;Q.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Yn.state.version||tt.outputColorSpace!==ke||V.isBatchedMesh&&tt.batching===!1||!V.isBatchedMesh&&tt.batching===!0||V.isBatchedMesh&&tt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&tt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&tt.instancing===!1||!V.isInstancedMesh&&tt.instancing===!0||V.isSkinnedMesh&&tt.skinning===!1||!V.isSkinnedMesh&&tt.skinning===!0||V.isInstancedMesh&&tt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&tt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&tt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&tt.instancingMorph===!1&&V.morphTexture!==null||tt.envMap!==Ve||Q.fog===!0&&tt.fog!==Ee||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==Ae.numPlanes||tt.numIntersection!==Ae.numIntersection)||tt.vertexAlphas!==$e||tt.vertexTangents!==qe||tt.morphTargets!==ze||tt.morphNormals!==rt||tt.morphColors!==Dt||tt.toneMapping!==Ft||tt.morphTargetsCount!==It)&&(Ut=!0):(Ut=!0,tt.__version=Q.version);let pn=tt.currentProgram;Ut===!0&&(pn=zi(Q,O,V));let ai=!1,mn=!1,xi=!1;const ht=pn.getUniforms(),si=tt.uniforms;if(Ie.useProgram(pn.program)&&(ai=!0,mn=!0,xi=!0),Q.id!==D&&(D=Q.id,mn=!0),ai||N!==R){Ie.buffers.depth.getReversed()?(pe.copy(R.projectionMatrix),Jw(pe),e2(pe),ht.setValue(J,"projectionMatrix",pe)):ht.setValue(J,"projectionMatrix",R.projectionMatrix),ht.setValue(J,"viewMatrix",R.matrixWorldInverse);const Ln=ht.map.cameraPosition;Ln!==void 0&&Ln.setValue(J,Ue.setFromMatrixPosition(R.matrixWorld)),nt.logarithmicDepthBuffer&&ht.setValue(J,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ht.setValue(J,"isOrthographic",R.isOrthographicCamera===!0),N!==R&&(N=R,mn=!0,xi=!0)}if(V.isSkinnedMesh){ht.setOptional(J,V,"bindMatrix"),ht.setOptional(J,V,"bindMatrixInverse");const Bn=V.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),ht.setValue(J,"boneTexture",Bn.boneTexture,L))}V.isBatchedMesh&&(ht.setOptional(J,V,"batchingTexture"),ht.setValue(J,"batchingTexture",V._matricesTexture,L),ht.setOptional(J,V,"batchingIdTexture"),ht.setValue(J,"batchingIdTexture",V._indirectTexture,L),ht.setOptional(J,V,"batchingColorTexture"),V._colorsTexture!==null&&ht.setValue(J,"batchingColorTexture",V._colorsTexture,L));const Ja=X.morphAttributes;if((Ja.position!==void 0||Ja.normal!==void 0||Ja.color!==void 0)&&st.update(V,X,pn),(mn||tt.receiveShadow!==V.receiveShadow)&&(tt.receiveShadow=V.receiveShadow,ht.setValue(J,"receiveShadow",V.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(si.envMap.value=Ve,si.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&O.environment!==null&&(si.envMapIntensity.value=O.environmentIntensity),mn&&(ht.setValue(J,"toneMappingExposure",U.toneMappingExposure),tt.needsLights&&Ks(si,xi),Ee&&Q.fog===!0&&Oe.refreshFogUniforms(si,Ee),Oe.refreshMaterialUniforms(si,Q,H,k,y.state.transmissionRenderTarget[R.id]),Gf.upload(J,ea(tt),si,L)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Gf.upload(J,ea(tt),si,L),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ht.setValue(J,"center",V.center),ht.setValue(J,"modelViewMatrix",V.modelViewMatrix),ht.setValue(J,"normalMatrix",V.normalMatrix),ht.setValue(J,"modelMatrix",V.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Bn=Q.uniformsGroups;for(let Ln=0,Fn=Bn.length;Ln<Fn;Ln++){const Bc=Bn[Ln];q.update(Bc,pn),q.bind(Bc,pn)}}return pn}function Ks(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function $a(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,O,X){Qe.get(R.texture).__webglTexture=O,Qe.get(R.depthTexture).__webglTexture=X;const Q=Qe.get(R);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=X===void 0,Q.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,O){const X=Qe.get(R);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,X=0){W=R,F=O,B=X;let Q=!0,V=null,Ee=!1,Re=!1;if(R){const Ve=Qe.get(R);if(Ve.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(J.FRAMEBUFFER,null),Q=!1;else if(Ve.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Ve.__hasExternalTextures)L.rebindTextures(R,Qe.get(R.texture).__webglTexture,Qe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ze=R.depthTexture;if(Ve.__boundDepthTexture!==ze){if(ze!==null&&Qe.has(ze)&&(R.width!==ze.image.width||R.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const $e=R.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Re=!0);const qe=Qe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qe[O])?V=qe[O][X]:V=qe[O],Ee=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?V=Qe.get(R).__webglMultisampledFramebuffer:Array.isArray(qe)?V=qe[X]:V=qe,G.copy(R.viewport),fe.copy(R.scissor),oe=R.scissorTest}else G.copy(Ne).multiplyScalar(H).floor(),fe.copy(Be).multiplyScalar(H).floor(),oe=Je;if(Ie.bindFramebuffer(J.FRAMEBUFFER,V)&&Q&&Ie.drawBuffers(R,V),Ie.viewport(G),Ie.scissor(fe),Ie.setScissorTest(oe),Ee){const Ve=Qe.get(R.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ve.__webglTexture,X)}else if(Re){const Ve=Qe.get(R.texture),$e=O||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ve.__webglTexture,X||0,$e)}D=-1},this.readRenderTargetPixels=function(R,O,X,Q,V,Ee,Re){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(ke=ke[Re]),ke){Ie.bindFramebuffer(J.FRAMEBUFFER,ke);try{const Ve=R.texture,$e=Ve.format,qe=Ve.type;if(!nt.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-Q&&X>=0&&X<=R.height-V&&J.readPixels(O,X,Q,V,Ke.convert($e),Ke.convert(qe),Ee)}finally{const Ve=W!==null?Qe.get(W).__webglFramebuffer:null;Ie.bindFramebuffer(J.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(R,O,X,Q,V,Ee,Re){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(ke=ke[Re]),ke){const Ve=R.texture,$e=Ve.format,qe=Ve.type;if(!nt.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=R.width-Q&&X>=0&&X<=R.height-V){Ie.bindFramebuffer(J.FRAMEBUFFER,ke);const ze=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,ze),J.bufferData(J.PIXEL_PACK_BUFFER,Ee.byteLength,J.STREAM_READ),J.readPixels(O,X,Q,V,Ke.convert($e),Ke.convert(qe),0);const rt=W!==null?Qe.get(W).__webglFramebuffer:null;Ie.bindFramebuffer(J.FRAMEBUFFER,rt);const Dt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await $w(J,Dt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,ze),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Ee),J.deleteBuffer(ze),J.deleteSync(Dt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,O=null,X=0){R.isTexture!==!0&&(fc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,R=arguments[1]);const Q=Math.pow(2,-X),V=Math.floor(R.image.width*Q),Ee=Math.floor(R.image.height*Q),Re=O!==null?O.x:0,ke=O!==null?O.y:0;L.setTexture2D(R,0),J.copyTexSubImage2D(J.TEXTURE_2D,X,0,0,Re,ke,V,Ee),Ie.unbindTexture()},this.copyTextureToTexture=function(R,O,X=null,Q=null,V=0){R.isTexture!==!0&&(fc("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1],O=arguments[2],V=arguments[3]||0,X=null);let Ee,Re,ke,Ve,$e,qe,ze,rt,Dt;const Ft=R.isCompressedTexture?R.mipmaps[V]:R.image;X!==null?(Ee=X.max.x-X.min.x,Re=X.max.y-X.min.y,ke=X.isBox3?X.max.z-X.min.z:1,Ve=X.min.x,$e=X.min.y,qe=X.isBox3?X.min.z:0):(Ee=Ft.width,Re=Ft.height,ke=Ft.depth||1,Ve=0,$e=0,qe=0),Q!==null?(ze=Q.x,rt=Q.y,Dt=Q.z):(ze=0,rt=0,Dt=0);const Sn=Ke.convert(O.format),It=Ke.convert(O.type);let tt;O.isData3DTexture?(L.setTexture3D(O,0),tt=J.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(L.setTexture2DArray(O,0),tt=J.TEXTURE_2D_ARRAY):(L.setTexture2D(O,0),tt=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,O.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,O.unpackAlignment);const Yn=J.getParameter(J.UNPACK_ROW_LENGTH),Ut=J.getParameter(J.UNPACK_IMAGE_HEIGHT),pn=J.getParameter(J.UNPACK_SKIP_PIXELS),ai=J.getParameter(J.UNPACK_SKIP_ROWS),mn=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,Ft.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ft.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Ve),J.pixelStorei(J.UNPACK_SKIP_ROWS,$e),J.pixelStorei(J.UNPACK_SKIP_IMAGES,qe);const xi=R.isDataArrayTexture||R.isData3DTexture,ht=O.isDataArrayTexture||O.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const si=Qe.get(R),Ja=Qe.get(O),Bn=Qe.get(si.__renderTarget),Ln=Qe.get(Ja.__renderTarget);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,Ln.__webglFramebuffer);for(let Fn=0;Fn<ke;Fn++)xi&&J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Qe.get(R).__webglTexture,V,qe+Fn),R.isDepthTexture?(ht&&J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Qe.get(O).__webglTexture,V,Dt+Fn),J.blitFramebuffer(Ve,$e,Ee,Re,ze,rt,Ee,Re,J.DEPTH_BUFFER_BIT,J.NEAREST)):ht?J.copyTexSubImage3D(tt,V,ze,rt,Dt+Fn,Ve,$e,Ee,Re):J.copyTexSubImage2D(tt,V,ze,rt,Dt+Fn,Ve,$e,Ee,Re);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else ht?R.isDataTexture||R.isData3DTexture?J.texSubImage3D(tt,V,ze,rt,Dt,Ee,Re,ke,Sn,It,Ft.data):O.isCompressedArrayTexture?J.compressedTexSubImage3D(tt,V,ze,rt,Dt,Ee,Re,ke,Sn,Ft.data):J.texSubImage3D(tt,V,ze,rt,Dt,Ee,Re,ke,Sn,It,Ft):R.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,V,ze,rt,Ee,Re,Sn,It,Ft.data):R.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,V,ze,rt,Ft.width,Ft.height,Sn,Ft.data):J.texSubImage2D(J.TEXTURE_2D,V,ze,rt,Ee,Re,Sn,It,Ft);J.pixelStorei(J.UNPACK_ROW_LENGTH,Yn),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ut),J.pixelStorei(J.UNPACK_SKIP_PIXELS,pn),J.pixelStorei(J.UNPACK_SKIP_ROWS,ai),J.pixelStorei(J.UNPACK_SKIP_IMAGES,mn),V===0&&O.generateMipmaps&&J.generateMipmap(tt),Ie.unbindTexture()},this.copyTextureToTexture3D=function(R,O,X=null,Q=null,V=0){return R.isTexture!==!0&&(fc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Q=arguments[1]||null,R=arguments[2],O=arguments[3],V=arguments[4]||0),fc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,O,X,Q,V)},this.initRenderTarget=function(R){Qe.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),Ie.unbindTexture()},this.resetState=function(){F=0,B=0,W=null,Ie.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Va}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Pt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Pt._getUnpackColorSpace()}}class uD extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ga,this.environmentIntensity=1,this.environmentRotation=new ga,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class fD{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=xg,this.updateRanges=[],this.version=0,this.uuid=Xa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,a){e*=this.stride,a*=n.stride;for(let l=0,c=this.stride;l<c;l++)this.array[e+l]=n.array[a+l];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(n,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const jn=new ne;class Kf{constructor(e,n,a,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=a,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,a=this.data.count;n<a;n++)jn.fromBufferAttribute(this,n),jn.applyMatrix4(e),this.setXYZ(n,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let n=0,a=this.count;n<a;n++)jn.fromBufferAttribute(this,n),jn.applyNormalMatrix(e),this.setXYZ(n,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let n=0,a=this.count;n<a;n++)jn.fromBufferAttribute(this,n),jn.transformDirection(e),this.setXYZ(n,jn.x,jn.y,jn.z);return this}getComponent(e,n){let a=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(a=Wi(a,this.array)),a}setComponent(e,n,a){return this.normalized&&(a=jt(a,this.array)),this.data.array[e*this.data.stride+this.offset+n]=a,this}setX(e,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Wi(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Wi(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Wi(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Wi(n,this.array)),n}setXY(e,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(n=jt(n,this.array),a=jt(a,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=a,this}setXYZ(e,n,a,l){return e=e*this.data.stride+this.offset,this.normalized&&(n=jt(n,this.array),a=jt(a,this.array),l=jt(l,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=a,this.data.array[e+2]=l,this}setXYZW(e,n,a,l,c){return e=e*this.data.stride+this.offset,this.normalized&&(n=jt(n,this.array),a=jt(a,this.array),l=jt(l,this.array),c=jt(c,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=a,this.data.array[e+2]=l,this.data.array[e+3]=c,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let a=0;a<this.count;a++){const l=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[l+c])}return new Oi(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Kf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let a=0;a<this.count;a++){const l=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class a1 extends js{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Fo;const oc=new ne,Ho=new ne,ko=new ne,Vo=new ct,lc=new ct,s1=new $t,wf=new ne,cc=new ne,Cf=new ne,Tb=new ct,ym=new ct,Ab=new ct;class dD extends vn{constructor(e=new a1){if(super(),this.isSprite=!0,this.type="Sprite",Fo===void 0){Fo=new vi;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),a=new fD(n,5);Fo.setIndex([0,1,2,0,2,3]),Fo.setAttribute("position",new Kf(a,3,0,!1)),Fo.setAttribute("uv",new Kf(a,2,3,!1))}this.geometry=Fo,this.material=e,this.center=new ct(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ho.setFromMatrixScale(this.matrixWorld),s1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ko.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ho.multiplyScalar(-ko.z);const a=this.material.rotation;let l,c;a!==0&&(c=Math.cos(a),l=Math.sin(a));const d=this.center;Rf(wf.set(-.5,-.5,0),ko,d,Ho,l,c),Rf(cc.set(.5,-.5,0),ko,d,Ho,l,c),Rf(Cf.set(.5,.5,0),ko,d,Ho,l,c),Tb.set(0,0),ym.set(1,0),Ab.set(1,1);let h=e.ray.intersectTriangle(wf,cc,Cf,!1,oc);if(h===null&&(Rf(cc.set(-.5,.5,0),ko,d,Ho,l,c),ym.set(0,1),h=e.ray.intersectTriangle(wf,Cf,cc,!1,oc),h===null))return;const p=e.ray.origin.distanceTo(oc);p<e.near||p>e.far||n.push({distance:p,point:oc.clone(),uv:Ui.getInterpolation(oc,wf,cc,Cf,Tb,ym,Ab,new ct),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Rf(s,e,n,a,l,c){Vo.subVectors(s,n).addScalar(.5).multiply(a),l!==void 0?(lc.x=c*Vo.x-l*Vo.y,lc.y=l*Vo.x+c*Vo.y):lc.copy(Vo),s.copy(e),s.x+=lc.x,s.y+=lc.y,s.applyMatrix4(s1)}class r1 extends js{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qf=new ne,$f=new ne,wb=new $t,uc=new Rc,Nf=new Cc,bm=new ne,Cb=new ne;class hD extends vn{constructor(e=new vi,n=new r1){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,a=[0];for(let l=1,c=n.count;l<c;l++)Qf.fromBufferAttribute(n,l-1),$f.fromBufferAttribute(n,l),a[l]=a[l-1],a[l]+=Qf.distanceTo($f);e.setAttribute("lineDistance",new _i(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const a=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,d=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Nf.copy(a.boundingSphere),Nf.applyMatrix4(l),Nf.radius+=c,e.ray.intersectsSphere(Nf)===!1)return;wb.copy(l).invert(),uc.copy(e.ray).applyMatrix4(wb);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=this.isLineSegments?2:1,g=a.index,v=a.attributes.position;if(g!==null){const S=Math.max(0,d.start),M=Math.min(g.count,d.start+d.count);for(let A=S,b=M-1;A<b;A+=m){const y=g.getX(A),I=g.getX(A+1),P=Df(this,e,uc,p,y,I);P&&n.push(P)}if(this.isLineLoop){const A=g.getX(M-1),b=g.getX(S),y=Df(this,e,uc,p,A,b);y&&n.push(y)}}else{const S=Math.max(0,d.start),M=Math.min(v.count,d.start+d.count);for(let A=S,b=M-1;A<b;A+=m){const y=Df(this,e,uc,p,A,A+1);y&&n.push(y)}if(this.isLineLoop){const A=Df(this,e,uc,p,M-1,S);A&&n.push(A)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const l=n[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Df(s,e,n,a,l,c){const d=s.geometry.attributes.position;if(Qf.fromBufferAttribute(d,l),$f.fromBufferAttribute(d,c),n.distanceSqToSegment(Qf,$f,bm,Cb)>a)return;bm.applyMatrix4(s.matrixWorld);const p=e.ray.origin.distanceTo(bm);if(!(p<e.near||p>e.far))return{distance:p,point:Cb.clone().applyMatrix4(s.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:s}}const Rb=new ne,Nb=new ne;class pD extends hD{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,a=[];for(let l=0,c=n.count;l<c;l+=2)Rb.fromBufferAttribute(n,l),Nb.fromBufferAttribute(n,l+1),a[l]=l===0?0:a[l-1],a[l+1]=a[l]+Rb.distanceTo(Nb);e.setAttribute("lineDistance",new _i(a,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class o1 extends js{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Db=new $t,bg=new Rc,Uf=new Cc,Lf=new ne;class mD extends vn{constructor(e=new vi,n=new o1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const a=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,d=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Uf.copy(a.boundingSphere),Uf.applyMatrix4(l),Uf.radius+=c,e.ray.intersectsSphere(Uf)===!1)return;Db.copy(l).invert(),bg.copy(e.ray).applyMatrix4(Db);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=a.index,_=a.attributes.position;if(m!==null){const v=Math.max(0,d.start),S=Math.min(m.count,d.start+d.count);for(let M=v,A=S;M<A;M++){const b=m.getX(M);Lf.fromBufferAttribute(_,b),Ub(Lf,b,p,l,e,n,this)}}else{const v=Math.max(0,d.start),S=Math.min(_.count,d.start+d.count);for(let M=v,A=S;M<A;M++)Lf.fromBufferAttribute(_,M),Ub(Lf,M,p,l,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const l=n[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Ub(s,e,n,a,l,c,d){const h=bg.distanceSqToPoint(s);if(h<n){const p=new ne;bg.closestPointToPoint(s,p),p.applyMatrix4(a);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(h),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:d})}}class gD extends qn{constructor(e,n,a,l,c,d,h,p,m){super(e,n,a,l,c,d,h,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qg extends vi{constructor(e=1,n=32,a=16,l=0,c=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:a,phiStart:l,phiLength:c,thetaStart:d,thetaLength:h},n=Math.max(3,Math.floor(n)),a=Math.max(2,Math.floor(a));const p=Math.min(d+h,Math.PI);let m=0;const g=[],_=new ne,v=new ne,S=[],M=[],A=[],b=[];for(let y=0;y<=a;y++){const I=[],P=y/a;let U=0;y===0&&d===0?U=.5/n:y===a&&p===Math.PI&&(U=-.5/n);for(let Z=0;Z<=n;Z++){const F=Z/n;_.x=-e*Math.cos(l+F*c)*Math.sin(d+P*h),_.y=e*Math.cos(d+P*h),_.z=e*Math.sin(l+F*c)*Math.sin(d+P*h),M.push(_.x,_.y,_.z),v.copy(_).normalize(),A.push(v.x,v.y,v.z),b.push(F+U,1-P),I.push(m++)}g.push(I)}for(let y=0;y<a;y++)for(let I=0;I<n;I++){const P=g[y][I+1],U=g[y][I],Z=g[y+1][I],F=g[y+1][I+1];(y!==0||d>0)&&S.push(P,U,F),(y!==a-1||p<Math.PI)&&S.push(U,Z,F)}this.setIndex(S),this.setAttribute("position",new _i(M,3)),this.setAttribute("normal",new _i(A,3)),this.setAttribute("uv",new _i(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qg(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _D extends js{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=BS,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ga,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class l1 extends vn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const Sm=new $t,Lb=new ne,Ob=new ne;class vD{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jg,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,a=this.matrix;Lb.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lb),Ob.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Ob),n.updateMatrixWorld(),Sm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sm),a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(Sm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class xD extends vD{constructor(){super(new $S(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ib extends l1{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new xD}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class yD extends l1{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Pb=new $t;class bD{constructor(e,n,a=0,l=1/0){this.ray=new Rc(e,n),this.near=a,this.far=l,this.camera=null,this.layers=new Gg,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Pb.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pb),this}intersectObject(e,n=!0,a=[]){return Sg(e,this,a,n),a.sort(zb),a}intersectObjects(e,n=!0,a=[]){for(let l=0,c=e.length;l<c;l++)Sg(e[l],this,a,n);return a.sort(zb),a}}function zb(s,e){return s.distance-e.distance}function Sg(s,e,n,a){let l=!0;if(s.layers.test(e.layers)&&s.raycast(e,n)===!1&&(l=!1),l===!0&&a===!0){const c=s.children;for(let d=0,h=c.length;d<h;d++)Sg(c[d],e,n,!0)}}class Bb{constructor(e=1,n=0,a=0){return this.radius=e,this.phi=n,this.theta=a,this}set(e,n,a){return this.radius=e,this.phi=n,this.theta=a,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,a){return this.radius=Math.sqrt(e*e+n*n+a*a),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,a),this.phi=Math.acos(zn(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class SD extends Pr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ig}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ig);const Fb={type:"change"},Wg={type:"start"},c1={type:"end"},Of=new Rc,Hb=new Ls,ED=Math.cos(70*HS.DEG2RAD),_n=new ne,ei=2*Math.PI,Wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Em=1e-6;class MD extends SD{constructor(e,n=null){super(e,n),this.state=Wt.NONE,this.enabled=!0,this.target=new ne,this.cursor=new ne,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qo.ROTATE,MIDDLE:qo.DOLLY,RIGHT:qo.PAN},this.touches={ONE:Go.ROTATE,TWO:Go.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ne,this._lastQuaternion=new Ur,this._lastTargetPosition=new ne,this._quat=new Ur().setFromUnitVectors(e.up,new ne(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bb,this._sphericalDelta=new Bb,this._scale=1,this._panOffset=new ne,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new ne,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=AD.bind(this),this._onPointerDown=TD.bind(this),this._onPointerUp=wD.bind(this),this._onContextMenu=OD.bind(this),this._onMouseWheel=ND.bind(this),this._onKeyDown=DD.bind(this),this._onTouchStart=UD.bind(this),this._onTouchMove=LD.bind(this),this._onMouseDown=CD.bind(this),this._onMouseMove=RD.bind(this),this._interceptControlDown=ID.bind(this),this._interceptControlUp=PD.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Fb),this.update(),this.state=Wt.NONE}update(e=null){const n=this.object.position;_n.copy(n).sub(this.target),_n.applyQuaternion(this._quat),this._spherical.setFromVector3(_n),this.autoRotate&&this.state===Wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let a=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(a)&&isFinite(l)&&(a<-Math.PI?a+=ei:a>Math.PI&&(a-=ei),l<-Math.PI?l+=ei:l>Math.PI&&(l-=ei),a<=l?this._spherical.theta=Math.max(a,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(a+l)/2?Math.max(a,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const d=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=d!=this._spherical.radius}if(_n.setFromSpherical(this._spherical),_n.applyQuaternion(this._quatInverse),n.copy(this.target).add(_n),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let d=null;if(this.object.isPerspectiveCamera){const h=_n.length();d=this._clampDistance(h*this._scale);const p=h-d;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const h=new ne(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const m=new ne(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(h),this.object.updateMatrixWorld(),d=_n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;d!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(d).add(this.object.position):(Of.origin.copy(this.object.position),Of.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Of.direction))<ED?this.object.lookAt(this.target):(Hb.setFromNormalAndCoplanarPoint(this.object.up,this.target),Of.intersectPlane(Hb,this.target))))}else if(this.object.isOrthographicCamera){const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),d!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>Em||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Em||this._lastTargetPosition.distanceToSquared(this.target)>Em?(this.dispatchEvent(Fb),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ei/60*this.autoRotateSpeed*e:ei/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){_n.setFromMatrixColumn(n,0),_n.multiplyScalar(-e),this._panOffset.add(_n)}_panUp(e,n){this.screenSpacePanning===!0?_n.setFromMatrixColumn(n,1):(_n.setFromMatrixColumn(n,0),_n.crossVectors(this.object.up,_n)),_n.multiplyScalar(e),this._panOffset.add(_n)}_pan(e,n){const a=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;_n.copy(l).sub(this.target);let c=_n.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*c/a.clientHeight,this.object.matrix),this._panUp(2*n*c/a.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/a.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/a.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const a=this.domElement.getBoundingClientRect(),l=e-a.left,c=n-a.top,d=a.width,h=a.height;this._mouse.x=l/d*2-1,this._mouse.y=-(c/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/n.clientHeight),this._rotateUp(ei*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(ei*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-ei*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(ei*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-ei*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),a=.5*(e.pageX+n.x),l=.5*(e.pageY+n.y);this._rotateStart.set(a,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),a=.5*(e.pageX+n.x),l=.5*(e.pageY+n.y);this._panStart.set(a,l)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),a=e.pageX-n.x,l=e.pageY-n.y,c=Math.sqrt(a*a+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const a=this._getSecondPointerPosition(e),l=.5*(e.pageX+a.x),c=.5*(e.pageY+a.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/n.clientHeight),this._rotateUp(ei*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),a=.5*(e.pageX+n.x),l=.5*(e.pageY+n.y);this._panEnd.set(a,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),a=e.pageX-n.x,l=e.pageY-n.y,c=Math.sqrt(a*a+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const d=(e.pageX+n.x)*.5,h=(e.pageY+n.y)*.5;this._updateZoomParameters(d,h)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new ct,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,a={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:a.deltaY*=16;break;case 2:a.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(a.deltaY*=10),a}}function TD(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function AD(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function wD(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(c1),this.state=Wt.NONE;break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function CD(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case qo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Wt.DOLLY;break;case qo.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Wt.ROTATE}break;case qo.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Wt.PAN}break;default:this.state=Wt.NONE}this.state!==Wt.NONE&&this.dispatchEvent(Wg)}function RD(s){switch(this.state){case Wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function ND(s){this.enabled===!1||this.enableZoom===!1||this.state!==Wt.NONE||(s.preventDefault(),this.dispatchEvent(Wg),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(c1))}function DD(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function UD(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Go.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Wt.TOUCH_ROTATE;break;case Go.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Wt.TOUCH_PAN;break;default:this.state=Wt.NONE}break;case 2:switch(this.touches.TWO){case Go.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Wt.TOUCH_DOLLY_PAN;break;case Go.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Wt.TOUCH_DOLLY_ROTATE;break;default:this.state=Wt.NONE}break;default:this.state=Wt.NONE}this.state!==Wt.NONE&&this.dispatchEvent(Wg)}function LD(s){switch(this._trackPointer(s),this.state){case Wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Wt.NONE}}function OD(s){this.enabled!==!1&&s.preventDefault()}function ID(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function PD(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function zD({clusters:s=[],isolatedClusterId:e,onToggleCluster:n}){return s.length?E.jsx("div",{"aria-label":"Topic cluster legend",className:"flex flex-wrap items-center gap-1.5 max-w-[min(460px,calc(100vw-32px))]",children:s.map(a=>{const l=Xo(a.id),c=e===a.id;return E.jsxs("button",{type:"button",onClick:()=>n(a.id),"aria-pressed":c,style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`map-glass min-h-[38px] px-3 py-1.5 rounded-full border text-[12px] font-medium flex items-center gap-2 shadow-warm hover:-translate-y-0.5 active:scale-[0.96] transition-all duration-250 cursor-pointer ${c?"border-[#d6b88d] bg-[#d6b88d] text-[#161719]":"border-[#2f3137] text-[#f2ece1] hover:border-[#d6b88d]"}`,children:[E.jsx("span",{className:"w-2.5 h-2.5 rounded-full shrink-0",style:{backgroundColor:c?"#161719":l,boxShadow:c?"none":`0 0 8px ${l}66`},"aria-hidden":"true"}),E.jsx("span",{className:"truncate max-w-[150px]",children:a.label}),E.jsx("span",{className:`text-[11px] ${c?"text-[#161719]/75":"text-[#878073]"}`,children:a.chunk_count})]},a.id)})}):null}function BD({onZoomIn:s,onZoomOut:e,onFit:n,is2DMode:a,onToggle2D:l}){return E.jsxs("div",{"aria-label":"Map zoom and view controls",className:"map-glass border border-[#2f3137] rounded-[22px] shadow-warm p-1.5 flex items-center gap-1",children:[E.jsx("button",{type:"button",onClick:s,"aria-label":"Zoom in",title:"Zoom in",className:"min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#f2ece1] hover:bg-[#27292f] hover:text-[#d6b88d] active:scale-[0.94] transition-all duration-200 cursor-pointer",children:E.jsx(MS,{className:"w-4 h-4"})}),E.jsx("button",{type:"button",onClick:e,"aria-label":"Zoom out",title:"Zoom out",className:"min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#f2ece1] hover:bg-[#27292f] hover:text-[#d6b88d] active:scale-[0.94] transition-all duration-200 cursor-pointer",children:E.jsx(mA,{className:"w-4 h-4"})}),E.jsxs("button",{type:"button",onClick:n,"aria-label":"Fit all nodes",title:"Fit view",className:"min-h-[44px] px-3 rounded-full flex items-center justify-center gap-1.5 text-[12.5px] font-medium text-[#f2ece1] hover:bg-[#27292f] hover:text-[#d6b88d] active:scale-[0.96] transition-all duration-200 cursor-pointer",children:[E.jsx(dA,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:"Fit"})]}),E.jsx("div",{className:"w-px h-6 bg-[#2f3137] mx-0.5","aria-hidden":"true"}),E.jsxs("button",{type:"button",onClick:l,"aria-pressed":a,"aria-label":a?"Switch to 3D graph view":"Switch to accessible 2D list view",title:a?"3D View":"2D List",className:`min-h-[44px] px-3 rounded-full flex items-center gap-1.5 text-[12.5px] font-medium active:scale-[0.96] transition-all duration-200 cursor-pointer ${a?"bg-[#d6b88d] text-[#161719]":"text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1]"}`,children:[E.jsx(lA,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:a?"3D":"2D List"})]})]})}function FD({node:s,detail:e,loading:n,clusterChunkCount:a,onClose:l,onAskAbout:c,onQuizMe:d}){if(we.useEffect(()=>{if(!s)return;const g=_=>{_.key==="Escape"&&l()};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[s,l]),!s)return null;const h=Xo(s.cluster_id),p=s.source_file||"Study Note",m=(e==null?void 0:e.text)||s.text||s.preview||"";return E.jsxs("aside",{"aria-label":"Concept inspector",className:"anim-rise fixed z-30 bottom-[78px] inset-x-3 min-[820px]:absolute min-[820px]:bottom-auto min-[820px]:inset-x-auto min-[820px]:top-4 min-[820px]:right-4 min-[820px]:w-[300px] bg-[#1f2024] border border-[#2f3137] rounded-[22px] shadow-warm-lg p-5 max-h-[60vh] min-[820px]:max-h-[calc(100%-96px)] flex flex-col gap-3.5",children:[E.jsxs("div",{className:"flex items-start justify-between gap-2",children:[E.jsxs("div",{className:"min-w-0",children:[E.jsx("h2",{className:"font-heading text-[18px] font-semibold text-[#f2ece1] leading-snug break-words",children:p}),E.jsxs("p",{className:"text-[12px] text-[#878073] mt-0.5",children:["Page ",s.page??1," · Chunk #",(s.chunk_index??0)+1]})]}),E.jsx("button",{type:"button",onClick:l,"aria-label":"Close inspector",className:"min-h-[44px] min-w-[44px] -mt-2 -mr-2 rounded-full flex items-center justify-center text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1] active:scale-[0.94] transition-all duration-200 cursor-pointer shrink-0",children:E.jsx(rd,{className:"w-4 h-4"})})]}),E.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[E.jsxs("span",{className:"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111214] border border-[#2f3137] text-[#f2ece1] text-[11.5px] font-medium",children:[E.jsx("span",{className:"w-2 h-2 rounded-full",style:{backgroundColor:h},"aria-hidden":"true"}),E.jsx("span",{className:"truncate max-w-[160px]",children:s.cluster_label})]}),E.jsxs("span",{className:"inline-flex items-center px-2.5 py-1 rounded-full bg-[#2e2820] text-[#d6b88d] text-[11.5px] font-medium",children:[a," ",a===1?"chunk":"chunks"]})]}),E.jsx("div",{className:"flex-1 min-h-0 overflow-y-auto pr-1",children:n?E.jsxs("div",{className:"space-y-3 py-1",children:[E.jsx(yc,{size:"sm",label:"Reading passage..."}),E.jsx(gi,{count:3,className:"h-4"})]}):E.jsx("p",{className:"text-[13.5px] text-[#bdb4a4] leading-relaxed whitespace-pre-wrap",children:m})}),E.jsxs("div",{className:"flex items-center gap-2 pt-1",children:[E.jsxs("button",{type:"button",onClick:()=>c(s,m),className:"flex-1 min-h-[44px] px-3.5 py-2 rounded-full bg-[#d6b88d] text-[#161719] text-[12.5px] font-semibold flex items-center justify-center gap-1.5 hover:bg-[#e5cba4] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer",children:[E.jsx(Og,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:"Ask about this"})]}),E.jsxs("button",{type:"button",onClick:()=>d(s.cluster_id),className:"min-h-[44px] px-3.5 py-2 rounded-full bg-[#2e2820] border border-[#d6b88d]/30 text-[#d6b88d] text-[12.5px] font-medium flex items-center justify-center gap-1.5 hover:bg-[#d6b88d]/20 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer",children:[E.jsx(sd,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:"Quiz me"})]})]})]})}function HD(s,e){const n=document.createElement("canvas"),a=n.getContext("2d"),l=2,c='600 20px "Inter", system-ui, sans-serif';a.font=c;const d=20,h=Math.ceil(a.measureText(s).width),p=Math.max(100,h+d*2)*l,m=40*l;n.width=p,n.height=m,a.scale(l,l);const g=p/l,_=m/l;a.fillStyle="rgba(31, 32, 36, 0.92)",a.strokeStyle=e||"#d6b88d",a.lineWidth=2,a.beginPath(),a.roundRect(1.5,1.5,g-3,_-3,18),a.fill(),a.stroke(),a.font=c,a.fillStyle="#f2ece1",a.textAlign="center",a.textBaseline="middle",a.fillText(s,g/2,_/2+1);const v=new gD(n);v.minFilter=Yi;const S=new a1({map:v,transparent:!0,depthWrite:!1,opacity:0}),M=new dD(S),A=.025;return M.scale.set(g*A,_*A,1),M.renderOrder=10,M}function kD({mapData:s,loading:e,error:n,onRetry:a,searchQuery:l,selectedNode:c,selectedDetail:d,detailLoading:h,onSelectNode:p,onCloseInspector:m,onAskAbout:g,onQuizMe:_,onOpenUpload:v}){const S=we.useRef(null),M=we.useRef(null),[A,b]=we.useState(null),[y,I]=we.useState(null),[P,U]=we.useState({x:0,y:0}),[Z,F]=we.useState(!1),[B,W]=we.useState(!1),D=(s==null?void 0:s.nodes)||[],N=(s==null?void 0:s.clusters)||[],G=(s==null?void 0:s.edges)||[],fe=we.useMemo(()=>{const k=new Map;for(const H of N)k.set(H.id,H.chunk_count||1);return k},[N]),oe=we.useMemo(()=>{const k=(l||"").trim().toLowerCase();return k?new Set(D.filter(H=>`${H.source_file} ${H.cluster_label} ${H.text||H.preview||""}`.toLowerCase().includes(k)).map(H=>H.chunk_id)):new Set},[D,l]);we.useEffect(()=>{if(Z||B||D.length===0)return;const k=S.current;if(!k)return;const H=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let de;try{de=new cD({antialias:!0,powerPreference:"high-performance"})}catch{W(!0),F(!0);return}const Se=Math.max(1,k.clientWidth),Ne=Math.max(1,k.clientHeight);de.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),de.setSize(Se,Ne),k.innerHTML="",k.appendChild(de.domElement);const Be=new uD;Be.background=new Rt("#161719");const Je=new Di(50,Se/Ne,.1,400);Je.position.set(0,7,26);const C=new MD(Je,de.domElement);C.enableDamping=!H,C.dampingFactor=.08,C.minDistance=4,C.maxDistance=85,C.autoRotate=!H,C.autoRotateSpeed=.45;const Y=()=>{C.autoRotate=!1};C.addEventListener("start",Y);const ve=new yD(15920353,.9),pe=new Ib(14071949,1.15);pe.position.set(14,24,18);const De=new Ib(7316360,.75);De.position.set(-14,-8,-14),Be.add(ve,pe,De);const Ue=140,He=new Float32Array(Ue*3);for(let me=0;me<Ue;me+=1){const ae=34+me*19%45,ue=me*2.39996,ge=Math.acos(1-2*(me+.5)/Ue);He[me*3]=ae*Math.sin(ge)*Math.cos(ue),He[me*3+1]=ae*Math.cos(ge),He[me*3+2]=ae*Math.sin(ge)*Math.sin(ue)}const Ce=new vi;Ce.setAttribute("position",new Oi(He,3));const Le=new o1({color:14071949,size:.22,transparent:!0,opacity:.28,sizeAttenuation:!0}),St=new mD(Ce,Le);Be.add(St);const J=new hc;Be.add(J);const Jt=new qg(.32,22,22),ot=new Map,nt=[],Ie=new Map,pt=[];D.forEach((me,ae)=>{const ue=Xo(me.cluster_id),ge=new Rt(ue),Pe=fe.get(me.cluster_id)||1,Ye=Math.min(1.55,.88+Math.sqrt(Pe)*.18),Nt=new _D({color:ge,roughness:.42,metalness:.06,transparent:!0,opacity:H?.96:0}),At=new pa(Jt,Nt);At.position.set(me.x,me.y,me.z),At.scale.setScalar(H?Ye:Ye*.6),At.userData={node:me,baseColor:ge,baseScale:Ye,targetScale:Ye,orderIndex:ae},J.add(At),ot.set(me.chunk_id,At),nt.push(At),Ie.set(me.chunk_id,At.position);const gt=`${me.source_file} · p.${me.page??1}`,Lt=HD(gt,ue);Lt.position.set(me.x,me.y+.85*Ye,me.z),Lt.userData={chunkId:me.chunk_id,clusterId:me.cluster_id},J.add(Lt),pt.push(Lt)});let Qe=null,L=0;if(G.length>0){const me=[];for(const ae of G){const ue=Ie.get(ae.source),ge=Ie.get(ae.target);!ue||!ge||me.push(ue.x,ue.y,ue.z,ge.x,ge.y,ge.z)}if(me.length>0){Qe=new vi,Qe.setAttribute("position",new _i(me,3)),L=me.length/3,H||Qe.setDrawRange(0,0);const ae=new r1({color:4606032,transparent:!0,opacity:.58});J.add(new pD(Qe,ae))}}const w=new Lr;nt.forEach(me=>w.expandByPoint(me.position));const re=w.getCenter(new ne),be=w.getSize(new ne),Me=Math.min(46,Math.max(12,be.length()*1.1));C.target.copy(re),Je.position.copy(re).add(new ne(0,Me*.28,Me)),C.update();const _e=new bD,We=new ct;let Oe=null,Te=null;const mt=me=>{Oe={x:me.clientX,y:me.clientY}},Ae=me=>{const ae=de.domElement.getBoundingClientRect();We.x=(me.clientX-ae.left)/ae.width*2-1,We.y=-((me.clientY-ae.top)/ae.height)*2+1,_e.setFromCamera(We,Je);const ue=_e.intersectObjects(nt,!1);if(ue.length>0){const ge=ue[0].object.userData.node;de.domElement.style.cursor="pointer",Te=ge.chunk_id,I(ge),U({x:Math.min(ae.width-230,Math.max(12,me.clientX-ae.left+14)),y:Math.min(ae.height-72,Math.max(12,me.clientY-ae.top+14))})}else de.domElement.style.cursor="grab",Te!==null&&(Te=null,I(null))},Xe=me=>{if(!Oe)return;const ae=Math.hypot(me.clientX-Oe.x,me.clientY-Oe.y);if(Oe=null,ae>5)return;const ue=de.domElement.getBoundingClientRect();We.x=(me.clientX-ue.left)/ue.width*2-1,We.y=-((me.clientY-ue.top)/ue.height)*2+1,_e.setFromCamera(We,Je);const ge=_e.intersectObjects(nt,!1);ge.length>0&&p(ge[0].object.userData.node)};de.domElement.addEventListener("pointerdown",mt),de.domElement.addEventListener("pointermove",Ae),de.domElement.addEventListener("pointerup",Xe);const it=new ResizeObserver(()=>{const me=Math.max(1,k.clientWidth),ae=Math.max(1,k.clientHeight);Je.aspect=me/ae,Je.updateProjectionMatrix(),de.setSize(me,ae)});it.observe(k);const st=performance.now(),je=L>0?450:0;let dt=0,Ke=null,Et=null;M.current={camera:Je,controls:C,nodeMeshes:ot,labelSprites:pt,boxCenter:re,fitDist:Me,hoveredIdRef:()=>Te,flyTo:(me,ae)=>{if(H){C.target.copy(me),ae&&Je.position.copy(ae),C.update();return}Ke=me.clone(),Et=ae?ae.clone():null}};const q=()=>{dt=requestAnimationFrame(q);const me=performance.now()-st;if(H||(St.rotation.y+=45e-5),Ke&&(C.target.lerp(Ke,.09),Et&&Je.position.lerp(Et,.09),C.target.distanceTo(Ke)<.06&&(!Et||Je.position.distanceTo(Et)<.12)&&(Ke=null,Et=null)),!H&&Qe&&L>0){const ge=Math.min(1,me/je),Pe=Math.floor(L/2*ge)*2;Qe.setDrawRange(0,Pe)}const ue=Je.position.distanceTo(C.target)<17;for(const ge of nt){const Pe=me-(je*.65+ge.userData.orderIndex*70),Ye=!H&&ge.userData.isSelected?ge.userData.baseScale*(1.38+Math.sin(me*.004)*.1):ge.userData.targetScale;if(!H&&Pe<320){const Nt=Math.max(0,Math.min(1,Pe/320)),At=1-Math.pow(1-Nt,3),gt=(.6+.4*At)*Ye;ge.scale.setScalar(gt),ge.material.opacity=At*(ge.userData.targetOpacity??.96)}else ge.scale.setScalar(Ye),ge.material.opacity=ge.userData.targetOpacity??.96}for(const ge of pt){const Ye=ge.userData.chunkId===Te||ue;ge.material.opacity=Ye?.95:0,ge.visible=Ye}C.update(),de.render(Be,Je)};return q(),()=>{cancelAnimationFrame(dt),it.disconnect(),C.removeEventListener("start",Y),de.domElement.removeEventListener("pointerdown",mt),de.domElement.removeEventListener("pointermove",Ae),de.domElement.removeEventListener("pointerup",Xe),Jt.dispose(),Ce.dispose(),Le.dispose(),de.dispose(),M.current=null}},[D,G,Z,B,fe]),we.useEffect(()=>{var de,Se;const k=M.current;if(!k)return;const H=!!(l&&l.trim());for(const[Ne,Be]of k.nodeMeshes.entries()){const Je=Be.userData.node,C=(c==null?void 0:c.chunk_id)===Ne;Be.userData.isSelected=C;const Y=oe.has(Ne),ve=A!==null&&Je.cluster_id!==A;C?(Be.userData.targetScale=Be.userData.baseScale*1.45,Be.userData.targetOpacity=1):H?(Be.userData.targetScale=Y?Be.userData.baseScale*1.25:Be.userData.baseScale*.72,Be.userData.targetOpacity=Y?1:.16):ve?(Be.userData.targetScale=Be.userData.baseScale*.76,Be.userData.targetOpacity=.18):(Be.userData.targetScale=Be.userData.baseScale,Be.userData.targetOpacity=.96)}if(c){const Ne=k.nodeMeshes.get(c.chunk_id);if(Ne){const Be=k.camera.position.clone().sub(k.controls.target).normalize(),Je=Ne.position.clone().add(Be.multiplyScalar(11));(de=k.flyTo)==null||de.call(k,Ne.position,Je)}}else if(A!==null){const Ne=new Lr;let Be=0;for(const Je of k.nodeMeshes.values())Je.userData.node.cluster_id===A&&(Ne.expandByPoint(Je.position),Be+=1);if(Be>0){const Je=Ne.getCenter(new ne);(Se=k.flyTo)==null||Se.call(k,Je,null)}}},[l,oe,A,c]);const ce=k=>{var Ne;const H=M.current;if(!H)return;const de=H.camera.position.clone().sub(H.controls.target),Se=HS.clamp(de.length()*k,4,80);de.setLength(Se),(Ne=H.flyTo)==null||Ne.call(H,H.controls.target,H.controls.target.clone().add(de))},he=()=>{var de;const k=M.current;if(!k)return;const H=k.boxCenter.clone().add(new ne(0,k.fitDist*.28,k.fitDist));(de=k.flyTo)==null||de.call(k,k.boxCenter,H)},K=k=>{b(H=>H===k?null:k)};return e?E.jsxs("div",{className:"h-full w-full p-6 flex flex-col items-center justify-center gap-5 bg-[#161719]",children:[E.jsx(yc,{size:"lg",label:"Mapping 3D knowledge graph..."}),E.jsxs("div",{className:"w-full max-w-xl space-y-4",children:[E.jsx(gi,{className:"h-52 w-full rounded-[22px]"}),E.jsxs("div",{className:"flex justify-center gap-2",children:[E.jsx(gi,{className:"h-9 w-32 rounded-full"}),E.jsx(gi,{className:"h-9 w-32 rounded-full"})]})]})]}):n?E.jsx("div",{className:"h-full w-full p-6 flex items-center justify-center",children:E.jsx(el,{icon:E.jsx(Lm,{className:"w-5 h-5"}),title:"Could not load knowledge map",description:n,ctaLabel:"Retry",onCta:a})}):D.length===0?E.jsx("div",{className:"h-full w-full p-6 flex items-center justify-center",children:E.jsx(el,{icon:E.jsx(Lm,{className:"w-5 h-5"}),title:"Your knowledge map is empty",description:"Upload PDFs, Markdown, or text notes to cluster topics and explore semantic connections in 3D space.",ctaLabel:"Upload notes",onCta:v})}):E.jsxs("div",{className:"relative h-full w-full overflow-hidden bg-[#161719]",children:[Z?E.jsxs("div",{className:"h-full w-full overflow-y-auto p-6 pt-20 pb-24 max-w-4xl mx-auto",children:[E.jsx("div",{className:"bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-4 mb-5 shadow-warm",children:E.jsxs("svg",{viewBox:"0 0 600 180",className:"w-full h-[140px]",role:"img","aria-label":"2D topic connection overview",children:[G.slice(0,40).map((k,H)=>{const de=D.findIndex(Y=>Y.chunk_id===k.source),Se=D.findIndex(Y=>Y.chunk_id===k.target);if(de<0||Se<0)return null;const Ne=40+de*79%520,Be=30+de*47%120,Je=40+Se*79%520,C=30+Se*47%120;return E.jsx("line",{x1:Ne,y1:Be,x2:Je,y2:C,stroke:"#2f3137",strokeWidth:"1.5",className:"anim-edge",style:{"--dash-len":260}},`${k.source}-${k.target}-${H}`)}),D.map((k,H)=>{const de=40+H*79%520,Se=30+H*47%120,Ne=l&&!oe.has(k.chunk_id)||A!==null&&k.cluster_id!==A;return E.jsx("circle",{cx:de,cy:Se,r:"6",fill:Xo(k.cluster_id),opacity:Ne?.2:.95,className:"anim-pop cursor-pointer",style:{"--stagger":`${Math.min(H,15)*70}ms`},onClick:()=>p(k)},k.chunk_id)})]})}),E.jsx("div",{role:"list","aria-label":"Knowledge map nodes",className:"grid gap-3 sm:grid-cols-2",children:D.map((k,H)=>{const de=l&&!oe.has(k.chunk_id)||A!==null&&k.cluster_id!==A,Se=Xo(k.cluster_id),Ne=(c==null?void 0:c.chunk_id)===k.chunk_id;return E.jsxs("button",{type:"button",role:"listitem",onClick:()=>p(k),style:{"--stagger":`${Math.min(H,12)*70}ms`},className:`anim-pop card-3d-hover text-left bg-[#1f2024] border rounded-[16px] p-4 shadow-warm cursor-pointer min-h-[44px] ${Ne?"border-[#d6b88d] ring-2 ring-[#d6b88d]/25":"border-[#2f3137] hover:border-[#d6b88d]"} ${de?"opacity-35":"opacity-100"}`,children:[E.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1.5",children:[E.jsxs("span",{className:"inline-flex items-center gap-1.5 text-[12px] font-medium text-[#bdb4a4]",children:[E.jsx("span",{className:"w-2.5 h-2.5 rounded-full",style:{backgroundColor:Se}}),k.cluster_label]}),E.jsxs("span",{className:"text-[11px] text-[#878073]",children:["p.",k.page??1]})]}),E.jsx("div",{className:"font-heading text-[15px] font-semibold text-[#f2ece1] mb-1 truncate",children:k.source_file}),E.jsx("p",{className:"text-[12.5px] text-[#bdb4a4] line-clamp-2",children:k.preview})]},k.chunk_id)})})]}):E.jsx("div",{ref:S,className:"h-full w-full","aria-label":"3D Knowledge Graph Canvas"}),E.jsxs("div",{className:"absolute top-4 left-4 z-10 flex items-center gap-2 flex-wrap",children:[E.jsxs("span",{className:"map-glass border border-[#2f3137] rounded-full px-3.5 py-1.5 text-[12px] font-medium text-[#f2ece1] flex items-center gap-2 shadow-warm",children:[E.jsx("span",{className:"w-2 h-2 rounded-full bg-[#6fa388]","aria-hidden":"true"}),"Ready · ",D.length," ",D.length===1?"node":"nodes"]}),(l==null?void 0:l.trim())&&E.jsxs("span",{className:"map-glass border border-[#2f3137] rounded-full px-3.5 py-1.5 text-[12px] font-medium text-[#d6b88d] shadow-warm",children:[oe.size," ",oe.size===1?"match":"matches"]})]}),y&&!Z&&E.jsxs("div",{role:"tooltip",style:{left:P.x,top:P.y},className:"absolute z-20 pointer-events-none bg-[#f2ece1] text-[#161719] rounded-full px-3.5 py-1.5 text-[12px] font-medium shadow-warm-lg flex items-center gap-2 max-w-[260px]",children:[E.jsx("span",{className:"truncate",children:y.source_file}),E.jsxs("span",{className:"text-[#5c564b] shrink-0",children:["· ",fe.get(y.cluster_id)||1," chunks"]})]}),E.jsx("div",{className:"absolute bottom-4 left-4 z-10",children:E.jsx(zD,{clusters:N,isolatedClusterId:A,onToggleCluster:K})}),E.jsx("div",{className:"absolute bottom-4 right-4 z-10",children:E.jsx(BD,{onZoomIn:()=>ce(.76),onZoomOut:()=>ce(1.3),onFit:he,is2DMode:Z,onToggle2D:()=>F(k=>!k)})}),E.jsx(FD,{node:c,detail:d,loading:h,clusterChunkCount:c?fe.get(c.cluster_id)||1:0,onClose:m,onAskAbout:g,onQuizMe:_})]})}const VD=["A","B","C","D"];function GD({quiz:s,loading:e,error:n,onRetry:a,currentIndex:l,answersMap:c,feedbackMap:d,checking:h,submitting:p,completedAttempt:m,onSelectAnswer:g,onNextQuestion:_,onFinishQuiz:v,onStartNewQuiz:S}){const[M,A]=we.useState("");if(e)return E.jsxs("div",{className:"bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-6 shadow-warm space-y-5",children:[E.jsx(yc,{size:"md",label:"Generating grounded quiz questions..."}),E.jsx(gi,{className:"h-3 w-full rounded-full"}),E.jsx(gi,{className:"h-9 w-4/5"}),E.jsx(gi,{count:4,className:"h-14"})]});if(n)return E.jsx("div",{className:"flex items-center justify-center",children:E.jsx(el,{icon:E.jsx(sd,{className:"w-5 h-5"}),title:"Could not generate quiz",description:n,ctaLabel:"Retry",onCta:a})});if(!s)return E.jsxs("div",{className:"bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-8 shadow-warm text-center",children:[E.jsx("h3",{className:"font-heading text-[22px] font-semibold text-[#f2ece1] mb-2",children:"Ready to practice"}),E.jsx("p",{className:"text-[14px] text-[#bdb4a4]",children:"Select a topic cluster on the left to generate a 5-question quiz grounded in your notes."})]});if(m)return E.jsxs("div",{className:"anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-7 shadow-warm text-center",children:[E.jsx("div",{className:"inline-flex items-center px-3 py-1 rounded-full bg-[#1c2a23] border border-[#6fa388]/30 text-[#6fa388] text-[12px] font-semibold mb-3",children:"Quiz saved"}),E.jsxs("h2",{className:"font-heading text-[32px] font-semibold text-[#f2ece1] mb-1",children:[m.score," of ",m.total," (",m.percentage,"%)"]}),E.jsxs("p",{className:"text-[14px] text-[#bdb4a4] mb-6",children:["Topic: ",m.cluster_label]}),E.jsx("button",{type:"button",onClick:S,className:"min-h-[44px] px-6 py-2.5 rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e5cba4] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer",children:"Practice another round"})]});const b=s.questions||[],y=b[l];if(!y)return null;const I=y.id,P=c[I],U=d[I],Z=!!U,F=Object.keys(d).length,B=Object.values(d).filter(D=>D.is_correct).length,W=l===b.length-1;return E.jsxs("div",{className:"anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-6 shadow-warm flex flex-col gap-5",style:{"--stagger":"120ms"},children:[E.jsxs("div",{className:"space-y-2",children:[E.jsx("div",{className:"grid gap-1.5",style:{gridTemplateColumns:`repeat(${b.length}, minmax(0, 1fr))`},children:b.map((D,N)=>{const G=!!d[D.id],fe=N===l;return E.jsx("div",{className:`h-1.5 rounded-full transition-colors duration-300 ${G?"bg-[#f2ece1]":fe?"bg-[#d6b88d]":"bg-[#111214]"}`},D.id)})}),E.jsx("div",{className:"flex items-center justify-between text-[12.5px] text-[#bdb4a4]",children:E.jsxs("span",{children:["Question ",l+1," of ",b.length," ·"," ",E.jsx("strong",{className:"font-medium text-[#f2ece1]",children:s.cluster_label})]})})]}),E.jsx("h3",{className:"font-heading text-[24px] min-[820px]:text-[26px] font-semibold text-[#f2ece1] leading-[1.3] whitespace-pre-wrap",children:y.question}),y.options&&y.options.length>0?E.jsx("div",{className:"space-y-2.5",children:y.options.map((D,N)=>{const G=VD[N]||String(N+1),fe=P===D,oe=U&&U.correct_answer===D,ce=Z&&fe&&!U.is_correct;let he="border-[#2f3137] bg-[#161719]/60 text-[#f2ece1] hover:border-[#d6b88d] hover:bg-[#27292f] hover:translate-x-[3px] active:scale-[0.985]";return Z&&(oe?he="border-[#6fa388] bg-[#1c2a23] text-[#f2ece1]":ce?he="border-[#d47459] bg-[#301f1b] text-[#f2ece1]":he="border-[#2f3137] bg-[#161719]/40 text-[#878073] opacity-70"),E.jsxs("button",{type:"button",disabled:Z||h,onClick:()=>g(I,D),style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`w-full text-left min-h-[52px] px-4 py-3 rounded-[16px] border flex items-center justify-between gap-3 transition-all duration-250 ${Z||h?"cursor-default":"cursor-pointer"} ${he}`,children:[E.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[E.jsx("span",{className:`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-semibold shrink-0 ${Z&&oe?"bg-[#6fa388] text-[#161719]":ce?"bg-[#d47459] text-[#161719]":"bg-[#27292f] text-[#bdb4a4]"}`,children:G}),E.jsx("span",{className:"text-[14.5px] leading-snug",children:D})]}),Z&&oe&&E.jsx(SS,{className:"w-4 h-4 text-[#6fa388] shrink-0"}),ce&&E.jsx(rd,{className:"w-4 h-4 text-[#d47459] shrink-0"})]},D)})}):E.jsxs("form",{onSubmit:D=>{D.preventDefault(),M.trim()&&!Z&&g(I,M.trim())},className:"flex gap-2",children:[E.jsx("input",{type:"text",value:Z?P||"":M,onChange:D=>A(D.target.value),disabled:Z||h,placeholder:"Type your answer...",className:"flex-1 min-h-[44px] px-4 rounded-[16px] bg-[#111214] border border-[#2f3137] text-[14.5px] text-[#f2ece1] placeholder-[#878073]"}),!Z&&E.jsx("button",{type:"submit",disabled:!M.trim()||h,className:"min-h-[44px] px-5 rounded-full bg-[#d6b88d] text-[#161719] text-[13px] font-semibold hover:bg-[#e5cba4] active:scale-[0.96] transition-all duration-200 cursor-pointer",children:"Check"})]}),Z&&E.jsxs("div",{className:`anim-rise rounded-[16px] p-4 border text-[13.5px] leading-relaxed ${U.is_correct?"bg-[#1c2a23]/80 border-[#6fa388]/40 text-[#f2ece1]":"bg-[#301f1b]/80 border-[#d47459]/40 text-[#f2ece1]"}`,children:[E.jsx("div",{className:"font-semibold mb-1",children:U.is_correct?"Correct":`Correct answer: ${U.correct_answer}`}),U.explanation&&E.jsx("p",{className:"text-[#bdb4a4]",children:U.explanation}),U.source_ref&&E.jsxs("p",{className:"text-[12px] text-[#878073] mt-1.5",children:["Source: ",U.source_ref]})]}),E.jsxs("div",{className:"pt-2 flex items-center justify-between gap-3 flex-wrap border-t border-[#2f3137]",children:[E.jsxs("span",{className:"px-3.5 py-1.5 rounded-full bg-[#111214] border border-[#2f3137] text-[#f2ece1] text-[12.5px] font-medium",children:["Score ",B," of ",F," so far"]}),Z&&E.jsx("button",{type:"button",disabled:p,onClick:()=>{A(""),W?v():_()},className:"min-h-[44px] px-5 py-2 rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e5cba4] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer",children:p?"Saving...":W?"Finish & save score":"Next question"})]})]})}function kb(s){if(!s)return"";const e=new Date(s);return Number.isNaN(e.getTime())?"":e.toLocaleDateString(void 0,{month:"short"})}function jD({history:s=[]}){var c,d;const e=s.slice(-8),n=Array.from({length:8}).map((h,p)=>{const m=8-e.length,g=p>=m?e[p-m]:null;return{key:(g==null?void 0:g.id)||`empty-${p}`,pct:g?Math.max(8,Math.min(100,Number(g.percentage)||0)):0,rawPct:g?Math.round(Number(g.percentage)||0):null,label:g?g.cluster_label:null,createdAt:(g==null?void 0:g.created_at)||null}}),a=kb((c=e[0])==null?void 0:c.created_at)||new Date().toLocaleDateString(void 0,{month:"short"}),l=kb((d=e[e.length-1])==null?void 0:d.created_at)||a;return E.jsxs("div",{className:"anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm flex flex-col justify-between",style:{"--stagger":"180ms"},children:[E.jsxs("div",{className:"flex items-center justify-between mb-4",children:[E.jsx("h2",{className:"font-heading text-[18px] font-semibold text-[#f2ece1]",children:"Quiz scores"}),E.jsx("span",{className:"text-[12px] text-[#878073]",children:s.length===0?"No attempts yet":`Last ${e.length} quizzes`})]}),E.jsx("div",{className:"h-[190px] flex items-end gap-2.5 pt-4 pb-2 border-b border-[#2f3137]",children:n.map((h,p)=>{const m=h.rawPct!==null,g=h.rawPct>=75?"#6fa388":h.rawPct>=45?"#d9a84e":"#d47459";return E.jsxs("div",{className:"flex-1 h-full flex flex-col items-center justify-end gap-1.5",title:m?`${h.label}: ${h.rawPct}%`:"No quiz recorded",children:[m&&E.jsxs("span",{className:"text-[10.5px] font-medium text-[#bdb4a4]",children:[h.rawPct,"%"]}),E.jsx("div",{className:"anim-bar-y w-full rounded-t-[10px]",style:{height:m?`${h.pct}%`:"10%",backgroundColor:m?g:"#111214",border:m?"none":"1px solid #2f3137","--stagger":`${p*70}ms`}})]},h.key)})}),E.jsxs("div",{className:"flex items-center justify-between pt-2.5 text-[12px] text-[#878073]",children:[E.jsx("span",{children:a}),E.jsx("span",{children:l})]})]})}function Mm({label:s,value:e,hint:n,staggerMs:a=0}){return E.jsxs("div",{style:{"--stagger":`${a}ms`},className:"anim-rise card-3d-hover bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm hover:border-[#d6b88d]/45",children:[E.jsx("div",{className:"text-[12.5px] font-medium text-[#bdb4a4]",children:s}),E.jsx("div",{className:"font-heading text-[32px] font-semibold text-[#f2ece1] leading-tight mt-1",children:e}),n&&E.jsx("div",{className:"text-[12px] text-[#878073] mt-1",children:n})]})}function XD({message:s,tone:e="dark"}){if(!s)return null;const n=e==="error";return E.jsx("div",{role:"status","aria-live":"polite",className:`anim-toast fixed bottom-20 md:bottom-6 left-1/2 z-50 px-5 py-2.5 rounded-full text-[13px] font-medium shadow-warm-lg pointer-events-none border ${n?"bg-[#301f1b] border-[#d47459] text-[#f2ece1]":"bg-[#f2ece1] border-[#d6b88d] text-[#161719]"}`,children:s})}const Tm=["uploading","chunking","embedding","clustering"];function qD({onFilesSelected:s,activeUpload:e,documentCount:n=0,uploadLimits:a={maxFileSizeMB:10,maxFilesPerUser:15,maxBatchFiles:3}}){const l=we.useRef(null),[c,d]=we.useState(!1),h=(a==null?void 0:a.maxFilesPerUser)??15,p=(a==null?void 0:a.maxFileSizeMB)??10,m=(a==null?void 0:a.maxBatchFiles)??3,g=n>=h,_=S=>{var M,A;S.preventDefault(),d(!1),(A=(M=S.dataTransfer)==null?void 0:M.files)!=null&&A.length&&s(Array.from(S.dataTransfer.files))},v=S=>{var M;(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),e||(M=l.current)==null||M.click())};return E.jsxs("div",{role:"button",tabIndex:0,"aria-label":"Upload PDF, Markdown, or text notes",onClick:()=>{var S;return!e&&((S=l.current)==null?void 0:S.click())},onKeyDown:v,onDragOver:S=>{S.preventDefault(),d(!0)},onDragLeave:()=>d(!1),onDrop:_,style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`rounded-[16px] border-2 border-dashed p-5 text-center transition-all duration-250 ${e?"cursor-default":"cursor-pointer"} ${g?"border-[#d47459]/50 bg-[#301f1b]/45":c?"border-[#d6b88d] bg-[#2e2820]":"border-[#2f3137] bg-[#161719]/60 hover:border-[#d6b88d] hover:bg-[#2e2820]/60"}`,children:[E.jsx("input",{ref:l,type:"file",accept:".pdf,.md,.txt",multiple:!0,className:"hidden",onChange:S=>{var M;(M=S.target.files)!=null&&M.length&&(s(Array.from(S.target.files)),S.target.value="")}}),e?E.jsxs("div",{className:"space-y-3 py-1",children:[E.jsx("div",{className:"text-[13.5px] font-semibold text-[#f2ece1] truncate",children:e.filename}),E.jsx("div",{className:"flex items-center justify-center gap-1.5 flex-wrap text-[11.5px]",children:Tm.map((S,M)=>{const A=Tm.indexOf(e.stage),b=e.stage==="done"||A>=0&&M<A,y=e.stage===S;return E.jsxs(Lg.Fragment,{children:[E.jsx("span",{className:`px-2.5 py-0.5 rounded-full font-medium capitalize transition-colors ${y?"bg-[#d6b88d] text-[#161719] font-semibold":b?"bg-[#1c2a23] text-[#6fa388]":"bg-[#111214] text-[#878073]"}`,children:S}),M<Tm.length-1&&E.jsx("span",{className:"text-[#878073]","aria-hidden":"true",children:"→"})]},S)})}),E.jsx("div",{className:"h-1.5 w-full rounded-full bg-[#111214] overflow-hidden",children:E.jsx("div",{className:"h-full rounded-full bg-[#d6b88d] transition-all duration-300",style:{width:`${e.progress||15}%`}})})]}):E.jsxs("div",{className:"flex flex-col items-center gap-1.5",children:[E.jsx("div",{className:"w-10 h-10 rounded-full bg-[#1f2024] border border-[#2f3137] flex items-center justify-center text-[#d6b88d]",children:E.jsx(ES,{className:"w-5 h-5"})}),E.jsx("p",{className:"text-[13.5px] font-medium text-[#f2ece1]",children:g?`File limit reached (${n}/${h})`:"Drop PDF, .md, or .txt files here"}),E.jsx("p",{className:"text-[12px] text-[#878073]",children:g?"Delete a document below to upload a new file":`${n}/${h} files · max ${p} MB each · up to ${m} at once`})]})]})}const If={map:0,ask:1,quiz:2,library:3};function WD({activeTab:s,views:e}){const n=we.useRef(s),[a,l]=we.useState({current:s,outgoing:null,direction:1});return we.useEffect(()=>{const c=n.current;if(c===s)return;const d=(If[s]??0)>=(If[c]??0)?1:-1;n.current=s,l({current:s,outgoing:c,direction:d});const h=setTimeout(()=>{l(p=>({...p,outgoing:null}))},460);return()=>clearTimeout(h)},[s]),E.jsx("div",{className:"relative flex-1 min-h-0 overflow-hidden",children:Object.entries(e).map(([c,d])=>{const h=c===a.current,p=c===a.outgoing,m=h||p;let g="translateX(0px)",_=h?1:0;return p?(g=`translateX(${a.direction*-40}px)`,_=0):h||(g=`translateX(${((If[c]??0)>(If[a.current]??0)?1:-1)*40}px)`,_=0),E.jsx("section",{"aria-hidden":!h,style:{visibility:m?"visible":"hidden",pointerEvents:h?"auto":"none",opacity:_,transform:g,transition:"opacity 450ms cubic-bezier(.2,.7,.2,1), transform 450ms cubic-bezier(.2,.7,.2,1)"},className:"absolute inset-0 overflow-y-auto",children:d},c)})})}async function da(s,e={},n){const a=new Headers(e.headers||{});if(n){const c=await n();c&&a.set("Authorization",`Bearer ${c}`)}const l=await fetch(s,{...e,headers:a});if(!l.ok){let c=`Request failed (${l.status})`;try{const h=await l.json();h!=null&&h.detail&&(c=h.detail)}catch{}const d=new Error(c);throw d.status=l.status,d}return l.json()}function YD(s,e,n){return new Promise(async(a,l)=>{const c=e?await e():null,d=new XMLHttpRequest;let h=[];const p=()=>{h.forEach(g=>clearTimeout(g)),h=[]};d.open("POST","/api/upload"),c&&d.setRequestHeader("Authorization",`Bearer ${c}`),n==null||n("uploading",10),d.upload.addEventListener("progress",g=>{if(!g.lengthComputable)return;const _=Math.min(35,Math.round(g.loaded/g.total*35));n==null||n("uploading",_)}),d.upload.addEventListener("load",()=>{n==null||n("chunking",48),h.push(setTimeout(()=>n==null?void 0:n("embedding",68),450)),h.push(setTimeout(()=>n==null?void 0:n("clustering",88),1100))}),d.addEventListener("load",()=>{p();let g={};try{g=JSON.parse(d.responseText||"{}")}catch{g={}}d.status>=200&&d.status<300?(n==null||n("done",100),a(g)):l(new Error(g.detail||`Upload failed (${d.status})`))}),d.addEventListener("error",()=>{p(),l(new Error("Network error during upload."))});const m=new FormData;m.append("file",s),d.send(m)})}const ZD=()=>{};var Vb={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const u1=function(s){const e=[];let n=0;for(let a=0;a<s.length;a++){let l=s.charCodeAt(a);l<128?e[n++]=l:l<2048?(e[n++]=l>>6|192,e[n++]=l&63|128):(l&64512)===55296&&a+1<s.length&&(s.charCodeAt(a+1)&64512)===56320?(l=65536+((l&1023)<<10)+(s.charCodeAt(++a)&1023),e[n++]=l>>18|240,e[n++]=l>>12&63|128,e[n++]=l>>6&63|128,e[n++]=l&63|128):(e[n++]=l>>12|224,e[n++]=l>>6&63|128,e[n++]=l&63|128)}return e},KD=function(s){const e=[];let n=0,a=0;for(;n<s.length;){const l=s[n++];if(l<128)e[a++]=String.fromCharCode(l);else if(l>191&&l<224){const c=s[n++];e[a++]=String.fromCharCode((l&31)<<6|c&63)}else if(l>239&&l<365){const c=s[n++],d=s[n++],h=s[n++],p=((l&7)<<18|(c&63)<<12|(d&63)<<6|h&63)-65536;e[a++]=String.fromCharCode(55296+(p>>10)),e[a++]=String.fromCharCode(56320+(p&1023))}else{const c=s[n++],d=s[n++];e[a++]=String.fromCharCode((l&15)<<12|(c&63)<<6|d&63)}}return e.join("")},f1={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(s,e){if(!Array.isArray(s))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,a=[];for(let l=0;l<s.length;l+=3){const c=s[l],d=l+1<s.length,h=d?s[l+1]:0,p=l+2<s.length,m=p?s[l+2]:0,g=c>>2,_=(c&3)<<4|h>>4;let v=(h&15)<<2|m>>6,S=m&63;p||(S=64,d||(v=64)),a.push(n[g],n[_],n[v],n[S])}return a.join("")},encodeString(s,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(s):this.encodeByteArray(u1(s),e)},decodeString(s,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(s):KD(this.decodeStringToByteArray(s,e))},decodeStringToByteArray(s,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,a=[];for(let l=0;l<s.length;){const c=n[s.charAt(l++)],h=l<s.length?n[s.charAt(l)]:0;++l;const m=l<s.length?n[s.charAt(l)]:64;++l;const _=l<s.length?n[s.charAt(l)]:64;if(++l,c==null||h==null||m==null||_==null)throw new QD;const v=c<<2|h>>4;if(a.push(v),m!==64){const S=h<<4&240|m>>2;if(a.push(S),_!==64){const M=m<<6&192|_;a.push(M)}}}return a},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let s=0;s<this.ENCODED_VALS.length;s++)this.byteToCharMap_[s]=this.ENCODED_VALS.charAt(s),this.charToByteMap_[this.byteToCharMap_[s]]=s,this.byteToCharMapWebSafe_[s]=this.ENCODED_VALS_WEBSAFE.charAt(s),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[s]]=s,s>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(s)]=s,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(s)]=s)}}};class QD extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const $D=function(s){const e=u1(s);return f1.encodeByteArray(e,!0)},d1=function(s){return $D(s).replace(/\./g,"")},h1=function(s){try{return f1.decodeString(s,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function JD(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eU=()=>JD().__FIREBASE_DEFAULTS__,tU=()=>{if(typeof process>"u"||typeof Vb>"u")return;const s=Vb.__FIREBASE_DEFAULTS__;if(s)return JSON.parse(s)},nU=()=>{if(typeof document>"u")return;let s;try{s=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=s&&h1(s[1]);return e&&JSON.parse(e)},Yg=()=>{try{return ZD()||eU()||tU()||nU()}catch(s){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${s}`);return}},iU=s=>{var e,n;return(n=(e=Yg())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[s]},p1=()=>{var s;return(s=Yg())===null||s===void 0?void 0:s.config},m1=s=>{var e;return(e=Yg())===null||e===void 0?void 0:e[`_${s}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aU{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,a)=>{n?this.reject(n):this.resolve(a),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,a))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fd(s){try{return(s.startsWith("http://")||s.startsWith("https://")?new URL(s).hostname:s).endsWith(".cloudworkstations.dev")}catch{return!1}}async function sU(s){return(await fetch(s,{credentials:"include"})).ok}const vc={};function rU(){const s={prod:[],emulator:[]};for(const e of Object.keys(vc))vc[e]?s.emulator.push(e):s.prod.push(e);return s}function oU(s){let e=document.getElementById(s),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",s),n=!0),{created:n,element:e}}let Gb=!1;function lU(s,e){if(typeof window>"u"||typeof document>"u"||!fd(window.location.host)||vc[s]===e||vc[s]||Gb)return;vc[s]=e;function n(v){return`__firebase__banner__${v}`}const a="__firebase__banner",c=rU().prod.length>0;function d(){const v=document.getElementById(a);v&&v.remove()}function h(v){v.style.display="flex",v.style.background="#7faaf0",v.style.position="fixed",v.style.bottom="5px",v.style.left="5px",v.style.padding=".5em",v.style.borderRadius="5px",v.style.alignItems="center"}function p(v,S){v.setAttribute("width","24"),v.setAttribute("id",S),v.setAttribute("height","24"),v.setAttribute("viewBox","0 0 24 24"),v.setAttribute("fill","none"),v.style.marginLeft="-6px"}function m(){const v=document.createElement("span");return v.style.cursor="pointer",v.style.marginLeft="16px",v.style.fontSize="24px",v.innerHTML=" &times;",v.onclick=()=>{Gb=!0,d()},v}function g(v,S){v.setAttribute("id",S),v.innerText="Learn more",v.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",v.setAttribute("target","__blank"),v.style.paddingLeft="5px",v.style.textDecoration="underline"}function _(){const v=oU(a),S=n("text"),M=document.getElementById(S)||document.createElement("span"),A=n("learnmore"),b=document.getElementById(A)||document.createElement("a"),y=n("preprendIcon"),I=document.getElementById(y)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(v.created){const P=v.element;h(P),g(b,A);const U=m();p(I,y),P.append(I,M,b,U),document.body.appendChild(P)}c?(M.innerText="Preview backend disconnected.",I.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(I.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,M.innerText="Preview backend running in this workspace."),M.setAttribute("id",S)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",_):_()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wn(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function cU(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Wn())}function uU(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function fU(){const s=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof s=="object"&&s.id!==void 0}function dU(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function hU(){const s=Wn();return s.indexOf("MSIE ")>=0||s.indexOf("Trident/")>=0}function pU(){try{return typeof indexedDB=="object"}catch{return!1}}function mU(){return new Promise((s,e)=>{try{let n=!0;const a="validate-browser-context-for-indexeddb-analytics-module",l=self.indexedDB.open(a);l.onsuccess=()=>{l.result.close(),n||self.indexedDB.deleteDatabase(a),s(!0)},l.onupgradeneeded=()=>{n=!1},l.onerror=()=>{var c;e(((c=l.error)===null||c===void 0?void 0:c.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gU="FirebaseError";class Xs extends Error{constructor(e,n,a){super(n),this.code=e,this.customData=a,this.name=gU,Object.setPrototypeOf(this,Xs.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Dc.prototype.create)}}class Dc{constructor(e,n,a){this.service=e,this.serviceName=n,this.errors=a}create(e,...n){const a=n[0]||{},l=`${this.service}/${e}`,c=this.errors[e],d=c?_U(c,a):"Error",h=`${this.serviceName}: ${d} (${l}).`;return new Xs(l,h,a)}}function _U(s,e){return s.replace(vU,(n,a)=>{const l=e[a];return l!=null?String(l):`<${a}?>`})}const vU=/\{\$([^}]+)}/g;function xU(s){for(const e in s)if(Object.prototype.hasOwnProperty.call(s,e))return!1;return!0}function ol(s,e){if(s===e)return!0;const n=Object.keys(s),a=Object.keys(e);for(const l of n){if(!a.includes(l))return!1;const c=s[l],d=e[l];if(jb(c)&&jb(d)){if(!ol(c,d))return!1}else if(c!==d)return!1}for(const l of a)if(!n.includes(l))return!1;return!0}function jb(s){return s!==null&&typeof s=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Uc(s){const e=[];for(const[n,a]of Object.entries(s))Array.isArray(a)?a.forEach(l=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(l))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(a));return e.length?"&"+e.join("&"):""}function pc(s){const e={};return s.replace(/^\?/,"").split("&").forEach(a=>{if(a){const[l,c]=a.split("=");e[decodeURIComponent(l)]=decodeURIComponent(c)}}),e}function mc(s){const e=s.indexOf("?");if(!e)return"";const n=s.indexOf("#",e);return s.substring(e,n>0?n:void 0)}function yU(s,e){const n=new bU(s,e);return n.subscribe.bind(n)}class bU{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(a=>{this.error(a)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,a){let l;if(e===void 0&&n===void 0&&a===void 0)throw new Error("Missing Observer.");SU(e,["next","error","complete"])?l=e:l={next:e,error:n,complete:a},l.next===void 0&&(l.next=Am),l.error===void 0&&(l.error=Am),l.complete===void 0&&(l.complete=Am);const c=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?l.error(this.finalError):l.complete()}catch{}}),this.observers.push(l),c}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(a){typeof console<"u"&&console.error&&console.error(a)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function SU(s,e){if(typeof s!="object"||s===null)return!1;for(const n of e)if(n in s&&typeof s[n]=="function")return!0;return!1}function Am(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _a(s){return s&&s._delegate?s._delegate:s}class ll{constructor(e,n,a){this.name=e,this.instanceFactory=n,this.type=a,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mr="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class EU{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const a=new aU;if(this.instancesDeferred.set(n,a),this.isInitialized(n)||this.shouldAutoInitialize())try{const l=this.getOrInitializeService({instanceIdentifier:n});l&&a.resolve(l)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const a=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),l=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(a)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:a})}catch(c){if(l)return null;throw c}else{if(l)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(TU(e))try{this.getOrInitializeService({instanceIdentifier:Mr})}catch{}for(const[n,a]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(n);try{const c=this.getOrInitializeService({instanceIdentifier:l});a.resolve(c)}catch{}}}}clearInstance(e=Mr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Mr){return this.instances.has(e)}getOptions(e=Mr){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,a=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(a))throw Error(`${this.name}(${a}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const l=this.getOrInitializeService({instanceIdentifier:a,options:n});for(const[c,d]of this.instancesDeferred.entries()){const h=this.normalizeInstanceIdentifier(c);a===h&&d.resolve(l)}return l}onInit(e,n){var a;const l=this.normalizeInstanceIdentifier(n),c=(a=this.onInitCallbacks.get(l))!==null&&a!==void 0?a:new Set;c.add(e),this.onInitCallbacks.set(l,c);const d=this.instances.get(l);return d&&e(d,l),()=>{c.delete(e)}}invokeOnInitCallbacks(e,n){const a=this.onInitCallbacks.get(n);if(a)for(const l of a)try{l(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let a=this.instances.get(e);if(!a&&this.component&&(a=this.component.instanceFactory(this.container,{instanceIdentifier:MU(e),options:n}),this.instances.set(e,a),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(a,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,a)}catch{}return a||null}normalizeInstanceIdentifier(e=Mr){return this.component?this.component.multipleInstances?e:Mr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function MU(s){return s===Mr?void 0:s}function TU(s){return s.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AU{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new EU(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zt;(function(s){s[s.DEBUG=0]="DEBUG",s[s.VERBOSE=1]="VERBOSE",s[s.INFO=2]="INFO",s[s.WARN=3]="WARN",s[s.ERROR=4]="ERROR",s[s.SILENT=5]="SILENT"})(Zt||(Zt={}));const wU={debug:Zt.DEBUG,verbose:Zt.VERBOSE,info:Zt.INFO,warn:Zt.WARN,error:Zt.ERROR,silent:Zt.SILENT},CU=Zt.INFO,RU={[Zt.DEBUG]:"log",[Zt.VERBOSE]:"log",[Zt.INFO]:"info",[Zt.WARN]:"warn",[Zt.ERROR]:"error"},NU=(s,e,...n)=>{if(e<s.logLevel)return;const a=new Date().toISOString(),l=RU[e];if(l)console[l](`[${a}]  ${s.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class g1{constructor(e){this.name=e,this._logLevel=CU,this._logHandler=NU,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Zt))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?wU[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Zt.DEBUG,...e),this._logHandler(this,Zt.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Zt.VERBOSE,...e),this._logHandler(this,Zt.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Zt.INFO,...e),this._logHandler(this,Zt.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Zt.WARN,...e),this._logHandler(this,Zt.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Zt.ERROR,...e),this._logHandler(this,Zt.ERROR,...e)}}const DU=(s,e)=>e.some(n=>s instanceof n);let Xb,qb;function UU(){return Xb||(Xb=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function LU(){return qb||(qb=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const _1=new WeakMap,Eg=new WeakMap,v1=new WeakMap,wm=new WeakMap,Zg=new WeakMap;function OU(s){const e=new Promise((n,a)=>{const l=()=>{s.removeEventListener("success",c),s.removeEventListener("error",d)},c=()=>{n(Hs(s.result)),l()},d=()=>{a(s.error),l()};s.addEventListener("success",c),s.addEventListener("error",d)});return e.then(n=>{n instanceof IDBCursor&&_1.set(n,s)}).catch(()=>{}),Zg.set(e,s),e}function IU(s){if(Eg.has(s))return;const e=new Promise((n,a)=>{const l=()=>{s.removeEventListener("complete",c),s.removeEventListener("error",d),s.removeEventListener("abort",d)},c=()=>{n(),l()},d=()=>{a(s.error||new DOMException("AbortError","AbortError")),l()};s.addEventListener("complete",c),s.addEventListener("error",d),s.addEventListener("abort",d)});Eg.set(s,e)}let Mg={get(s,e,n){if(s instanceof IDBTransaction){if(e==="done")return Eg.get(s);if(e==="objectStoreNames")return s.objectStoreNames||v1.get(s);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Hs(s[e])},set(s,e,n){return s[e]=n,!0},has(s,e){return s instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in s}};function PU(s){Mg=s(Mg)}function zU(s){return s===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const a=s.call(Cm(this),e,...n);return v1.set(a,e.sort?e.sort():[e]),Hs(a)}:LU().includes(s)?function(...e){return s.apply(Cm(this),e),Hs(_1.get(this))}:function(...e){return Hs(s.apply(Cm(this),e))}}function BU(s){return typeof s=="function"?zU(s):(s instanceof IDBTransaction&&IU(s),DU(s,UU())?new Proxy(s,Mg):s)}function Hs(s){if(s instanceof IDBRequest)return OU(s);if(wm.has(s))return wm.get(s);const e=BU(s);return e!==s&&(wm.set(s,e),Zg.set(e,s)),e}const Cm=s=>Zg.get(s);function FU(s,e,{blocked:n,upgrade:a,blocking:l,terminated:c}={}){const d=indexedDB.open(s,e),h=Hs(d);return a&&d.addEventListener("upgradeneeded",p=>{a(Hs(d.result),p.oldVersion,p.newVersion,Hs(d.transaction),p)}),n&&d.addEventListener("blocked",p=>n(p.oldVersion,p.newVersion,p)),h.then(p=>{c&&p.addEventListener("close",()=>c()),l&&p.addEventListener("versionchange",m=>l(m.oldVersion,m.newVersion,m))}).catch(()=>{}),h}const HU=["get","getKey","getAll","getAllKeys","count"],kU=["put","add","delete","clear"],Rm=new Map;function Wb(s,e){if(!(s instanceof IDBDatabase&&!(e in s)&&typeof e=="string"))return;if(Rm.get(e))return Rm.get(e);const n=e.replace(/FromIndex$/,""),a=e!==n,l=kU.includes(n);if(!(n in(a?IDBIndex:IDBObjectStore).prototype)||!(l||HU.includes(n)))return;const c=async function(d,...h){const p=this.transaction(d,l?"readwrite":"readonly");let m=p.store;return a&&(m=m.index(h.shift())),(await Promise.all([m[n](...h),l&&p.done]))[0]};return Rm.set(e,c),c}PU(s=>({...s,get:(e,n,a)=>Wb(e,n)||s.get(e,n,a),has:(e,n)=>!!Wb(e,n)||s.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class VU{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(GU(n)){const a=n.getImmediate();return`${a.library}/${a.version}`}else return null}).filter(n=>n).join(" ")}}function GU(s){const e=s.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Tg="@firebase/app",Yb="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Za=new g1("@firebase/app"),jU="@firebase/app-compat",XU="@firebase/analytics-compat",qU="@firebase/analytics",WU="@firebase/app-check-compat",YU="@firebase/app-check",ZU="@firebase/auth",KU="@firebase/auth-compat",QU="@firebase/database",$U="@firebase/data-connect",JU="@firebase/database-compat",eL="@firebase/functions",tL="@firebase/functions-compat",nL="@firebase/installations",iL="@firebase/installations-compat",aL="@firebase/messaging",sL="@firebase/messaging-compat",rL="@firebase/performance",oL="@firebase/performance-compat",lL="@firebase/remote-config",cL="@firebase/remote-config-compat",uL="@firebase/storage",fL="@firebase/storage-compat",dL="@firebase/firestore",hL="@firebase/ai",pL="@firebase/firestore-compat",mL="firebase",gL="11.10.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ag="[DEFAULT]",_L={[Tg]:"fire-core",[jU]:"fire-core-compat",[qU]:"fire-analytics",[XU]:"fire-analytics-compat",[YU]:"fire-app-check",[WU]:"fire-app-check-compat",[ZU]:"fire-auth",[KU]:"fire-auth-compat",[QU]:"fire-rtdb",[$U]:"fire-data-connect",[JU]:"fire-rtdb-compat",[eL]:"fire-fn",[tL]:"fire-fn-compat",[nL]:"fire-iid",[iL]:"fire-iid-compat",[aL]:"fire-fcm",[sL]:"fire-fcm-compat",[rL]:"fire-perf",[oL]:"fire-perf-compat",[lL]:"fire-rc",[cL]:"fire-rc-compat",[uL]:"fire-gcs",[fL]:"fire-gcs-compat",[dL]:"fire-fst",[pL]:"fire-fst-compat",[hL]:"fire-vertex","fire-js":"fire-js",[mL]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ec=new Map,vL=new Map,wg=new Map;function Zb(s,e){try{s.container.addComponent(e)}catch(n){Za.debug(`Component ${e.name} failed to register with FirebaseApp ${s.name}`,n)}}function Mc(s){const e=s.name;if(wg.has(e))return Za.debug(`There were multiple attempts to register component ${e}.`),!1;wg.set(e,s);for(const n of Ec.values())Zb(n,s);for(const n of vL.values())Zb(n,s);return!0}function x1(s,e){const n=s.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),s.container.getProvider(e)}function Li(s){return s==null?!1:s.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xL={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ks=new Dc("app","Firebase",xL);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yL{constructor(e,n,a){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=a,this.container.addComponent(new ll("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ks.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lc=gL;function y1(s,e={}){let n=s;typeof e!="object"&&(e={name:e});const a=Object.assign({name:Ag,automaticDataCollectionEnabled:!0},e),l=a.name;if(typeof l!="string"||!l)throw ks.create("bad-app-name",{appName:String(l)});if(n||(n=p1()),!n)throw ks.create("no-options");const c=Ec.get(l);if(c){if(ol(n,c.options)&&ol(a,c.config))return c;throw ks.create("duplicate-app",{appName:l})}const d=new AU(l);for(const p of wg.values())d.addComponent(p);const h=new yL(n,a,d);return Ec.set(l,h),h}function bL(s=Ag){const e=Ec.get(s);if(!e&&s===Ag&&p1())return y1();if(!e)throw ks.create("no-app",{appName:s});return e}function Kb(){return Array.from(Ec.values())}function Ko(s,e,n){var a;let l=(a=_L[s])!==null&&a!==void 0?a:s;n&&(l+=`-${n}`);const c=l.match(/\s|\//),d=e.match(/\s|\//);if(c||d){const h=[`Unable to register library "${l}" with version "${e}":`];c&&h.push(`library name "${l}" contains illegal characters (whitespace or "/")`),c&&d&&h.push("and"),d&&h.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Za.warn(h.join(" "));return}Mc(new ll(`${l}-version`,()=>({library:l,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const SL="firebase-heartbeat-database",EL=1,Tc="firebase-heartbeat-store";let Nm=null;function b1(){return Nm||(Nm=FU(SL,EL,{upgrade:(s,e)=>{switch(e){case 0:try{s.createObjectStore(Tc)}catch(n){console.warn(n)}}}}).catch(s=>{throw ks.create("idb-open",{originalErrorMessage:s.message})})),Nm}async function ML(s){try{const n=(await b1()).transaction(Tc),a=await n.objectStore(Tc).get(S1(s));return await n.done,a}catch(e){if(e instanceof Xs)Za.warn(e.message);else{const n=ks.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Za.warn(n.message)}}}async function Qb(s,e){try{const a=(await b1()).transaction(Tc,"readwrite");await a.objectStore(Tc).put(e,S1(s)),await a.done}catch(n){if(n instanceof Xs)Za.warn(n.message);else{const a=ks.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});Za.warn(a.message)}}}function S1(s){return`${s.name}!${s.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const TL=1024,AL=30;class wL{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new RL(n),this._heartbeatsCachePromise=this._storage.read().then(a=>(this._heartbeatsCache=a,a))}async triggerHeartbeat(){var e,n;try{const l=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),c=$b();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===c||this._heartbeatsCache.heartbeats.some(d=>d.date===c))return;if(this._heartbeatsCache.heartbeats.push({date:c,agent:l}),this._heartbeatsCache.heartbeats.length>AL){const d=NL(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(d,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(a){Za.warn(a)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=$b(),{heartbeatsToSend:a,unsentEntries:l}=CL(this._heartbeatsCache.heartbeats),c=d1(JSON.stringify({version:2,heartbeats:a}));return this._heartbeatsCache.lastSentHeartbeatDate=n,l.length>0?(this._heartbeatsCache.heartbeats=l,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),c}catch(n){return Za.warn(n),""}}}function $b(){return new Date().toISOString().substring(0,10)}function CL(s,e=TL){const n=[];let a=s.slice();for(const l of s){const c=n.find(d=>d.agent===l.agent);if(c){if(c.dates.push(l.date),Jb(n)>e){c.dates.pop();break}}else if(n.push({agent:l.agent,dates:[l.date]}),Jb(n)>e){n.pop();break}a=a.slice(1)}return{heartbeatsToSend:n,unsentEntries:a}}class RL{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return pU()?mU().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await ML(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const l=await this.read();return Qb(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:l.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const l=await this.read();return Qb(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:l.lastSentHeartbeatDate,heartbeats:[...l.heartbeats,...e.heartbeats]})}else return}}function Jb(s){return d1(JSON.stringify({version:2,heartbeats:s})).length}function NL(s){if(s.length===0)return-1;let e=0,n=s[0].date;for(let a=1;a<s.length;a++)s[a].date<n&&(n=s[a].date,e=a);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function DL(s){Mc(new ll("platform-logger",e=>new VU(e),"PRIVATE")),Mc(new ll("heartbeat",e=>new wL(e),"PRIVATE")),Ko(Tg,Yb,s),Ko(Tg,Yb,"esm2017"),Ko("fire-js","")}DL("");var UL="firebase",LL="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ko(UL,LL,"app");function Kg(s,e){var n={};for(var a in s)Object.prototype.hasOwnProperty.call(s,a)&&e.indexOf(a)<0&&(n[a]=s[a]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var l=0,a=Object.getOwnPropertySymbols(s);l<a.length;l++)e.indexOf(a[l])<0&&Object.prototype.propertyIsEnumerable.call(s,a[l])&&(n[a[l]]=s[a[l]]);return n}function E1(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const OL=E1,M1=new Dc("auth","Firebase",E1());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jf=new g1("@firebase/auth");function IL(s,...e){Jf.logLevel<=Zt.WARN&&Jf.warn(`Auth (${Lc}): ${s}`,...e)}function jf(s,...e){Jf.logLevel<=Zt.ERROR&&Jf.error(`Auth (${Lc}): ${s}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ii(s,...e){throw $g(s,...e)}function $i(s,...e){return $g(s,...e)}function Qg(s,e,n){const a=Object.assign(Object.assign({},OL()),{[e]:n});return new Dc("auth","Firebase",a).create(e,{appName:s.name})}function Wa(s){return Qg(s,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function PL(s,e,n){const a=n;if(!(e instanceof a))throw a.name!==e.constructor.name&&Ii(s,"argument-error"),Qg(s,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function $g(s,...e){if(typeof s!="string"){const n=e[0],a=[...e.slice(1)];return a[0]&&(a[0].appName=s.name),s._errorFactory.create(n,...a)}return M1.create(s,...e)}function ut(s,e,...n){if(!s)throw $g(e,...n)}function Ga(s){const e="INTERNAL ASSERTION FAILED: "+s;throw jf(e),new Error(e)}function Ka(s,e){s||Ga(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cg(){var s;return typeof self<"u"&&((s=self.location)===null||s===void 0?void 0:s.href)||""}function zL(){return eS()==="http:"||eS()==="https:"}function eS(){var s;return typeof self<"u"&&((s=self.location)===null||s===void 0?void 0:s.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BL(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(zL()||fU()||"connection"in navigator)?navigator.onLine:!0}function FL(){if(typeof navigator>"u")return null;const s=navigator;return s.languages&&s.languages[0]||s.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oc{constructor(e,n){this.shortDelay=e,this.longDelay=n,Ka(n>e,"Short delay should be less than long delay!"),this.isMobile=cU()||dU()}get(){return BL()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jg(s,e){Ka(s.emulator,"Emulator should always be set here");const{url:n}=s.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class T1{static initialize(e,n,a){this.fetchImpl=e,n&&(this.headersImpl=n),a&&(this.responseImpl=a)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Ga("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Ga("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Ga("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const HL={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kL=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],VL=new Oc(3e4,6e4);function qs(s,e){return s.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:s.tenantId}):e}async function Qa(s,e,n,a,l={}){return A1(s,l,async()=>{let c={},d={};a&&(e==="GET"?d=a:c={body:JSON.stringify(a)});const h=Uc(Object.assign({key:s.config.apiKey},d)).slice(1),p=await s._getAdditionalHeaders();p["Content-Type"]="application/json",s.languageCode&&(p["X-Firebase-Locale"]=s.languageCode);const m=Object.assign({method:e,headers:p},c);return uU()||(m.referrerPolicy="no-referrer"),s.emulatorConfig&&fd(s.emulatorConfig.host)&&(m.credentials="include"),T1.fetch()(await w1(s,s.config.apiHost,n,h),m)})}async function A1(s,e,n){s._canInitEmulator=!1;const a=Object.assign(Object.assign({},HL),e);try{const l=new jL(s),c=await Promise.race([n(),l.promise]);l.clearNetworkTimeout();const d=await c.json();if("needConfirmation"in d)throw Pf(s,"account-exists-with-different-credential",d);if(c.ok&&!("errorMessage"in d))return d;{const h=c.ok?d.errorMessage:d.error.message,[p,m]=h.split(" : ");if(p==="FEDERATED_USER_ID_ALREADY_LINKED")throw Pf(s,"credential-already-in-use",d);if(p==="EMAIL_EXISTS")throw Pf(s,"email-already-in-use",d);if(p==="USER_DISABLED")throw Pf(s,"user-disabled",d);const g=a[p]||p.toLowerCase().replace(/[_\s]+/g,"-");if(m)throw Qg(s,g,m);Ii(s,g)}}catch(l){if(l instanceof Xs)throw l;Ii(s,"network-request-failed",{message:String(l)})}}async function Ic(s,e,n,a,l={}){const c=await Qa(s,e,n,a,l);return"mfaPendingCredential"in c&&Ii(s,"multi-factor-auth-required",{_serverResponse:c}),c}async function w1(s,e,n,a){const l=`${e}${n}?${a}`,c=s,d=c.config.emulator?Jg(s.config,l):`${s.config.apiScheme}://${l}`;return kL.includes(n)&&(await c._persistenceManagerAvailable,c._getPersistenceType()==="COOKIE")?c._getPersistence()._getFinalTarget(d).toString():d}function GL(s){switch(s){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class jL{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,a)=>{this.timer=setTimeout(()=>a($i(this.auth,"network-request-failed")),VL.get())})}}function Pf(s,e,n){const a={appName:s.name};n.email&&(a.email=n.email),n.phoneNumber&&(a.phoneNumber=n.phoneNumber);const l=$i(s,e,a);return l.customData._tokenResponse=n,l}function tS(s){return s!==void 0&&s.enterprise!==void 0}class XL{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return GL(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function qL(s,e){return Qa(s,"GET","/v2/recaptchaConfig",qs(s,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function WL(s,e){return Qa(s,"POST","/v1/accounts:delete",e)}async function ed(s,e){return Qa(s,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xc(s){if(s)try{const e=new Date(Number(s));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function YL(s,e=!1){const n=_a(s),a=await n.getIdToken(e),l=e_(a);ut(l&&l.exp&&l.auth_time&&l.iat,n.auth,"internal-error");const c=typeof l.firebase=="object"?l.firebase:void 0,d=c==null?void 0:c.sign_in_provider;return{claims:l,token:a,authTime:xc(Dm(l.auth_time)),issuedAtTime:xc(Dm(l.iat)),expirationTime:xc(Dm(l.exp)),signInProvider:d||null,signInSecondFactor:(c==null?void 0:c.sign_in_second_factor)||null}}function Dm(s){return Number(s)*1e3}function e_(s){const[e,n,a]=s.split(".");if(e===void 0||n===void 0||a===void 0)return jf("JWT malformed, contained fewer than 3 sections"),null;try{const l=h1(n);return l?JSON.parse(l):(jf("Failed to decode base64 JWT payload"),null)}catch(l){return jf("Caught error parsing JWT payload as JSON",l==null?void 0:l.toString()),null}}function nS(s){const e=e_(s);return ut(e,"internal-error"),ut(typeof e.exp<"u","internal-error"),ut(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function cl(s,e,n=!1){if(n)return e;try{return await e}catch(a){throw a instanceof Xs&&ZL(a)&&s.auth.currentUser===s&&await s.auth.signOut(),a}}function ZL({code:s}){return s==="auth/user-disabled"||s==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KL{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const a=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),a}else{this.errorBackoff=3e4;const l=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,l)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rg{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=xc(this.lastLoginAt),this.creationTime=xc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function td(s){var e;const n=s.auth,a=await s.getIdToken(),l=await cl(s,ed(n,{idToken:a}));ut(l==null?void 0:l.users.length,n,"internal-error");const c=l.users[0];s._notifyReloadListener(c);const d=!((e=c.providerUserInfo)===null||e===void 0)&&e.length?C1(c.providerUserInfo):[],h=$L(s.providerData,d),p=s.isAnonymous,m=!(s.email&&c.passwordHash)&&!(h!=null&&h.length),g=p?m:!1,_={uid:c.localId,displayName:c.displayName||null,photoURL:c.photoUrl||null,email:c.email||null,emailVerified:c.emailVerified||!1,phoneNumber:c.phoneNumber||null,tenantId:c.tenantId||null,providerData:h,metadata:new Rg(c.createdAt,c.lastLoginAt),isAnonymous:g};Object.assign(s,_)}async function QL(s){const e=_a(s);await td(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function $L(s,e){return[...s.filter(a=>!e.some(l=>l.providerId===a.providerId)),...e]}function C1(s){return s.map(e=>{var{providerId:n}=e,a=Kg(e,["providerId"]);return{providerId:n,uid:a.rawId||"",displayName:a.displayName||null,email:a.email||null,phoneNumber:a.phoneNumber||null,photoURL:a.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function JL(s,e){const n=await A1(s,{},async()=>{const a=Uc({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:l,apiKey:c}=s.config,d=await w1(s,l,"/v1/token",`key=${c}`),h=await s._getAdditionalHeaders();h["Content-Type"]="application/x-www-form-urlencoded";const p={method:"POST",headers:h,body:a};return s.emulatorConfig&&fd(s.emulatorConfig.host)&&(p.credentials="include"),T1.fetch()(d,p)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function eO(s,e){return Qa(s,"POST","/v2/accounts:revokeToken",qs(s,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qo{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ut(e.idToken,"internal-error"),ut(typeof e.idToken<"u","internal-error"),ut(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):nS(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){ut(e.length!==0,"internal-error");const n=nS(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(ut(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:a,refreshToken:l,expiresIn:c}=await JL(e,n);this.updateTokensAndExpiration(a,l,Number(c))}updateTokensAndExpiration(e,n,a){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+a*1e3}static fromJSON(e,n){const{refreshToken:a,accessToken:l,expirationTime:c}=n,d=new Qo;return a&&(ut(typeof a=="string","internal-error",{appName:e}),d.refreshToken=a),l&&(ut(typeof l=="string","internal-error",{appName:e}),d.accessToken=l),c&&(ut(typeof c=="number","internal-error",{appName:e}),d.expirationTime=c),d}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Qo,this.toJSON())}_performRefresh(){return Ga("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Us(s,e){ut(typeof s=="string"||typeof s>"u","internal-error",{appName:e})}class Ki{constructor(e){var{uid:n,auth:a,stsTokenManager:l}=e,c=Kg(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new KL(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=a,this.stsTokenManager=l,this.accessToken=l.accessToken,this.displayName=c.displayName||null,this.email=c.email||null,this.emailVerified=c.emailVerified||!1,this.phoneNumber=c.phoneNumber||null,this.photoURL=c.photoURL||null,this.isAnonymous=c.isAnonymous||!1,this.tenantId=c.tenantId||null,this.providerData=c.providerData?[...c.providerData]:[],this.metadata=new Rg(c.createdAt||void 0,c.lastLoginAt||void 0)}async getIdToken(e){const n=await cl(this,this.stsTokenManager.getToken(this.auth,e));return ut(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return YL(this,e)}reload(){return QL(this)}_assign(e){this!==e&&(ut(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new Ki(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){ut(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let a=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),a=!0),n&&await td(this),await this.auth._persistUserIfCurrent(this),a&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Li(this.auth.app))return Promise.reject(Wa(this.auth));const e=await this.getIdToken();return await cl(this,WL(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var a,l,c,d,h,p,m,g;const _=(a=n.displayName)!==null&&a!==void 0?a:void 0,v=(l=n.email)!==null&&l!==void 0?l:void 0,S=(c=n.phoneNumber)!==null&&c!==void 0?c:void 0,M=(d=n.photoURL)!==null&&d!==void 0?d:void 0,A=(h=n.tenantId)!==null&&h!==void 0?h:void 0,b=(p=n._redirectEventId)!==null&&p!==void 0?p:void 0,y=(m=n.createdAt)!==null&&m!==void 0?m:void 0,I=(g=n.lastLoginAt)!==null&&g!==void 0?g:void 0,{uid:P,emailVerified:U,isAnonymous:Z,providerData:F,stsTokenManager:B}=n;ut(P&&B,e,"internal-error");const W=Qo.fromJSON(this.name,B);ut(typeof P=="string",e,"internal-error"),Us(_,e.name),Us(v,e.name),ut(typeof U=="boolean",e,"internal-error"),ut(typeof Z=="boolean",e,"internal-error"),Us(S,e.name),Us(M,e.name),Us(A,e.name),Us(b,e.name),Us(y,e.name),Us(I,e.name);const D=new Ki({uid:P,auth:e,email:v,emailVerified:U,displayName:_,isAnonymous:Z,photoURL:M,phoneNumber:S,tenantId:A,stsTokenManager:W,createdAt:y,lastLoginAt:I});return F&&Array.isArray(F)&&(D.providerData=F.map(N=>Object.assign({},N))),b&&(D._redirectEventId=b),D}static async _fromIdTokenResponse(e,n,a=!1){const l=new Qo;l.updateFromServerResponse(n);const c=new Ki({uid:n.localId,auth:e,stsTokenManager:l,isAnonymous:a});return await td(c),c}static async _fromGetAccountInfoResponse(e,n,a){const l=n.users[0];ut(l.localId!==void 0,"internal-error");const c=l.providerUserInfo!==void 0?C1(l.providerUserInfo):[],d=!(l.email&&l.passwordHash)&&!(c!=null&&c.length),h=new Qo;h.updateFromIdToken(a);const p=new Ki({uid:l.localId,auth:e,stsTokenManager:h,isAnonymous:d}),m={uid:l.localId,displayName:l.displayName||null,photoURL:l.photoUrl||null,email:l.email||null,emailVerified:l.emailVerified||!1,phoneNumber:l.phoneNumber||null,tenantId:l.tenantId||null,providerData:c,metadata:new Rg(l.createdAt,l.lastLoginAt),isAnonymous:!(l.email&&l.passwordHash)&&!(c!=null&&c.length)};return Object.assign(p,m),p}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iS=new Map;function ja(s){Ka(s instanceof Function,"Expected a class definition");let e=iS.get(s);return e?(Ka(e instanceof s,"Instance stored in cache mismatched with class"),e):(e=new s,iS.set(s,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class R1{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}R1.type="NONE";const aS=R1;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xf(s,e,n){return`firebase:${s}:${e}:${n}`}class $o{constructor(e,n,a){this.persistence=e,this.auth=n,this.userKey=a;const{config:l,name:c}=this.auth;this.fullUserKey=Xf(this.userKey,l.apiKey,c),this.fullPersistenceKey=Xf("persistence",l.apiKey,c),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await ed(this.auth,{idToken:e}).catch(()=>{});return n?Ki._fromGetAccountInfoResponse(this.auth,n,e):null}return Ki._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,a="authUser"){if(!n.length)return new $o(ja(aS),e,a);const l=(await Promise.all(n.map(async m=>{if(await m._isAvailable())return m}))).filter(m=>m);let c=l[0]||ja(aS);const d=Xf(a,e.config.apiKey,e.name);let h=null;for(const m of n)try{const g=await m._get(d);if(g){let _;if(typeof g=="string"){const v=await ed(e,{idToken:g}).catch(()=>{});if(!v)break;_=await Ki._fromGetAccountInfoResponse(e,v,g)}else _=Ki._fromJSON(e,g);m!==c&&(h=_),c=m;break}}catch{}const p=l.filter(m=>m._shouldAllowMigration);return!c._shouldAllowMigration||!p.length?new $o(c,e,a):(c=p[0],h&&await c._set(d,h.toJSON()),await Promise.all(n.map(async m=>{if(m!==c)try{await m._remove(d)}catch{}})),new $o(c,e,a))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sS(s){const e=s.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(L1(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(N1(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(I1(e))return"Blackberry";if(P1(e))return"Webos";if(D1(e))return"Safari";if((e.includes("chrome/")||U1(e))&&!e.includes("edge/"))return"Chrome";if(O1(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,a=s.match(n);if((a==null?void 0:a.length)===2)return a[1]}return"Other"}function N1(s=Wn()){return/firefox\//i.test(s)}function D1(s=Wn()){const e=s.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function U1(s=Wn()){return/crios\//i.test(s)}function L1(s=Wn()){return/iemobile/i.test(s)}function O1(s=Wn()){return/android/i.test(s)}function I1(s=Wn()){return/blackberry/i.test(s)}function P1(s=Wn()){return/webos/i.test(s)}function t_(s=Wn()){return/iphone|ipad|ipod/i.test(s)||/macintosh/i.test(s)&&/mobile/i.test(s)}function tO(s=Wn()){var e;return t_(s)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function nO(){return hU()&&document.documentMode===10}function z1(s=Wn()){return t_(s)||O1(s)||P1(s)||I1(s)||/windows phone/i.test(s)||L1(s)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function B1(s,e=[]){let n;switch(s){case"Browser":n=sS(Wn());break;case"Worker":n=`${sS(Wn())}-${s}`;break;default:n=s}const a=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Lc}/${a}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iO{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const a=c=>new Promise((d,h)=>{try{const p=e(c);d(p)}catch(p){h(p)}});a.onAbort=n,this.queue.push(a);const l=this.queue.length-1;return()=>{this.queue[l]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const a of this.queue)await a(e),a.onAbort&&n.push(a.onAbort)}catch(a){n.reverse();for(const l of n)try{l()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:a==null?void 0:a.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function aO(s,e={}){return Qa(s,"GET","/v2/passwordPolicy",qs(s,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sO=6;class rO{constructor(e){var n,a,l,c;const d=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=d.minPasswordLength)!==null&&n!==void 0?n:sO,d.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=d.maxPasswordLength),d.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=d.containsLowercaseCharacter),d.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=d.containsUppercaseCharacter),d.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=d.containsNumericCharacter),d.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=d.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(l=(a=e.allowedNonAlphanumericCharacters)===null||a===void 0?void 0:a.join(""))!==null&&l!==void 0?l:"",this.forceUpgradeOnSignin=(c=e.forceUpgradeOnSignin)!==null&&c!==void 0?c:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,a,l,c,d,h;const p={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,p),this.validatePasswordCharacterOptions(e,p),p.isValid&&(p.isValid=(n=p.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),p.isValid&&(p.isValid=(a=p.meetsMaxPasswordLength)!==null&&a!==void 0?a:!0),p.isValid&&(p.isValid=(l=p.containsLowercaseLetter)!==null&&l!==void 0?l:!0),p.isValid&&(p.isValid=(c=p.containsUppercaseLetter)!==null&&c!==void 0?c:!0),p.isValid&&(p.isValid=(d=p.containsNumericCharacter)!==null&&d!==void 0?d:!0),p.isValid&&(p.isValid=(h=p.containsNonAlphanumericCharacter)!==null&&h!==void 0?h:!0),p}validatePasswordLengthOptions(e,n){const a=this.customStrengthOptions.minPasswordLength,l=this.customStrengthOptions.maxPasswordLength;a&&(n.meetsMinPasswordLength=e.length>=a),l&&(n.meetsMaxPasswordLength=e.length<=l)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let a;for(let l=0;l<e.length;l++)a=e.charAt(l),this.updatePasswordCharacterOptionsStatuses(n,a>="a"&&a<="z",a>="A"&&a<="Z",a>="0"&&a<="9",this.allowedNonAlphanumericCharacters.includes(a))}updatePasswordCharacterOptionsStatuses(e,n,a,l,c){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=a)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=l)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=c))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oO{constructor(e,n,a,l){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=a,this.config=l,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new rS(this),this.idTokenSubscription=new rS(this),this.beforeStateQueue=new iO(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=M1,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=l.sdkClientVersion,this._persistenceManagerAvailable=new Promise(c=>this._resolvePersistenceManagerAvailable=c)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=ja(n)),this._initializationPromise=this.queue(async()=>{var a,l,c;if(!this._deleted&&(this.persistenceManager=await $o.create(this,e),(a=this._resolvePersistenceManagerAvailable)===null||a===void 0||a.call(this),!this._deleted)){if(!((l=this._popupRedirectResolver)===null||l===void 0)&&l._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((c=this.currentUser)===null||c===void 0?void 0:c.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await ed(this,{idToken:e}),a=await Ki._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(a)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(Li(this.app)){const d=this.app.settings.authIdToken;return d?new Promise(h=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(d).then(h,h))}):this.directlySetCurrentUser(null)}const a=await this.assertedPersistence.getCurrentUser();let l=a,c=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const d=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,h=l==null?void 0:l._redirectEventId,p=await this.tryRedirectSignIn(e);(!d||d===h)&&(p!=null&&p.user)&&(l=p.user,c=!0)}if(!l)return this.directlySetCurrentUser(null);if(!l._redirectEventId){if(c)try{await this.beforeStateQueue.runMiddleware(l)}catch(d){l=a,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(d))}return l?this.reloadAndSetCurrentUserOrClear(l):this.directlySetCurrentUser(null)}return ut(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===l._redirectEventId?this.directlySetCurrentUser(l):this.reloadAndSetCurrentUserOrClear(l)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await td(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=FL()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Li(this.app))return Promise.reject(Wa(this));const n=e?_a(e):null;return n&&ut(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&ut(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Li(this.app)?Promise.reject(Wa(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Li(this.app)?Promise.reject(Wa(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ja(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await aO(this),n=new rO(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Dc("auth","Firebase",e())}onAuthStateChanged(e,n,a){return this.registerStateListener(this.authStateSubscription,e,n,a)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,a){return this.registerStateListener(this.idTokenSubscription,e,n,a)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const a=this.onAuthStateChanged(()=>{a(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),a={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(a.tenantId=this.tenantId),await eO(this,a)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const a=await this.getOrInitRedirectPersistenceManager(n);return e===null?a.removeCurrentUser():a.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&ja(e)||this._popupRedirectResolver;ut(n,this,"argument-error"),this.redirectPersistenceManager=await $o.create(this,[ja(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,a;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((a=this.redirectUser)===null||a===void 0?void 0:a._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const a=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==a&&(this.lastNotifiedUid=a,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,a,l){if(this._deleted)return()=>{};const c=typeof n=="function"?n:n.next.bind(n);let d=!1;const h=this._isInitialized?Promise.resolve():this._initializationPromise;if(ut(h,this,"internal-error"),h.then(()=>{d||c(this.currentUser)}),typeof n=="function"){const p=e.addObserver(n,a,l);return()=>{d=!0,p()}}else{const p=e.addObserver(n);return()=>{d=!0,p()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ut(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=B1(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const a=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());a&&(n["X-Firebase-Client"]=a);const l=await this._getAppCheckToken();return l&&(n["X-Firebase-AppCheck"]=l),n}async _getAppCheckToken(){var e;if(Li(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n!=null&&n.error&&IL(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function Ws(s){return _a(s)}class rS{constructor(e){this.auth=e,this.observer=null,this.addObserver=yU(n=>this.observer=n)}get next(){return ut(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let dd={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function lO(s){dd=s}function F1(s){return dd.loadJS(s)}function cO(){return dd.recaptchaEnterpriseScript}function uO(){return dd.gapiScript}function fO(s){return`__${s}${Math.floor(Math.random()*1e6)}`}class dO{constructor(){this.enterprise=new hO}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class hO{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const pO="recaptcha-enterprise",H1="NO_RECAPTCHA";class mO{constructor(e){this.type=pO,this.auth=Ws(e)}async verify(e="verify",n=!1){async function a(c){if(!n){if(c.tenantId==null&&c._agentRecaptchaConfig!=null)return c._agentRecaptchaConfig.siteKey;if(c.tenantId!=null&&c._tenantRecaptchaConfigs[c.tenantId]!==void 0)return c._tenantRecaptchaConfigs[c.tenantId].siteKey}return new Promise(async(d,h)=>{qL(c,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(p=>{if(p.recaptchaKey===void 0)h(new Error("recaptcha Enterprise site key undefined"));else{const m=new XL(p);return c.tenantId==null?c._agentRecaptchaConfig=m:c._tenantRecaptchaConfigs[c.tenantId]=m,d(m.siteKey)}}).catch(p=>{h(p)})})}function l(c,d,h){const p=window.grecaptcha;tS(p)?p.enterprise.ready(()=>{p.enterprise.execute(c,{action:e}).then(m=>{d(m)}).catch(()=>{d(H1)})}):h(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new dO().execute("siteKey",{action:"verify"}):new Promise((c,d)=>{a(this.auth).then(h=>{if(!n&&tS(window.grecaptcha))l(h,c,d);else{if(typeof window>"u"){d(new Error("RecaptchaVerifier is only supported in browser"));return}let p=cO();p.length!==0&&(p+=h),F1(p).then(()=>{l(h,c,d)}).catch(m=>{d(m)})}}).catch(h=>{d(h)})})}}async function oS(s,e,n,a=!1,l=!1){const c=new mO(s);let d;if(l)d=H1;else try{d=await c.verify(n)}catch{d=await c.verify(n,!0)}const h=Object.assign({},e);if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in h){const p=h.phoneEnrollmentInfo.phoneNumber,m=h.phoneEnrollmentInfo.recaptchaToken;Object.assign(h,{phoneEnrollmentInfo:{phoneNumber:p,recaptchaToken:m,captchaResponse:d,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in h){const p=h.phoneSignInInfo.recaptchaToken;Object.assign(h,{phoneSignInInfo:{recaptchaToken:p,captchaResponse:d,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return h}return a?Object.assign(h,{captchaResp:d}):Object.assign(h,{captchaResponse:d}),Object.assign(h,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(h,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),h}async function Ng(s,e,n,a,l){var c;if(!((c=s._getRecaptchaConfig())===null||c===void 0)&&c.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const d=await oS(s,e,n,n==="getOobCode");return a(s,d)}else return a(s,e).catch(async d=>{if(d.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const h=await oS(s,e,n,n==="getOobCode");return a(s,h)}else return Promise.reject(d)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gO(s,e){const n=x1(s,"auth");if(n.isInitialized()){const l=n.getImmediate(),c=n.getOptions();if(ol(c,e??{}))return l;Ii(l,"already-initialized")}return n.initialize({options:e})}function _O(s,e){const n=(e==null?void 0:e.persistence)||[],a=(Array.isArray(n)?n:[n]).map(ja);e!=null&&e.errorMap&&s._updateErrorMap(e.errorMap),s._initializeWithPersistence(a,e==null?void 0:e.popupRedirectResolver)}function vO(s,e,n){const a=Ws(s);ut(/^https?:\/\//.test(e),a,"invalid-emulator-scheme");const l=!1,c=k1(e),{host:d,port:h}=xO(e),p=h===null?"":`:${h}`,m={url:`${c}//${d}${p}/`},g=Object.freeze({host:d,port:h,protocol:c.replace(":",""),options:Object.freeze({disableWarnings:l})});if(!a._canInitEmulator){ut(a.config.emulator&&a.emulatorConfig,a,"emulator-config-failed"),ut(ol(m,a.config.emulator)&&ol(g,a.emulatorConfig),a,"emulator-config-failed");return}a.config.emulator=m,a.emulatorConfig=g,a.settings.appVerificationDisabledForTesting=!0,fd(d)?(sU(`${c}//${d}${p}`),lU("Auth",!0)):yO()}function k1(s){const e=s.indexOf(":");return e<0?"":s.substr(0,e+1)}function xO(s){const e=k1(s),n=/(\/\/)?([^?#/]+)/.exec(s.substr(e.length));if(!n)return{host:"",port:null};const a=n[2].split("@").pop()||"",l=/^(\[[^\]]+\])(:|$)/.exec(a);if(l){const c=l[1];return{host:c,port:lS(a.substr(c.length+1))}}else{const[c,d]=a.split(":");return{host:c,port:lS(d)}}}function lS(s){if(!s)return null;const e=Number(s);return isNaN(e)?null:e}function yO(){function s(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",s):s())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class n_{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Ga("not implemented")}_getIdTokenResponse(e){return Ga("not implemented")}_linkToIdToken(e,n){return Ga("not implemented")}_getReauthenticationResolver(e){return Ga("not implemented")}}async function bO(s,e){return Qa(s,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function SO(s,e){return Ic(s,"POST","/v1/accounts:signInWithPassword",qs(s,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function EO(s,e){return Ic(s,"POST","/v1/accounts:signInWithEmailLink",qs(s,e))}async function MO(s,e){return Ic(s,"POST","/v1/accounts:signInWithEmailLink",qs(s,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ac extends n_{constructor(e,n,a,l=null){super("password",a),this._email=e,this._password=n,this._tenantId=l}static _fromEmailAndPassword(e,n){return new Ac(e,n,"password")}static _fromEmailAndCode(e,n,a=null){return new Ac(e,n,"emailLink",a)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ng(e,n,"signInWithPassword",SO);case"emailLink":return EO(e,{email:this._email,oobCode:this._password});default:Ii(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const a={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ng(e,a,"signUpPassword",bO);case"emailLink":return MO(e,{idToken:n,email:this._email,oobCode:this._password});default:Ii(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Jo(s,e){return Ic(s,"POST","/v1/accounts:signInWithIdp",qs(s,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const TO="http://localhost";class Or extends n_{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Or(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Ii("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:a,signInMethod:l}=n,c=Kg(n,["providerId","signInMethod"]);if(!a||!l)return null;const d=new Or(a,l);return d.idToken=c.idToken||void 0,d.accessToken=c.accessToken||void 0,d.secret=c.secret,d.nonce=c.nonce,d.pendingToken=c.pendingToken||null,d}_getIdTokenResponse(e){const n=this.buildRequest();return Jo(e,n)}_linkToIdToken(e,n){const a=this.buildRequest();return a.idToken=n,Jo(e,a)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Jo(e,n)}buildRequest(){const e={requestUri:TO,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Uc(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function AO(s){switch(s){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function wO(s){const e=pc(mc(s)).link,n=e?pc(mc(e)).deep_link_id:null,a=pc(mc(s)).deep_link_id;return(a?pc(mc(a)).link:null)||a||n||e||s}class i_{constructor(e){var n,a,l,c,d,h;const p=pc(mc(e)),m=(n=p.apiKey)!==null&&n!==void 0?n:null,g=(a=p.oobCode)!==null&&a!==void 0?a:null,_=AO((l=p.mode)!==null&&l!==void 0?l:null);ut(m&&g&&_,"argument-error"),this.apiKey=m,this.operation=_,this.code=g,this.continueUrl=(c=p.continueUrl)!==null&&c!==void 0?c:null,this.languageCode=(d=p.lang)!==null&&d!==void 0?d:null,this.tenantId=(h=p.tenantId)!==null&&h!==void 0?h:null}static parseLink(e){const n=wO(e);try{return new i_(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dl{constructor(){this.providerId=dl.PROVIDER_ID}static credential(e,n){return Ac._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const a=i_.parseLink(n);return ut(a,"argument-error"),Ac._fromEmailAndCode(e,a.code,a.tenantId)}}dl.PROVIDER_ID="password";dl.EMAIL_PASSWORD_SIGN_IN_METHOD="password";dl.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class a_{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pc extends a_{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Is extends Pc{constructor(){super("facebook.com")}static credential(e){return Or._fromParams({providerId:Is.PROVIDER_ID,signInMethod:Is.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Is.credentialFromTaggedObject(e)}static credentialFromError(e){return Is.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Is.credential(e.oauthAccessToken)}catch{return null}}}Is.FACEBOOK_SIGN_IN_METHOD="facebook.com";Is.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ha extends Pc{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Or._fromParams({providerId:Ha.PROVIDER_ID,signInMethod:Ha.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Ha.credentialFromTaggedObject(e)}static credentialFromError(e){return Ha.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:a}=e;if(!n&&!a)return null;try{return Ha.credential(n,a)}catch{return null}}}Ha.GOOGLE_SIGN_IN_METHOD="google.com";Ha.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ps extends Pc{constructor(){super("github.com")}static credential(e){return Or._fromParams({providerId:Ps.PROVIDER_ID,signInMethod:Ps.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ps.credentialFromTaggedObject(e)}static credentialFromError(e){return Ps.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ps.credential(e.oauthAccessToken)}catch{return null}}}Ps.GITHUB_SIGN_IN_METHOD="github.com";Ps.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zs extends Pc{constructor(){super("twitter.com")}static credential(e,n){return Or._fromParams({providerId:zs.PROVIDER_ID,signInMethod:zs.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return zs.credentialFromTaggedObject(e)}static credentialFromError(e){return zs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:a}=e;if(!n||!a)return null;try{return zs.credential(n,a)}catch{return null}}}zs.TWITTER_SIGN_IN_METHOD="twitter.com";zs.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function CO(s,e){return Ic(s,"POST","/v1/accounts:signUp",qs(s,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ir{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,a,l=!1){const c=await Ki._fromIdTokenResponse(e,a,l),d=cS(a);return new Ir({user:c,providerId:d,_tokenResponse:a,operationType:n})}static async _forOperation(e,n,a){await e._updateTokensIfNecessary(a,!0);const l=cS(a);return new Ir({user:e,providerId:l,_tokenResponse:a,operationType:n})}}function cS(s){return s.providerId?s.providerId:"phoneNumber"in s?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nd extends Xs{constructor(e,n,a,l){var c;super(n.code,n.message),this.operationType=a,this.user=l,Object.setPrototypeOf(this,nd.prototype),this.customData={appName:e.name,tenantId:(c=e.tenantId)!==null&&c!==void 0?c:void 0,_serverResponse:n.customData._serverResponse,operationType:a}}static _fromErrorAndOperation(e,n,a,l){return new nd(e,n,a,l)}}function V1(s,e,n,a){return(e==="reauthenticate"?n._getReauthenticationResolver(s):n._getIdTokenResponse(s)).catch(c=>{throw c.code==="auth/multi-factor-auth-required"?nd._fromErrorAndOperation(s,c,e,a):c})}async function RO(s,e,n=!1){const a=await cl(s,e._linkToIdToken(s.auth,await s.getIdToken()),n);return Ir._forOperation(s,"link",a)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function NO(s,e,n=!1){const{auth:a}=s;if(Li(a.app))return Promise.reject(Wa(a));const l="reauthenticate";try{const c=await cl(s,V1(a,l,e,s),n);ut(c.idToken,a,"internal-error");const d=e_(c.idToken);ut(d,a,"internal-error");const{sub:h}=d;return ut(s.uid===h,a,"user-mismatch"),Ir._forOperation(s,l,c)}catch(c){throw(c==null?void 0:c.code)==="auth/user-not-found"&&Ii(a,"user-mismatch"),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function G1(s,e,n=!1){if(Li(s.app))return Promise.reject(Wa(s));const a="signIn",l=await V1(s,a,e),c=await Ir._fromIdTokenResponse(s,a,l);return n||await s._updateCurrentUser(c.user),c}async function DO(s,e){return G1(Ws(s),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function j1(s){const e=Ws(s);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function UO(s,e,n){if(Li(s.app))return Promise.reject(Wa(s));const a=Ws(s),d=await Ng(a,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",CO).catch(p=>{throw p.code==="auth/password-does-not-meet-requirements"&&j1(s),p}),h=await Ir._fromIdTokenResponse(a,"signIn",d);return await a._updateCurrentUser(h.user),h}function LO(s,e,n){return Li(s.app)?Promise.reject(Wa(s)):DO(_a(s),dl.credential(e,n)).catch(async a=>{throw a.code==="auth/password-does-not-meet-requirements"&&j1(s),a})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function OO(s,e){return Qa(s,"POST","/v1/accounts:update",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function IO(s,{displayName:e,photoURL:n}){if(e===void 0&&n===void 0)return;const a=_a(s),c={idToken:await a.getIdToken(),displayName:e,photoUrl:n,returnSecureToken:!0},d=await cl(a,OO(a.auth,c));a.displayName=d.displayName||null,a.photoURL=d.photoUrl||null;const h=a.providerData.find(({providerId:p})=>p==="password");h&&(h.displayName=a.displayName,h.photoURL=a.photoURL),await a._updateTokensIfNecessary(d)}function PO(s,e,n,a){return _a(s).onIdTokenChanged(e,n,a)}function zO(s,e,n){return _a(s).beforeAuthStateChanged(e,n)}function BO(s,e,n,a){return _a(s).onAuthStateChanged(e,n,a)}function FO(s){return _a(s).signOut()}const id="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class X1{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(id,"1"),this.storage.removeItem(id),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const HO=1e3,kO=10;class q1 extends X1{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=z1(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const a=this.storage.getItem(n),l=this.localCache[n];a!==l&&e(n,l,a)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((d,h,p)=>{this.notifyListeners(d,p)});return}const a=e.key;n?this.detachListener():this.stopPolling();const l=()=>{const d=this.storage.getItem(a);!n&&this.localCache[a]===d||this.notifyListeners(a,d)},c=this.storage.getItem(a);nO()&&c!==e.newValue&&e.newValue!==e.oldValue?setTimeout(l,kO):l()}notifyListeners(e,n){this.localCache[e]=n;const a=this.listeners[e];if(a)for(const l of Array.from(a))l(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,a)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:a}),!0)})},HO)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}q1.type="LOCAL";const VO=q1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class W1 extends X1{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}W1.type="SESSION";const Y1=W1;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GO(s){return Promise.all(s.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hd{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(l=>l.isListeningto(e));if(n)return n;const a=new hd(e);return this.receivers.push(a),a}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:a,eventType:l,data:c}=n.data,d=this.handlersMap[l];if(!(d!=null&&d.size))return;n.ports[0].postMessage({status:"ack",eventId:a,eventType:l});const h=Array.from(d).map(async m=>m(n.origin,c)),p=await GO(h);n.ports[0].postMessage({status:"done",eventId:a,eventType:l,response:p})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}hd.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function s_(s="",e=10){let n="";for(let a=0;a<e;a++)n+=Math.floor(Math.random()*10);return s+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jO{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,a=50){const l=typeof MessageChannel<"u"?new MessageChannel:null;if(!l)throw new Error("connection_unavailable");let c,d;return new Promise((h,p)=>{const m=s_("",20);l.port1.start();const g=setTimeout(()=>{p(new Error("unsupported_event"))},a);d={messageChannel:l,onMessage(_){const v=_;if(v.data.eventId===m)switch(v.data.status){case"ack":clearTimeout(g),c=setTimeout(()=>{p(new Error("timeout"))},3e3);break;case"done":clearTimeout(c),h(v.data.response);break;default:clearTimeout(g),clearTimeout(c),p(new Error("invalid_response"));break}}},this.handlers.add(d),l.port1.addEventListener("message",d.onMessage),this.target.postMessage({eventType:e,eventId:m,data:n},[l.port2])}).finally(()=>{d&&this.removeMessageHandler(d)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ma(){return window}function XO(s){ma().location.href=s}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Z1(){return typeof ma().WorkerGlobalScope<"u"&&typeof ma().importScripts=="function"}async function qO(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function WO(){var s;return((s=navigator==null?void 0:navigator.serviceWorker)===null||s===void 0?void 0:s.controller)||null}function YO(){return Z1()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const K1="firebaseLocalStorageDb",ZO=1,ad="firebaseLocalStorage",Q1="fbase_key";class zc{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function pd(s,e){return s.transaction([ad],e?"readwrite":"readonly").objectStore(ad)}function KO(){const s=indexedDB.deleteDatabase(K1);return new zc(s).toPromise()}function Dg(){const s=indexedDB.open(K1,ZO);return new Promise((e,n)=>{s.addEventListener("error",()=>{n(s.error)}),s.addEventListener("upgradeneeded",()=>{const a=s.result;try{a.createObjectStore(ad,{keyPath:Q1})}catch(l){n(l)}}),s.addEventListener("success",async()=>{const a=s.result;a.objectStoreNames.contains(ad)?e(a):(a.close(),await KO(),e(await Dg()))})})}async function uS(s,e,n){const a=pd(s,!0).put({[Q1]:e,value:n});return new zc(a).toPromise()}async function QO(s,e){const n=pd(s,!1).get(e),a=await new zc(n).toPromise();return a===void 0?null:a.value}function fS(s,e){const n=pd(s,!0).delete(e);return new zc(n).toPromise()}const $O=800,JO=3;class $1{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Dg(),this.db)}async _withRetries(e){let n=0;for(;;)try{const a=await this._openDb();return await e(a)}catch(a){if(n++>JO)throw a;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Z1()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=hd._getInstance(YO()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await qO(),!this.activeServiceWorker)return;this.sender=new jO(this.activeServiceWorker);const a=await this.sender._send("ping",{},800);a&&!((e=a[0])===null||e===void 0)&&e.fulfilled&&!((n=a[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||WO()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Dg();return await uS(e,id,"1"),await fS(e,id),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(a=>uS(a,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(a=>QO(a,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>fS(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(l=>{const c=pd(l,!1).getAll();return new zc(c).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],a=new Set;if(e.length!==0)for(const{fbase_key:l,value:c}of e)a.add(l),JSON.stringify(this.localCache[l])!==JSON.stringify(c)&&(this.notifyListeners(l,c),n.push(l));for(const l of Object.keys(this.localCache))this.localCache[l]&&!a.has(l)&&(this.notifyListeners(l,null),n.push(l));return n}notifyListeners(e,n){this.localCache[e]=n;const a=this.listeners[e];if(a)for(const l of Array.from(a))l(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),$O)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}$1.type="LOCAL";const eI=$1;new Oc(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function J1(s,e){return e?ja(e):(ut(s._popupRedirectResolver,s,"argument-error"),s._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class r_ extends n_{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Jo(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Jo(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Jo(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function tI(s){return G1(s.auth,new r_(s),s.bypassAuthState)}function nI(s){const{auth:e,user:n}=s;return ut(n,e,"internal-error"),NO(n,new r_(s),s.bypassAuthState)}async function iI(s){const{auth:e,user:n}=s;return ut(n,e,"internal-error"),RO(n,new r_(s),s.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eE{constructor(e,n,a,l,c=!1){this.auth=e,this.resolver=a,this.user=l,this.bypassAuthState=c,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(a){this.reject(a)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:a,postBody:l,tenantId:c,error:d,type:h}=e;if(d){this.reject(d);return}const p={auth:this.auth,requestUri:n,sessionId:a,tenantId:c||void 0,postBody:l||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(h)(p))}catch(m){this.reject(m)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return tI;case"linkViaPopup":case"linkViaRedirect":return iI;case"reauthViaPopup":case"reauthViaRedirect":return nI;default:Ii(this.auth,"internal-error")}}resolve(e){Ka(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Ka(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aI=new Oc(2e3,1e4);async function sI(s,e,n){if(Li(s.app))return Promise.reject($i(s,"operation-not-supported-in-this-environment"));const a=Ws(s);PL(s,e,a_);const l=J1(a,n);return new Rr(a,"signInViaPopup",e,l).executeNotNull()}class Rr extends eE{constructor(e,n,a,l,c){super(e,n,l,c),this.provider=a,this.authWindow=null,this.pollId=null,Rr.currentPopupAction&&Rr.currentPopupAction.cancel(),Rr.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ut(e,this.auth,"internal-error"),e}async onExecution(){Ka(this.filter.length===1,"Popup operations only handle one event");const e=s_();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject($i(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject($i(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Rr.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,a;if(!((a=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||a===void 0)&&a.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject($i(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,aI.get())};e()}}Rr.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rI="pendingRedirect",qf=new Map;class oI extends eE{constructor(e,n,a=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,a),this.eventId=null}async execute(){let e=qf.get(this.auth._key());if(!e){try{const a=await lI(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(a)}catch(n){e=()=>Promise.reject(n)}qf.set(this.auth._key(),e)}return this.bypassAuthState||qf.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function lI(s,e){const n=fI(e),a=uI(s);if(!await a._isAvailable())return!1;const l=await a._get(n)==="true";return await a._remove(n),l}function cI(s,e){qf.set(s._key(),e)}function uI(s){return ja(s._redirectPersistence)}function fI(s){return Xf(rI,s.config.apiKey,s.name)}async function dI(s,e,n=!1){if(Li(s.app))return Promise.reject(Wa(s));const a=Ws(s),l=J1(a,e),d=await new oI(a,l,n).execute();return d&&!n&&(delete d.user._redirectEventId,await a._persistUserIfCurrent(d.user),await a._setRedirectUser(null,e)),d}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hI=600*1e3;class pI{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(a=>{this.isEventForConsumer(e,a)&&(n=!0,this.sendToConsumer(e,a),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!mI(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var a;if(e.error&&!tE(e)){const l=((a=e.error.code)===null||a===void 0?void 0:a.split("auth/")[1])||"internal-error";n.onError($i(this.auth,l))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const a=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&a}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=hI&&this.cachedEventUids.clear(),this.cachedEventUids.has(dS(e))}saveEventToCache(e){this.cachedEventUids.add(dS(e)),this.lastProcessedEventTime=Date.now()}}function dS(s){return[s.type,s.eventId,s.sessionId,s.tenantId].filter(e=>e).join("-")}function tE({type:s,error:e}){return s==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function mI(s){switch(s.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return tE(s);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gI(s,e={}){return Qa(s,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _I=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,vI=/^https?/;async function xI(s){if(s.config.emulator)return;const{authorizedDomains:e}=await gI(s);for(const n of e)try{if(yI(n))return}catch{}Ii(s,"unauthorized-domain")}function yI(s){const e=Cg(),{protocol:n,hostname:a}=new URL(e);if(s.startsWith("chrome-extension://")){const d=new URL(s);return d.hostname===""&&a===""?n==="chrome-extension:"&&s.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&d.hostname===a}if(!vI.test(n))return!1;if(_I.test(s))return a===s;const l=s.replace(/\./g,"\\.");return new RegExp("^(.+\\."+l+"|"+l+")$","i").test(a)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bI=new Oc(3e4,6e4);function hS(){const s=ma().___jsl;if(s!=null&&s.H){for(const e of Object.keys(s.H))if(s.H[e].r=s.H[e].r||[],s.H[e].L=s.H[e].L||[],s.H[e].r=[...s.H[e].L],s.CP)for(let n=0;n<s.CP.length;n++)s.CP[n]=null}}function SI(s){return new Promise((e,n)=>{var a,l,c;function d(){hS(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{hS(),n($i(s,"network-request-failed"))},timeout:bI.get()})}if(!((l=(a=ma().gapi)===null||a===void 0?void 0:a.iframes)===null||l===void 0)&&l.Iframe)e(gapi.iframes.getContext());else if(!((c=ma().gapi)===null||c===void 0)&&c.load)d();else{const h=fO("iframefcb");return ma()[h]=()=>{gapi.load?d():n($i(s,"network-request-failed"))},F1(`${uO()}?onload=${h}`).catch(p=>n(p))}}).catch(e=>{throw Wf=null,e})}let Wf=null;function EI(s){return Wf=Wf||SI(s),Wf}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const MI=new Oc(5e3,15e3),TI="__/auth/iframe",AI="emulator/auth/iframe",wI={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},CI=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function RI(s){const e=s.config;ut(e.authDomain,s,"auth-domain-config-required");const n=e.emulator?Jg(e,AI):`https://${s.config.authDomain}/${TI}`,a={apiKey:e.apiKey,appName:s.name,v:Lc},l=CI.get(s.config.apiHost);l&&(a.eid=l);const c=s._getFrameworks();return c.length&&(a.fw=c.join(",")),`${n}?${Uc(a).slice(1)}`}async function NI(s){const e=await EI(s),n=ma().gapi;return ut(n,s,"internal-error"),e.open({where:document.body,url:RI(s),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:wI,dontclear:!0},a=>new Promise(async(l,c)=>{await a.restyle({setHideOnLeave:!1});const d=$i(s,"network-request-failed"),h=ma().setTimeout(()=>{c(d)},MI.get());function p(){ma().clearTimeout(h),l(a)}a.ping(p).then(p,()=>{c(d)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const DI={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},UI=500,LI=600,OI="_blank",II="http://localhost";class pS{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function PI(s,e,n,a=UI,l=LI){const c=Math.max((window.screen.availHeight-l)/2,0).toString(),d=Math.max((window.screen.availWidth-a)/2,0).toString();let h="";const p=Object.assign(Object.assign({},DI),{width:a.toString(),height:l.toString(),top:c,left:d}),m=Wn().toLowerCase();n&&(h=U1(m)?OI:n),N1(m)&&(e=e||II,p.scrollbars="yes");const g=Object.entries(p).reduce((v,[S,M])=>`${v}${S}=${M},`,"");if(tO(m)&&h!=="_self")return zI(e||"",h),new pS(null);const _=window.open(e||"",h,g);ut(_,s,"popup-blocked");try{_.focus()}catch{}return new pS(_)}function zI(s,e){const n=document.createElement("a");n.href=s,n.target=e;const a=document.createEvent("MouseEvent");a.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(a)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const BI="__/auth/handler",FI="emulator/auth/handler",HI=encodeURIComponent("fac");async function mS(s,e,n,a,l,c){ut(s.config.authDomain,s,"auth-domain-config-required"),ut(s.config.apiKey,s,"invalid-api-key");const d={apiKey:s.config.apiKey,appName:s.name,authType:n,redirectUrl:a,v:Lc,eventId:l};if(e instanceof a_){e.setDefaultLanguage(s.languageCode),d.providerId=e.providerId||"",xU(e.getCustomParameters())||(d.customParameters=JSON.stringify(e.getCustomParameters()));for(const[g,_]of Object.entries({}))d[g]=_}if(e instanceof Pc){const g=e.getScopes().filter(_=>_!=="");g.length>0&&(d.scopes=g.join(","))}s.tenantId&&(d.tid=s.tenantId);const h=d;for(const g of Object.keys(h))h[g]===void 0&&delete h[g];const p=await s._getAppCheckToken(),m=p?`#${HI}=${encodeURIComponent(p)}`:"";return`${kI(s)}?${Uc(h).slice(1)}${m}`}function kI({config:s}){return s.emulator?Jg(s,FI):`https://${s.authDomain}/${BI}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Um="webStorageSupport";class VI{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Y1,this._completeRedirectFn=dI,this._overrideRedirectResult=cI}async _openPopup(e,n,a,l){var c;Ka((c=this.eventManagers[e._key()])===null||c===void 0?void 0:c.manager,"_initialize() not called before _openPopup()");const d=await mS(e,n,a,Cg(),l);return PI(e,d,s_())}async _openRedirect(e,n,a,l){await this._originValidation(e);const c=await mS(e,n,a,Cg(),l);return XO(c),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:l,promise:c}=this.eventManagers[n];return l?Promise.resolve(l):(Ka(c,"If manager is not set, promise should be"),c)}const a=this.initAndGetManager(e);return this.eventManagers[n]={promise:a},a.catch(()=>{delete this.eventManagers[n]}),a}async initAndGetManager(e){const n=await NI(e),a=new pI(e);return n.register("authEvent",l=>(ut(l==null?void 0:l.authEvent,e,"invalid-auth-event"),{status:a.onEvent(l.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:a},this.iframes[e._key()]=n,a}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Um,{type:Um},l=>{var c;const d=(c=l==null?void 0:l[0])===null||c===void 0?void 0:c[Um];d!==void 0&&n(!!d),Ii(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=xI(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return z1()||D1()||t_()}}const GI=VI;var gS="@firebase/auth",_S="1.10.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jI{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(a=>{e((a==null?void 0:a.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){ut(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function XI(s){switch(s){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function qI(s){Mc(new ll("auth",(e,{options:n})=>{const a=e.getProvider("app").getImmediate(),l=e.getProvider("heartbeat"),c=e.getProvider("app-check-internal"),{apiKey:d,authDomain:h}=a.options;ut(d&&!d.includes(":"),"invalid-api-key",{appName:a.name});const p={apiKey:d,authDomain:h,clientPlatform:s,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:B1(s)},m=new oO(a,l,c,p);return _O(m,n),m},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,a)=>{e.getProvider("auth-internal").initialize()})),Mc(new ll("auth-internal",e=>{const n=Ws(e.getProvider("auth").getImmediate());return(a=>new jI(a))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ko(gS,_S,XI(s)),Ko(gS,_S,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WI=300,YI=m1("authIdTokenMaxAge")||WI;let vS=null;const ZI=s=>async e=>{const n=e&&await e.getIdTokenResult(),a=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(a&&a>YI)return;const l=n==null?void 0:n.token;vS!==l&&(vS=l,await fetch(s,{method:l?"POST":"DELETE",headers:l?{Authorization:`Bearer ${l}`}:{}}))};function KI(s=bL()){const e=x1(s,"auth");if(e.isInitialized())return e.getImmediate();const n=gO(s,{popupRedirectResolver:GI,persistence:[eI,VO,Y1]}),a=m1("authTokenSyncURL");if(a&&typeof isSecureContext=="boolean"&&isSecureContext){const c=new URL(a,location.origin);if(location.origin===c.origin){const d=ZI(c.toString());zO(n,d,()=>d(n.currentUser)),PO(n,h=>d(h))}}const l=iU("auth");return l&&vO(n,`http://${l}`),n}function QI(){var s,e;return(e=(s=document.getElementsByTagName("head"))===null||s===void 0?void 0:s[0])!==null&&e!==void 0?e:document}lO({loadJS(s){return new Promise((e,n)=>{const a=document.createElement("script");a.setAttribute("src",s),a.onload=e,a.onerror=l=>{const c=$i("internal-error");c.customData=l,n(c)},a.type="text/javascript",a.charset="UTF-8",QI().appendChild(a)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});qI("Browser");let zf=null;function $I(s){if(!s)return null;if(zf)return zf;if(typeof window<"u"&&window.location.hostname==="127.0.0.1"){const n=new URL(window.location.href);return n.hostname="localhost",window.location.replace(n.toString()),null}const e=Kb().length>0?Kb()[0]:y1(s);return zf=KI(e),zf}function JI(s,e){return s?BO(s,e):()=>{}}async function eP(s,e,n){return LO(s,e,n)}async function tP(s,e,n,a){const l=await UO(s,n,a);return e&&await IO(l.user,{displayName:e}),l.user}async function nP(s){const e=new Ha;return e.setCustomParameters({prompt:"select_account"}),sI(s,e)}async function iP(s){s&&await FO(s)}function xS(s){const e=(s==null?void 0:s.code)||"";return{"auth/invalid-credential":"Incorrect email or password.","auth/user-not-found":"No account found with that email.","auth/wrong-password":"Incorrect password.","auth/email-already-in-use":"An account with that email already exists.","auth/weak-password":"Password should be at least 6 characters.","auth/invalid-email":"Please enter a valid email address.","auth/popup-closed-by-user":"Google sign-in popup was closed before completing.","auth/unauthorized-domain":"This hostname is not authorized in Firebase Auth. Open localhost:8000 or your authorized domain."}[e]||(s==null?void 0:s.message)||"Authentication failed."}function aP(s,e){const n=new Set;for(const c of(s==null?void 0:s.documents)||[])c.last_studied_at&&n.add(c.last_studied_at.slice(0,10)),c.uploaded_at&&n.add(c.uploaded_at.slice(0,10));for(const c of(s==null?void 0:s.quiz_history)||[])c.created_at&&n.add(c.created_at.slice(0,10));for(const c of e||[])c.created_at&&n.add(c.created_at.slice(0,10));if(n.size===0)return 0;let a=0;const l=new Date;for(let c=0;c<60;c++){const d=l.toISOString().slice(0,10);if(n.has(d))a+=1,l.setUTCDate(l.getUTCDate()-1);else if(c===0)l.setUTCDate(l.getUTCDate()-1);else break}return a}function sP(){var Br,Ks,$a,R;const[s,e]=we.useState("map"),[n,a]=we.useState(""),[l,c]=we.useState(null),[d,h]=we.useState(!1),[p,m]=we.useState(!1),[g,_]=we.useState(null),[v,S]=we.useState(null),[M,A]=we.useState(!1),[b,y]=we.useState({nodes:[],clusters:[],edges:[]}),[I,P]=we.useState(!1),[U,Z]=we.useState(""),[F,B]=we.useState(null),[W,D]=we.useState(null),[N,G]=we.useState(!1),[fe,oe]=we.useState([]),[ce,he]=we.useState(!1),[K,k]=we.useState(""),[H,de]=we.useState(""),[Se,Ne]=we.useState(5),[Be,Je]=we.useState(!1),[C,Y]=we.useState(!1),ve=we.useRef(null),[pe,De]=we.useState([]),[Ue,He]=we.useState(null),[Ce,Le]=we.useState(null),[St,J]=we.useState(!1),[Jt,ot]=we.useState(""),[nt,Ie]=we.useState(0),[pt,Qe]=we.useState({}),[L,w]=we.useState({}),[re,be]=we.useState(!1),[Me,_e]=we.useState(!1),[We,Oe]=we.useState(null),[Te,mt]=we.useState({summary:{},documents:[],quiz_history:[],clusters:[]}),[Ae,Xe]=we.useState(!1),[it,st]=we.useState(""),[je,dt]=we.useState(null),[Ke,Et]=we.useState(GA),[q,me]=we.useState(null),ae=we.useRef(null),ue=we.useCallback((O,X="dark")=>{c({message:O,tone:X,id:Date.now()})},[]);we.useEffect(()=>{if(!l)return;const O=setTimeout(()=>c(null),2200);return()=>clearTimeout(O)},[l]);const ge=we.useCallback(async()=>!d||!(g!=null&&g.currentUser)?null:g.currentUser.getIdToken(),[d,g]),Pe=we.useCallback(()=>{y({nodes:[],clusters:[],edges:[]}),B(null),D(null),oe([]),De([]),He(null),Le(null),Oe(null),mt({summary:{},documents:[],quiz_history:[],clusters:[]})},[]);we.useEffect(()=>{fetch("/api/health").then(X=>X.ok?X.json():null).then(X=>{X!=null&&X.limits&&Et(Q=>({...Q,maxFileSizeMB:X.limits.max_upload_mb??Q.maxFileSizeMB,maxFilesPerUser:X.limits.max_documents??Q.maxFilesPerUser,maxBatchFiles:X.limits.max_batch_files??Q.maxBatchFiles}))}).catch(()=>{});let O=()=>{};return(async()=>{try{const X=await fetch("/api/auth/config"),Q=X.ok?await X.json():{enabled:!1},V=!!(Q.enabled&&Q.firebase);if(h(V),!V){m(!0);return}const Ee=$I(Q.firebase);_(Ee),O=JI(Ee,Re=>{S(Re),m(!0),Re?A(!1):(Pe(),A(!0))})}catch{m(!0)}})(),()=>O()},[Pe]);const Ye=we.useCallback(async()=>{var Ee,Re,ke;if(!p||d&&!v)return;P(!0),he(!0),Xe(!0),Z(""),k(""),st("");const[O,X,Q,V]=await Promise.allSettled([da("/api/map",{},ge),da("/api/notes",{},ge),da("/api/dashboard",{},ge),da("/api/quiz/clusters",{},ge)]);if(O.status==="fulfilled"?y(O.value):Z(((Ee=O.reason)==null?void 0:Ee.message)||"Failed to load map."),P(!1),X.status==="fulfilled"){const Ve=[...X.value.notes||[]].reverse();oe(Ve)}else k(((Re=X.reason)==null?void 0:Re.message)||"Failed to load chat notes.");he(!1),Q.status==="fulfilled"?mt(Q.value):st(((ke=Q.reason)==null?void 0:ke.message)||"Failed to load library."),Xe(!1),V.status==="fulfilled"&&De(V.value.clusters||[])},[p,d,v,ge]);we.useEffect(()=>{Ye()},[Ye]);const Nt=we.useMemo(()=>{const O=new Map;for(const X of Te.quiz_history||[]){const Q=Number(X.cluster_id),V=O.get(Q)||[];V.push(Number(X.percentage)||0),O.set(Q,V)}return[...pe].map(X=>{const Q=O.get(Number(X.id))||[],V=Q.length>0?Q.reduce((Ee,Re)=>Ee+Re,0)/Q.length:0;return{...X,masteryPct:V}}).sort((X,Q)=>X.masteryPct!==Q.masteryPct?X.masteryPct-Q.masteryPct:(X.review_count||0)-(Q.review_count||0))},[pe,Te.quiz_history]),At=we.useCallback(async O=>{if(d&&!v){A(!0);return}He(O),J(!0),ot(""),Le(null),Ie(0),Qe({}),w({}),Oe(null);try{const X=await da("/api/quiz/generate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cluster_id:O,num_questions:5})},ge);Le(X)}catch(X){ot(X.message||"Failed to generate quiz.")}finally{J(!1)}},[d,v,ge]);we.useEffect(()=>{s==="quiz"&&Nt.length>0&&Ue===null&&!St&&At(Nt[0].id)},[s,Nt,Ue,St,At]);const gt=we.useCallback(async O=>{B(O),D(null),G(!0);try{const X=await da(`/api/chunks/${encodeURIComponent(O.chunk_id)}`,{},ge);D(X)}catch{}finally{G(!1)}},[ge]),Lt=we.useCallback(()=>{ve.current&&(clearInterval(ve.current),ve.current=null),Y(!1),oe(O=>O.map(X=>X.isStreaming?{...X,isStreaming:!1}:X))},[]),rn=we.useCallback(async O=>{const X=(O||"").trim();if(!X||Be)return;if(d&&!v){A(!0),ue("Sign in to ask StudyBuddy","error");return}Lt(),de(""),Je(!0);const Q=`pending-${Date.now()}`;oe(V=>[...V,{id:Q,question:X,answer:"",displayedAnswer:"",citations:[],isPending:!0,isStreaming:!1}]);try{const V=await da("/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:X,top_k:Se})},ge),Ee=V.answer||"",Re=Ee.split(/(\s+)/),ke=V.note_id||Q;Je(!1),Y(!0);let Ve=0;oe($e=>$e.map(qe=>qe.id===Q?{id:ke,question:V.question,answer:Ee,displayedAnswer:"",citations:V.citations||[],isPending:!1,isStreaming:!0}:qe)),ve.current=setInterval(()=>{if(Ve+=2,Ve>=Re.length)clearInterval(ve.current),ve.current=null,Y(!1),oe($e=>$e.map(qe=>qe.id===ke?{...qe,displayedAnswer:Ee,isStreaming:!1}:qe)),Ye();else{const $e=Re.slice(0,Ve).join("");oe(qe=>qe.map(ze=>ze.id===ke?{...ze,displayedAnswer:$e}:ze))}},38)}catch(V){Je(!1),oe(Ee=>Ee.filter(Re=>Re.id!==Q)),de(X),ue(V.message||"Failed to send message","error")}},[Be,d,v,Lt,Se,ge,ue,Ye]),bn=async(O,X)=>{if(!(!Ce||re)){Qe(Q=>({...Q,[O]:X})),be(!0);try{const Q=await da("/api/quiz/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({quiz_id:Ce.quiz_id,question_id:O,answer:X})},ge);w(V=>({...V,[O]:Q}))}catch(Q){ue(Q.message||"Failed to check answer","error")}finally{be(!1)}}},zr=async()=>{if(!(!Ce||Me)){_e(!0);try{const O=await da("/api/quiz/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({quiz_id:Ce.quiz_id,answers:pt})},ge);Oe(O),ue(`Saved quiz score: ${O.score}/${O.total}`),await Ye()}catch(O){ue(O.message||"Failed to save score","error")}finally{_e(!1)}}},ni=we.useCallback(async(O,{stayInCurrentTab:X=!1}={})=>{if(!O||O.length===0)return;if(d&&!v){A(!0),ue("Sign in to upload study notes","error");return}const Q=(Ke==null?void 0:Ke.maxFilesPerUser)??15,V=(Ke==null?void 0:Ke.maxBatchFiles)??3,Ee=((Ke==null?void 0:Ke.maxFileSizeMB)??10)*1024*1024,Re=(Ke==null?void 0:Ke.acceptedExtensions)??[".pdf",".md",".txt"],ke=(Te.documents||[]).length,Ve=Math.max(0,Q-ke);if(Ve<=0){ue(`Upload limit reached (${ke}/${Q} files). Delete a file in Library first.`,"error");return}const $e=Array.from(O);$e.length>V&&ue(`Up to ${V} files can be uploaded at once.`,"error");const qe=$e.slice(0,Math.min(V,Ve));$e.length>Ve&&$e.length<=V&&ue(`Only ${Ve} file slot${Ve===1?"":"s"} left (max ${Q}).`,"error");const ze=[];for(const rt of qe){const Dt=(rt.name||"").toLowerCase();if(!Re.some(Sn=>Dt.endsWith(Sn))){ue(`Unsupported file "${rt.name}". Use PDF, .md, or .txt.`,"error");continue}if(rt.size===0){ue(`"${rt.name}" is empty.`,"error");continue}if(rt.size>Ee){ue(`"${rt.name}" exceeds the ${(Ke==null?void 0:Ke.maxFileSizeMB)??10} MB upload limit.`,"error");continue}ze.push(rt)}if(ze.length!==0){!X&&s!=="ask"&&e("library");for(const rt of ze)try{await YD(rt,ge,(Dt,Ft)=>{dt({filename:rt.name,stage:Dt,progress:Ft})}),ue(`Indexed ${rt.name}`)}catch(Dt){ue(Dt.message||`Failed to upload ${rt.name}`,"error")}dt(null),await Ye()}},[d,v,Ke,Te.documents,s,ge,ue,Ye]),Ys=async O=>{try{await da(`/api/documents/${encodeURIComponent(O)}`,{method:"DELETE"},ge),ue("Document removed"),await Ye()}catch(X){ue(X.message||"Failed to remove document","error")}},va=we.useMemo(()=>{const O=new Map;for(const V of b.nodes||[]){const Ee=O.get(V.doc_id)||new Set;Ee.add(Number(V.cluster_id)),O.set(V.doc_id,Ee)}const X=new Map;for(const V of Nt)V.review_count>0&&X.set(Number(V.id),V.masteryPct);const Q=new Map;for(const[V,Ee]of O.entries()){const Re=[...Ee].map(ke=>X.get(ke)).filter(ke=>typeof ke=="number");Re.length>0&&Q.set(V,Re.reduce((ke,Ve)=>ke+Ve,0)/Re.length)}return Q},[b.nodes,Nt]),Ji=we.useMemo(()=>aP(Te,fe),[Te,fe]),Pi=(O,X)=>{e("ask");const Q=(X||"").slice(0,180).replace(/\s+/g," ").trim();rn(`Explain this concept from ${O.source_file}: "${Q}"`)},ii=O=>{e("quiz"),O!=null&&At(Number(O))},zi=O=>{O&&(me(O.doc_id||null),e("library"))},ea=O=>{if(!O)return;const X=(b.nodes||[]).find(Q=>Q.chunk_id===O.chunk_id);e("map"),X&&gt(X)},Zs={map:E.jsx(kD,{mapData:b,loading:I,error:U,onRetry:Ye,searchQuery:n,selectedNode:F,selectedDetail:W,detailLoading:N,onSelectNode:gt,onCloseInspector:()=>{B(null),D(null)},onAskAbout:Pi,onQuizMe:ii,onOpenUpload:()=>{var O;return(O=ae.current)==null?void 0:O.click()}}),ask:E.jsx(VA,{messages:fe,loading:ce,error:K,onRetry:Ye,hasDocuments:(Te.documents||[]).length>0,documents:Te.documents||[],activeUpload:je,uploadLimits:Ke,inputValue:H,onInputChange:de,topK:Se,onTopKChange:Ne,isSending:Be,isStreaming:C,onSend:rn,onStopStreaming:Lt,onOpenUpload:()=>{var O;return(O=ae.current)==null?void 0:O.click()},onUploadFiles:O=>ni(O,{stayInCurrentTab:!0}),onOpenSource:zi,onShowOnMap:ea,onQuizCluster:ii,onCopySuccess:O=>ue(O)}),quiz:E.jsx("div",{className:"min-h-full p-5 min-[820px]:p-7 max-w-[1040px] mx-auto",children:pe.length===0&&!Ae?E.jsx("div",{className:"h-[65vh] flex items-center justify-center",children:E.jsx(el,{icon:E.jsx(sd,{className:"w-5 h-5"}),title:"No topic clusters to quiz yet",description:"Upload your notes first so StudyBuddy can group topics and generate 5-question practice checks.",ctaLabel:"Upload notes",onCta:()=>{var O;return(O=ae.current)==null?void 0:O.click()}})}):E.jsxs("div",{className:"grid grid-cols-1 min-[820px]:grid-cols-[320px_1fr] gap-5 items-start",children:[E.jsx(jA,{clusters:Nt,selectedClusterId:Ue,onSelectCluster:O=>At(O.id)}),E.jsx(GD,{quiz:Ce,loading:St,error:Jt,onRetry:()=>Ue!==null&&At(Ue),currentIndex:nt,answersMap:pt,feedbackMap:L,checking:re,submitting:Me,completedAttempt:We,onSelectAnswer:bn,onNextQuestion:()=>Ie(O=>O+1),onFinishQuiz:zr,onStartNewQuiz:()=>Ue!==null&&At(Ue)})]})}),library:E.jsx("div",{className:"min-h-full p-5 min-[820px]:p-7 max-w-[1040px] mx-auto space-y-5",children:it?E.jsx("div",{className:"h-[60vh] flex items-center justify-center",children:E.jsx(el,{icon:E.jsx(bS,{className:"w-5 h-5"}),title:"Could not load library",description:it,ctaLabel:"Retry",onCta:Ye})}):Ae?E.jsxs("div",{className:"space-y-5",children:[E.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[E.jsx(gi,{className:"h-28"}),E.jsx(gi,{className:"h-28"}),E.jsx(gi,{className:"h-28"})]}),E.jsxs("div",{className:"grid grid-cols-1 min-[820px]:grid-cols-2 gap-5",children:[E.jsx(gi,{className:"h-72"}),E.jsx(gi,{className:"h-72"})]})]}):E.jsxs(E.Fragment,{children:[E.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[E.jsx(Mm,{label:"Files",value:((Br=Te.documents)==null?void 0:Br.length)??0,hint:`${((Ks=Te.summary)==null?void 0:Ks.total_chunks)??0} indexed chunks`,staggerMs:60}),E.jsx(Mm,{label:"Average quiz score",value:(($a=Te.summary)==null?void 0:$a.average_quiz_score)!=null?`${Te.summary.average_quiz_score}%`:"—",hint:`${((R=Te.summary)==null?void 0:R.total_quizzes)??0} quizzes completed`,staggerMs:120}),E.jsx(Mm,{label:"Study streak",value:`${Ji} ${Ji===1?"day":"days"}`,hint:"Active notes & quiz days",staggerMs:180})]}),E.jsxs("div",{className:"grid grid-cols-1 min-[820px]:grid-cols-[1.15fr_1fr] gap-5 items-start",children:[E.jsxs("div",{style:{"--stagger":"120ms"},className:"anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm space-y-4",children:[E.jsxs("div",{className:"flex items-center justify-between",children:[E.jsx("h2",{className:"font-heading text-[18px] font-semibold text-[#f2ece1]",children:"Your notes"}),E.jsxs("span",{className:"text-[12px] text-[#878073]",children:[(Te.documents||[]).length," files"]})]}),E.jsx(qD,{onFilesSelected:ni,activeUpload:je,documentCount:(Te.documents||[]).length,uploadLimits:Ke}),(Te.documents||[]).length===0?E.jsx("p",{className:"text-[13px] text-[#878073] text-center py-3",children:"Upload your first PDF, Markdown, or text file above to get started."}):E.jsx("div",{className:"space-y-2.5",children:(Te.documents||[]).map(O=>E.jsx(WA,{doc:O,scorePct:va.get(O.id),isHighlighted:q===O.id,onDelete:Ys},O.id))})]}),E.jsx(jD,{history:Te.quiz_history||[]})]})]})})};return E.jsxs(E.Fragment,{children:[E.jsx("input",{ref:ae,type:"file",accept:".pdf,.md,.txt",multiple:!0,className:"hidden",onChange:O=>{var X;(X=O.target.files)!=null&&X.length&&(ni(Array.from(O.target.files),{stayInCurrentTab:s==="ask"}),O.target.value="")}}),E.jsx(LA,{activeTab:s,onSelectTab:e,searchQuery:n,onSearchChange:O=>{a(O),O.trim()&&s!=="map"&&e("map")},onOpenUpload:()=>{var O;return(O=ae.current)==null?void 0:O.click()},user:v,onOpenAuth:()=>A(!0),children:E.jsx(WD,{activeTab:s,views:Zs})}),E.jsx(OA,{isOpen:M,user:v,authEnabled:d,onClose:()=>A(!1),onGoogleSignIn:async()=>{try{await nP(g)}catch(O){throw new Error(xS(O))}},onEmailAuth:async({mode:O,name:X,email:Q,password:V})=>{try{O==="register"?await tP(g,X,Q,V):await eP(g,Q,V)}catch(Ee){throw new Error(xS(Ee))}},onSignOut:async()=>{await iP(g),ue("Signed out")}}),E.jsx(XD,{message:l==null?void 0:l.message,tone:l==null?void 0:l.tone})]})}WT.createRoot(document.getElementById("root")).render(E.jsx(Lg.StrictMode,{children:E.jsx(sP,{})}));
