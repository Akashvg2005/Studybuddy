(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function n(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=n(l);fetch(l.href,c)}})();function IT(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var Fp={exports:{}},tc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var px;function PT(){if(px)return tc;px=1;var a=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function n(s,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:a,type:s,key:d,ref:l!==void 0?l:null,props:c}}return tc.Fragment=e,tc.jsx=n,tc.jsxs=n,tc}var mx;function zT(){return mx||(mx=1,Fp.exports=PT()),Fp.exports}var E=zT(),Hp={exports:{}},ft={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gx;function BT(){if(gx)return ft;gx=1;var a=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),b=Symbol.iterator;function T(R){return R===null||typeof R!="object"?null:(R=b&&R[b]||R["@@iterator"],typeof R=="function"?R:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,x={};function I(R,X,ge){this.props=R,this.context=X,this.refs=x,this.updater=ge||w}I.prototype.isReactComponent={},I.prototype.setState=function(R,X){if(typeof R!="object"&&typeof R!="function"&&R!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,R,X,"setState")},I.prototype.forceUpdate=function(R){this.updater.enqueueForceUpdate(this,R,"forceUpdate")};function O(){}O.prototype=I.prototype;function U(R,X,ge){this.props=R,this.context=X,this.refs=x,this.updater=ge||w}var Z=U.prototype=new O;Z.constructor=U,S(Z,I.prototype),Z.isPureReactComponent=!0;var G=Array.isArray;function z(){}var W={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function N(R,X,ge){var de=ge.ref;return{$$typeof:a,type:R,key:X,ref:de!==void 0?de:null,props:ge}}function k(R,X){return N(R.type,X,R.props)}function fe(R){return typeof R=="object"&&R!==null&&R.$$typeof===a}function oe(R){var X={"=":"=0",":":"=2"};return"$"+R.replace(/[=:]/g,function(ge){return X[ge]})}var xe=/\/+/g;function pe(R,X){return typeof R=="object"&&R!==null&&R.key!=null?oe(""+R.key):X.toString(36)}function K(R){switch(R.status){case"fulfilled":return R.value;case"rejected":throw R.reason;default:switch(typeof R.status=="string"?R.then(z,z):(R.status="pending",R.then(function(X){R.status==="pending"&&(R.status="fulfilled",R.value=X)},function(X){R.status==="pending"&&(R.status="rejected",R.reason=X)})),R.status){case"fulfilled":return R.value;case"rejected":throw R.reason}}throw R}function H(R,X,ge,de,De){var Ue=typeof R;(Ue==="undefined"||Ue==="boolean")&&(R=null);var He=!1;if(R===null)He=!0;else switch(Ue){case"bigint":case"string":case"number":He=!0;break;case"object":switch(R.$$typeof){case a:case e:He=!0;break;case g:return He=R._init,H(He(R._payload),X,ge,de,De)}}if(He)return De=De(R),He=de===""?"."+pe(R,0):de,G(De)?(ge="",He!=null&&(ge=He.replace(xe,"$&/")+"/"),H(De,X,ge,"",function(Et){return Et})):De!=null&&(fe(De)&&(De=k(De,ge+(De.key==null||R&&R.key===De.key?"":(""+De.key).replace(xe,"$&/")+"/")+He)),X.push(De)),1;He=0;var Ce=de===""?".":de+":";if(G(R))for(var Le=0;Le<R.length;Le++)de=R[Le],Ue=Ce+pe(de,Le),He+=H(de,X,ge,Ue,De);else if(Le=T(R),typeof Le=="function")for(R=Le.call(R),Le=0;!(de=R.next()).done;)de=de.value,Ue=Ce+pe(de,Le++),He+=H(de,X,ge,Ue,De);else if(Ue==="object"){if(typeof R.then=="function")return H(K(R),X,ge,de,De);throw X=String(R),Error("Objects are not valid as a React child (found: "+(X==="[object Object]"?"object with keys {"+Object.keys(R).join(", ")+"}":X)+"). If you meant to render a collection of children, use an array instead.")}return He}function F(R,X,ge){if(R==null)return R;var de=[],De=0;return H(R,de,"","",function(Ue){return X.call(ge,Ue,De++)}),de}function ue(R){if(R._status===-1){var X=R._result,ge=X();ge.then(function(de){(R._status===0||R._status===-1)&&(R._status=1,R._result=de,ge.status===void 0&&(ge.status="fulfilled",ge.value=de))},function(de){(R._status===0||R._status===-1)&&(R._status=2,R._result=de,ge.status===void 0&&(ge.status="rejected",ge.reason=de))}),R._status===-1&&(R._status=0,R._result=ge)}if(R._status===1)return R._result.default;throw R._result}var be=typeof reportError=="function"?reportError:function(R){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var X=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof R=="object"&&R!==null&&typeof R.message=="string"?String(R.message):String(R),error:R});if(!window.dispatchEvent(X))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",R);return}console.error(R)};function Ne(R){var X=W.T,ge={};ge.types=X!==null?X.types:null,W.T=ge;try{var de=R(),De=W.S;De!==null&&De(ge,de),typeof de=="object"&&de!==null&&typeof de.then=="function"&&de.then(z,be)}catch(Ue){be(Ue)}finally{X!==null&&ge.types!==null&&(X.types=ge.types),W.T=X}}function Be(R){var X=W.T;if(X!==null){var ge=X.types;ge===null?X.types=[R]:ge.indexOf(R)===-1&&ge.push(R)}else Ne(Be.bind(null,R))}var Ke={map:F,forEach:function(R,X,ge){F(R,function(){X.apply(this,arguments)},ge)},count:function(R){var X=0;return F(R,function(){X++}),X},toArray:function(R){return F(R,function(X){return X})||[]},only:function(R){if(!fe(R))throw Error("React.Children.only expected to receive a single React element child.");return R}};return ft.Activity=_,ft.Children=Ke,ft.Component=I,ft.Fragment=n,ft.Profiler=l,ft.PureComponent=U,ft.StrictMode=s,ft.Suspense=p,ft.ViewTransition=y,ft.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=W,ft.__COMPILER_RUNTIME={__proto__:null,c:function(R){return W.H.useMemoCache(R)}},ft.addTransitionType=Be,ft.cache=function(R){return function(){return R.apply(null,arguments)}},ft.cacheSignal=function(){return null},ft.cloneElement=function(R,X,ge){if(R==null)throw Error("The argument must be a React element, but you passed "+R+".");var de=S({},R.props),De=R.key;if(X!=null)for(Ue in X.key!==void 0&&(De=""+X.key),X)!D.call(X,Ue)||Ue==="key"||Ue==="__self"||Ue==="__source"||Ue==="ref"&&X.ref===void 0||(de[Ue]=X[Ue]);var Ue=arguments.length-2;if(Ue===1)de.children=ge;else if(1<Ue){for(var He=Array(Ue),Ce=0;Ce<Ue;Ce++)He[Ce]=arguments[Ce+2];de.children=He}return N(R.type,De,de)},ft.createContext=function(R){return R={$$typeof:d,_currentValue:R,_currentValue2:R,_threadCount:0,Provider:null,Consumer:null},R.Provider=R,R.Consumer={$$typeof:c,_context:R},R},ft.createElement=function(R,X,ge){var de,De={},Ue=null;if(X!=null)for(de in X.key!==void 0&&(Ue=""+X.key),X)D.call(X,de)&&de!=="key"&&de!=="__self"&&de!=="__source"&&(De[de]=X[de]);var He=arguments.length-2;if(He===1)De.children=ge;else if(1<He){for(var Ce=Array(He),Le=0;Le<He;Le++)Ce[Le]=arguments[Le+2];De.children=Ce}if(R&&R.defaultProps)for(de in He=R.defaultProps,He)De[de]===void 0&&(De[de]=He[de]);return N(R,Ue,De)},ft.createRef=function(){return{current:null}},ft.forwardRef=function(R){return{$$typeof:h,render:R}},ft.isValidElement=fe,ft.lazy=function(R){return{$$typeof:g,_payload:{_status:-1,_result:R},_init:ue}},ft.memo=function(R,X){return{$$typeof:m,type:R,compare:X===void 0?null:X}},ft.startTransition=Ne,ft.unstable_useCacheRefresh=function(){return W.H.useCacheRefresh()},ft.use=function(R){return W.H.use(R)},ft.useActionState=function(R,X,ge){return W.H.useActionState(R,X,ge)},ft.useCallback=function(R,X){return W.H.useCallback(R,X)},ft.useContext=function(R){return W.H.useContext(R)},ft.useDebugValue=function(){},ft.useDeferredValue=function(R,X){return W.H.useDeferredValue(R,X)},ft.useEffect=function(R,X){return W.H.useEffect(R,X)},ft.useEffectEvent=function(R){return W.H.useEffectEvent(R)},ft.useId=function(){return W.H.useId()},ft.useImperativeHandle=function(R,X,ge){return W.H.useImperativeHandle(R,X,ge)},ft.useInsertionEffect=function(R,X){return W.H.useInsertionEffect(R,X)},ft.useLayoutEffect=function(R,X){return W.H.useLayoutEffect(R,X)},ft.useMemo=function(R,X){return W.H.useMemo(R,X)},ft.useOptimistic=function(R,X){return W.H.useOptimistic(R,X)},ft.useReducer=function(R,X,ge){return W.H.useReducer(R,X,ge)},ft.useRef=function(R){return W.H.useRef(R)},ft.useState=function(R){return W.H.useState(R)},ft.useSyncExternalStore=function(R,X,ge){return W.H.useSyncExternalStore(R,X,ge)},ft.useTransition=function(){return W.H.useTransition()},ft.version="19.3.1",ft}var _x;function Dg(){return _x||(_x=1,Hp.exports=BT()),Hp.exports}var Re=Dg();const Ug=IT(Re);var kp={exports:{}},nc={},Vp={exports:{}},Gp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vx;function FT(){return vx||(vx=1,(function(a){function e(K,H){var F=K.length;K.push(H);e:for(;0<F;){var ue=F-1>>>1,be=K[ue];if(0<l(be,H))K[ue]=H,K[F]=be,F=ue;else break e}}function n(K){return K.length===0?null:K[0]}function s(K){if(K.length===0)return null;var H=K[0],F=K.pop();if(F!==H){K[0]=F;e:for(var ue=0,be=K.length,Ne=be>>>1;ue<Ne;){var Be=2*(ue+1)-1,Ke=K[Be],R=Be+1,X=K[R];if(0>l(Ke,F))R<be&&0>l(X,Ke)?(K[ue]=X,K[R]=F,ue=R):(K[ue]=Ke,K[Be]=F,ue=Be);else if(R<be&&0>l(X,F))K[ue]=X,K[R]=F,ue=R;else break e}}return H}function l(K,H){var F=K.sortIndex-H.sortIndex;return F!==0?F:K.id-H.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;a.unstable_now=function(){return c.now()}}else{var d=Date,h=d.now();a.unstable_now=function(){return d.now()-h}}var p=[],m=[],g=1,_=null,y=3,b=!1,T=!1,w=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function U(K){for(var H=n(m);H!==null;){if(H.callback===null)s(m);else if(H.startTime<=K)s(m),H.sortIndex=H.expirationTime,e(p,H);else break;H=n(m)}}function Z(K){if(w=!1,U(K),!T)if(n(p)!==null)T=!0,G||(G=!0,fe());else{var H=n(m);H!==null&&pe(Z,H.startTime-K)}}var G=!1,z=-1,W=5,D=-1;function N(){return S?!0:!(a.unstable_now()-D<W)}function k(){if(S=!1,G){var K=a.unstable_now();D=K;var H=!0;try{e:{T=!1,w&&(w=!1,I(z),z=-1),b=!0;var F=y;try{t:{for(U(K),_=n(p);_!==null&&!(_.expirationTime>K&&N());){var ue=_.callback;if(typeof ue=="function"){_.callback=null,y=_.priorityLevel;var be=ue(_.expirationTime<=K);if(K=a.unstable_now(),typeof be=="function"){_.callback=be,U(K),H=!0;break t}_===n(p)&&s(p),U(K)}else s(p);_=n(p)}if(_!==null)H=!0;else{var Ne=n(m);Ne!==null&&pe(Z,Ne.startTime-K),H=!1}}break e}finally{_=null,y=F,b=!1}H=void 0}}finally{H?fe():G=!1}}}var fe;if(typeof O=="function")fe=function(){O(k)};else if(typeof MessageChannel<"u"){var oe=new MessageChannel,xe=oe.port2;oe.port1.onmessage=k,fe=function(){xe.postMessage(null)}}else fe=function(){x(k,0)};function pe(K,H){z=x(function(){K(a.unstable_now())},H)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(K){K.callback=null},a.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<K?Math.floor(1e3/K):5},a.unstable_getCurrentPriorityLevel=function(){return y},a.unstable_next=function(K){switch(y){case 1:case 2:case 3:var H=3;break;default:H=y}var F=y;y=H;try{return K()}finally{y=F}},a.unstable_requestPaint=function(){S=!0},a.unstable_runWithPriority=function(K,H){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var F=y;y=K;try{return H()}finally{y=F}},a.unstable_scheduleCallback=function(K,H,F){var ue=a.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?ue+F:ue):F=ue,K){case 1:var be=-1;break;case 2:be=250;break;case 5:be=1073741823;break;case 4:be=1e4;break;default:be=5e3}return be=F+be,K={id:g++,callback:H,priorityLevel:K,startTime:F,expirationTime:be,sortIndex:-1},F>ue?(K.sortIndex=F,e(m,K),n(p)===null&&K===n(m)&&(w?(I(z),z=-1):w=!0,pe(Z,F-ue))):(K.sortIndex=be,e(p,K),T||b||(T=!0,G||(G=!0,fe()))),K},a.unstable_shouldYield=N,a.unstable_wrapCallback=function(K){var H=y;return function(){var F=y;y=H;try{return K.apply(this,arguments)}finally{y=F}}}})(Gp)),Gp}var yx;function HT(){return yx||(yx=1,Vp.exports=FT()),Vp.exports}var jp={exports:{}},Un={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xx;function kT(){if(xx)return Un;xx=1;var a=Dg();function e(g){var _="https://react.dev/errors/"+g;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)_+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+g+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var s={d:{f:n,r:function(){throw Error(e(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(g,_,y){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:b===d?d:""+b,children:g,containerInfo:_,implementation:y}}var p=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(g,_){if(g==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Un.browser=function(g){return{$$typeof:c,_reason:g}},Un.createPortal=function(g,_){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return h(g,_,null,y)},Un.flushSync=function(g){var _=p.T,y=s.p;try{if(p.T=null,s.p=2,g)return g()}finally{p.T=_,s.p=y,s.d.f()}},Un.preconnect=function(g,_){typeof g=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,s.d.C(g,_))},Un.prefetchDNS=function(g){typeof g=="string"&&s.d.D(g)},Un.preinit=function(g,_){if(typeof g=="string"&&_&&typeof _.as=="string"){var y=_.as,b=m(y,_.crossOrigin),T=typeof _.integrity=="string"?_.integrity:void 0,w=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;y==="style"?s.d.S(g,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:b,integrity:T,fetchPriority:w}):y==="script"&&s.d.X(g,{crossOrigin:b,integrity:T,fetchPriority:w,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Un.preinitModule=function(g,_){if(typeof g=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var y=m(_.as,_.crossOrigin);s.d.M(g,{crossOrigin:y,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&s.d.M(g)},Un.preload=function(g,_){if(typeof g=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var y=_.as,b=m(y,_.crossOrigin);s.d.L(g,y,{crossOrigin:b,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Un.preloadModule=function(g,_){if(typeof g=="string")if(_){var y=m(_.as,_.crossOrigin);s.d.m(g,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:y,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else s.d.m(g)},Un.requestFormReset=function(g){s.d.r(g)},Un.unstable_batchedUpdates=function(g,_){return g(_)},Un.useFormState=function(g,_,y){return p.H.useFormState(g,_,y)},Un.useFormStatus=function(){return p.H.useHostTransitionStatus()},Un.version="19.3.1",Un}var Sx;function VT(){if(Sx)return jp.exports;Sx=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),jp.exports=kT(),jp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bx;function GT(){if(bx)return nc;bx=1;var a=HT(),e=Dg(),n=VT();function s(t){var i="https://react.dev/errors/"+t;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)i+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var i=t,r=i;r&&!r.alternate;)i=r,(i.flags&4098)!==0&&(t=i.return),r=i.return;for(;i.return;)i=i.return;return i.tag===3?t:null}function d(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function h(t){if(t.tag===31){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(s(188))}function m(t){var i=t.alternate;if(!i){if(i=c(t),i===null)throw Error(s(188));return i!==t?null:t}for(var r=t,o=i;;){var u=r.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){r=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===r)return p(u),t;if(f===o)return p(u),i;f=f.sibling}throw Error(s(188))}if(r.return!==o.return)r=u,o=f;else{for(var v=!1,A=u.child;A;){if(A===r){v=!0,r=u,o=f;break}if(A===o){v=!0,o=u,r=f;break}A=A.sibling}if(!v){for(A=f.child;A;){if(A===r){v=!0,r=f,o=u;break}if(A===o){v=!0,o=f,r=u;break}A=A.sibling}if(!v)throw Error(s(189))}}if(r.alternate!==o)throw Error(s(190))}if(r.tag!==3)throw Error(s(188));return r.stateNode.current===r?t:i}function g(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t;for(t=t.child;t!==null;){if(i=g(t),i!==null)return i;t=t.sibling}return null}function _(t,i,r,o,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&r(t,o,u,f)||(t.tag!==22||t.memoizedState===null)&&(i||t.tag!==5&&t.tag!==27)&&_(t.child,i,r,o,u,f))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function b(t){var i=!1;for(t=t.return;t!==null&&(t.tag===4&&(i=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return i}function T(t){var i=[null,null],r=y(t);return r===null||w(i,t,r.child,{foundSelf:!1}),i}function w(t,i,r,o){for(;r!==null;){if(r===i)o.foundSelf=!0;else if(r.tag===5||r.tag===27||r.tag===6){if(o.foundSelf)return t[1]=r,!0;t[0]=r}else if((r.tag!==22||r.memoizedState===null)&&w(t,i,r.child,o))return!0;r=r.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,I=null;function O(t,i,r){return t===r?!0:t===i?(x=t,!0):!1}function U(t,i,r){return t===r?(I=t,!1):t===i?(I!==null&&(x=t),!0):!1}function Z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function G(t,i,r){for(var o=0,u=t;u;u=r(u))o++;u=0;for(var f=i;f;f=r(f))u++;for(;0<o-u;)t=r(t),o--;for(;0<u-o;)i=r(i),u--;for(;o--;){if(t===i||i!==null&&t===i.alternate)return t;t=r(t),i=r(i)}return null}var z=Object.assign,W=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),N=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),fe=Symbol.for("react.strict_mode"),oe=Symbol.for("react.profiler"),xe=Symbol.for("react.consumer"),pe=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),ue=Symbol.for("react.memo"),be=Symbol.for("react.lazy"),Ne=Symbol.for("react.activity"),Be=Symbol.for("react.legacy_hidden"),Ke=Symbol.for("react.memo_cache_sentinel"),R=Symbol.for("react.view_transition"),X=Symbol.for("react.recoverable"),ge=Symbol.iterator;function de(t){return t===null||typeof t!="object"?null:(t=ge&&t[ge]||t["@@iterator"],typeof t=="function"?t:null)}var De=Symbol.for("react.client.reference");function Ue(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===De?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case k:return"Fragment";case oe:return"Profiler";case fe:return"StrictMode";case H:return"Suspense";case F:return"SuspenseList";case Ne:return"Activity";case R:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case N:return"Portal";case pe:return t.displayName||"Context";case xe:return(t._context.displayName||"Context")+".Consumer";case K:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ue:return i=t.displayName||null,i!==null?i:Ue(t.type)||"Memo";case be:i=t._payload,t=t._init;try{return Ue(t(i))}catch{}}return null}var He=Array.isArray,Ce=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Le=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Et={pending:!1,data:null,method:null,action:null},Q=[],en=-1;function rt(t){return{current:t}}function et(t){0>en||(t.current=Q[en],Q[en]=null,en--)}function Pe(t,i){en++,Q[en]=t.current,t.current=i}var pt=rt(null),Ze=rt(null),L=rt(null),C=rt(null);function re(t,i){switch(Pe(L,i),Pe(Ze,t),Pe(pt,null),i.nodeType){case 9:case 11:t=(t=i.documentElement)&&(t=t.namespaceURI)?Ey(t):0;break;default:if(t=i.tagName,i=i.namespaceURI)i=Ey(i),t=My(i,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}et(pt),Pe(pt,t)}function Se(){et(pt),et(Ze),et(L)}function Ee(t){var i=t.memoizedState;i!==null&&(bo._currentValue=i.memoizedState,Pe(C,t)),i=pt.current;var r=My(i,t.type);i!==r&&(Pe(Ze,t),Pe(pt,r))}function me(t){Ze.current===t&&(et(pt),et(Ze)),C.current===t&&(et(C),bo._currentValue=Et)}var qe,Ie;function we(t){if(qe===void 0)try{throw Error()}catch(r){var i=r.stack.trim().match(/\n( *(at )?)/);qe=i&&i[1]||"",Ie=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qe+t+Ie}var mt=!1;function Te(t,i){if(!t||mt)return"";mt=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(i){var ve=function(){throw Error()};if(Object.defineProperty(ve.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ve,[])}catch(Fe){var Y=Fe}Reflect.construct(t,[],ve)}else{try{ve.call()}catch(Fe){Y=Fe}ve=!1;try{var se=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ve=!0,new t}finally{ve&&(se!==void 0?Object.defineProperty(t.prototype,"props",se):delete t.prototype.props)}}}else{try{throw Error()}catch(Fe){Y=Fe}(ve=t())&&typeof ve.catch=="function"&&ve.catch(function(){})}}catch(Fe){if(Fe&&Y&&typeof Fe.stack=="string")return[Fe.stack,Y.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),v=f[0],A=f[1];if(v&&A){var P=v.split(`
`),ee=A.split(`
`);for(u=o=0;o<P.length&&!P[o].includes("DetermineComponentFrameRoot");)o++;for(;u<ee.length&&!ee[u].includes("DetermineComponentFrameRoot");)u++;if(o===P.length||u===ee.length)for(o=P.length-1,u=ee.length-1;1<=o&&0<=u&&P[o]!==ee[u];)u--;for(;1<=o&&0<=u;o--,u--)if(P[o]!==ee[u]){if(o!==1||u!==1)do if(o--,u--,0>u||P[o]!==ee[u]){var le=`
`+P[o].replace(" at new "," at ");return t.displayName&&le.includes("<anonymous>")&&(le=le.replace("<anonymous>",t.displayName)),le}while(1<=o&&0<=u);break}}}finally{mt=!1,Error.prepareStackTrace=r}return(r=t?t.displayName||t.name:"")?we(r):""}function je(t,i){switch(t.tag){case 26:case 27:case 5:return we(t.type);case 16:return we("Lazy");case 13:return t.child!==i&&i!==null?we("Suspense Fallback"):we("Suspense");case 19:return we("SuspenseList");case 0:case 15:return Te(t.type,!1);case 11:return Te(t.type.render,!1);case 1:return Te(t.type,!0);case 31:return we("Activity");case 30:return we("ViewTransition");default:return""}}function it(t){try{var i="",r=null;do i+=je(t,r),r=t,t=t.return;while(t);return i}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var st=Object.prototype.hasOwnProperty,Ge=a.unstable_scheduleCallback,dt=a.unstable_cancelCallback,ot=a.unstable_shouldYield,Mt=a.unstable_requestPaint,j=a.unstable_now,ce=a.unstable_getCurrentPriorityLevel,te=a.unstable_ImmediatePriority,he=a.unstable_UserBlockingPriority,ye=a.unstable_NormalPriority,Oe=a.unstable_LowPriority,Je=a.unstable_IdlePriority,zt=a.log,Ut=a.unstable_setDisableYieldValue,gt=null,It=null;function ln(t){if(typeof zt=="function"&&Ut(t),It&&typeof It.setStrictMode=="function")try{It.setStrictMode(gt,t)}catch{}}var pn=Math.clz32?Math.clz32:$a,zr=Math.log,Pi=Math.LN2;function $a(t){return t>>>=0,t===0?32:31-(zr(t)/Pi|0)|0}var ya=256,ta=262144,zi=4194304;function vi(t){var i=t&42;if(i!==0)return i;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Bi(t,i,r){var o=t.pendingLanes;if(o===0)return 0;var u=0,f=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var A=o&134217727;return A!==0?(o=A&~f,o!==0?u=vi(o):(v&=A,v!==0?u=vi(v):r||(r=A&~t,r!==0&&(u=vi(r))))):(A=o&~f,A!==0?u=vi(A):v!==0?u=vi(v):r||(r=o&~t,r!==0&&(u=vi(r)))),u===0?0:i!==0&&i!==u&&(i&f)===0&&(f=u&-u,r=i&-i,f>=r||f===32&&(r&4194048)!==0)?i:u}function Fi(t,i){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&i)===0}function es(t,i){(i&8)!==0&&(i|=i&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=i;0<r;){var o=31-pn(r),u=1<<o;i|=t[o],r&=~u}return i}function Br(t,i){switch(t){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ks(){var t=zi;return zi<<=1,(zi&62914560)===0&&(zi=4194304),t}function Ae(t){for(var i=[],r=0;31>r;r++)i.push(t);return i}function M(t,i){t.pendingLanes|=i,i!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function B(t,i,r,o,u,f){var v=t.pendingLanes;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=r,t.entangledLanes&=r,t.errorRecoveryDisabledLanes&=r,t.shellSuspendCounter=0;var A=t.entanglements,P=t.expirationTimes,ee=t.hiddenUpdates;for(r=v&~r;0<r;){var le=31-pn(r),ve=1<<le;A[le]=0,P[le]=-1;var Y=ee[le];if(Y!==null)for(ee[le]=null,le=0;le<Y.length;le++){var se=Y[le];se!==null&&(se.lane&=-536870913)}r&=~ve}o!==0&&$(t,o,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(v&~i))}function $(t,i,r){t.pendingLanes|=i,t.suspendedLanes&=~i;var o=31-pn(i);t.entangledLanes|=i,t.entanglements[o]=t.entanglements[o]|1073741824|r&261930}function ae(t,i){var r=t.entangledLanes|=i;for(t=t.entanglements;r;){var o=31-pn(r),u=1<<o;u&i|t[o]&i&&(t[o]|=i),r&=~u}}function q(t,i){var r=i&-i;return r=(r&42)!==0?1:Me(r),(r&(t.suspendedLanes|i))!==0?0:r}function Me(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ze(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ye(){var t=Le.p;return t!==0?t:(t=window.event,t===void 0?32:ox(t.type))}function Xe(t,i){var r=Le.p;try{return Le.p=t,i()}finally{Le.p=r}}var nt=Math.random().toString(36).slice(2),tt="__reactFiber$"+nt,Ve="__reactProps$"+nt,St="__reactContainer$"+nt,Ht="__reactEvents$"+nt,Yt="__reactListeners$"+nt,Ln="__reactHandles$"+nt,Lt="__reactResources$"+nt,$e="__reactMarker$"+nt,Zn="__reactLoad$"+nt;function Nt(t){delete t[tt],delete t[Ve],delete t[Yt],delete t[Ln]}function mn(t){var i;if(i=t[tt])return i;for(var r=t.parentNode;r;){if(i=r[St]||r[tt]){if(r=i.alternate,i.child!==null||r!==null&&r.child!==null)for(t=ky(t);t!==null;){if(r=t[tt])return r;t=ky(t)}return i}t=r,r=t.parentNode}return null}function ii(t){if(t=t[tt]||t[St]){var i=t.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return t}return null}function gn(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t.stateNode;throw Error(s(33))}function yi(t){var i=t[Lt];return i||(i=t[Lt]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function ht(t){t[$e]=!0}function ai(t){t[Zn]=void 0}var ts=new Set,Fn={};function On(t,i){Hn(t,i),Hn(t+"Capture",i)}function Hn(t,i){for(Fn[t]=i,t=0;t<i.length;t++)ts.add(i[t])}var zc=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),o_={},l_={};function e1(t){return st.call(l_,t)?!0:st.call(o_,t)?!1:zc.test(t)?l_[t]=!0:(o_[t]=!0,!1)}var Pt=!1;function c_(){var t=Pt;return Pt=!1,t}function Bc(t,i,r){if(e1(i))if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":t.removeAttribute(i);return;case"boolean":var o=i.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(i);return}}t.setAttribute(i,r)}}function Fc(t,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttribute(i,r)}}function xa(t,i,r,o){if(o===null)t.removeAttribute(r);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(r);return}t.setAttributeNS(i,r,o)}}function si(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function u_(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function t1(t,i,r){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,i);if(!t.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return u.call(this)},set:function(v){r=""+v,f.call(this,v)}}),Object.defineProperty(t,i,{enumerable:o.enumerable}),{getValue:function(){return r},setValue:function(v){r=""+v},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function md(t){if(!t._valueTracker){var i=u_(t)?"checked":"value";t._valueTracker=t1(t,i,""+t[i])}}function f_(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var r=i.getValue(),o="";return t&&(o=u_(t)?t.checked?"true":"false":t.value),t=o,t!==r?(i.setValue(t),!0):!1}var n1=/[\n"\\]/g;function xi(t){return t.replace(n1,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function gd(t,i,r,o,u,f,v,A){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),i!=null?v==="number"?(i===0&&t.value===""||t.value!=i)&&(t.value=""+si(i)):t.value!==""+si(i)&&(t.value=""+si(i)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),i!=null?v==="number"&&t.value==i?_d(t,si(t.value)):_d(t,si(i)):r!=null?_d(t,si(r)):o!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+si(A):t.removeAttribute("name")}function d_(t,i,r,o,u,f,v,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),i!=null||r!=null){if(!(f!=="submit"&&f!=="reset"||i!=null)){md(t);return}r=r!=null?""+si(r):"",i=i!=null?""+si(i):r,A||i===t.value||(t.value=i),t.defaultValue=i}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=A?t.checked:!!o,t.defaultChecked=!!o,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),md(t)}function _d(t,i){t.defaultValue!==""+i&&(t.defaultValue=""+i)}function Fr(t,i,r,o){if(t=t.options,i){i={};for(var u=0;u<r.length;u++)i["$"+r[u]]=!0;for(r=0;r<t.length;r++)u=i.hasOwnProperty("$"+t[r].value),t[r].selected!==u&&(t[r].selected=u),u&&o&&(t[r].defaultSelected=!0)}else{for(r=""+si(r),i=null,u=0;u<t.length;u++){if(t[u].value===r){t[u].selected=!0,o&&(t[u].defaultSelected=!0);return}i!==null||t[u].disabled||(i=t[u])}i!==null&&(i.selected=!0)}}function h_(t,i,r){if(i!=null&&(i=""+si(i),i!==t.value&&(t.value=i),r==null)){t.defaultValue!==i&&(t.defaultValue=i);return}t.defaultValue=r!=null?""+si(r):""}function p_(t,i,r,o){if(i==null){if(o!=null){if(r!=null)throw Error(s(92));if(He(o)){if(1<o.length)throw Error(s(93));o=o[0]}r=o}r==null&&(r=""),i=r}r=si(i),t.defaultValue=r,o=t.textContent,o===r&&o!==""&&o!==null&&(t.value=o),md(t)}function Hr(t,i){if(i){var r=t.firstChild;if(r&&r===t.lastChild&&r.nodeType===3){r.nodeValue=i;return}}t.textContent=i}var i1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function m_(t,i,r){var o=i.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?o?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="":o?t.setProperty(i,r):typeof r!="number"||r===0||i1.has(i)?i==="float"?t.cssFloat=r:t[i]=(""+r).trim():t[i]=r+"px"}function g_(t,i,r){if(i!=null&&typeof i!="object")throw Error(s(62));if(t=t.style,r!=null){for(var o in r)!r.hasOwnProperty(o)||i!=null&&i.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",Pt=!0);for(var u in i)o=i[u],i.hasOwnProperty(u)&&r[u]!==o&&(m_(t,u,o),Pt=!0)}else for(var f in i)i.hasOwnProperty(f)&&m_(t,f,i[f])}function vd(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var a1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),s1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Hc(t){return s1.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function na(){}var yd=null;function xd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var kr=null,Vr=null;function __(t){var i=ii(t);if(i&&(t=i.stateNode)){var r=t[Ve]||null;e:switch(t=i.stateNode,i.type){case"input":if(gd(t,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),i=r.name,r.type==="radio"&&i!=null){for(r=t;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+xi(""+i)+'"][type="radio"]'),i=0;i<r.length;i++){var o=r[i];if(o!==t&&o.form===t.form){var u=o[Ve]||null;if(!u)throw Error(s(90));gd(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(i=0;i<r.length;i++)o=r[i],o.form===t.form&&f_(o)}break e;case"textarea":h_(t,r.value,r.defaultValue);break e;case"select":i=r.value,i!=null&&Fr(t,!!r.multiple,i,!1)}}}var Sd=!1;function v_(t,i,r){if(Sd)return t(i,r);Sd=!0;try{var o=t(i);return o}finally{if(Sd=!1,(kr!==null||Vr!==null)&&(Hu(),kr&&(i=kr,t=Vr,Vr=kr=null,__(i),t)))for(i=0;i<t.length;i++)__(t[i])}}function hl(t,i){var r=t.stateNode;if(r===null)return null;var o=r[Ve]||null;if(o===null)return null;r=o[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(r&&typeof r!="function")throw Error(s(231,i,typeof r));return r}var Sa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bd=!1;if(Sa)try{var pl={};Object.defineProperty(pl,"passive",{get:function(){bd=!0}}),window.addEventListener("test",pl,pl),window.removeEventListener("test",pl,pl)}catch{bd=!1}var ns=null,Ed=null,kc=null;function y_(){if(kc)return kc;var t,i=Ed,r=i.length,o,u="value"in ns?ns.value:ns.textContent,f=u.length;for(t=0;t<r&&i[t]===u[t];t++);var v=r-t;for(o=1;o<=v&&i[r-o]===u[f-o];o++);return kc=u.slice(t,1<o?1-o:void 0)}function Vc(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function Gc(){return!0}function x_(){return!1}function kn(t){function i(r,o,u,f,v){this._reactName=r,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(r=t[A],this[A]=r?r(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Gc:x_,this.isPropagationStopped=x_,this}return z(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Gc)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Gc)},persist:function(){},isPersistent:Gc}),i}var is={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jc=kn(is),ml=z({},is,{view:0,detail:0}),r1=kn(ml),Md,Td,gl,Xc=z({},ml,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==gl&&(gl&&t.type==="mousemove"?(Md=t.screenX-gl.screenX,Td=t.screenY-gl.screenY):Td=Md=0,gl=t),Md)},movementY:function(t){return"movementY"in t?t.movementY:Td}}),S_=kn(Xc),o1=z({},Xc,{dataTransfer:0}),l1=kn(o1),c1=z({},ml,{relatedTarget:0}),Ad=kn(c1),u1=z({},is,{animationName:0,elapsedTime:0,pseudoElement:0}),f1=kn(u1),d1=z({},is,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),h1=kn(d1),p1=z({},is,{data:0}),b_=kn(p1),m1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},g1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function v1(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=_1[t])?!!i[t]:!1}function wd(){return v1}var y1=z({},ml,{key:function(t){if(t.key){var i=m1[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=Vc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?g1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wd,charCode:function(t){return t.type==="keypress"?Vc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Vc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),x1=kn(y1),S1=z({},Xc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),E_=kn(S1),b1=z({},is,{submitter:0}),E1=kn(b1),M1=z({},ml,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wd}),T1=kn(M1),A1=z({},is,{propertyName:0,elapsedTime:0,pseudoElement:0}),w1=kn(A1),C1=z({},Xc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),R1=kn(C1),N1=z({},is,{newState:0,oldState:0,source:0}),D1=kn(N1),U1=[9,13,27,32],Cd=Sa&&"CompositionEvent"in window,_l=null;Sa&&"documentMode"in document&&(_l=document.documentMode);var L1=Sa&&"TextEvent"in window&&!_l,M_=Sa&&(!Cd||_l&&8<_l&&11>=_l),T_=" ",A_=!1;function w_(t,i){switch(t){case"keyup":return U1.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function C_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Gr=!1;function O1(t,i){switch(t){case"compositionend":return C_(i);case"keypress":return i.which!==32?null:(A_=!0,T_);case"textInput":return t=i.data,t===T_&&A_?null:t;default:return null}}function I1(t,i){if(Gr)return t==="compositionend"||!Cd&&w_(t,i)?(t=y_(),kc=Ed=ns=null,Gr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return M_&&i.locale!=="ko"?null:i.data;default:return null}}var P1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function R_(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!P1[t.type]:i==="textarea"}function N_(t,i,r,o){kr?Vr?Vr.push(o):Vr=[o]:kr=o,i=qu(i,"onChange"),0<i.length&&(r=new jc("onChange","change",null,r,o),t.push({event:r,listeners:i}))}var vl=null,yl=null;function z1(t){_y(t,0)}function qc(t){var i=gn(t);if(f_(i))return t}function D_(t,i){if(t==="change")return i}var U_=!1;if(Sa){var Rd;if(Sa){var Nd="oninput"in document;if(!Nd){var L_=document.createElement("div");L_.setAttribute("oninput","return;"),Nd=typeof L_.oninput=="function"}Rd=Nd}else Rd=!1;U_=Rd&&(!document.documentMode||9<document.documentMode)}function O_(){vl&&(vl.detachEvent("onpropertychange",I_),yl=vl=null)}function I_(t){if(t.propertyName==="value"&&qc(yl)){var i=[];N_(i,yl,t,xd(t)),v_(z1,i)}}function B1(t,i,r){t==="focusin"?(O_(),vl=i,yl=r,vl.attachEvent("onpropertychange",I_)):t==="focusout"&&O_()}function F1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return qc(yl)}function H1(t,i){if(t==="click")return qc(i)}function k1(t,i){if(t==="input"||t==="change")return qc(i)}function V1(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var ri=typeof Object.is=="function"?Object.is:V1;function xl(t,i){if(ri(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var r=Object.keys(t),o=Object.keys(i);if(r.length!==o.length)return!1;for(o=0;o<r.length;o++){var u=r[o];if(!st.call(i,u)||!ri(t[u],i[u]))return!1}return!0}function Dd(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function P_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function z_(t,i){var r=P_(t);t=0;for(var o;r;){if(r.nodeType===3){if(o=t+r.textContent.length,t<=i&&o>=i)return{node:r,offset:i-t};t=o}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=P_(r)}}function B_(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?B_(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function F_(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var i=Dd(t.document);i instanceof t.HTMLIFrameElement;){try{var r=typeof i.contentWindow.location.href=="string"}catch{r=!1}if(r)t=i.contentWindow;else break;i=Dd(t.document)}return i}function Ud(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}var G1=Sa&&"documentMode"in document&&11>=document.documentMode,jr=null,Ld=null,Sl=null,Od=!1;function H_(t,i,r){var o=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Od||jr==null||jr!==Dd(o)||(o=jr,"selectionStart"in o&&Ud(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Sl&&xl(Sl,o)||(Sl=o,o=qu(Ld,"onSelect"),0<o.length&&(i=new jc("onSelect","select",null,i,r),t.push({event:i,listeners:o}),i.target=jr)))}function Qs(t,i){var r={};return r[t.toLowerCase()]=i.toLowerCase(),r["Webkit"+t]="webkit"+i,r["Moz"+t]="moz"+i,r}var Xr={animationend:Qs("Animation","AnimationEnd"),animationiteration:Qs("Animation","AnimationIteration"),animationstart:Qs("Animation","AnimationStart"),transitionrun:Qs("Transition","TransitionRun"),transitionstart:Qs("Transition","TransitionStart"),transitioncancel:Qs("Transition","TransitionCancel"),transitionend:Qs("Transition","TransitionEnd")},Id={},k_={};Sa&&(k_=document.createElement("div").style,"AnimationEvent"in window||(delete Xr.animationend.animation,delete Xr.animationiteration.animation,delete Xr.animationstart.animation),"TransitionEvent"in window||delete Xr.transitionend.transition);function Js(t){if(Id[t])return Id[t];if(!Xr[t])return t;var i=Xr[t],r;for(r in i)if(i.hasOwnProperty(r)&&r in k_)return Id[t]=i[r];return t}var V_=Js("animationend"),G_=Js("animationiteration"),j_=Js("animationstart"),j1=Js("transitionrun"),X1=Js("transitionstart"),q1=Js("transitioncancel"),X_=Js("transitionend"),q_=new Map,Pd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Pd.push("scrollEnd");function Hi(t,i){q_.set(t,i),On(i,[t])}var W1=0;function ba(t,i){if(t.name!=null&&t.name!=="auto")return t.name;if(i.autoName!==null)return i.autoName;t=ji.identifierPrefix;var r=W1++;return t="_"+t+"t_"+r.toString(32)+"_",i.autoName=t}function W_(t){if(t==null||typeof t=="string")return t;var i=null,r=fo;if(r!==null)for(var o=0;o<r.length;o++){var u=t[r[o]];if(u!=null){if(u==="none")return"none";i=i==null?u:i+(" "+u)}}return i??t.default}function Ea(t,i){return t=W_(t),i=W_(i),i==null?t==="auto"?null:t:i==="auto"?null:i}var Wc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Si=[],qr=0,zd=0;function Yc(){for(var t=qr,i=zd=qr=0;i<t;){var r=Si[i];Si[i++]=null;var o=Si[i];Si[i++]=null;var u=Si[i];Si[i++]=null;var f=Si[i];if(Si[i++]=null,o!==null&&u!==null){var v=o.pending;v===null?u.next=u:(u.next=v.next,v.next=u),o.pending=u}f!==0&&Y_(r,u,f)}}function Zc(t,i,r,o){Si[qr++]=t,Si[qr++]=i,Si[qr++]=r,Si[qr++]=o,zd|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Bd(t,i,r,o){return Zc(t,i,r,o),Kc(t)}function $s(t,i){return Zc(t,null,null,i),Kc(t)}function Y_(t,i,r){t.lanes|=r;var o=t.alternate;o!==null&&(o.lanes|=r);for(var u=!1,f=t.return;f!==null;)f.childLanes|=r,o=f.alternate,o!==null&&(o.childLanes|=r),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&i!==null&&(u=31-pn(r),t=f.hiddenUpdates,o=t[u],o===null?t[u]=[i]:o.push(i),i.lane=r|536870912),f):null}function Kc(t){if(50<Gl)throw Gl=0,Fu=null,Error(s(185));for(var i=t.return;i!==null;)t=i,i=t.return;return t.tag===3?t.stateNode:null}var Wr={};function Y1(t,i,r,o){this.tag=t,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(t,i,r,o){return new Y1(t,i,r,o)}function Fd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ma(t,i){var r=t.alternate;return r===null?(r=Kn(t.tag,i,t.key,t.mode),r.elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=i,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=t.flags&1206910976,r.childLanes=t.childLanes,r.lanes=t.lanes,r.child=t.child,r.memoizedProps=t.memoizedProps,r.memoizedState=t.memoizedState,r.updateQueue=t.updateQueue,i=t.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},r.sibling=t.sibling,r.index=t.index,r.ref=t.ref,r.refCleanup=t.refCleanup,r}function Z_(t,i){t.flags&=1206910978;var r=t.alternate;return r===null?(t.childLanes=0,t.lanes=i,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=r.childLanes,t.lanes=r.lanes,t.child=r.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=r.memoizedProps,t.memoizedState=r.memoizedState,t.updateQueue=r.updateQueue,t.type=r.type,i=r.dependencies,t.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),t}function Qc(t,i,r,o,u,f){var v=0;if(o=t,typeof o=="function")Fd(o)&&(v=1);else if(typeof o=="string")v=bT(t,r,pt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(o){case Ne:return t=Kn(31,r,i,u),t.elementType=Ne,t.lanes=f,t;case k:return er(r.children,u,f,i);case fe:v=8,u|=24;break;case oe:return t=Kn(12,r,i,u|2),t.elementType=oe,t.lanes=f,t;case H:return t=Kn(13,r,i,u),t.elementType=H,t.lanes=f,t;case F:return t=Kn(19,r,i,u),t.elementType=F,t.lanes=f,t;case Be:case R:return t=u|32,t=Kn(30,r,i,t),t.elementType=R,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case pe:v=10;break e;case xe:v=9;break e;case K:v=11;break e;case ue:v=14;break e;case be:v=16,o=null;break e}v=29,r=Error(s(130,t===null?"null":typeof t,"")),o=null}return i=Kn(v,r,i,u),i.elementType=t,i.type=o,i.lanes=f,i}function er(t,i,r,o){return t=Kn(7,t,o,i),t.lanes=r,t}function Hd(t,i,r){return t=Kn(6,t,null,i),t.lanes=r,t}function K_(t){var i=Kn(18,null,null,0);return i.stateNode=t,i}function kd(t,i,r){return i=Kn(4,t.children!==null?t.children:[],t.key,i),i.lanes=r,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}var Q_=new WeakMap;function bi(t,i){if(typeof t=="object"&&t!==null){var r=Q_.get(t);return r!==void 0?r:(i={value:t,source:i,stack:it(i)},Q_.set(t,i),i)}return{value:t,source:i,stack:it(i)}}var Yr=[],Zr=0,Jc=null,bl=0,Ei=[],Mi=0,as=null,ia=1,aa="";function Ta(t,i){Yr[Zr++]=bl,Yr[Zr++]=Jc,Jc=t,bl=i}function J_(t,i,r){Ei[Mi++]=ia,Ei[Mi++]=aa,Ei[Mi++]=as,as=t;var o=ia;t=aa;var u=32-pn(o)-1;o&=~(1<<u),r+=1;var f=32-pn(i)+u;if(30<f){var v=u-u%5;f=(o&(1<<v)-1).toString(32),o>>=v,u-=v,ia=1<<32-pn(i)+u|r<<u|o,aa=f+t}else ia=1<<f|r<<u|o,aa=t}function $c(t){t.return!==null&&(Ta(t,1),J_(t,1,0))}function Vd(t){for(;t===Jc;)Jc=Yr[--Zr],Yr[Zr]=null,bl=Yr[--Zr],Yr[Zr]=null;for(;t===as;)as=Ei[--Mi],Ei[Mi]=null,aa=Ei[--Mi],Ei[Mi]=null,ia=Ei[--Mi],Ei[Mi]=null}function $_(t,i){Ei[Mi++]=ia,Ei[Mi++]=aa,Ei[Mi++]=as,ia=i.id,aa=i.overflow,as=t}var En=null,Qt=null,bt=!1,ss=null,Ti=!1,Gd=Error(s(519));function rs(t){var i=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw El(bi(i,t)),Gd}function ev(t){var i=t.stateNode,r=t.type,o=t.memoizedProps;switch(i[tt]=t,i[Ve]=o,r){case"dialog":At("cancel",i),At("close",i);break;case"iframe":case"object":case"embed":At("load",i);break;case"video":case"audio":for(r=0;r<Xl.length;r++)At(Xl[r],i);break;case"source":At("error",i);break;case"img":case"image":case"link":At("error",i),At("load",i);break;case"details":At("toggle",i);break;case"input":At("invalid",i),d_(i,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":At("invalid",i);break;case"textarea":At("invalid",i),p_(i,o.value,o.defaultValue,o.children)}r=o.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||i.textContent===""+r||o.suppressHydrationWarning===!0||Sy(i.textContent,r)?(o.popover!=null&&(At("beforetoggle",i),At("toggle",i)),o.onScroll!=null&&At("scroll",i),o.onScrollEnd!=null&&At("scrollend",i),o.onClick!=null&&(i.onclick=na),i=!0):i=!1,i||rs(t,!0)}function eu(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:En=En.return}}function Kr(t){if(t!==En)return!1;if(!bt)return eu(t),bt=!0,!1;var i=t.tag,r;if((r=i!==3&&i!==27)&&((r=i===5)&&(r=t.type,r=!(r!=="form"&&r!=="button")||yp(t.type,t.memoizedProps)),r=!r),r&&Qt&&rs(t),eu(t),i===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qt=Hy(t)}else if(i===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qt=Hy(t)}else i===27?(i=Qt,bs(t.type)?(t=Cp,Cp=null,Qt=t):Qt=i):Qt=En?wi(t.stateNode.nextSibling):null;return!0}function tr(){Qt=En=null,bt=!1}function jd(){var t=ss;return t!==null&&($n===null?$n=t:$n.push.apply($n,t),ss=null),t}function El(t){ss===null?ss=[t]:ss.push(t)}var Xd=rt(null),nr=null,Aa=null;function os(t,i,r){Pe(Xd,i._currentValue),i._currentValue=r}function wa(t){t._currentValue=Xd.current,et(Xd)}function tu(t,i,r){for(;t!==null;){var o=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,o!==null&&(o.childLanes|=i)):o!==null&&(o.childLanes&i)!==i&&(o.childLanes|=i),t===r)break;t=t.return}}function qd(t,i,r,o){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var v=u.child;f=f.firstContext;e:for(;f!==null;){var A=f;f=u;for(var P=0;P<i.length;P++)if(A.context===i[P]){f.lanes|=r,A=f.alternate,A!==null&&(A.lanes|=r),tu(f.return,r,t),o||(v=null);break e}f=A.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(s(341));v.lanes|=r,f=v.alternate,f!==null&&(f.lanes|=r),tu(v,r,t),v=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=r,v=u.alternate,v!==null&&(v.lanes|=r),tu(u.return,r,t),v=u.child,v=v!==null?v.sibling:null):v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===t){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function ir(t,i,r,o){t=null;for(var u=i,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var A=u.type;ri(u.pendingProps.value,v.value)||(t!==null?t.push(A):t=[A])}}else if(u===C.current){if(v=u.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(bo):t=[bo])}u=u.return}return t!==null&&qd(i,t,r,o),i.flags|=262144,t!==null}function nu(t){for(t=t.firstContext;t!==null;){if(!ri(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ar(t){nr=t,Aa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return tv(nr,t)}function iu(t,i){return nr===null&&ar(t),tv(t,i)}function tv(t,i){var r=i._currentValue;if(i={context:i,memoizedValue:r,next:null},Aa===null){if(t===null)throw Error(s(308));Aa=i,t.dependencies={lanes:0,firstContext:i},t.flags|=524288}else Aa=Aa.next=i;return r}var Z1=typeof AbortController<"u"?AbortController:function(){var t=[],i=this.signal={aborted:!1,addEventListener:function(r,o){t.push(o)}};this.abort=function(){i.aborted=!0,t.forEach(function(r){return r()})}},K1=a.unstable_scheduleCallback,Q1=a.unstable_NormalPriority,cn={$$typeof:pe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Wd(){return{controller:new Z1,data:new Map,refCount:0}}function Ml(t){t.refCount--,t.refCount===0&&K1(Q1,function(){t.controller.abort()})}function nv(t,i){if((t.pendingLanes&4194048)!==0){var r=t.transitionTypes;for(r===null&&(r=t.transitionTypes=[]),t=0;t<i.length;t++){var o=i[t];r.indexOf(o)===-1&&r.push(o)}}}var Tl=null;function J1(t){var i=t.transitionTypes;return t.transitionTypes=null,i}var Al=null,Yd=0,sr=0,Qr=null;function $1(t,i){if(Al===null){var r=Al=[];Yd=0,sr=up(),Qr={status:"pending",value:void 0,then:function(o){r.push(o)}}}return Yd++,i.then(iv,iv),i}function iv(){if(--Yd===0&&(Tl=null,Al!==null)){Qr!==null&&(Qr.status="fulfilled");var t=Al;Al=null,sr=0,Qr=null;for(var i=0;i<t.length;i++)(0,t[i])()}}function eM(t,i){var r=[],o={status:"pending",value:null,reason:null,then:function(u){r.push(u)}};return t.then(function(){o.status="fulfilled",o.value=i;for(var u=0;u<r.length;u++)(0,r[u])(i)},function(u){for(o.status="rejected",o.reason=u,u=0;u<r.length;u++)(0,r[u])(void 0)}),o}var av=Ce.S;Ce.S=function(t,i){if(K0=j(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&$1(t,i),Tl!==null)for(var r=go;r!==null;)nv(r,Tl),r=r.next;if(r=t.types,r!==null){for(var o=go;o!==null;)nv(o,r),o=o.next;if(sr!==0){o=Tl,o===null&&(o=Tl=[]);for(var u=0;u<r.length;u++){var f=r[u];o.indexOf(f)===-1&&o.push(f)}}}av!==null&&av(t,i)};var rr=rt(null);function Zd(){var t=rr.current;return t!==null?t:Zt.pooledCache}function au(t,i){i===null?Pe(rr,rr.current):Pe(rr,i.pool)}function sv(){var t=Zd();return t===null?null:{parent:cn._currentValue,pool:t}}var Jr=Error(s(460)),Kd=Error(s(474)),su=Error(s(542)),ru={then:function(){}};function rv(t){return t=t.status,t==="fulfilled"||t==="rejected"}function ov(t,i,r){switch(r=t[r],r===void 0?t.push(i):r!==i&&(i.then(na,na),i=r),i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,cv(t),t===void 0&&!("reason"in i)?Error(s(600)):t;default:if(typeof i.status=="string")i.then(na,na);else{if(t=Zt,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=i,t.status="pending",t.then(function(o){if(i.status==="pending"){var u=i;u.status="fulfilled",u.value=o}},function(o){if(i.status==="pending"){var u=i;u.status="rejected",u.reason=o}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,cv(t),t}throw lr=i,Jr}}function or(t){try{var i=t._init;return i(t._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(lr=r,Jr):r}}var lr=null;function lv(){if(lr===null)throw Error(s(459));var t=lr;return lr=null,t}function cv(t){if(t===Jr||t===su)throw Error(s(483))}var $r=null,wl=0;function ou(t){var i=wl;return wl+=1,$r===null&&($r=[]),ov($r,t,i)}function ls(t,i){i=i.props.ref,t.ref=i!==void 0?i:null}function lu(t,i){throw i.$$typeof===W?Error(s(525)):(t=Object.prototype.toString.call(i),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t)))}function uv(t){function i(J,V){if(t){var ie=J.deletions;ie===null?(J.deletions=[V],J.flags|=16):ie.push(V)}}function r(J,V){if(!t)return null;for(;V!==null;)i(J,V),V=V.sibling;return null}function o(J){for(var V=new Map;J!==null;)J.key===null?V.set(J.index,J):V.set(J.key,J),J=J.sibling;return V}function u(J,V){return J=Ma(J,V),J.index=0,J.sibling=null,J}function f(J,V,ie){return J.index=ie,t?(ie=J.alternate,ie!==null?(ie=ie.index,ie<V?(J.flags|=2,V):ie):(J.flags|=134217730,V)):(J.flags|=1048576,V)}function v(J){return t&&J.alternate===null&&(J.flags|=134217730),J}function A(J,V,ie,_e){return V===null||V.tag!==6?(V=Hd(ie,J.mode,_e),V.return=J,V):(V=u(V,ie),V.return=J,V)}function P(J,V,ie,_e){var We=ie.type;return We===k?(J=le(J,V,ie.props.children,_e,ie.key),ls(J,ie),J):V!==null&&(V.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===be&&or(We)===V.type)?(V=u(V,ie.props),ls(V,ie),V.return=J,V):(V=Qc(ie.type,ie.key,ie.props,null,J.mode,_e),ls(V,ie),V.return=J,V)}function ee(J,V,ie,_e){return V===null||V.tag!==4||V.stateNode.containerInfo!==ie.containerInfo||V.stateNode.implementation!==ie.implementation?(V=kd(ie,J.mode,_e),V.return=J,V):(V=u(V,ie.children||[]),V.return=J,V)}function le(J,V,ie,_e,We){return V===null||V.tag!==7?(V=er(ie,J.mode,_e,We),V.return=J,V):(V=u(V,ie),V.return=J,V)}function ve(J,V,ie){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Hd(""+V,J.mode,ie),V.return=J,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case D:return ie=Qc(V.type,V.key,V.props,null,J.mode,ie),ls(ie,V),ie.return=J,ie;case N:return V=kd(V,J.mode,ie),V.return=J,V;case be:return V=or(V),ve(J,V,ie)}if(He(V)||de(V))return V=er(V,J.mode,ie,null),V.return=J,V;if(typeof V.then=="function")return ve(J,ou(V),ie);if(V.$$typeof===pe)return ve(J,iu(J,V),ie);lu(J,V)}return null}function Y(J,V,ie,_e){var We=V!==null?V.key:null;if(typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint")return We!==null?null:A(J,V,""+ie,_e);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case D:return ie.key===We?P(J,V,ie,_e):null;case N:return ie.key===We?ee(J,V,ie,_e):null;case be:return ie=or(ie),Y(J,V,ie,_e)}if(He(ie)||de(ie))return We!==null?null:le(J,V,ie,_e,null);if(typeof ie.then=="function")return Y(J,V,ou(ie),_e);if(ie.$$typeof===pe)return Y(J,V,iu(J,ie),_e);lu(J,ie)}return null}function se(J,V,ie,_e,We){if(typeof _e=="string"&&_e!==""||typeof _e=="number"||typeof _e=="bigint")return J=J.get(ie)||null,A(V,J,""+_e,We);if(typeof _e=="object"&&_e!==null){switch(_e.$$typeof){case D:return J=J.get(_e.key===null?ie:_e.key)||null,P(V,J,_e,We);case N:return J=J.get(_e.key===null?ie:_e.key)||null,ee(V,J,_e,We);case be:return _e=or(_e),se(J,V,ie,_e,We)}if(He(_e)||de(_e))return J=J.get(ie)||null,le(V,J,_e,We,null);if(typeof _e.then=="function")return se(J,V,ie,ou(_e),We);if(_e.$$typeof===pe)return se(J,V,ie,iu(V,_e),We);lu(V,_e)}return null}function Fe(J,V,ie,_e){for(var We=null,Ct=null,at=V,lt=V=0,dn=null;at!==null&&lt<ie.length;lt++){at.index>lt?(dn=at,at=null):dn=at.sibling;var Dt=Y(J,at,ie[lt],_e);if(Dt===null){at===null&&(at=dn);break}t&&at&&Dt.alternate===null&&i(J,at),V=f(Dt,V,lt),Ct===null?We=Dt:Ct.sibling=Dt,Ct=Dt,at=dn}if(lt===ie.length)return r(J,at),bt&&Ta(J,lt),We;if(at===null){for(;lt<ie.length;lt++)at=ve(J,ie[lt],_e),at!==null&&(V=f(at,V,lt),Ct===null?We=at:Ct.sibling=at,Ct=at);return bt&&Ta(J,lt),We}for(at=o(at);lt<ie.length;lt++)dn=se(at,J,lt,ie[lt],_e),dn!==null&&(t&&(Dt=dn.alternate,Dt!==null&&at.delete(Dt.key===null?lt:Dt.key)),V=f(dn,V,lt),Ct===null?We=dn:Ct.sibling=dn,Ct=dn);return t&&at.forEach(function(ws){return i(J,ws)}),bt&&Ta(J,lt),We}function Qe(J,V,ie,_e){if(ie==null)throw Error(s(151));for(var We=null,Ct=null,at=V,lt=V=0,dn=null,Dt=ie.next();at!==null&&!Dt.done;lt++,Dt=ie.next()){at.index>lt?(dn=at,at=null):dn=at.sibling;var ws=Y(J,at,Dt.value,_e);if(ws===null){at===null&&(at=dn);break}t&&at&&ws.alternate===null&&i(J,at),V=f(ws,V,lt),Ct===null?We=ws:Ct.sibling=ws,Ct=ws,at=dn}if(Dt.done)return r(J,at),bt&&Ta(J,lt),We;if(at===null){for(;!Dt.done;lt++,Dt=ie.next())Dt=ve(J,Dt.value,_e),Dt!==null&&(V=f(Dt,V,lt),Ct===null?We=Dt:Ct.sibling=Dt,Ct=Dt);return bt&&Ta(J,lt),We}for(at=o(at);!Dt.done;lt++,Dt=ie.next())Dt=se(at,J,lt,Dt.value,_e),Dt!==null&&(t&&(dn=Dt.alternate,dn!==null&&at.delete(dn.key===null?lt:dn.key)),V=f(Dt,V,lt),Ct===null?We=Dt:Ct.sibling=Dt,Ct=Dt);return t&&at.forEach(function(OT){return i(J,OT)}),bt&&Ta(J,lt),We}function vt(J,V,ie,_e){if(typeof ie=="object"&&ie!==null&&ie.type===k&&ie.key===null&&ie.props.ref===void 0&&(ie=ie.props.children),typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case D:e:{for(var We=ie.key;V!==null;){if(V.key===We){if(We=ie.type,We===k){if(V.tag===7){r(J,V.sibling),_e=u(V,ie.props.children),ls(_e,ie),_e.return=J,J=_e;break e}}else if(V.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===be&&or(We)===V.type){r(J,V.sibling),_e=u(V,ie.props),ls(_e,ie),_e.return=J,J=_e;break e}r(J,V);break}else i(J,V);V=V.sibling}ie.type===k?(_e=er(ie.props.children,J.mode,_e,ie.key),ls(_e,ie),_e.return=J,J=_e):(_e=Qc(ie.type,ie.key,ie.props,null,J.mode,_e),ls(_e,ie),_e.return=J,J=_e)}return v(J);case N:e:{for(We=ie.key;V!==null;){if(V.key===We)if(V.tag===4&&V.stateNode.containerInfo===ie.containerInfo&&V.stateNode.implementation===ie.implementation){r(J,V.sibling),_e=u(V,ie.children||[]),_e.return=J,J=_e;break e}else{r(J,V);break}else i(J,V);V=V.sibling}_e=kd(ie,J.mode,_e),_e.return=J,J=_e}return v(J);case be:return ie=or(ie),vt(J,V,ie,_e)}if(He(ie))return Fe(J,V,ie,_e);if(de(ie)){if(We=de(ie),typeof We!="function")throw Error(s(150));return ie=We.call(ie),Qe(J,V,ie,_e)}if(typeof ie.then=="function")return vt(J,V,ou(ie),_e);if(ie.$$typeof===pe)return vt(J,V,iu(J,ie),_e);lu(J,ie)}return typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint"?(ie=""+ie,V!==null&&V.tag===6?(r(J,V.sibling),_e=u(V,ie),_e.return=J,J=_e):(r(J,V),_e=Hd(ie,J.mode,_e),_e.return=J,J=_e),v(J)):r(J,V)}return function(J,V,ie,_e){try{wl=0;var We=vt(J,V,ie,_e);return $r=null,We}catch(at){if(at===Jr||at===su)throw at;var Ct=Kn(29,at,null,J.mode);return Ct.lanes=_e,Ct.return=J,Ct}finally{}}}var cr=uv(!0),fv=uv(!1),cs=!1;function Qd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Jd(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function us(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function fs(t,i,r){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Bt&2)!==0){var u=o.pending;return u===null?i.next=i:(i.next=u.next,u.next=i),o.pending=i,i=Kc(t),Y_(t,null,r),i}return Zc(t,o,i,r),Kc(t)}function Cl(t,i,r){if(i=i.updateQueue,i!==null&&(i=i.shared,(r&4194048)!==0)){var o=i.lanes;o&=t.pendingLanes,r|=o,i.lanes=r,ae(t,r)}}function $d(t,i){var r=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,r===o)){var u=null,f=null;if(r=r.firstBaseUpdate,r!==null){do{var v={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};f===null?u=f=v:f=f.next=v,r=r.next}while(r!==null);f===null?u=f=i:f=f.next=i}else u=f=i;r={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=r;return}t=r.lastBaseUpdate,t===null?r.firstBaseUpdate=i:t.next=i,r.lastBaseUpdate=i}var eh=!1;function Rl(){if(eh){var t=Qr;if(t!==null)throw t}}function Nl(t,i,r,o){eh=!1;var u=t.updateQueue;cs=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var P=A,ee=P.next;P.next=null,v===null?f=ee:v.next=ee,v=P;var le=t.alternate;le!==null&&(le=le.updateQueue,A=le.lastBaseUpdate,A!==v&&(A===null?le.firstBaseUpdate=ee:A.next=ee,le.lastBaseUpdate=P))}if(f!==null){var ve=u.baseState;v=0,le=ee=P=null,A=f;do{var Y=A.lane&-536870913,se=Y!==A.lane;if(se?(wt&Y)===Y:(o&Y)===Y){Y!==0&&Y===sr&&(eh=!0),le!==null&&(le=le.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});e:{var Fe=t,Qe=A;Y=i;var vt=r;switch(Qe.tag){case 1:if(Fe=Qe.payload,typeof Fe=="function"){ve=Fe.call(vt,ve,Y);break e}ve=Fe;break e;case 3:Fe.flags=Fe.flags&-65537|128;case 0:if(Fe=Qe.payload,Y=typeof Fe=="function"?Fe.call(vt,ve,Y):Fe,Y==null)break e;ve=z({},ve,Y);break e;case 2:cs=!0}}Y=A.callback,Y!==null&&(t.flags|=64,se&&(t.flags|=8192),se=u.callbacks,se===null?u.callbacks=[Y]:se.push(Y))}else se={lane:Y,tag:A.tag,payload:A.payload,callback:A.callback,next:null},le===null?(ee=le=se,P=ve):le=le.next=se,v|=Y;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;se=A,A=se.next,se.next=null,u.lastBaseUpdate=se,u.shared.pending=null}}while(!0);le===null&&(P=ve),u.baseState=P,u.firstBaseUpdate=ee,u.lastBaseUpdate=le,f===null&&(u.shared.lanes=0),vs|=v,t.lanes=v,t.memoizedState=ve}}function dv(t,i){if(typeof t!="function")throw Error(s(191,t));t.call(i)}function hv(t,i){var r=t.callbacks;if(r!==null)for(t.callbacks=null,t=0;t<r.length;t++)dv(r[t],i)}var ds=rt(null),cu=rt(0);function pv(t,i){t=Ua,Pe(cu,t),Pe(ds,i),Ua=t|i.baseLanes}function th(){Pe(cu,Ua),Pe(ds,ds.current)}function nh(){Ua=cu.current,et(ds),et(cu)}var Cn=rt(null),In=null;function hs(t){var i=t.alternate;Pe(Rn,Rn.current&1),Pe(Cn,t),In===null&&(i===null||ds.current!==null||i.memoizedState!==null)&&(In=t)}function ih(t){Pe(Rn,Rn.current),Pe(Cn,t),In===null&&(In=t)}function mv(t){t.tag===22?(Pe(Rn,Rn.current),Pe(Cn,t),In===null&&(In=t)):ps()}function ps(){Pe(Rn,Rn.current),Pe(Cn,Cn.current)}function oi(t){et(Cn),In===t&&(In=null),et(Rn)}var Rn=rt(0);function Dl(t,i){Pe(Cn,Cn.current),Pe(Rn,i)}function ah(t){et(Rn),et(Cn),In===t&&(In=null)}function uu(t){for(var i=t;i!==null;){if(i.tag===13){var r=i.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||Ap(r)||wp(r)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!=="independent"){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Ca=0,_t=null,Xt=null,un=null,fu=!1,eo=!1,ur=!1,du=0,Ul=0,to=null,tM=0;function an(){throw Error(s(321))}function sh(t,i){if(i===null)return!1;for(var r=0;r<i.length&&r<t.length;r++)if(!ri(t[r],i[r]))return!1;return!0}function rh(t,i,r,o,u,f){return Ca=f,_t=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ce.H=t===null||t.memoizedState===null?Jv:$v,ur=!1,f=r(o,u),ur=!1,eo&&(f=_v(i,r,o,u)),gv(t),f}function gv(t){Ce.H=yu;var i=Xt!==null&&Xt.next!==null;if(Ca=0,un=Xt=_t=null,fu=!1,Ul=0,to=null,i)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&nu(t)&&(fn=!0))}function _v(t,i,r,o){_t=t;var u=0;do{if(eo&&(to=null),Ul=0,eo=!1,25<=u)throw Error(s(301));if(u+=1,un=Xt=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Ce.H=cM,f=i(r,o)}while(eo);return f}function nM(){var t=Ce.H,i=t.useState()[0];return i=typeof i.then=="function"?Ll(i):i,t=t.useState()[0],(Xt!==null?Xt.memoizedState:null)!==t&&(_t.flags|=1024),i}function oh(){var t=du!==0;return du=0,t}function lh(t,i,r){i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~r}function ch(t){if(fu){for(t=t.memoizedState;t!==null;){var i=t.queue;i!==null&&(i.pending=null),t=t.next}fu=!1}Ca=0,un=Xt=_t=null,eo=!1,Ul=du=0,to=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?_t.memoizedState=un=t:un=un.next=t,un}function on(){if(Xt===null){var t=_t.alternate;t=t!==null?t.memoizedState:null}else t=Xt.next;var i=un===null?_t.memoizedState:un.next;if(i!==null)un=i,Xt=t;else{if(t===null)throw _t.alternate===null?Error(s(467)):Error(s(310));Xt=t,t={memoizedState:Xt.memoizedState,baseState:Xt.baseState,baseQueue:Xt.baseQueue,queue:Xt.queue,next:null},un===null?_t.memoizedState=un=t:un=un.next=t}return un}function hu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ll(t){var i=Ul;return Ul+=1,to===null&&(to=[]),t=ov(to,t,i),i=_t,(un===null?i.memoizedState:un.next)===null&&(i=i.alternate,Ce.H=i===null||i.memoizedState===null?Jv:$v),t}function pu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Ll(t);if(t.$$typeof===X)return;if(t.$$typeof===pe)return wn(t)}throw Error(s(438,String(t)))}function uh(t){var i=null,r=_t.updateQueue;if(r!==null&&(i=r.memoCache),i==null){var o=_t.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(i={data:o.data.map(function(u){return u.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),r===null&&(r=hu(),_t.updateQueue=r),r.memoCache=i,r=i.data[i.index],r===void 0)for(r=i.data[i.index]=Array(t),o=0;o<t;o++)r[o]=Ke;return i.index++,r}function Ra(t,i){return typeof i=="function"?i(t):i}function mu(t){var i=on();return fh(i,Xt,t)}function fh(t,i,r){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=r;var u=t.baseQueue,f=o.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}i.baseQueue=u=f,o.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{i=u.next;var A=v=null,P=null,ee=i,le=!1;do{var ve=ee.lane&-536870913;if(ve!==ee.lane?(wt&ve)===ve:(Ca&ve)===ve){var Y=ee.revertLane;if(Y===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null}),ve===sr&&(le=!0);else if((Ca&Y)===Y){ee=ee.next,Y===sr&&(le=!0);continue}else ve={lane:0,revertLane:ee.revertLane,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},P===null?(A=P=ve,v=f):P=P.next=ve,_t.lanes|=Y,vs|=Y;ve=ee.action,ur&&r(f,ve),f=ee.hasEagerState?ee.eagerState:r(f,ve)}else Y={lane:ve,revertLane:ee.revertLane,gesture:ee.gesture,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},P===null?(A=P=Y,v=f):P=P.next=Y,_t.lanes|=ve,vs|=ve;ee=ee.next}while(ee!==null&&ee!==i);if(P===null?v=f:P.next=A,!ri(f,t.memoizedState)&&(fn=!0,le&&(r=Qr,r!==null)))throw r;t.memoizedState=f,t.baseState=v,t.baseQueue=P,o.lastRenderedState=f}return u===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function dh(t){var i=on(),r=i.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=t;var o=r.dispatch,u=r.pending,f=i.memoizedState;if(u!==null){r.pending=null;var v=u=u.next;do f=t(f,v.action),v=v.next;while(v!==u);ri(f,i.memoizedState)||(fn=!0),i.memoizedState=f,i.baseQueue===null&&(i.baseState=f),r.lastRenderedState=f}return[f,o]}function vv(t,i,r){var o=_t,u=on(),f=bt;if(f){if(r===void 0)throw Error(s(407));r=r()}else r=i();var v=!ri((Xt||u).memoizedState,r);if(v&&(u.memoizedState=r,fn=!0),u=u.queue,mh(Sv.bind(null,o,u,t),[t]),t=u.getSnapshot!==i||v||un!==null&&(un.memoizedState.tag&1)!==0,no(t?9:8,{destroy:void 0},xv.bind(null,o,u,r,i),null),t){if(o.flags|=2048,Zt===null)throw Error(s(349));f||(Ca&127)!==0||yv(o,i,r)}return r}function yv(t,i,r){t.flags|=16384,t={getSnapshot:i,value:r},i=_t.updateQueue,i===null?(i=hu(),_t.updateQueue=i,i.stores=[t]):(r=i.stores,r===null?i.stores=[t]:r.push(t))}function xv(t,i,r,o){i.value=r,i.getSnapshot=o,bv(i)&&Ev(t)}function Sv(t,i,r){return r(function(){bv(i)&&Ev(t)})}function bv(t){var i=t.getSnapshot;t=t.value;try{var r=i();return!ri(t,r)}catch{return!0}}function Ev(t){var i=$s(t,2);i!==null&&ei(i,t,2)}function hh(t){var i=Vn();if(typeof t=="function"){var r=t;if(t=r(),ur){ln(!0);try{r()}finally{ln(!1)}}}return i.memoizedState=i.baseState=t,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:t},i}function Mv(t,i,r,o){return t.baseState=r,fh(t,Xt,typeof o=="function"?o:Ra)}function iM(t,i,r,o,u){if(vu(t))throw Error(s(485));if(t=i.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};Ce.T!==null?r(!0):f.isTransition=!1,o(f),r=i.pending,r===null?(f.next=i.pending=f,Tv(i,f)):(f.next=r.next,i.pending=r.next=f)}}function Tv(t,i){var r=i.action,o=i.payload,u=t.state;if(i.isTransition){var f=Ce.T,v={};v.types=f!==null?f.types:null,Ce.T=v;try{var A=r(u,o),P=Ce.S;P!==null&&P(v,A),Av(t,i,A)}catch(ee){ph(t,i,ee)}finally{f!==null&&v.types!==null&&(f.types=v.types),Ce.T=f}}else try{f=r(u,o),Av(t,i,f)}catch(ee){ph(t,i,ee)}}function Av(t,i,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(o){wv(t,i,o)},function(o){return ph(t,i,o)}):wv(t,i,r)}function wv(t,i,r){i.status="fulfilled",i.value=r,Cv(i),t.state=r,i=t.pending,i!==null&&(r=i.next,r===i?t.pending=null:(r=r.next,i.next=r,Tv(t,r)))}function ph(t,i,r){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do i.status="rejected",i.reason=r,Cv(i),i=i.next;while(i!==o)}t.action=null}function Cv(t){t=t.listeners;for(var i=0;i<t.length;i++)(0,t[i])()}function Rv(t,i){return i}function Nv(t,i){if(bt){var r=Zt.formState;if(r!==null){e:{var o=_t;if(bt){if(Qt){t:{for(var u=Qt,f=Ti;u.nodeType!==8;){if(!f){u=null;break t}if(u=wi(u.nextSibling),u===null){u=null;break t}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Qt=wi(u.nextSibling),o=u.data==="F!";break e}}rs(o)}o=!1}o&&(i=r[0])}}return r=Vn(),r.memoizedState=r.baseState=i,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rv,lastRenderedState:i},r.queue=o,r=Zv.bind(null,_t,o),o.dispatch=r,o=hh(!1),f=xh.bind(null,_t,!1,o.queue),o=Vn(),u={state:i,dispatch:null,action:t,pending:null},o.queue=u,r=iM.bind(null,_t,u,f,r),u.dispatch=r,o.memoizedState=t,[i,r,!1]}function Dv(t){var i=on();return Uv(i,Xt,t)}function Uv(t,i,r){if(i=fh(t,i,Rv)[0],t=mu(Ra)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var o=Ll(i)}catch(v){throw v===Jr?su:v}else o=i;i=on();var u=i.queue,f=u.dispatch;return r!==i.memoizedState&&(_t.flags|=2048,no(9,{destroy:void 0},aM.bind(null,u,r),null)),[o,f,t]}function aM(t,i){t.action=i}function Lv(t){var i=on(),r=Xt;if(r!==null)return Uv(i,r,t);on(),i=i.memoizedState,r=on();var o=r.queue.dispatch;return r.memoizedState=t,[i,o,!1]}function no(t,i,r,o){return t={tag:t,create:r,deps:o,inst:i,next:null},i=_t.updateQueue,i===null&&(i=hu(),_t.updateQueue=i),r=i.lastEffect,r===null?i.lastEffect=t.next=t:(o=r.next,r.next=t,t.next=o,i.lastEffect=t),t}function Ov(){return on().memoizedState}function gu(t,i,r,o){var u=Vn();_t.flags|=t,u.memoizedState=no(1|i,{destroy:void 0},r,o===void 0?null:o)}function _u(t,i,r,o){var u=on();o=o===void 0?null:o;var f=u.memoizedState.inst;Xt!==null&&o!==null&&sh(o,Xt.memoizedState.deps)?u.memoizedState=no(i,f,r,o):(_t.flags|=t,u.memoizedState=no(1|i,f,r,o))}function Iv(t,i){gu(8390656,8,t,i)}function mh(t,i){_u(2048,8,t,i)}function sM(t){_t.flags|=4;var i=_t.updateQueue;if(i===null)i=hu(),_t.updateQueue=i,i.events=[t];else{var r=i.events;r===null?i.events=[t]:r.push(t)}}function Pv(t){var i=on().memoizedState;return sM({ref:i,nextImpl:t}),function(){if((Bt&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}function zv(t,i){return _u(4,2,t,i)}function Bv(t,i){return _u(4,4,t,i)}function Fv(t,i){if(typeof i=="function"){t=t();var r=i(t);return function(){typeof r=="function"?r():i(null)}}if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Hv(t,i,r){r=r!=null?r.concat([t]):null,_u(4,4,Fv.bind(null,i,t),r)}function gh(){}function kv(t,i){var r=on();i=i===void 0?null:i;var o=r.memoizedState;return i!==null&&sh(i,o[1])?o[0]:(r.memoizedState=[t,i],t)}function Vv(t,i){var r=on();i=i===void 0?null:i;var o=r.memoizedState;if(i!==null&&sh(i,o[1]))return o[0];if(o=t(),ur){ln(!0);try{t()}finally{ln(!1)}}return r.memoizedState=[o,i],o}function _h(t,i,r){return r===void 0||(Ca&1073741824)!==0&&(wt&261930)===0?t.memoizedState=i:(t.memoizedState=r,t=J0(),_t.lanes|=t,vs|=t,r)}function Gv(t,i,r,o){return ri(r,i)?r:ds.current!==null?(t=_h(t,r,o),ri(t,i)||(fn=!0),t):(Ca&106)===0||(Ca&1073741824)!==0&&(wt&261930)===0?(fn=!0,t.memoizedState=r):(t=J0(),_t.lanes|=t,vs|=t,i)}function jv(t,i,r,o,u){var f=Le.p;Le.p=f!==0&&8>f?f:8;var v=Ce.T,A={};A.types=v!==null?v.types:null,Ce.T=A,xh(t,!1,i,r);try{var P=u(),ee=Ce.S;if(ee!==null&&ee(A,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var le=eM(P,o);Ol(t,i,le,fi(t))}else Ol(t,i,o,fi(t))}catch(ve){Ol(t,i,{then:function(){},status:"rejected",reason:ve},fi())}finally{Le.p=f,v!==null&&A.types!==null&&(v.types=A.types),Ce.T=v}}function rM(){}function vh(t,i,r,o){if(t.tag!==5)throw Error(s(476));var u=Xv(t).queue;jv(t,u,i,Et,r===null?rM:function(){return qv(t),r(o)})}function Xv(t){var i=t.memoizedState;if(i!==null)return i;i={memoizedState:Et,baseState:Et,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:Et},next:null};var r={};return i.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:r},next:null},t.memoizedState=i,t=t.alternate,t!==null&&(t.memoizedState=i),i}function qv(t){var i=Xv(t);i.next===null&&(i=t.alternate.memoizedState),Ol(t,i.next.queue,{},fi())}function yh(){return wn(bo)}function Wv(){return on().memoizedState}function Yv(){return on().memoizedState}function oM(t){for(var i=t.return;i!==null;){switch(i.tag){case 24:case 3:var r=fi();t=us(r);var o=fs(i,t,r);o!==null&&(ei(o,i,r),Cl(o,i,r)),i={cache:Wd()},t.payload=i;return}i=i.return}}function lM(t,i,r){var o=fi();r={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},vu(t)?Kv(i,r):(r=Bd(t,i,r,o),r!==null&&(ei(r,t,o),Qv(r,i,o)))}function Zv(t,i,r){var o=fi();Ol(t,i,r,o)}function Ol(t,i,r,o){var u={lane:o,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(vu(t))Kv(i,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=i.lastRenderedReducer,f!==null))try{var v=i.lastRenderedState,A=f(v,r);if(u.hasEagerState=!0,u.eagerState=A,ri(A,v))return Zc(t,i,u,0),Zt===null&&Yc(),!1}catch{}finally{}if(r=Bd(t,i,u,o),r!==null)return ei(r,t,o),Qv(r,i,o),!0}return!1}function xh(t,i,r,o){if(o={lane:2,revertLane:up(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},vu(t)){if(i)throw Error(s(479))}else i=Bd(t,r,o,2),i!==null&&ei(i,t,2)}function vu(t){var i=t.alternate;return t===_t||i!==null&&i===_t}function Kv(t,i){eo=fu=!0;var r=t.pending;r===null?i.next=i:(i.next=r.next,r.next=i),t.pending=i}function Qv(t,i,r){if((r&4194048)!==0){var o=i.lanes;o&=t.pendingLanes,r|=o,i.lanes=r,ae(t,r)}}var yu={readContext:wn,use:pu,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},Jv={readContext:wn,use:pu,useCallback:function(t,i){return Vn().memoizedState=[t,i===void 0?null:i],t},useContext:wn,useEffect:Iv,useImperativeHandle:function(t,i,r){r=r!=null?r.concat([t]):null,gu(4194308,4,Fv.bind(null,i,t),r)},useLayoutEffect:function(t,i){return gu(4194308,4,t,i)},useInsertionEffect:function(t,i){gu(4,2,t,i)},useMemo:function(t,i){var r=Vn();i=i===void 0?null:i;var o=t();if(ur){ln(!0);try{t()}finally{ln(!1)}}return r.memoizedState=[o,i],o},useReducer:function(t,i,r){var o=Vn();if(r!==void 0){var u=r(i);if(ur){ln(!0);try{r(i)}finally{ln(!1)}}}else u=i;return o.memoizedState=o.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},o.queue=t,t=t.dispatch=lM.bind(null,_t,t),[o.memoizedState,t]},useRef:function(t){var i=Vn();return t={current:t},i.memoizedState=t},useState:function(t){t=hh(t);var i=t.queue,r=Zv.bind(null,_t,i);return i.dispatch=r,[t.memoizedState,r]},useDebugValue:gh,useDeferredValue:function(t,i){var r=Vn();return _h(r,t,i)},useTransition:function(){var t=hh(!1);return t=jv.bind(null,_t,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,i,r){var o=_t,u=Vn();if(bt){if(r===void 0)throw Error(s(407));r=r()}else{if(r=i(),Zt===null)throw Error(s(349));(wt&127)!==0||yv(o,i,r)}u.memoizedState=r;var f={value:r,getSnapshot:i};return u.queue=f,Iv(Sv.bind(null,o,f,t),[t]),o.flags|=2048,no(9,{destroy:void 0},xv.bind(null,o,f,r,i),null),r},useId:function(){var t=Vn(),i=Zt.identifierPrefix;if(bt){var r=aa,o=ia;r=(o&~(1<<32-pn(o)-1)).toString(32)+r,i="_"+i+"R_"+r,r=du++,0<r&&(i+="H"+r.toString(32)),i+="_"}else r=tM++,i="_"+i+"r_"+r.toString(32)+"_";return t.memoizedState=i},useHostTransitionStatus:yh,useFormState:Nv,useActionState:Nv,useOptimistic:function(t){var i=Vn();i.memoizedState=i.baseState=t;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=r,i=xh.bind(null,_t,!0,r),r.dispatch=i,[t,i]},useMemoCache:uh,useCacheRefresh:function(){return Vn().memoizedState=oM.bind(null,_t)},useEffectEvent:function(t){var i=Vn(),r={impl:t};return i.memoizedState=r,function(){if((Bt&2)!==0)throw Error(s(440));return r.impl.apply(void 0,arguments)}}},$v={readContext:wn,use:pu,useCallback:kv,useContext:wn,useEffect:mh,useImperativeHandle:Hv,useInsertionEffect:zv,useLayoutEffect:Bv,useMemo:Vv,useReducer:mu,useRef:Ov,useState:function(){return mu(Ra)},useDebugValue:gh,useDeferredValue:function(t,i){var r=on();return Gv(r,Xt.memoizedState,t,i)},useTransition:function(){var t=mu(Ra)[0],i=on().memoizedState;return[typeof t=="boolean"?t:Ll(t),i]},useSyncExternalStore:vv,useId:Wv,useHostTransitionStatus:yh,useFormState:Dv,useActionState:Dv,useOptimistic:function(t,i){var r=on();return Mv(r,Xt,t,i)},useMemoCache:uh,useCacheRefresh:Yv,useEffectEvent:Pv},cM={readContext:wn,use:pu,useCallback:kv,useContext:wn,useEffect:mh,useImperativeHandle:Hv,useInsertionEffect:zv,useLayoutEffect:Bv,useMemo:Vv,useReducer:dh,useRef:Ov,useState:function(){return dh(Ra)},useDebugValue:gh,useDeferredValue:function(t,i){var r=on();return Xt===null?_h(r,t,i):Gv(r,Xt.memoizedState,t,i)},useTransition:function(){var t=dh(Ra)[0],i=on().memoizedState;return[typeof t=="boolean"?t:Ll(t),i]},useSyncExternalStore:vv,useId:Wv,useHostTransitionStatus:yh,useFormState:Lv,useActionState:Lv,useOptimistic:function(t,i){var r=on();return Xt!==null?Mv(r,Xt,t,i):(r.baseState=t,[t,r.queue.dispatch])},useMemoCache:uh,useCacheRefresh:Yv,useEffectEvent:Pv};function Sh(t,i,r,o){i=t.memoizedState,r=r(o,i),r=r==null?i:z({},i,r),t.memoizedState=r,t.lanes===0&&(t.updateQueue.baseState=r)}var bh={enqueueSetState:function(t,i,r){t=t._reactInternals;var o=fi(),u=us(o);u.payload=i,r!=null&&(u.callback=r),i=fs(t,u,o),i!==null&&(ei(i,t,o),Cl(i,t,o))},enqueueReplaceState:function(t,i,r){t=t._reactInternals;var o=fi(),u=us(o);u.tag=1,u.payload=i,r!=null&&(u.callback=r),i=fs(t,u,o),i!==null&&(ei(i,t,o),Cl(i,t,o))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var r=fi(),o=us(r);o.tag=2,i!=null&&(o.callback=i),i=fs(t,o,r),i!==null&&(ei(i,t,r),Cl(i,t,r))}};function e0(t,i,r,o,u,f,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,v):i.prototype&&i.prototype.isPureReactComponent?!xl(r,o)||!xl(u,f):!0}function t0(t,i,r,o){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(r,o),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(r,o),i.state!==t&&bh.enqueueReplaceState(i,i.state,null)}function fr(t,i){var r=i;if("ref"in i){r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}if(t=t.defaultProps){r===i&&(r=z({},r));for(var u in t)r[u]===void 0&&(r[u]=t[u])}return r}function n0(t){Wc(t)}function i0(t){console.error(t)}function a0(t){Wc(t)}function xu(t,i){try{var r=t.onUncaughtError;r(i.value,{componentStack:i.stack})}catch(o){setTimeout(function(){throw o})}}function s0(t,i,r){try{var o=t.onCaughtError;o(r.value,{componentStack:r.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Eh(t,i,r){return r=us(r),r.tag=3,r.payload={element:null},r.callback=function(){xu(t,i)},r}function r0(t){return t=us(t),t.tag=3,t}function o0(t,i,r,o){var u=r.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;t.payload=function(){return u(f)},t.callback=function(){s0(i,r,o)}}var v=r.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){s0(i,r,o),typeof u!="function"&&(ys===null?ys=new Set([this]):ys.add(this));var A=o.stack;this.componentDidCatch(o.value,{componentStack:A!==null?A:""})})}function uM(t,i,r,o,u){if(r.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(i=r.alternate,i!==null&&ir(i,r,u,!0),r=Cn.current,r!==null){switch(r.tag){case 31:case 13:case 19:return In===null?ku():r.alternate===null&&sn===0&&(sn=3),r.flags&=-257,r.flags|=65536,r.lanes=u,o===ru?r.flags|=16384:(i=r.updateQueue,i===null?r.updateQueue=new Set([o]):i.add(o),op(t,o,u)),!1;case 22:return r.flags|=65536,o===ru?r.flags|=16384:(i=r.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([o])},r.updateQueue=i):(r=i.retryQueue,r===null?i.retryQueue=new Set([o]):r.add(o)),op(t,o,u)),!1}throw Error(s(435,r.tag))}return op(t,o,u),ku(),!1}if(bt)return i=Cn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=u,o!==Gd&&(t=Error(s(422),{cause:o}),El(bi(t,r)))):(o!==Gd&&(i=Error(s(423),{cause:o}),El(bi(i,r))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,o=bi(o,r),u=Eh(t.stateNode,o,u),$d(t,u),sn!==4&&(sn=2)),!1;var f=Error(s(520),{cause:o});if(f=bi(f,r),Vl===null?Vl=[f]:Vl.push(f),sn!==4&&(sn=2),i===null)return!0;o=bi(o,r),r=i;do{switch(r.tag){case 3:return r.flags|=65536,t=u&-u,r.lanes|=t,t=Eh(r.stateNode,o,t),$d(r,t),!1;case 1:if(i=r.type,f=r.stateNode,(r.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ys===null||!ys.has(f))))return r.flags|=65536,u&=-u,r.lanes|=u,u=r0(u),o0(u,t,r,o),$d(r,u),!1;break;case 22:if(r.memoizedState!==null)return r.flags|=65536,!1}r=r.return}while(r!==null);return!1}var Mh=Error(s(461)),fn=!1;function _n(t,i,r,o){i.child=t===null?fv(i,null,r,o):cr(i,t.child,r,o)}function l0(t,i,r,o,u){r=r.render;var f=i.ref;if("ref"in o){var v={};for(var A in o)A!=="ref"&&(v[A]=o[A])}else v=o;return ar(i),o=rh(t,i,r,v,f,u),A=oh(),t!==null&&!fn?(lh(t,i,u),Na(t,i,u)):(bt&&A&&$c(i),i.flags|=1,_n(t,i,o,u),i.child)}function c0(t,i,r,o,u){if(t===null){var f=r.type;return typeof f=="function"&&!Fd(f)&&f.defaultProps===void 0&&r.compare===null?(i.tag=15,i.type=f,u0(t,i,f,o,u)):(t=Qc(r.type,null,o,i,i.mode,u),t.ref=i.ref,t.return=i,i.child=t)}if(f=t.child,!Uh(t,u)){var v=f.memoizedProps;if(r=r.compare,r=r!==null?r:xl,r(v,o)&&t.ref===i.ref)return Na(t,i,u)}return i.flags|=1,t=Ma(f,o),t.ref=i.ref,t.return=i,i.child=t}function u0(t,i,r,o,u){if(t!==null){var f=t.memoizedProps;if(xl(f,o)&&t.ref===i.ref)if(fn=!1,i.pendingProps=o=f,Uh(t,u))(t.flags&131072)!==0&&(fn=!0);else return i.lanes=t.lanes,Na(t,i,u)}return Th(t,i,r,o,u)}function f0(t,i,r,o){var u=o.children,f=t!==null?t.memoizedState:null;if(t===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((i.flags&128)!==0){if(f=f!==null?f.baseLanes|r:r,t!==null){for(o=i.child=t.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,i.child=null;return d0(t,i,f,r,o)}if((r&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},t!==null&&au(i,f!==null?f.cachePool:null),f!==null?pv(i,f):th(),mv(i);else return o=i.lanes=536870912,d0(t,i,f!==null?f.baseLanes|r:r,r,o)}else f!==null?(au(i,f.cachePool),pv(i,f),ps(),i.memoizedState=null):(t!==null&&au(i,null),th(),ps());return _n(t,i,u,r),i.child}function Il(t,i){return t!==null&&t.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function d0(t,i,r,o,u){var f=Zd();return f=f===null?null:{parent:cn._currentValue,pool:f},i.memoizedState={baseLanes:r,cachePool:f},t!==null&&au(i,null),th(),mv(i),t!==null&&ir(t,i,o,!0),i.childLanes=u,null}function Su(t,i){return i=bu({mode:i.mode,children:i.children},t.mode),i.ref=t.ref,t.child=i,i.return=t,i}function h0(t,i,r){return cr(i,t.child,null,r),t=Su(i,i.pendingProps),t.flags|=2,oi(i),i.memoizedState=null,t}function fM(t,i,r){var o=i.pendingProps,u=(i.flags&128)!==0;if(i.flags&=-129,t===null){if(bt){if(o.mode==="hidden")return t=Su(i,o),i.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Il(null,t);if(ih(i),(t=Qt)?(t=Fy(t,Ti),t=t!==null&&t.data==="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:as!==null?{id:ia,overflow:aa}:null,retryLane:536870912,hydrationErrors:null},r=K_(t),r.return=i,i.child=r,En=i,Qt=null)):t=null,t===null)throw rs(i);return i.lanes=536870912,null}return Su(i,o)}var f=t.memoizedState;if(f!==null){var v=f.dehydrated;if(ih(i),u)if(i.flags&256)i.flags&=-257,i=h0(t,i,r);else if(i.memoizedState!==null)i.child=t.child,i.flags|=128,i=null;else throw Error(s(558));else if(fn||ir(t,i,r,!1),u=(r&t.childLanes)!==0,fn||u){if(ds.current===null){if(o=Zt,o!==null&&(v=q(o,r),v!==0&&v!==f.retryLane))throw f.retryLane=v,$s(t,v),ei(o,t,v),Mh;ku()}i=h0(t,i,r)}else t=f.treeContext,Qt=wi(v.nextSibling),En=i,bt=!0,ss=null,Ti=!1,t!==null&&$_(i,t),i=Su(i,o),i.flags|=134221824;return i}return t=Ma(t.child,{mode:o.mode,children:o.children}),t.ref=i.ref,i.child=t,t.return=i,t}function io(t,i){var r=i.ref;if(r===null)t!==null&&t.ref!==null&&(i.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(s(284));(t===null||t.ref!==r)&&(i.flags|=4194816)}}function Th(t,i,r,o,u){return ar(i),r=rh(t,i,r,o,void 0,u),o=oh(),t!==null&&!fn?(lh(t,i,u),Na(t,i,u)):(bt&&o&&$c(i),i.flags|=1,_n(t,i,r,u),i.child)}function p0(t,i,r,o,u,f){return ar(i),i.updateQueue=null,r=_v(i,o,r,u),gv(t),o=oh(),t!==null&&!fn?(lh(t,i,f),Na(t,i,f)):(bt&&o&&$c(i),i.flags|=1,_n(t,i,r,f),i.child)}function m0(t,i,r,o,u){if(ar(i),i.stateNode===null){var f=Wr,v=r.contextType;typeof v=="object"&&v!==null&&(f=wn(v)),f=new r(o,f),i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=bh,i.stateNode=f,f._reactInternals=i,f=i.stateNode,f.props=o,f.state=i.memoizedState,f.refs={},Qd(i),v=r.contextType,f.context=typeof v=="object"&&v!==null?wn(v):Wr,f.state=i.memoizedState,v=r.getDerivedStateFromProps,typeof v=="function"&&(Sh(i,r,v,o),f.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&bh.enqueueReplaceState(f,f.state,null),Nl(i,o,f,u),Rl(),f.state=i.memoizedState),typeof f.componentDidMount=="function"&&(i.flags|=4194308),o=!0}else if(t===null){f=i.stateNode;var A=i.memoizedProps,P=fr(r,A);f.props=P;var ee=f.context,le=r.contextType;v=Wr,typeof le=="object"&&le!==null&&(v=wn(le));var ve=r.getDerivedStateFromProps;le=typeof ve=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=i.pendingProps!==A,le||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||ee!==v)&&t0(i,f,o,v),cs=!1;var Y=i.memoizedState;f.state=Y,Nl(i,o,f,u),Rl(),ee=i.memoizedState,A||Y!==ee||cs?(typeof ve=="function"&&(Sh(i,r,ve,o),ee=i.memoizedState),(P=cs||e0(i,r,P,o,Y,ee,v))?(le||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(i.flags|=4194308)):(typeof f.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=o,i.memoizedState=ee),f.props=o,f.state=ee,f.context=v,o=P):(typeof f.componentDidMount=="function"&&(i.flags|=4194308),o=!1)}else{f=i.stateNode,Jd(t,i),v=i.memoizedProps,le=fr(r,v),f.props=le,ve=i.pendingProps,Y=f.context,ee=r.contextType,P=Wr,typeof ee=="object"&&ee!==null&&(P=wn(ee)),A=r.getDerivedStateFromProps,(ee=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==ve||Y!==P)&&t0(i,f,o,P),cs=!1,Y=i.memoizedState,f.state=Y,Nl(i,o,f,u),Rl();var se=i.memoizedState;v!==ve||Y!==se||cs||t!==null&&t.dependencies!==null&&nu(t.dependencies)?(typeof A=="function"&&(Sh(i,r,A,o),se=i.memoizedState),(le=cs||e0(i,r,le,o,Y,se,P)||t!==null&&t.dependencies!==null&&nu(t.dependencies))?(ee||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,se,P),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,se,P)),typeof f.componentDidUpdate=="function"&&(i.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(i.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(i.flags|=1024),i.memoizedProps=o,i.memoizedState=se),f.props=o,f.state=se,f.context=P,o=le):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(i.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(i.flags|=1024),o=!1)}return f=o,io(t,i),o=(i.flags&128)!==0,f||o?(f=i.stateNode,r=o&&typeof r.getDerivedStateFromError!="function"?null:f.render(),i.flags|=1,t!==null&&o?(i.child=cr(i,t.child,null,u),i.child=cr(i,null,r,u)):_n(t,i,r,u),i.memoizedState=f.state,t=i.child):t=Na(t,i,u),t}function g0(t,i,r,o){return tr(),i.flags|=256,_n(t,i,r,o),i.child}var Ah={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wh(t){return{baseLanes:t,cachePool:sv()}}function Ch(t,i,r){return t=t!==null?t.childLanes&~r:0,i&&(t|=ui),t}function _0(t,i,r){var o=i.pendingProps,u=!1,f=(i.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(Rn.current&2)!==0),v&&(u=!0,i.flags&=-129),v=(i.flags&32)!==0,i.flags&=-33,t===null){if(bt){if(u?hs(i):ps(),(t=Qt)?(t=Fy(t,Ti),t=t!==null&&t.data!=="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:as!==null?{id:ia,overflow:aa}:null,retryLane:536870912,hydrationErrors:null},r=K_(t),r.return=i,i.child=r,En=i,Qt=null)):t=null,t===null)throw rs(i);return wp(t)?i.lanes=32:i.lanes=536870912,null}return f=o.children,o=o.fallback,u?(ps(),u=i.mode,f=bu({mode:"hidden",children:f},u),o=er(o,u,r,null),f.return=i,o.return=i,f.sibling=o,i.child=f,o=i.child,o.memoizedState=wh(r),o.childLanes=Ch(t,v,r),i.memoizedState=Ah,Il(null,o)):(hs(i),Rh(i,f))}var A=t.memoizedState;if(A!==null){var P=A.dehydrated;if(P!==null)return dM(t,i,f,v,o,P,A,r)}return u?(ps(),u=o.fallback,f=i.mode,A=t.child,P=A.sibling,o=Ma(A,{mode:"hidden",children:o.children}),o.subtreeFlags=A.subtreeFlags&1206910976,P!==null?u=Ma(P,u):(u=er(u,f,r,null),u.flags|=2),u.return=i,o.return=i,o.sibling=u,i.child=o,Il(null,o),o=i.child,u=t.child.memoizedState,u===null?u=wh(r):(f=u.cachePool,f!==null?(A=cn._currentValue,f=f.parent!==A?{parent:A,pool:A}:f):f=sv(),u={baseLanes:u.baseLanes|r,cachePool:f}),o.memoizedState=u,o.childLanes=Ch(t,v,r),i.memoizedState=Ah,Il(t.child,o)):(hs(i),r=t.child,t=r.sibling,r=Ma(r,{mode:"visible",children:o.children}),r.return=i,r.sibling=null,t!==null&&(v=i.deletions,v===null?(i.deletions=[t],i.flags|=16):v.push(t)),i.child=r,i.memoizedState=null,r)}function Rh(t,i){return i=bu({mode:"visible",children:i},t.mode),i.return=t,t.child=i}function bu(t,i){return t=Kn(22,t,null,i),t.lanes=0,t}function Eu(t,i,r){return cr(i,t.child,null,r),t=Rh(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function dM(t,i,r,o,u,f,v,A){if(r)return i.flags&256?(hs(i),i.flags&=-257,Eu(t,i,A)):i.memoizedState!==null?(ps(),i.child=t.child,i.flags|=128,null):(ps(),f=u.fallback,v=i.mode,u=bu({mode:"visible",children:u.children},v),f=er(f,v,A,null),f.flags|=2,u.return=i,f.return=i,u.sibling=f,i.child=u,cr(i,t.child,null,A),u=i.child,u.memoizedState=wh(A),u.childLanes=Ch(t,o,A),i.memoizedState=Ah,Il(null,u));if(hs(i),wp(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var P=o.dgst;return o=P,o!==""&&(u=Error(s(419)),u.stack="",u.digest=o,El({value:u,source:null,stack:null})),Eu(t,i,A)}if(fn||ir(t,i,A,!1),o=(A&t.childLanes)!==0,fn||o){if(ds.current!==null)return Eu(t,i,A);if(o=Zt,o!==null&&(u=q(o,A),u!==0&&u!==v.retryLane))throw v.retryLane=u,$s(t,u),ei(o,t,u),Mh;return Ap(f)||ku(),Eu(t,i,A)}return Ap(f)?(i.flags|=192,i.child=t.child,null):(t=v.treeContext,Qt=wi(f.nextSibling),En=i,bt=!0,ss=null,Ti=!1,t!==null&&$_(i,t),i=Rh(i,u.children),i.flags|=134221824,i)}function v0(t,i,r){t.lanes|=i;var o=t.alternate;o!==null&&(o.lanes|=i),tu(t.return,i,r)}function y0(t){for(var i=null;t!==null;){var r=t.alternate;r!==null&&uu(r)===null&&(i=t),t=t.sibling}return i}function Mu(t,i,r,o,u,f){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:o,tail:r,tailMode:u,treeForkCount:f}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=o,v.tail=r,v.tailMode=u,v.treeForkCount=f)}function Nh(t){var i=t.child;for(t.child=null;i!==null;){var r=i.sibling;i.sibling=t.child,t.child=i,i=r}}function Dh(t,i,r){var o=i.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var v=Rn.current;if(i.flags&128)return Dl(i,v),null;var A=(v&2)!==0;if(A?(v=v&1|2,i.flags|=128):v&=1,Dl(i,v),u==="backwards"&&t!==null?(Nh(t),_n(t,i,o,r),Nh(t)):_n(t,i,o,r),o=bt?bl:0,!A&&t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&v0(t,r,i);else if(t.tag===19)v0(t,r,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":r=y0(i.child),r===null?(u=i.child,i.child=null):(u=r.sibling,r.sibling=null,Nh(i)),Mu(i,!0,u,null,f,o);break;case"unstable_legacy-backwards":for(r=null,u=i.child,i.child=null;u!==null;){if(t=u.alternate,t!==null&&uu(t)===null){i.child=u;break}t=u.sibling,u.sibling=r,r=u,u=t}Mu(i,!0,r,null,f,o);break;case"together":Mu(i,!1,null,null,void 0,o);break;case"independent":i.memoizedState=null;break;default:r=y0(i.child),r===null?(u=i.child,i.child=null):(u=r.sibling,r.sibling=null),Mu(i,!1,u,r,f,o)}return i.child}function x0(t,i,r){var o=i.pendingProps;return os(i,i.type,o.value),_n(t,i,o.children,r),i.child}function Na(t,i,r){if(t!==null&&(i.dependencies=t.dependencies),vs|=i.lanes,(r&i.childLanes)===0)if(t!==null){if(ir(t,i,r,!1),(r&i.childLanes)===0)return null}else return null;if(t!==null&&i.child!==t.child)throw Error(s(153));if(i.child!==null){for(t=i.child,r=Ma(t,t.pendingProps),i.child=r,r.return=i;t.sibling!==null;)t=t.sibling,r=r.sibling=Ma(t,t.pendingProps),r.return=i;r.sibling=null}return i.child}function Uh(t,i){return(t.lanes&i)!==0?!0:(t=t.dependencies,!!(t!==null&&nu(t)))}function hM(t,i,r){switch(i.tag){case 3:re(i,i.stateNode.containerInfo),os(i,cn,t.memoizedState.cache),tr();break;case 27:case 5:Ee(i);break;case 4:re(i,i.stateNode.containerInfo);break;case 10:os(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,ih(i),null;break;case 13:var o=i.memoizedState;if(o!==null){if(o.dehydrated!==null)return hs(i),i.flags|=128,null;o=ir(t,i,r,!1);var u=i.child.childLanes;return o||(r&u)!==0?_0(t,i,r):(hs(i),t=Na(t,i,r),t!==null?t.sibling:null)}hs(i);break;case 19:if(i.flags&128)return Dh(t,i,r);if(u=(t.flags&128)!==0,o=(r&i.childLanes)!==0,o||(ir(t,i,r,!1),o=(r&i.childLanes)!==0),u){if(o)return Dh(t,i,r);i.flags|=128}if(u=i.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Dl(i,Rn.current),o)break;return null;case 22:return i.lanes=0,f0(t,i,r,i.pendingProps);case 24:os(i,cn,t.memoizedState.cache)}return Na(t,i,r)}function S0(t,i,r){if(t!==null)if(t.memoizedProps!==i.pendingProps)fn=!0;else{if(!Uh(t,r)&&(i.flags&128)===0)return fn=!1,hM(t,i,r);fn=(t.flags&131072)!==0}else fn=!1,bt&&(i.flags&1048576)!==0&&J_(i,bl,i.index);switch(i.lanes=0,i.tag){case 16:e:{var o=i.pendingProps;if(t=or(i.elementType),i.type=t,typeof t=="function")Fd(t)?(o=fr(t,o),i.tag=1,i=m0(null,i,t,o,r)):(i.tag=0,i=Th(null,i,t,o,r));else{if(t!=null){var u=t.$$typeof;if(u===K){i.tag=11,i=l0(null,i,t,o,r);break e}else if(u===ue){i.tag=14,i=c0(null,i,t,o,r);break e}else if(u===pe){i.tag=10,i.type=t,i=x0(null,i,r);break e}}throw i=Ue(t)||t,Error(s(306,i,""))}}return i;case 0:return Th(t,i,i.type,i.pendingProps,r);case 1:return o=i.type,u=fr(o,i.pendingProps),m0(t,i,o,u,r);case 3:e:{if(re(i,i.stateNode.containerInfo),t===null)throw Error(s(387));o=i.pendingProps;var f=i.memoizedState;u=f.element,Jd(t,i),Nl(i,o,null,r);var v=i.memoizedState;if(o=v.cache,os(i,cn,o),o!==f.cache&&qd(i,[cn],r,!0),Rl(),o=v.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:v.cache},i.updateQueue.baseState=f,i.memoizedState=f,i.flags&256){i=g0(t,i,o,r);break e}else if(o!==u){u=bi(Error(s(424)),i),El(u),i=g0(t,i,o,r);break e}else{switch(t=i.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Qt=wi(t.firstChild),En=i,bt=!0,ss=null,Ti=!0,r=fv(i,null,o,r),i.child=r;r;)r.flags=r.flags&-3|134221824,r=r.sibling}else{if(tr(),o===u){i=Na(t,i,r);break e}_n(t,i,o,r)}i=i.child}return i;case 26:return io(t,i),t===null?(r=qy(i.type,null,i.pendingProps,null))?i.memoizedState=r:bt||(i.stateNode=Ty(i.type,i.pendingProps,L.current,i)):i.memoizedState=qy(i.type,t.memoizedProps,i.pendingProps,t.memoizedState),null;case 27:return Ee(i),t===null&&bt&&(o=i.stateNode=Vy(i.type,i.pendingProps,L.current),En=i,Ti=!0,u=Qt,bs(i.type)?(Cp=u,Qt=wi(o.firstChild)):Qt=u),_n(t,i,i.pendingProps.children,r),io(t,i),t===null&&(i.flags|=4194304),i.child;case 5:return t===null&&bt&&((u=o=Qt)&&(o=oT(o,i.type,i.pendingProps,Ti),o!==null?(i.stateNode=o,En=i,Qt=wi(o.firstChild),Ti=!1,u=!0):u=!1),u||rs(i)),Ee(i),u=i.type,f=i.pendingProps,v=t!==null?t.memoizedProps:null,o=f.children,yp(u,f)?o=null:v!==null&&yp(u,v)&&(i.flags|=32),i.memoizedState!==null&&(u=rh(t,i,nM,null,null,r),bo._currentValue=u),io(t,i),_n(t,i,o,r),i.child;case 6:return t===null&&bt&&((t=r=Qt)&&(r=lT(r,i.pendingProps,Ti),r!==null?(i.stateNode=r,En=i,Qt=null,t=!0):t=!1),t||rs(i)),null;case 13:return _0(t,i,r);case 4:return re(i,i.stateNode.containerInfo),o=i.pendingProps,t===null?i.child=cr(i,null,o,r):_n(t,i,o,r),i.child;case 11:return l0(t,i,i.type,i.pendingProps,r);case 7:return o=i.pendingProps,io(t,i),_n(t,i,o,r),i.child;case 8:return _n(t,i,i.pendingProps.children,r),i.child;case 12:return _n(t,i,i.pendingProps.children,r),i.child;case 10:return x0(t,i,r);case 9:return u=i.type._context,o=i.pendingProps.children,ar(i),u=wn(u),o=o(u),i.flags|=1,_n(t,i,o,r),i.child;case 14:return c0(t,i,i.type,i.pendingProps,r);case 15:return u0(t,i,i.type,i.pendingProps,r);case 19:return Dh(t,i,r);case 31:return fM(t,i,r);case 22:return f0(t,i,r,i.pendingProps);case 24:return ar(i),o=wn(cn),t===null?(u=Zd(),u===null&&(u=Zt,f=Wd(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=r),u=f),i.memoizedState={parent:o,cache:u},Qd(i),os(i,cn,u)):((t.lanes&r)!==0&&(Jd(t,i),Nl(i,null,null,r),Rl()),u=t.memoizedState,f=i.memoizedState,u.parent!==o?(u={parent:o,cache:o},i.memoizedState=u,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=u),os(i,cn,o)):(o=f.cache,os(i,cn,o),o!==u.cache&&qd(i,[cn],r,!0))),_n(t,i,i.pendingProps.children,r),i.child;case 30:return i.stateNode===null&&(i.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=i.pendingProps,o.name!=null&&o.name!=="auto"?i.flags|=t===null?18882560:18874368:bt&&$c(i),t!==null&&t.memoizedProps.name!==o.name?i.flags|=4194816:io(t,i),_n(t,i,o.children,r),i.child;case 29:throw i.pendingProps}throw Error(s(156,i.tag))}function Da(t){t.flags|=4}function Lh(t,i,r,o,u){var f;if((f=(t.mode&32)!==0)&&(f=r===null?Ky(i,o):Ky(i,o)&&(o.src!==r.src||o.srcSet!==r.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(ny())t.flags|=8192;else throw lr=ru,Kd}else t.flags&=-16777217}function b0(t,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Qy(i))if(ny())t.flags|=8192;else throw lr=ru,Kd}function Tu(t,i){i!==null&&(t.flags|=4),t.flags&16384&&(i=t.tag!==22?Ks():536870912,t.lanes|=i,lo|=i)}function Pl(t,i){if(!bt)switch(t.tailMode){case"visible":break;case"collapsed":for(var r=t.tail,o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?t.tail=null:r.sibling=null}}function Jt(t){var i=t.alternate!==null&&t.alternate.child===t.child,r=0,o=0;if(i)for(var u=t.child;u!==null;)r|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)r|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=o,t.childLanes=r,i}function pM(t,i,r){var o=i.pendingProps;switch(Vd(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Jt(i),null;case 1:return Jt(i),null;case 3:return r=i.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),i.memoizedState.cache!==o&&(i.flags|=2048),wa(cn),Se(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(Kr(i)?Da(i):t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,jd())),Jt(i),null;case 26:var u=i.type,f=i.memoizedState;return t===null?(Da(i),f!==null?(Jt(i),b0(i,f)):(Jt(i),Lh(i,u,null,o,r))):f?f!==t.memoizedState?(Da(i),Jt(i),b0(i,f)):(Jt(i),i.flags&=-16777217):(t=t.memoizedProps,t!==o&&Da(i),Jt(i),Lh(i,u,t,o,r)),null;case 27:if(me(i),r=L.current,u=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==o&&Da(i);else{if(!o){if(i.stateNode===null)throw Error(s(166));return Jt(i),i.subtreeFlags&=-33554433,null}t=pt.current,Kr(i)?ev(i):(t=Vy(u,o,r),i.stateNode=t,Da(i))}return Jt(i),i.subtreeFlags&=-33554433,null;case 5:if(me(i),u=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==o&&Da(i);else{if(!o){if(i.stateNode===null)throw Error(s(166));return Jt(i),i.subtreeFlags&=-33554433,null}if(f=pt.current,Kr(i))ev(i);else{var v=Wl(L.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?v.createElement("select",{is:o.is}):v.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?v.createElement(u,{is:o.is}):v.createElement(u)}}f[tt]=i,f[Ve]=o;e:for(v=i.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===i)break e;for(;v.sibling===null;){if(v.return===null||v.return===i)break e;v=v.return}v.sibling.return=v.return,v=v.sibling}i.stateNode=f;e:switch(Dn(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&Da(i)}}return Jt(i),i.subtreeFlags&=-33554433,Lh(i,i.type,t===null?null:t.memoizedProps,i.pendingProps,r),null;case 6:if(t&&i.stateNode!=null)t.memoizedProps!==o&&Da(i);else{if(typeof o!="string"&&i.stateNode===null)throw Error(s(166));if(t=L.current,Kr(i)){if(t=i.stateNode,r=i.memoizedProps,o=null,u=En,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}t[tt]=i,t=!!(t.nodeValue===r||o!==null&&o.suppressHydrationWarning===!0||Sy(t.nodeValue,r)),t||rs(i,!0)}else t=Wl(t).createTextNode(o),t[tt]=i,i.stateNode=t}return Jt(i),null;case 31:if(r=i.memoizedState,t===null||t.memoizedState!==null){if(o=Kr(i),r!==null){if(t===null){if(!o)throw Error(s(318));if(t=i.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[tt]=i}else tr(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Jt(i),t=!1}else r=jd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),t=!0;if(!t)return i.flags&256?(oi(i),i):(oi(i),null);if((i.flags&128)!==0)throw Error(s(558))}return Jt(i),null;case 13:if(o=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Kr(i),o!==null&&o.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=i.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[tt]=i}else tr(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Jt(i),u=!1}else u=jd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return i.flags&256?(oi(i),i):(oi(i),null)}return oi(i),(i.flags&128)!==0?(i.lanes=r,i):(r=o!==null,t=t!==null&&t.memoizedState!==null,r&&(o=i.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),r!==t&&r&&(i.child.flags|=8192),Tu(i,i.updateQueue),Jt(i),null);case 4:return Se(),t===null&&pp(i.stateNode.containerInfo),i.flags|=67108864,Jt(i),null;case 10:return wa(i.type),Jt(i),null;case 19:if(ah(i),o=i.memoizedState,o===null)return Jt(i),null;if(u=(i.flags&128)!==0,f=o.rendering,f===null)if(u)Pl(o,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(f=uu(t),f!==null){for(i.flags|=128,Pl(o,!1),t=f.updateQueue,i.updateQueue=t,Tu(i,t),i.subtreeFlags=0,t=r,r=i.child;r!==null;)Z_(r,t),r=r.sibling;return Dl(i,Rn.current&1|2),bt&&Ta(i,o.treeForkCount),i.child}t=t.sibling}o.tail!==null&&j()>zu&&(i.flags|=128,u=!0,Pl(o,!1),i.lanes=4194304)}else{if(!u)if(t=uu(f),t!==null){if(i.flags|=128,u=!0,t=t.updateQueue,i.updateQueue=t,Tu(i,t),Pl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!bt)return Jt(i),null}else 2*j()-o.renderingStartTime>zu&&r!==536870912&&(i.flags|=128,u=!0,Pl(o,!1),i.lanes=4194304);o.isBackwards?(f.sibling=i.child,i.child=f):(t=o.last,t!==null?t.sibling=f:i.child=f,o.last=f)}if(o.tail!==null){t=o.tail;e:{for(r=t;r!==null;){if(r.alternate!==null){r=!1;break e}r=r.sibling}r=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=j(),t.sibling=null,f=Rn.current,f=u?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!r||bt?Dl(i,f):(r=f,Pe(Cn,i),Pe(Rn,r),In===null&&(In=i)),bt&&Ta(i,o.treeForkCount),t}return Jt(i),null;case 22:case 23:return oi(i),nh(),o=i.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(i.flags|=8192):o&&(i.flags|=8192),o?(r&536870912)!==0&&(i.flags&128)===0&&(Jt(i),i.subtreeFlags&6&&(i.flags|=8192)):Jt(i),r=i.updateQueue,r!==null&&Tu(i,r.retryQueue),r=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),o=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(o=i.memoizedState.cachePool.pool),o!==r&&(i.flags|=2048),t!==null&&et(rr),null;case 24:return r=null,t!==null&&(r=t.memoizedState.cache),i.memoizedState.cache!==r&&(i.flags|=2048),wa(cn),Jt(i),null;case 25:return null;case 30:return i.flags|=33554432,Jt(i),null}throw Error(s(156,i.tag))}function mM(t,i){switch(Vd(i),i.tag){case 1:return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return wa(cn),Se(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 26:case 27:case 5:return me(i),null;case 31:if(i.memoizedState!==null){if(oi(i),i.alternate===null)throw Error(s(340));tr()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 13:if(oi(i),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(s(340));tr()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return ah(i),t=i.flags,t&65536?(i.flags=t&-65537|128,t=i.memoizedState,t!==null&&(t.rendering=null,t.tail=null),i.flags|=4,i):null;case 4:return Se(),null;case 10:return wa(i.type),null;case 22:case 23:return oi(i),nh(),t!==null&&et(rr),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 24:return wa(cn),null;case 25:return null;default:return null}}function E0(t,i){switch(Vd(i),i.tag){case 3:wa(cn),Se();break;case 26:case 27:case 5:me(i);break;case 4:Se();break;case 31:i.memoizedState!==null&&oi(i);break;case 13:oi(i);break;case 19:ah(i);break;case 10:wa(i.type);break;case 22:case 23:oi(i),nh(),t!==null&&et(rr);break;case 24:wa(cn)}}function zl(t,i){try{var r=i.updateQueue,o=r!==null?r.lastEffect:null;if(o!==null){var u=o.next;r=u;do{if((r.tag&t)===t){o=void 0;var f=r.create,v=r.inst;o=f(),v.destroy=o}r=r.next}while(r!==u)}}catch(A){Vt(i,i.return,A)}}function ms(t,i,r){try{var o=i.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&t)===t){var v=o.inst,A=v.destroy;if(A!==void 0){v.destroy=void 0,u=i;var P=r,ee=A;try{ee()}catch(le){Vt(u,P,le)}}}o=o.next}while(o!==f)}}catch(le){Vt(i,i.return,le)}}function M0(t){var i=t.updateQueue;if(i!==null){var r=t.stateNode;try{hv(i,r)}catch(o){Vt(t,t.return,o)}}}function T0(t,i,r){r.props=fr(t.type,t.memoizedProps),r.state=t.memoizedState;try{r.componentWillUnmount()}catch(o){Vt(t,i,o)}}function sa(t,i){try{var r=t.ref;if(r!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var u=t.stateNode,f=ba(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Uy(f)),o=u.ref;break;case 7:if(t.stateNode===null){var v=new di(t);_(t.child,!1,sT,v,void 0,void 0),t.stateNode=v}o=t.stateNode;break;default:o=t.stateNode}typeof r=="function"?t.refCleanup=r(o):r.current=o}}catch(A){Vt(t,i,A)}}function Nn(t,i){var r=t.ref,o=t.refCleanup;if(r!==null)if(typeof o=="function")try{o()}catch(u){Vt(t,i,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(u){Vt(t,i,u)}else r.current=null}function Au(t,i){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&i!==null)for(var r=0;r<i.length;r++)By(t.stateNode,i[r])}function A0(t){for(var i=t.return;i!==null&&(Ih(i)&&By(t.stateNode,i.stateNode),!Oh(i));)i=i.return}function Bl(t){for(var i=t.return;i!==null&&(Ih(i)&&rT(t.stateNode,i.stateNode),!Oh(i));)i=i.return}function Oh(t){return t.tag===5||t.tag===3||t.tag===27}function Ih(t){return t&&t.tag===7&&t.stateNode!==null}function Ph(t){var i=t.type,r=t.memoizedProps,o=t.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":r.autoFocus&&o.focus();break e;case"img":r.src?o.src=r.src:r.srcSet&&(o.srcset=r.srcSet)}}catch(u){Vt(t,t.return,u)}}function zh(t,i,r){try{var o=t.stateNode;kM(o,t.type,r,i),o[Ve]=i}catch(u){Vt(t,t.return,u)}}function w0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&bs(t.type)||t.tag===4}function Bh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||w0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&bs(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Fh(t,i,r,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,i?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(u,i):(i=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,i.appendChild(u),r=r._reactRootContainer,r!=null||i.onclick!==null||(i.onclick=na)),Au(t,o),Pt=!0;else if(u!==4&&(u===27&&(Au(t,o),o=null,bs(t.type)&&(r=t.stateNode,i=null)),t=t.child,t!==null))for(Fh(t,i,r,o),t=t.sibling;t!==null;)Fh(t,i,r,o),t=t.sibling}function wu(t,i,r,o){var u=t.tag;if(u===5||u===6)u=t.stateNode,i?r.insertBefore(u,i):r.appendChild(u),Au(t,o),Pt=!0;else if(u!==4&&(u===27&&(Au(t,o),o=null,bs(t.type)&&(r=t.stateNode)),t=t.child,t!==null))for(wu(t,i,r,o),t=t.sibling;t!==null;)wu(t,i,r,o),t=t.sibling}function C0(t){var i=t.stateNode,r=t.memoizedProps;try{for(var o=t.type,u=i.attributes;u.length;)i.removeAttributeNode(u[0]);Dn(i,o,r),i[tt]=t,i[Ve]=r}catch(f){Vt(t,t.return,f)}}var Cu=!1,li=null;function R0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Cu=!0)}var ra=null;function N0(){var t=ra;return ra=null,t}var Qn=0;function ao(t,i,r,o,u){return Qn=0,D0(t.child,i,r,o,u)}function D0(t,i,r,o,u){for(var f=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(o!==null){var A=bp(v);o.push(A),A.view&&(f=!0)}else f||bp(v).view&&(f=!0);Cu=!0,Ny(v,Qn===0?i:i+"_"+Qn,r),Qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||D0(t.child,i,r,o,u)&&(f=!0));t=t.sibling}return f}function oa(t,i){for(;t!==null;)t.tag===5?Dy(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||oa(t.child,i)),t=t.sibling}function Ru(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ru(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var i=t.memoizedProps;if(i.name==null||i.name==="auto")throw Error(s(544));var r=i.name;i=Ea(i.default,i.share),i!=="none"&&(ao(t,r,i,null,!1)||oa(t.child,!1))}t=t.sibling}}function Hh(t,i){if(t.tag===30){var r=t.stateNode,o=t.memoizedProps,u=ba(o,r),f=Ea(o.default,r.paired?o.share:o.enter);f!=="none"?ao(t,u,f,null,!1)?(Ru(t),r.paired||i||ho(t,o.onEnter)):oa(t.child,!1):Ru(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Hh(t,i),t=t.sibling;else Ru(t)}function kh(t){if(li!==null&&li.size!==0){var i=li;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var r=t.memoizedProps,o=r.name;if(o!=null&&o!=="auto"){var u=i.get(o);if(u!==void 0){var f=Ea(r.default,r.share);if(f!=="none"&&(ao(t,o,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,ho(t,r.onShare)):oa(t.child,!1)),i.delete(o),i.size===0)break}}}kh(t)}t=t.sibling}}}function Vh(t){if(t.tag===30){var i=t.memoizedProps,r=ba(i,t.stateNode),o=li!==null?li.get(r):void 0,u=Ea(i.default,o!==void 0?i.share:i.exit);u!=="none"&&(ao(t,r,u,null,!1)?o!==void 0?(u=t.stateNode,o.paired=u,u.paired=o,li.delete(r),ho(t,i.onShare)):ho(t,i.onExit):oa(t.child,!1)),li!==null&&kh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Vh(t),t=t.sibling;else li!==null&&kh(t)}function U0(t){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=ba(i,t.stateNode);i=Ea(i.default,i.update),t.flags&=-5,i!=="none"&&ao(t,r,i,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&U0(t);t=t.sibling}}function Gh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.stateNode;i.paired!==null&&(i.paired=null,oa(t.child,!1))}Gh(t)}t=t.sibling}}function Nu(t){if(t.tag===30)t.stateNode.paired=null,oa(t.child,!1),Gh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Nu(t),t=t.sibling;else Gh(t)}function L0(t){for(t=t.child;t!==null;)t.tag===30?oa(t.child,!1):(t.subtreeFlags&33554432)!==0&&L0(t),t=t.sibling}function jh(t,i,r,o,u,f,v){for(var A=!1;i!==null;){if(i.tag===5){var P=i.stateNode;if(f!==null&&Qn<f.length){var ee=f[Qn],le=bp(P);(ee.view||le.view)&&(A=!0);var ve;if(ve=(t.flags&4)===0)if(le.clip)ve=!0;else{ve=ee.rect;var Y=le.rect;ve=ve.y!==Y.y||ve.x!==Y.x||ve.height!==Y.height||ve.width!==Y.width}ve&&(t.flags|=4),le.abs?le=!ee.abs:(ee=ee.rect,le=le.rect,le=ee.height!==le.height||ee.width!==le.width),le&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Ny(P,Qn===0?r:r+"_"+Qn,u),A&&(t.flags&4)!==0||(ra===null&&(ra=[]),ra.push(P,Qn===0?o:o+"_"+Qn,i.memoizedProps)),Qn++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&v?t.flags|=i.flags&32:jh(t,i.child,r,o,u,f,v)&&(A=!0));i=i.sibling}return A}function O0(t,i){for(t=t.child;t!==null;){if(t.tag===30){var r=t.memoizedProps,o=t.stateNode,u=ba(r,o),f=Ea(r.default,r.update),v;v=t.memoizedState,t.memoizedState=null,o=t;var A=t.child;Qn=0,u=jh(o,A,u,u,f,v,!1),(t.flags&4)!==0&&u&&ho(t,r.onUpdate)}else(t.subtreeFlags&33554432)!==0&&O0(t);t=t.sibling}}var Mn=!1,Ft=!1,la=!1,Xh=!1,I0=typeof WeakSet=="function"?WeakSet:Set,Tn=null,ca=!1,Fl=!1,Du=!1,qh=!1;function gM(t,i,r){if(t=t.containerInfo,_p=Eo,t=F_(t),Ud(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var f=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{o.nodeType,v.nodeType}catch{o=null;break e}var A=0,P=-1,ee=-1,le=0,ve=0,Y=t,se=null;t:for(;;){for(var Fe;Y!==o||f!==0&&Y.nodeType!==3||(P=A+f),Y!==v||u!==0&&Y.nodeType!==3||(ee=A+u),Y.nodeType===3&&(A+=Y.nodeValue.length),(Fe=Y.firstChild)!==null;)se=Y,Y=Fe;for(;;){if(Y===t)break t;if(se===o&&++le===f&&(P=A),se===v&&++ve===u&&(ee=A),(Fe=Y.nextSibling)!==null)break;Y=se,se=Y.parentNode}Y=Fe}o=P===-1||ee===-1?null:{start:P,end:ee}}else o=null}o=o||{start:0,end:0}}else o=null;for(vp={focusedElem:t,selectionRange:o},Eo=!1,r=(r&335544064)===r,Tn=i,i=r?9270:1024;Tn!==null;){if(t=Tn,r&&(o=t.deletions,o!==null))for(f=0;f<o.length;f++)r&&Vh(o[f]);if(t.alternate===null&&(t.flags&2)!==0)r&&R0(t),Uu(r);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&r&&Vh(o),Uu(r);continue}else if(o!==null&&o.memoizedState!==null){r&&R0(t),Uu(r);continue}}o=t.child,(t.subtreeFlags&i)!==0&&o!==null?(o.return=t,Tn=o):(r&&U0(t),Uu(r))}}li=null}function Uu(t){for(;Tn!==null;){var i=Tn,r=t,o=i.alternate,u=i.flags;switch(i.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&o!==null){r=void 0,u=o.memoizedProps,o=o.memoizedState;var f=i.stateNode;try{var v=fr(i.type,u);r=f.getSnapshotBeforeUpdate(v,o),f.__reactInternalSnapshotBeforeUpdate=r}catch(A){Vt(i,i.return,A)}}break;case 3:if((u&1024)!==0){if(o=i.stateNode.containerInfo,r=o.nodeType,r===9)Tp(o);else if(r===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Tp(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&o!==null&&(r=ba(o.memoizedProps,o.stateNode),u=i.memoizedProps,u=Ea(u.default,u.update),u!=="none"&&ao(o,r,u,o.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(o=i.sibling,o!==null){o.return=i.return,Tn=o;break}Tn=i.return}}function P0(t,i,r){var o=r.flags;switch(r.tag){case 0:case 11:case 15:ua(t,r),o&4&&zl(5,r);break;case 1:if(ua(t,r),o&4)if(t=r.stateNode,i===null)try{t.componentDidMount()}catch(v){Vt(r,r.return,v)}else{var u=fr(r.type,i.memoizedProps);i=i.memoizedState;try{t.componentDidUpdate(u,i,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Vt(r,r.return,v)}}o&64&&M0(r),o&512&&sa(r,r.return);break;case 3:if(ua(t,r),o&64&&(t=r.updateQueue,t!==null)){if(i=null,r.child!==null)switch(r.child.tag){case 27:case 5:i=r.child.stateNode;break;case 1:i=r.child.stateNode}try{hv(t,i)}catch(v){Vt(r,r.return,v)}}break;case 27:i===null&&o&4&&C0(r);case 26:case 5:ua(t,r),i===null&&o&4&&Ph(r),o&512&&sa(r,r.return);break;case 12:ua(t,r);break;case 31:ua(t,r),o&4&&H0(t,r);break;case 13:ua(t,r),o&4&&k0(t,r),o&64&&(t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(r=CM.bind(null,r),cT(t,r))));break;case 22:if(o=r.memoizedState!==null||Mn,!o){var f=i!==null&&i.memoizedState!==null||Ft;i=Mn,u=Ft,Mn=o,(Ft=f)&&!u?(o=2,(r.subtreeFlags&8772)!==0&&(o|=1),Gi(t,r,o)):ua(t,r),Mn=i,Ft=u}break;case 30:ua(t,r),o&512&&sa(r,r.return);break;case 7:o&512&&sa(r,r.return);default:ua(t,r)}}function Wh(t,i){for(t=t.child;t!==null;)z0(t,i),t=t.sibling}function z0(t,i){switch(t.tag){case 5:case 26:try{var r=t.stateNode;if(i){var o=r.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(P){Vt(t,t.return,P)}Yh(t,i);break;case 6:try{t.stateNode.nodeValue=i?"":t.memoizedProps,Pt=!0}catch(P){Vt(t,t.return,P)}break;case 18:try{var A=t.stateNode;i?Ry(A,!0):Ry(t.stateNode,!1)}catch(P){Vt(t,t.return,P)}break;case 22:case 23:t.memoizedState===null&&Wh(t,i);break;default:Wh(t,i)}}function Yh(t,i){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var r=t,o=i;switch(r.tag){case 4:z0(r,o);break e;case 22:r.memoizedState===null&&Yh(r,o);break e;default:Yh(r,o)}}t=t.sibling}}function B0(t){var i=t.alternate;i!==null&&(t.alternate=null,B0(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&Nt(i)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Jn=!1;function ki(t,i,r){for(r=r.child;r!==null;)F0(t,i,r),r=r.sibling}function F0(t,i,r){if(It&&typeof It.onCommitFiberUnmount=="function")try{It.onCommitFiberUnmount(gt,r)}catch{}switch(r.tag){case 26:Ft||Nn(r,i),ki(t,i,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&!Ft&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:Ft||Nn(r,i),Bl(r);var o=tn,u=Jn;bs(r.type)&&(tn=r.stateNode,Jn=!1),ki(t,i,r),Gy(r.stateNode,r.type,r.memoizedProps),tn=o,Jn=u;break;case 5:Ft||Nn(r,i),Bl(r);case 6:if(r.tag===6&&Bl(r),o=tn,u=Jn,tn=null,ki(t,i,r),tn=o,Jn=u,tn!==null)if(Jn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(r.stateNode),Pt=!0}catch(f){Vt(r,i,f)}else try{tn.removeChild(r.stateNode),Pt=!0}catch(f){Vt(r,i,f)}break;case 18:tn!==null&&(Jn?(t=tn,Cy(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,r.stateNode),Mo(t)):Cy(tn,r.stateNode));break;case 4:o=tn,u=Jn,tn=r.stateNode.containerInfo,Jn=!0,ki(t,i,r),tn=o,Jn=u;break;case 0:case 11:case 14:case 15:ms(2,r,i),Ft||ms(4,r,i),ki(t,i,r);break;case 1:Ft||(Nn(r,i),o=r.stateNode,typeof o.componentWillUnmount=="function"&&T0(r,i,o)),ki(t,i,r);break;case 21:ki(t,i,r);break;case 22:Ft=(o=Ft)||r.memoizedState!==null,ki(t,i,r),Ft=o;break;case 30:Nn(r,i),ki(t,i,r);break;case 7:Ft||Nn(r,i),ki(t,i,r);break;default:ki(t,i,r)}}function H0(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Mo(t)}catch(r){Vt(i,i.return,r)}}}function k0(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Mo(t)}catch(r){Vt(i,i.return,r)}}function _M(t){switch(t.tag){case 31:case 13:case 19:var i=t.stateNode;return i===null&&(i=t.stateNode=new I0),i;case 22:return t=t.stateNode,i=t._retryCache,i===null&&(i=t._retryCache=new I0),i;default:throw Error(s(435,t.tag))}}function Lu(t,i){var r=_M(t);i.forEach(function(o){if(!r.has(o)){r.add(o);var u=RM.bind(null,t,o);o.then(u,u)}})}function Gn(t,i,r){var o=i.deletions;if(o!==null)for(var u=0;u<o.length;u++){var f=o[u],v=t,A=i,P=A;e:for(;P!==null;){switch(P.tag){case 27:if(bs(P.type)){tn=P.stateNode,Jn=!1;break e}break;case 5:tn=P.stateNode,Jn=!1;break e;case 3:case 4:tn=P.stateNode.containerInfo,Jn=!0;break e}P=P.return}if(tn===null)throw Error(s(160));F0(v,A,f),tn=null,Jn=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)V0(i,t,r),i=i.sibling}var Vi=null;function V0(t,i,r){var o=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var v=o[f];v.ref.impl=v.nextImpl}Gn(i,t,r),jn(t),u&4&&(ms(3,t,t.return),zl(3,t),ms(5,t,t.return));break;case 1:Gn(i,t,r),jn(t),u&512&&(Ft||o===null||Nn(o,o.return)),u&64&&Mn&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(r=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=r===null?i:r.concat(i))));break;case 26:if(f=Vi,Gn(i,t,r),jn(t),u&512&&(Ft||o===null||Nn(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,r=t.memoizedState,o===null)if(r===null)if(t.stateNode===null)if(Mn)t.stateNode=Ty(t.type,t.memoizedProps,i.containerInfo,t);else{e:{i=t.type,r=t.memoizedProps,u=f.ownerDocument||f;t:switch(i){case"title":o=u.getElementsByTagName("title")[0],(!o||o[$e]||o[tt]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(i),u.head.insertBefore(o,u.querySelector("head > title"))),Dn(o,i,r),o[tt]=t,ht(o),i=o;break e;case"link":if(f=Zy("link","href",u).get(i+(r.href||""))){for(v=0;v<f.length;v++)if(o=f[v],o.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&o.getAttribute("rel")===(r.rel==null?null:r.rel)&&o.getAttribute("title")===(r.title==null?null:r.title)&&o.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){f.splice(v,1);break t}}o=u.createElement(i),Dn(o,i,r),u.head.appendChild(o);break;case"meta":if(f=Zy("meta","content",u).get(i+(r.content||""))){for(v=0;v<f.length;v++)if(o=f[v],o.getAttribute("content")===(r.content==null?null:""+r.content)&&o.getAttribute("name")===(r.name==null?null:r.name)&&o.getAttribute("property")===(r.property==null?null:r.property)&&o.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&o.getAttribute("charset")===(r.charSet==null?null:r.charSet)){f.splice(v,1);break t}}o=u.createElement(i),Dn(o,i,r),u.head.appendChild(o);break;default:throw Error(s(468,i))}o[tt]=t,ht(o),i=o}t.stateNode=i}else Mn||Up(f,t.type,t.stateNode);else t.stateNode=Yy(f,r,t.memoizedProps);else u!==r?(u===null?(i=o.stateNode,i===null||Ft||i.parentNode.removeChild(i)):u.count--,r===null?Mn||Up(f,t.type,t.stateNode):Yy(f,r,t.memoizedProps)):r===null&&t.stateNode!==null&&zh(t,t.memoizedProps,o.memoizedProps);break;case 27:Gn(i,t,r),jn(t),u&512&&(Ft||o===null||Nn(o,o.return)),o!==null&&u&4&&zh(t,t.memoizedProps,o.memoizedProps);break;case 5:if(f=la,la=!1,Gn(i,t,r),la=f,jn(t),u&512&&(Ft||o===null||Nn(o,o.return)),t.flags&32){i=t.stateNode;try{Hr(i,""),Pt=!0}catch(le){Vt(t,t.return,le)}}u&4&&t.stateNode!=null&&(i=t.memoizedProps,zh(t,i,o!==null?o.memoizedProps:i)),u&1024&&(Xh=!0);break;case 6:if(Gn(i,t,r),jn(t),u&4){if(t.stateNode===null)throw Error(s(162));i=t.memoizedProps,r=t.stateNode;try{r.nodeValue=i,Pt=!0}catch(le){Vt(t,t.return,le)}}break;case 3:if(Pt=!1,Yu=null,f=Vi,Vi=Yl(i.containerInfo),Gn(i,t,r),Vi=f,jn(t),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Mo(i.containerInfo)}catch(le){Vt(t,t.return,le)}Xh&&(Xh=!1,G0(t)),Pt=!1;break;case 4:u=la,la=Mn,o=c_(),f=Vi,Vi=Yl(t.stateNode.containerInfo),Gn(i,t,r),jn(t),Vi=f,Pt&&Fl&&(Du=!0),Pt=o,la=u;break;case 12:Gn(i,t,r),jn(t);break;case 31:Gn(i,t,r),jn(t),u&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Lu(t,i)));break;case 13:Gn(i,t,r),jn(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(Pu=j()),u&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Lu(t,i)));break;case 22:f=t.memoizedState!==null,v=o!==null&&o.memoizedState!==null;var A=Mn,P=Ft,ee=la;Mn=A||f,la=ee||f,Ft=P||v,Gn(i,t,r),Ft=P,la=ee,Mn=A,jn(t),u&8192&&(i=t.stateNode,i._visibility=f?i._visibility&-2:i._visibility|1,!f||o===null||v||Mn||Ft||(i=v||Ft,r=Mn,o=Ft,Mn=f||Mn,Ft=i,gs(t,2),Mn=r,Ft=o),!f&&la||Wh(t,f)),u&4&&(i=t.updateQueue,i!==null&&(r=i.retryQueue,r!==null&&(i.retryQueue=null,Lu(t,r))));break;case 19:Gn(i,t,r),jn(t),u&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Lu(t,i)));break;case 30:u&512&&(Ft||o===null||Nn(o,o.return)),u=c_(),f=Fl,v=(r&335544064)===r,A=t.memoizedProps,Fl=v&&Ea(A.default,A.update)!=="none",Gn(i,t,r),jn(t),v&&o!==null&&Pt&&(t.flags|=4),Fl=f,Pt=u;break;case 21:break;case 7:u&512&&(Ft||o===null||Nn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:Gn(i,t,r),jn(t)}}function jn(t){var i=t.flags;if(i&2){try{for(var r,o=t.return;o!==null;){if(w0(o)){r=o;break}o=o.return}o=null;for(var u=t.return;u!==null;){if(Ih(u)){var f=u.stateNode;o===null?o=[f]:o.push(f)}if(Oh(u))break;u=u.return}var v=o;if(r==null)throw Error(s(160));switch(r.tag){case 27:var A=r.stateNode,P=Bh(t);wu(t,P,A,v);break;case 5:var ee=r.stateNode;r.flags&32&&(Hr(ee,""),r.flags&=-33);var le=Bh(t);wu(t,le,ee,v);break;case 3:case 4:var ve=r.stateNode.containerInfo,Y=Bh(t);Fh(t,Y,ve,v);break;default:throw Error(s(161))}}catch(se){Vt(t,t.return,se)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function G0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var i=t;G0(i),i.tag===5&&i.flags&1024&&(i=i.stateNode,Eo=!0,i.reset(),Eo=!1),t=t.sibling}}function so(t,i){if(i.subtreeFlags&9270)for(i=i.child;i!==null;)j0(i,t),i=i.sibling;else O0(i)}function j0(t,i){var r=t.alternate;if(r===null)Hh(t,!1);else switch(t.tag){case 3:if(qh=ca=!1,N0(),so(i,t),!ca&&!Du){if(t=ra,t!==null)for(var o=0;o<t.length;o+=3){r=t[o];var u=t[o+1];Dy(r,t[o+2]),r=r.ownerDocument.documentElement,r!==null&&r.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=i.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),qh=!0}ra=null;break;case 5:so(i,t);break;case 4:o=ca,ca=!1,so(i,t),ca&&(Du=!0),ca=o;break;case 22:t.memoizedState===null&&(r.memoizedState!==null?Hh(t,!1):so(i,t));break;case 30:o=ca,u=N0(),ca=!1,so(i,t),ca&&(t.flags|=4);var f=t.memoizedProps,v=t.stateNode;i=ba(f,v),v=ba(r.memoizedProps,v);var A=Ea(f.default,f.update);A==="none"?i=!1:(f=r.memoizedState,r.memoizedState=null,r=t.child,Qn=0,i=jh(t,r,i,v,A,f,!0),Qn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&i?(ho(t,t.memoizedProps.onUpdate),ra=u):u!==null&&(u.push.apply(u,ra),ra=u),ca=(t.flags&32)!==0?!0:o;break;default:so(i,t)}}function ua(t,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)P0(t,i.alternate,i),i=i.sibling}function gs(t,i){for(t=t.child;t!==null;){var r=t,o=i;switch(r.tag){case 0:case 11:case 14:case 15:ms(4,r,r.return),gs(r,o);break;case 1:Nn(r,r.return);var u=r.stateNode;typeof u.componentWillUnmount=="function"&&T0(r,r.return,u),gs(r,o);break;case 27:(o&2)!==0&&Gy(r.stateNode,r.type,r.memoizedProps);case 5:Nn(r,r.return),r.tag!==5&&r.tag!==27||Bl(r),gs(r,o);break;case 6:Bl(r);break;case 26:Nn(r,r.return),u=r.stateNode,r.memoizedState!==null||u===null||Ft||u.parentNode.removeChild(u),gs(r,o);break;case 22:r.memoizedState===null&&gs(r,o);break;case 30:Nn(r,r.return),gs(r,o);break;case 7:Nn(r,r.return);default:gs(r,o)}t=t.sibling}}function Gi(t,i,r){for(r=(i.subtreeFlags&8772)!==0?r:r&-2,i=i.child;i!==null;){var o=i.alternate,u=t,f=i,v=f.flags,A=(r&1)!==0;switch(f.tag){case 0:case 11:case 15:Gi(u,f,r),zl(4,f);break;case 1:if(Gi(u,f,r),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(le){Vt(o,o.return,le)}if(o=f,u=o.updateQueue,u!==null){var P=o.stateNode;try{var ee=u.shared.hiddenCallbacks;if(ee!==null)for(u.shared.hiddenCallbacks=null,u=0;u<ee.length;u++)dv(ee[u],P)}catch(le){Vt(o,o.return,le)}}A&&v&64&&M0(f),sa(f,f.return);break;case 27:(r&2)!==0&&C0(f);case 5:f.tag!==5&&f.tag!==27||A0(f),Gi(u,f,r),A&&o===null&&v&4&&Ph(f),sa(f,f.return);break;case 6:A0(f);break;case 26:P=f.stateNode,f.memoizedState!==null||P===null||Mn||Up(Yl(P.ownerDocument),f.type,P),Gi(u,f,r),A&&o===null&&v&4&&Ph(f),sa(f,f.return);break;case 12:Gi(u,f,r);break;case 31:Gi(u,f,r),A&&v&4&&H0(u,f);break;case 13:Gi(u,f,r),A&&v&4&&k0(u,f);break;case 22:f.memoizedState===null&&Gi(u,f,r),sa(f,f.return);break;case 30:Gi(u,f,r),sa(f,f.return);break;case 7:sa(f,f.return);default:Gi(u,f,r)}i=i.sibling}}function Zh(t,i){var r=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),t=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(t=i.memoizedState.cachePool.pool),t!==r&&(t!=null&&t.refCount++,r!=null&&Ml(r))}function Kh(t,i){t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&Ml(t))}function Ai(t,i,r,o){var u=(r&335544064)===r;if(i.subtreeFlags&(u?10262:10256))for(i=i.child;i!==null;)X0(t,i,r,o),i=i.sibling;else u&&L0(i)}function X0(t,i,r,o){var u=(r&335544064)===r;u&&i.alternate===null&&i.return!==null&&i.return.alternate!==null&&Nu(i);var f=i.flags;switch(i.tag){case 0:case 11:case 15:Ai(t,i,r,o),f&2048&&zl(9,i);break;case 1:Ai(t,i,r,o);break;case 3:Ai(t,i,r,o),u&&qh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,i.alternate!==null&&(f=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==f&&(i.refCount++,f!=null&&Ml(f)));break;case 12:if(f&2048){Ai(t,i,r,o),f=i.stateNode;try{var v=i.memoizedProps,A=v.id,P=v.onPostCommit;typeof P=="function"&&P(A,i.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(ee){Vt(i,i.return,ee)}}else Ai(t,i,r,o);break;case 31:Ai(t,i,r,o);break;case 13:Ai(t,i,r,o);break;case 23:break;case 22:v=i.stateNode,A=i.alternate,i.memoizedState!==null?(u&&A!==null&&A.memoizedState===null&&Nu(A),v._visibility&2?Ai(t,i,r,o):Hl(t,i)):(u&&A!==null&&A.memoizedState!==null&&Nu(i),v._visibility&2?Ai(t,i,r,o):(v._visibility|=2,ro(t,i,r,o,(i.subtreeFlags&10256)!==0||!1))),f&2048&&Zh(A,i);break;case 24:Ai(t,i,r,o),f&2048&&Kh(i.alternate,i);break;case 30:u&&(f=i.alternate,f!==null&&(oa(f.child,!0),oa(i.child,!0))),Ai(t,i,r,o);break;default:Ai(t,i,r,o)}}function ro(t,i,r,o,u){for(u=u&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var f=t,v=i,A=r,P=o,ee=v.flags;switch(v.tag){case 0:case 11:case 15:ro(f,v,A,P,u),zl(8,v);break;case 23:break;case 22:var le=v.stateNode;v.memoizedState!==null?le._visibility&2?ro(f,v,A,P,u):Hl(f,v):(le._visibility|=2,ro(f,v,A,P,u)),u&&ee&2048&&Zh(v.alternate,v);break;case 24:ro(f,v,A,P,u),u&&ee&2048&&Kh(v.alternate,v);break;default:ro(f,v,A,P,u)}i=i.sibling}}function Hl(t,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var r=t,o=i,u=o.flags;switch(o.tag){case 22:Hl(r,o),u&2048&&Zh(o.alternate,o);break;case 24:Hl(r,o),u&2048&&Kh(o.alternate,o);break;default:Hl(r,o)}i=i.sibling}}var dr=8192;function hr(t,i,r){if(t.subtreeFlags&dr)for(t=t.child;t!==null;)q0(t,i,r),t=t.sibling}function q0(t,i,r){switch(t.tag){case 26:hr(t,i,r),t.flags&dr&&(t.memoizedState!==null?ET(r,Vi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(i&335544128)===i&&$y(r,t)));break;case 5:hr(t,i,r),t.flags&dr&&(t=t.stateNode,(i&335544128)===i&&$y(r,t));break;case 3:case 4:var o=Vi;Vi=Yl(t.stateNode.containerInfo),hr(t,i,r),Vi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=dr,dr=16777216,hr(t,i,r),dr=o):hr(t,i,r));break;case 30:if((t.flags&dr)!==0&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var u=t.stateNode;u.paired=null,li===null&&(li=new Map),li.set(o,u)}hr(t,i,r);break;default:hr(t,i,r)}}function W0(t){var i=t.alternate;if(i!==null&&(t=i.child,t!==null)){i.child=null;do i=t.sibling,t.sibling=null,t=i;while(t!==null)}}function kl(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var o=i[r];Tn=o,Z0(o,t)}W0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Y0(t),t=t.sibling}function Y0(t){switch(t.tag){case 0:case 11:case 15:kl(t),t.flags&2048&&ms(9,t,t.return);break;case 3:kl(t);break;case 12:kl(t);break;case 22:var i=t.stateNode;t.memoizedState!==null&&i._visibility&2&&(t.return===null||t.return.tag!==13)?(i._visibility&=-3,Ou(t)):kl(t);break;default:kl(t)}}function Ou(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var o=i[r];Tn=o,Z0(o,t)}W0(t)}for(t=t.child;t!==null;){switch(i=t,i.tag){case 0:case 11:case 15:ms(8,i,i.return),Ou(i);break;case 22:r=i.stateNode,r._visibility&2&&(r._visibility&=-3,Ou(i));break;default:Ou(i)}t=t.sibling}}function Z0(t,i){for(;Tn!==null;){var r=Tn;switch(r.tag){case 0:case 11:case 15:ms(8,r,i);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var o=r.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Ml(r.memoizedState.cache)}if(o=r.child,o!==null)o.return=r,Tn=o;else e:for(r=t;Tn!==null;){o=Tn;var u=o.sibling,f=o.return;if(B0(o),o===r){Tn=null;break e}if(u!==null){u.return=f,Tn=u;break e}Tn=f}}}var vM={getCacheForType:function(t){var i=wn(cn),r=i.data.get(t);return r===void 0&&(r=t(),i.data.set(t,r)),r},cacheSignal:function(){return wn(cn).controller.signal}},yM=typeof WeakMap=="function"?WeakMap:Map,Bt=0,Zt=null,Tt=null,wt=0,kt=0,ci=null,_s=!1,oo=!1,Qh=!1,Ua=0,sn=0,vs=0,pr=0,Iu=0,ui=0,lo=0,Vl=null,$n=null,Jh=!1,Pu=0,K0=0,zu=1/0,Bu=null,ys=null,nn=0,ji=null,mr=null,fa=0,$h=0,ep=null,Q0=null,co=null,uo=null,fo=null,Gl=0,Fu=null;function fi(){return(Bt&2)!==0&&wt!==0?wt&-wt:Ce.T!==null?up():Ye()}function J0(){if(ui===0)if((wt&536870912)===0||bt){var t=ta;ta<<=1,(ta&3932160)===0&&(ta=262144),ui=t}else ui=536870912;return t=Cn.current,t!==null&&(t.flags|=32),ui}function ho(t,i){if(i!=null){var r=t.stateNode,o=r.ref;o===null&&(o=r.ref=Uy(ba(t.memoizedProps,r))),uo===null&&(uo=[]),uo.push(i.bind(null,o))}}function ei(t,i,r){(t===Zt&&(kt===2||kt===9)||t.cancelPendingCommit!==null)&&(po(t,0),xs(t,wt,ui,!1)),M(t,r),((Bt&2)===0||t!==Zt)&&(t===Zt&&((Bt&2)===0&&(pr|=r),sn===4&&xs(t,wt,ui,!1)),da(t))}function $0(t,i,r){if((Bt&6)!==0)throw Error(s(327));var o=!r&&(i&127)===0&&(i&t.expiredLanes)===0||Fi(t,i),u=o?bM(t,i):np(t,i,!0),f=o;do{if(u===0){oo&&!o&&xs(t,i,0,!1);break}else{if(r=t.current.alternate,f&&!xM(r)){u=np(t,i,!1),f=!1;continue}if(u===2){if(f=i,t.errorRecoveryDisabledLanes&f)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){i=v;e:{var A=t;u=Vl;var P=A.current.memoizedState.isDehydrated;if(P&&(po(A,v).flags|=256),v=np(A,v,!1),v!==2&&v!==6){if(Qh&&!P){A.errorRecoveryDisabledLanes|=f,pr|=f,u=4;break e}f=$n,$n=u,f!==null&&($n===null?$n=f:$n.push.apply($n,f))}u=v}if(f=!1,u!==2)continue}}if(u===1){po(t,0),xs(t,i,0,!0);break}e:{switch(o=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((i&4194048)!==i&&(i&62914560)!==i)break;case 6:xs(o,i,ui,!_s);break e;case 2:$n=null;break;case 3:case 5:break;default:throw Error(s(329))}if((i&62914560)===i&&(u=Pu+300-j(),10<u)){if(xs(o,i,ui,!_s),Bi(o,0,!0)!==0)break e;fa=i,o.timeoutHandle=Sp(ey.bind(null,o,r,$n,Bu,Jh,i,ui,pr,lo,_s,f,"Throttled",-0,0),u);break e}ey(o,r,$n,Bu,Jh,i,ui,pr,lo,_s,f,null,-0,0)}}break}while(!0);da(t)}function ey(t,i,r,o,u,f,v,A,P,ee,le,ve,Y,se){t.timeoutHandle=-1;var Fe=i.subtreeFlags,Qe=(f&335544064)===f;if(ve=null,(Qe||Fe&8192||(Fe&16785408)===16785408)&&(ve={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:na},li=null,q0(i,f,ve),Qe&&(Fe=ve,Qe=t.containerInfo,Qe=(Qe.nodeType===9?Qe:Qe.ownerDocument).__reactViewTransition,Qe!=null&&(Fe.count++,Fe.waitingForViewTransition=!0,Fe=Ql.bind(Fe),Qe.finished.then(Fe,Fe))),Fe=(f&62914560)===f?Pu-j():(f&4194048)===f?K0-j():0,Fe=MT(ve,Fe),Fe!==null)){fa=f,t.cancelPendingCommit=Fe(ly.bind(null,t,i,f,r,o,u,v,A,P,ee,le,ve,null,Y,se)),xs(t,f,v,!ee);return}ly(t,i,f,r,o,u,v,A,P,ee,le,ve)}function xM(t){for(var i=t;;){var r=i.tag;if((r===0||r===11||r===15)&&i.flags&16384&&(r=i.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var o=0;o<r.length;o++){var u=r[o],f=u.getSnapshot;u=u.value;try{if(!ri(f(),u))return!1}catch{return!1}}if(r=i.child,i.subtreeFlags&16384&&r!==null)r.return=i,i=r;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function xs(t,i,r,o){i=es(t,i),i&=~Iu,i&=~pr,t.suspendedLanes|=i,t.pingedLanes&=~i,o&&(t.warmLanes|=i),o=t.expirationTimes;for(var u=i;0<u;){var f=31-pn(u),v=1<<f;o[f]=-1,u&=~v}r!==0&&$(t,r,i)}function Hu(){return(Bt&6)===0?(jl(0),!1):!0}function tp(){if(Tt!==null){if(kt===0)var t=Tt.return;else t=Tt,Aa=nr=null,ch(t),$r=null,wl=0,t=Tt;for(;t!==null;)E0(t.alternate,t),t=t.return;Tt=null}}function po(t,i){var r=t.timeoutHandle;return r!==-1&&(t.timeoutHandle=-1,jM(r)),r=t.cancelPendingCommit,r!==null&&(t.cancelPendingCommit=null,r()),fa=0,tp(),Zt=t,Tt=r=Ma(t.current,null),wt=i,kt=0,ci=null,_s=!1,oo=Fi(t,i),Qh=!1,lo=ui=Iu=pr=vs=sn=0,$n=Vl=null,Jh=!1,Ua=es(t,i),Yc(),r}function ty(t,i){_t=null,Ce.H=yu,i===Jr||i===su?(i=lv(),kt=3):i===Kd?(i=lv(),kt=4):kt=i===Mh?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,ci=i,Tt===null&&(sn=1,xu(t,bi(i,t.current)))}function ny(){var t=Cn.current;return t===null?!0:(wt&4194048)===wt?In===null:(wt&62914560)===wt||(wt&536870912)!==0?t===In:!1}function iy(){var t=Ce.H;return Ce.H=yu,t===null?yu:t}function ay(){var t=Ce.A;return Ce.A=vM,t}function ku(){sn=4,_s||(wt&4194048)!==wt&&Cn.current!==null||(oo=!0),(vs&134217727)===0&&(pr&134217727)===0||Zt===null||xs(Zt,wt,ui,!1)}function np(t,i,r){var o=Bt;Bt|=2;var u=iy(),f=ay();(Zt!==t||wt!==i)&&(Bu=null,po(t,i)),i=!1;var v=sn;e:do try{if(kt!==0&&Tt!==null){var A=Tt,P=ci;switch(kt){case 8:tp(),v=6;break e;case 3:case 2:case 9:case 6:Cn.current===null&&(i=!0);var ee=kt;if(kt=0,ci=null,mo(t,A,P,ee),r&&oo){v=0;break e}break;default:ee=kt,kt=0,ci=null,mo(t,A,P,ee)}}SM(),v=sn;break}catch(le){ty(t,le)}while(!0);return i&&t.shellSuspendCounter++,Aa=nr=null,Bt=o,Ce.H=u,Ce.A=f,Tt===null&&(Zt=null,wt=0,Yc()),v}function SM(){for(;Tt!==null;)sy(Tt)}function bM(t,i){var r=Bt;Bt|=2;var o=iy(),u=ay();Zt!==t||wt!==i?(Bu=null,zu=j()+500,po(t,i)):oo=Fi(t,i);e:do try{if(kt!==0&&Tt!==null){i=Tt;var f=ci;t:switch(kt){case 1:kt=0,ci=null,mo(t,i,f,1);break;case 2:case 9:if(rv(f)){kt=0,ci=null,ry(i);break}i=function(){kt!==2&&kt!==9||Zt!==t||(kt=7),da(t)},f.then(i,i);break e;case 3:kt=7;break e;case 4:kt=5;break e;case 7:rv(f)?(kt=0,ci=null,ry(i)):(kt=0,ci=null,mo(t,i,f,7));break;case 5:var v=null;switch(Tt.tag){case 26:v=Tt.memoizedState;case 5:case 27:var A=Tt;if(v?Qy(v):A.stateNode.complete){kt=0,ci=null;var P=A.sibling;if(P!==null)Tt=P;else{var ee=A.return;ee!==null?(Tt=ee,Vu(ee)):Tt=null}break t}}kt=0,ci=null,mo(t,i,f,5);break;case 6:kt=0,ci=null,mo(t,i,f,6);break;case 8:tp(),sn=6;break e;default:throw Error(s(462))}}EM();break}catch(le){ty(t,le)}while(!0);return Aa=nr=null,Ce.H=o,Ce.A=u,Bt=r,Tt!==null?0:(Zt=null,wt=0,Yc(),sn)}function EM(){for(;Tt!==null&&!ot();)sy(Tt)}function sy(t){var i=S0(t.alternate,t,Ua);t.memoizedProps=t.pendingProps,i===null?Vu(t):Tt=i}function ry(t){var i=t,r=i.alternate;switch(i.tag){case 15:case 0:i=p0(r,i,i.pendingProps,i.type,void 0,wt);break;case 11:i=p0(r,i,i.pendingProps,i.type.render,i.ref,wt);break;case 5:ch(i);var o=i;o===En&&(bt?(eu(o),o.tag===5&&o.stateNode!=null&&(Qt=o.stateNode)):(eu(o),bt=!0));default:E0(r,i),i=Tt=Z_(i,Ua),i=S0(r,i,Ua)}t.memoizedProps=t.pendingProps,i===null?Vu(t):Tt=i}function mo(t,i,r,o){Aa=nr=null,ch(i),$r=null,wl=0;var u=i.return;try{if(uM(t,u,i,r,wt)){sn=1,xu(t,bi(r,t.current)),Tt=null;return}}catch(f){if(u!==null)throw Tt=u,f;sn=1,xu(t,bi(r,t.current)),Tt=null;return}i.flags&32768?(bt||o===1?t=!0:oo||(wt&536870912)!==0?t=!1:(_s=t=!0,(o===2||o===9||o===3||o===6)&&(o=Cn.current,o!==null&&o.tag===13&&(o.flags|=16384))),oy(i,t)):Vu(i)}function Vu(t){var i=t;do{if((i.flags&32768)!==0){oy(i,_s);return}t=i.return;var r=pM(i.alternate,i,Ua);if(r!==null){Tt=r;return}if(i=i.sibling,i!==null){Tt=i;return}Tt=i=t}while(i!==null);sn===0&&(sn=5)}function oy(t,i){do{var r=mM(t.alternate,t);if(r!==null){r.flags&=32767,Tt=r;return}if(r=t.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!i&&(t=t.sibling,t!==null)){Tt=t;return}Tt=t=r}while(t!==null);sn=6,Tt=null}function ly(t,i,r,o,u,f,v,A,P,ee,le,ve){t.cancelPendingCommit=null;do Gu();while(nn!==0);if((Bt&6)!==0)throw Error(s(327));if(i!==null){if(i===t.current)throw Error(s(177));t===Zt&&(Tt=Zt=null,wt=0),mr=i,ji=t,fa=r,ep=u,Q0=o,MM(t,i,r,v,A,P,ve)}}function MM(t,i,r,o,u,f,v){var A=i.lanes|i.childLanes;if($h=A,A|=zd,B(t,r,A,o,u,f),uo=null,(r&335544064)===r?(fo=J1(t),o=10262):(fo=null,o=10256),(i.subtreeFlags&o)!==0||(i.flags&o)!==0?(t.callbackNode=null,t.callbackPriority=0,NM(ye,function(){return rp(),null})):(t.callbackNode=null,t.callbackPriority=0),Cu=!1,o=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||o){o=Ce.T,Ce.T=null,u=Le.p,Le.p=2,f=Bt,Bt|=4;try{gM(t,i,r)}finally{Bt=f,Le.p=u,Ce.T=o}}nn=1,Cu?co=KM(v,t.containerInfo,fo,ip,ap,AM,sp,rp,TM):(ip(),ap(),sp())}function TM(t){if(nn!==0){var i=ji.onRecoverableError;i(t,{componentStack:null})}}function AM(){nn===3&&(nn=0,j0(mr,ji),nn=4)}function ip(){if(nn===1){nn=0;var t=ji,i=mr,r=fa,o=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||o){o=Ce.T,Ce.T=null;var u=Le.p;Le.p=2;var f=Bt;Bt|=4;try{Fl=Du=!1,V0(i,t,r),r=vp;var v=F_(t.containerInfo),A=r.focusedElem,P=r.selectionRange;if(v!==A&&A&&A.ownerDocument&&B_(A.ownerDocument.documentElement,A)){if(P!==null&&Ud(A)){var ee=P.start,le=P.end;if(le===void 0&&(le=ee),"selectionStart"in A)A.selectionStart=ee,A.selectionEnd=Math.min(le,A.value.length);else{var ve=A.ownerDocument||document,Y=ve&&ve.defaultView||window;if(Y.getSelection){var se=Y.getSelection(),Fe=A.textContent.length,Qe=Math.min(P.start,Fe),vt=P.end===void 0?Qe:Math.min(P.end,Fe);!se.extend&&Qe>vt&&(v=vt,vt=Qe,Qe=v);var J=z_(A,Qe),V=z_(A,vt);if(J&&V&&(se.rangeCount!==1||se.anchorNode!==J.node||se.anchorOffset!==J.offset||se.focusNode!==V.node||se.focusOffset!==V.offset)){var ie=ve.createRange();ie.setStart(J.node,J.offset),se.removeAllRanges(),Qe>vt?(se.addRange(ie),se.extend(V.node,V.offset)):(ie.setEnd(V.node,V.offset),se.addRange(ie))}}}}for(ve=[],se=A;se=se.parentNode;)se.nodeType===1&&ve.push({element:se,left:se.scrollLeft,top:se.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<ve.length;A++){var _e=ve[A];_e.element.scrollLeft=_e.left,_e.element.scrollTop=_e.top}}Eo=!!_p,vp=_p=null}finally{Bt=f,Le.p=u,Ce.T=o}}t.current=i,nn=2}}function ap(){if(nn===2){nn=0;var t=ji,i=mr,r=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||r){r=Ce.T,Ce.T=null;var o=Le.p;Le.p=2;var u=Bt;Bt|=4;try{P0(t,i.alternate,i)}finally{Bt=u,Le.p=o,Ce.T=r}}nn=3}}function sp(){if(nn===4||nn===3){nn=0;var t=co;co=null,Mt();var i=ji,r=mr,o=fa,u=Q0,f=(o&335544064)===o?10262:10256;if((r.subtreeFlags&f)!==0||(r.flags&f)!==0?nn=5:(nn=0,mr=ji=null,cy(i,i.pendingLanes)),f=i.pendingLanes,f===0&&(ys=null),ze(o),r=r.stateNode,It&&typeof It.onCommitFiberRoot=="function")try{It.onCommitFiberRoot(gt,r,void 0,(r.current.flags&128)===128)}catch{}if(u!==null){r=Ce.T,f=Le.p,Le.p=2,Ce.T=null;try{for(var v=i.onRecoverableError,A=0;A<u.length;A++){var P=u[A];v(P.value,{componentStack:P.stack})}}finally{Ce.T=r,Le.p=f}}if(u=uo,v=fo,fo=null,u!==null&&(uo=null,v===null&&(v=[]),t!==null))for(P=0;P<u.length;P++)r=(0,u[P])(v),r!==void 0&&t.finished.finally(r);(fa&3)!==0&&Gu(),da(i),f=i.pendingLanes,(o&261930)!==0&&(f&42)!==0?i===Fu?Gl++:(Gl=0,Fu=i):(Gl=0,Fu=null),jl(0)}}function cy(t,i){(t.pooledCacheLanes&=i)===0&&(i=t.pooledCache,i!=null&&(t.pooledCache=null,Ml(i)))}function Gu(){return co!==null&&(co.skipTransition(),co=null),ip(),ap(),sp(),rp()}function rp(){if(nn!==5)return!1;var t=ji,i=$h;$h=0;var r=ze(fa),o=Ce.T,u=Le.p;try{Le.p=32>r?32:r,Ce.T=null,r=ep,ep=null;var f=ji,v=fa;if(nn=0,mr=ji=null,fa=0,(Bt&6)!==0)throw Error(s(331));var A=Bt;if(Bt|=4,Y0(f.current),X0(f,f.current,v,r),Bt=A,jl(0,!1),It&&typeof It.onPostCommitFiberRoot=="function")try{It.onPostCommitFiberRoot(gt,f)}catch{}return!0}finally{Le.p=u,Ce.T=o,cy(t,i)}}function uy(t,i,r){i=bi(r,i),i=Eh(t.stateNode,i,2),t=fs(t,i,2),t!==null&&(M(t,2),da(t))}function Vt(t,i,r){if(t.tag===3)uy(t,t,r);else for(;i!==null;){if(i.tag===3){uy(i,t,r);break}else if(i.tag===1){var o=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(ys===null||!ys.has(o))){t=bi(r,t),r=r0(2),o=fs(i,r,2),o!==null&&(o0(r,o,i,t),M(o,2),da(o));break}}i=i.return}}function op(t,i,r){var o=t.pingCache;if(o===null){o=t.pingCache=new yM;var u=new Set;o.set(i,u)}else u=o.get(i),u===void 0&&(u=new Set,o.set(i,u));u.has(r)||(Qh=!0,u.add(r),t=wM.bind(null,t,i,r),i.then(t,t))}function wM(t,i,r){var o=t.pingCache;o!==null&&o.delete(i),t.pingedLanes|=t.suspendedLanes&r,t.warmLanes&=~r,Zt===t&&(wt&r)===r&&((sn===4||sn===3&&(wt&62914560)===wt&&300>j()-Pu)&&(Bt&2)===0?po(t,0):Iu|=r,lo===wt&&(lo=0)),da(t)}function fy(t,i){i===0&&(i=Ks()),t=$s(t,i),t!==null&&(M(t,i),da(t))}function CM(t){var i=t.memoizedState,r=0;i!==null&&(r=i.retryLane),fy(t,r)}function RM(t,i){var r=0;switch(t.tag){case 31:case 13:var o=t.stateNode,u=t.memoizedState;u!==null&&(r=u.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(i),fy(t,r)}function NM(t,i){return Ge(t,i)}var go=null,_o=null,lp=!1,ju=!1,cp=!1,Ss=0;function da(t){t!==_o&&t.next===null&&(_o===null?go=_o=t:_o=_o.next=t),ju=!0,lp||(lp=!0,UM())}function jl(t,i){if(!cp&&ju){cp=!0;do for(var r=!1,o=go;o!==null;){if(t!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var v=o.suspendedLanes,A=o.pingedLanes;f=(1<<31-pn(42|t)+1)-1,f&=u&~(v&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(r=!0,my(o,f))}else f=wt,f=Bi(o,o===Zt?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||Fi(o,f)||(r=!0,my(o,f));o=o.next}while(r);cp=!1}}function DM(){dy()}function dy(){ju=lp=!1;var t=0;Ss!==0&&GM()&&(t=Ss);for(var i=j(),r=null,o=go;o!==null;){var u=o.next,f=hy(o,i);f===0?(o.next=null,r===null?go=u:r.next=u,u===null&&(_o=r)):(r=o,(t!==0||(f&3)!==0)&&(ju=!0)),o=u}nn!==0&&nn!==5||jl(t),Ss!==0&&(Ss=0)}function hy(t,i){for(var r=t.suspendedLanes,o=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var v=31-pn(f),A=1<<v,P=u[v];P===-1?((A&r)===0||(A&o)!==0)&&(u[v]=Br(A,i)):P<=i&&(t.expiredLanes|=A),f&=~A}if(i=Zt,r=wt,r=Bi(t,t===i?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,r===0||t===i&&(kt===2||kt===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&dt(o),t.callbackNode=null,t.callbackPriority=0;if((r&3)===0||Fi(t,r)){if(i=r&-r,i===t.callbackPriority)return i;switch(o!==null&&dt(o),ze(r)){case 2:case 8:r=he;break;case 32:r=ye;break;case 268435456:r=Je;break;default:r=ye}return o=py.bind(null,t),r=Ge(r,o),t.callbackPriority=i,t.callbackNode=r,i}return o!==null&&o!==null&&dt(o),t.callbackPriority=2,t.callbackNode=null,2}function py(t,i){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var r=t.callbackNode;if(Gu()&&t.callbackNode!==r)return null;var o=wt;return o=Bi(t,t===Zt?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:($0(t,o,i),hy(t,j()),t.callbackNode!=null&&t.callbackNode===r?py.bind(null,t):null)}function my(t,i){if(Gu())return null;$0(t,i,!0)}function UM(){XM(function(){(Bt&6)!==0?Ge(te,DM):dy()})}function up(){if(Ss===0){var t=sr;t===0&&(t=ya,ya<<=1,(ya&261888)===0&&(ya=256)),Ss=t}return Ss}function gy(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Hc(t)}function LM(t,i,r,o,u){if(i==="submit"&&r&&r.stateNode===u){var f=gy((u[Ve]||null).action),v=o.submitter;v&&(i=(i=v[Ve]||null)?gy(i.formAction):v.getAttribute("formAction"),i!==null&&(f=i,v=null));var A=new jc("action","action",null,o,u);t.push({event:A,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Ss!==0){var P=new FormData(u,v);vh(r,{pending:!0,data:P,method:u.method,action:f},null,P)}}else typeof f=="function"&&(A.preventDefault(),P=new FormData(u,v),vh(r,{pending:!0,data:P,method:u.method,action:f},f,P))},currentTarget:u}]})}}for(var fp=0;fp<Pd.length;fp++){var dp=Pd[fp],OM=dp.toLowerCase(),IM=dp[0].toUpperCase()+dp.slice(1);Hi(OM,"on"+IM)}Hi(V_,"onAnimationEnd"),Hi(G_,"onAnimationIteration"),Hi(j_,"onAnimationStart"),Hi("dblclick","onDoubleClick"),Hi("focusin","onFocus"),Hi("focusout","onBlur"),Hi(j1,"onTransitionRun"),Hi(X1,"onTransitionStart"),Hi(q1,"onTransitionCancel"),Hi(X_,"onTransitionEnd"),Hn("onMouseEnter",["mouseout","mouseover"]),Hn("onMouseLeave",["mouseout","mouseover"]),Hn("onPointerEnter",["pointerout","pointerover"]),Hn("onPointerLeave",["pointerout","pointerover"]),On("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),On("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),On("onBeforeInput",["compositionend","keypress","textInput","paste"]),On("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),On("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),On("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),PM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Xl));function _y(t,i){i=(i&4)!==0;for(var r=0;r<t.length;r++){var o=t[r],u=o.event;o=o.listeners;e:{var f=void 0;if(i)for(var v=o.length-1;0<=v;v--){var A=o[v],P=A.instance,ee=A.currentTarget;if(A=A.listener,P!==f&&u.isPropagationStopped())break e;f=A,u.currentTarget=ee;try{f(u)}catch(le){Wc(le)}u.currentTarget=null,f=P}else for(v=0;v<o.length;v++){if(A=o[v],P=A.instance,ee=A.currentTarget,A=A.listener,P!==f&&u.isPropagationStopped())break e;f=A,u.currentTarget=ee;try{f(u)}catch(le){Wc(le)}u.currentTarget=null,f=P}}}}function At(t,i){var r=i[Ht];r===void 0&&(r=i[Ht]=new Set);var o=t+"__bubble";r.has(o)||(vy(i,t,2,!1),r.add(o))}function hp(t,i,r){var o=0;i&&(o|=4),vy(r,t,o,i)}var Xu="_reactListening"+Math.random().toString(36).slice(2);function pp(t){if(!t[Xu]){t[Xu]=!0,ts.forEach(function(r){r!=="selectionchange"&&(PM.has(r)||hp(r,!1,t),hp(r,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[Xu]||(i[Xu]=!0,hp("selectionchange",!1,i))}}function vy(t,i,r,o){switch(ox(i)){case 2:var u=CT;break;case 8:u=RT;break;default:u=Op}r=u.bind(null,i,r,t),u=void 0,!bd||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(u=!0),o?u!==void 0?t.addEventListener(i,r,{capture:!0,passive:u}):t.addEventListener(i,r,!0):u!==void 0?t.addEventListener(i,r,{passive:u}):t.addEventListener(i,r,!1)}function mp(t,i,r,o,u){var f=o;if((i&1)===0&&(i&2)===0&&o!==null)e:for(;;){if(o===null)return;var v=o.tag;if(v===3||v===4){var A=o.stateNode.containerInfo;if(A===u)break;if(v===4)for(v=o.return;v!==null;){var P=v.tag;if((P===3||P===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;A!==null;){if(v=mn(A),v===null)return;if(P=v.tag,P===5||P===6||P===26||P===27){o=f=v;continue e}A=A.parentNode}}o=o.return}v_(function(){var ee=f,le=xd(r),ve=[];e:{var Y=q_.get(t);if(Y!==void 0){var se=jc,Fe=t;switch(t){case"keypress":if(Vc(r)===0)break e;case"keydown":case"keyup":se=x1;break;case"focusin":Fe="focus",se=Ad;break;case"focusout":Fe="blur",se=Ad;break;case"beforeblur":case"afterblur":se=Ad;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":se=S_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":se=l1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":se=T1;break;case V_:case G_:case j_:se=f1;break;case X_:se=w1;break;case"scroll":case"scrollend":se=r1;break;case"wheel":se=R1;break;case"copy":case"cut":case"paste":se=h1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":se=E_;break;case"submit":se=E1;break;case"toggle":case"beforetoggle":se=D1}var Qe=(i&4)!==0,vt=!Qe&&(t==="scroll"||t==="scrollend"),J=Qe?Y!==null?Y+"Capture":null:Y;Qe=[];for(var V=ee,ie;V!==null;){var _e=V;if(ie=_e.stateNode,_e=_e.tag,_e!==5&&_e!==26&&_e!==27||ie===null||J===null||(_e=hl(V,J),_e!=null&&Qe.push(ql(V,_e,ie))),vt)break;V=V.return}0<Qe.length&&(Y=new se(Y,Fe,null,r,le),ve.push({event:Y,listeners:Qe}))}}if((i&7)===0){e:{if(se=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",se&&r!==yd&&(Fe=r.relatedTarget||r.fromElement)&&(mn(Fe)||Fe[St]))break e;(Y||se)&&(Fe=le.window===le?le:(se=le.ownerDocument)?se.defaultView||se.parentWindow:window,Y?(se=r.relatedTarget||r.toElement,Y=ee,se=se?mn(se):null,se!==null&&(vt=c(se),Qe=se.tag,se!==vt||Qe!==5&&Qe!==27&&Qe!==6)&&(se=null)):(Y=null,se=ee),Y!==se&&(Qe=S_,_e="onMouseLeave",J="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Qe=E_,_e="onPointerLeave",J="onPointerEnter",V="pointer"),vt=Y==null?Fe:gn(Y),ie=se==null?Fe:gn(se),Fe=new Qe(_e,V+"leave",Y,r,le),Fe.target=vt,Fe.relatedTarget=ie,_e=null,mn(le)===ee&&(Qe=new Qe(J,V+"enter",se,r,le),Qe.target=ie,Qe.relatedTarget=vt,_e=Qe),vt=_e,Qe=Y&&se?G(Y,se,zM):null,Y!==null&&yy(ve,Fe,Y,Qe,!1),se!==null&&vt!==null&&yy(ve,vt,se,Qe,!0)))}e:{if(Y=ee?gn(ee):window,se=Y.nodeName&&Y.nodeName.toLowerCase(),se==="select"||se==="input"&&Y.type==="file")var We=D_;else if(R_(Y))if(U_)We=k1;else{We=F1;var Ct=B1}else se=Y.nodeName,!se||se.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?ee&&vd(ee.elementType)&&(We=D_):We=H1;if(We&&(We=We(t,ee))){N_(ve,We,r,le);break e}Ct&&Ct(t,Y,ee)}switch(Ct=ee?gn(ee):window,t){case"focusin":(R_(Ct)||Ct.contentEditable==="true")&&(jr=Ct,Ld=ee,Sl=null);break;case"focusout":Sl=Ld=jr=null;break;case"mousedown":Od=!0;break;case"contextmenu":case"mouseup":case"dragend":Od=!1,H_(ve,r,le);break;case"selectionchange":if(G1)break;case"keydown":case"keyup":H_(ve,r,le)}var at;if(Cd)e:{switch(t){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else Gr?w_(t,r)&&(lt="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(lt="onCompositionStart");lt&&(M_&&r.locale!=="ko"&&(Gr||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&Gr&&(at=y_()):(ns=le,Ed="value"in ns?ns.value:ns.textContent,Gr=!0)),Ct=qu(ee,lt),0<Ct.length&&(lt=new b_(lt,t,null,r,le),ve.push({event:lt,listeners:Ct}),at?lt.data=at:(at=C_(r),at!==null&&(lt.data=at)))),(at=L1?O1(t,r):I1(t,r))&&(lt=qu(ee,"onBeforeInput"),0<lt.length&&(Ct=new b_("onBeforeInput","beforeinput",null,r,le),ve.push({event:Ct,listeners:lt}),Ct.data=at)),LM(ve,t,ee,r,le)}_y(ve,i)})}function ql(t,i,r){return{instance:t,listener:i,currentTarget:r}}function qu(t,i){for(var r=i+"Capture",o=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=hl(t,r),u!=null&&o.unshift(ql(t,u,f)),u=hl(t,i),u!=null&&o.push(ql(t,u,f))),t.tag===3)return o;t=t.return}return[]}function zM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function yy(t,i,r,o,u){for(var f=i._reactName,v=[];r!==null&&r!==o;){var A=r,P=A.alternate,ee=A.stateNode;if(A=A.tag,P!==null&&P===o)break;A!==5&&A!==26&&A!==27||ee===null||(P=ee,u?(ee=hl(r,f),ee!=null&&v.unshift(ql(r,ee,P))):u||(ee=hl(r,f),ee!=null&&v.push(ql(r,ee,P)))),r=r.return}v.length!==0&&t.push({event:i,listeners:v})}var BM=/\r\n?/g,FM=/\u0000|\uFFFD/g;function xy(t){return(typeof t=="string"?t:""+t).replace(BM,`
`).replace(FM,"")}function Sy(t,i){return i=xy(i),xy(t)===i}function Gt(t,i,r,o,u,f){switch(r){case"children":if(typeof o=="string")i==="body"||i==="textarea"&&o===""||Hr(t,o);else if(typeof o=="number"||typeof o=="bigint")i!=="body"&&Hr(t,""+o);else return;break;case"className":Fc(t,"class",o);break;case"tabIndex":Fc(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Fc(t,r,o);break;case"style":g_(t,o,f);return;case"data":if(i!=="object"){Fc(t,"data",o);break}case"src":case"href":if(o===""&&(i!=="a"||r!=="href")){t.removeAttribute(r);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(r);break}o=Hc(o),t.setAttribute(r,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(r==="formAction"?(i!=="input"&&Gt(t,i,"name",u.name,u,null),Gt(t,i,"formEncType",u.formEncType,u,null),Gt(t,i,"formMethod",u.formMethod,u,null),Gt(t,i,"formTarget",u.formTarget,u,null)):(Gt(t,i,"encType",u.encType,u,null),Gt(t,i,"method",u.method,u,null),Gt(t,i,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(r);break}o=Hc(o),t.setAttribute(r,o);break;case"onClick":o!=null&&(t.onclick=na);return;case"onScroll":o!=null&&At("scroll",t);return;case"onScrollEnd":o!=null&&At("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(r=o.__html,r!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==r&&(t.innerHTML=r)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}r=Hc(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,o):t.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,""):t.removeAttribute(r);break;case"capture":case"download":o===!0?t.setAttribute(r,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(r,o):t.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(r,o):t.removeAttribute(r);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(r):t.setAttribute(r,o);break;case"popover":At("beforetoggle",t),At("toggle",t),Bc(t,"popover",o);break;case"xlinkActuate":xa(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":xa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":xa(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":xa(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":xa(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":xa(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":xa(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":xa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":xa(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Bc(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")r=a1.get(r)||r,Bc(t,r,o);else return}Pt=!0}function gp(t,i,r,o,u,f){switch(r){case"style":g_(t,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(r=o.__html,r!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==r&&(t.innerHTML=r)}}break;case"children":if(typeof o=="string")Hr(t,o);else if(typeof o=="number"||typeof o=="bigint")Hr(t,""+o);else return;break;case"onScroll":o!=null&&At("scroll",t);return;case"onScrollEnd":o!=null&&At("scrollend",t);return;case"onClick":o!=null&&(t.onclick=na);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Fn.hasOwnProperty(r))e:{if(r[0]==="o"&&r[1]==="n"&&(u=r.endsWith("Capture"),f=r.slice(2,u?r.length-7:void 0),i=t[Ve]||null,i=i!=null?i[r]:null,typeof i=="function"&&t.removeEventListener(f,i,u),typeof o=="function")){typeof i!="function"&&i!==null&&(r in t?t[r]=null:t.hasAttribute(r)&&t.removeAttribute(r)),t.addEventListener(f,o,u);break e}Pt=!0,r in t?t[r]=o:o===!0?t.setAttribute(r,""):Bc(t,r,o)}return}Pt=!0}function Dn(t,i,r){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":At("error",t),At("load",t);var o=!1,u=!1,f;for(f in r)if(r.hasOwnProperty(f)){var v=r[f];if(v!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,i));default:Gt(t,i,f,v,r,null)}}u&&Gt(t,i,"srcSet",r.srcSet,r,null),o&&Gt(t,i,"src",r.src,r,null);return;case"input":At("invalid",t);var A=f=v=u=null,P=null,ee=null;for(o in r)if(r.hasOwnProperty(o)){var le=r[o];if(le!=null)switch(o){case"name":u=le;break;case"type":v=le;break;case"checked":P=le;break;case"defaultChecked":ee=le;break;case"value":f=le;break;case"defaultValue":A=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(s(137,i));break;default:Gt(t,i,o,le,r,null)}}d_(t,f,A,P,ee,v,u,!1);return;case"select":At("invalid",t),o=v=f=null;for(u in r)if(r.hasOwnProperty(u)&&(A=r[u],A!=null))switch(u){case"value":f=A;break;case"defaultValue":v=A;break;case"multiple":o=A;default:Gt(t,i,u,A,r,null)}i=f,r=v,t.multiple=!!o,i!=null?Fr(t,!!o,i,!1):r!=null&&Fr(t,!!o,r,!0);return;case"textarea":At("invalid",t),f=u=o=null;for(v in r)if(r.hasOwnProperty(v)&&(A=r[v],A!=null))switch(v){case"value":o=A;break;case"defaultValue":u=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Gt(t,i,v,A,r,null)}p_(t,o,u,f);return;case"option":for(P in r)if(r.hasOwnProperty(P)&&(o=r[P],o!=null))switch(P){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Gt(t,i,P,o,r,null)}return;case"dialog":At("beforetoggle",t),At("toggle",t),At("cancel",t),At("close",t);break;case"iframe":case"object":At("load",t);break;case"video":case"audio":for(o=0;o<Xl.length;o++)At(Xl[o],t);break;case"image":At("error",t),At("load",t);break;case"details":At("toggle",t);break;case"embed":case"source":case"link":At("error",t),At("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ee in r)if(r.hasOwnProperty(ee)&&(o=r[ee],o!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,i));default:Gt(t,i,ee,o,r,null)}return;default:if(vd(i)){for(le in r)r.hasOwnProperty(le)&&(o=r[le],o!==void 0&&gp(t,i,le,o,r,void 0));return}}for(A in r)r.hasOwnProperty(A)&&(o=r[A],o!=null&&Gt(t,i,A,o,r,null))}var HM={};function kM(t,i,r,o){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,v=null,A=null,P=null,ee=null,le=null;for(se in r){var ve=r[se];if(r.hasOwnProperty(se)&&ve!=null)switch(se){case"checked":break;case"value":break;case"defaultValue":P=ve;default:o.hasOwnProperty(se)||Gt(t,i,se,null,o,ve)}}for(var Y in o){var se=o[Y];if(ve=r[Y],o.hasOwnProperty(Y)&&(se!=null||ve!=null))switch(Y){case"type":se!==ve&&(Pt=!0),f=se;break;case"name":se!==ve&&(Pt=!0),u=se;break;case"checked":se!==ve&&(Pt=!0),ee=se;break;case"defaultChecked":se!==ve&&(Pt=!0),le=se;break;case"value":se!==ve&&(Pt=!0),v=se;break;case"defaultValue":se!==ve&&(Pt=!0),A=se;break;case"children":case"dangerouslySetInnerHTML":if(se!=null)throw Error(s(137,i));break;default:se!==ve&&Gt(t,i,Y,se,o,ve)}}gd(t,v,A,P,ee,le,f,u);return;case"select":se=v=A=Y=null;for(f in r)if(P=r[f],r.hasOwnProperty(f)&&P!=null)switch(f){case"value":break;case"multiple":se=P;default:o.hasOwnProperty(f)||Gt(t,i,f,null,o,P)}for(u in o)if(f=o[u],P=r[u],o.hasOwnProperty(u)&&(f!=null||P!=null))switch(u){case"value":f!==P&&(Pt=!0),Y=f;break;case"defaultValue":f!==P&&(Pt=!0),A=f;break;case"multiple":f!==P&&(Pt=!0),v=f;default:f!==P&&Gt(t,i,u,f,o,P)}i=A,r=v,o=se,Y!=null?Fr(t,!!r,Y,!1):!!o!=!!r&&(i!=null?Fr(t,!!r,i,!0):Fr(t,!!r,r?[]:"",!1));return;case"textarea":se=Y=null;for(A in r)if(u=r[A],r.hasOwnProperty(A)&&u!=null&&!o.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Gt(t,i,A,null,o,u)}for(v in o)if(u=o[v],f=r[v],o.hasOwnProperty(v)&&(u!=null||f!=null))switch(v){case"value":u!==f&&(Pt=!0),Y=u;break;case"defaultValue":u!==f&&(Pt=!0),se=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Gt(t,i,v,u,o,f)}h_(t,Y,se);return;case"option":for(var Fe in r)if(Y=r[Fe],r.hasOwnProperty(Fe)&&Y!=null&&!o.hasOwnProperty(Fe))switch(Fe){case"selected":t.selected=!1;break;default:Gt(t,i,Fe,null,o,Y)}for(P in o)if(Y=o[P],se=r[P],o.hasOwnProperty(P)&&Y!==se&&(Y!=null||se!=null))switch(P){case"selected":Y!==se&&(Pt=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Gt(t,i,P,Y,o,se)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qe in r)Y=r[Qe],r.hasOwnProperty(Qe)&&Y!=null&&!o.hasOwnProperty(Qe)&&Gt(t,i,Qe,null,o,Y);for(ee in o)if(Y=o[ee],se=r[ee],o.hasOwnProperty(ee)&&Y!==se&&(Y!=null||se!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,i));break;default:Gt(t,i,ee,Y,o,se)}return;default:if(vd(i)){for(var vt in r)Y=r[vt],r.hasOwnProperty(vt)&&Y!==void 0&&!o.hasOwnProperty(vt)&&gp(t,i,vt,void 0,o,Y);for(le in o)Y=o[le],se=r[le],!o.hasOwnProperty(le)||Y===se||Y===void 0&&se===void 0||gp(t,i,le,Y,o,se);return}}for(var J in r)Y=r[J],r.hasOwnProperty(J)&&Y!=null&&!o.hasOwnProperty(J)&&Gt(t,i,J,null,o,Y);for(ve in o)Y=o[ve],se=r[ve],!o.hasOwnProperty(ve)||Y===se||Y==null&&se==null||Gt(t,i,ve,Y,o,se)}function by(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function VM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,i=0,r=performance.getEntriesByType("resource"),o=0;o<r.length;o++){var u=r[o],f=u.transferSize,v=u.initiatorType,A=u.duration;if(f&&A&&by(v)){for(v=0,A=u.responseEnd,o+=1;o<r.length;o++){var P=r[o],ee=P.startTime;if(ee>A)break;var le=P.transferSize,ve=P.initiatorType;le&&by(ve)&&(P=P.responseEnd,v+=le*(P<A?1:(A-ee)/(P-ee)))}if(--o,i+=8*(f+v)/(u.duration/1e3),t++,10<t)break}}if(0<t)return i/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var _p=null,vp=null;function Wl(t){return t.nodeType===9?t:t.ownerDocument}function Ey(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function My(t,i){if(t===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&i==="foreignObject"?0:t}function Ty(t,i,r,o){return r=Wl(r).createElement(t),r[tt]=o,r[Ve]=i,Dn(r,t,i),ht(r),r}function yp(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var xp=null;function GM(){var t=window.event;return t&&t.type==="popstate"?t===xp?!1:(xp=t,!0):(xp=null,!1)}var Sp=typeof setTimeout=="function"?setTimeout:void 0,jM=typeof clearTimeout=="function"?clearTimeout:void 0,Ay=typeof Promise=="function"?Promise:void 0,wy=typeof requestAnimationFrame=="function"?requestAnimationFrame:Sp,XM=typeof queueMicrotask=="function"?queueMicrotask:typeof Ay<"u"?function(t){return Ay.resolve(null).then(t).catch(qM)}:Sp;function qM(t){setTimeout(function(){throw t})}function bs(t){return t==="head"}function Cy(t,i){var r=i,o=0;do{var u=r.nextSibling;if(t.removeChild(r),u&&u.nodeType===8)if(r=u.data,r==="/$"||r==="/&"){if(o===0){t.removeChild(u),Mo(i);return}o--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")o++;else if(r==="html")Rp(t.ownerDocument.documentElement);else if(r==="head"){r=t.ownerDocument.head,Rp(r);for(var f=r.firstChild;f;){var v=f.nextSibling,A=f.nodeName;f[$e]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||r.removeChild(f),f=v}}else r==="body"&&Rp(t.ownerDocument.body);r=u}while(r);Mo(i)}function Ry(t,i){var r=t;t=0;do{var o=r.nextSibling;if(r.nodeType===1?i?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(i?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),o&&o.nodeType===8)if(r=o.data,r==="/$"){if(t===0)break;t--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||t++;r=o}while(r)}function Ny(t,i,r){if(i=CSS.escape(i)!==i?"r-"+btoa(i).replace(/=/g,""):i,t.style.viewTransitionName=i,r!=null&&(t.style.viewTransitionClass=r),r=getComputedStyle(t),r.display==="inline"){if(i=t.getClientRects(),i.length===1)var o=1;else for(var u=o=0;u<i.length;u++){var f=i[u];0<f.width&&0<f.height&&o++}o===1&&(t=t.style,t.display=i.length===1?"inline-block":"block",t.marginTop="-"+r.paddingTop,t.marginBottom="-"+r.paddingBottom)}}function Dy(t,i){t=t.style,i=i.style;var r=i!=null?i.hasOwnProperty("viewTransitionName")?i.viewTransitionName:i.hasOwnProperty("view-transition-name")?i["view-transition-name"]:null:null;t.viewTransitionName=r==null||typeof r=="boolean"?"":(""+r).trim(),r=i!=null?i.hasOwnProperty("viewTransitionClass")?i.viewTransitionClass:i.hasOwnProperty("view-transition-class")?i["view-transition-class"]:null:null,t.viewTransitionClass=r==null||typeof r=="boolean"?"":(""+r).trim(),t.display==="inline-block"&&(i==null?t.display=t.margin="":(r=i.display,t.display=r==null||typeof r=="boolean"?"":r,r=i.margin,r!=null?t.margin=r:(r=i.hasOwnProperty("marginTop")?i.marginTop:i["margin-top"],t.marginTop=r==null||typeof r=="boolean"?"":r,i=i.hasOwnProperty("marginBottom")?i.marginBottom:i["margin-bottom"],t.marginBottom=i==null||typeof i=="boolean"?"":i)))}function WM(t,i,r){return r=r.ownerDocument.defaultView,{rect:t,abs:i.position==="absolute"||i.position==="fixed",clip:i.clipPath!=="none"||i.overflow!=="visible"||i.filter!=="none"||i.mask!=="none"||i.mask!=="none"||i.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=r.innerHeight&&t.left<=r.innerWidth}}function bp(t){var i=t.getBoundingClientRect(),r=getComputedStyle(t);return WM(i,r,t)}function YM(t){return t.documentElement.clientHeight}function ZM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function KM(t,i,r,o,u,f,v,A,P){var ee=i.nodeType===9?i:i.ownerDocument;try{var le=ee.startViewTransition({update:function(){var Y=ee.defaultView,se=Y.navigation&&Y.navigation.transition,Fe=ee.fonts.status;o();var Qe=[];if(Fe==="loaded"&&(YM(ee),ee.fonts.status==="loading"&&Qe.push(ee.fonts.ready)),Fe=Qe.length,t!==null)for(var vt=t.suspenseyImages,J=0,V=0;V<vt.length;V++){var ie=vt[V];if(!ie.complete){var _e=ie.getBoundingClientRect();if(0<_e.bottom&&0<_e.right&&_e.top<Y.innerHeight&&_e.left<Y.innerWidth){if(J+=Jy(ie),J>Zu){Qe.length=Fe;break}ie=new Promise(ZM.bind(ie)),Qe.push(ie)}}}if(0<Qe.length)return Y=Promise.race([Promise.all(Qe),new Promise(function(We){return setTimeout(We,500)})]).then(u,u),(se?Promise.allSettled([se.finished,Y]):Y).then(f,f);if(u(),se)return se.finished.then(f,f);f()},types:r});ee.__reactViewTransition=le;var ve=[];return le.ready.then(function(){for(var Y=ee.documentElement.getAnimations({subtree:!0}),se=0;se<Y.length;se++){var Fe=Y[se],Qe=Fe.effect,vt=Qe.pseudoElement;if(vt!=null&&vt.startsWith("::view-transition")){ve.push(Fe),Fe=Qe.getKeyframes();for(var J=vt=void 0,V=!0,ie=0;ie<Fe.length;ie++){var _e=Fe[ie],We=_e.width;if(vt===void 0)vt=We;else if(vt!==We){V=!1;break}if(We=_e.height,J===void 0)J=We;else if(J!==We){V=!1;break}delete _e.width,delete _e.height,_e.transform==="none"&&delete _e.transform}V&&vt!==void 0&&J!==void 0&&(Qe.setKeyframes(Fe),V=getComputedStyle(Qe.target,Qe.pseudoElement),V.width!==vt||V.height!==J)&&(V=Fe[0],V.width=vt,V.height=J,V=Fe[Fe.length-1],V.width=vt,V.height=J,Qe.setKeyframes(Fe))}}v()},function(Y){ee.__reactViewTransition===le&&(ee.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&P(Y)}finally{o(),u(),v()}}),le.finished.finally(function(){for(var Y=0;Y<ve.length;Y++)ve[Y].cancel();ee.__reactViewTransition===le&&(ee.__reactViewTransition=null),A()}),le}catch{return o(),u(),v(),null}}function gr(t,i){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+i+")"}gr.prototype.animate=function(t,i){return i=typeof i=="number"?{duration:i}:z({},i),i.pseudoElement=this._selector,this._scope.animate(t,i)},gr.prototype.getAnimations=function(){for(var t=this._scope,i=this._selector,r=t.getAnimations({subtree:!0}),o=[],u=0;u<r.length;u++){var f=r[u].effect;f!==null&&f.target===t&&f.pseudoElement===i&&o.push(r[u])}return o},gr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Uy(t){return{name:t,group:new gr("group",t),imagePair:new gr("image-pair",t),old:new gr("old",t),new:new gr("new",t)}}function di(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}di.prototype.addEventListener=function(t,i,r){var o=null,u=null;if(!(r!=null&&typeof r!="boolean"&&(o=r.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Oy(f,t,i,r)===-1){var v=this,A=i;r!=null&&typeof r!="boolean"&&r.once===!0&&(A=function(P){v.removeEventListener(t,i,r),typeof i=="function"?i.call(this,P):i.handleEvent(P)}),o!==null&&(u=v.removeEventListener.bind(v,t,i,r),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=vo(r),f.push({type:t,listener:i,optionsOrUseCapture:r,attachedListener:A,cleanup:u}),_(this._fragmentFiber.child,!1,QM,t,A,o)}this._eventListeners=f}};function QM(t,i,r,o){return S(t).addEventListener(i,r,o),!1}di.prototype.removeEventListener=function(t,i,r){var o=this._eventListeners;if(o!==null&&(i=Oy(o,t,i,r),i!==-1)){var u=o[i];r=u.attachedListener;var f=u.cleanup;u=vo(u.optionsOrUseCapture),_(this._fragmentFiber.child,!1,JM,t,r,u),o.splice(i,1),f!==null&&f()}};function JM(t,i,r,o){return S(t).removeEventListener(i,r,o),!1}function vo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Ly(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Oy(t,i,r,o){if(t.length===0)return-1;o=Ly(o);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===i&&f.listener===r&&Ly(f.optionsOrUseCapture)===o)return u}return-1}di.prototype.dispatchEvent=function(t){var i=y(this._fragmentFiber);if(i===null)return!0;i=S(i);var r=this._eventListeners;if(r!==null&&0<r.length||!t.bubbles){var o=i.nodeType===9?i.createComment(""):document.createTextNode("");if(r)for(var u=0;u<r.length;u++){var f=r[u];o.addEventListener(f.type,f.attachedListener,vo(f.optionsOrUseCapture))}if(i.appendChild(o),t=o.dispatchEvent(t),r)for(u=0;u<r.length;u++)f=r[u],o.removeEventListener(f.type,f.attachedListener,vo(f.optionsOrUseCapture));return i.removeChild(o),t}return i.dispatchEvent(t)},di.prototype.focus=function(t){_(this._fragmentFiber.child,!0,Iy,t,void 0,void 0)};function Iy(t,i){return t.tag===6?!1:(t=S(t),uT(t,i))}di.prototype.focusLast=function(t){var i=[];_(this._fragmentFiber.child,!0,Ep,i,void 0,void 0);for(var r=i.length-1;0<=r&&!Iy(i[r],t);r--);};function Ep(t,i){return i.push(t),!1}di.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=S(t),t=Wl(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,$M,t,void 0,void 0))};function $M(t,i){return t.tag===6?!1:(t=S(t),t===i||t.contains(i)?(i.blur(),!0):!1)}di.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,eT,t,void 0,void 0)};function eT(t,i){return t.tag===6||(t=S(t),i.observe(t)),!1}di.prototype.unobserveUsing=function(t){var i=this._observers;if(i!==null&&i.has(t)){i.delete(t),_(this._fragmentFiber.child,!1,tT,t,void 0,void 0);for(var r=i=0;r<Xi.length;r++){var o=Xi[r];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):Xi[i++]=o}Xi.length=i}};function tT(t,i){return t.tag===6||(t=S(t),i.unobserve(t)),!1}var Xi=[],Mp=!1;function nT(t,i,r){Xi.push({fragmentInstance:t,observer:i,instance:r}),Mp||(Mp=!0,fT(function(){Mp=!1;var o=Xi;Xi=[];for(var u=0;u<o.length;u++){var f=o[u];f.observer.unobserve(f.instance)}}))}di.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,iT,t,void 0,void 0),t};function iT(t,i){if(t.tag===6){t=t.stateNode;var r=t.ownerDocument.createRange();r.selectNodeContents(t),i.push.apply(i,r.getClientRects())}else t=S(t),i.push.apply(i,t.getClientRects());return!1}di.prototype.getRootNode=function(t){var i=y(this._fragmentFiber);return i===null?this:S(i).getRootNode(t)},di.prototype.compareDocumentPosition=function(t){var i=y(this._fragmentFiber);if(i===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var r=[];_(this._fragmentFiber.child,!1,Ep,r,void 0,void 0);var o=S(i);if(r.length===0){if(r=o,b(this._fragmentFiber)){e:{for(i=this._fragmentFiber.return;i!==null;){if(i.tag===4){i=i.stateNode.containerInfo;break e}if(i.tag===3||i.tag===5||i.tag===27)break;i=i.return}i=null}i!=null&&(r=i)}i=this._fragmentFiber;var u=o=r.compareDocumentPosition(t);return r===t?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(r=T(i)[1],r===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=S(r).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}i=S(r[0]),u=S(r[r.length-1]);var f=b(this._fragmentFiber)?i.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=i.compareDocumentPosition(t),A=u.compareDocumentPosition(t),P=v&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=o&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,i=o&&i===t||f&&u===t||P||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&i===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,i&Node.DOCUMENT_POSITION_DISCONNECTED||i&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||aT(i,this._fragmentFiber,r[0],r[r.length-1],t)?i:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function aT(t,i,r,o,u){var f=mn(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(r=!!f)e:{for(;f!==null;){if(f.tag===7&&(f===i||f.alternate===i)){r=!0;break e}f=f.return}r=!1}return r}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;e:{for(f=i,i=y(i);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==i&&f.alternate!==i)){f=!0;break e}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((i=!!f)&&!(i=f===r)&&(i=G(r,f,Z),i===null?i=!1:(_(i,!0,O,f,r),f=x,x=null,i=f!==null)),i):t&Node.DOCUMENT_POSITION_FOLLOWING?((i=!!f)&&!(i=f===o)&&(i=G(o,f,Z),i===null?i=!1:(_(i,!0,U,f,o),f=x,I=x=null,i=f!==null)),i):!1}function Py(t,i){var r=t.ownerDocument.createRange();r.selectNodeContents(t),t=r.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,i?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}di.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var i=[];_(this._fragmentFiber.child,!1,Ep,i,void 0,void 0);var r=t!==!1;if(i.length===0){var o=T(this._fragmentFiber);if(o=r?o[1]||o[0]||y(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=S(o),Py(t,r);return}if(o=S(o),o.nodeType!==9){if(o.nodeType===11){r="host"in o?o.host:null,r!==null&&r.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=r?i.length-1:0;o!==(r?-1:i.length);){var u=i[o];u.tag===6?(u=S(u),Py(u,r)):S(u).scrollIntoView(t),o+=r?-1:1}};function sT(t,i){return t=S(t),zy(t,i),!1}function zy(t,i){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(i)}function By(t,i){var r=i._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var u=r[o];t.addEventListener(u.type,u.attachedListener,vo(u.optionsOrUseCapture))}t.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(f){for(var v=0,A=0;A<Xi.length;A++){var P=Xi[A];(P.fragmentInstance!==i||P.observer!==f||P.instance!==t)&&(Xi[v++]=P)}Xi.length=v,f.observe(t)}),zy(t,i))}function rT(t,i){var r=i._eventListeners;if(r!==null)for(var o=0;o<r.length;o++){var u=r[o];t.removeEventListener(u.type,u.attachedListener,vo(u.optionsOrUseCapture))}t.nodeType!==3&&(r=i._observers,r!==null&&r.forEach(function(f){typeof f.rootMargin=="string"?nT(i,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(i))}function Tp(t){var i=t.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var r=i;switch(i=i.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":Tp(r),Nt(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}t.removeChild(r)}}function oT(t,i,r,o){for(;t.nodeType===1;){var u=r;if(t.nodeName.toLowerCase()!==i.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[$e])switch(i){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(i==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=wi(t.nextSibling),t===null)break}return null}function lT(t,i,r){if(i==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!r||(t=wi(t.nextSibling),t===null))return null;return t}function Fy(t,i){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=wi(t.nextSibling),t===null))return null;return t}function Ap(t){return t.data==="$?"||t.data==="$~"}function wp(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function cT(t,i){var r=t.ownerDocument;if(t.data==="$~")t._reactRetry=i;else if(t.data!=="$?"||r.readyState!=="loading")i();else{var o=function(){i(),r.removeEventListener("DOMContentLoaded",o)};r.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function wi(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return t}var Cp=null;function Hy(t){t=t.nextSibling;for(var i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="/$"||r==="/&"){if(i===0)return wi(t.nextSibling);i--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||i++}t=t.nextSibling}return null}function ky(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(i===0)return t;i--}else r!=="/$"&&r!=="/&"||i++}t=t.previousSibling}return null}function uT(t,i){function r(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",r,!0),(t.focus||HTMLElement.prototype.focus).call(t,i)}finally{t.ownerDocument.removeEventListener("focus",r,!0)}return o}function fT(t){wy(function(){wy(function(i){return t(i)})})}function Vy(t,i,r){switch(i=Wl(r),t){case"html":if(t=i.documentElement,!t)throw Error(s(452));return t;case"head":if(t=i.head,!t)throw Error(s(453));return t;case"body":if(t=i.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Gy(t,i,r){for(var o in r){var u=r[o];r.hasOwnProperty(o)&&u!=null&&Gt(t,i,o,null,HM,u)}r.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===na&&(t.onclick=null),Nt(t)}function Rp(t){for(var i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Nt(t)}var Ci=new Map,jy=new Set;function Yl(t){if(typeof t.getRootNode=="function"){var i=t.getRootNode();if(i.nodeType===9||i.nodeType===11)return i}return t.nodeType===9?t:t.ownerDocument}var La=Le.d;Le.d={f:dT,r:hT,D:pT,C:mT,L:gT,m:_T,X:yT,S:vT,M:xT};function dT(){var t=La.f(),i=Hu();return t||i}function hT(t){var i=ii(t);i!==null&&i.tag===5&&i.type==="form"?qv(i):La.r(t)}var yo=typeof document>"u"?null:document;function Xy(t,i,r){var o=yo;if(o&&typeof i=="string"&&i){var u=xi(i);u='link[rel="'+t+'"][href="'+u+'"]',typeof r=="string"&&(u+='[crossorigin="'+r+'"]'),jy.has(u)||(jy.add(u),t={rel:t,crossOrigin:r,href:i},o.querySelector(u)===null&&(i=o.createElement("link"),Dn(i,"link",t),ht(i),o.head.appendChild(i)))}}function pT(t){La.D(t),Xy("dns-prefetch",t,null)}function mT(t,i){La.C(t,i),Xy("preconnect",t,i)}function gT(t,i,r){La.L(t,i,r);var o=yo;if(o&&t&&i){var u='link[rel="preload"][as="'+xi(i)+'"]';i==="image"&&r&&r.imageSrcSet?(u+='[imagesrcset="'+xi(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(u+='[imagesizes="'+xi(r.imageSizes)+'"]')):u+='[href="'+xi(t)+'"]';var f=u;switch(i){case"style":f=xo(t);break;case"script":f=So(t)}if(!(Ci.has(f)||(t=z({rel:"preload",href:i==="image"&&r&&r.imageSrcSet?void 0:t,as:i},r),Ci.set(f,t),o.querySelector(u)!==null||i==="style"&&o.querySelector(Zl(f))||i==="script"&&o.querySelector(Kl(f))))){var v=o.createElement("link");Dn(v,"link",t),i==="style"&&(v[Zn]=!0,v.onload=v.onerror=function(){ai(v)}),ht(v),o.head.appendChild(v)}}}function _T(t,i){La.m(t,i);var r=yo;if(r&&t){var o=i&&typeof i.as=="string"?i.as:"script",u='link[rel="modulepreload"][as="'+xi(o)+'"][href="'+xi(t)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=So(t)}if(!Ci.has(f)&&(t=z({rel:"modulepreload",href:t},i),Ci.set(f,t),r.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(Kl(f)))return}o=r.createElement("link"),Dn(o,"link",t),ht(o),r.head.appendChild(o)}}}function vT(t,i,r){La.S(t,i,r);var o=yo;if(o&&t){var u=yi(o).hoistableStyles,f=xo(t);i=i||"default";var v=u.get(f);if(!v){var A={loading:0,preload:null};if(v=o.querySelector(Zl(f)))A.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":i},r),(r=Ci.get(f))&&Np(t,r);var P=v=o.createElement("link");ht(P),Dn(P,"link",t),P._p=new Promise(function(ee,le){P.onload=ee,P.onerror=le}),P.addEventListener("load",function(){A.loading|=1}),P.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Wu(v,i,o)}v={type:"stylesheet",instance:v,count:1,state:A},u.set(f,v)}}}function yT(t,i){La.X(t,i);var r=yo;if(r&&t){var o=yi(r).hoistableScripts,u=So(t),f=o.get(u);f||(f=r.querySelector(Kl(u)),f||(t=z({src:t,async:!0},i),(i=Ci.get(u))&&Dp(t,i),f=r.createElement("script"),ht(f),Dn(f,"link",t),r.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function xT(t,i){La.M(t,i);var r=yo;if(r&&t){var o=yi(r).hoistableScripts,u=So(t),f=o.get(u);f||(f=r.querySelector(Kl(u)),f||(t=z({src:t,async:!0,type:"module"},i),(i=Ci.get(u))&&Dp(t,i),f=r.createElement("script"),ht(f),Dn(f,"link",t),r.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function qy(t,i,r,o){var u=(u=L.current)?Yl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(r=xo(r.href),i=yi(u).hoistableStyles,o=i.get(r),o||(o={type:"style",instance:null,count:0,state:null},i.set(r,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){t=xo(r.href);var f=yi(u).hoistableStyles,v=f.get(t);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,v),(f=u.querySelector(Zl(t)))?f._p||(v.instance=f,v.state.loading=5):(f=Ci.get(t),f||(f={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},Ci.set(t,f)),ST(u,t,f,v.state))),i&&o===null)throw Error(s(528,""));return v}if(i&&o!==null)throw Error(s(529,""));return null;case"script":return i=r.async,r=r.src,typeof r=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(r=So(r),i=yi(u).hoistableScripts,o=i.get(r),o||(o={type:"script",instance:null,count:0,state:null},i.set(r,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function xo(t){return'href="'+xi(t)+'"'}function Zl(t){return'link[rel="stylesheet"]['+t+"]"}function Wy(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function ST(t,i,r,o){if(i=t.querySelector('link[rel="preload"][as="style"]['+i+"]")){if(i[Zn]!==!0){o.loading=1;return}}else i=t.createElement("link"),i[Zn]=!0,i.onload=i.onerror=ai.bind(null,i),Dn(i,"link",r),ht(i),t.head.appendChild(i);o.preload=i,i.addEventListener("load",function(){return o.loading|=1}),i.addEventListener("error",function(){return o.loading|=2})}function So(t){return'[src="'+xi(t)+'"]'}function Kl(t){return"script[async]"+t}function Yy(t,i,r){if(i.count++,i.instance===null)switch(i.type){case"style":var o=t.querySelector('style[data-href~="'+xi(r.href)+'"]');if(o)return i.instance=o,ht(o),o;var u=z({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),ht(o),Dn(o,"style",u),Wu(o,r.precedence,t),i.instance=o;case"stylesheet":u=xo(r.href);var f=t.querySelector(Zl(u));if(f)return i.state.loading|=4,i.instance=f,ht(f),f;o=Wy(r),(u=Ci.get(u))&&Np(o,u),f=(t.ownerDocument||t).createElement("link"),ht(f);var v=f;return v._p=new Promise(function(A,P){v.onload=A,v.onerror=P}),Dn(f,"link",o),i.state.loading|=4,Wu(f,r.precedence,t),i.instance=f;case"script":return f=So(r.src),(u=t.querySelector(Kl(f)))?(i.instance=u,ht(u),u):(o=r,(u=Ci.get(f))&&(o=z({},r),Dp(o,u)),t=t.ownerDocument||t,u=t.createElement("script"),ht(u),Dn(u,"link",o),t.head.appendChild(u),i.instance=u);case"void":return null;default:throw Error(s(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(o=i.instance,i.state.loading|=4,Wu(o,r.precedence,t));return i.instance}function Wu(t,i,r){for(var o=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,v=0;v<o.length;v++){var A=o[v];if(A.dataset.precedence===i)f=A;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(i=r.nodeType===9?r.head:r,i.insertBefore(t,i.firstChild))}function Np(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.title==null&&(t.title=i.title)}function Dp(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.integrity==null&&(t.integrity=i.integrity)}var Yu=null;function Zy(t,i,r){if(Yu===null){var o=new Map,u=Yu=new Map;u.set(r,o)}else u=Yu,o=u.get(r),o||(o=new Map,u.set(r,o));if(o.has(t))return o;for(o.set(t,null),r=r.getElementsByTagName(t),u=0;u<r.length;u++){var f=r[u];if(!(f[$e]||f[tt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(i)||"";v=t+v;var A=o.get(v);A?A.push(f):o.set(v,[f])}}return o}function Up(t,i,r){t=t.ownerDocument||t,t.head.insertBefore(r,i==="title"?t.querySelector("head > title"):null)}function bT(t,i,r){if(r===1||i.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return t=i.disabled,typeof i.precedence=="string"&&t==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function Ky(t,i){return t==="img"&&i.src!=null&&i.src!==""&&i.onLoad==null&&i.loading!=="lazy"}function Qy(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Jy(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function $y(t,i){typeof i.decode=="function"&&(t.imgCount++,i.complete||(t.imgBytes+=Jy(i),t.suspenseyImages.push(i)),t=TT.bind(t),i.decode().then(t,t))}function ET(t,i,r,o){if(r.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var u=xo(o.href),f=i.querySelector(Zl(u));if(f){i=f._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(t.count++,t=Ql.bind(t),i.then(t,t)),r.state.loading|=4,r.instance=f,ht(f);return}f=i.ownerDocument||i,o=Wy(o),(u=Ci.get(u))&&Np(o,u),f=f.createElement("link"),ht(f);var v=f;v._p=new Promise(function(A,P){v.onload=A,v.onerror=P}),Dn(f,"link",o),r.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(r,i),(i=r.state.preload)&&(r.state.loading&3)===0&&(t.count++,r=Ql.bind(t),i.addEventListener("load",r),i.addEventListener("error",r))}}var Zu=0;function MT(t,i){return t.stylesheets&&t.count===0&&Qu(t,t.stylesheets),0<t.count||0<t.imgCount?function(r){var o=setTimeout(function(){if(t.stylesheets&&Qu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+i);0<t.imgBytes&&Zu===0&&(Zu=62500*VM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Qu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Zu?50:800)+i);return t.unsuspend=r,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function ex(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Qu(t,t.stylesheets);else if(t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}}}function Ql(){this.count--,ex(this)}function TT(){this.imgCount--,ex(this)}var Ku=null;function Qu(t,i){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Ku=new Map,i.forEach(AT,t),Ku=null,Ql.call(t))}function AT(t,i){if(!(i.state.loading&4)){var r=Ku.get(t);if(r)var o=r.get(null);else{r=new Map,Ku.set(t,r);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var v=u[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(r.set(v.dataset.precedence,v),o=v)}o&&r.set(null,o)}u=i.instance,v=u.getAttribute("data-precedence"),f=r.get(v)||o,f===o&&r.set(null,u),r.set(v,u),this.count++,o=Ql.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),i.state.loading|=4}}var bo={$$typeof:pe,Provider:null,Consumer:null,_currentValue:Et,_currentValue2:Et,_threadCount:0};function wT(t,i,r,o,u,f,v,A,P){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ae(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ae(0),this.hiddenUpdates=Ae(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function tx(t,i,r,o,u,f,v,A,P,ee,le,ve){return t=new wT(t,i,r,v,P,ee,le,ve,A),i=1,f===!0&&(i|=24),f=Kn(3,null,null,i),t.current=f,f.stateNode=t,i=Wd(),i.refCount++,t.pooledCache=i,i.refCount++,f.memoizedState={element:o,isDehydrated:r,cache:i},Qd(f),t}function nx(t){return t?(t=Wr,t):Wr}function ix(t,i,r,o,u,f){u=nx(u),o.context===null?o.context=u:o.pendingContext=u,o=us(i),o.payload={element:r},f=f===void 0?null:f,f!==null&&(o.callback=f),r=fs(t,o,i),r!==null&&(ei(r,t,i),Cl(r,t,i))}function ax(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var r=t.retryLane;t.retryLane=r!==0&&r<i?r:i}}function Lp(t,i){ax(t,i),(t=t.alternate)&&ax(t,i)}function sx(t){if(t.tag===13||t.tag===31){var i=$s(t,67108864);i!==null&&ei(i,t,67108864),Lp(t,67108864)}}function rx(t){if(t.tag===13||t.tag===31){var i=fi();i=Me(i);var r=$s(t,i);r!==null&&ei(r,t,i),Lp(t,i)}}var Eo=!0;function CT(t,i,r,o){var u=Ce.T;Ce.T=null;var f=Le.p;try{Le.p=2,Op(t,i,r,o)}finally{Le.p=f,Ce.T=u}}function RT(t,i,r,o){var u=Ce.T;Ce.T=null;var f=Le.p;try{Le.p=8,Op(t,i,r,o)}finally{Le.p=f,Ce.T=u}}function Op(t,i,r,o){if(Eo){var u=Ip(o);if(u===null)mp(t,i,o,Ju,r),lx(t,o);else if(DT(u,t,i,r,o))o.stopPropagation();else if(lx(t,o),i&4&&-1<NT.indexOf(t)){for(;u!==null;){var f=ii(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=vi(f.pendingLanes);if(v!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;v;){var P=1<<31-pn(v);A.entanglements[1]|=P,v&=~P}da(f),(Bt&6)===0&&(zu=j()+500,jl(0))}}break;case 31:case 13:A=$s(f,2),A!==null&&ei(A,f,2),Hu(),Lp(f,2)}if(f=Ip(o),f===null&&mp(t,i,o,Ju,r),f===u)break;u=f}u!==null&&o.stopPropagation()}else mp(t,i,o,null,r)}}function Ip(t){return t=xd(t),Pp(t)}var Ju=null;function Pp(t){if(Ju=null,t=mn(t),t!==null){var i=c(t);if(i===null)t=null;else{var r=i.tag;if(r===13){if(t=d(i),t!==null)return t;t=null}else if(r===31){if(t=h(i),t!==null)return t;t=null}else if(r===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null)}}return Ju=t,null}function ox(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ce()){case te:return 2;case he:return 8;case ye:case Oe:return 32;case Je:return 268435456;default:return 32}default:return 32}}var zp=!1,Es=null,Ms=null,Ts=null,Jl=new Map,$l=new Map,As=[],NT="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function lx(t,i){switch(t){case"focusin":case"focusout":Es=null;break;case"dragenter":case"dragleave":Ms=null;break;case"mouseover":case"mouseout":Ts=null;break;case"pointerover":case"pointerout":Jl.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":$l.delete(i.pointerId)}}function ec(t,i,r,o,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:i,domEventName:r,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},i!==null&&(i=ii(i),i!==null&&sx(i)),t):(t.eventSystemFlags|=o,i=t.targetContainers,u!==null&&i.indexOf(u)===-1&&i.push(u),t)}function DT(t,i,r,o,u){switch(i){case"focusin":return Es=ec(Es,t,i,r,o,u),!0;case"dragenter":return Ms=ec(Ms,t,i,r,o,u),!0;case"mouseover":return Ts=ec(Ts,t,i,r,o,u),!0;case"pointerover":var f=u.pointerId;return Jl.set(f,ec(Jl.get(f)||null,t,i,r,o,u)),!0;case"gotpointercapture":return f=u.pointerId,$l.set(f,ec($l.get(f)||null,t,i,r,o,u)),!0}return!1}function cx(t){var i=mn(t.target);if(i!==null){var r=c(i);if(r!==null){if(i=r.tag,i===13){if(i=d(r),i!==null){t.blockedOn=i,Xe(t.priority,function(){rx(r)});return}}else if(i===31){if(i=h(r),i!==null){t.blockedOn=i,Xe(t.priority,function(){rx(r)});return}}else if(i===3&&r.stateNode.current.memoizedState.isDehydrated){t.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}t.blockedOn=null}function $u(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var r=Ip(t.nativeEvent);if(r===null){r=t.nativeEvent;var o=new r.constructor(r.type,r);yd=o,r.target.dispatchEvent(o),yd=null}else return i=ii(r),i!==null&&sx(i),t.blockedOn=r,!1;i.shift()}return!0}function ux(t,i,r){$u(t)&&r.delete(i)}function UT(){zp=!1,Es!==null&&$u(Es)&&(Es=null),Ms!==null&&$u(Ms)&&(Ms=null),Ts!==null&&$u(Ts)&&(Ts=null),Jl.forEach(ux),$l.forEach(ux)}function ef(t,i){t.blockedOn===i&&(t.blockedOn=null,zp||(zp=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,UT)))}var tf=null;function fx(t){tf!==t&&(tf=t,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){tf===t&&(tf=null);for(var i=0;i<t.length;i+=3){var r=t[i],o=t[i+1],u=t[i+2];if(typeof o!="function"){if(Pp(o||r)===null)continue;break}var f=ii(r);f!==null&&(t.splice(i,3),i-=3,vh(f,{pending:!0,data:u,method:r.method,action:o},o,u))}}))}function Mo(t){function i(P){return ef(P,t)}Es!==null&&ef(Es,t),Ms!==null&&ef(Ms,t),Ts!==null&&ef(Ts,t),Jl.forEach(i),$l.forEach(i);for(var r=0;r<As.length;r++){var o=As[r];o.blockedOn===t&&(o.blockedOn=null)}for(;0<As.length&&(r=As[0],r.blockedOn===null);)cx(r),r.blockedOn===null&&As.shift();if(r=(t.ownerDocument||t).$$reactFormReplay,r!=null)for(o=0;o<r.length;o+=3){var u=r[o],f=r[o+1],v=u[Ve]||null;if(typeof f=="function")v||fx(r);else if(v){var A=null;if(f&&f.hasAttribute("formAction")){if(u=f,v=f[Ve]||null)A=v.formAction;else if(Pp(u)!==null)continue}else A=v.action;typeof A=="function"?r[o+1]=A:(r.splice(o,3),o-=3),fx(r)}}}function dx(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function i(){u!==null&&(u(),u=null),o||setTimeout(r,20)}function r(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(r,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),u!==null&&(u(),u=null)}}}function Bp(t){this._internalRoot=t}nf.prototype.render=Bp.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(s(409));var r=i.current,o=fi();ix(r,o,t,i,null,null)},nf.prototype.unmount=Bp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;ix(t.current,2,null,t,null,null),Hu(),i[St]=null}};function nf(t){this._internalRoot=t}nf.prototype.unstable_scheduleHydration=function(t){if(t){var i=Ye();t={blockedOn:null,target:t,priority:i};for(var r=0;r<As.length&&i!==0&&i<As[r].priority;r++);As.splice(r,0,t),r===0&&cx(t)}};var hx=e.version;if(hx!=="19.3.1")throw Error(s(527,hx,"19.3.1"));Le.findDOMNode=function(t){var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(i),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var LT={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ce,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var af=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!af.isDisabled&&af.supportsFiber)try{gt=af.inject(LT),It=af}catch{}}return nc.createRoot=function(t,i){if(!l(t))throw Error(s(299));var r=!1,o="",u=n0,f=i0,v=a0;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(o=i.identifierPrefix),i.onUncaughtError!==void 0&&(u=i.onUncaughtError),i.onCaughtError!==void 0&&(f=i.onCaughtError),i.onRecoverableError!==void 0&&(v=i.onRecoverableError)),i=tx(t,1,!1,null,null,r,o,null,u,f,v,dx),t[St]=i.current,pp(t),new Bp(i)},nc.hydrateRoot=function(t,i,r){if(!l(t))throw Error(s(299));var o=!1,u="",f=n0,v=i0,A=a0,P=null;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onUncaughtError!==void 0&&(f=r.onUncaughtError),r.onCaughtError!==void 0&&(v=r.onCaughtError),r.onRecoverableError!==void 0&&(A=r.onRecoverableError),r.formState!==void 0&&(P=r.formState)),i=tx(t,1,!0,i,r??null,o,u,P,f,v,A,dx),i.context=nx(null),r=i.current,o=fi(),o=Me(o),u=us(o),u.callback=null,fs(r,u,o),r=o,i.current.lanes=r,M(i,r),da(i),t[St]=i.current,pp(t),new nf(i)},nc.version="19.3.1",nc}var Ex;function jT(){if(Ex)return kp.exports;Ex=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),kp.exports=GT(),kp.exports}var XT=jT();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qT=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),xb=(...a)=>a.filter((e,n,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var WT={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YT=Re.forwardRef(({color:a="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:d,...h},p)=>Re.createElement("svg",{ref:p,...WT,width:e,height:e,stroke:a,strokeWidth:s?Number(n)*24/Number(e):n,className:xb("lucide",l),...h},[...d.map(([m,g])=>Re.createElement(m,g)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bn=(a,e)=>{const n=Re.forwardRef(({className:s,...l},c)=>Re.createElement(YT,{ref:c,iconNode:e,className:xb(`lucide-${qT(a)}`,s),...l}));return n.displayName=`${a}`,n};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZT=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],KT=bn("ArrowUp",ZT);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QT=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Sb=bn("BookOpen",QT);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JT=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],bb=bn("Check",JT);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $T=[["path",{d:"M12 13v8",key:"1l5pq0"}],["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"m8 17 4-4 4 4",key:"1quai1"}]],eA=bn("CloudUpload",$T);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tA=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Um=bn("Compass",tA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nA=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],iA=bn("Copy",nA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aA=[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]],sA=bn("List",aA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rA=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],oA=bn("MapPin",rA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lA=[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]],cA=bn("Maximize2",lA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uA=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],Lg=bn("MessageCircle",uA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fA=[["path",{d:"M5 12h14",key:"1ays0h"}]],dA=bn("Minus",fA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hA=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Og=bn("Plus",hA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pA=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],mA=bn("Search",pA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gA=[["path",{d:"M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5",key:"1uzm8b"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],ad=bn("SquareCheckBig",gA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _A=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],vA=bn("Square",_A);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yA=[["path",{d:"M7 10v12",key:"1qc93n"}],["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",key:"emmmcr"}]],xA=bn("ThumbsUp",yA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SA=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],bA=bn("Trash2",SA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EA=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],Mx=bn("User",EA);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MA=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],sd=bn("X",MA),TA=[{id:"map",label:"Map",icon:Um},{id:"ask",label:"Ask",icon:Lg},{id:"quiz",label:"Quiz",icon:ad},{id:"library",label:"Library",icon:Sb}];function AA({activeTab:a,onSelectTab:e,user:n,onOpenAuth:s}){const l=((n==null?void 0:n.displayName)||(n==null?void 0:n.email)||"S").charAt(0).toUpperCase();return E.jsxs("aside",{"aria-label":"Primary Navigation",className:"anim-rail-in fixed bottom-0 inset-x-0 z-30 h-[68px] bg-[#1f2024] border-t border-[#2f3137] flex items-center justify-around px-2 min-[820px]:static min-[820px]:h-full min-[820px]:w-[76px] min-[820px]:flex-col min-[820px]:justify-between min-[820px]:border-t-0 min-[820px]:border-r min-[820px]:py-5 min-[820px]:px-2 shrink-0",children:[E.jsx("div",{className:"hidden min-[820px]:flex flex-col items-center gap-1",children:E.jsx("div",{"aria-hidden":"true",className:"w-10 h-10 rounded-full bg-[#d6b88d] text-[#161719] flex items-center justify-center font-heading italic font-semibold text-[20px] shadow-warm transition-transform duration-300 hover:scale-105",children:"s"})}),E.jsxs("nav",{role:"tablist","aria-label":"StudyBuddy views",className:"flex items-center justify-around w-full min-[820px]:flex-col min-[820px]:gap-2",children:[TA.map(c=>{const d=c.icon,h=a===c.id;return E.jsxs("button",{type:"button",role:"tab","aria-selected":h,"aria-label":c.label,onClick:()=>e(c.id),style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-[16px] flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-all duration-300 active:scale-95 cursor-pointer ${h?"bg-[#2e2820] text-[#d6b88d] ring-1 ring-[#d6b88d]/35":"text-[#bdb4a4] hover:bg-[#282a30] hover:text-[#f2ece1]"}`,children:[E.jsx(d,{className:"w-[19px] h-[19px]",strokeWidth:h?2.2:1.8}),E.jsx("span",{children:c.label})]},c.id)}),E.jsx("button",{type:"button",onClick:s,"aria-label":n?`Account: ${n.email||n.displayName}`:"Sign in or register",className:"min-[820px]:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full cursor-pointer active:scale-95 transition-transform",children:n!=null&&n.photoURL?E.jsx("img",{src:n.photoURL,alt:"",referrerPolicy:"no-referrer",className:"w-8 h-8 rounded-full object-cover border border-[#2f3137]"}):E.jsx("span",{className:`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold ${n?"bg-[#d6b88d] text-[#161719]":"bg-[#111214] text-[#bdb4a4] border border-[#2f3137]"}`,children:n?l:E.jsx(Mx,{className:"w-4 h-4"})})})]}),E.jsx("div",{className:"hidden min-[820px]:flex flex-col items-center",children:E.jsx("button",{type:"button",onClick:s,"aria-label":n?`Account: ${n.email||n.displayName}`:"Sign in or register",title:n?`${n.displayName||n.email} (click to manage)`:"Sign in / Register",className:"min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer",children:n!=null&&n.photoURL?E.jsx("img",{src:n.photoURL,alt:"",referrerPolicy:"no-referrer",className:"w-10 h-10 rounded-full object-cover border border-[#d6b88d]/45 shadow-warm"}):E.jsx("span",{className:`w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-semibold border transition-colors ${n?"bg-[#d6b88d] text-[#161719] border-[#d6b88d]":"bg-[#111214] text-[#bdb4a4] border-[#2f3137] hover:border-[#d6b88d]"}`,children:n?l:E.jsx(Mx,{className:"w-4 h-4"})})})})]})}const Tx={map:{title:"Knowledge Map",subtitle:"Explore connected concepts from your uploaded study notes"},ask:{title:"Study Tutor",subtitle:"RAG-powered answers grounded in your notes with inline citations"},quiz:{title:"Practice Quiz",subtitle:"Targeted 5-question checks prioritizing your weakest topics"},library:{title:"Notes Library",subtitle:"Upload PDFs, Markdown, or text files and track study progress"}};function wA({activeTab:a,searchQuery:e,onSearchChange:n,onOpenUpload:s}){const l=Re.useRef(null),c=Tx[a]||Tx.map;return Re.useEffect(()=>{const d=h=>{var p;(h.metaKey||h.ctrlKey)&&h.key.toLowerCase()==="k"&&(h.preventDefault(),(p=l.current)==null||p.focus())};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[]),E.jsxs("header",{className:"anim-rise shrink-0 bg-[#1f2024] border-b border-[#2f3137] px-4 py-3 min-[820px]:px-7 min-[820px]:py-3.5 flex items-center justify-between gap-4",style:{"--stagger":"60ms"},children:[E.jsxs("div",{className:"anim-title min-w-0",children:[E.jsx("h1",{className:"font-heading text-[21px] min-[820px]:text-[24px] font-semibold tracking-tight text-[#f2ece1] leading-tight truncate",children:c.title}),E.jsx("p",{className:"text-[12.5px] text-[#bdb4a4] truncate hidden sm:block",children:c.subtitle})]},a),E.jsxs("div",{className:"flex items-center gap-2.5 shrink-0",children:[E.jsxs("div",{className:"hidden min-[820px]:flex items-center gap-2 bg-[#111214] border border-[#2f3137] rounded-full px-3.5 min-h-[44px] w-[260px] lg:w-[300px] focus-within:border-[#d6b88d] transition-colors",children:[E.jsx(mA,{className:"w-4 h-4 text-[#878073] shrink-0","aria-hidden":"true"}),E.jsx("input",{ref:l,type:"search",value:e,onChange:d=>n(d.target.value),placeholder:"Search concepts or notes...","aria-label":"Search concepts or notes",className:"w-full bg-transparent text-[13.5px] text-[#f2ece1] placeholder-[#878073] focus:outline-none"}),e?E.jsx("button",{type:"button",onClick:()=>n(""),"aria-label":"Clear search",className:"text-[#878073] hover:text-[#f2ece1] p-1 cursor-pointer",children:E.jsx(sd,{className:"w-3.5 h-3.5"})}):E.jsx("kbd",{className:"text-[11px] font-medium text-[#bdb4a4] bg-[#1f2024] border border-[#2f3137] rounded-full px-2 py-0.5 shrink-0",children:"⌘K"})]}),E.jsxs("button",{type:"button",onClick:s,style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:"min-h-[44px] px-4 py-2 rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold flex items-center gap-1.5 shadow-warm hover:bg-[#e3c9a2] hover:-translate-y-[1px] active:scale-[0.97] transition-all duration-250 cursor-pointer",children:[E.jsx(Og,{className:"w-4 h-4","aria-hidden":"true"}),E.jsx("span",{children:"Upload notes"})]})]})]})}function CA({activeTab:a,onSelectTab:e,searchQuery:n,onSearchChange:s,onOpenUpload:l,user:c,onOpenAuth:d,children:h}){return E.jsxs("div",{className:"h-screen w-screen overflow-hidden bg-[#161719] text-[#f2ece1] flex flex-col min-[820px]:flex-row",children:[E.jsx(AA,{activeTab:a,onSelectTab:e,user:c,onOpenAuth:d}),E.jsxs("div",{className:"flex-1 min-w-0 flex flex-col pb-[68px] min-[820px]:pb-0 overflow-hidden",children:[E.jsx(wA,{activeTab:a,searchQuery:n,onSearchChange:s,onOpenUpload:l}),E.jsx("main",{className:"flex-1 min-h-0 relative flex flex-col overflow-hidden",children:h})]})]})}function RA({isOpen:a,user:e,authEnabled:n,onClose:s,onGoogleSignIn:l,onEmailAuth:c,onSignOut:d}){const[h,p]=Re.useState("login"),[m,g]=Re.useState(""),[_,y]=Re.useState(""),[b,T]=Re.useState(""),[w,S]=Re.useState(!1),[x,I]=Re.useState("");if(Re.useEffect(()=>{if(!a)return;I("");const Z=G=>{G.key==="Escape"&&s()};return window.addEventListener("keydown",Z),()=>window.removeEventListener("keydown",Z)},[a,s]),!a)return null;const O=async Z=>{Z.preventDefault(),I(""),S(!0);try{await c({mode:h,name:m.trim(),email:_.trim(),password:b}),s()}catch(G){I(G.message||"Authentication failed.")}finally{S(!1)}},U=async()=>{I(""),S(!0);try{await l(),s()}catch(Z){I(Z.message||"Google sign-in failed.")}finally{S(!1)}};return E.jsx("div",{role:"dialog","aria-modal":"true","aria-labelledby":"authModalHeading",onClick:Z=>{Z.target===Z.currentTarget&&s()},className:"anim-backdrop fixed inset-0 z-50 bg-[#0b0c0d]/70 backdrop-blur-md flex items-center justify-center p-4",children:E.jsxs("div",{className:"anim-modal w-full max-w-[390px] bg-[#1f2024] border border-[#2f3137] rounded-[28px] shadow-warm-lg p-6",children:[E.jsxs("div",{className:"flex items-start justify-between gap-3 mb-4",children:[E.jsxs("div",{children:[E.jsx("h2",{id:"authModalHeading",className:"font-heading text-[22px] font-semibold text-[#f2ece1]",children:e?"Your account":"Welcome to StudyBuddy"}),E.jsx("p",{className:"text-[13px] text-[#bdb4a4] mt-0.5",children:e?"Your notes and quizzes sync privately to Firebase.":"Sign in to sync your 3D map, notes, and quiz mastery."})]}),E.jsx("button",{type:"button",onClick:s,"aria-label":"Close sign in dialog",className:"min-h-[44px] min-w-[44px] -mt-2 -mr-2 rounded-full flex items-center justify-center text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1] active:scale-[0.94] transition-all duration-200 cursor-pointer",children:E.jsx(sd,{className:"w-4 h-4"})})]}),e?E.jsxs("div",{className:"space-y-4",children:[E.jsxs("div",{className:"rounded-[16px] bg-[#111214] border border-[#2f3137] p-4 flex items-center gap-3",children:[e.photoURL?E.jsx("img",{src:e.photoURL,alt:"",referrerPolicy:"no-referrer",className:"w-11 h-11 rounded-full object-cover border border-[#2f3137]"}):E.jsx("span",{className:"w-11 h-11 rounded-full bg-[#d6b88d] text-[#161719] flex items-center justify-center font-semibold",children:(e.displayName||e.email||"S").charAt(0).toUpperCase()}),E.jsxs("div",{className:"min-w-0",children:[E.jsx("div",{className:"text-[14px] font-semibold text-[#f2ece1] truncate",children:e.displayName||"Learner"}),E.jsx("div",{className:"text-[12.5px] text-[#bdb4a4] truncate",children:e.email})]})]}),E.jsx("button",{type:"button",onClick:async()=>{await d(),s()},className:"w-full min-h-[44px] rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e5cba4] active:scale-[0.98] transition-all duration-200 cursor-pointer",children:"Sign out"})]}):n?E.jsxs("div",{className:"space-y-4",children:[E.jsxs("div",{role:"tablist",className:"grid grid-cols-2 p-1 rounded-full bg-[#111214] border border-[#2f3137]",children:[E.jsx("button",{type:"button",role:"tab","aria-selected":h==="login",onClick:()=>{p("login"),I("")},className:`min-h-[38px] rounded-full text-[13px] font-medium transition-colors cursor-pointer ${h==="login"?"bg-[#27292f] text-[#f2ece1] shadow-warm":"text-[#878073] hover:text-[#f2ece1]"}`,children:"Sign in"}),E.jsx("button",{type:"button",role:"tab","aria-selected":h==="register",onClick:()=>{p("register"),I("")},className:`min-h-[38px] rounded-full text-[13px] font-medium transition-colors cursor-pointer ${h==="register"?"bg-[#27292f] text-[#f2ece1] shadow-warm":"text-[#878073] hover:text-[#f2ece1]"}`,children:"Register"})]}),E.jsxs("button",{type:"button",disabled:w,onClick:U,className:"w-full min-h-[44px] px-4 rounded-full bg-[#161719] border border-[#2f3137] hover:border-[#d6b88d] text-[13.5px] font-medium text-[#f2ece1] flex items-center justify-center gap-2.5 shadow-warm active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-60",children:[E.jsxs("svg",{viewBox:"0 0 24 24",width:"18",height:"18","aria-hidden":"true",children:[E.jsx("path",{fill:"#EA4335",d:"M12 10.2v3.9h5.4c-.2 1.3-1.5 3.8-5.4 3.8-3.3 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"}),E.jsx("path",{fill:"#34A853",d:"M3.6 7.4l3.2 2.3C7.7 7.6 9.7 6 12 6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 8.3 2.5 5.1 4.6 3.6 7.4z"}),E.jsx("path",{fill:"#FBBC05",d:"M12 21.5c2.5 0 4.7-.8 6.3-2.3l-2.9-2.4c-.8.6-1.9 1-3.4 1-3.8 0-5.1-2.5-5.4-3.8l-3.2 2.5c1.5 3 4.7 5 8.6 5z"}),E.jsx("path",{fill:"#4285F4",d:"M21.1 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.4c-.3 1.4-1.1 2.5-2.1 3.1l2.9 2.4c1.7-1.6 2.9-4.1 2.9-7.8z"})]}),E.jsx("span",{children:"Continue with Google"})]}),E.jsxs("div",{className:"flex items-center gap-3 text-[12px] text-[#878073]",children:[E.jsx("span",{className:"h-px flex-1 bg-[#2f3137]"}),E.jsx("span",{children:"or use email"}),E.jsx("span",{className:"h-px flex-1 bg-[#2f3137]"})]}),E.jsxs("form",{onSubmit:O,className:"space-y-3",children:[h==="register"&&E.jsxs("label",{className:"block space-y-1",children:[E.jsx("span",{className:"text-[12.5px] font-medium text-[#bdb4a4]",children:"Name"}),E.jsx("input",{type:"text",value:m,onChange:Z=>g(Z.target.value),placeholder:"Alex Rivera",className:"w-full min-h-[44px] px-3.5 rounded-[14px] bg-[#111214] border border-[#2f3137] text-[14px] text-[#f2ece1] placeholder-[#878073] focus:bg-[#161719] focus:border-[#d6b88d] focus:outline-none"})]}),E.jsxs("label",{className:"block space-y-1",children:[E.jsx("span",{className:"text-[12.5px] font-medium text-[#bdb4a4]",children:"Email"}),E.jsx("input",{type:"email",required:!0,value:_,onChange:Z=>y(Z.target.value),placeholder:"you@example.com",className:"w-full min-h-[44px] px-3.5 rounded-[14px] bg-[#111214] border border-[#2f3137] text-[14px] text-[#f2ece1] placeholder-[#878073] focus:bg-[#161719] focus:border-[#d6b88d] focus:outline-none"})]}),E.jsxs("label",{className:"block space-y-1",children:[E.jsx("span",{className:"text-[12.5px] font-medium text-[#bdb4a4]",children:"Password"}),E.jsx("input",{type:"password",required:!0,minLength:6,value:b,onChange:Z=>T(Z.target.value),placeholder:"At least 6 characters",className:"w-full min-h-[44px] px-3.5 rounded-[14px] bg-[#111214] border border-[#2f3137] text-[14px] text-[#f2ece1] placeholder-[#878073] focus:bg-[#161719] focus:border-[#d6b88d] focus:outline-none"})]}),x&&E.jsx("div",{role:"alert",className:"rounded-[12px] bg-[#301f1b] border border-[#d47459]/40 px-3 py-2 text-[12.5px] text-[#d47459]",children:x}),E.jsx("button",{type:"submit",disabled:w,className:"w-full min-h-[44px] rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e5cba4] active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-60",children:w?"Please wait...":h==="register"?"Create account":"Sign in"})]}),E.jsx("button",{type:"button",onClick:s,className:"w-full min-h-[44px] rounded-full text-[13px] font-medium text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1] transition-colors cursor-pointer",children:"Not now"})]}):E.jsxs("div",{className:"space-y-4",children:[E.jsx("p",{className:"text-[13.5px] text-[#bdb4a4]",children:"Firebase Authentication is disabled in this local environment."}),E.jsx("button",{type:"button",onClick:s,className:"w-full min-h-[44px] rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e5cba4] cursor-pointer",children:"Continue locally"})]})]})})}function NA({number:a,citation:e,onOpenSource:n}){return E.jsx("button",{type:"button",onClick:()=>n==null?void 0:n(e),title:e?`Open ${e.source_file} (p.${e.page??1}) in Library`:`Source ${a}`,"aria-label":`Open source ${a} in Library`,className:"inline-flex items-center justify-center w-[22px] h-[22px] mx-0.5 align-baseline rounded-full bg-[#2e2820] border border-[#d6b88d]/30 text-[#d6b88d] text-[11px] font-semibold hover:bg-[#d6b88d] hover:text-[#161719] active:scale-[0.92] transition-all duration-200 cursor-pointer",children:a})}function DA(a,e,n){const s=(a||"").replace(/\r\n/g,`
`).split(`
`);return s.map((l,c)=>{const d=[],h=/(\*\*[^*]+\*\*|`[^`]+`|\[\d+\])/g;let p=0,m;for(;(m=h.exec(l))!==null;){m.index>p&&d.push(l.slice(p,m.index));const g=m[0];if(g.startsWith("**")&&g.endsWith("**"))d.push(E.jsx("strong",{className:"font-semibold text-[#f2ece1]",children:g.slice(2,-2)},`${c}-${m.index}`));else if(g.startsWith("`")&&g.endsWith("`"))d.push(E.jsx("code",{className:"px-1.5 py-0.5 rounded bg-[#111214] border border-[#2f3137] text-[#d6b88d] text-[13.5px] font-mono",children:g.slice(1,-1)},`${c}-${m.index}`));else if(/^\[\d+\]$/.test(g)){const _=Number(g.slice(1,-1)),y=e==null?void 0:e[_-1];y?d.push(E.jsx(NA,{number:_,citation:y,onOpenSource:n},`${c}-${m.index}`)):d.push(g)}p=h.lastIndex}return p<l.length&&d.push(l.slice(p)),E.jsxs(Ug.Fragment,{children:[d,c<s.length-1&&E.jsx("br",{})]},c)})}function UA({answer:a,citations:e=[],isPending:n=!1,isStreaming:s=!1,onOpenSource:l,onShowOnMap:c,onQuizCluster:d,onCopySuccess:h}){const[p,m]=Re.useState(!1),[g,_]=Re.useState(!1),y=e[0],b=async()=>{try{await navigator.clipboard.writeText(a||""),m(!0),h==null||h("Answer copied"),setTimeout(()=>m(!1),1500)}catch{}};return E.jsxs("div",{className:"group flex items-start gap-3.5 anim-rise",children:[E.jsx("div",{"aria-hidden":"true",className:"w-7 h-7 mt-1 rounded-full bg-[#d6b88d] text-[#161719] font-semibold flex items-center justify-center font-heading italic text-[14px] shrink-0 shadow-warm",children:"s"}),E.jsxs("div",{className:"flex-1 min-w-0",children:[n?E.jsxs("div",{"aria-label":"Thinking",className:"flex items-center gap-1.5 py-2.5",children:[E.jsx("span",{className:"anim-dot w-2 h-2 rounded-full bg-[#d6b88d]"}),E.jsx("span",{className:"anim-dot w-2 h-2 rounded-full bg-[#d6b88d]",style:{animationDelay:"140ms"}}),E.jsx("span",{className:"anim-dot w-2 h-2 rounded-full bg-[#d6b88d]",style:{animationDelay:"280ms"}})]}):E.jsxs("div",{className:"text-[15.5px] leading-[1.72] text-[#f2ece1] break-words",children:[DA(a,e,l),s&&E.jsx("span",{"aria-hidden":"true",className:"anim-caret inline-block w-[2px] h-[18px] bg-[#d6b88d] align-middle ml-1"})]}),!n&&e.length>0&&E.jsx("div",{className:"flex flex-wrap items-center gap-1.5 mt-3",children:e.map((T,w)=>E.jsxs("button",{type:"button",onClick:()=>l==null?void 0:l(T),className:"min-h-[34px] pl-1.5 pr-3 py-1 rounded-full bg-[#1f2024] border border-[#2f3137] hover:border-[#d6b88d] text-[12px] text-[#bdb4a4] hover:text-[#f2ece1] hover:-translate-y-0.5 active:scale-[0.97] flex items-center gap-1.5 transition-all duration-200 cursor-pointer",children:[E.jsx("span",{className:"w-5 h-5 rounded-full bg-[#2e2820] text-[#d6b88d] text-[11px] font-semibold flex items-center justify-center",children:w+1}),E.jsx("span",{className:"truncate max-w-[180px] font-medium",children:T.source_file})]},T.chunk_id||w))}),!n&&!s&&a&&E.jsxs("div",{className:"mt-2.5 flex flex-wrap items-center justify-between gap-2",children:[E.jsxs("div",{className:"flex items-center gap-1 opacity-100 min-[820px]:opacity-0 min-[820px]:group-hover:opacity-100 min-[820px]:group-focus-within:opacity-100 transition-opacity duration-200",children:[E.jsxs("button",{type:"button",onClick:b,"aria-label":"Copy answer",title:"Copy",className:"min-h-[36px] min-w-[36px] px-2.5 rounded-full text-[12px] text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1] active:scale-[0.95] flex items-center gap-1 transition-all duration-200 cursor-pointer",children:[p?E.jsx(bb,{className:"w-3.5 h-3.5 text-[#6fa388]"}):E.jsx(iA,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:p?"Copied":"Copy"})]}),E.jsx("button",{type:"button",onClick:()=>_(T=>!T),"aria-label":"Helpful answer","aria-pressed":g,title:"Thumbs up",className:`min-h-[36px] min-w-[36px] px-2.5 rounded-full text-[12px] active:scale-[0.95] flex items-center gap-1 transition-all duration-200 cursor-pointer ${g?"bg-[#1c2a23] text-[#6fa388] border border-[#6fa388]/30":"text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1]"}`,children:E.jsx(xA,{className:"w-3.5 h-3.5"})}),y&&E.jsxs("button",{type:"button",onClick:()=>c==null?void 0:c(y),"aria-label":"Show source on map",title:"Show on map",className:"min-h-[36px] px-2.5 rounded-full text-[12px] text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1] active:scale-[0.95] flex items-center gap-1 transition-all duration-200 cursor-pointer",children:[E.jsx(oA,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:"Show on map"})]})]}),y&&E.jsxs("div",{className:"flex items-center gap-1.5 flex-wrap",children:[E.jsx("button",{type:"button",onClick:()=>c==null?void 0:c(y),className:"min-h-[34px] px-3 py-1 rounded-full bg-[#27292f] hover:bg-[#2f3137] border border-[#2f3137] text-[12px] font-medium text-[#f2ece1] active:scale-[0.96] transition-all duration-200 cursor-pointer",children:"Show me on the map"}),E.jsx("button",{type:"button",onClick:()=>d==null?void 0:d(y.topic_cluster),className:"min-h-[34px] px-3 py-1 rounded-full bg-[#2e2820] hover:bg-[#d6b88d]/20 border border-[#d6b88d]/30 text-[12px] font-medium text-[#d6b88d] active:scale-[0.96] transition-all duration-200 cursor-pointer",children:"Quiz me on this"})]})]})]})]})}function LA({value:a,onChange:e,onSend:n,onStop:s,onAttach:l,isStreaming:c,disabled:d}){const h=Re.useRef(null),p=()=>{const b=h.current;b&&(b.style.height="auto",b.style.height=`${Math.min(160,b.scrollHeight)}px`)},m=b=>{e(b.target.value),p()},g=b=>{b.key==="Enter"&&!b.shiftKey&&(b.preventDefault(),!c&&a.trim()&&!d&&(n(),h.current&&(h.current.style.height="auto")))},_=b=>{if(b.preventDefault(),c){s();return}!a.trim()||d||(n(),h.current&&(h.current.style.height="auto"))},y=a.trim().length>0&&!d;return E.jsxs("form",{onSubmit:_,className:"bg-[#1f2024] border border-[#2f3137] rounded-[28px] shadow-warm-lg p-2 flex items-end gap-2 focus-within:border-[#d6b88d] transition-colors",children:[E.jsx("button",{type:"button",onClick:l,"aria-label":"Attach or upload study notes",title:"Upload notes",className:"min-h-[44px] min-w-[44px] rounded-full bg-[#111214] border border-[#2f3137] text-[#f2ece1] hover:border-[#d6b88d] hover:text-[#d6b88d] active:scale-[0.94] flex items-center justify-center transition-all duration-200 shrink-0 cursor-pointer",children:E.jsx(Og,{className:"w-4 h-4"})}),E.jsx("textarea",{ref:h,rows:1,value:a,onChange:m,onKeyDown:g,placeholder:"Ask a question about your notes...","aria-label":"Ask a question",className:"flex-1 min-w-0 max-h-[160px] resize-none bg-transparent py-2.5 px-1 text-[14.5px] text-[#f2ece1] placeholder-[#878073] focus:outline-none leading-relaxed"}),E.jsx("button",{type:"submit",disabled:!c&&!y,"aria-label":c?"Stop streaming answer":"Send message",title:c?"Stop":"Send",style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition-all duration-250 shrink-0 ${c?"bg-[#d47459] text-[#161719] active:scale-[0.94] cursor-pointer":y?"bg-[#d6b88d] text-[#161719] hover:bg-[#e5cba4] hover:-translate-y-0.5 active:scale-[0.95] cursor-pointer":"bg-[#111214] text-[#878073] cursor-not-allowed"}`,children:c?E.jsx(vA,{className:"w-3.5 h-3.5 fill-current"}):E.jsx(KT,{className:"w-4 h-4"})})]})}function el({icon:a,title:e,description:n,ctaLabel:s,onCta:l,secondaryLabel:c,onSecondary:d}){return E.jsxs("div",{className:"anim-rise card-3d-hover bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-7 max-w-md w-full text-center shadow-warm",children:[a&&E.jsx("div",{className:"w-11 h-11 mx-auto mb-3.5 rounded-full bg-[#2e2820] border border-[#d6b88d]/30 text-[#d6b88d] flex items-center justify-center",children:a}),E.jsx("h2",{className:"font-heading text-[21px] font-semibold text-[#f2ece1] leading-snug mb-2",children:e}),E.jsx("p",{className:"text-[14px] text-[#bdb4a4] leading-relaxed mb-5",children:n}),E.jsxs("div",{className:"flex items-center justify-center gap-2.5 flex-wrap",children:[s&&l&&E.jsx("button",{type:"button",onClick:l,className:"min-h-[44px] px-5 py-2.5 rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e3c9a2] active:scale-[0.97] transition-all cursor-pointer",children:s}),c&&d&&E.jsx("button",{type:"button",onClick:d,className:"min-h-[44px] px-4 py-2.5 rounded-full bg-[#111214] border border-[#2f3137] text-[#f2ece1] text-[13.5px] font-medium hover:border-[#d6b88d] transition-colors cursor-pointer",children:c})]})]})}function OA({text:a}){return E.jsx("div",{className:"flex justify-end anim-rise",children:E.jsx("div",{className:"max-w-[78%] rounded-[22px] bg-[#27292f] border border-[#2f3137] text-[#f2ece1] px-5 py-3.5 text-[14.5px] leading-relaxed whitespace-pre-wrap break-words shadow-warm",children:a})})}function mi({className:a="",count:e=1}){return e>1?E.jsx("div",{className:"space-y-3","aria-busy":"true","aria-label":"Loading",children:Array.from({length:e}).map((n,s)=>E.jsx("div",{className:`skeleton-shimmer rounded-[16px] border border-[#2f3137]/70 ${a}`},s))}):E.jsx("div",{"aria-busy":"true","aria-label":"Loading",className:`skeleton-shimmer rounded-[16px] border border-[#2f3137]/70 ${a}`})}function rd({label:a="Loading..."}){return E.jsxs("div",{role:"status","aria-live":"polite",className:"flex flex-col items-center justify-center gap-3.5 py-6",children:[E.jsxs("div",{className:"relative w-12 h-12 flex items-center justify-center","aria-hidden":"true",children:[E.jsx("span",{className:"orbit-ring-cw absolute inset-0 rounded-full border-2 border-transparent border-t-[#d6b88d] border-r-[#d6b88d]/30"}),E.jsx("span",{className:"orbit-ring-ccw absolute inset-2 rounded-full border-2 border-transparent border-b-[#f2ece1] border-l-[#f2ece1]/25"}),E.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-[#d6b88d]"})]}),E.jsx("span",{className:"text-[12.5px] font-medium text-[#bdb4a4] tracking-wide",children:a})]})}function IA({value:a,onChange:e}){const n=[3,5,8];return E.jsxs("div",{className:"flex flex-col items-center gap-1.5 mt-2.5",children:[E.jsxs("div",{className:"flex items-center gap-2.5 flex-wrap justify-center",children:[E.jsx("div",{role:"radiogroup","aria-label":"Source retrieval depth",className:"inline-flex items-center p-1 rounded-full bg-[#111214] border border-[#2f3137]",children:n.map(s=>{const l=a===s;return E.jsxs("button",{type:"button",role:"radio","aria-checked":l,onClick:()=>e(s),className:`min-h-[34px] px-3 rounded-full text-[12px] font-medium active:scale-[0.96] transition-all duration-200 cursor-pointer ${l?"bg-[#d6b88d] text-[#161719] shadow-warm font-semibold":"text-[#bdb4a4] hover:text-[#f2ece1]"}`,children:["Top ",s]},s)})}),E.jsx("span",{className:"text-[12px] font-medium text-[#bdb4a4] px-2.5 py-1 rounded-full bg-[#1f2024] border border-[#2f3137]",children:"Tutor mode"})]}),E.jsx("p",{className:"text-[11.5px] text-[#878073]",children:"StudyBuddy answers from your notes and cites each source."})]})}function PA({hasDocuments:a,onSelectPrompt:e}){const n=a?[{label:"Core Summary",question:"Summarize the key concepts from my uploaded notes."},{label:"Deep Dive",question:"Explain the most complex concept in my notes step-by-step."},{label:"Active Recall",question:"Give me 3 short practice questions based on my notes."},{label:"Revision Sheet",question:"Create a quick bulleted revision sheet of definitions and terms."}]:[{label:"Intuition",question:"Explain gradient descent using a simple everyday analogy."},{label:"Compare & Contrast",question:"Compare mitosis and meiosis in key stages and outcomes."},{label:"Concept Breakdown",question:"How do transformers use self-attention to process sequences?"},{label:"Study Plan",question:"Build a 5-day active recall plan for mastering a dense textbook chapter."}];return E.jsxs("div",{className:"my-auto py-8 px-2 max-w-[680px] mx-auto w-full text-center",children:[E.jsxs("h2",{className:"anim-rise font-heading text-[28px] min-[820px]:text-[34px] font-semibold tracking-tight text-[#f2ece1] mb-6",children:["What are we ",E.jsx("span",{className:"text-[#d6b88d] italic",children:"studying"})," today?"]}),E.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 text-left",children:n.map((s,l)=>E.jsxs("button",{type:"button",onClick:()=>e(s.question),style:{"--stagger":`${(l+1)*60}ms`,transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:"anim-rise card-3d-hover bg-[#1f2024] border border-[#2f3137] rounded-[16px] p-4 shadow-warm hover:border-[#d6b88d] cursor-pointer min-h-[44px]",children:[E.jsx("div",{className:"text-[13px] font-semibold text-[#f2ece1] mb-1",children:s.label}),E.jsx("div",{className:"text-[13px] text-[#bdb4a4] leading-snug",children:s.question})]},s.label))})]})}function zA({messages:a=[],loading:e,error:n,onRetry:s,hasDocuments:l,inputValue:c,onInputChange:d,topK:h,onTopKChange:p,isSending:m,isStreaming:g,onSend:_,onStopStreaming:y,onOpenUpload:b,onOpenSource:T,onShowOnMap:w,onQuizCluster:S,onCopySuccess:x}){const I=Re.useRef(null);return Re.useEffect(()=>{var O;(O=I.current)==null||O.scrollIntoView({behavior:"smooth",block:"end"})},[a,m,g]),e?E.jsxs("div",{className:"h-full max-w-[780px] mx-auto px-4 py-8 flex flex-col gap-5",children:[E.jsx("div",{className:"flex justify-center pt-4",children:E.jsx(rd,{size:"md",label:"Loading tutor session..."})}),E.jsx(mi,{count:3,className:"h-24"})]}):n?E.jsx("div",{className:"h-full flex items-center justify-center p-6",children:E.jsx(el,{icon:E.jsx(Lg,{className:"w-5 h-5"}),title:"Could not load chat history",description:n,ctaLabel:"Retry",onCta:s})}):E.jsxs("div",{className:"h-full flex flex-col max-w-[800px] mx-auto px-4 pt-4 pb-3",children:[E.jsxs("div",{className:"flex-1 min-h-0 overflow-y-auto space-y-6 pr-1 pb-4",children:[a.length===0?E.jsx(PA,{hasDocuments:l,onSelectPrompt:O=>_(O)}):a.map(O=>E.jsxs("div",{className:"space-y-4",children:[E.jsx(OA,{text:O.question}),E.jsx(UA,{answer:O.displayedAnswer??O.answer,citations:O.citations,isPending:O.isPending,isStreaming:O.isStreaming,onOpenSource:T,onShowOnMap:w,onQuizCluster:S,onCopySuccess:x})]},O.id)),E.jsx("div",{ref:I})]}),E.jsxs("div",{className:"shrink-0 pt-2",children:[E.jsx(LA,{value:c,onChange:d,onSend:()=>_(c),onStop:y,onAttach:b,isStreaming:g,disabled:m}),E.jsx(IA,{value:h,onChange:p})]})]})}const Ax={clusterPalette:["#d6b88d","#6fa388","#d47459","#7b8ec8","#c2879e","#d9a84e","#6aa8b3","#a89882"]};function Xo(a=0){const e=Math.abs(Number(a)||0)%Ax.clusterPalette.length;return Ax.clusterPalette[e]}function BA({clusters:a=[],selectedClusterId:e,onSelectCluster:n}){return E.jsxs("div",{className:"anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm",style:{"--stagger":"60ms"},children:[E.jsxs("div",{className:"flex items-center justify-between mb-4",children:[E.jsx("h2",{className:"font-heading text-[18px] font-semibold text-[#f2ece1]",children:"Weakest first"}),E.jsxs("span",{className:"text-[12px] text-[#878073]",children:[a.length," ",a.length===1?"topic":"topics"]})]}),E.jsx("div",{className:"space-y-2.5",children:a.map((s,l)=>{const c=s.id===e,d=l===0,h=Math.round(s.masteryPct??0),p=Xo(s.id);return E.jsxs("button",{type:"button",onClick:()=>n(s),style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`card-3d-hover w-full text-left rounded-[16px] border p-3.5 cursor-pointer min-h-[44px] ${c?"border-[#d6b88d] bg-[#2e2820]":"border-[#2f3137] bg-[#161719]/60 hover:border-[#d6b88d]/60 hover:bg-[#27292f]"}`,children:[E.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1.5",children:[E.jsxs("span",{className:"flex items-center gap-2 min-w-0",children:[E.jsx("span",{className:"w-2.5 h-2.5 rounded-full shrink-0",style:{backgroundColor:p},"aria-hidden":"true"}),E.jsx("span",{className:"text-[13.5px] font-semibold text-[#f2ece1] truncate",children:s.label})]}),E.jsxs("span",{className:"text-[12.5px] font-semibold text-[#bdb4a4] shrink-0",children:[h,"%"]})]}),E.jsx("div",{className:"h-1.5 w-full rounded-full bg-[#111214] overflow-hidden",children:E.jsx("div",{className:"anim-bar-x h-full rounded-full",style:{width:`${Math.max(4,h)}%`,backgroundColor:p,"--stagger":`${l*60}ms`}})}),d&&E.jsx("div",{className:"mt-2 text-[11.5px] font-medium text-[#d6b88d]",children:"Start here · lowest mastery"})]},s.id)})})]})}const FA={pdf:"bg-[#2e2820] text-[#d6b88d]",md:"bg-[#1c2a23] text-[#6fa388]",txt:"bg-[#2e271b] text-[#d9a84e]"};function HA(a){if(!a)return"Not studied yet";const e=new Date(a);return Number.isNaN(e.getTime())?"Not studied yet":`Studied ${e.toLocaleDateString(void 0,{month:"short",day:"numeric"})}`}function kA({doc:a,scorePct:e,isHighlighted:n,onDelete:s}){const l=(a.file_type||"txt").toLowerCase(),c=FA[l]||"bg-[#27292f] text-[#bdb4a4]";let d={text:"Unquizzed",cls:"text-[#878073] bg-[#111214]"};return typeof e=="number"&&(e>=75?d={text:`${Math.round(e)}%`,cls:"text-[#6fa388] bg-[#1c2a23]"}:e>=45?d={text:`${Math.round(e)}%`,cls:"text-[#d9a84e] bg-[#2e271b]"}:d={text:`${Math.round(e)}%`,cls:"text-[#d47459] bg-[#301f1b]"}),E.jsxs("div",{className:`rounded-[16px] border px-3.5 py-3 flex items-center justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 ${n?"border-[#d6b88d] bg-[#2e2820]":"border-[#2f3137] bg-[#161719]/60 hover:border-[#d6b88d]/60 hover:bg-[#27292f]/60"}`,children:[E.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[E.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wide shrink-0 ${c}`,children:l}),E.jsxs("div",{className:"min-w-0",children:[E.jsx("div",{className:"text-[13.5px] font-medium text-[#f2ece1] truncate",children:a.filename}),E.jsxs("div",{className:"text-[12px] text-[#878073]",children:[a.num_chunks," ",a.num_chunks===1?"chunk":"chunks"," ·"," ",HA(a.last_studied_at)]})]})]}),E.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[E.jsx("span",{className:`px-2.5 py-1 rounded-full text-[11.5px] font-medium ${d.cls}`,children:d.text}),E.jsx("button",{type:"button",onClick:()=>s(a.id),"aria-label":`Remove ${a.filename}`,title:"Remove document",className:"min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#878073] hover:bg-[#301f1b] hover:text-[#d47459] active:scale-[0.94] transition-all duration-200 cursor-pointer",children:E.jsx(bA,{className:"w-4 h-4"})})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ig="170",qo={ROTATE:0,DOLLY:1,PAN:2},Go={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},VA=0,wx=1,GA=2,Eb=1,jA=2,Fa=3,js=0,ni=1,Ha=2,Hs=0,Wo=1,Cx=2,Rx=3,Nx=4,XA=5,Tr=100,qA=101,WA=102,YA=103,ZA=104,KA=200,QA=201,JA=202,$A=203,Lm=204,Om=205,ew=206,tw=207,nw=208,iw=209,aw=210,sw=211,rw=212,ow=213,lw=214,Im=0,Pm=1,zm=2,tl=3,Bm=4,Fm=5,Hm=6,km=7,Mb=0,cw=1,uw=2,ks=0,fw=1,dw=2,hw=3,pw=4,mw=5,gw=6,_w=7,Tb=300,nl=301,il=302,Vm=303,Gm=304,od=306,jm=1e3,wr=1001,Xm=1002,$i=1003,vw=1004,sf=1005,Ki=1006,Xp=1007,Cr=1008,Za=1009,Ab=1010,wb=1011,xc=1012,Pg=1013,Nr=1014,Va=1015,Ac=1016,zg=1017,Bg=1018,al=1020,Cb=35902,Rb=1021,Nb=1022,Qi=1023,Db=1024,Ub=1025,Yo=1026,sl=1027,Lb=1028,Fg=1029,Ob=1030,Hg=1031,kg=1033,zf=33776,Bf=33777,Ff=33778,Hf=33779,qm=35840,Wm=35841,Ym=35842,Zm=35843,Km=36196,Qm=37492,Jm=37496,$m=37808,eg=37809,tg=37810,ng=37811,ig=37812,ag=37813,sg=37814,rg=37815,og=37816,lg=37817,cg=37818,ug=37819,fg=37820,dg=37821,kf=36492,hg=36494,pg=36495,Ib=36283,mg=36284,gg=36285,_g=36286,yw=3200,xw=3201,Pb=0,Sw=1,Ps="",Ni="srgb",ul="srgb-linear",ld="linear",qt="srgb",To=7680,Dx=519,bw=512,Ew=513,Mw=514,zb=515,Tw=516,Aw=517,ww=518,Cw=519,vg=35044,Ux="300 es",Ga=2e3,Wf=2001;class Pr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(n)===-1&&s[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const c=l.indexOf(n);c!==-1&&l.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,e);e.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Lx=1234567;const gc=Math.PI/180,Sc=180/Math.PI;function qa(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Pn[a&255]+Pn[a>>8&255]+Pn[a>>16&255]+Pn[a>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[n&63|128]+Pn[n>>8&255]+"-"+Pn[n>>16&255]+Pn[n>>24&255]+Pn[s&255]+Pn[s>>8&255]+Pn[s>>16&255]+Pn[s>>24&255]).toLowerCase()}function Bn(a,e,n){return Math.max(e,Math.min(n,a))}function Vg(a,e){return(a%e+e)%e}function Rw(a,e,n,s,l){return s+(a-e)*(l-s)/(n-e)}function Nw(a,e,n){return a!==e?(n-a)/(e-a):0}function _c(a,e,n){return(1-n)*a+n*e}function Dw(a,e,n,s){return _c(a,e,1-Math.exp(-n*s))}function Uw(a,e=1){return e-Math.abs(Vg(a,e*2)-e)}function Lw(a,e,n){return a<=e?0:a>=n?1:(a=(a-e)/(n-e),a*a*(3-2*a))}function Ow(a,e,n){return a<=e?0:a>=n?1:(a=(a-e)/(n-e),a*a*a*(a*(a*6-15)+10))}function Iw(a,e){return a+Math.floor(Math.random()*(e-a+1))}function Pw(a,e){return a+Math.random()*(e-a)}function zw(a){return a*(.5-Math.random())}function Bw(a){a!==void 0&&(Lx=a);let e=Lx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fw(a){return a*gc}function Hw(a){return a*Sc}function kw(a){return(a&a-1)===0&&a!==0}function Vw(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function Gw(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function jw(a,e,n,s,l){const c=Math.cos,d=Math.sin,h=c(n/2),p=d(n/2),m=c((e+s)/2),g=d((e+s)/2),_=c((e-s)/2),y=d((e-s)/2),b=c((s-e)/2),T=d((s-e)/2);switch(l){case"XYX":a.set(h*g,p*_,p*y,h*m);break;case"YZY":a.set(p*y,h*g,p*_,h*m);break;case"ZXZ":a.set(p*_,p*y,h*g,h*m);break;case"XZX":a.set(h*g,p*T,p*b,h*m);break;case"YXY":a.set(p*b,h*g,p*T,h*m);break;case"ZYZ":a.set(p*T,p*b,h*g,h*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Zi(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function jt(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const Bb={DEG2RAD:gc,RAD2DEG:Sc,generateUUID:qa,clamp:Bn,euclideanModulo:Vg,mapLinear:Rw,inverseLerp:Nw,lerp:_c,damp:Dw,pingpong:Uw,smoothstep:Lw,smootherstep:Ow,randInt:Iw,randFloat:Pw,randFloatSpread:zw,seededRandom:Bw,degToRad:Fw,radToDeg:Hw,isPowerOfTwo:kw,ceilPowerOfTwo:Vw,floorPowerOfTwo:Gw,setQuaternionFromProperEuler:jw,normalize:jt,denormalize:Zi};class ct{constructor(e=0,n=0){ct.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,s=this.y,l=e.elements;return this.x=l[0]*n+l[3]*s+l[6],this.y=l[1]*n+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(e)/n;return Math.acos(Bn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,s=this.y-e.y;return n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const s=Math.cos(n),l=Math.sin(n),c=this.x-e.x,d=this.y-e.y;return this.x=c*s-d*l+e.x,this.y=c*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yt{constructor(e,n,s,l,c,d,h,p,m){yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,s,l,c,d,h,p,m)}set(e,n,s,l,c,d,h,p,m){const g=this.elements;return g[0]=e,g[1]=l,g[2]=h,g[3]=n,g[4]=c,g[5]=p,g[6]=s,g[7]=d,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,s=e.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(e,n,s){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const s=e.elements,l=n.elements,c=this.elements,d=s[0],h=s[3],p=s[6],m=s[1],g=s[4],_=s[7],y=s[2],b=s[5],T=s[8],w=l[0],S=l[3],x=l[6],I=l[1],O=l[4],U=l[7],Z=l[2],G=l[5],z=l[8];return c[0]=d*w+h*I+p*Z,c[3]=d*S+h*O+p*G,c[6]=d*x+h*U+p*z,c[1]=m*w+g*I+_*Z,c[4]=m*S+g*O+_*G,c[7]=m*x+g*U+_*z,c[2]=y*w+b*I+T*Z,c[5]=y*S+b*O+T*G,c[8]=y*x+b*U+T*z,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],g=e[8];return n*d*g-n*h*m-s*c*g+s*h*p+l*c*m-l*d*p}invert(){const e=this.elements,n=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],g=e[8],_=g*d-h*m,y=h*p-g*c,b=m*c-d*p,T=n*_+s*y+l*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/T;return e[0]=_*w,e[1]=(l*m-g*s)*w,e[2]=(h*s-l*d)*w,e[3]=y*w,e[4]=(g*n-l*p)*w,e[5]=(l*c-h*n)*w,e[6]=b*w,e[7]=(s*p-m*n)*w,e[8]=(d*n-s*c)*w,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,s,l,c,d,h){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*d+m*h)+d+e,-l*m,l*p,-l*(-m*d+p*h)+h+n,0,0,1),this}scale(e,n){return this.premultiply(qp.makeScale(e,n)),this}rotate(e){return this.premultiply(qp.makeRotation(-e)),this}translate(e,n){return this.premultiply(qp.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,s=e.elements;for(let l=0;l<9;l++)if(n[l]!==s[l])return!1;return!0}fromArray(e,n=0){for(let s=0;s<9;s++)this.elements[s]=e[s+n];return this}toArray(e=[],n=0){const s=this.elements;return e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2],e[n+3]=s[3],e[n+4]=s[4],e[n+5]=s[5],e[n+6]=s[6],e[n+7]=s[7],e[n+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const qp=new yt;function Fb(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Yf(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Xw(){const a=Yf("canvas");return a.style.display="block",a}const Ox={};function fc(a){a in Ox||(Ox[a]=!0,console.warn(a))}function qw(a,e,n){return new Promise(function(s,l){function c(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:l();break;case a.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:s()}}setTimeout(c,n)})}function Ww(a){const e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Yw(a){const e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ot={enabled:!0,workingColorSpace:ul,spaces:{},convert:function(a,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===qt&&(a.r=Wa(a.r),a.g=Wa(a.g),a.b=Wa(a.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(a.applyMatrix3(this.spaces[e].toXYZ),a.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===qt&&(a.r=Zo(a.r),a.g=Zo(a.g),a.b=Zo(a.b))),a},fromWorkingColorSpace:function(a,e){return this.convert(a,this.workingColorSpace,e)},toWorkingColorSpace:function(a,e){return this.convert(a,e,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ps?ld:this.spaces[a].transfer},getLuminanceCoefficients:function(a,e=this.workingColorSpace){return a.fromArray(this.spaces[e].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,e,n){return a.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function Wa(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Zo(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}const Ix=[.64,.33,.3,.6,.15,.06],Px=[.2126,.7152,.0722],zx=[.3127,.329],Bx=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fx=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ot.define({[ul]:{primaries:Ix,whitePoint:zx,transfer:ld,toXYZ:Bx,fromXYZ:Fx,luminanceCoefficients:Px,workingColorSpaceConfig:{unpackColorSpace:Ni},outputColorSpaceConfig:{drawingBufferColorSpace:Ni}},[Ni]:{primaries:Ix,whitePoint:zx,transfer:qt,toXYZ:Bx,fromXYZ:Fx,luminanceCoefficients:Px,outputColorSpaceConfig:{drawingBufferColorSpace:Ni}}});let Ao;class Zw{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ao===void 0&&(Ao=Yf("canvas")),Ao.width=e.width,Ao.height=e.height;const s=Ao.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ao}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Yf("canvas");n.width=e.width,n.height=e.height;const s=n.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=Wa(c[d]/255)*255;return s.putImageData(l,0,0),n}else if(e.data){const n=e.data.slice(0);for(let s=0;s<n.length;s++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[s]=Math.floor(Wa(n[s]/255)*255):n[s]=Wa(n[s]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Kw=0;class Hb{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kw++}),this.uuid=qa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?c.push(Wp(l[d].image)):c.push(Wp(l[d]))}else c=Wp(l);s.url=c}return n||(e.images[this.uuid]=s),s}}function Wp(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Zw.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qw=0;class Wn extends Pr{constructor(e=Wn.DEFAULT_IMAGE,n=Wn.DEFAULT_MAPPING,s=wr,l=wr,c=Ki,d=Cr,h=Qi,p=Za,m=Wn.DEFAULT_ANISOTROPY,g=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qw++}),this.uuid=qa(),this.name="",this.source=new Hb(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),n||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tb)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jm:e.x=e.x-Math.floor(e.x);break;case wr:e.x=e.x<0?0:1;break;case Xm:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jm:e.y=e.y-Math.floor(e.y);break;case wr:e.y=e.y<0?0:1;break;case Xm:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Tb;Wn.DEFAULT_ANISOTROPY=1;class rn{constructor(e=0,n=0,s=0,l=1){rn.prototype.isVector4=!0,this.x=e,this.y=n,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,s,l){return this.x=e,this.y=n,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,s=this.y,l=this.z,c=this.w,d=e.elements;return this.x=d[0]*n+d[4]*s+d[8]*l+d[12]*c,this.y=d[1]*n+d[5]*s+d[9]*l+d[13]*c,this.z=d[2]*n+d[6]*s+d[10]*l+d[14]*c,this.w=d[3]*n+d[7]*s+d[11]*l+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,s,l,c;const p=e.elements,m=p[0],g=p[4],_=p[8],y=p[1],b=p[5],T=p[9],w=p[2],S=p[6],x=p[10];if(Math.abs(g-y)<.01&&Math.abs(_-w)<.01&&Math.abs(T-S)<.01){if(Math.abs(g+y)<.1&&Math.abs(_+w)<.1&&Math.abs(T+S)<.1&&Math.abs(m+b+x-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const O=(m+1)/2,U=(b+1)/2,Z=(x+1)/2,G=(g+y)/4,z=(_+w)/4,W=(T+S)/4;return O>U&&O>Z?O<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(O),l=G/s,c=z/s):U>Z?U<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(U),s=G/l,c=W/l):Z<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(Z),s=z/c,l=W/c),this.set(s,l,c,n),this}let I=Math.sqrt((S-T)*(S-T)+(_-w)*(_-w)+(y-g)*(y-g));return Math.abs(I)<.001&&(I=1),this.x=(S-T)/I,this.y=(_-w)/I,this.z=(y-g)/I,this.w=Math.acos((m+b+x-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this.z=e.z+(n.z-e.z)*s,this.w=e.w+(n.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jw extends Pr{constructor(e=1,n=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new rn(0,0,e,n),this.scissorTest=!1,this.viewport=new rn(0,0,e,n);const l={width:e,height:n,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Wn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,s=1){if(this.width!==e||this.height!==n||this.depth!==s){this.width=e,this.height=n,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=n,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Hb(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dr extends Jw{constructor(e=1,n=1,s={}){super(e,n,s),this.isWebGLRenderTarget=!0}}class kb extends Wn{constructor(e=null,n=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:s,depth:l},this.magFilter=$i,this.minFilter=$i,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $w extends Wn{constructor(e=null,n=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:s,depth:l},this.magFilter=$i,this.minFilter=$i,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ur{constructor(e=0,n=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=s,this._w=l}static slerpFlat(e,n,s,l,c,d,h){let p=s[l+0],m=s[l+1],g=s[l+2],_=s[l+3];const y=c[d+0],b=c[d+1],T=c[d+2],w=c[d+3];if(h===0){e[n+0]=p,e[n+1]=m,e[n+2]=g,e[n+3]=_;return}if(h===1){e[n+0]=y,e[n+1]=b,e[n+2]=T,e[n+3]=w;return}if(_!==w||p!==y||m!==b||g!==T){let S=1-h;const x=p*y+m*b+g*T+_*w,I=x>=0?1:-1,O=1-x*x;if(O>Number.EPSILON){const Z=Math.sqrt(O),G=Math.atan2(Z,x*I);S=Math.sin(S*G)/Z,h=Math.sin(h*G)/Z}const U=h*I;if(p=p*S+y*U,m=m*S+b*U,g=g*S+T*U,_=_*S+w*U,S===1-h){const Z=1/Math.sqrt(p*p+m*m+g*g+_*_);p*=Z,m*=Z,g*=Z,_*=Z}}e[n]=p,e[n+1]=m,e[n+2]=g,e[n+3]=_}static multiplyQuaternionsFlat(e,n,s,l,c,d){const h=s[l],p=s[l+1],m=s[l+2],g=s[l+3],_=c[d],y=c[d+1],b=c[d+2],T=c[d+3];return e[n]=h*T+g*_+p*b-m*y,e[n+1]=p*T+g*y+m*_-h*b,e[n+2]=m*T+g*b+h*y-p*_,e[n+3]=g*T-h*_-p*y-m*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,s,l){return this._x=e,this._y=n,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const s=e._x,l=e._y,c=e._z,d=e._order,h=Math.cos,p=Math.sin,m=h(s/2),g=h(l/2),_=h(c/2),y=p(s/2),b=p(l/2),T=p(c/2);switch(d){case"XYZ":this._x=y*g*_+m*b*T,this._y=m*b*_-y*g*T,this._z=m*g*T+y*b*_,this._w=m*g*_-y*b*T;break;case"YXZ":this._x=y*g*_+m*b*T,this._y=m*b*_-y*g*T,this._z=m*g*T-y*b*_,this._w=m*g*_+y*b*T;break;case"ZXY":this._x=y*g*_-m*b*T,this._y=m*b*_+y*g*T,this._z=m*g*T+y*b*_,this._w=m*g*_-y*b*T;break;case"ZYX":this._x=y*g*_-m*b*T,this._y=m*b*_+y*g*T,this._z=m*g*T-y*b*_,this._w=m*g*_+y*b*T;break;case"YZX":this._x=y*g*_+m*b*T,this._y=m*b*_+y*g*T,this._z=m*g*T-y*b*_,this._w=m*g*_-y*b*T;break;case"XZY":this._x=y*g*_-m*b*T,this._y=m*b*_-y*g*T,this._z=m*g*T+y*b*_,this._w=m*g*_+y*b*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const s=n/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,s=n[0],l=n[4],c=n[8],d=n[1],h=n[5],p=n[9],m=n[2],g=n[6],_=n[10],y=s+h+_;if(y>0){const b=.5/Math.sqrt(y+1);this._w=.25/b,this._x=(g-p)*b,this._y=(c-m)*b,this._z=(d-l)*b}else if(s>h&&s>_){const b=2*Math.sqrt(1+s-h-_);this._w=(g-p)/b,this._x=.25*b,this._y=(l+d)/b,this._z=(c+m)/b}else if(h>_){const b=2*Math.sqrt(1+h-s-_);this._w=(c-m)/b,this._x=(l+d)/b,this._y=.25*b,this._z=(p+g)/b}else{const b=2*Math.sqrt(1+_-s-h);this._w=(d-l)/b,this._x=(c+m)/b,this._y=(p+g)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let s=e.dot(n)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bn(this.dot(e),-1,1)))}rotateTowards(e,n){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,n/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const s=e._x,l=e._y,c=e._z,d=e._w,h=n._x,p=n._y,m=n._z,g=n._w;return this._x=s*g+d*h+l*m-c*p,this._y=l*g+d*p+c*h-s*m,this._z=c*g+d*m+s*p-l*h,this._w=d*g-s*h-l*p-c*m,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+c*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const b=1-n;return this._w=b*d+n*this._w,this._x=b*s+n*this._x,this._y=b*l+n*this._y,this._z=b*c+n*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,h),_=Math.sin((1-n)*g)/m,y=Math.sin(n*g)/m;return this._w=d*_+this._w*y,this._x=s*_+this._x*y,this._y=l*_+this._y*y,this._z=c*_+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,n,s){return this.copy(e).slerp(n,s)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(n),c*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,n=0,s=0){ne.prototype.isVector3=!0,this.x=e,this.y=n,this.z=s}set(e,n,s){return s===void 0&&(s=this.z),this.x=e,this.y=n,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Hx.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Hx.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*n+c[3]*s+c[6]*l,this.y=c[1]*n+c[4]*s+c[7]*l,this.z=c[2]*n+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,s=this.y,l=this.z,c=e.elements,d=1/(c[3]*n+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*n+c[4]*s+c[8]*l+c[12])*d,this.y=(c[1]*n+c[5]*s+c[9]*l+c[13])*d,this.z=(c[2]*n+c[6]*s+c[10]*l+c[14])*d,this}applyQuaternion(e){const n=this.x,s=this.y,l=this.z,c=e.x,d=e.y,h=e.z,p=e.w,m=2*(d*l-h*s),g=2*(h*n-c*l),_=2*(c*s-d*n);return this.x=n+p*m+d*_-h*g,this.y=s+p*g+h*m-c*_,this.z=l+p*_+c*g-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*n+c[4]*s+c[8]*l,this.y=c[1]*n+c[5]*s+c[9]*l,this.z=c[2]*n+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this.z=e.z+(n.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const s=e.x,l=e.y,c=e.z,d=n.x,h=n.y,p=n.z;return this.x=l*p-c*h,this.y=c*d-s*p,this.z=s*h-l*d,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const s=e.dot(this)/n;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Yp.copy(this).projectOnVector(e),this.sub(Yp)}reflect(e){return this.sub(Yp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(e)/n;return Math.acos(Bn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return n*n+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,s){const l=Math.sin(n)*e;return this.x=l*Math.sin(s),this.y=Math.cos(n)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,s){return this.x=e*Math.sin(n),this.y=s,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=s,this.z=l,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,s=Math.sqrt(1-n*n);return this.x=s*Math.cos(e),this.y=n,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yp=new ne,Hx=new Ur;class Lr{constructor(e=new ne(1/0,1/0,1/0),n=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,s=e.length;n<s;n+=3)this.expandByPoint(qi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,s=e.count;n<s;n++)this.expandByPoint(qi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,s=e.length;n<s;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const s=qi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(n===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=c.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,qi):qi.fromBufferAttribute(c,d),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rf.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),rf.copy(s.boundingBox)),rf.applyMatrix4(e.matrixWorld),this.union(rf)}const l=e.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,s;return e.normal.x>0?(n=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),n<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ic),of.subVectors(this.max,ic),wo.subVectors(e.a,ic),Co.subVectors(e.b,ic),Ro.subVectors(e.c,ic),Cs.subVectors(Co,wo),Rs.subVectors(Ro,Co),_r.subVectors(wo,Ro);let n=[0,-Cs.z,Cs.y,0,-Rs.z,Rs.y,0,-_r.z,_r.y,Cs.z,0,-Cs.x,Rs.z,0,-Rs.x,_r.z,0,-_r.x,-Cs.y,Cs.x,0,-Rs.y,Rs.x,0,-_r.y,_r.x,0];return!Zp(n,wo,Co,Ro,of)||(n=[1,0,0,0,1,0,0,0,1],!Zp(n,wo,Co,Ro,of))?!1:(lf.crossVectors(Cs,Rs),n=[lf.x,lf.y,lf.z],Zp(n,wo,Co,Ro,of))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Oa=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],qi=new ne,rf=new Lr,wo=new ne,Co=new ne,Ro=new ne,Cs=new ne,Rs=new ne,_r=new ne,ic=new ne,of=new ne,lf=new ne,vr=new ne;function Zp(a,e,n,s,l){for(let c=0,d=a.length-3;c<=d;c+=3){vr.fromArray(a,c);const h=l.x*Math.abs(vr.x)+l.y*Math.abs(vr.y)+l.z*Math.abs(vr.z),p=e.dot(vr),m=n.dot(vr),g=s.dot(vr);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>h)return!1}return!0}const e2=new Lr,ac=new ne,Kp=new ne;class wc{constructor(e=new ne,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const s=this.center;n!==void 0?s.copy(n):e2.setFromPoints(e).getCenter(s);let l=0;for(let c=0,d=e.length;c<d;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const s=this.center.distanceToSquared(e);return n.copy(e),s>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ac.subVectors(e,this.center);const n=ac.lengthSq();if(n>this.radius*this.radius){const s=Math.sqrt(n),l=(s-this.radius)*.5;this.center.addScaledVector(ac,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ac.copy(e.center).add(Kp)),this.expandByPoint(ac.copy(e.center).sub(Kp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ia=new ne,Qp=new ne,cf=new ne,Ns=new ne,Jp=new ne,uf=new ne,$p=new ne;class Cc{constructor(e=new ne,n=new ne(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ia)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const s=n.dot(this.direction);return s<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ia.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ia.copy(this.origin).addScaledVector(this.direction,n),Ia.distanceToSquared(e))}distanceSqToSegment(e,n,s,l){Qp.copy(e).add(n).multiplyScalar(.5),cf.copy(n).sub(e).normalize(),Ns.copy(this.origin).sub(Qp);const c=e.distanceTo(n)*.5,d=-this.direction.dot(cf),h=Ns.dot(this.direction),p=-Ns.dot(cf),m=Ns.lengthSq(),g=Math.abs(1-d*d);let _,y,b,T;if(g>0)if(_=d*p-h,y=d*h-p,T=c*g,_>=0)if(y>=-T)if(y<=T){const w=1/g;_*=w,y*=w,b=_*(_+d*y+2*h)+y*(d*_+y+2*p)+m}else y=c,_=Math.max(0,-(d*y+h)),b=-_*_+y*(y+2*p)+m;else y=-c,_=Math.max(0,-(d*y+h)),b=-_*_+y*(y+2*p)+m;else y<=-T?(_=Math.max(0,-(-d*c+h)),y=_>0?-c:Math.min(Math.max(-c,-p),c),b=-_*_+y*(y+2*p)+m):y<=T?(_=0,y=Math.min(Math.max(-c,-p),c),b=y*(y+2*p)+m):(_=Math.max(0,-(d*c+h)),y=_>0?c:Math.min(Math.max(-c,-p),c),b=-_*_+y*(y+2*p)+m);else y=d>0?-c:c,_=Math.max(0,-(d*y+h)),b=-_*_+y*(y+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Qp).addScaledVector(cf,y),b}intersectSphere(e,n){Ia.subVectors(e.center,this.origin);const s=Ia.dot(this.direction),l=Ia.dot(Ia)-s*s,c=e.radius*e.radius;if(l>c)return null;const d=Math.sqrt(c-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,n):this.at(h,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/n;return s>=0?s:null}intersectPlane(e,n){const s=this.distanceToPlane(e);return s===null?null:this.at(s,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let s,l,c,d,h,p;const m=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,y=this.origin;return m>=0?(s=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(s=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),g>=0?(c=(e.min.y-y.y)*g,d=(e.max.y-y.y)*g):(c=(e.max.y-y.y)*g,d=(e.min.y-y.y)*g),s>d||c>l||((c>s||isNaN(s))&&(s=c),(d<l||isNaN(l))&&(l=d),_>=0?(h=(e.min.z-y.z)*_,p=(e.max.z-y.z)*_):(h=(e.max.z-y.z)*_,p=(e.min.z-y.z)*_),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,n)}intersectsBox(e){return this.intersectBox(e,Ia)!==null}intersectTriangle(e,n,s,l,c){Jp.subVectors(n,e),uf.subVectors(s,e),$p.crossVectors(Jp,uf);let d=this.direction.dot($p),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Ns.subVectors(this.origin,e);const p=h*this.direction.dot(uf.crossVectors(Ns,uf));if(p<0)return null;const m=h*this.direction.dot(Jp.cross(Ns));if(m<0||p+m>d)return null;const g=-h*Ns.dot($p);return g<0?null:this.at(g/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(e,n,s,l,c,d,h,p,m,g,_,y,b,T,w,S){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,s,l,c,d,h,p,m,g,_,y,b,T,w,S)}set(e,n,s,l,c,d,h,p,m,g,_,y,b,T,w,S){const x=this.elements;return x[0]=e,x[4]=n,x[8]=s,x[12]=l,x[1]=c,x[5]=d,x[9]=h,x[13]=p,x[2]=m,x[6]=g,x[10]=_,x[14]=y,x[3]=b,x[7]=T,x[11]=w,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(e){const n=this.elements,s=e.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(e){const n=this.elements,s=e.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,s){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,n,s){return this.set(e.x,n.x,s.x,0,e.y,n.y,s.y,0,e.z,n.z,s.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,s=e.elements,l=1/No.setFromMatrixColumn(e,0).length(),c=1/No.setFromMatrixColumn(e,1).length(),d=1/No.setFromMatrixColumn(e,2).length();return n[0]=s[0]*l,n[1]=s[1]*l,n[2]=s[2]*l,n[3]=0,n[4]=s[4]*c,n[5]=s[5]*c,n[6]=s[6]*c,n[7]=0,n[8]=s[8]*d,n[9]=s[9]*d,n[10]=s[10]*d,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,s=e.x,l=e.y,c=e.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),m=Math.sin(l),g=Math.cos(c),_=Math.sin(c);if(e.order==="XYZ"){const y=d*g,b=d*_,T=h*g,w=h*_;n[0]=p*g,n[4]=-p*_,n[8]=m,n[1]=b+T*m,n[5]=y-w*m,n[9]=-h*p,n[2]=w-y*m,n[6]=T+b*m,n[10]=d*p}else if(e.order==="YXZ"){const y=p*g,b=p*_,T=m*g,w=m*_;n[0]=y+w*h,n[4]=T*h-b,n[8]=d*m,n[1]=d*_,n[5]=d*g,n[9]=-h,n[2]=b*h-T,n[6]=w+y*h,n[10]=d*p}else if(e.order==="ZXY"){const y=p*g,b=p*_,T=m*g,w=m*_;n[0]=y-w*h,n[4]=-d*_,n[8]=T+b*h,n[1]=b+T*h,n[5]=d*g,n[9]=w-y*h,n[2]=-d*m,n[6]=h,n[10]=d*p}else if(e.order==="ZYX"){const y=d*g,b=d*_,T=h*g,w=h*_;n[0]=p*g,n[4]=T*m-b,n[8]=y*m+w,n[1]=p*_,n[5]=w*m+y,n[9]=b*m-T,n[2]=-m,n[6]=h*p,n[10]=d*p}else if(e.order==="YZX"){const y=d*p,b=d*m,T=h*p,w=h*m;n[0]=p*g,n[4]=w-y*_,n[8]=T*_+b,n[1]=_,n[5]=d*g,n[9]=-h*g,n[2]=-m*g,n[6]=b*_+T,n[10]=y-w*_}else if(e.order==="XZY"){const y=d*p,b=d*m,T=h*p,w=h*m;n[0]=p*g,n[4]=-_,n[8]=m*g,n[1]=y*_+w,n[5]=d*g,n[9]=b*_-T,n[2]=T*_-b,n[6]=h*g,n[10]=w*_+y}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t2,e,n2)}lookAt(e,n,s){const l=this.elements;return hi.subVectors(e,n),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Ds.crossVectors(s,hi),Ds.lengthSq()===0&&(Math.abs(s.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Ds.crossVectors(s,hi)),Ds.normalize(),ff.crossVectors(hi,Ds),l[0]=Ds.x,l[4]=ff.x,l[8]=hi.x,l[1]=Ds.y,l[5]=ff.y,l[9]=hi.y,l[2]=Ds.z,l[6]=ff.z,l[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const s=e.elements,l=n.elements,c=this.elements,d=s[0],h=s[4],p=s[8],m=s[12],g=s[1],_=s[5],y=s[9],b=s[13],T=s[2],w=s[6],S=s[10],x=s[14],I=s[3],O=s[7],U=s[11],Z=s[15],G=l[0],z=l[4],W=l[8],D=l[12],N=l[1],k=l[5],fe=l[9],oe=l[13],xe=l[2],pe=l[6],K=l[10],H=l[14],F=l[3],ue=l[7],be=l[11],Ne=l[15];return c[0]=d*G+h*N+p*xe+m*F,c[4]=d*z+h*k+p*pe+m*ue,c[8]=d*W+h*fe+p*K+m*be,c[12]=d*D+h*oe+p*H+m*Ne,c[1]=g*G+_*N+y*xe+b*F,c[5]=g*z+_*k+y*pe+b*ue,c[9]=g*W+_*fe+y*K+b*be,c[13]=g*D+_*oe+y*H+b*Ne,c[2]=T*G+w*N+S*xe+x*F,c[6]=T*z+w*k+S*pe+x*ue,c[10]=T*W+w*fe+S*K+x*be,c[14]=T*D+w*oe+S*H+x*Ne,c[3]=I*G+O*N+U*xe+Z*F,c[7]=I*z+O*k+U*pe+Z*ue,c[11]=I*W+O*fe+U*K+Z*be,c[15]=I*D+O*oe+U*H+Z*Ne,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],s=e[4],l=e[8],c=e[12],d=e[1],h=e[5],p=e[9],m=e[13],g=e[2],_=e[6],y=e[10],b=e[14],T=e[3],w=e[7],S=e[11],x=e[15];return T*(+c*p*_-l*m*_-c*h*y+s*m*y+l*h*b-s*p*b)+w*(+n*p*b-n*m*y+c*d*y-l*d*b+l*m*g-c*p*g)+S*(+n*m*_-n*h*b-c*d*_+s*d*b+c*h*g-s*m*g)+x*(-l*h*g-n*p*_+n*h*y+l*d*_-s*d*y+s*p*g)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=n,l[14]=s),this}invert(){const e=this.elements,n=e[0],s=e[1],l=e[2],c=e[3],d=e[4],h=e[5],p=e[6],m=e[7],g=e[8],_=e[9],y=e[10],b=e[11],T=e[12],w=e[13],S=e[14],x=e[15],I=_*S*m-w*y*m+w*p*b-h*S*b-_*p*x+h*y*x,O=T*y*m-g*S*m-T*p*b+d*S*b+g*p*x-d*y*x,U=g*w*m-T*_*m+T*h*b-d*w*b-g*h*x+d*_*x,Z=T*_*p-g*w*p-T*h*y+d*w*y+g*h*S-d*_*S,G=n*I+s*O+l*U+c*Z;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/G;return e[0]=I*z,e[1]=(w*y*c-_*S*c-w*l*b+s*S*b+_*l*x-s*y*x)*z,e[2]=(h*S*c-w*p*c+w*l*m-s*S*m-h*l*x+s*p*x)*z,e[3]=(_*p*c-h*y*c-_*l*m+s*y*m+h*l*b-s*p*b)*z,e[4]=O*z,e[5]=(g*S*c-T*y*c+T*l*b-n*S*b-g*l*x+n*y*x)*z,e[6]=(T*p*c-d*S*c-T*l*m+n*S*m+d*l*x-n*p*x)*z,e[7]=(d*y*c-g*p*c+g*l*m-n*y*m-d*l*b+n*p*b)*z,e[8]=U*z,e[9]=(T*_*c-g*w*c-T*s*b+n*w*b+g*s*x-n*_*x)*z,e[10]=(d*w*c-T*h*c+T*s*m-n*w*m-d*s*x+n*h*x)*z,e[11]=(g*h*c-d*_*c-g*s*m+n*_*m+d*s*b-n*h*b)*z,e[12]=Z*z,e[13]=(g*w*l-T*_*l+T*s*y-n*w*y-g*s*S+n*_*S)*z,e[14]=(T*h*l-d*w*l-T*s*p+n*w*p+d*s*S-n*h*S)*z,e[15]=(d*_*l-g*h*l+g*s*p-n*_*p-d*s*y+n*h*y)*z,this}scale(e){const n=this.elements,s=e.x,l=e.y,c=e.z;return n[0]*=s,n[4]*=l,n[8]*=c,n[1]*=s,n[5]*=l,n[9]*=c,n[2]*=s,n[6]*=l,n[10]*=c,n[3]*=s,n[7]*=l,n[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,s,l))}makeTranslation(e,n,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,s,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const s=Math.cos(n),l=Math.sin(n),c=1-s,d=e.x,h=e.y,p=e.z,m=c*d,g=c*h;return this.set(m*d+s,m*h-l*p,m*p+l*h,0,m*h+l*p,g*h+s,g*p-l*d,0,m*p-l*h,g*p+l*d,c*p*p+s,0,0,0,0,1),this}makeScale(e,n,s){return this.set(e,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,n,s,l,c,d){return this.set(1,s,c,0,e,1,d,0,n,l,1,0,0,0,0,1),this}compose(e,n,s){const l=this.elements,c=n._x,d=n._y,h=n._z,p=n._w,m=c+c,g=d+d,_=h+h,y=c*m,b=c*g,T=c*_,w=d*g,S=d*_,x=h*_,I=p*m,O=p*g,U=p*_,Z=s.x,G=s.y,z=s.z;return l[0]=(1-(w+x))*Z,l[1]=(b+U)*Z,l[2]=(T-O)*Z,l[3]=0,l[4]=(b-U)*G,l[5]=(1-(y+x))*G,l[6]=(S+I)*G,l[7]=0,l[8]=(T+O)*z,l[9]=(S-I)*z,l[10]=(1-(y+w))*z,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,n,s){const l=this.elements;let c=No.set(l[0],l[1],l[2]).length();const d=No.set(l[4],l[5],l[6]).length(),h=No.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Wi.copy(this);const m=1/c,g=1/d,_=1/h;return Wi.elements[0]*=m,Wi.elements[1]*=m,Wi.elements[2]*=m,Wi.elements[4]*=g,Wi.elements[5]*=g,Wi.elements[6]*=g,Wi.elements[8]*=_,Wi.elements[9]*=_,Wi.elements[10]*=_,n.setFromRotationMatrix(Wi),s.x=c,s.y=d,s.z=h,this}makePerspective(e,n,s,l,c,d,h=Ga){const p=this.elements,m=2*c/(n-e),g=2*c/(s-l),_=(n+e)/(n-e),y=(s+l)/(s-l);let b,T;if(h===Ga)b=-(d+c)/(d-c),T=-2*d*c/(d-c);else if(h===Wf)b=-d/(d-c),T=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=g,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,s,l,c,d,h=Ga){const p=this.elements,m=1/(n-e),g=1/(s-l),_=1/(d-c),y=(n+e)*m,b=(s+l)*g;let T,w;if(h===Ga)T=(d+c)*_,w=-2*_;else if(h===Wf)T=c*_,w=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-b,p[2]=0,p[6]=0,p[10]=w,p[14]=-T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,s=e.elements;for(let l=0;l<16;l++)if(n[l]!==s[l])return!1;return!0}fromArray(e,n=0){for(let s=0;s<16;s++)this.elements[s]=e[s+n];return this}toArray(e=[],n=0){const s=this.elements;return e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2],e[n+3]=s[3],e[n+4]=s[4],e[n+5]=s[5],e[n+6]=s[6],e[n+7]=s[7],e[n+8]=s[8],e[n+9]=s[9],e[n+10]=s[10],e[n+11]=s[11],e[n+12]=s[12],e[n+13]=s[13],e[n+14]=s[14],e[n+15]=s[15],e}}const No=new ne,Wi=new $t,t2=new ne(0,0,0),n2=new ne(1,1,1),Ds=new ne,ff=new ne,hi=new ne,kx=new $t,Vx=new Ur;class _a{constructor(e=0,n=0,s=0,l=_a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,s,l=this._order){return this._x=e,this._y=n,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,s=!0){const l=e.elements,c=l[0],d=l[4],h=l[8],p=l[1],m=l[5],g=l[9],_=l[2],y=l[6],b=l[10];switch(n){case"XYZ":this._y=Math.asin(Bn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,b),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Bn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,b),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(Bn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-_,b),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Bn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(y,b),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Bn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(h,b));break;case"XZY":this._z=Math.asin(-Bn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,b),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,s){return kx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kx,n,s)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Vx.setFromEuler(this),this.setFromQuaternion(Vx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_a.DEFAULT_ORDER="XYZ";class Gg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let i2=0;const Gx=new ne,Do=new Ur,Pa=new $t,df=new ne,sc=new ne,a2=new ne,s2=new Ur,jx=new ne(1,0,0),Xx=new ne(0,1,0),qx=new ne(0,0,1),Wx={type:"added"},r2={type:"removed"},Uo={type:"childadded",child:null},em={type:"childremoved",child:null};class yn extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i2++}),this.uuid=qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new ne,n=new _a,s=new Ur,l=new ne(1,1,1);function c(){s.setFromEuler(n,!1)}function d(){n.setFromQuaternion(s,void 0,!1)}n._onChange(c),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new $t},normalMatrix:{value:new yt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Do.setFromAxisAngle(e,n),this.quaternion.multiply(Do),this}rotateOnWorldAxis(e,n){return Do.setFromAxisAngle(e,n),this.quaternion.premultiply(Do),this}rotateX(e){return this.rotateOnAxis(jx,e)}rotateY(e){return this.rotateOnAxis(Xx,e)}rotateZ(e){return this.rotateOnAxis(qx,e)}translateOnAxis(e,n){return Gx.copy(e).applyQuaternion(this.quaternion),this.position.add(Gx.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(jx,e)}translateY(e){return this.translateOnAxis(Xx,e)}translateZ(e){return this.translateOnAxis(qx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pa.copy(this.matrixWorld).invert())}lookAt(e,n,s){e.isVector3?df.copy(e):df.set(e,n,s);const l=this.parent;this.updateWorldMatrix(!0,!1),sc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pa.lookAt(sc,df,this.up):Pa.lookAt(df,sc,this.up),this.quaternion.setFromRotationMatrix(Pa),l&&(Pa.extractRotation(l.matrixWorld),Do.setFromRotationMatrix(Pa),this.quaternion.premultiply(Do.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wx),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(r2),em.child=e,this.dispatchEvent(em),em.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wx),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,n);if(d!==void 0)return d}}getObjectsByProperty(e,n,s=[]){this[e]===n&&s.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(e,n,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sc,e,a2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sc,s2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let s=0,l=n.length;s<l;s++)n[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let s=0,l=n.length;s<l;s++)n[s].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let s=0,l=n.length;s<l;s++)n[s].updateMatrixWorld(e)}updateWorldMatrix(e,n){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",s={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const _=p[m];c(e.shapes,_)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(e.materials,this.material[p]));l.material=h}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(c(e.animations,p))}}if(n){const h=d(e.geometries),p=d(e.materials),m=d(e.textures),g=d(e.images),_=d(e.shapes),y=d(e.skeletons),b=d(e.animations),T=d(e.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),g.length>0&&(s.images=g),_.length>0&&(s.shapes=_),y.length>0&&(s.skeletons=y),b.length>0&&(s.animations=b),T.length>0&&(s.nodes=T)}return s.object=l,s;function d(h){const p=[];for(const m in h){const g=h[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}yn.DEFAULT_UP=new ne(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yi=new ne,za=new ne,tm=new ne,Ba=new ne,Lo=new ne,Oo=new ne,Yx=new ne,nm=new ne,im=new ne,am=new ne,sm=new rn,rm=new rn,om=new rn;class Ui{constructor(e=new ne,n=new ne,s=new ne){this.a=e,this.b=n,this.c=s}static getNormal(e,n,s,l){l.subVectors(s,n),Yi.subVectors(e,n),l.cross(Yi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,n,s,l,c){Yi.subVectors(l,n),za.subVectors(s,n),tm.subVectors(e,n);const d=Yi.dot(Yi),h=Yi.dot(za),p=Yi.dot(tm),m=za.dot(za),g=za.dot(tm),_=d*m-h*h;if(_===0)return c.set(0,0,0),null;const y=1/_,b=(m*p-h*g)*y,T=(d*g-h*p)*y;return c.set(1-b-T,T,b)}static containsPoint(e,n,s,l){return this.getBarycoord(e,n,s,l,Ba)===null?!1:Ba.x>=0&&Ba.y>=0&&Ba.x+Ba.y<=1}static getInterpolation(e,n,s,l,c,d,h,p){return this.getBarycoord(e,n,s,l,Ba)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Ba.x),p.addScaledVector(d,Ba.y),p.addScaledVector(h,Ba.z),p)}static getInterpolatedAttribute(e,n,s,l,c,d){return sm.setScalar(0),rm.setScalar(0),om.setScalar(0),sm.fromBufferAttribute(e,n),rm.fromBufferAttribute(e,s),om.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(sm,c.x),d.addScaledVector(rm,c.y),d.addScaledVector(om,c.z),d}static isFrontFacing(e,n,s,l){return Yi.subVectors(s,n),za.subVectors(e,n),Yi.cross(za).dot(l)<0}set(e,n,s){return this.a.copy(e),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(e,n,s,l){return this.a.copy(e[n]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,n,s,l){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yi.subVectors(this.c,this.b),za.subVectors(this.a,this.b),Yi.cross(za).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ui.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,s,l,c){return Ui.getInterpolation(e,this.a,this.b,this.c,n,s,l,c)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const s=this.a,l=this.b,c=this.c;let d,h;Lo.subVectors(l,s),Oo.subVectors(c,s),nm.subVectors(e,s);const p=Lo.dot(nm),m=Oo.dot(nm);if(p<=0&&m<=0)return n.copy(s);im.subVectors(e,l);const g=Lo.dot(im),_=Oo.dot(im);if(g>=0&&_<=g)return n.copy(l);const y=p*_-g*m;if(y<=0&&p>=0&&g<=0)return d=p/(p-g),n.copy(s).addScaledVector(Lo,d);am.subVectors(e,c);const b=Lo.dot(am),T=Oo.dot(am);if(T>=0&&b<=T)return n.copy(c);const w=b*m-p*T;if(w<=0&&m>=0&&T<=0)return h=m/(m-T),n.copy(s).addScaledVector(Oo,h);const S=g*T-b*_;if(S<=0&&_-g>=0&&b-T>=0)return Yx.subVectors(c,l),h=(_-g)/(_-g+(b-T)),n.copy(l).addScaledVector(Yx,h);const x=1/(S+w+y);return d=w*x,h=y*x,n.copy(s).addScaledVector(Lo,d).addScaledVector(Oo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Vb={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},hf={h:0,s:0,l:0};function lm(a,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?a+(e-a)*6*n:n<1/2?e:n<2/3?a+(e-a)*6*(2/3-n):a}class Rt{constructor(e,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,s)}set(e,n,s){if(n===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,n,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.toWorkingColorSpace(this,n),this}setRGB(e,n,s,l=Ot.workingColorSpace){return this.r=e,this.g=n,this.b=s,Ot.toWorkingColorSpace(this,l),this}setHSL(e,n,s,l=Ot.workingColorSpace){if(e=Vg(e,1),n=Bn(n,0,1),s=Bn(s,0,1),n===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+n):s+n-s*n,d=2*s-c;this.r=lm(d,c,e+1/3),this.g=lm(d,c,e),this.b=lm(d,c,e-1/3)}return Ot.toWorkingColorSpace(this,l),this}setStyle(e,n=Ni){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(d===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Ni){const s=Vb[e.toLowerCase()];return s!==void 0?this.setHex(s,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wa(e.r),this.g=Wa(e.g),this.b=Wa(e.b),this}copyLinearToSRGB(e){return this.r=Zo(e.r),this.g=Zo(e.g),this.b=Zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ni){return Ot.fromWorkingColorSpace(zn.copy(this),e),Math.round(Bn(zn.r*255,0,255))*65536+Math.round(Bn(zn.g*255,0,255))*256+Math.round(Bn(zn.b*255,0,255))}getHexString(e=Ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ot.workingColorSpace){Ot.fromWorkingColorSpace(zn.copy(this),n);const s=zn.r,l=zn.g,c=zn.b,d=Math.max(s,l,c),h=Math.min(s,l,c);let p,m;const g=(h+d)/2;if(h===d)p=0,m=0;else{const _=d-h;switch(m=g<=.5?_/(d+h):_/(2-d-h),d){case s:p=(l-c)/_+(l<c?6:0);break;case l:p=(c-s)/_+2;break;case c:p=(s-l)/_+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,n=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(zn.copy(this),n),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Ni){Ot.fromWorkingColorSpace(zn.copy(this),e);const n=zn.r,s=zn.g,l=zn.b;return e!==Ni?`color(${e} ${n.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,n,s){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+n,Us.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,s){return this.r=e.r+(n.r-e.r)*s,this.g=e.g+(n.g-e.g)*s,this.b=e.b+(n.b-e.b)*s,this}lerpHSL(e,n){this.getHSL(Us),e.getHSL(hf);const s=_c(Us.h,hf.h,n),l=_c(Us.s,hf.s,n),c=_c(Us.l,hf.l,n);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*n+c[3]*s+c[6]*l,this.g=c[1]*n+c[4]*s+c[7]*l,this.b=c[2]*n+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zn=new Rt;Rt.NAMES=Vb;let o2=0;class qs extends Pr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o2++}),this.uuid=qa(),this.name="",this.blending=Wo,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lm,this.blendDst=Om,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=tl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const s=e[n];if(s===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const l=this[n];if(l===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[n]=s}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Wo&&(s.blending=this.blending),this.side!==js&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Lm&&(s.blendSrc=this.blendSrc),this.blendDst!==Om&&(s.blendDst=this.blendDst),this.blendEquation!==Tr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==tl&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dx&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==To&&(s.stencilFail=this.stencilFail),this.stencilZFail!==To&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==To&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}if(n){const c=l(e.textures),d=l(e.images);c.length>0&&(s.textures=c),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let s=null;if(n!==null){const l=n.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=n[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Gb extends qs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.combine=Mb,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new ne,pf=new ct;class Oi{constructor(e,n,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=s,this.usage=vg,this.updateRanges=[],this.gpuType=Va,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,s){e*=this.itemSize,s*=n.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=n.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)pf.fromBufferAttribute(this,n),pf.applyMatrix3(e),this.setXY(n,pf.x,pf.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)hn.fromBufferAttribute(this,n),hn.applyMatrix3(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let n=0,s=this.count;n<s;n++)hn.fromBufferAttribute(this,n),hn.applyMatrix4(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let n=0,s=this.count;n<s;n++)hn.fromBufferAttribute(this,n),hn.applyNormalMatrix(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let n=0,s=this.count;n<s;n++)hn.fromBufferAttribute(this,n),hn.transformDirection(e),this.setXYZ(n,hn.x,hn.y,hn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let s=this.array[e*this.itemSize+n];return this.normalized&&(s=Zi(s,this.array)),s}setComponent(e,n,s){return this.normalized&&(s=jt(s,this.array)),this.array[e*this.itemSize+n]=s,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Zi(n,this.array)),n}setX(e,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Zi(n,this.array)),n}setY(e,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Zi(n,this.array)),n}setZ(e,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Zi(n,this.array)),n}setW(e,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,s){return e*=this.itemSize,this.normalized&&(n=jt(n,this.array),s=jt(s,this.array)),this.array[e+0]=n,this.array[e+1]=s,this}setXYZ(e,n,s,l){return e*=this.itemSize,this.normalized&&(n=jt(n,this.array),s=jt(s,this.array),l=jt(l,this.array)),this.array[e+0]=n,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,n,s,l,c){return e*=this.itemSize,this.normalized&&(n=jt(n,this.array),s=jt(s,this.array),l=jt(l,this.array),c=jt(c,this.array)),this.array[e+0]=n,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vg&&(e.usage=this.usage),e}}class jb extends Oi{constructor(e,n,s){super(new Uint16Array(e),n,s)}}class Xb extends Oi{constructor(e,n,s){super(new Uint32Array(e),n,s)}}class gi extends Oi{constructor(e,n,s){super(new Float32Array(e),n,s)}}let l2=0;const Ri=new $t,cm=new yn,Io=new ne,pi=new Lr,rc=new Lr,An=new ne;class _i extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fb(e)?Xb:jb)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,s=0){this.groups.push({start:e,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new yt().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,n,s){return Ri.makeTranslation(e,n,s),this.applyMatrix4(Ri),this}scale(e,n,s){return Ri.makeScale(e,n,s),this.applyMatrix4(Ri),this}lookAt(e){return cm.lookAt(e),cm.updateMatrix(),this.applyMatrix4(cm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new gi(s,3))}else{for(let s=0,l=n.count;s<l;s++){const c=e[s];n.setXYZ(s,c.x,c.y,c.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let s=0,l=n.length;s<l;s++){const c=n[s];pi.setFromBufferAttribute(c),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const s=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),n)for(let c=0,d=n.length;c<d;c++){const h=n[c];rc.setFromBufferAttribute(h),this.morphTargetsRelative?(An.addVectors(pi.min,rc.min),pi.expandByPoint(An),An.addVectors(pi.max,rc.max),pi.expandByPoint(An)):(pi.expandByPoint(rc.min),pi.expandByPoint(rc.max))}pi.getCenter(s);let l=0;for(let c=0,d=e.count;c<d;c++)An.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(An));if(n)for(let c=0,d=n.length;c<d;c++){const h=n[c],p=this.morphTargetsRelative;for(let m=0,g=h.count;m<g;m++)An.fromBufferAttribute(h,m),p&&(Io.fromBufferAttribute(e,m),An.add(Io)),l=Math.max(l,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=n.position,l=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oi(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let W=0;W<s.count;W++)h[W]=new ne,p[W]=new ne;const m=new ne,g=new ne,_=new ne,y=new ct,b=new ct,T=new ct,w=new ne,S=new ne;function x(W,D,N){m.fromBufferAttribute(s,W),g.fromBufferAttribute(s,D),_.fromBufferAttribute(s,N),y.fromBufferAttribute(c,W),b.fromBufferAttribute(c,D),T.fromBufferAttribute(c,N),g.sub(m),_.sub(m),b.sub(y),T.sub(y);const k=1/(b.x*T.y-T.x*b.y);isFinite(k)&&(w.copy(g).multiplyScalar(T.y).addScaledVector(_,-b.y).multiplyScalar(k),S.copy(_).multiplyScalar(b.x).addScaledVector(g,-T.x).multiplyScalar(k),h[W].add(w),h[D].add(w),h[N].add(w),p[W].add(S),p[D].add(S),p[N].add(S))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let W=0,D=I.length;W<D;++W){const N=I[W],k=N.start,fe=N.count;for(let oe=k,xe=k+fe;oe<xe;oe+=3)x(e.getX(oe+0),e.getX(oe+1),e.getX(oe+2))}const O=new ne,U=new ne,Z=new ne,G=new ne;function z(W){Z.fromBufferAttribute(l,W),G.copy(Z);const D=h[W];O.copy(D),O.sub(Z.multiplyScalar(Z.dot(D))).normalize(),U.crossVectors(G,D);const k=U.dot(p[W])<0?-1:1;d.setXYZW(W,O.x,O.y,O.z,k)}for(let W=0,D=I.length;W<D;++W){const N=I[W],k=N.start,fe=N.count;for(let oe=k,xe=k+fe;oe<xe;oe+=3)z(e.getX(oe+0)),z(e.getX(oe+1)),z(e.getX(oe+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Oi(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let y=0,b=s.count;y<b;y++)s.setXYZ(y,0,0,0);const l=new ne,c=new ne,d=new ne,h=new ne,p=new ne,m=new ne,g=new ne,_=new ne;if(e)for(let y=0,b=e.count;y<b;y+=3){const T=e.getX(y+0),w=e.getX(y+1),S=e.getX(y+2);l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,w),d.fromBufferAttribute(n,S),g.subVectors(d,c),_.subVectors(l,c),g.cross(_),h.fromBufferAttribute(s,T),p.fromBufferAttribute(s,w),m.fromBufferAttribute(s,S),h.add(g),p.add(g),m.add(g),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(w,p.x,p.y,p.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let y=0,b=n.count;y<b;y+=3)l.fromBufferAttribute(n,y+0),c.fromBufferAttribute(n,y+1),d.fromBufferAttribute(n,y+2),g.subVectors(d,c),_.subVectors(l,c),g.cross(_),s.setXYZ(y+0,g.x,g.y,g.z),s.setXYZ(y+1,g.x,g.y,g.z),s.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,s=e.count;n<s;n++)An.fromBufferAttribute(e,n),An.normalize(),e.setXYZ(n,An.x,An.y,An.z)}toNonIndexed(){function e(h,p){const m=h.array,g=h.itemSize,_=h.normalized,y=new m.constructor(p.length*g);let b=0,T=0;for(let w=0,S=p.length;w<S;w++){h.isInterleavedBufferAttribute?b=p[w]*h.data.stride+h.offset:b=p[w]*g;for(let x=0;x<g;x++)y[T++]=m[b++]}return new Oi(y,g,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new _i,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=e(p,s);n.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let g=0,_=m.length;g<_;g++){const y=m[g],b=e(y,s);p.push(b)}n.morphAttributes[h]=p}n.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let _=0,y=m.length;_<y;_++){const b=m[_];g.push(b.toJSON(e.data))}g.length>0&&(l[p]=g,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(n));const l=e.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(n))}const c=e.morphAttributes;for(const m in c){const g=[],_=c[m];for(let y=0,b=_.length;y<b;y++)g.push(_[y].clone(n));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,g=d.length;m<g;m++){const _=d[m];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zx=new $t,yr=new Cc,mf=new wc,Kx=new ne,gf=new ne,_f=new ne,vf=new ne,um=new ne,yf=new ne,Qx=new ne,xf=new ne;class ma extends yn{constructor(e=new _i,n=new Gb){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const l=n[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,n){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,d=s.morphTargetsRelative;n.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(c&&h){yf.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=h[p],_=c[p];g!==0&&(um.fromBufferAttribute(_,e),d?yf.addScaledVector(um,g):yf.addScaledVector(um.sub(n),g))}n.add(yf)}return n}raycast(e,n){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),mf.copy(s.boundingSphere),mf.applyMatrix4(c),yr.copy(e.ray).recast(e.near),!(mf.containsPoint(yr.origin)===!1&&(yr.intersectSphere(mf,Kx)===null||yr.origin.distanceToSquared(Kx)>(e.far-e.near)**2))&&(Zx.copy(c).invert(),yr.copy(e.ray).applyMatrix4(Zx),!(s.boundingBox!==null&&yr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,n,yr)))}_computeIntersections(e,n,s){let l;const c=this.geometry,d=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,_=c.attributes.normal,y=c.groups,b=c.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,w=y.length;T<w;T++){const S=y[T],x=d[S.materialIndex],I=Math.max(S.start,b.start),O=Math.min(h.count,Math.min(S.start+S.count,b.start+b.count));for(let U=I,Z=O;U<Z;U+=3){const G=h.getX(U),z=h.getX(U+1),W=h.getX(U+2);l=Sf(this,x,e,s,m,g,_,G,z,W),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,n.push(l))}}else{const T=Math.max(0,b.start),w=Math.min(h.count,b.start+b.count);for(let S=T,x=w;S<x;S+=3){const I=h.getX(S),O=h.getX(S+1),U=h.getX(S+2);l=Sf(this,d,e,s,m,g,_,I,O,U),l&&(l.faceIndex=Math.floor(S/3),n.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let T=0,w=y.length;T<w;T++){const S=y[T],x=d[S.materialIndex],I=Math.max(S.start,b.start),O=Math.min(p.count,Math.min(S.start+S.count,b.start+b.count));for(let U=I,Z=O;U<Z;U+=3){const G=U,z=U+1,W=U+2;l=Sf(this,x,e,s,m,g,_,G,z,W),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,n.push(l))}}else{const T=Math.max(0,b.start),w=Math.min(p.count,b.start+b.count);for(let S=T,x=w;S<x;S+=3){const I=S,O=S+1,U=S+2;l=Sf(this,d,e,s,m,g,_,I,O,U),l&&(l.faceIndex=Math.floor(S/3),n.push(l))}}}}function c2(a,e,n,s,l,c,d,h){let p;if(e.side===ni?p=s.intersectTriangle(d,c,l,!0,h):p=s.intersectTriangle(l,c,d,e.side===js,h),p===null)return null;xf.copy(h),xf.applyMatrix4(a.matrixWorld);const m=n.ray.origin.distanceTo(xf);return m<n.near||m>n.far?null:{distance:m,point:xf.clone(),object:a}}function Sf(a,e,n,s,l,c,d,h,p,m){a.getVertexPosition(h,gf),a.getVertexPosition(p,_f),a.getVertexPosition(m,vf);const g=c2(a,e,n,s,gf,_f,vf,Qx);if(g){const _=new ne;Ui.getBarycoord(Qx,gf,_f,vf,_),l&&(g.uv=Ui.getInterpolatedAttribute(l,h,p,m,_,new ct)),c&&(g.uv1=Ui.getInterpolatedAttribute(c,h,p,m,_,new ct)),d&&(g.normal=Ui.getInterpolatedAttribute(d,h,p,m,_,new ne),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const y={a:h,b:p,c:m,normal:new ne,materialIndex:0};Ui.getNormal(gf,_f,vf,y.normal),g.face=y,g.barycoord=_}return g}class Rc extends _i{constructor(e=1,n=1,s=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:s,widthSegments:l,heightSegments:c,depthSegments:d};const h=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const p=[],m=[],g=[],_=[];let y=0,b=0;T("z","y","x",-1,-1,s,n,e,d,c,0),T("z","y","x",1,-1,s,n,-e,d,c,1),T("x","z","y",1,1,e,s,n,l,d,2),T("x","z","y",1,-1,e,s,-n,l,d,3),T("x","y","z",1,-1,e,n,s,l,c,4),T("x","y","z",-1,-1,e,n,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new gi(m,3)),this.setAttribute("normal",new gi(g,3)),this.setAttribute("uv",new gi(_,2));function T(w,S,x,I,O,U,Z,G,z,W,D){const N=U/z,k=Z/W,fe=U/2,oe=Z/2,xe=G/2,pe=z+1,K=W+1;let H=0,F=0;const ue=new ne;for(let be=0;be<K;be++){const Ne=be*k-oe;for(let Be=0;Be<pe;Be++){const Ke=Be*N-fe;ue[w]=Ke*I,ue[S]=Ne*O,ue[x]=xe,m.push(ue.x,ue.y,ue.z),ue[w]=0,ue[S]=0,ue[x]=G>0?1:-1,g.push(ue.x,ue.y,ue.z),_.push(Be/z),_.push(1-be/W),H+=1}}for(let be=0;be<W;be++)for(let Ne=0;Ne<z;Ne++){const Be=y+Ne+pe*be,Ke=y+Ne+pe*(be+1),R=y+(Ne+1)+pe*(be+1),X=y+(Ne+1)+pe*be;p.push(Be,Ke,X),p.push(Ke,R,X),F+=6}h.addGroup(b,F,D),b+=F,y+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rc(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function rl(a){const e={};for(const n in a){e[n]={};for(const s in a[n]){const l=a[n][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][s]=null):e[n][s]=l.clone():Array.isArray(l)?e[n][s]=l.slice():e[n][s]=l}}return e}function qn(a){const e={};for(let n=0;n<a.length;n++){const s=rl(a[n]);for(const l in s)e[l]=s[l]}return e}function u2(a){const e=[];for(let n=0;n<a.length;n++)e.push(a[n].clone());return e}function qb(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}const f2={clone:rl,merge:qn};var d2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xs extends qs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d2,this.fragmentShader=h2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rl(e.uniforms),this.uniformsGroups=u2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?n.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?n.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?n.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?n.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?n.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?n.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?n.uniforms[l]={type:"m4",value:d.toArray()}:n.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(n.extensions=s),n}}class Wb extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ga}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ls=new ne,Jx=new ct,$x=new ct;class Di extends Wb{constructor(e=50,n=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Sc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,s){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,n){return this.getViewBounds(e,Jx,$x),n.subVectors($x,Jx)}setViewOffset(e,n,s,l,c,d){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(gc*.5*this.fov)/this.zoom,s=2*n,l=this.aspect*s,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;c+=d.offsetX*l/p,n-=d.offsetY*s/m,l*=d.width/p,s*=d.height/m}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,n,n-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Po=-90,zo=1;class p2 extends yn{constructor(e,n,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Di(Po,zo,e,n);l.layers=this.layers,this.add(l);const c=new Di(Po,zo,e,n);c.layers=this.layers,this.add(c);const d=new Di(Po,zo,e,n);d.layers=this.layers,this.add(d);const h=new Di(Po,zo,e,n);h.layers=this.layers,this.add(h);const p=new Di(Po,zo,e,n);p.layers=this.layers,this.add(p);const m=new Di(Po,zo,e,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[s,l,c,d,h,p]=n;for(const m of n)this.remove(m);if(e===Ga)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Wf)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of n)this.add(m),m.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,h,p,m,g]=this.children,_=e.getRenderTarget(),y=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(n,c),e.setRenderTarget(s,1,l),e.render(n,d),e.setRenderTarget(s,2,l),e.render(n,h),e.setRenderTarget(s,3,l),e.render(n,p),e.setRenderTarget(s,4,l),e.render(n,m),s.texture.generateMipmaps=w,e.setRenderTarget(s,5,l),e.render(n,g),e.setRenderTarget(_,y,b),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Yb extends Wn{constructor(e,n,s,l,c,d,h,p,m,g){e=e!==void 0?e:[],n=n!==void 0?n:nl,super(e,n,s,l,c,d,h,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class m2 extends Dr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Yb(l,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Ki}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Rc(5,5,5),c=new Xs({name:"CubemapFromEquirect",uniforms:rl(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ni,blending:Hs});c.uniforms.tEquirect.value=n;const d=new ma(l,c),h=n.minFilter;return n.minFilter===Cr&&(n.minFilter=Ki),new p2(1,10,this).update(e,d),n.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,n,s,l){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(n,s,l);e.setRenderTarget(c)}}const fm=new ne,g2=new ne,_2=new yt;class Is{constructor(e=new ne(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,s,l){return this.normal.set(e,n,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,s){const l=fm.subVectors(s,n).cross(g2.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const s=e.delta(fm),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:n.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return n<0&&s>0||s<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const s=n||_2.getNormalMatrix(e),l=this.coplanarPoint(fm).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xr=new wc,bf=new ne;class jg{constructor(e=new Is,n=new Is,s=new Is,l=new Is,c=new Is,d=new Is){this.planes=[e,n,s,l,c,d]}set(e,n,s,l,c,d){const h=this.planes;return h[0].copy(e),h[1].copy(n),h[2].copy(s),h[3].copy(l),h[4].copy(c),h[5].copy(d),this}copy(e){const n=this.planes;for(let s=0;s<6;s++)n[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,n=Ga){const s=this.planes,l=e.elements,c=l[0],d=l[1],h=l[2],p=l[3],m=l[4],g=l[5],_=l[6],y=l[7],b=l[8],T=l[9],w=l[10],S=l[11],x=l[12],I=l[13],O=l[14],U=l[15];if(s[0].setComponents(p-c,y-m,S-b,U-x).normalize(),s[1].setComponents(p+c,y+m,S+b,U+x).normalize(),s[2].setComponents(p+d,y+g,S+T,U+I).normalize(),s[3].setComponents(p-d,y-g,S-T,U-I).normalize(),s[4].setComponents(p-h,y-_,S-w,U-O).normalize(),n===Ga)s[5].setComponents(p+h,y+_,S+w,U+O).normalize();else if(n===Wf)s[5].setComponents(h,_,w,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){return xr.center.set(0,0,0),xr.radius=.7071067811865476,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){const n=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const n=this.planes;for(let s=0;s<6;s++){const l=n[s];if(bf.x=l.normal.x>0?e.max.x:e.min.x,bf.y=l.normal.y>0?e.max.y:e.min.y,bf.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(bf)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Zb(){let a=null,e=!1,n=null,s=null;function l(c,d){n(c,d),s=a.requestAnimationFrame(l)}return{start:function(){e!==!0&&n!==null&&(s=a.requestAnimationFrame(l),e=!0)},stop:function(){a.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){n=c},setContext:function(c){a=c}}}function v2(a){const e=new WeakMap;function n(h,p){const m=h.array,g=h.usage,_=m.byteLength,y=a.createBuffer();a.bindBuffer(p,y),a.bufferData(p,m,g),h.onUploadCallback();let b;if(m instanceof Float32Array)b=a.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?b=a.HALF_FLOAT:b=a.UNSIGNED_SHORT;else if(m instanceof Int16Array)b=a.SHORT;else if(m instanceof Uint32Array)b=a.UNSIGNED_INT;else if(m instanceof Int32Array)b=a.INT;else if(m instanceof Int8Array)b=a.BYTE;else if(m instanceof Uint8Array)b=a.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)b=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:b,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:_}}function s(h,p,m){const g=p.array,_=p.updateRanges;if(a.bindBuffer(m,h),_.length===0)a.bufferSubData(m,0,g);else{_.sort((b,T)=>b.start-T.start);let y=0;for(let b=1;b<_.length;b++){const T=_[y],w=_[b];w.start<=T.start+T.count+1?T.count=Math.max(T.count,w.start+w.count-T.start):(++y,_[y]=w)}_.length=y+1;for(let b=0,T=_.length;b<T;b++){const w=_[b];a.bufferSubData(m,w.start*g.BYTES_PER_ELEMENT,g,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(a.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=e.get(h);(!g||g.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,n(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,p),m.version=h.version}}return{get:l,remove:c,update:d}}class cd extends _i{constructor(e=1,n=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:s,heightSegments:l};const c=e/2,d=n/2,h=Math.floor(s),p=Math.floor(l),m=h+1,g=p+1,_=e/h,y=n/p,b=[],T=[],w=[],S=[];for(let x=0;x<g;x++){const I=x*y-d;for(let O=0;O<m;O++){const U=O*_-c;T.push(U,-I,0),w.push(0,0,1),S.push(O/h),S.push(1-x/p)}}for(let x=0;x<p;x++)for(let I=0;I<h;I++){const O=I+m*x,U=I+m*(x+1),Z=I+1+m*(x+1),G=I+1+m*x;b.push(O,U,G),b.push(U,Z,G)}this.setIndex(b),this.setAttribute("position",new gi(T,3)),this.setAttribute("normal",new gi(w,3)),this.setAttribute("uv",new gi(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cd(e.width,e.height,e.widthSegments,e.heightSegments)}}var y2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x2=`#ifdef USE_ALPHAHASH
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
#endif`,S2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T2=`#ifdef USE_AOMAP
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
#endif`,A2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w2=`#ifdef USE_BATCHING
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
#endif`,C2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U2=`#ifdef USE_IRIDESCENCE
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
#endif`,L2=`#ifdef USE_BUMPMAP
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
#endif`,O2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,k2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V2=`#define PI 3.141592653589793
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
} // validated`,G2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,j2=`vec3 transformedNormal = objectNormal;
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
#endif`,X2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z2="gl_FragColor = linearToOutputTexel( gl_FragColor );",K2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q2=`#ifdef USE_ENVMAP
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
#endif`,J2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$2=`#ifdef USE_ENVMAP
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
#endif`,eC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tC=`#ifdef USE_ENVMAP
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
#endif`,nC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,aC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rC=`#ifdef USE_GRADIENTMAP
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
}`,oC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uC=`uniform bool receiveShadow;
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
#endif`,fC=`#ifdef USE_ENVMAP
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
#endif`,dC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gC=`PhysicalMaterial material;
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
#endif`,_C=`struct PhysicalMaterial {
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
}`,vC=`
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
#endif`,yC=`#if defined( RE_IndirectDiffuse )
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
#endif`,xC=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,SC=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bC=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EC=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MC=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,TC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,AC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,CC=`#if defined( USE_POINTS_UV )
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
#endif`,RC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,NC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,UC=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,LC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OC=`#ifdef USE_MORPHTARGETS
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
#endif`,IC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zC=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,BC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kC=`#ifdef USE_NORMALMAP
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
#endif`,VC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,GC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,XC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,WC=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,YC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,KC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,JC=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$C=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iR=`float getShadowMask() {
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
}`,aR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sR=`#ifdef USE_SKINNING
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
#endif`,rR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oR=`#ifdef USE_SKINNING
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
#endif`,lR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dR=`#ifdef USE_TRANSMISSION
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
#endif`,hR=`#ifdef USE_TRANSMISSION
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
#endif`,pR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_R=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yR=`uniform sampler2D t2D;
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
}`,xR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SR=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ER=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MR=`#include <common>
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
}`,TR=`#if DEPTH_PACKING == 3200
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
}`,AR=`#define DISTANCE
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
}`,wR=`#define DISTANCE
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
}`,CR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,RR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NR=`uniform float scale;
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
}`,DR=`uniform vec3 diffuse;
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
}`,UR=`#include <common>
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
}`,LR=`uniform vec3 diffuse;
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
}`,OR=`#define LAMBERT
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
}`,IR=`#define LAMBERT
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
}`,PR=`#define MATCAP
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
}`,zR=`#define MATCAP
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
}`,BR=`#define NORMAL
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
}`,FR=`#define NORMAL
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
}`,HR=`#define PHONG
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
}`,kR=`#define PHONG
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
}`,VR=`#define STANDARD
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
}`,GR=`#define STANDARD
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
}`,jR=`#define TOON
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
}`,XR=`#define TOON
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
}`,qR=`uniform float size;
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
}`,WR=`uniform vec3 diffuse;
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
}`,YR=`#include <common>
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
}`,ZR=`uniform vec3 color;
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
}`,KR=`uniform float rotation;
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
}`,QR=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:y2,alphahash_pars_fragment:x2,alphamap_fragment:S2,alphamap_pars_fragment:b2,alphatest_fragment:E2,alphatest_pars_fragment:M2,aomap_fragment:T2,aomap_pars_fragment:A2,batching_pars_vertex:w2,batching_vertex:C2,begin_vertex:R2,beginnormal_vertex:N2,bsdfs:D2,iridescence_fragment:U2,bumpmap_pars_fragment:L2,clipping_planes_fragment:O2,clipping_planes_pars_fragment:I2,clipping_planes_pars_vertex:P2,clipping_planes_vertex:z2,color_fragment:B2,color_pars_fragment:F2,color_pars_vertex:H2,color_vertex:k2,common:V2,cube_uv_reflection_fragment:G2,defaultnormal_vertex:j2,displacementmap_pars_vertex:X2,displacementmap_vertex:q2,emissivemap_fragment:W2,emissivemap_pars_fragment:Y2,colorspace_fragment:Z2,colorspace_pars_fragment:K2,envmap_fragment:Q2,envmap_common_pars_fragment:J2,envmap_pars_fragment:$2,envmap_pars_vertex:eC,envmap_physical_pars_fragment:fC,envmap_vertex:tC,fog_vertex:nC,fog_pars_vertex:iC,fog_fragment:aC,fog_pars_fragment:sC,gradientmap_pars_fragment:rC,lightmap_pars_fragment:oC,lights_lambert_fragment:lC,lights_lambert_pars_fragment:cC,lights_pars_begin:uC,lights_toon_fragment:dC,lights_toon_pars_fragment:hC,lights_phong_fragment:pC,lights_phong_pars_fragment:mC,lights_physical_fragment:gC,lights_physical_pars_fragment:_C,lights_fragment_begin:vC,lights_fragment_maps:yC,lights_fragment_end:xC,logdepthbuf_fragment:SC,logdepthbuf_pars_fragment:bC,logdepthbuf_pars_vertex:EC,logdepthbuf_vertex:MC,map_fragment:TC,map_pars_fragment:AC,map_particle_fragment:wC,map_particle_pars_fragment:CC,metalnessmap_fragment:RC,metalnessmap_pars_fragment:NC,morphinstance_vertex:DC,morphcolor_vertex:UC,morphnormal_vertex:LC,morphtarget_pars_vertex:OC,morphtarget_vertex:IC,normal_fragment_begin:PC,normal_fragment_maps:zC,normal_pars_fragment:BC,normal_pars_vertex:FC,normal_vertex:HC,normalmap_pars_fragment:kC,clearcoat_normal_fragment_begin:VC,clearcoat_normal_fragment_maps:GC,clearcoat_pars_fragment:jC,iridescence_pars_fragment:XC,opaque_fragment:qC,packing:WC,premultiplied_alpha_fragment:YC,project_vertex:ZC,dithering_fragment:KC,dithering_pars_fragment:QC,roughnessmap_fragment:JC,roughnessmap_pars_fragment:$C,shadowmap_pars_fragment:eR,shadowmap_pars_vertex:tR,shadowmap_vertex:nR,shadowmask_pars_fragment:iR,skinbase_vertex:aR,skinning_pars_vertex:sR,skinning_vertex:rR,skinnormal_vertex:oR,specularmap_fragment:lR,specularmap_pars_fragment:cR,tonemapping_fragment:uR,tonemapping_pars_fragment:fR,transmission_fragment:dR,transmission_pars_fragment:hR,uv_pars_fragment:pR,uv_pars_vertex:mR,uv_vertex:gR,worldpos_vertex:_R,background_vert:vR,background_frag:yR,backgroundCube_vert:xR,backgroundCube_frag:SR,cube_vert:bR,cube_frag:ER,depth_vert:MR,depth_frag:TR,distanceRGBA_vert:AR,distanceRGBA_frag:wR,equirect_vert:CR,equirect_frag:RR,linedashed_vert:NR,linedashed_frag:DR,meshbasic_vert:UR,meshbasic_frag:LR,meshlambert_vert:OR,meshlambert_frag:IR,meshmatcap_vert:PR,meshmatcap_frag:zR,meshnormal_vert:BR,meshnormal_frag:FR,meshphong_vert:HR,meshphong_frag:kR,meshphysical_vert:VR,meshphysical_frag:GR,meshtoon_vert:jR,meshtoon_frag:XR,points_vert:qR,points_frag:WR,shadow_vert:YR,shadow_frag:ZR,sprite_vert:KR,sprite_frag:QR},ke={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},pa={basic:{uniforms:qn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:qn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Rt(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:qn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:qn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:qn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Rt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:qn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:qn([ke.points,ke.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:qn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:qn([ke.common,ke.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:qn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:qn([ke.sprite,ke.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:qn([ke.common,ke.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:qn([ke.lights,ke.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};pa.physical={uniforms:qn([pa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const Ef={r:0,b:0,g:0},Sr=new _a,JR=new $t;function $R(a,e,n,s,l,c,d){const h=new Rt(0);let p=c===!0?0:1,m,g,_=null,y=0,b=null;function T(I){let O=I.isScene===!0?I.background:null;return O&&O.isTexture&&(O=(I.backgroundBlurriness>0?n:e).get(O)),O}function w(I){let O=!1;const U=T(I);U===null?x(h,p):U&&U.isColor&&(x(U,1),O=!0);const Z=a.xr.getEnvironmentBlendMode();Z==="additive"?s.buffers.color.setClear(0,0,0,1,d):Z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(a.autoClear||O)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function S(I,O){const U=T(O);U&&(U.isCubeTexture||U.mapping===od)?(g===void 0&&(g=new ma(new Rc(1,1,1),new Xs({name:"BackgroundCubeMaterial",uniforms:rl(pa.backgroundCube.uniforms),vertexShader:pa.backgroundCube.vertexShader,fragmentShader:pa.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(Z,G,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),Sr.copy(O.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),g.material.uniforms.envMap.value=U,g.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(JR.makeRotationFromEuler(Sr)),g.material.toneMapped=Ot.getTransfer(U.colorSpace)!==qt,(_!==U||y!==U.version||b!==a.toneMapping)&&(g.material.needsUpdate=!0,_=U,y=U.version,b=a.toneMapping),g.layers.enableAll(),I.unshift(g,g.geometry,g.material,0,0,null)):U&&U.isTexture&&(m===void 0&&(m=new ma(new cd(2,2),new Xs({name:"BackgroundMaterial",uniforms:rl(pa.background.uniforms),vertexShader:pa.background.vertexShader,fragmentShader:pa.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=U,m.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,m.material.toneMapped=Ot.getTransfer(U.colorSpace)!==qt,U.matrixAutoUpdate===!0&&U.updateMatrix(),m.material.uniforms.uvTransform.value.copy(U.matrix),(_!==U||y!==U.version||b!==a.toneMapping)&&(m.material.needsUpdate=!0,_=U,y=U.version,b=a.toneMapping),m.layers.enableAll(),I.unshift(m,m.geometry,m.material,0,0,null))}function x(I,O){I.getRGB(Ef,qb(a)),s.buffers.color.setClear(Ef.r,Ef.g,Ef.b,O,d)}return{getClearColor:function(){return h},setClearColor:function(I,O=1){h.set(I),p=O,x(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(I){p=I,x(h,p)},render:w,addToRenderList:S}}function e3(a,e){const n=a.getParameter(a.MAX_VERTEX_ATTRIBS),s={},l=y(null);let c=l,d=!1;function h(N,k,fe,oe,xe){let pe=!1;const K=_(oe,fe,k);c!==K&&(c=K,m(c.object)),pe=b(N,oe,fe,xe),pe&&T(N,oe,fe,xe),xe!==null&&e.update(xe,a.ELEMENT_ARRAY_BUFFER),(pe||d)&&(d=!1,U(N,k,fe,oe),xe!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(xe).buffer))}function p(){return a.createVertexArray()}function m(N){return a.bindVertexArray(N)}function g(N){return a.deleteVertexArray(N)}function _(N,k,fe){const oe=fe.wireframe===!0;let xe=s[N.id];xe===void 0&&(xe={},s[N.id]=xe);let pe=xe[k.id];pe===void 0&&(pe={},xe[k.id]=pe);let K=pe[oe];return K===void 0&&(K=y(p()),pe[oe]=K),K}function y(N){const k=[],fe=[],oe=[];for(let xe=0;xe<n;xe++)k[xe]=0,fe[xe]=0,oe[xe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:fe,attributeDivisors:oe,object:N,attributes:{},index:null}}function b(N,k,fe,oe){const xe=c.attributes,pe=k.attributes;let K=0;const H=fe.getAttributes();for(const F in H)if(H[F].location>=0){const be=xe[F];let Ne=pe[F];if(Ne===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(Ne=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(Ne=N.instanceColor)),be===void 0||be.attribute!==Ne||Ne&&be.data!==Ne.data)return!0;K++}return c.attributesNum!==K||c.index!==oe}function T(N,k,fe,oe){const xe={},pe=k.attributes;let K=0;const H=fe.getAttributes();for(const F in H)if(H[F].location>=0){let be=pe[F];be===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(be=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(be=N.instanceColor));const Ne={};Ne.attribute=be,be&&be.data&&(Ne.data=be.data),xe[F]=Ne,K++}c.attributes=xe,c.attributesNum=K,c.index=oe}function w(){const N=c.newAttributes;for(let k=0,fe=N.length;k<fe;k++)N[k]=0}function S(N){x(N,0)}function x(N,k){const fe=c.newAttributes,oe=c.enabledAttributes,xe=c.attributeDivisors;fe[N]=1,oe[N]===0&&(a.enableVertexAttribArray(N),oe[N]=1),xe[N]!==k&&(a.vertexAttribDivisor(N,k),xe[N]=k)}function I(){const N=c.newAttributes,k=c.enabledAttributes;for(let fe=0,oe=k.length;fe<oe;fe++)k[fe]!==N[fe]&&(a.disableVertexAttribArray(fe),k[fe]=0)}function O(N,k,fe,oe,xe,pe,K){K===!0?a.vertexAttribIPointer(N,k,fe,xe,pe):a.vertexAttribPointer(N,k,fe,oe,xe,pe)}function U(N,k,fe,oe){w();const xe=oe.attributes,pe=fe.getAttributes(),K=k.defaultAttributeValues;for(const H in pe){const F=pe[H];if(F.location>=0){let ue=xe[H];if(ue===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(ue=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(ue=N.instanceColor)),ue!==void 0){const be=ue.normalized,Ne=ue.itemSize,Be=e.get(ue);if(Be===void 0)continue;const Ke=Be.buffer,R=Be.type,X=Be.bytesPerElement,ge=R===a.INT||R===a.UNSIGNED_INT||ue.gpuType===Pg;if(ue.isInterleavedBufferAttribute){const de=ue.data,De=de.stride,Ue=ue.offset;if(de.isInstancedInterleavedBuffer){for(let He=0;He<F.locationSize;He++)x(F.location+He,de.meshPerAttribute);N.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let He=0;He<F.locationSize;He++)S(F.location+He);a.bindBuffer(a.ARRAY_BUFFER,Ke);for(let He=0;He<F.locationSize;He++)O(F.location+He,Ne/F.locationSize,R,be,De*X,(Ue+Ne/F.locationSize*He)*X,ge)}else{if(ue.isInstancedBufferAttribute){for(let de=0;de<F.locationSize;de++)x(F.location+de,ue.meshPerAttribute);N.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let de=0;de<F.locationSize;de++)S(F.location+de);a.bindBuffer(a.ARRAY_BUFFER,Ke);for(let de=0;de<F.locationSize;de++)O(F.location+de,Ne/F.locationSize,R,be,Ne*X,Ne/F.locationSize*de*X,ge)}}else if(K!==void 0){const be=K[H];if(be!==void 0)switch(be.length){case 2:a.vertexAttrib2fv(F.location,be);break;case 3:a.vertexAttrib3fv(F.location,be);break;case 4:a.vertexAttrib4fv(F.location,be);break;default:a.vertexAttrib1fv(F.location,be)}}}}I()}function Z(){W();for(const N in s){const k=s[N];for(const fe in k){const oe=k[fe];for(const xe in oe)g(oe[xe].object),delete oe[xe];delete k[fe]}delete s[N]}}function G(N){if(s[N.id]===void 0)return;const k=s[N.id];for(const fe in k){const oe=k[fe];for(const xe in oe)g(oe[xe].object),delete oe[xe];delete k[fe]}delete s[N.id]}function z(N){for(const k in s){const fe=s[k];if(fe[N.id]===void 0)continue;const oe=fe[N.id];for(const xe in oe)g(oe[xe].object),delete oe[xe];delete fe[N.id]}}function W(){D(),d=!0,c!==l&&(c=l,m(c.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:W,resetDefaultState:D,dispose:Z,releaseStatesOfGeometry:G,releaseStatesOfProgram:z,initAttributes:w,enableAttribute:S,disableUnusedAttributes:I}}function t3(a,e,n){let s;function l(m){s=m}function c(m,g){a.drawArrays(s,m,g),n.update(g,s,1)}function d(m,g,_){_!==0&&(a.drawArraysInstanced(s,m,g,_),n.update(g,s,_))}function h(m,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,g,0,_);let b=0;for(let T=0;T<_;T++)b+=g[T];n.update(b,s,1)}function p(m,g,_,y){if(_===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let T=0;T<m.length;T++)d(m[T],g[T],y[T]);else{b.multiDrawArraysInstancedWEBGL(s,m,0,g,0,y,0,_);let T=0;for(let w=0;w<_;w++)T+=g[w]*y[w];n.update(T,s,1)}}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function n3(a,e,n,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");l=a.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(z){return!(z!==Qi&&s.convert(z)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(z){const W=z===Ac&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Za&&s.convert(z)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Va&&!W)}function p(z){if(z==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const _=n.logarithmicDepthBuffer===!0,y=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),b=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),T=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=a.getParameter(a.MAX_TEXTURE_SIZE),S=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),x=a.getParameter(a.MAX_VERTEX_ATTRIBS),I=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),O=a.getParameter(a.MAX_VARYING_VECTORS),U=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),Z=T>0,G=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:_,reverseDepthBuffer:y,maxTextures:b,maxVertexTextures:T,maxTextureSize:w,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:I,maxVaryings:O,maxFragmentUniforms:U,vertexTextures:Z,maxSamples:G}}function i3(a){const e=this;let n=null,s=0,l=!1,c=!1;const d=new Is,h=new yt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,y){const b=_.length!==0||y||s!==0||l;return l=y,s=_.length,b},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,y){n=g(_,y,0)},this.setState=function(_,y,b){const T=_.clippingPlanes,w=_.clipIntersection,S=_.clipShadows,x=a.get(_);if(!l||T===null||T.length===0||c&&!S)c?g(null):m();else{const I=c?0:s,O=I*4;let U=x.clippingState||null;p.value=U,U=g(T,y,O,b);for(let Z=0;Z!==O;++Z)U[Z]=n[Z];x.clippingState=U,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=I}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(_,y,b,T){const w=_!==null?_.length:0;let S=null;if(w!==0){if(S=p.value,T!==!0||S===null){const x=b+w*4,I=y.matrixWorldInverse;h.getNormalMatrix(I),(S===null||S.length<x)&&(S=new Float32Array(x));for(let O=0,U=b;O!==w;++O,U+=4)d.copy(_[O]).applyMatrix4(I,h),d.normal.toArray(S,U),S[U+3]=d.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,S}}function a3(a){let e=new WeakMap;function n(d,h){return h===Vm?d.mapping=nl:h===Gm&&(d.mapping=il),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Vm||h===Gm)if(e.has(d)){const p=e.get(d).texture;return n(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const m=new m2(p.height);return m.fromEquirectangularTexture(a,d),e.set(d,m),d.addEventListener("dispose",l),n(m.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}class Kb extends Wb{constructor(e=-1,n=1,s=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=s,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,s,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,d=s+e,h=l+n,p=l-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,d=c+m*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const jo=4,eS=[.125,.215,.35,.446,.526,.582],Ar=20,dm=new Kb,tS=new Rt;let hm=null,pm=0,mm=0,gm=!1;const Er=(1+Math.sqrt(5))/2,Bo=1/Er,nS=[new ne(-Er,Bo,0),new ne(Er,Bo,0),new ne(-Bo,0,Er),new ne(Bo,0,Er),new ne(0,Er,-Bo),new ne(0,Er,Bo),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class iS{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,s=.1,l=100){hm=this._renderer.getRenderTarget(),pm=this._renderer.getActiveCubeFace(),mm=this._renderer.getActiveMipmapLevel(),gm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,s,l,c),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hm,pm,mm),this._renderer.xr.enabled=gm,e.scissorTest=!1,Mf(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===nl||e.mapping===il?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hm=this._renderer.getRenderTarget(),pm=this._renderer.getActiveCubeFace(),mm=this._renderer.getActiveMipmapLevel(),gm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=n||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,s={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:Ac,format:Qi,colorSpace:ul,depthBuffer:!1},l=aS(e,n,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=aS(e,n,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s3(c)),this._blurMaterial=r3(c,e,n)}return l}_compileMaterial(e){const n=new ma(this._lodPlanes[0],e);this._renderer.compile(n,dm)}_sceneToCubeUV(e,n,s,l){const h=new Di(90,1,n,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,_=g.autoClear,y=g.toneMapping;g.getClearColor(tS),g.toneMapping=ks,g.autoClear=!1;const b=new Gb({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1}),T=new ma(new Rc,b);let w=!1;const S=e.background;S?S.isColor&&(b.color.copy(S),e.background=null,w=!0):(b.color.copy(tS),w=!0);for(let x=0;x<6;x++){const I=x%3;I===0?(h.up.set(0,p[x],0),h.lookAt(m[x],0,0)):I===1?(h.up.set(0,0,p[x]),h.lookAt(0,m[x],0)):(h.up.set(0,p[x],0),h.lookAt(0,0,m[x]));const O=this._cubeSize;Mf(l,I*O,x>2?O:0,O,O),g.setRenderTarget(l),w&&g.render(T,h),g.render(e,h)}T.geometry.dispose(),T.material.dispose(),g.toneMapping=y,g.autoClear=_,e.background=S}_textureToCubeUV(e,n){const s=this._renderer,l=e.mapping===nl||e.mapping===il;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=rS()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sS());const c=l?this._cubemapMaterial:this._equirectMaterial,d=new ma(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=e;const p=this._cubeSize;Mf(n,0,0,3*p,2*p),s.setRenderTarget(n),s.render(d,dm)}_applyPMREM(e){const n=this._renderer,s=n.autoClear;n.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=nS[(l-c-1)%nS.length];this._blur(e,c-1,c,d,h)}n.autoClear=s}_blur(e,n,s,l,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,n,s,l,"latitudinal",c),this._halfBlur(d,e,s,s,l,"longitudinal",c)}_halfBlur(e,n,s,l,c,d,h){const p=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,_=new ma(this._lodPlanes[l],m),y=m.uniforms,b=this._sizeLods[s]-1,T=isFinite(c)?Math.PI/(2*b):2*Math.PI/(2*Ar-1),w=c/T,S=isFinite(c)?1+Math.floor(g*w):Ar;S>Ar&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ar}`);const x=[];let I=0;for(let z=0;z<Ar;++z){const W=z/w,D=Math.exp(-W*W/2);x.push(D),z===0?I+=D:z<S&&(I+=2*D)}for(let z=0;z<x.length;z++)x[z]=x[z]/I;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=x,y.latitudinal.value=d==="latitudinal",h&&(y.poleAxis.value=h);const{_lodMax:O}=this;y.dTheta.value=T,y.mipInt.value=O-s;const U=this._sizeLods[l],Z=3*U*(l>O-jo?l-O+jo:0),G=4*(this._cubeSize-U);Mf(n,Z,G,3*U,2*U),p.setRenderTarget(n),p.render(_,dm)}}function s3(a){const e=[],n=[],s=[];let l=a;const c=a-jo+1+eS.length;for(let d=0;d<c;d++){const h=Math.pow(2,l);n.push(h);let p=1/h;d>a-jo?p=eS[d-a+jo-1]:d===0&&(p=0),s.push(p);const m=1/(h-2),g=-m,_=1+m,y=[g,g,_,g,_,_,g,g,_,_,g,_],b=6,T=6,w=3,S=2,x=1,I=new Float32Array(w*T*b),O=new Float32Array(S*T*b),U=new Float32Array(x*T*b);for(let G=0;G<b;G++){const z=G%3*2/3-1,W=G>2?0:-1,D=[z,W,0,z+2/3,W,0,z+2/3,W+1,0,z,W,0,z+2/3,W+1,0,z,W+1,0];I.set(D,w*T*G),O.set(y,S*T*G);const N=[G,G,G,G,G,G];U.set(N,x*T*G)}const Z=new _i;Z.setAttribute("position",new Oi(I,w)),Z.setAttribute("uv",new Oi(O,S)),Z.setAttribute("faceIndex",new Oi(U,x)),e.push(Z),l>jo&&l--}return{lodPlanes:e,sizeLods:n,sigmas:s}}function aS(a,e,n){const s=new Dr(a,e,n);return s.texture.mapping=od,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Mf(a,e,n,s,l){a.viewport.set(e,n,s,l),a.scissor.set(e,n,s,l)}function r3(a,e,n){const s=new Float32Array(Ar),l=new ne(0,1,0);return new Xs({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Xg(),fragmentShader:`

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
		`,blending:Hs,depthTest:!1,depthWrite:!1})}function sS(){return new Xs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xg(),fragmentShader:`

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
		`,blending:Hs,depthTest:!1,depthWrite:!1})}function rS(){return new Xs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hs,depthTest:!1,depthWrite:!1})}function Xg(){return`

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
	`}function o3(a){let e=new WeakMap,n=null;function s(h){if(h&&h.isTexture){const p=h.mapping,m=p===Vm||p===Gm,g=p===nl||p===il;if(m||g){let _=e.get(h);const y=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==y)return n===null&&(n=new iS(a)),_=m?n.fromEquirectangular(h,_):n.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),_.texture;if(_!==void 0)return _.texture;{const b=h.image;return m&&b&&b.height>0||g&&b&&l(b)?(n===null&&(n=new iS(a)),_=m?n.fromEquirectangular(h):n.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),h.addEventListener("dispose",c),_.texture):null}}}return h}function l(h){let p=0;const m=6;for(let g=0;g<m;g++)h[g]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function l3(a){const e={};function n(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=a.getExtension(s)}return e[s]=l,l}return{has:function(s){return n(s)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(s){const l=n(s);return l===null&&fc("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function c3(a,e,n,s){const l={},c=new WeakMap;function d(_){const y=_.target;y.index!==null&&e.remove(y.index);for(const T in y.attributes)e.remove(y.attributes[T]);for(const T in y.morphAttributes){const w=y.morphAttributes[T];for(let S=0,x=w.length;S<x;S++)e.remove(w[S])}y.removeEventListener("dispose",d),delete l[y.id];const b=c.get(y);b&&(e.remove(b),c.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function h(_,y){return l[y.id]===!0||(y.addEventListener("dispose",d),l[y.id]=!0,n.memory.geometries++),y}function p(_){const y=_.attributes;for(const T in y)e.update(y[T],a.ARRAY_BUFFER);const b=_.morphAttributes;for(const T in b){const w=b[T];for(let S=0,x=w.length;S<x;S++)e.update(w[S],a.ARRAY_BUFFER)}}function m(_){const y=[],b=_.index,T=_.attributes.position;let w=0;if(b!==null){const I=b.array;w=b.version;for(let O=0,U=I.length;O<U;O+=3){const Z=I[O+0],G=I[O+1],z=I[O+2];y.push(Z,G,G,z,z,Z)}}else if(T!==void 0){const I=T.array;w=T.version;for(let O=0,U=I.length/3-1;O<U;O+=3){const Z=O+0,G=O+1,z=O+2;y.push(Z,G,G,z,z,Z)}}else return;const S=new(Fb(y)?Xb:jb)(y,1);S.version=w;const x=c.get(_);x&&e.remove(x),c.set(_,S)}function g(_){const y=c.get(_);if(y){const b=_.index;b!==null&&y.version<b.version&&m(_)}else m(_);return c.get(_)}return{get:h,update:p,getWireframeAttribute:g}}function u3(a,e,n){let s;function l(y){s=y}let c,d;function h(y){c=y.type,d=y.bytesPerElement}function p(y,b){a.drawElements(s,b,c,y*d),n.update(b,s,1)}function m(y,b,T){T!==0&&(a.drawElementsInstanced(s,b,c,y*d,T),n.update(b,s,T))}function g(y,b,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,b,0,c,y,0,T);let S=0;for(let x=0;x<T;x++)S+=b[x];n.update(S,s,1)}function _(y,b,T,w){if(T===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<y.length;x++)m(y[x]/d,b[x],w[x]);else{S.multiDrawElementsInstancedWEBGL(s,b,0,c,y,0,w,0,T);let x=0;for(let I=0;I<T;I++)x+=b[I]*w[I];n.update(x,s,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function f3(a){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,d,h){switch(n.calls++,d){case a.TRIANGLES:n.triangles+=h*(c/3);break;case a.LINES:n.lines+=h*(c/2);break;case a.LINE_STRIP:n.lines+=h*(c-1);break;case a.LINE_LOOP:n.lines+=h*c;break;case a.POINTS:n.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:l,update:s}}function d3(a,e,n){const s=new WeakMap,l=new rn;function c(d,h,p){const m=d.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=g!==void 0?g.length:0;let y=s.get(h);if(y===void 0||y.count!==_){let N=function(){W.dispose(),s.delete(h),h.removeEventListener("dispose",N)};var b=N;y!==void 0&&y.texture.dispose();const T=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],I=h.morphAttributes.normal||[],O=h.morphAttributes.color||[];let U=0;T===!0&&(U=1),w===!0&&(U=2),S===!0&&(U=3);let Z=h.attributes.position.count*U,G=1;Z>e.maxTextureSize&&(G=Math.ceil(Z/e.maxTextureSize),Z=e.maxTextureSize);const z=new Float32Array(Z*G*4*_),W=new kb(z,Z,G,_);W.type=Va,W.needsUpdate=!0;const D=U*4;for(let k=0;k<_;k++){const fe=x[k],oe=I[k],xe=O[k],pe=Z*G*4*k;for(let K=0;K<fe.count;K++){const H=K*D;T===!0&&(l.fromBufferAttribute(fe,K),z[pe+H+0]=l.x,z[pe+H+1]=l.y,z[pe+H+2]=l.z,z[pe+H+3]=0),w===!0&&(l.fromBufferAttribute(oe,K),z[pe+H+4]=l.x,z[pe+H+5]=l.y,z[pe+H+6]=l.z,z[pe+H+7]=0),S===!0&&(l.fromBufferAttribute(xe,K),z[pe+H+8]=l.x,z[pe+H+9]=l.y,z[pe+H+10]=l.z,z[pe+H+11]=xe.itemSize===4?l.w:1)}}y={count:_,texture:W,size:new ct(Z,G)},s.set(h,y),h.addEventListener("dispose",N)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(a,"morphTexture",d.morphTexture,n);else{let T=0;for(let S=0;S<m.length;S++)T+=m[S];const w=h.morphTargetsRelative?1:1-T;p.getUniforms().setValue(a,"morphTargetBaseInfluence",w),p.getUniforms().setValue(a,"morphTargetInfluences",m)}p.getUniforms().setValue(a,"morphTargetsTexture",y.texture,n),p.getUniforms().setValue(a,"morphTargetsTextureSize",y.size)}return{update:c}}function h3(a,e,n,s){let l=new WeakMap;function c(p){const m=s.render.frame,g=p.geometry,_=e.get(p,g);if(l.get(_)!==m&&(e.update(_),l.set(_,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==m&&(n.update(p.instanceMatrix,a.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,a.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return _}function d(){l=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:c,dispose:d}}class Qb extends Wn{constructor(e,n,s,l,c,d,h,p,m,g=Yo){if(g!==Yo&&g!==sl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===Yo&&(s=Nr),s===void 0&&g===sl&&(s=al),super(null,l,c,d,h,p,g,s,m),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=h!==void 0?h:$i,this.minFilter=p!==void 0?p:$i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Jb=new Wn,oS=new Qb(1,1),$b=new kb,eE=new $w,tE=new Yb,lS=[],cS=[],uS=new Float32Array(16),fS=new Float32Array(9),dS=new Float32Array(4);function fl(a,e,n){const s=a[0];if(s<=0||s>0)return a;const l=e*n;let c=lS[l];if(c===void 0&&(c=new Float32Array(l),lS[l]=c),e!==0){s.toArray(c,0);for(let d=1,h=0;d!==e;++d)h+=n,a[d].toArray(c,h)}return c}function xn(a,e){if(a.length!==e.length)return!1;for(let n=0,s=a.length;n<s;n++)if(a[n]!==e[n])return!1;return!0}function Sn(a,e){for(let n=0,s=e.length;n<s;n++)a[n]=e[n]}function ud(a,e){let n=cS[e];n===void 0&&(n=new Int32Array(e),cS[e]=n);for(let s=0;s!==e;++s)n[s]=a.allocateTextureUnit();return n}function p3(a,e){const n=this.cache;n[0]!==e&&(a.uniform1f(this.addr,e),n[0]=e)}function m3(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(xn(n,e))return;a.uniform2fv(this.addr,e),Sn(n,e)}}function g3(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(xn(n,e))return;a.uniform3fv(this.addr,e),Sn(n,e)}}function _3(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(xn(n,e))return;a.uniform4fv(this.addr,e),Sn(n,e)}}function v3(a,e){const n=this.cache,s=e.elements;if(s===void 0){if(xn(n,e))return;a.uniformMatrix2fv(this.addr,!1,e),Sn(n,e)}else{if(xn(n,s))return;dS.set(s),a.uniformMatrix2fv(this.addr,!1,dS),Sn(n,s)}}function y3(a,e){const n=this.cache,s=e.elements;if(s===void 0){if(xn(n,e))return;a.uniformMatrix3fv(this.addr,!1,e),Sn(n,e)}else{if(xn(n,s))return;fS.set(s),a.uniformMatrix3fv(this.addr,!1,fS),Sn(n,s)}}function x3(a,e){const n=this.cache,s=e.elements;if(s===void 0){if(xn(n,e))return;a.uniformMatrix4fv(this.addr,!1,e),Sn(n,e)}else{if(xn(n,s))return;uS.set(s),a.uniformMatrix4fv(this.addr,!1,uS),Sn(n,s)}}function S3(a,e){const n=this.cache;n[0]!==e&&(a.uniform1i(this.addr,e),n[0]=e)}function b3(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(xn(n,e))return;a.uniform2iv(this.addr,e),Sn(n,e)}}function E3(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(xn(n,e))return;a.uniform3iv(this.addr,e),Sn(n,e)}}function M3(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(xn(n,e))return;a.uniform4iv(this.addr,e),Sn(n,e)}}function T3(a,e){const n=this.cache;n[0]!==e&&(a.uniform1ui(this.addr,e),n[0]=e)}function A3(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(xn(n,e))return;a.uniform2uiv(this.addr,e),Sn(n,e)}}function w3(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(xn(n,e))return;a.uniform3uiv(this.addr,e),Sn(n,e)}}function C3(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(xn(n,e))return;a.uniform4uiv(this.addr,e),Sn(n,e)}}function R3(a,e,n){const s=this.cache,l=n.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l);let c;this.type===a.SAMPLER_2D_SHADOW?(oS.compareFunction=zb,c=oS):c=Jb,n.setTexture2D(e||c,l)}function N3(a,e,n){const s=this.cache,l=n.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),n.setTexture3D(e||eE,l)}function D3(a,e,n){const s=this.cache,l=n.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),n.setTextureCube(e||tE,l)}function U3(a,e,n){const s=this.cache,l=n.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),n.setTexture2DArray(e||$b,l)}function L3(a){switch(a){case 5126:return p3;case 35664:return m3;case 35665:return g3;case 35666:return _3;case 35674:return v3;case 35675:return y3;case 35676:return x3;case 5124:case 35670:return S3;case 35667:case 35671:return b3;case 35668:case 35672:return E3;case 35669:case 35673:return M3;case 5125:return T3;case 36294:return A3;case 36295:return w3;case 36296:return C3;case 35678:case 36198:case 36298:case 36306:case 35682:return R3;case 35679:case 36299:case 36307:return N3;case 35680:case 36300:case 36308:case 36293:return D3;case 36289:case 36303:case 36311:case 36292:return U3}}function O3(a,e){a.uniform1fv(this.addr,e)}function I3(a,e){const n=fl(e,this.size,2);a.uniform2fv(this.addr,n)}function P3(a,e){const n=fl(e,this.size,3);a.uniform3fv(this.addr,n)}function z3(a,e){const n=fl(e,this.size,4);a.uniform4fv(this.addr,n)}function B3(a,e){const n=fl(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,n)}function F3(a,e){const n=fl(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,n)}function H3(a,e){const n=fl(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,n)}function k3(a,e){a.uniform1iv(this.addr,e)}function V3(a,e){a.uniform2iv(this.addr,e)}function G3(a,e){a.uniform3iv(this.addr,e)}function j3(a,e){a.uniform4iv(this.addr,e)}function X3(a,e){a.uniform1uiv(this.addr,e)}function q3(a,e){a.uniform2uiv(this.addr,e)}function W3(a,e){a.uniform3uiv(this.addr,e)}function Y3(a,e){a.uniform4uiv(this.addr,e)}function Z3(a,e,n){const s=this.cache,l=e.length,c=ud(n,l);xn(s,c)||(a.uniform1iv(this.addr,c),Sn(s,c));for(let d=0;d!==l;++d)n.setTexture2D(e[d]||Jb,c[d])}function K3(a,e,n){const s=this.cache,l=e.length,c=ud(n,l);xn(s,c)||(a.uniform1iv(this.addr,c),Sn(s,c));for(let d=0;d!==l;++d)n.setTexture3D(e[d]||eE,c[d])}function Q3(a,e,n){const s=this.cache,l=e.length,c=ud(n,l);xn(s,c)||(a.uniform1iv(this.addr,c),Sn(s,c));for(let d=0;d!==l;++d)n.setTextureCube(e[d]||tE,c[d])}function J3(a,e,n){const s=this.cache,l=e.length,c=ud(n,l);xn(s,c)||(a.uniform1iv(this.addr,c),Sn(s,c));for(let d=0;d!==l;++d)n.setTexture2DArray(e[d]||$b,c[d])}function $3(a){switch(a){case 5126:return O3;case 35664:return I3;case 35665:return P3;case 35666:return z3;case 35674:return B3;case 35675:return F3;case 35676:return H3;case 5124:case 35670:return k3;case 35667:case 35671:return V3;case 35668:case 35672:return G3;case 35669:case 35673:return j3;case 5125:return X3;case 36294:return q3;case 36295:return W3;case 36296:return Y3;case 35678:case 36198:case 36298:case 36306:case 35682:return Z3;case 35679:case 36299:case 36307:return K3;case 35680:case 36300:case 36308:case 36293:return Q3;case 36289:case 36303:case 36311:case 36292:return J3}}class eN{constructor(e,n,s){this.id=e,this.addr=s,this.cache=[],this.type=n.type,this.setValue=L3(n.type)}}class tN{constructor(e,n,s){this.id=e,this.addr=s,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=$3(n.type)}}class nN{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,s){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const h=l[c];h.setValue(e,n[h.id],s)}}}const _m=/(\w+)(\])?(\[|\.)?/g;function hS(a,e){a.seq.push(e),a.map[e.id]=e}function iN(a,e,n){const s=a.name,l=s.length;for(_m.lastIndex=0;;){const c=_m.exec(s),d=_m.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===l){hS(n,m===void 0?new eN(h,a,e):new tN(h,a,e));break}else{let _=n.map[h];_===void 0&&(_=new nN(h),hS(n,_)),n=_}}}class Vf{constructor(e,n){this.seq=[],this.map={};const s=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(n,l),d=e.getUniformLocation(n,c.name);iN(c,d,this)}}setValue(e,n,s,l){const c=this.map[n];c!==void 0&&c.setValue(e,s,l)}setOptional(e,n,s){const l=n[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,n,s,l){for(let c=0,d=n.length;c!==d;++c){const h=n[c],p=s[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,n){const s=[];for(let l=0,c=e.length;l!==c;++l){const d=e[l];d.id in n&&s.push(d)}return s}}function pS(a,e,n){const s=a.createShader(e);return a.shaderSource(s,n),a.compileShader(s),s}const aN=37297;let sN=0;function rN(a,e){const n=a.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,n.length);for(let d=l;d<c;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${n[d]}`)}return s.join(`
`)}const mS=new yt;function oN(a){Ot._getMatrix(mS,Ot.workingColorSpace,a);const e=`mat3( ${mS.elements.map(n=>n.toFixed(4))} )`;switch(Ot.getTransfer(a)){case ld:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function gS(a,e,n){const s=a.getShaderParameter(e,a.COMPILE_STATUS),l=a.getShaderInfoLog(e).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return n.toUpperCase()+`

`+l+`

`+rN(a.getShaderSource(e),d)}else return l}function lN(a,e){const n=oN(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function cN(a,e){let n;switch(e){case fw:n="Linear";break;case dw:n="Reinhard";break;case hw:n="Cineon";break;case pw:n="ACESFilmic";break;case gw:n="AgX";break;case _w:n="Neutral";break;case mw:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+a+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Tf=new ne;function uN(){Ot.getLuminanceCoefficients(Tf);const a=Tf.x.toFixed(4),e=Tf.y.toFixed(4),n=Tf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fN(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dc).join(`
`)}function dN(a){const e=[];for(const n in a){const s=a[n];s!==!1&&e.push("#define "+n+" "+s)}return e.join(`
`)}function hN(a,e){const n={},s=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=a.getActiveAttrib(e,l),d=c.name;let h=1;c.type===a.FLOAT_MAT2&&(h=2),c.type===a.FLOAT_MAT3&&(h=3),c.type===a.FLOAT_MAT4&&(h=4),n[d]={type:c.type,location:a.getAttribLocation(e,d),locationSize:h}}return n}function dc(a){return a!==""}function _S(a,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vS(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pN=/^[ \t]*#include +<([\w\d./]+)>/gm;function yg(a){return a.replace(pN,gN)}const mN=new Map;function gN(a,e){let n=xt[e];if(n===void 0){const s=mN.get(e);if(s!==void 0)n=xt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return yg(n)}const _N=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yS(a){return a.replace(_N,vN)}function vN(a,e,n,s){let l="";for(let c=parseInt(e);c<parseInt(n);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function xS(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yN(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Eb?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===jA?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Fa&&(e="SHADOWMAP_TYPE_VSM"),e}function xN(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case nl:case il:e="ENVMAP_TYPE_CUBE";break;case od:e="ENVMAP_TYPE_CUBE_UV";break}return e}function SN(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case il:e="ENVMAP_MODE_REFRACTION";break}return e}function bN(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Mb:e="ENVMAP_BLENDING_MULTIPLY";break;case cw:e="ENVMAP_BLENDING_MIX";break;case uw:e="ENVMAP_BLENDING_ADD";break}return e}function EN(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:s,maxMip:n}}function MN(a,e,n,s){const l=a.getContext(),c=n.defines;let d=n.vertexShader,h=n.fragmentShader;const p=yN(n),m=xN(n),g=SN(n),_=bN(n),y=EN(n),b=fN(n),T=dN(c),w=l.createProgram();let S,x,I=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T].filter(dc).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T].filter(dc).join(`
`),x.length>0&&(x+=`
`)):(S=[xS(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dc).join(`
`),x=[xS(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,T,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+g:"",n.envMap?"#define "+_:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ks?"#define TONE_MAPPING":"",n.toneMapping!==ks?xt.tonemapping_pars_fragment:"",n.toneMapping!==ks?cN("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,lN("linearToOutputTexel",n.outputColorSpace),uN(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(dc).join(`
`)),d=yg(d),d=_S(d,n),d=vS(d,n),h=yg(h),h=_S(h,n),h=vS(h,n),d=yS(d),h=yS(h),n.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,S=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",n.glslVersion===Ux?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ux?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const O=I+S+d,U=I+x+h,Z=pS(l,l.VERTEX_SHADER,O),G=pS(l,l.FRAGMENT_SHADER,U);l.attachShader(w,Z),l.attachShader(w,G),n.index0AttributeName!==void 0?l.bindAttribLocation(w,0,n.index0AttributeName):n.morphTargets===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function z(k){if(a.debug.checkShaderErrors){const fe=l.getProgramInfoLog(w).trim(),oe=l.getShaderInfoLog(Z).trim(),xe=l.getShaderInfoLog(G).trim();let pe=!0,K=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(pe=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(l,w,Z,G);else{const H=gS(l,Z,"vertex"),F=gS(l,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+fe+`
`+H+`
`+F)}else fe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",fe):(oe===""||xe==="")&&(K=!1);K&&(k.diagnostics={runnable:pe,programLog:fe,vertexShader:{log:oe,prefix:S},fragmentShader:{log:xe,prefix:x}})}l.deleteShader(Z),l.deleteShader(G),W=new Vf(l,w),D=hN(l,w)}let W;this.getUniforms=function(){return W===void 0&&z(this),W};let D;this.getAttributes=function(){return D===void 0&&z(this),D};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=l.getProgramParameter(w,aN)),N},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sN++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=Z,this.fragmentShader=G,this}let TN=0;class AN{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(n),c=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const s of n)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let s=n.get(e);return s===void 0&&(s=new Set,n.set(e,s)),s}_getShaderStage(e){const n=this.shaderCache;let s=n.get(e);return s===void 0&&(s=new wN(e),n.set(e,s)),s}}class wN{constructor(e){this.id=TN++,this.code=e,this.usedTimes=0}}function CN(a,e,n,s,l,c,d){const h=new Gg,p=new AN,m=new Set,g=[],_=l.logarithmicDepthBuffer,y=l.vertexTextures;let b=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(D){return m.add(D),D===0?"uv":`uv${D}`}function S(D,N,k,fe,oe){const xe=fe.fog,pe=oe.geometry,K=D.isMeshStandardMaterial?fe.environment:null,H=(D.isMeshStandardMaterial?n:e).get(D.envMap||K),F=H&&H.mapping===od?H.image.height:null,ue=T[D.type];D.precision!==null&&(b=l.getMaxPrecision(D.precision),b!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",b,"instead."));const be=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Ne=be!==void 0?be.length:0;let Be=0;pe.morphAttributes.position!==void 0&&(Be=1),pe.morphAttributes.normal!==void 0&&(Be=2),pe.morphAttributes.color!==void 0&&(Be=3);let Ke,R,X,ge;if(ue){const gt=pa[ue];Ke=gt.vertexShader,R=gt.fragmentShader}else Ke=D.vertexShader,R=D.fragmentShader,p.update(D),X=p.getVertexShaderID(D),ge=p.getFragmentShaderID(D);const de=a.getRenderTarget(),De=a.state.buffers.depth.getReversed(),Ue=oe.isInstancedMesh===!0,He=oe.isBatchedMesh===!0,Ce=!!D.map,Le=!!D.matcap,Et=!!H,Q=!!D.aoMap,en=!!D.lightMap,rt=!!D.bumpMap,et=!!D.normalMap,Pe=!!D.displacementMap,pt=!!D.emissiveMap,Ze=!!D.metalnessMap,L=!!D.roughnessMap,C=D.anisotropy>0,re=D.clearcoat>0,Se=D.dispersion>0,Ee=D.iridescence>0,me=D.sheen>0,qe=D.transmission>0,Ie=C&&!!D.anisotropyMap,we=re&&!!D.clearcoatMap,mt=re&&!!D.clearcoatNormalMap,Te=re&&!!D.clearcoatRoughnessMap,je=Ee&&!!D.iridescenceMap,it=Ee&&!!D.iridescenceThicknessMap,st=me&&!!D.sheenColorMap,Ge=me&&!!D.sheenRoughnessMap,dt=!!D.specularMap,ot=!!D.specularColorMap,Mt=!!D.specularIntensityMap,j=qe&&!!D.transmissionMap,ce=qe&&!!D.thicknessMap,te=!!D.gradientMap,he=!!D.alphaMap,ye=D.alphaTest>0,Oe=!!D.alphaHash,Je=!!D.extensions;let zt=ks;D.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(zt=a.toneMapping);const Ut={shaderID:ue,shaderType:D.type,shaderName:D.name,vertexShader:Ke,fragmentShader:R,defines:D.defines,customVertexShaderID:X,customFragmentShaderID:ge,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:b,batching:He,batchingColor:He&&oe._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&oe.instanceColor!==null,instancingMorph:Ue&&oe.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:de===null?a.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ul,alphaToCoverage:!!D.alphaToCoverage,map:Ce,matcap:Le,envMap:Et,envMapMode:Et&&H.mapping,envMapCubeUVHeight:F,aoMap:Q,lightMap:en,bumpMap:rt,normalMap:et,displacementMap:y&&Pe,emissiveMap:pt,normalMapObjectSpace:et&&D.normalMapType===Sw,normalMapTangentSpace:et&&D.normalMapType===Pb,metalnessMap:Ze,roughnessMap:L,anisotropy:C,anisotropyMap:Ie,clearcoat:re,clearcoatMap:we,clearcoatNormalMap:mt,clearcoatRoughnessMap:Te,dispersion:Se,iridescence:Ee,iridescenceMap:je,iridescenceThicknessMap:it,sheen:me,sheenColorMap:st,sheenRoughnessMap:Ge,specularMap:dt,specularColorMap:ot,specularIntensityMap:Mt,transmission:qe,transmissionMap:j,thicknessMap:ce,gradientMap:te,opaque:D.transparent===!1&&D.blending===Wo&&D.alphaToCoverage===!1,alphaMap:he,alphaTest:ye,alphaHash:Oe,combine:D.combine,mapUv:Ce&&w(D.map.channel),aoMapUv:Q&&w(D.aoMap.channel),lightMapUv:en&&w(D.lightMap.channel),bumpMapUv:rt&&w(D.bumpMap.channel),normalMapUv:et&&w(D.normalMap.channel),displacementMapUv:Pe&&w(D.displacementMap.channel),emissiveMapUv:pt&&w(D.emissiveMap.channel),metalnessMapUv:Ze&&w(D.metalnessMap.channel),roughnessMapUv:L&&w(D.roughnessMap.channel),anisotropyMapUv:Ie&&w(D.anisotropyMap.channel),clearcoatMapUv:we&&w(D.clearcoatMap.channel),clearcoatNormalMapUv:mt&&w(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&w(D.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&w(D.iridescenceMap.channel),iridescenceThicknessMapUv:it&&w(D.iridescenceThicknessMap.channel),sheenColorMapUv:st&&w(D.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&w(D.sheenRoughnessMap.channel),specularMapUv:dt&&w(D.specularMap.channel),specularColorMapUv:ot&&w(D.specularColorMap.channel),specularIntensityMapUv:Mt&&w(D.specularIntensityMap.channel),transmissionMapUv:j&&w(D.transmissionMap.channel),thicknessMapUv:ce&&w(D.thicknessMap.channel),alphaMapUv:he&&w(D.alphaMap.channel),vertexTangents:!!pe.attributes.tangent&&(et||C),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,pointsUvs:oe.isPoints===!0&&!!pe.attributes.uv&&(Ce||he),fog:!!xe,useFog:D.fog===!0,fogExp2:!!xe&&xe.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:De,skinning:oe.isSkinnedMesh===!0,morphTargets:pe.morphAttributes.position!==void 0,morphNormals:pe.morphAttributes.normal!==void 0,morphColors:pe.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Be,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:D.dithering,shadowMapEnabled:a.shadowMap.enabled&&k.length>0,shadowMapType:a.shadowMap.type,toneMapping:zt,decodeVideoTexture:Ce&&D.map.isVideoTexture===!0&&Ot.getTransfer(D.map.colorSpace)===qt,decodeVideoTextureEmissive:pt&&D.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(D.emissiveMap.colorSpace)===qt,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Ha,flipSided:D.side===ni,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Je&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&D.extensions.multiDraw===!0||He)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Ut.vertexUv1s=m.has(1),Ut.vertexUv2s=m.has(2),Ut.vertexUv3s=m.has(3),m.clear(),Ut}function x(D){const N=[];if(D.shaderID?N.push(D.shaderID):(N.push(D.customVertexShaderID),N.push(D.customFragmentShaderID)),D.defines!==void 0)for(const k in D.defines)N.push(k),N.push(D.defines[k]);return D.isRawShaderMaterial===!1&&(I(N,D),O(N,D),N.push(a.outputColorSpace)),N.push(D.customProgramCacheKey),N.join()}function I(D,N){D.push(N.precision),D.push(N.outputColorSpace),D.push(N.envMapMode),D.push(N.envMapCubeUVHeight),D.push(N.mapUv),D.push(N.alphaMapUv),D.push(N.lightMapUv),D.push(N.aoMapUv),D.push(N.bumpMapUv),D.push(N.normalMapUv),D.push(N.displacementMapUv),D.push(N.emissiveMapUv),D.push(N.metalnessMapUv),D.push(N.roughnessMapUv),D.push(N.anisotropyMapUv),D.push(N.clearcoatMapUv),D.push(N.clearcoatNormalMapUv),D.push(N.clearcoatRoughnessMapUv),D.push(N.iridescenceMapUv),D.push(N.iridescenceThicknessMapUv),D.push(N.sheenColorMapUv),D.push(N.sheenRoughnessMapUv),D.push(N.specularMapUv),D.push(N.specularColorMapUv),D.push(N.specularIntensityMapUv),D.push(N.transmissionMapUv),D.push(N.thicknessMapUv),D.push(N.combine),D.push(N.fogExp2),D.push(N.sizeAttenuation),D.push(N.morphTargetsCount),D.push(N.morphAttributeCount),D.push(N.numDirLights),D.push(N.numPointLights),D.push(N.numSpotLights),D.push(N.numSpotLightMaps),D.push(N.numHemiLights),D.push(N.numRectAreaLights),D.push(N.numDirLightShadows),D.push(N.numPointLightShadows),D.push(N.numSpotLightShadows),D.push(N.numSpotLightShadowsWithMaps),D.push(N.numLightProbes),D.push(N.shadowMapType),D.push(N.toneMapping),D.push(N.numClippingPlanes),D.push(N.numClipIntersection),D.push(N.depthPacking)}function O(D,N){h.disableAll(),N.supportsVertexTextures&&h.enable(0),N.instancing&&h.enable(1),N.instancingColor&&h.enable(2),N.instancingMorph&&h.enable(3),N.matcap&&h.enable(4),N.envMap&&h.enable(5),N.normalMapObjectSpace&&h.enable(6),N.normalMapTangentSpace&&h.enable(7),N.clearcoat&&h.enable(8),N.iridescence&&h.enable(9),N.alphaTest&&h.enable(10),N.vertexColors&&h.enable(11),N.vertexAlphas&&h.enable(12),N.vertexUv1s&&h.enable(13),N.vertexUv2s&&h.enable(14),N.vertexUv3s&&h.enable(15),N.vertexTangents&&h.enable(16),N.anisotropy&&h.enable(17),N.alphaHash&&h.enable(18),N.batching&&h.enable(19),N.dispersion&&h.enable(20),N.batchingColor&&h.enable(21),D.push(h.mask),h.disableAll(),N.fog&&h.enable(0),N.useFog&&h.enable(1),N.flatShading&&h.enable(2),N.logarithmicDepthBuffer&&h.enable(3),N.reverseDepthBuffer&&h.enable(4),N.skinning&&h.enable(5),N.morphTargets&&h.enable(6),N.morphNormals&&h.enable(7),N.morphColors&&h.enable(8),N.premultipliedAlpha&&h.enable(9),N.shadowMapEnabled&&h.enable(10),N.doubleSided&&h.enable(11),N.flipSided&&h.enable(12),N.useDepthPacking&&h.enable(13),N.dithering&&h.enable(14),N.transmission&&h.enable(15),N.sheen&&h.enable(16),N.opaque&&h.enable(17),N.pointsUvs&&h.enable(18),N.decodeVideoTexture&&h.enable(19),N.decodeVideoTextureEmissive&&h.enable(20),N.alphaToCoverage&&h.enable(21),D.push(h.mask)}function U(D){const N=T[D.type];let k;if(N){const fe=pa[N];k=f2.clone(fe.uniforms)}else k=D.uniforms;return k}function Z(D,N){let k;for(let fe=0,oe=g.length;fe<oe;fe++){const xe=g[fe];if(xe.cacheKey===N){k=xe,++k.usedTimes;break}}return k===void 0&&(k=new MN(a,N,D,c),g.push(k)),k}function G(D){if(--D.usedTimes===0){const N=g.indexOf(D);g[N]=g[g.length-1],g.pop(),D.destroy()}}function z(D){p.remove(D)}function W(){p.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:U,acquireProgram:Z,releaseProgram:G,releaseShaderCache:z,programs:g,dispose:W}}function RN(){let a=new WeakMap;function e(d){return a.has(d)}function n(d){let h=a.get(d);return h===void 0&&(h={},a.set(d,h)),h}function s(d){a.delete(d)}function l(d,h,p){a.get(d)[h]=p}function c(){a=new WeakMap}return{has:e,get:n,remove:s,update:l,dispose:c}}function NN(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function SS(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function bS(){const a=[];let e=0;const n=[],s=[],l=[];function c(){e=0,n.length=0,s.length=0,l.length=0}function d(_,y,b,T,w,S){let x=a[e];return x===void 0?(x={id:_.id,object:_,geometry:y,material:b,groupOrder:T,renderOrder:_.renderOrder,z:w,group:S},a[e]=x):(x.id=_.id,x.object=_,x.geometry=y,x.material=b,x.groupOrder=T,x.renderOrder=_.renderOrder,x.z=w,x.group=S),e++,x}function h(_,y,b,T,w,S){const x=d(_,y,b,T,w,S);b.transmission>0?s.push(x):b.transparent===!0?l.push(x):n.push(x)}function p(_,y,b,T,w,S){const x=d(_,y,b,T,w,S);b.transmission>0?s.unshift(x):b.transparent===!0?l.unshift(x):n.unshift(x)}function m(_,y){n.length>1&&n.sort(_||NN),s.length>1&&s.sort(y||SS),l.length>1&&l.sort(y||SS)}function g(){for(let _=e,y=a.length;_<y;_++){const b=a[_];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:n,transmissive:s,transparent:l,init:c,push:h,unshift:p,finish:g,sort:m}}function DN(){let a=new WeakMap;function e(s,l){const c=a.get(s);let d;return c===void 0?(d=new bS,a.set(s,[d])):l>=c.length?(d=new bS,c.push(d)):d=c[l],d}function n(){a=new WeakMap}return{get:e,dispose:n}}function UN(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new ne,color:new Rt};break;case"SpotLight":n={position:new ne,direction:new ne,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ne,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ne,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":n={color:new Rt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return a[e.id]=n,n}}}function LN(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=n,n}}}let ON=0;function IN(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function PN(a){const e=new UN,n=LN(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ne);const l=new ne,c=new $t,d=new $t;function h(m){let g=0,_=0,y=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let b=0,T=0,w=0,S=0,x=0,I=0,O=0,U=0,Z=0,G=0,z=0;m.sort(IN);for(let D=0,N=m.length;D<N;D++){const k=m[D],fe=k.color,oe=k.intensity,xe=k.distance,pe=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)g+=fe.r*oe,_+=fe.g*oe,y+=fe.b*oe;else if(k.isLightProbe){for(let K=0;K<9;K++)s.probe[K].addScaledVector(k.sh.coefficients[K],oe);z++}else if(k.isDirectionalLight){const K=e.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const H=k.shadow,F=n.get(k);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,s.directionalShadow[b]=F,s.directionalShadowMap[b]=pe,s.directionalShadowMatrix[b]=k.shadow.matrix,I++}s.directional[b]=K,b++}else if(k.isSpotLight){const K=e.get(k);K.position.setFromMatrixPosition(k.matrixWorld),K.color.copy(fe).multiplyScalar(oe),K.distance=xe,K.coneCos=Math.cos(k.angle),K.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),K.decay=k.decay,s.spot[w]=K;const H=k.shadow;if(k.map&&(s.spotLightMap[Z]=k.map,Z++,H.updateMatrices(k),k.castShadow&&G++),s.spotLightMatrix[w]=H.matrix,k.castShadow){const F=n.get(k);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,s.spotShadow[w]=F,s.spotShadowMap[w]=pe,U++}w++}else if(k.isRectAreaLight){const K=e.get(k);K.color.copy(fe).multiplyScalar(oe),K.halfWidth.set(k.width*.5,0,0),K.halfHeight.set(0,k.height*.5,0),s.rectArea[S]=K,S++}else if(k.isPointLight){const K=e.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),K.distance=k.distance,K.decay=k.decay,k.castShadow){const H=k.shadow,F=n.get(k);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,F.shadowCameraNear=H.camera.near,F.shadowCameraFar=H.camera.far,s.pointShadow[T]=F,s.pointShadowMap[T]=pe,s.pointShadowMatrix[T]=k.shadow.matrix,O++}s.point[T]=K,T++}else if(k.isHemisphereLight){const K=e.get(k);K.skyColor.copy(k.color).multiplyScalar(oe),K.groundColor.copy(k.groundColor).multiplyScalar(oe),s.hemi[x]=K,x++}}S>0&&(a.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ke.LTC_FLOAT_1,s.rectAreaLTC2=ke.LTC_FLOAT_2):(s.rectAreaLTC1=ke.LTC_HALF_1,s.rectAreaLTC2=ke.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=_,s.ambient[2]=y;const W=s.hash;(W.directionalLength!==b||W.pointLength!==T||W.spotLength!==w||W.rectAreaLength!==S||W.hemiLength!==x||W.numDirectionalShadows!==I||W.numPointShadows!==O||W.numSpotShadows!==U||W.numSpotMaps!==Z||W.numLightProbes!==z)&&(s.directional.length=b,s.spot.length=w,s.rectArea.length=S,s.point.length=T,s.hemi.length=x,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=I,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=U+Z-G,s.spotLightMap.length=Z,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=z,W.directionalLength=b,W.pointLength=T,W.spotLength=w,W.rectAreaLength=S,W.hemiLength=x,W.numDirectionalShadows=I,W.numPointShadows=O,W.numSpotShadows=U,W.numSpotMaps=Z,W.numLightProbes=z,s.version=ON++)}function p(m,g){let _=0,y=0,b=0,T=0,w=0;const S=g.matrixWorldInverse;for(let x=0,I=m.length;x<I;x++){const O=m[x];if(O.isDirectionalLight){const U=s.directional[_];U.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),_++}else if(O.isSpotLight){const U=s.spot[b];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),b++}else if(O.isRectAreaLight){const U=s.rectArea[T];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(S),d.identity(),c.copy(O.matrixWorld),c.premultiply(S),d.extractRotation(c),U.halfWidth.set(O.width*.5,0,0),U.halfHeight.set(0,O.height*.5,0),U.halfWidth.applyMatrix4(d),U.halfHeight.applyMatrix4(d),T++}else if(O.isPointLight){const U=s.point[y];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(S),y++}else if(O.isHemisphereLight){const U=s.hemi[w];U.direction.setFromMatrixPosition(O.matrixWorld),U.direction.transformDirection(S),w++}}}return{setup:h,setupView:p,state:s}}function ES(a){const e=new PN(a),n=[],s=[];function l(g){m.camera=g,n.length=0,s.length=0}function c(g){n.push(g)}function d(g){s.push(g)}function h(){e.setup(n)}function p(g){e.setupView(n,g)}const m={lightsArray:n,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:d}}function zN(a){let e=new WeakMap;function n(l,c=0){const d=e.get(l);let h;return d===void 0?(h=new ES(a),e.set(l,[h])):c>=d.length?(h=new ES(a),d.push(h)):h=d[c],h}function s(){e=new WeakMap}return{get:n,dispose:s}}class BN extends qs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class FN extends qs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const HN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kN=`uniform sampler2D shadow_pass;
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
}`;function VN(a,e,n){let s=new jg;const l=new ct,c=new ct,d=new rn,h=new BN({depthPacking:xw}),p=new FN,m={},g=n.maxTextureSize,_={[js]:ni,[ni]:js,[Ha]:Ha},y=new Xs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:HN,fragmentShader:kN}),b=y.clone();b.defines.HORIZONTAL_PASS=1;const T=new _i;T.setAttribute("position",new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new ma(T,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eb;let x=this.type;this.render=function(G,z,W){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||G.length===0)return;const D=a.getRenderTarget(),N=a.getActiveCubeFace(),k=a.getActiveMipmapLevel(),fe=a.state;fe.setBlending(Hs),fe.buffers.color.setClear(1,1,1,1),fe.buffers.depth.setTest(!0),fe.setScissorTest(!1);const oe=x!==Fa&&this.type===Fa,xe=x===Fa&&this.type!==Fa;for(let pe=0,K=G.length;pe<K;pe++){const H=G[pe],F=H.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;l.copy(F.mapSize);const ue=F.getFrameExtents();if(l.multiply(ue),c.copy(F.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/ue.x),l.x=c.x*ue.x,F.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/ue.y),l.y=c.y*ue.y,F.mapSize.y=c.y)),F.map===null||oe===!0||xe===!0){const Ne=this.type!==Fa?{minFilter:$i,magFilter:$i}:{};F.map!==null&&F.map.dispose(),F.map=new Dr(l.x,l.y,Ne),F.map.texture.name=H.name+".shadowMap",F.camera.updateProjectionMatrix()}a.setRenderTarget(F.map),a.clear();const be=F.getViewportCount();for(let Ne=0;Ne<be;Ne++){const Be=F.getViewport(Ne);d.set(c.x*Be.x,c.y*Be.y,c.x*Be.z,c.y*Be.w),fe.viewport(d),F.updateMatrices(H,Ne),s=F.getFrustum(),U(z,W,F.camera,H,this.type)}F.isPointLightShadow!==!0&&this.type===Fa&&I(F,W),F.needsUpdate=!1}x=this.type,S.needsUpdate=!1,a.setRenderTarget(D,N,k)};function I(G,z){const W=e.update(w);y.defines.VSM_SAMPLES!==G.blurSamples&&(y.defines.VSM_SAMPLES=G.blurSamples,b.defines.VSM_SAMPLES=G.blurSamples,y.needsUpdate=!0,b.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new Dr(l.x,l.y)),y.uniforms.shadow_pass.value=G.map.texture,y.uniforms.resolution.value=G.mapSize,y.uniforms.radius.value=G.radius,a.setRenderTarget(G.mapPass),a.clear(),a.renderBufferDirect(z,null,W,y,w,null),b.uniforms.shadow_pass.value=G.mapPass.texture,b.uniforms.resolution.value=G.mapSize,b.uniforms.radius.value=G.radius,a.setRenderTarget(G.map),a.clear(),a.renderBufferDirect(z,null,W,b,w,null)}function O(G,z,W,D){let N=null;const k=W.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(k!==void 0)N=k;else if(N=W.isPointLight===!0?p:h,a.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const fe=N.uuid,oe=z.uuid;let xe=m[fe];xe===void 0&&(xe={},m[fe]=xe);let pe=xe[oe];pe===void 0&&(pe=N.clone(),xe[oe]=pe,z.addEventListener("dispose",Z)),N=pe}if(N.visible=z.visible,N.wireframe=z.wireframe,D===Fa?N.side=z.shadowSide!==null?z.shadowSide:z.side:N.side=z.shadowSide!==null?z.shadowSide:_[z.side],N.alphaMap=z.alphaMap,N.alphaTest=z.alphaTest,N.map=z.map,N.clipShadows=z.clipShadows,N.clippingPlanes=z.clippingPlanes,N.clipIntersection=z.clipIntersection,N.displacementMap=z.displacementMap,N.displacementScale=z.displacementScale,N.displacementBias=z.displacementBias,N.wireframeLinewidth=z.wireframeLinewidth,N.linewidth=z.linewidth,W.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const fe=a.properties.get(N);fe.light=W}return N}function U(G,z,W,D,N){if(G.visible===!1)return;if(G.layers.test(z.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&N===Fa)&&(!G.frustumCulled||s.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,G.matrixWorld);const oe=e.update(G),xe=G.material;if(Array.isArray(xe)){const pe=oe.groups;for(let K=0,H=pe.length;K<H;K++){const F=pe[K],ue=xe[F.materialIndex];if(ue&&ue.visible){const be=O(G,ue,D,N);G.onBeforeShadow(a,G,z,W,oe,be,F),a.renderBufferDirect(W,null,oe,be,G,F),G.onAfterShadow(a,G,z,W,oe,be,F)}}}else if(xe.visible){const pe=O(G,xe,D,N);G.onBeforeShadow(a,G,z,W,oe,pe,null),a.renderBufferDirect(W,null,oe,pe,G,null),G.onAfterShadow(a,G,z,W,oe,pe,null)}}const fe=G.children;for(let oe=0,xe=fe.length;oe<xe;oe++)U(fe[oe],z,W,D,N)}function Z(G){G.target.removeEventListener("dispose",Z);for(const W in m){const D=m[W],N=G.target.uuid;N in D&&(D[N].dispose(),delete D[N])}}}const GN={[Im]:Pm,[zm]:Hm,[Bm]:km,[tl]:Fm,[Pm]:Im,[Hm]:zm,[km]:Bm,[Fm]:tl};function jN(a,e){function n(){let j=!1;const ce=new rn;let te=null;const he=new rn(0,0,0,0);return{setMask:function(ye){te!==ye&&!j&&(a.colorMask(ye,ye,ye,ye),te=ye)},setLocked:function(ye){j=ye},setClear:function(ye,Oe,Je,zt,Ut){Ut===!0&&(ye*=zt,Oe*=zt,Je*=zt),ce.set(ye,Oe,Je,zt),he.equals(ce)===!1&&(a.clearColor(ye,Oe,Je,zt),he.copy(ce))},reset:function(){j=!1,te=null,he.set(-1,0,0,0)}}}function s(){let j=!1,ce=!1,te=null,he=null,ye=null;return{setReversed:function(Oe){if(ce!==Oe){const Je=e.get("EXT_clip_control");ce?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT);const zt=ye;ye=null,this.setClear(zt)}ce=Oe},getReversed:function(){return ce},setTest:function(Oe){Oe?de(a.DEPTH_TEST):De(a.DEPTH_TEST)},setMask:function(Oe){te!==Oe&&!j&&(a.depthMask(Oe),te=Oe)},setFunc:function(Oe){if(ce&&(Oe=GN[Oe]),he!==Oe){switch(Oe){case Im:a.depthFunc(a.NEVER);break;case Pm:a.depthFunc(a.ALWAYS);break;case zm:a.depthFunc(a.LESS);break;case tl:a.depthFunc(a.LEQUAL);break;case Bm:a.depthFunc(a.EQUAL);break;case Fm:a.depthFunc(a.GEQUAL);break;case Hm:a.depthFunc(a.GREATER);break;case km:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}he=Oe}},setLocked:function(Oe){j=Oe},setClear:function(Oe){ye!==Oe&&(ce&&(Oe=1-Oe),a.clearDepth(Oe),ye=Oe)},reset:function(){j=!1,te=null,he=null,ye=null,ce=!1}}}function l(){let j=!1,ce=null,te=null,he=null,ye=null,Oe=null,Je=null,zt=null,Ut=null;return{setTest:function(gt){j||(gt?de(a.STENCIL_TEST):De(a.STENCIL_TEST))},setMask:function(gt){ce!==gt&&!j&&(a.stencilMask(gt),ce=gt)},setFunc:function(gt,It,ln){(te!==gt||he!==It||ye!==ln)&&(a.stencilFunc(gt,It,ln),te=gt,he=It,ye=ln)},setOp:function(gt,It,ln){(Oe!==gt||Je!==It||zt!==ln)&&(a.stencilOp(gt,It,ln),Oe=gt,Je=It,zt=ln)},setLocked:function(gt){j=gt},setClear:function(gt){Ut!==gt&&(a.clearStencil(gt),Ut=gt)},reset:function(){j=!1,ce=null,te=null,he=null,ye=null,Oe=null,Je=null,zt=null,Ut=null}}}const c=new n,d=new s,h=new l,p=new WeakMap,m=new WeakMap;let g={},_={},y=new WeakMap,b=[],T=null,w=!1,S=null,x=null,I=null,O=null,U=null,Z=null,G=null,z=new Rt(0,0,0),W=0,D=!1,N=null,k=null,fe=null,oe=null,xe=null;const pe=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,H=0;const F=a.getParameter(a.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),K=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),K=H>=2);let ue=null,be={};const Ne=a.getParameter(a.SCISSOR_BOX),Be=a.getParameter(a.VIEWPORT),Ke=new rn().fromArray(Ne),R=new rn().fromArray(Be);function X(j,ce,te,he){const ye=new Uint8Array(4),Oe=a.createTexture();a.bindTexture(j,Oe),a.texParameteri(j,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(j,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Je=0;Je<te;Je++)j===a.TEXTURE_3D||j===a.TEXTURE_2D_ARRAY?a.texImage3D(ce,0,a.RGBA,1,1,he,0,a.RGBA,a.UNSIGNED_BYTE,ye):a.texImage2D(ce+Je,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ye);return Oe}const ge={};ge[a.TEXTURE_2D]=X(a.TEXTURE_2D,a.TEXTURE_2D,1),ge[a.TEXTURE_CUBE_MAP]=X(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[a.TEXTURE_2D_ARRAY]=X(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),ge[a.TEXTURE_3D]=X(a.TEXTURE_3D,a.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),h.setClear(0),de(a.DEPTH_TEST),d.setFunc(tl),rt(!1),et(wx),de(a.CULL_FACE),Q(Hs);function de(j){g[j]!==!0&&(a.enable(j),g[j]=!0)}function De(j){g[j]!==!1&&(a.disable(j),g[j]=!1)}function Ue(j,ce){return _[j]!==ce?(a.bindFramebuffer(j,ce),_[j]=ce,j===a.DRAW_FRAMEBUFFER&&(_[a.FRAMEBUFFER]=ce),j===a.FRAMEBUFFER&&(_[a.DRAW_FRAMEBUFFER]=ce),!0):!1}function He(j,ce){let te=b,he=!1;if(j){te=y.get(ce),te===void 0&&(te=[],y.set(ce,te));const ye=j.textures;if(te.length!==ye.length||te[0]!==a.COLOR_ATTACHMENT0){for(let Oe=0,Je=ye.length;Oe<Je;Oe++)te[Oe]=a.COLOR_ATTACHMENT0+Oe;te.length=ye.length,he=!0}}else te[0]!==a.BACK&&(te[0]=a.BACK,he=!0);he&&a.drawBuffers(te)}function Ce(j){return T!==j?(a.useProgram(j),T=j,!0):!1}const Le={[Tr]:a.FUNC_ADD,[qA]:a.FUNC_SUBTRACT,[WA]:a.FUNC_REVERSE_SUBTRACT};Le[YA]=a.MIN,Le[ZA]=a.MAX;const Et={[KA]:a.ZERO,[QA]:a.ONE,[JA]:a.SRC_COLOR,[Lm]:a.SRC_ALPHA,[aw]:a.SRC_ALPHA_SATURATE,[nw]:a.DST_COLOR,[ew]:a.DST_ALPHA,[$A]:a.ONE_MINUS_SRC_COLOR,[Om]:a.ONE_MINUS_SRC_ALPHA,[iw]:a.ONE_MINUS_DST_COLOR,[tw]:a.ONE_MINUS_DST_ALPHA,[sw]:a.CONSTANT_COLOR,[rw]:a.ONE_MINUS_CONSTANT_COLOR,[ow]:a.CONSTANT_ALPHA,[lw]:a.ONE_MINUS_CONSTANT_ALPHA};function Q(j,ce,te,he,ye,Oe,Je,zt,Ut,gt){if(j===Hs){w===!0&&(De(a.BLEND),w=!1);return}if(w===!1&&(de(a.BLEND),w=!0),j!==XA){if(j!==S||gt!==D){if((x!==Tr||U!==Tr)&&(a.blendEquation(a.FUNC_ADD),x=Tr,U=Tr),gt)switch(j){case Wo:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Cx:a.blendFunc(a.ONE,a.ONE);break;case Rx:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Nx:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Wo:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Cx:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Rx:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Nx:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}I=null,O=null,Z=null,G=null,z.set(0,0,0),W=0,S=j,D=gt}return}ye=ye||ce,Oe=Oe||te,Je=Je||he,(ce!==x||ye!==U)&&(a.blendEquationSeparate(Le[ce],Le[ye]),x=ce,U=ye),(te!==I||he!==O||Oe!==Z||Je!==G)&&(a.blendFuncSeparate(Et[te],Et[he],Et[Oe],Et[Je]),I=te,O=he,Z=Oe,G=Je),(zt.equals(z)===!1||Ut!==W)&&(a.blendColor(zt.r,zt.g,zt.b,Ut),z.copy(zt),W=Ut),S=j,D=!1}function en(j,ce){j.side===Ha?De(a.CULL_FACE):de(a.CULL_FACE);let te=j.side===ni;ce&&(te=!te),rt(te),j.blending===Wo&&j.transparent===!1?Q(Hs):Q(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),d.setFunc(j.depthFunc),d.setTest(j.depthTest),d.setMask(j.depthWrite),c.setMask(j.colorWrite);const he=j.stencilWrite;h.setTest(he),he&&(h.setMask(j.stencilWriteMask),h.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),h.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),pt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?de(a.SAMPLE_ALPHA_TO_COVERAGE):De(a.SAMPLE_ALPHA_TO_COVERAGE)}function rt(j){N!==j&&(j?a.frontFace(a.CW):a.frontFace(a.CCW),N=j)}function et(j){j!==VA?(de(a.CULL_FACE),j!==k&&(j===wx?a.cullFace(a.BACK):j===GA?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):De(a.CULL_FACE),k=j}function Pe(j){j!==fe&&(K&&a.lineWidth(j),fe=j)}function pt(j,ce,te){j?(de(a.POLYGON_OFFSET_FILL),(oe!==ce||xe!==te)&&(a.polygonOffset(ce,te),oe=ce,xe=te)):De(a.POLYGON_OFFSET_FILL)}function Ze(j){j?de(a.SCISSOR_TEST):De(a.SCISSOR_TEST)}function L(j){j===void 0&&(j=a.TEXTURE0+pe-1),ue!==j&&(a.activeTexture(j),ue=j)}function C(j,ce,te){te===void 0&&(ue===null?te=a.TEXTURE0+pe-1:te=ue);let he=be[te];he===void 0&&(he={type:void 0,texture:void 0},be[te]=he),(he.type!==j||he.texture!==ce)&&(ue!==te&&(a.activeTexture(te),ue=te),a.bindTexture(j,ce||ge[j]),he.type=j,he.texture=ce)}function re(){const j=be[ue];j!==void 0&&j.type!==void 0&&(a.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function Se(){try{a.compressedTexImage2D.apply(a,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ee(){try{a.compressedTexImage3D.apply(a,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function me(){try{a.texSubImage2D.apply(a,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function qe(){try{a.texSubImage3D.apply(a,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ie(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function we(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function mt(){try{a.texStorage2D.apply(a,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Te(){try{a.texStorage3D.apply(a,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function je(){try{a.texImage2D.apply(a,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function it(){try{a.texImage3D.apply(a,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function st(j){Ke.equals(j)===!1&&(a.scissor(j.x,j.y,j.z,j.w),Ke.copy(j))}function Ge(j){R.equals(j)===!1&&(a.viewport(j.x,j.y,j.z,j.w),R.copy(j))}function dt(j,ce){let te=m.get(ce);te===void 0&&(te=new WeakMap,m.set(ce,te));let he=te.get(j);he===void 0&&(he=a.getUniformBlockIndex(ce,j.name),te.set(j,he))}function ot(j,ce){const he=m.get(ce).get(j);p.get(ce)!==he&&(a.uniformBlockBinding(ce,he,j.__bindingPointIndex),p.set(ce,he))}function Mt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),d.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),g={},ue=null,be={},_={},y=new WeakMap,b=[],T=null,w=!1,S=null,x=null,I=null,O=null,U=null,Z=null,G=null,z=new Rt(0,0,0),W=0,D=!1,N=null,k=null,fe=null,oe=null,xe=null,Ke.set(0,0,a.canvas.width,a.canvas.height),R.set(0,0,a.canvas.width,a.canvas.height),c.reset(),d.reset(),h.reset()}return{buffers:{color:c,depth:d,stencil:h},enable:de,disable:De,bindFramebuffer:Ue,drawBuffers:He,useProgram:Ce,setBlending:Q,setMaterial:en,setFlipSided:rt,setCullFace:et,setLineWidth:Pe,setPolygonOffset:pt,setScissorTest:Ze,activeTexture:L,bindTexture:C,unbindTexture:re,compressedTexImage2D:Se,compressedTexImage3D:Ee,texImage2D:je,texImage3D:it,updateUBOMapping:dt,uniformBlockBinding:ot,texStorage2D:mt,texStorage3D:Te,texSubImage2D:me,texSubImage3D:qe,compressedTexSubImage2D:Ie,compressedTexSubImage3D:we,scissor:st,viewport:Ge,reset:Mt}}function MS(a,e,n,s){const l=XN(s);switch(n){case Rb:return a*e;case Db:return a*e;case Ub:return a*e*2;case Lb:return a*e/l.components*l.byteLength;case Fg:return a*e/l.components*l.byteLength;case Ob:return a*e*2/l.components*l.byteLength;case Hg:return a*e*2/l.components*l.byteLength;case Nb:return a*e*3/l.components*l.byteLength;case Qi:return a*e*4/l.components*l.byteLength;case kg:return a*e*4/l.components*l.byteLength;case zf:case Bf:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Ff:case Hf:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Wm:case Zm:return Math.max(a,16)*Math.max(e,8)/4;case qm:case Ym:return Math.max(a,8)*Math.max(e,8)/2;case Km:case Qm:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Jm:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case $m:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case eg:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case tg:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case ng:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case ig:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case ag:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case sg:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case rg:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case og:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case lg:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case cg:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case ug:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case fg:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case dg:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case kf:case hg:case pg:return Math.ceil(a/4)*Math.ceil(e/4)*16;case Ib:case mg:return Math.ceil(a/4)*Math.ceil(e/4)*8;case gg:case _g:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function XN(a){switch(a){case Za:case Ab:return{byteLength:1,components:1};case xc:case wb:case Ac:return{byteLength:2,components:1};case zg:case Bg:return{byteLength:2,components:4};case Nr:case Pg:case Va:return{byteLength:4,components:1};case Cb:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function qN(a,e,n,s,l,c,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ct,g=new WeakMap;let _;const y=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(L,C){return b?new OffscreenCanvas(L,C):Yf("canvas")}function w(L,C,re){let Se=1;const Ee=Ze(L);if((Ee.width>re||Ee.height>re)&&(Se=re/Math.max(Ee.width,Ee.height)),Se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const me=Math.floor(Se*Ee.width),qe=Math.floor(Se*Ee.height);_===void 0&&(_=T(me,qe));const Ie=C?T(me,qe):_;return Ie.width=me,Ie.height=qe,Ie.getContext("2d").drawImage(L,0,0,me,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+me+"x"+qe+")."),Ie}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),L;return L}function S(L){return L.generateMipmaps}function x(L){a.generateMipmap(L)}function I(L){return L.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?a.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function O(L,C,re,Se,Ee=!1){if(L!==null){if(a[L]!==void 0)return a[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let me=C;if(C===a.RED&&(re===a.FLOAT&&(me=a.R32F),re===a.HALF_FLOAT&&(me=a.R16F),re===a.UNSIGNED_BYTE&&(me=a.R8)),C===a.RED_INTEGER&&(re===a.UNSIGNED_BYTE&&(me=a.R8UI),re===a.UNSIGNED_SHORT&&(me=a.R16UI),re===a.UNSIGNED_INT&&(me=a.R32UI),re===a.BYTE&&(me=a.R8I),re===a.SHORT&&(me=a.R16I),re===a.INT&&(me=a.R32I)),C===a.RG&&(re===a.FLOAT&&(me=a.RG32F),re===a.HALF_FLOAT&&(me=a.RG16F),re===a.UNSIGNED_BYTE&&(me=a.RG8)),C===a.RG_INTEGER&&(re===a.UNSIGNED_BYTE&&(me=a.RG8UI),re===a.UNSIGNED_SHORT&&(me=a.RG16UI),re===a.UNSIGNED_INT&&(me=a.RG32UI),re===a.BYTE&&(me=a.RG8I),re===a.SHORT&&(me=a.RG16I),re===a.INT&&(me=a.RG32I)),C===a.RGB_INTEGER&&(re===a.UNSIGNED_BYTE&&(me=a.RGB8UI),re===a.UNSIGNED_SHORT&&(me=a.RGB16UI),re===a.UNSIGNED_INT&&(me=a.RGB32UI),re===a.BYTE&&(me=a.RGB8I),re===a.SHORT&&(me=a.RGB16I),re===a.INT&&(me=a.RGB32I)),C===a.RGBA_INTEGER&&(re===a.UNSIGNED_BYTE&&(me=a.RGBA8UI),re===a.UNSIGNED_SHORT&&(me=a.RGBA16UI),re===a.UNSIGNED_INT&&(me=a.RGBA32UI),re===a.BYTE&&(me=a.RGBA8I),re===a.SHORT&&(me=a.RGBA16I),re===a.INT&&(me=a.RGBA32I)),C===a.RGB&&re===a.UNSIGNED_INT_5_9_9_9_REV&&(me=a.RGB9_E5),C===a.RGBA){const qe=Ee?ld:Ot.getTransfer(Se);re===a.FLOAT&&(me=a.RGBA32F),re===a.HALF_FLOAT&&(me=a.RGBA16F),re===a.UNSIGNED_BYTE&&(me=qe===qt?a.SRGB8_ALPHA8:a.RGBA8),re===a.UNSIGNED_SHORT_4_4_4_4&&(me=a.RGBA4),re===a.UNSIGNED_SHORT_5_5_5_1&&(me=a.RGB5_A1)}return(me===a.R16F||me===a.R32F||me===a.RG16F||me===a.RG32F||me===a.RGBA16F||me===a.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function U(L,C){let re;return L?C===null||C===Nr||C===al?re=a.DEPTH24_STENCIL8:C===Va?re=a.DEPTH32F_STENCIL8:C===xc&&(re=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Nr||C===al?re=a.DEPTH_COMPONENT24:C===Va?re=a.DEPTH_COMPONENT32F:C===xc&&(re=a.DEPTH_COMPONENT16),re}function Z(L,C){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==$i&&L.minFilter!==Ki?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function G(L){const C=L.target;C.removeEventListener("dispose",G),W(C),C.isVideoTexture&&g.delete(C)}function z(L){const C=L.target;C.removeEventListener("dispose",z),N(C)}function W(L){const C=s.get(L);if(C.__webglInit===void 0)return;const re=L.source,Se=y.get(re);if(Se){const Ee=Se[C.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&D(L),Object.keys(Se).length===0&&y.delete(re)}s.remove(L)}function D(L){const C=s.get(L);a.deleteTexture(C.__webglTexture);const re=L.source,Se=y.get(re);delete Se[C.__cacheKey],d.memory.textures--}function N(L){const C=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Se=0;Se<6;Se++){if(Array.isArray(C.__webglFramebuffer[Se]))for(let Ee=0;Ee<C.__webglFramebuffer[Se].length;Ee++)a.deleteFramebuffer(C.__webglFramebuffer[Se][Ee]);else a.deleteFramebuffer(C.__webglFramebuffer[Se]);C.__webglDepthbuffer&&a.deleteRenderbuffer(C.__webglDepthbuffer[Se])}else{if(Array.isArray(C.__webglFramebuffer))for(let Se=0;Se<C.__webglFramebuffer.length;Se++)a.deleteFramebuffer(C.__webglFramebuffer[Se]);else a.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&a.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&a.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Se=0;Se<C.__webglColorRenderbuffer.length;Se++)C.__webglColorRenderbuffer[Se]&&a.deleteRenderbuffer(C.__webglColorRenderbuffer[Se]);C.__webglDepthRenderbuffer&&a.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const re=L.textures;for(let Se=0,Ee=re.length;Se<Ee;Se++){const me=s.get(re[Se]);me.__webglTexture&&(a.deleteTexture(me.__webglTexture),d.memory.textures--),s.remove(re[Se])}s.remove(L)}let k=0;function fe(){k=0}function oe(){const L=k;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),k+=1,L}function xe(L){const C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function pe(L,C){const re=s.get(L);if(L.isVideoTexture&&Pe(L),L.isRenderTargetTexture===!1&&L.version>0&&re.__version!==L.version){const Se=L.image;if(Se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R(re,L,C);return}}n.bindTexture(a.TEXTURE_2D,re.__webglTexture,a.TEXTURE0+C)}function K(L,C){const re=s.get(L);if(L.version>0&&re.__version!==L.version){R(re,L,C);return}n.bindTexture(a.TEXTURE_2D_ARRAY,re.__webglTexture,a.TEXTURE0+C)}function H(L,C){const re=s.get(L);if(L.version>0&&re.__version!==L.version){R(re,L,C);return}n.bindTexture(a.TEXTURE_3D,re.__webglTexture,a.TEXTURE0+C)}function F(L,C){const re=s.get(L);if(L.version>0&&re.__version!==L.version){X(re,L,C);return}n.bindTexture(a.TEXTURE_CUBE_MAP,re.__webglTexture,a.TEXTURE0+C)}const ue={[jm]:a.REPEAT,[wr]:a.CLAMP_TO_EDGE,[Xm]:a.MIRRORED_REPEAT},be={[$i]:a.NEAREST,[vw]:a.NEAREST_MIPMAP_NEAREST,[sf]:a.NEAREST_MIPMAP_LINEAR,[Ki]:a.LINEAR,[Xp]:a.LINEAR_MIPMAP_NEAREST,[Cr]:a.LINEAR_MIPMAP_LINEAR},Ne={[bw]:a.NEVER,[Cw]:a.ALWAYS,[Ew]:a.LESS,[zb]:a.LEQUAL,[Mw]:a.EQUAL,[ww]:a.GEQUAL,[Tw]:a.GREATER,[Aw]:a.NOTEQUAL};function Be(L,C){if(C.type===Va&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Ki||C.magFilter===Xp||C.magFilter===sf||C.magFilter===Cr||C.minFilter===Ki||C.minFilter===Xp||C.minFilter===sf||C.minFilter===Cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(L,a.TEXTURE_WRAP_S,ue[C.wrapS]),a.texParameteri(L,a.TEXTURE_WRAP_T,ue[C.wrapT]),(L===a.TEXTURE_3D||L===a.TEXTURE_2D_ARRAY)&&a.texParameteri(L,a.TEXTURE_WRAP_R,ue[C.wrapR]),a.texParameteri(L,a.TEXTURE_MAG_FILTER,be[C.magFilter]),a.texParameteri(L,a.TEXTURE_MIN_FILTER,be[C.minFilter]),C.compareFunction&&(a.texParameteri(L,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(L,a.TEXTURE_COMPARE_FUNC,Ne[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===$i||C.minFilter!==sf&&C.minFilter!==Cr||C.type===Va&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||s.get(C).__currentAnisotropy){const re=e.get("EXT_texture_filter_anisotropic");a.texParameterf(L,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,l.getMaxAnisotropy())),s.get(C).__currentAnisotropy=C.anisotropy}}}function Ke(L,C){let re=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",G));const Se=C.source;let Ee=y.get(Se);Ee===void 0&&(Ee={},y.set(Se,Ee));const me=xe(C);if(me!==L.__cacheKey){Ee[me]===void 0&&(Ee[me]={texture:a.createTexture(),usedTimes:0},d.memory.textures++,re=!0),Ee[me].usedTimes++;const qe=Ee[L.__cacheKey];qe!==void 0&&(Ee[L.__cacheKey].usedTimes--,qe.usedTimes===0&&D(C)),L.__cacheKey=me,L.__webglTexture=Ee[me].texture}return re}function R(L,C,re){let Se=a.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Se=a.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Se=a.TEXTURE_3D);const Ee=Ke(L,C),me=C.source;n.bindTexture(Se,L.__webglTexture,a.TEXTURE0+re);const qe=s.get(me);if(me.version!==qe.__version||Ee===!0){n.activeTexture(a.TEXTURE0+re);const Ie=Ot.getPrimaries(Ot.workingColorSpace),we=C.colorSpace===Ps?null:Ot.getPrimaries(C.colorSpace),mt=C.colorSpace===Ps||Ie===we?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,C.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,C.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Te=w(C.image,!1,l.maxTextureSize);Te=pt(C,Te);const je=c.convert(C.format,C.colorSpace),it=c.convert(C.type);let st=O(C.internalFormat,je,it,C.colorSpace,C.isVideoTexture);Be(Se,C);let Ge;const dt=C.mipmaps,ot=C.isVideoTexture!==!0,Mt=qe.__version===void 0||Ee===!0,j=me.dataReady,ce=Z(C,Te);if(C.isDepthTexture)st=U(C.format===sl,C.type),Mt&&(ot?n.texStorage2D(a.TEXTURE_2D,1,st,Te.width,Te.height):n.texImage2D(a.TEXTURE_2D,0,st,Te.width,Te.height,0,je,it,null));else if(C.isDataTexture)if(dt.length>0){ot&&Mt&&n.texStorage2D(a.TEXTURE_2D,ce,st,dt[0].width,dt[0].height);for(let te=0,he=dt.length;te<he;te++)Ge=dt[te],ot?j&&n.texSubImage2D(a.TEXTURE_2D,te,0,0,Ge.width,Ge.height,je,it,Ge.data):n.texImage2D(a.TEXTURE_2D,te,st,Ge.width,Ge.height,0,je,it,Ge.data);C.generateMipmaps=!1}else ot?(Mt&&n.texStorage2D(a.TEXTURE_2D,ce,st,Te.width,Te.height),j&&n.texSubImage2D(a.TEXTURE_2D,0,0,0,Te.width,Te.height,je,it,Te.data)):n.texImage2D(a.TEXTURE_2D,0,st,Te.width,Te.height,0,je,it,Te.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ot&&Mt&&n.texStorage3D(a.TEXTURE_2D_ARRAY,ce,st,dt[0].width,dt[0].height,Te.depth);for(let te=0,he=dt.length;te<he;te++)if(Ge=dt[te],C.format!==Qi)if(je!==null)if(ot){if(j)if(C.layerUpdates.size>0){const ye=MS(Ge.width,Ge.height,C.format,C.type);for(const Oe of C.layerUpdates){const Je=Ge.data.subarray(Oe*ye/Ge.data.BYTES_PER_ELEMENT,(Oe+1)*ye/Ge.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,te,0,0,Oe,Ge.width,Ge.height,1,je,Je)}C.clearLayerUpdates()}else n.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,te,0,0,0,Ge.width,Ge.height,Te.depth,je,Ge.data)}else n.compressedTexImage3D(a.TEXTURE_2D_ARRAY,te,st,Ge.width,Ge.height,Te.depth,0,Ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?j&&n.texSubImage3D(a.TEXTURE_2D_ARRAY,te,0,0,0,Ge.width,Ge.height,Te.depth,je,it,Ge.data):n.texImage3D(a.TEXTURE_2D_ARRAY,te,st,Ge.width,Ge.height,Te.depth,0,je,it,Ge.data)}else{ot&&Mt&&n.texStorage2D(a.TEXTURE_2D,ce,st,dt[0].width,dt[0].height);for(let te=0,he=dt.length;te<he;te++)Ge=dt[te],C.format!==Qi?je!==null?ot?j&&n.compressedTexSubImage2D(a.TEXTURE_2D,te,0,0,Ge.width,Ge.height,je,Ge.data):n.compressedTexImage2D(a.TEXTURE_2D,te,st,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?j&&n.texSubImage2D(a.TEXTURE_2D,te,0,0,Ge.width,Ge.height,je,it,Ge.data):n.texImage2D(a.TEXTURE_2D,te,st,Ge.width,Ge.height,0,je,it,Ge.data)}else if(C.isDataArrayTexture)if(ot){if(Mt&&n.texStorage3D(a.TEXTURE_2D_ARRAY,ce,st,Te.width,Te.height,Te.depth),j)if(C.layerUpdates.size>0){const te=MS(Te.width,Te.height,C.format,C.type);for(const he of C.layerUpdates){const ye=Te.data.subarray(he*te/Te.data.BYTES_PER_ELEMENT,(he+1)*te/Te.data.BYTES_PER_ELEMENT);n.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,he,Te.width,Te.height,1,je,it,ye)}C.clearLayerUpdates()}else n.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,je,it,Te.data)}else n.texImage3D(a.TEXTURE_2D_ARRAY,0,st,Te.width,Te.height,Te.depth,0,je,it,Te.data);else if(C.isData3DTexture)ot?(Mt&&n.texStorage3D(a.TEXTURE_3D,ce,st,Te.width,Te.height,Te.depth),j&&n.texSubImage3D(a.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,je,it,Te.data)):n.texImage3D(a.TEXTURE_3D,0,st,Te.width,Te.height,Te.depth,0,je,it,Te.data);else if(C.isFramebufferTexture){if(Mt)if(ot)n.texStorage2D(a.TEXTURE_2D,ce,st,Te.width,Te.height);else{let te=Te.width,he=Te.height;for(let ye=0;ye<ce;ye++)n.texImage2D(a.TEXTURE_2D,ye,st,te,he,0,je,it,null),te>>=1,he>>=1}}else if(dt.length>0){if(ot&&Mt){const te=Ze(dt[0]);n.texStorage2D(a.TEXTURE_2D,ce,st,te.width,te.height)}for(let te=0,he=dt.length;te<he;te++)Ge=dt[te],ot?j&&n.texSubImage2D(a.TEXTURE_2D,te,0,0,je,it,Ge):n.texImage2D(a.TEXTURE_2D,te,st,je,it,Ge);C.generateMipmaps=!1}else if(ot){if(Mt){const te=Ze(Te);n.texStorage2D(a.TEXTURE_2D,ce,st,te.width,te.height)}j&&n.texSubImage2D(a.TEXTURE_2D,0,0,0,je,it,Te)}else n.texImage2D(a.TEXTURE_2D,0,st,je,it,Te);S(C)&&x(Se),qe.__version=me.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function X(L,C,re){if(C.image.length!==6)return;const Se=Ke(L,C),Ee=C.source;n.bindTexture(a.TEXTURE_CUBE_MAP,L.__webglTexture,a.TEXTURE0+re);const me=s.get(Ee);if(Ee.version!==me.__version||Se===!0){n.activeTexture(a.TEXTURE0+re);const qe=Ot.getPrimaries(Ot.workingColorSpace),Ie=C.colorSpace===Ps?null:Ot.getPrimaries(C.colorSpace),we=C.colorSpace===Ps||qe===Ie?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,C.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,C.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const mt=C.isCompressedTexture||C.image[0].isCompressedTexture,Te=C.image[0]&&C.image[0].isDataTexture,je=[];for(let he=0;he<6;he++)!mt&&!Te?je[he]=w(C.image[he],!0,l.maxCubemapSize):je[he]=Te?C.image[he].image:C.image[he],je[he]=pt(C,je[he]);const it=je[0],st=c.convert(C.format,C.colorSpace),Ge=c.convert(C.type),dt=O(C.internalFormat,st,Ge,C.colorSpace),ot=C.isVideoTexture!==!0,Mt=me.__version===void 0||Se===!0,j=Ee.dataReady;let ce=Z(C,it);Be(a.TEXTURE_CUBE_MAP,C);let te;if(mt){ot&&Mt&&n.texStorage2D(a.TEXTURE_CUBE_MAP,ce,dt,it.width,it.height);for(let he=0;he<6;he++){te=je[he].mipmaps;for(let ye=0;ye<te.length;ye++){const Oe=te[ye];C.format!==Qi?st!==null?ot?j&&n.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+he,ye,0,0,Oe.width,Oe.height,st,Oe.data):n.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+he,ye,dt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?j&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+he,ye,0,0,Oe.width,Oe.height,st,Ge,Oe.data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+he,ye,dt,Oe.width,Oe.height,0,st,Ge,Oe.data)}}}else{if(te=C.mipmaps,ot&&Mt){te.length>0&&ce++;const he=Ze(je[0]);n.texStorage2D(a.TEXTURE_CUBE_MAP,ce,dt,he.width,he.height)}for(let he=0;he<6;he++)if(Te){ot?j&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,je[he].width,je[he].height,st,Ge,je[he].data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,dt,je[he].width,je[he].height,0,st,Ge,je[he].data);for(let ye=0;ye<te.length;ye++){const Je=te[ye].image[he].image;ot?j&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+he,ye+1,0,0,Je.width,Je.height,st,Ge,Je.data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+he,ye+1,dt,Je.width,Je.height,0,st,Ge,Je.data)}}else{ot?j&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,st,Ge,je[he]):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,dt,st,Ge,je[he]);for(let ye=0;ye<te.length;ye++){const Oe=te[ye];ot?j&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+he,ye+1,0,0,st,Ge,Oe.image[he]):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+he,ye+1,dt,st,Ge,Oe.image[he])}}}S(C)&&x(a.TEXTURE_CUBE_MAP),me.__version=Ee.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function ge(L,C,re,Se,Ee,me){const qe=c.convert(re.format,re.colorSpace),Ie=c.convert(re.type),we=O(re.internalFormat,qe,Ie,re.colorSpace),mt=s.get(C),Te=s.get(re);if(Te.__renderTarget=C,!mt.__hasExternalTextures){const je=Math.max(1,C.width>>me),it=Math.max(1,C.height>>me);Ee===a.TEXTURE_3D||Ee===a.TEXTURE_2D_ARRAY?n.texImage3D(Ee,me,we,je,it,C.depth,0,qe,Ie,null):n.texImage2D(Ee,me,we,je,it,0,qe,Ie,null)}n.bindFramebuffer(a.FRAMEBUFFER,L),et(C)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Se,Ee,Te.__webglTexture,0,rt(C)):(Ee===a.TEXTURE_2D||Ee>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,Se,Ee,Te.__webglTexture,me),n.bindFramebuffer(a.FRAMEBUFFER,null)}function de(L,C,re){if(a.bindRenderbuffer(a.RENDERBUFFER,L),C.depthBuffer){const Se=C.depthTexture,Ee=Se&&Se.isDepthTexture?Se.type:null,me=U(C.stencilBuffer,Ee),qe=C.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ie=rt(C);et(C)?h.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ie,me,C.width,C.height):re?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ie,me,C.width,C.height):a.renderbufferStorage(a.RENDERBUFFER,me,C.width,C.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,qe,a.RENDERBUFFER,L)}else{const Se=C.textures;for(let Ee=0;Ee<Se.length;Ee++){const me=Se[Ee],qe=c.convert(me.format,me.colorSpace),Ie=c.convert(me.type),we=O(me.internalFormat,qe,Ie,me.colorSpace),mt=rt(C);re&&et(C)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,mt,we,C.width,C.height):et(C)?h.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,mt,we,C.width,C.height):a.renderbufferStorage(a.RENDERBUFFER,we,C.width,C.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function De(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(a.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Se=s.get(C.depthTexture);Se.__renderTarget=C,(!Se.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),pe(C.depthTexture,0);const Ee=Se.__webglTexture,me=rt(C);if(C.depthTexture.format===Yo)et(C)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Ee,0,me):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Ee,0);else if(C.depthTexture.format===sl)et(C)?h.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Ee,0,me):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function Ue(L){const C=s.get(L),re=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){const Se=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Se){const Ee=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Se.removeEventListener("dispose",Ee)};Se.addEventListener("dispose",Ee),C.__depthDisposeCallback=Ee}C.__boundDepthTexture=Se}if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");De(C.__webglFramebuffer,L)}else if(re){C.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(n.bindFramebuffer(a.FRAMEBUFFER,C.__webglFramebuffer[Se]),C.__webglDepthbuffer[Se]===void 0)C.__webglDepthbuffer[Se]=a.createRenderbuffer(),de(C.__webglDepthbuffer[Se],L,!1);else{const Ee=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,me=C.__webglDepthbuffer[Se];a.bindRenderbuffer(a.RENDERBUFFER,me),a.framebufferRenderbuffer(a.FRAMEBUFFER,Ee,a.RENDERBUFFER,me)}}else if(n.bindFramebuffer(a.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=a.createRenderbuffer(),de(C.__webglDepthbuffer,L,!1);else{const Se=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ee=C.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Ee),a.framebufferRenderbuffer(a.FRAMEBUFFER,Se,a.RENDERBUFFER,Ee)}n.bindFramebuffer(a.FRAMEBUFFER,null)}function He(L,C,re){const Se=s.get(L);C!==void 0&&ge(Se.__webglFramebuffer,L,L.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),re!==void 0&&Ue(L)}function Ce(L){const C=L.texture,re=s.get(L),Se=s.get(C);L.addEventListener("dispose",z);const Ee=L.textures,me=L.isWebGLCubeRenderTarget===!0,qe=Ee.length>1;if(qe||(Se.__webglTexture===void 0&&(Se.__webglTexture=a.createTexture()),Se.__version=C.version,d.memory.textures++),me){re.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(C.mipmaps&&C.mipmaps.length>0){re.__webglFramebuffer[Ie]=[];for(let we=0;we<C.mipmaps.length;we++)re.__webglFramebuffer[Ie][we]=a.createFramebuffer()}else re.__webglFramebuffer[Ie]=a.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){re.__webglFramebuffer=[];for(let Ie=0;Ie<C.mipmaps.length;Ie++)re.__webglFramebuffer[Ie]=a.createFramebuffer()}else re.__webglFramebuffer=a.createFramebuffer();if(qe)for(let Ie=0,we=Ee.length;Ie<we;Ie++){const mt=s.get(Ee[Ie]);mt.__webglTexture===void 0&&(mt.__webglTexture=a.createTexture(),d.memory.textures++)}if(L.samples>0&&et(L)===!1){re.__webglMultisampledFramebuffer=a.createFramebuffer(),re.__webglColorRenderbuffer=[],n.bindFramebuffer(a.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Ie=0;Ie<Ee.length;Ie++){const we=Ee[Ie];re.__webglColorRenderbuffer[Ie]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,re.__webglColorRenderbuffer[Ie]);const mt=c.convert(we.format,we.colorSpace),Te=c.convert(we.type),je=O(we.internalFormat,mt,Te,we.colorSpace,L.isXRRenderTarget===!0),it=rt(L);a.renderbufferStorageMultisample(a.RENDERBUFFER,it,je,L.width,L.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ie,a.RENDERBUFFER,re.__webglColorRenderbuffer[Ie])}a.bindRenderbuffer(a.RENDERBUFFER,null),L.depthBuffer&&(re.__webglDepthRenderbuffer=a.createRenderbuffer(),de(re.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(a.FRAMEBUFFER,null)}}if(me){n.bindTexture(a.TEXTURE_CUBE_MAP,Se.__webglTexture),Be(a.TEXTURE_CUBE_MAP,C);for(let Ie=0;Ie<6;Ie++)if(C.mipmaps&&C.mipmaps.length>0)for(let we=0;we<C.mipmaps.length;we++)ge(re.__webglFramebuffer[Ie][we],L,C,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,we);else ge(re.__webglFramebuffer[Ie],L,C,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);S(C)&&x(a.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(qe){for(let Ie=0,we=Ee.length;Ie<we;Ie++){const mt=Ee[Ie],Te=s.get(mt);n.bindTexture(a.TEXTURE_2D,Te.__webglTexture),Be(a.TEXTURE_2D,mt),ge(re.__webglFramebuffer,L,mt,a.COLOR_ATTACHMENT0+Ie,a.TEXTURE_2D,0),S(mt)&&x(a.TEXTURE_2D)}n.unbindTexture()}else{let Ie=a.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ie=L.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),n.bindTexture(Ie,Se.__webglTexture),Be(Ie,C),C.mipmaps&&C.mipmaps.length>0)for(let we=0;we<C.mipmaps.length;we++)ge(re.__webglFramebuffer[we],L,C,a.COLOR_ATTACHMENT0,Ie,we);else ge(re.__webglFramebuffer,L,C,a.COLOR_ATTACHMENT0,Ie,0);S(C)&&x(Ie),n.unbindTexture()}L.depthBuffer&&Ue(L)}function Le(L){const C=L.textures;for(let re=0,Se=C.length;re<Se;re++){const Ee=C[re];if(S(Ee)){const me=I(L),qe=s.get(Ee).__webglTexture;n.bindTexture(me,qe),x(me),n.unbindTexture()}}}const Et=[],Q=[];function en(L){if(L.samples>0){if(et(L)===!1){const C=L.textures,re=L.width,Se=L.height;let Ee=a.COLOR_BUFFER_BIT;const me=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,qe=s.get(L),Ie=C.length>1;if(Ie)for(let we=0;we<C.length;we++)n.bindFramebuffer(a.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.RENDERBUFFER,null),n.bindFramebuffer(a.FRAMEBUFFER,qe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.TEXTURE_2D,null,0);n.bindFramebuffer(a.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),n.bindFramebuffer(a.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let we=0;we<C.length;we++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Ee|=a.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Ee|=a.STENCIL_BUFFER_BIT)),Ie){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,qe.__webglColorRenderbuffer[we]);const mt=s.get(C[we]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,mt,0)}a.blitFramebuffer(0,0,re,Se,0,0,re,Se,Ee,a.NEAREST),p===!0&&(Et.length=0,Q.length=0,Et.push(a.COLOR_ATTACHMENT0+we),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Et.push(me),Q.push(me),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Q)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Et))}if(n.bindFramebuffer(a.READ_FRAMEBUFFER,null),n.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),Ie)for(let we=0;we<C.length;we++){n.bindFramebuffer(a.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.RENDERBUFFER,qe.__webglColorRenderbuffer[we]);const mt=s.get(C[we]).__webglTexture;n.bindFramebuffer(a.FRAMEBUFFER,qe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.TEXTURE_2D,mt,0)}n.bindFramebuffer(a.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const C=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[C])}}}function rt(L){return Math.min(l.maxSamples,L.samples)}function et(L){const C=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Pe(L){const C=d.render.frame;g.get(L)!==C&&(g.set(L,C),L.update())}function pt(L,C){const re=L.colorSpace,Se=L.format,Ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||re!==ul&&re!==Ps&&(Ot.getTransfer(re)===qt?(Se!==Qi||Ee!==Za)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),C}function Ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=oe,this.resetTextureUnits=fe,this.setTexture2D=pe,this.setTexture2DArray=K,this.setTexture3D=H,this.setTextureCube=F,this.rebindTextures=He,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=et}function WN(a,e){function n(s,l=Ps){let c;const d=Ot.getTransfer(l);if(s===Za)return a.UNSIGNED_BYTE;if(s===zg)return a.UNSIGNED_SHORT_4_4_4_4;if(s===Bg)return a.UNSIGNED_SHORT_5_5_5_1;if(s===Cb)return a.UNSIGNED_INT_5_9_9_9_REV;if(s===Ab)return a.BYTE;if(s===wb)return a.SHORT;if(s===xc)return a.UNSIGNED_SHORT;if(s===Pg)return a.INT;if(s===Nr)return a.UNSIGNED_INT;if(s===Va)return a.FLOAT;if(s===Ac)return a.HALF_FLOAT;if(s===Rb)return a.ALPHA;if(s===Nb)return a.RGB;if(s===Qi)return a.RGBA;if(s===Db)return a.LUMINANCE;if(s===Ub)return a.LUMINANCE_ALPHA;if(s===Yo)return a.DEPTH_COMPONENT;if(s===sl)return a.DEPTH_STENCIL;if(s===Lb)return a.RED;if(s===Fg)return a.RED_INTEGER;if(s===Ob)return a.RG;if(s===Hg)return a.RG_INTEGER;if(s===kg)return a.RGBA_INTEGER;if(s===zf||s===Bf||s===Ff||s===Hf)if(d===qt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===zf)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Bf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ff)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Hf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===zf)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Bf)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ff)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Hf)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===qm||s===Wm||s===Ym||s===Zm)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===qm)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Wm)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Ym)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Zm)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Km||s===Qm||s===Jm)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Km||s===Qm)return d===qt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Jm)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===$m||s===eg||s===tg||s===ng||s===ig||s===ag||s===sg||s===rg||s===og||s===lg||s===cg||s===ug||s===fg||s===dg)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===$m)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===eg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===tg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===ng)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ig)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ag)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===sg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===rg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===og)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===lg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===cg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ug)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===fg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===dg)return d===qt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===kf||s===hg||s===pg)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===kf)return d===qt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===hg)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===pg)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Ib||s===mg||s===gg||s===_g)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===kf)return c.COMPRESSED_RED_RGTC1_EXT;if(s===mg)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===gg)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===_g)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===al?a.UNSIGNED_INT_24_8:a[s]!==void 0?a[s]:null}return{convert:n}}class YN extends Di{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class hc extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ZN={type:"move"};class vm{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const s of e.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,s){let l=null,c=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const w of e.hand.values()){const S=n.getJointPose(w,s),x=this._getHandJoint(m,w);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const g=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],y=g.position.distanceTo(_.position),b=.02,T=.005;m.inputState.pinching&&y>b+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=b-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=n.getPose(e.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=n.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(ZN)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const s=new hc;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[n.jointName]=s,e.add(s)}return e.joints[n.jointName]}}const KN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QN=`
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

}`;class JN{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,s){if(this.texture===null){const l=new Wn,c=e.properties.get(l);c.__webglTexture=n.texture,(n.depthNear!=s.depthNear||n.depthFar!=s.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,s=new Xs({vertexShader:KN,fragmentShader:QN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ma(new cd(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $N extends Pr{constructor(e,n){super();const s=this;let l=null,c=1,d=null,h="local-floor",p=1,m=null,g=null,_=null,y=null,b=null,T=null;const w=new JN,S=n.getContextAttributes();let x=null,I=null;const O=[],U=[],Z=new ct;let G=null;const z=new Di;z.viewport=new rn;const W=new Di;W.viewport=new rn;const D=[z,W],N=new YN;let k=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let X=O[R];return X===void 0&&(X=new vm,O[R]=X),X.getTargetRaySpace()},this.getControllerGrip=function(R){let X=O[R];return X===void 0&&(X=new vm,O[R]=X),X.getGripSpace()},this.getHand=function(R){let X=O[R];return X===void 0&&(X=new vm,O[R]=X),X.getHandSpace()};function oe(R){const X=U.indexOf(R.inputSource);if(X===-1)return;const ge=O[X];ge!==void 0&&(ge.update(R.inputSource,R.frame,m||d),ge.dispatchEvent({type:R.type,data:R.inputSource}))}function xe(){l.removeEventListener("select",oe),l.removeEventListener("selectstart",oe),l.removeEventListener("selectend",oe),l.removeEventListener("squeeze",oe),l.removeEventListener("squeezestart",oe),l.removeEventListener("squeezeend",oe),l.removeEventListener("end",xe),l.removeEventListener("inputsourceschange",pe);for(let R=0;R<O.length;R++){const X=U[R];X!==null&&(U[R]=null,O[R].disconnect(X))}k=null,fe=null,w.reset(),e.setRenderTarget(x),b=null,y=null,_=null,l=null,I=null,Ke.stop(),s.isPresenting=!1,e.setPixelRatio(G),e.setSize(Z.width,Z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){c=R,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){h=R,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(R){m=R},this.getBaseLayer=function(){return y!==null?y:b},this.getBinding=function(){return _},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(R){if(l=R,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",oe),l.addEventListener("selectstart",oe),l.addEventListener("selectend",oe),l.addEventListener("squeeze",oe),l.addEventListener("squeezestart",oe),l.addEventListener("squeezeend",oe),l.addEventListener("end",xe),l.addEventListener("inputsourceschange",pe),S.xrCompatible!==!0&&await n.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(Z),l.renderState.layers===void 0){const X={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};b=new XRWebGLLayer(l,n,X),l.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),I=new Dr(b.framebufferWidth,b.framebufferHeight,{format:Qi,type:Za,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let X=null,ge=null,de=null;S.depth&&(de=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,X=S.stencil?sl:Yo,ge=S.stencil?al:Nr);const De={colorFormat:n.RGBA8,depthFormat:de,scaleFactor:c};_=new XRWebGLBinding(l,n),y=_.createProjectionLayer(De),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),I=new Dr(y.textureWidth,y.textureHeight,{format:Qi,type:Za,depthTexture:new Qb(y.textureWidth,y.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await l.requestReferenceSpace(h),Ke.setContext(l),Ke.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function pe(R){for(let X=0;X<R.removed.length;X++){const ge=R.removed[X],de=U.indexOf(ge);de>=0&&(U[de]=null,O[de].disconnect(ge))}for(let X=0;X<R.added.length;X++){const ge=R.added[X];let de=U.indexOf(ge);if(de===-1){for(let Ue=0;Ue<O.length;Ue++)if(Ue>=U.length){U.push(ge),de=Ue;break}else if(U[Ue]===null){U[Ue]=ge,de=Ue;break}if(de===-1)break}const De=O[de];De&&De.connect(ge)}}const K=new ne,H=new ne;function F(R,X,ge){K.setFromMatrixPosition(X.matrixWorld),H.setFromMatrixPosition(ge.matrixWorld);const de=K.distanceTo(H),De=X.projectionMatrix.elements,Ue=ge.projectionMatrix.elements,He=De[14]/(De[10]-1),Ce=De[14]/(De[10]+1),Le=(De[9]+1)/De[5],Et=(De[9]-1)/De[5],Q=(De[8]-1)/De[0],en=(Ue[8]+1)/Ue[0],rt=He*Q,et=He*en,Pe=de/(-Q+en),pt=Pe*-Q;if(X.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(pt),R.translateZ(Pe),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),De[10]===-1)R.projectionMatrix.copy(X.projectionMatrix),R.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const Ze=He+Pe,L=Ce+Pe,C=rt-pt,re=et+(de-pt),Se=Le*Ce/L*Ze,Ee=Et*Ce/L*Ze;R.projectionMatrix.makePerspective(C,re,Se,Ee,Ze,L),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function ue(R,X){X===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(X.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(l===null)return;let X=R.near,ge=R.far;w.texture!==null&&(w.depthNear>0&&(X=w.depthNear),w.depthFar>0&&(ge=w.depthFar)),N.near=W.near=z.near=X,N.far=W.far=z.far=ge,(k!==N.near||fe!==N.far)&&(l.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,fe=N.far),z.layers.mask=R.layers.mask|2,W.layers.mask=R.layers.mask|4,N.layers.mask=z.layers.mask|W.layers.mask;const de=R.parent,De=N.cameras;ue(N,de);for(let Ue=0;Ue<De.length;Ue++)ue(De[Ue],de);De.length===2?F(N,z,W):N.projectionMatrix.copy(z.projectionMatrix),be(R,N,de)};function be(R,X,ge){ge===null?R.matrix.copy(X.matrixWorld):(R.matrix.copy(ge.matrixWorld),R.matrix.invert(),R.matrix.multiply(X.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(X.projectionMatrix),R.projectionMatrixInverse.copy(X.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=Sc*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(y===null&&b===null))return p},this.setFoveation=function(R){p=R,y!==null&&(y.fixedFoveation=R),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=R)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(N)};let Ne=null;function Be(R,X){if(g=X.getViewerPose(m||d),T=X,g!==null){const ge=g.views;b!==null&&(e.setRenderTargetFramebuffer(I,b.framebuffer),e.setRenderTarget(I));let de=!1;ge.length!==N.cameras.length&&(N.cameras.length=0,de=!0);for(let Ue=0;Ue<ge.length;Ue++){const He=ge[Ue];let Ce=null;if(b!==null)Ce=b.getViewport(He);else{const Et=_.getViewSubImage(y,He);Ce=Et.viewport,Ue===0&&(e.setRenderTargetTextures(I,Et.colorTexture,y.ignoreDepthValues?void 0:Et.depthStencilTexture),e.setRenderTarget(I))}let Le=D[Ue];Le===void 0&&(Le=new Di,Le.layers.enable(Ue),Le.viewport=new rn,D[Ue]=Le),Le.matrix.fromArray(He.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(He.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Ue===0&&(N.matrix.copy(Le.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),de===!0&&N.cameras.push(Le)}const De=l.enabledFeatures;if(De&&De.includes("depth-sensing")){const Ue=_.getDepthInformation(ge[0]);Ue&&Ue.isValid&&Ue.texture&&w.init(e,Ue,l.renderState)}}for(let ge=0;ge<O.length;ge++){const de=U[ge],De=O[ge];de!==null&&De!==void 0&&De.update(de,X,m||d)}Ne&&Ne(R,X),X.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:X}),T=null}const Ke=new Zb;Ke.setAnimationLoop(Be),this.setAnimationLoop=function(R){Ne=R},this.dispose=function(){}}}const br=new _a,eD=new $t;function tD(a,e){function n(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function s(S,x){x.color.getRGB(S.fogColor.value,qb(a)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function l(S,x,I,O,U){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(S,x):x.isMeshToonMaterial?(c(S,x),_(S,x)):x.isMeshPhongMaterial?(c(S,x),g(S,x)):x.isMeshStandardMaterial?(c(S,x),y(S,x),x.isMeshPhysicalMaterial&&b(S,x,U)):x.isMeshMatcapMaterial?(c(S,x),T(S,x)):x.isMeshDepthMaterial?c(S,x):x.isMeshDistanceMaterial?(c(S,x),w(S,x)):x.isMeshNormalMaterial?c(S,x):x.isLineBasicMaterial?(d(S,x),x.isLineDashedMaterial&&h(S,x)):x.isPointsMaterial?p(S,x,I,O):x.isSpriteMaterial?m(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,n(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,n(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,n(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===ni&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,n(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===ni&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,n(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,n(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const I=e.get(x),O=I.envMap,U=I.envMapRotation;O&&(S.envMap.value=O,br.copy(U),br.x*=-1,br.y*=-1,br.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),S.envMapRotation.value.setFromMatrix4(eD.makeRotationFromEuler(br)),S.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,S.aoMapTransform))}function d(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,n(x.map,S.mapTransform))}function h(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function p(S,x,I,O){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*I,S.scale.value=O*.5,x.map&&(S.map.value=x.map,n(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,n(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function m(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,n(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,n(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function g(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function _(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function y(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function b(S,x,I){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ni&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=I.texture,S.transmissionSamplerSize.value.set(I.width,I.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,x){x.matcap&&(S.matcap.value=x.matcap)}function w(S,x){const I=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(I.matrixWorld),S.nearDistance.value=I.shadow.camera.near,S.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function nD(a,e,n,s){let l={},c={},d=[];const h=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function p(I,O){const U=O.program;s.uniformBlockBinding(I,U)}function m(I,O){let U=l[I.id];U===void 0&&(T(I),U=g(I),l[I.id]=U,I.addEventListener("dispose",S));const Z=O.program;s.updateUBOMapping(I,Z);const G=e.render.frame;c[I.id]!==G&&(y(I),c[I.id]=G)}function g(I){const O=_();I.__bindingPointIndex=O;const U=a.createBuffer(),Z=I.__size,G=I.usage;return a.bindBuffer(a.UNIFORM_BUFFER,U),a.bufferData(a.UNIFORM_BUFFER,Z,G),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,O,U),U}function _(){for(let I=0;I<h;I++)if(d.indexOf(I)===-1)return d.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(I){const O=l[I.id],U=I.uniforms,Z=I.__cache;a.bindBuffer(a.UNIFORM_BUFFER,O);for(let G=0,z=U.length;G<z;G++){const W=Array.isArray(U[G])?U[G]:[U[G]];for(let D=0,N=W.length;D<N;D++){const k=W[D];if(b(k,G,D,Z)===!0){const fe=k.__offset,oe=Array.isArray(k.value)?k.value:[k.value];let xe=0;for(let pe=0;pe<oe.length;pe++){const K=oe[pe],H=w(K);typeof K=="number"||typeof K=="boolean"?(k.__data[0]=K,a.bufferSubData(a.UNIFORM_BUFFER,fe+xe,k.__data)):K.isMatrix3?(k.__data[0]=K.elements[0],k.__data[1]=K.elements[1],k.__data[2]=K.elements[2],k.__data[3]=0,k.__data[4]=K.elements[3],k.__data[5]=K.elements[4],k.__data[6]=K.elements[5],k.__data[7]=0,k.__data[8]=K.elements[6],k.__data[9]=K.elements[7],k.__data[10]=K.elements[8],k.__data[11]=0):(K.toArray(k.__data,xe),xe+=H.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,fe,k.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function b(I,O,U,Z){const G=I.value,z=O+"_"+U;if(Z[z]===void 0)return typeof G=="number"||typeof G=="boolean"?Z[z]=G:Z[z]=G.clone(),!0;{const W=Z[z];if(typeof G=="number"||typeof G=="boolean"){if(W!==G)return Z[z]=G,!0}else if(W.equals(G)===!1)return W.copy(G),!0}return!1}function T(I){const O=I.uniforms;let U=0;const Z=16;for(let z=0,W=O.length;z<W;z++){const D=Array.isArray(O[z])?O[z]:[O[z]];for(let N=0,k=D.length;N<k;N++){const fe=D[N],oe=Array.isArray(fe.value)?fe.value:[fe.value];for(let xe=0,pe=oe.length;xe<pe;xe++){const K=oe[xe],H=w(K),F=U%Z,ue=F%H.boundary,be=F+ue;U+=ue,be!==0&&Z-be<H.storage&&(U+=Z-be),fe.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),fe.__offset=U,U+=H.storage}}}const G=U%Z;return G>0&&(U+=Z-G),I.__size=U,I.__cache={},this}function w(I){const O={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(O.boundary=4,O.storage=4):I.isVector2?(O.boundary=8,O.storage=8):I.isVector3||I.isColor?(O.boundary=16,O.storage=12):I.isVector4?(O.boundary=16,O.storage=16):I.isMatrix3?(O.boundary=48,O.storage=48):I.isMatrix4?(O.boundary=64,O.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),O}function S(I){const O=I.target;O.removeEventListener("dispose",S);const U=d.indexOf(O.__bindingPointIndex);d.splice(U,1),a.deleteBuffer(l[O.id]),delete l[O.id],delete c[O.id]}function x(){for(const I in l)a.deleteBuffer(l[I]);d=[],l={},c={}}return{bind:p,update:m,dispose:x}}class iD{constructor(e={}){const{canvas:n=Xw(),context:s=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=d;const T=new Uint32Array(4),w=new Int32Array(4);let S=null,x=null;const I=[],O=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ni,this.toneMapping=ks,this.toneMappingExposure=1;const U=this;let Z=!1,G=0,z=0,W=null,D=-1,N=null;const k=new rn,fe=new rn;let oe=null;const xe=new Rt(0);let pe=0,K=n.width,H=n.height,F=1,ue=null,be=null;const Ne=new rn(0,0,K,H),Be=new rn(0,0,K,H);let Ke=!1;const R=new jg;let X=!1,ge=!1;const de=new $t,De=new $t,Ue=new ne,He=new rn,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Le=!1;function Et(){return W===null?F:1}let Q=s;function en(M,B){return n.getContext(M,B)}try{const M={alpha:!0,depth:l,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Ig}`),n.addEventListener("webglcontextlost",he,!1),n.addEventListener("webglcontextrestored",ye,!1),n.addEventListener("webglcontextcreationerror",Oe,!1),Q===null){const B="webgl2";if(Q=en(B,M),Q===null)throw en(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let rt,et,Pe,pt,Ze,L,C,re,Se,Ee,me,qe,Ie,we,mt,Te,je,it,st,Ge,dt,ot,Mt,j;function ce(){rt=new l3(Q),rt.init(),ot=new WN(Q,rt),et=new n3(Q,rt,e,ot),Pe=new jN(Q,rt),et.reverseDepthBuffer&&y&&Pe.buffers.depth.setReversed(!0),pt=new f3(Q),Ze=new RN,L=new qN(Q,rt,Pe,Ze,et,ot,pt),C=new a3(U),re=new o3(U),Se=new v2(Q),Mt=new e3(Q,Se),Ee=new c3(Q,Se,pt,Mt),me=new h3(Q,Ee,Se,pt),st=new d3(Q,et,L),Te=new i3(Ze),qe=new CN(U,C,re,rt,et,Mt,Te),Ie=new tD(U,Ze),we=new DN,mt=new zN(rt),it=new $R(U,C,re,Pe,me,b,p),je=new VN(U,me,et),j=new nD(Q,pt,et,Pe),Ge=new t3(Q,rt,pt),dt=new u3(Q,rt,pt),pt.programs=qe.programs,U.capabilities=et,U.extensions=rt,U.properties=Ze,U.renderLists=we,U.shadowMap=je,U.state=Pe,U.info=pt}ce();const te=new $N(U,Q);this.xr=te,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const M=rt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=rt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(M){M!==void 0&&(F=M,this.setSize(K,H,!1))},this.getSize=function(M){return M.set(K,H)},this.setSize=function(M,B,$=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=M,H=B,n.width=Math.floor(M*F),n.height=Math.floor(B*F),$===!0&&(n.style.width=M+"px",n.style.height=B+"px"),this.setViewport(0,0,M,B)},this.getDrawingBufferSize=function(M){return M.set(K*F,H*F).floor()},this.setDrawingBufferSize=function(M,B,$){K=M,H=B,F=$,n.width=Math.floor(M*$),n.height=Math.floor(B*$),this.setViewport(0,0,M,B)},this.getCurrentViewport=function(M){return M.copy(k)},this.getViewport=function(M){return M.copy(Ne)},this.setViewport=function(M,B,$,ae){M.isVector4?Ne.set(M.x,M.y,M.z,M.w):Ne.set(M,B,$,ae),Pe.viewport(k.copy(Ne).multiplyScalar(F).round())},this.getScissor=function(M){return M.copy(Be)},this.setScissor=function(M,B,$,ae){M.isVector4?Be.set(M.x,M.y,M.z,M.w):Be.set(M,B,$,ae),Pe.scissor(fe.copy(Be).multiplyScalar(F).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(M){Pe.setScissorTest(Ke=M)},this.setOpaqueSort=function(M){ue=M},this.setTransparentSort=function(M){be=M},this.getClearColor=function(M){return M.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(M=!0,B=!0,$=!0){let ae=0;if(M){let q=!1;if(W!==null){const Me=W.texture.format;q=Me===kg||Me===Hg||Me===Fg}if(q){const Me=W.texture.type,ze=Me===Za||Me===Nr||Me===xc||Me===al||Me===zg||Me===Bg,Ye=it.getClearColor(),Xe=it.getClearAlpha(),nt=Ye.r,tt=Ye.g,Ve=Ye.b;ze?(T[0]=nt,T[1]=tt,T[2]=Ve,T[3]=Xe,Q.clearBufferuiv(Q.COLOR,0,T)):(w[0]=nt,w[1]=tt,w[2]=Ve,w[3]=Xe,Q.clearBufferiv(Q.COLOR,0,w))}else ae|=Q.COLOR_BUFFER_BIT}B&&(ae|=Q.DEPTH_BUFFER_BIT),$&&(ae|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",he,!1),n.removeEventListener("webglcontextrestored",ye,!1),n.removeEventListener("webglcontextcreationerror",Oe,!1),we.dispose(),mt.dispose(),Ze.dispose(),C.dispose(),re.dispose(),me.dispose(),Mt.dispose(),j.dispose(),qe.dispose(),te.dispose(),te.removeEventListener("sessionstart",pn),te.removeEventListener("sessionend",zr),Pi.stop()};function he(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Z=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),Z=!1;const M=pt.autoReset,B=je.enabled,$=je.autoUpdate,ae=je.needsUpdate,q=je.type;ce(),pt.autoReset=M,je.enabled=B,je.autoUpdate=$,je.needsUpdate=ae,je.type=q}function Oe(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Je(M){const B=M.target;B.removeEventListener("dispose",Je),zt(B)}function zt(M){Ut(M),Ze.remove(M)}function Ut(M){const B=Ze.get(M).programs;B!==void 0&&(B.forEach(function($){qe.releaseProgram($)}),M.isShaderMaterial&&qe.releaseShaderCache(M))}this.renderBufferDirect=function(M,B,$,ae,q,Me){B===null&&(B=Ce);const ze=q.isMesh&&q.matrixWorld.determinant()<0,Ye=Br(M,B,$,ae,q);Pe.setMaterial(ae,ze);let Xe=$.index,nt=1;if(ae.wireframe===!0){if(Xe=Ee.getWireframeAttribute($),Xe===void 0)return;nt=2}const tt=$.drawRange,Ve=$.attributes.position;let St=tt.start*nt,Ht=(tt.start+tt.count)*nt;Me!==null&&(St=Math.max(St,Me.start*nt),Ht=Math.min(Ht,(Me.start+Me.count)*nt)),Xe!==null?(St=Math.max(St,0),Ht=Math.min(Ht,Xe.count)):Ve!=null&&(St=Math.max(St,0),Ht=Math.min(Ht,Ve.count));const Yt=Ht-St;if(Yt<0||Yt===1/0)return;Mt.setup(q,ae,Ye,$,Xe);let Ln,Lt=Ge;if(Xe!==null&&(Ln=Se.get(Xe),Lt=dt,Lt.setIndex(Ln)),q.isMesh)ae.wireframe===!0?(Pe.setLineWidth(ae.wireframeLinewidth*Et()),Lt.setMode(Q.LINES)):Lt.setMode(Q.TRIANGLES);else if(q.isLine){let $e=ae.linewidth;$e===void 0&&($e=1),Pe.setLineWidth($e*Et()),q.isLineSegments?Lt.setMode(Q.LINES):q.isLineLoop?Lt.setMode(Q.LINE_LOOP):Lt.setMode(Q.LINE_STRIP)}else q.isPoints?Lt.setMode(Q.POINTS):q.isSprite&&Lt.setMode(Q.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Lt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const $e=q._multiDrawStarts,Zn=q._multiDrawCounts,Nt=q._multiDrawCount,mn=Xe?Se.get(Xe).bytesPerElement:1,ii=Ze.get(ae).currentProgram.getUniforms();for(let gn=0;gn<Nt;gn++)ii.setValue(Q,"_gl_DrawID",gn),Lt.render($e[gn]/mn,Zn[gn])}else if(q.isInstancedMesh)Lt.renderInstances(St,Yt,q.count);else if($.isInstancedBufferGeometry){const $e=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Zn=Math.min($.instanceCount,$e);Lt.renderInstances(St,Yt,Zn)}else Lt.render(St,Yt)};function gt(M,B,$){M.transparent===!0&&M.side===Ha&&M.forceSinglePass===!1?(M.side=ni,M.needsUpdate=!0,Bi(M,B,$),M.side=js,M.needsUpdate=!0,Bi(M,B,$),M.side=Ha):Bi(M,B,$)}this.compile=function(M,B,$=null){$===null&&($=M),x=mt.get($),x.init(B),O.push(x),$.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(x.pushLight(q),q.castShadow&&x.pushShadow(q))}),M!==$&&M.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(x.pushLight(q),q.castShadow&&x.pushShadow(q))}),x.setupLights();const ae=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Me=q.material;if(Me)if(Array.isArray(Me))for(let ze=0;ze<Me.length;ze++){const Ye=Me[ze];gt(Ye,$,q),ae.add(Ye)}else gt(Me,$,q),ae.add(Me)}),O.pop(),x=null,ae},this.compileAsync=function(M,B,$=null){const ae=this.compile(M,B,$);return new Promise(q=>{function Me(){if(ae.forEach(function(ze){Ze.get(ze).currentProgram.isReady()&&ae.delete(ze)}),ae.size===0){q(M);return}setTimeout(Me,10)}rt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let It=null;function ln(M){It&&It(M)}function pn(){Pi.stop()}function zr(){Pi.start()}const Pi=new Zb;Pi.setAnimationLoop(ln),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(M){It=M,te.setAnimationLoop(M),M===null?Pi.stop():Pi.start()},te.addEventListener("sessionstart",pn),te.addEventListener("sessionend",zr),this.render=function(M,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(B),B=te.getCamera()),M.isScene===!0&&M.onBeforeRender(U,M,B,W),x=mt.get(M,O.length),x.init(B),O.push(x),De.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),R.setFromProjectionMatrix(De),ge=this.localClippingEnabled,X=Te.init(this.clippingPlanes,ge),S=we.get(M,I.length),S.init(),I.push(S),te.enabled===!0&&te.isPresenting===!0){const Me=U.xr.getDepthSensingMesh();Me!==null&&$a(Me,B,-1/0,U.sortObjects)}$a(M,B,0,U.sortObjects),S.finish(),U.sortObjects===!0&&S.sort(ue,be),Le=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Le&&it.addToRenderList(S,M),this.info.render.frame++,X===!0&&Te.beginShadows();const $=x.state.shadowsArray;je.render($,M,B),X===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=S.opaque,q=S.transmissive;if(x.setupLights(),B.isArrayCamera){const Me=B.cameras;if(q.length>0)for(let ze=0,Ye=Me.length;ze<Ye;ze++){const Xe=Me[ze];ta(ae,q,M,Xe)}Le&&it.render(M);for(let ze=0,Ye=Me.length;ze<Ye;ze++){const Xe=Me[ze];ya(S,M,Xe,Xe.viewport)}}else q.length>0&&ta(ae,q,M,B),Le&&it.render(M),ya(S,M,B);W!==null&&(L.updateMultisampleRenderTarget(W),L.updateRenderTargetMipmap(W)),M.isScene===!0&&M.onAfterRender(U,M,B),Mt.resetDefaultState(),D=-1,N=null,O.pop(),O.length>0?(x=O[O.length-1],X===!0&&Te.setGlobalState(U.clippingPlanes,x.state.camera)):x=null,I.pop(),I.length>0?S=I[I.length-1]:S=null};function $a(M,B,$,ae){if(M.visible===!1)return;if(M.layers.test(B.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(B);else if(M.isLight)x.pushLight(M),M.castShadow&&x.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||R.intersectsSprite(M)){ae&&He.setFromMatrixPosition(M.matrixWorld).applyMatrix4(De);const ze=me.update(M),Ye=M.material;Ye.visible&&S.push(M,ze,Ye,$,He.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||R.intersectsObject(M))){const ze=me.update(M),Ye=M.material;if(ae&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),He.copy(M.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),He.copy(ze.boundingSphere.center)),He.applyMatrix4(M.matrixWorld).applyMatrix4(De)),Array.isArray(Ye)){const Xe=ze.groups;for(let nt=0,tt=Xe.length;nt<tt;nt++){const Ve=Xe[nt],St=Ye[Ve.materialIndex];St&&St.visible&&S.push(M,ze,St,$,He.z,Ve)}}else Ye.visible&&S.push(M,ze,Ye,$,He.z,null)}}const Me=M.children;for(let ze=0,Ye=Me.length;ze<Ye;ze++)$a(Me[ze],B,$,ae)}function ya(M,B,$,ae){const q=M.opaque,Me=M.transmissive,ze=M.transparent;x.setupLightsView($),X===!0&&Te.setGlobalState(U.clippingPlanes,$),ae&&Pe.viewport(k.copy(ae)),q.length>0&&zi(q,B,$),Me.length>0&&zi(Me,B,$),ze.length>0&&zi(ze,B,$),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function ta(M,B,$,ae){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ae.id]===void 0&&(x.state.transmissionRenderTarget[ae.id]=new Dr(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Ac:Za,minFilter:Cr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));const Me=x.state.transmissionRenderTarget[ae.id],ze=ae.viewport||k;Me.setSize(ze.z,ze.w);const Ye=U.getRenderTarget();U.setRenderTarget(Me),U.getClearColor(xe),pe=U.getClearAlpha(),pe<1&&U.setClearColor(16777215,.5),U.clear(),Le&&it.render($);const Xe=U.toneMapping;U.toneMapping=ks;const nt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),x.setupLightsView(ae),X===!0&&Te.setGlobalState(U.clippingPlanes,ae),zi(M,$,ae),L.updateMultisampleRenderTarget(Me),L.updateRenderTargetMipmap(Me),rt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Ve=0,St=B.length;Ve<St;Ve++){const Ht=B[Ve],Yt=Ht.object,Ln=Ht.geometry,Lt=Ht.material,$e=Ht.group;if(Lt.side===Ha&&Yt.layers.test(ae.layers)){const Zn=Lt.side;Lt.side=ni,Lt.needsUpdate=!0,vi(Yt,$,ae,Ln,Lt,$e),Lt.side=Zn,Lt.needsUpdate=!0,tt=!0}}tt===!0&&(L.updateMultisampleRenderTarget(Me),L.updateRenderTargetMipmap(Me))}U.setRenderTarget(Ye),U.setClearColor(xe,pe),nt!==void 0&&(ae.viewport=nt),U.toneMapping=Xe}function zi(M,B,$){const ae=B.isScene===!0?B.overrideMaterial:null;for(let q=0,Me=M.length;q<Me;q++){const ze=M[q],Ye=ze.object,Xe=ze.geometry,nt=ae===null?ze.material:ae,tt=ze.group;Ye.layers.test($.layers)&&vi(Ye,B,$,Xe,nt,tt)}}function vi(M,B,$,ae,q,Me){M.onBeforeRender(U,B,$,ae,q,Me),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(U,B,$,ae,M,Me),q.transparent===!0&&q.side===Ha&&q.forceSinglePass===!1?(q.side=ni,q.needsUpdate=!0,U.renderBufferDirect($,B,ae,q,M,Me),q.side=js,q.needsUpdate=!0,U.renderBufferDirect($,B,ae,q,M,Me),q.side=Ha):U.renderBufferDirect($,B,ae,q,M,Me),M.onAfterRender(U,B,$,ae,q,Me)}function Bi(M,B,$){B.isScene!==!0&&(B=Ce);const ae=Ze.get(M),q=x.state.lights,Me=x.state.shadowsArray,ze=q.state.version,Ye=qe.getParameters(M,q.state,Me,B,$),Xe=qe.getProgramCacheKey(Ye);let nt=ae.programs;ae.environment=M.isMeshStandardMaterial?B.environment:null,ae.fog=B.fog,ae.envMap=(M.isMeshStandardMaterial?re:C).get(M.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&M.envMap===null?B.environmentRotation:M.envMapRotation,nt===void 0&&(M.addEventListener("dispose",Je),nt=new Map,ae.programs=nt);let tt=nt.get(Xe);if(tt!==void 0){if(ae.currentProgram===tt&&ae.lightsStateVersion===ze)return es(M,Ye),tt}else Ye.uniforms=qe.getUniforms(M),M.onBeforeCompile(Ye,U),tt=qe.acquireProgram(Ye,Xe),nt.set(Xe,tt),ae.uniforms=Ye.uniforms;const Ve=ae.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ve.clippingPlanes=Te.uniform),es(M,Ye),ae.needsLights=Ae(M),ae.lightsStateVersion=ze,ae.needsLights&&(Ve.ambientLightColor.value=q.state.ambient,Ve.lightProbe.value=q.state.probe,Ve.directionalLights.value=q.state.directional,Ve.directionalLightShadows.value=q.state.directionalShadow,Ve.spotLights.value=q.state.spot,Ve.spotLightShadows.value=q.state.spotShadow,Ve.rectAreaLights.value=q.state.rectArea,Ve.ltc_1.value=q.state.rectAreaLTC1,Ve.ltc_2.value=q.state.rectAreaLTC2,Ve.pointLights.value=q.state.point,Ve.pointLightShadows.value=q.state.pointShadow,Ve.hemisphereLights.value=q.state.hemi,Ve.directionalShadowMap.value=q.state.directionalShadowMap,Ve.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ve.spotShadowMap.value=q.state.spotShadowMap,Ve.spotLightMatrix.value=q.state.spotLightMatrix,Ve.spotLightMap.value=q.state.spotLightMap,Ve.pointShadowMap.value=q.state.pointShadowMap,Ve.pointShadowMatrix.value=q.state.pointShadowMatrix),ae.currentProgram=tt,ae.uniformsList=null,tt}function Fi(M){if(M.uniformsList===null){const B=M.currentProgram.getUniforms();M.uniformsList=Vf.seqWithValue(B.seq,M.uniforms)}return M.uniformsList}function es(M,B){const $=Ze.get(M);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Br(M,B,$,ae,q){B.isScene!==!0&&(B=Ce),L.resetTextureUnits();const Me=B.fog,ze=ae.isMeshStandardMaterial?B.environment:null,Ye=W===null?U.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ul,Xe=(ae.isMeshStandardMaterial?re:C).get(ae.envMap||ze),nt=ae.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,tt=!!$.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ve=!!$.morphAttributes.position,St=!!$.morphAttributes.normal,Ht=!!$.morphAttributes.color;let Yt=ks;ae.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Yt=U.toneMapping);const Ln=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Lt=Ln!==void 0?Ln.length:0,$e=Ze.get(ae),Zn=x.state.lights;if(X===!0&&(ge===!0||M!==N)){const Fn=M===N&&ae.id===D;Te.setState(ae,M,Fn)}let Nt=!1;ae.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Zn.state.version||$e.outputColorSpace!==Ye||q.isBatchedMesh&&$e.batching===!1||!q.isBatchedMesh&&$e.batching===!0||q.isBatchedMesh&&$e.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&$e.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&$e.instancing===!1||!q.isInstancedMesh&&$e.instancing===!0||q.isSkinnedMesh&&$e.skinning===!1||!q.isSkinnedMesh&&$e.skinning===!0||q.isInstancedMesh&&$e.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&$e.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&$e.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&$e.instancingMorph===!1&&q.morphTexture!==null||$e.envMap!==Xe||ae.fog===!0&&$e.fog!==Me||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==Te.numPlanes||$e.numIntersection!==Te.numIntersection)||$e.vertexAlphas!==nt||$e.vertexTangents!==tt||$e.morphTargets!==Ve||$e.morphNormals!==St||$e.morphColors!==Ht||$e.toneMapping!==Yt||$e.morphTargetsCount!==Lt)&&(Nt=!0):(Nt=!0,$e.__version=ae.version);let mn=$e.currentProgram;Nt===!0&&(mn=Bi(ae,B,q));let ii=!1,gn=!1,yi=!1;const ht=mn.getUniforms(),ai=$e.uniforms;if(Pe.useProgram(mn.program)&&(ii=!0,gn=!0,yi=!0),ae.id!==D&&(D=ae.id,gn=!0),ii||N!==M){Pe.buffers.depth.getReversed()?(de.copy(M.projectionMatrix),Ww(de),Yw(de),ht.setValue(Q,"projectionMatrix",de)):ht.setValue(Q,"projectionMatrix",M.projectionMatrix),ht.setValue(Q,"viewMatrix",M.matrixWorldInverse);const On=ht.map.cameraPosition;On!==void 0&&On.setValue(Q,Ue.setFromMatrixPosition(M.matrixWorld)),et.logarithmicDepthBuffer&&ht.setValue(Q,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&ht.setValue(Q,"isOrthographic",M.isOrthographicCamera===!0),N!==M&&(N=M,gn=!0,yi=!0)}if(q.isSkinnedMesh){ht.setOptional(Q,q,"bindMatrix"),ht.setOptional(Q,q,"bindMatrixInverse");const Fn=q.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),ht.setValue(Q,"boneTexture",Fn.boneTexture,L))}q.isBatchedMesh&&(ht.setOptional(Q,q,"batchingTexture"),ht.setValue(Q,"batchingTexture",q._matricesTexture,L),ht.setOptional(Q,q,"batchingIdTexture"),ht.setValue(Q,"batchingIdTexture",q._indirectTexture,L),ht.setOptional(Q,q,"batchingColorTexture"),q._colorsTexture!==null&&ht.setValue(Q,"batchingColorTexture",q._colorsTexture,L));const ts=$.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&st.update(q,$,mn),(gn||$e.receiveShadow!==q.receiveShadow)&&($e.receiveShadow=q.receiveShadow,ht.setValue(Q,"receiveShadow",q.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(ai.envMap.value=Xe,ai.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&B.environment!==null&&(ai.envMapIntensity.value=B.environmentIntensity),gn&&(ht.setValue(Q,"toneMappingExposure",U.toneMappingExposure),$e.needsLights&&Ks(ai,yi),Me&&ae.fog===!0&&Ie.refreshFogUniforms(ai,Me),Ie.refreshMaterialUniforms(ai,ae,F,H,x.state.transmissionRenderTarget[M.id]),Vf.upload(Q,Fi($e),ai,L)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Vf.upload(Q,Fi($e),ai,L),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&ht.setValue(Q,"center",q.center),ht.setValue(Q,"modelViewMatrix",q.modelViewMatrix),ht.setValue(Q,"normalMatrix",q.normalMatrix),ht.setValue(Q,"modelMatrix",q.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const Fn=ae.uniformsGroups;for(let On=0,Hn=Fn.length;On<Hn;On++){const zc=Fn[On];j.update(zc,mn),j.bind(zc,mn)}}return mn}function Ks(M,B){M.ambientLightColor.needsUpdate=B,M.lightProbe.needsUpdate=B,M.directionalLights.needsUpdate=B,M.directionalLightShadows.needsUpdate=B,M.pointLights.needsUpdate=B,M.pointLightShadows.needsUpdate=B,M.spotLights.needsUpdate=B,M.spotLightShadows.needsUpdate=B,M.rectAreaLights.needsUpdate=B,M.hemisphereLights.needsUpdate=B}function Ae(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(M,B,$){Ze.get(M.texture).__webglTexture=B,Ze.get(M.depthTexture).__webglTexture=$;const ae=Ze.get(M);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=$===void 0,ae.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,B){const $=Ze.get(M);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(M,B=0,$=0){W=M,G=B,z=$;let ae=!0,q=null,Me=!1,ze=!1;if(M){const Xe=Ze.get(M);if(Xe.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(Q.FRAMEBUFFER,null),ae=!1;else if(Xe.__webglFramebuffer===void 0)L.setupRenderTarget(M);else if(Xe.__hasExternalTextures)L.rebindTextures(M,Ze.get(M.texture).__webglTexture,Ze.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ve=M.depthTexture;if(Xe.__boundDepthTexture!==Ve){if(Ve!==null&&Ze.has(Ve)&&(M.width!==Ve.image.width||M.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(M)}}const nt=M.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(ze=!0);const tt=Ze.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(tt[B])?q=tt[B][$]:q=tt[B],Me=!0):M.samples>0&&L.useMultisampledRTT(M)===!1?q=Ze.get(M).__webglMultisampledFramebuffer:Array.isArray(tt)?q=tt[$]:q=tt,k.copy(M.viewport),fe.copy(M.scissor),oe=M.scissorTest}else k.copy(Ne).multiplyScalar(F).floor(),fe.copy(Be).multiplyScalar(F).floor(),oe=Ke;if(Pe.bindFramebuffer(Q.FRAMEBUFFER,q)&&ae&&Pe.drawBuffers(M,q),Pe.viewport(k),Pe.scissor(fe),Pe.setScissorTest(oe),Me){const Xe=Ze.get(M.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+B,Xe.__webglTexture,$)}else if(ze){const Xe=Ze.get(M.texture),nt=B||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Xe.__webglTexture,$||0,nt)}D=-1},this.readRenderTargetPixels=function(M,B,$,ae,q,Me,ze){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ze!==void 0&&(Ye=Ye[ze]),Ye){Pe.bindFramebuffer(Q.FRAMEBUFFER,Ye);try{const Xe=M.texture,nt=Xe.format,tt=Xe.type;if(!et.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=M.width-ae&&$>=0&&$<=M.height-q&&Q.readPixels(B,$,ae,q,ot.convert(nt),ot.convert(tt),Me)}finally{const Xe=W!==null?Ze.get(W).__webglFramebuffer:null;Pe.bindFramebuffer(Q.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(M,B,$,ae,q,Me,ze){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ze!==void 0&&(Ye=Ye[ze]),Ye){const Xe=M.texture,nt=Xe.format,tt=Xe.type;if(!et.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=M.width-ae&&$>=0&&$<=M.height-q){Pe.bindFramebuffer(Q.FRAMEBUFFER,Ye);const Ve=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ve),Q.bufferData(Q.PIXEL_PACK_BUFFER,Me.byteLength,Q.STREAM_READ),Q.readPixels(B,$,ae,q,ot.convert(nt),ot.convert(tt),0);const St=W!==null?Ze.get(W).__webglFramebuffer:null;Pe.bindFramebuffer(Q.FRAMEBUFFER,St);const Ht=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await qw(Q,Ht,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ve),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Me),Q.deleteBuffer(Ve),Q.deleteSync(Ht),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,B=null,$=0){M.isTexture!==!0&&(fc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,M=arguments[1]);const ae=Math.pow(2,-$),q=Math.floor(M.image.width*ae),Me=Math.floor(M.image.height*ae),ze=B!==null?B.x:0,Ye=B!==null?B.y:0;L.setTexture2D(M,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,$,0,0,ze,Ye,q,Me),Pe.unbindTexture()},this.copyTextureToTexture=function(M,B,$=null,ae=null,q=0){M.isTexture!==!0&&(fc("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,M=arguments[1],B=arguments[2],q=arguments[3]||0,$=null);let Me,ze,Ye,Xe,nt,tt,Ve,St,Ht;const Yt=M.isCompressedTexture?M.mipmaps[q]:M.image;$!==null?(Me=$.max.x-$.min.x,ze=$.max.y-$.min.y,Ye=$.isBox3?$.max.z-$.min.z:1,Xe=$.min.x,nt=$.min.y,tt=$.isBox3?$.min.z:0):(Me=Yt.width,ze=Yt.height,Ye=Yt.depth||1,Xe=0,nt=0,tt=0),ae!==null?(Ve=ae.x,St=ae.y,Ht=ae.z):(Ve=0,St=0,Ht=0);const Ln=ot.convert(B.format),Lt=ot.convert(B.type);let $e;B.isData3DTexture?(L.setTexture3D(B,0),$e=Q.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),$e=Q.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),$e=Q.TEXTURE_2D),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,B.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,B.unpackAlignment);const Zn=Q.getParameter(Q.UNPACK_ROW_LENGTH),Nt=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),mn=Q.getParameter(Q.UNPACK_SKIP_PIXELS),ii=Q.getParameter(Q.UNPACK_SKIP_ROWS),gn=Q.getParameter(Q.UNPACK_SKIP_IMAGES);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Yt.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Yt.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,Xe),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,nt),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,tt);const yi=M.isDataArrayTexture||M.isData3DTexture,ht=B.isDataArrayTexture||B.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){const ai=Ze.get(M),ts=Ze.get(B),Fn=Ze.get(ai.__renderTarget),On=Ze.get(ts.__renderTarget);Pe.bindFramebuffer(Q.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Pe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Hn=0;Hn<Ye;Hn++)yi&&Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ze.get(M).__webglTexture,q,tt+Hn),M.isDepthTexture?(ht&&Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ze.get(B).__webglTexture,q,Ht+Hn),Q.blitFramebuffer(Xe,nt,Me,ze,Ve,St,Me,ze,Q.DEPTH_BUFFER_BIT,Q.NEAREST)):ht?Q.copyTexSubImage3D($e,q,Ve,St,Ht+Hn,Xe,nt,Me,ze):Q.copyTexSubImage2D($e,q,Ve,St,Ht+Hn,Xe,nt,Me,ze);Pe.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else ht?M.isDataTexture||M.isData3DTexture?Q.texSubImage3D($e,q,Ve,St,Ht,Me,ze,Ye,Ln,Lt,Yt.data):B.isCompressedArrayTexture?Q.compressedTexSubImage3D($e,q,Ve,St,Ht,Me,ze,Ye,Ln,Yt.data):Q.texSubImage3D($e,q,Ve,St,Ht,Me,ze,Ye,Ln,Lt,Yt):M.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,q,Ve,St,Me,ze,Ln,Lt,Yt.data):M.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,q,Ve,St,Yt.width,Yt.height,Ln,Yt.data):Q.texSubImage2D(Q.TEXTURE_2D,q,Ve,St,Me,ze,Ln,Lt,Yt);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Zn),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Nt),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,mn),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,ii),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,gn),q===0&&B.generateMipmaps&&Q.generateMipmap($e),Pe.unbindTexture()},this.copyTextureToTexture3D=function(M,B,$=null,ae=null,q=0){return M.isTexture!==!0&&(fc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,ae=arguments[1]||null,M=arguments[2],B=arguments[3],q=arguments[4]||0),fc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,B,$,ae,q)},this.initRenderTarget=function(M){Ze.get(M).__webglFramebuffer===void 0&&L.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?L.setTextureCube(M,0):M.isData3DTexture?L.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?L.setTexture2DArray(M,0):L.setTexture2D(M,0),Pe.unbindTexture()},this.resetState=function(){G=0,z=0,W=null,Pe.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ga}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Ot._getDrawingBufferColorSpace(e),n.unpackColorSpace=Ot._getUnpackColorSpace()}}class aD extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _a,this.environmentIntensity=1,this.environmentRotation=new _a,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class sD{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=vg,this.updateRanges=[],this.version=0,this.uuid=qa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,s){e*=this.stride,s*=n.stride;for(let l=0,c=this.stride;l<c;l++)this.array[e+l]=n.array[s+l];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xn=new ne;class Zf{constructor(e,n,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,s=this.data.count;n<s;n++)Xn.fromBufferAttribute(this,n),Xn.applyMatrix4(e),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let n=0,s=this.count;n<s;n++)Xn.fromBufferAttribute(this,n),Xn.applyNormalMatrix(e),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let n=0,s=this.count;n<s;n++)Xn.fromBufferAttribute(this,n),Xn.transformDirection(e),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}getComponent(e,n){let s=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(s=Zi(s,this.array)),s}setComponent(e,n,s){return this.normalized&&(s=jt(s,this.array)),this.data.array[e*this.data.stride+this.offset+n]=s,this}setX(e,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Zi(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Zi(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Zi(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Zi(n,this.array)),n}setXY(e,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=jt(n,this.array),s=jt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=s,this}setXYZ(e,n,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(n=jt(n,this.array),s=jt(s,this.array),l=jt(l,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=s,this.data.array[e+2]=l,this}setXYZW(e,n,s,l,c){return e=e*this.data.stride+this.offset,this.normalized&&(n=jt(n,this.array),s=jt(s,this.array),l=jt(l,this.array),c=jt(c,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=s,this.data.array[e+2]=l,this.data.array[e+3]=c,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[l+c])}return new Oi(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class nE extends qs{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Fo;const oc=new ne,Ho=new ne,ko=new ne,Vo=new ct,lc=new ct,iE=new $t,Af=new ne,cc=new ne,wf=new ne,TS=new ct,ym=new ct,AS=new ct;class rD extends yn{constructor(e=new nE){if(super(),this.isSprite=!0,this.type="Sprite",Fo===void 0){Fo=new _i;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new sD(n,5);Fo.setIndex([0,1,2,0,2,3]),Fo.setAttribute("position",new Zf(s,3,0,!1)),Fo.setAttribute("uv",new Zf(s,2,3,!1))}this.geometry=Fo,this.material=e,this.center=new ct(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ho.setFromMatrixScale(this.matrixWorld),iE.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ko.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ho.multiplyScalar(-ko.z);const s=this.material.rotation;let l,c;s!==0&&(c=Math.cos(s),l=Math.sin(s));const d=this.center;Cf(Af.set(-.5,-.5,0),ko,d,Ho,l,c),Cf(cc.set(.5,-.5,0),ko,d,Ho,l,c),Cf(wf.set(.5,.5,0),ko,d,Ho,l,c),TS.set(0,0),ym.set(1,0),AS.set(1,1);let h=e.ray.intersectTriangle(Af,cc,wf,!1,oc);if(h===null&&(Cf(cc.set(-.5,.5,0),ko,d,Ho,l,c),ym.set(0,1),h=e.ray.intersectTriangle(Af,wf,cc,!1,oc),h===null))return;const p=e.ray.origin.distanceTo(oc);p<e.near||p>e.far||n.push({distance:p,point:oc.clone(),uv:Ui.getInterpolation(oc,Af,cc,wf,TS,ym,AS,new ct),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Cf(a,e,n,s,l,c){Vo.subVectors(a,n).addScalar(.5).multiply(s),l!==void 0?(lc.x=c*Vo.x-l*Vo.y,lc.y=l*Vo.x+c*Vo.y):lc.copy(Vo),a.copy(e),a.x+=lc.x,a.y+=lc.y,a.applyMatrix4(iE)}class aE extends qs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Kf=new ne,Qf=new ne,wS=new $t,uc=new Cc,Rf=new wc,xm=new ne,CS=new ne;class oD extends yn{constructor(e=new _i,n=new aE){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,s=[0];for(let l=1,c=n.count;l<c;l++)Kf.fromBufferAttribute(n,l-1),Qf.fromBufferAttribute(n,l),s[l]=s[l-1],s[l]+=Kf.distanceTo(Qf);e.setAttribute("lineDistance",new gi(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const s=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Rf.copy(s.boundingSphere),Rf.applyMatrix4(l),Rf.radius+=c,e.ray.intersectsSphere(Rf)===!1)return;wS.copy(l).invert(),uc.copy(e.ray).applyMatrix4(wS);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=this.isLineSegments?2:1,g=s.index,y=s.attributes.position;if(g!==null){const b=Math.max(0,d.start),T=Math.min(g.count,d.start+d.count);for(let w=b,S=T-1;w<S;w+=m){const x=g.getX(w),I=g.getX(w+1),O=Nf(this,e,uc,p,x,I);O&&n.push(O)}if(this.isLineLoop){const w=g.getX(T-1),S=g.getX(b),x=Nf(this,e,uc,p,w,S);x&&n.push(x)}}else{const b=Math.max(0,d.start),T=Math.min(y.count,d.start+d.count);for(let w=b,S=T-1;w<S;w+=m){const x=Nf(this,e,uc,p,w,w+1);x&&n.push(x)}if(this.isLineLoop){const w=Nf(this,e,uc,p,T-1,b);w&&n.push(w)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const l=n[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function Nf(a,e,n,s,l,c){const d=a.geometry.attributes.position;if(Kf.fromBufferAttribute(d,l),Qf.fromBufferAttribute(d,c),n.distanceSqToSegment(Kf,Qf,xm,CS)>s)return;xm.applyMatrix4(a.matrixWorld);const p=e.ray.origin.distanceTo(xm);if(!(p<e.near||p>e.far))return{distance:p,point:CS.clone().applyMatrix4(a.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:a}}const RS=new ne,NS=new ne;class lD extends oD{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,s=[];for(let l=0,c=n.count;l<c;l+=2)RS.fromBufferAttribute(n,l),NS.fromBufferAttribute(n,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+RS.distanceTo(NS);e.setAttribute("lineDistance",new gi(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sE extends qs{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const DS=new $t,xg=new Cc,Df=new wc,Uf=new ne;class cD extends yn{constructor(e=new _i,n=new sE){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const s=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Df.copy(s.boundingSphere),Df.applyMatrix4(l),Df.radius+=c,e.ray.intersectsSphere(Df)===!1)return;DS.copy(l).invert(),xg.copy(e.ray).applyMatrix4(DS);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=s.index,_=s.attributes.position;if(m!==null){const y=Math.max(0,d.start),b=Math.min(m.count,d.start+d.count);for(let T=y,w=b;T<w;T++){const S=m.getX(T);Uf.fromBufferAttribute(_,S),US(Uf,S,p,l,e,n,this)}}else{const y=Math.max(0,d.start),b=Math.min(_.count,d.start+d.count);for(let T=y,w=b;T<w;T++)Uf.fromBufferAttribute(_,T),US(Uf,T,p,l,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const l=n[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const h=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function US(a,e,n,s,l,c,d){const h=xg.distanceSqToPoint(a);if(h<n){const p=new ne;xg.closestPointToPoint(a,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(h),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:d})}}class uD extends Wn{constructor(e,n,s,l,c,d,h,p,m){super(e,n,s,l,c,d,h,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qg extends _i{constructor(e=1,n=32,s=16,l=0,c=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:s,phiStart:l,phiLength:c,thetaStart:d,thetaLength:h},n=Math.max(3,Math.floor(n)),s=Math.max(2,Math.floor(s));const p=Math.min(d+h,Math.PI);let m=0;const g=[],_=new ne,y=new ne,b=[],T=[],w=[],S=[];for(let x=0;x<=s;x++){const I=[],O=x/s;let U=0;x===0&&d===0?U=.5/n:x===s&&p===Math.PI&&(U=-.5/n);for(let Z=0;Z<=n;Z++){const G=Z/n;_.x=-e*Math.cos(l+G*c)*Math.sin(d+O*h),_.y=e*Math.cos(d+O*h),_.z=e*Math.sin(l+G*c)*Math.sin(d+O*h),T.push(_.x,_.y,_.z),y.copy(_).normalize(),w.push(y.x,y.y,y.z),S.push(G+U,1-O),I.push(m++)}g.push(I)}for(let x=0;x<s;x++)for(let I=0;I<n;I++){const O=g[x][I+1],U=g[x][I],Z=g[x+1][I],G=g[x+1][I+1];(x!==0||d>0)&&b.push(O,U,G),(x!==s-1||p<Math.PI)&&b.push(U,Z,G)}this.setIndex(b),this.setAttribute("position",new gi(T,3)),this.setAttribute("normal",new gi(w,3)),this.setAttribute("uv",new gi(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qg(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fD extends qs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pb,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rE extends yn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const Sm=new $t,LS=new ne,OS=new ne;class dD{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jg,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,s=this.matrix;LS.setFromMatrixPosition(e.matrixWorld),n.position.copy(LS),OS.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(OS),n.updateMatrixWorld(),Sm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sm),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Sm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class hD extends dD{constructor(){super(new Kb(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class IS extends rE{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new hD}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class pD extends rE{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const PS=new $t;class mD{constructor(e,n,s=0,l=1/0){this.ray=new Cc(e,n),this.near=s,this.far=l,this.camera=null,this.layers=new Gg,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return PS.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(PS),this}intersectObject(e,n=!0,s=[]){return Sg(e,this,s,n),s.sort(zS),s}intersectObjects(e,n=!0,s=[]){for(let l=0,c=e.length;l<c;l++)Sg(e[l],this,s,n);return s.sort(zS),s}}function zS(a,e){return a.distance-e.distance}function Sg(a,e,n,s){let l=!0;if(a.layers.test(e.layers)&&a.raycast(e,n)===!1&&(l=!1),l===!0&&s===!0){const c=a.children;for(let d=0,h=c.length;d<h;d++)Sg(c[d],e,n,!0)}}class BS{constructor(e=1,n=0,s=0){return this.radius=e,this.phi=n,this.theta=s,this}set(e,n,s){return this.radius=e,this.phi=n,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,s){return this.radius=Math.sqrt(e*e+n*n+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(Bn(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class gD extends Pr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ig}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ig);const FS={type:"change"},Wg={type:"start"},oE={type:"end"},Lf=new Cc,HS=new Is,_D=Math.cos(70*Bb.DEG2RAD),vn=new ne,ti=2*Math.PI,Wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bm=1e-6;class vD extends gD{constructor(e,n=null){super(e,n),this.state=Wt.NONE,this.enabled=!0,this.target=new ne,this.cursor=new ne,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qo.ROTATE,MIDDLE:qo.DOLLY,RIGHT:qo.PAN},this.touches={ONE:Go.ROTATE,TWO:Go.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ne,this._lastQuaternion=new Ur,this._lastTargetPosition=new ne,this._quat=new Ur().setFromUnitVectors(e.up,new ne(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new BS,this._sphericalDelta=new BS,this._scale=1,this._panOffset=new ne,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new ne,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xD.bind(this),this._onPointerDown=yD.bind(this),this._onPointerUp=SD.bind(this),this._onContextMenu=CD.bind(this),this._onMouseWheel=MD.bind(this),this._onKeyDown=TD.bind(this),this._onTouchStart=AD.bind(this),this._onTouchMove=wD.bind(this),this._onMouseDown=bD.bind(this),this._onMouseMove=ED.bind(this),this._interceptControlDown=RD.bind(this),this._interceptControlUp=ND.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(FS),this.update(),this.state=Wt.NONE}update(e=null){const n=this.object.position;vn.copy(n).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===Wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ti:s>Math.PI&&(s-=ti),l<-Math.PI?l+=ti:l>Math.PI&&(l-=ti),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const d=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=d!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),n.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let d=null;if(this.object.isPerspectiveCamera){const h=vn.length();d=this._clampDistance(h*this._scale);const p=h-d;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const h=new ne(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const m=new ne(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(h),this.object.updateMatrixWorld(),d=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;d!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(d).add(this.object.position):(Lf.origin.copy(this.object.position),Lf.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lf.direction))<_D?this.object.lookAt(this.target):(HS.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lf.intersectPlane(HS,this.target))))}else if(this.object.isOrthographicCamera){const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),d!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>bm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bm||this._lastTargetPosition.distanceToSquared(this.target)>bm?(this.dispatchEvent(FS),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ti/60*this.autoRotateSpeed*e:ti/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){vn.setFromMatrixColumn(n,0),vn.multiplyScalar(-e),this._panOffset.add(vn)}_panUp(e,n){this.screenSpacePanning===!0?vn.setFromMatrixColumn(n,1):(vn.setFromMatrixColumn(n,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(e),this._panOffset.add(vn)}_pan(e,n){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;vn.copy(l).sub(this.target);let c=vn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*c/s.clientHeight,this.object.matrix),this._panUp(2*n*c/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,c=n-s.top,d=s.width,h=s.height;this._mouse.x=l/d*2-1,this._mouse.y=-(c/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/n.clientHeight),this._rotateUp(ti*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(ti*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-ti*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(ti*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-ti*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),l=.5*(e.pageY+n.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),l=.5*(e.pageY+n.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),s=e.pageX-n.x,l=e.pageY-n.y,c=Math.sqrt(s*s+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),c=.5*(e.pageY+s.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/n.clientHeight),this._rotateUp(ti*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),l=.5*(e.pageY+n.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),s=e.pageX-n.x,l=e.pageY-n.y,c=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const d=(e.pageX+n.x)*.5,h=(e.pageY+n.y)*.5;this._updateZoomParameters(d,h)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new ct,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function yD(a){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(a.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(a)&&(this._addPointer(a),a.pointerType==="touch"?this._onTouchStart(a):this._onMouseDown(a)))}function xD(a){this.enabled!==!1&&(a.pointerType==="touch"?this._onTouchMove(a):this._onMouseMove(a))}function SD(a){switch(this._removePointer(a),this._pointers.length){case 0:this.domElement.releasePointerCapture(a.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(oE),this.state=Wt.NONE;break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function bD(a){let e;switch(a.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case qo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(a),this.state=Wt.DOLLY;break;case qo.ROTATE:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=Wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=Wt.ROTATE}break;case qo.PAN:if(a.ctrlKey||a.metaKey||a.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(a),this.state=Wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(a),this.state=Wt.PAN}break;default:this.state=Wt.NONE}this.state!==Wt.NONE&&this.dispatchEvent(Wg)}function ED(a){switch(this.state){case Wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(a);break;case Wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(a);break;case Wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(a);break}}function MD(a){this.enabled===!1||this.enableZoom===!1||this.state!==Wt.NONE||(a.preventDefault(),this.dispatchEvent(Wg),this._handleMouseWheel(this._customWheelEvent(a)),this.dispatchEvent(oE))}function TD(a){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(a)}function AD(a){switch(this._trackPointer(a),this._pointers.length){case 1:switch(this.touches.ONE){case Go.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(a),this.state=Wt.TOUCH_ROTATE;break;case Go.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(a),this.state=Wt.TOUCH_PAN;break;default:this.state=Wt.NONE}break;case 2:switch(this.touches.TWO){case Go.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(a),this.state=Wt.TOUCH_DOLLY_PAN;break;case Go.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(a),this.state=Wt.TOUCH_DOLLY_ROTATE;break;default:this.state=Wt.NONE}break;default:this.state=Wt.NONE}this.state!==Wt.NONE&&this.dispatchEvent(Wg)}function wD(a){switch(this._trackPointer(a),this.state){case Wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(a),this.update();break;case Wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(a),this.update();break;case Wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(a),this.update();break;case Wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(a),this.update();break;default:this.state=Wt.NONE}}function CD(a){this.enabled!==!1&&a.preventDefault()}function RD(a){a.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ND(a){a.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function DD({clusters:a=[],isolatedClusterId:e,onToggleCluster:n}){return a.length?E.jsx("div",{"aria-label":"Topic cluster legend",className:"flex flex-wrap items-center gap-1.5 max-w-[min(460px,calc(100vw-32px))]",children:a.map(s=>{const l=Xo(s.id),c=e===s.id;return E.jsxs("button",{type:"button",onClick:()=>n(s.id),"aria-pressed":c,style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`map-glass min-h-[38px] px-3 py-1.5 rounded-full border text-[12px] font-medium flex items-center gap-2 shadow-warm hover:-translate-y-0.5 active:scale-[0.96] transition-all duration-250 cursor-pointer ${c?"border-[#d6b88d] bg-[#d6b88d] text-[#161719]":"border-[#2f3137] text-[#f2ece1] hover:border-[#d6b88d]"}`,children:[E.jsx("span",{className:"w-2.5 h-2.5 rounded-full shrink-0",style:{backgroundColor:c?"#161719":l,boxShadow:c?"none":`0 0 8px ${l}66`},"aria-hidden":"true"}),E.jsx("span",{className:"truncate max-w-[150px]",children:s.label}),E.jsx("span",{className:`text-[11px] ${c?"text-[#161719]/75":"text-[#878073]"}`,children:s.chunk_count})]},s.id)})}):null}function UD({onZoomIn:a,onZoomOut:e,onFit:n,is2DMode:s,onToggle2D:l}){return E.jsxs("div",{"aria-label":"Map zoom and view controls",className:"map-glass border border-[#2f3137] rounded-[22px] shadow-warm p-1.5 flex items-center gap-1",children:[E.jsx("button",{type:"button",onClick:a,"aria-label":"Zoom in",title:"Zoom in",className:"min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#f2ece1] hover:bg-[#27292f] hover:text-[#d6b88d] active:scale-[0.94] transition-all duration-200 cursor-pointer",children:E.jsx(Og,{className:"w-4 h-4"})}),E.jsx("button",{type:"button",onClick:e,"aria-label":"Zoom out",title:"Zoom out",className:"min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#f2ece1] hover:bg-[#27292f] hover:text-[#d6b88d] active:scale-[0.94] transition-all duration-200 cursor-pointer",children:E.jsx(dA,{className:"w-4 h-4"})}),E.jsxs("button",{type:"button",onClick:n,"aria-label":"Fit all nodes",title:"Fit view",className:"min-h-[44px] px-3 rounded-full flex items-center justify-center gap-1.5 text-[12.5px] font-medium text-[#f2ece1] hover:bg-[#27292f] hover:text-[#d6b88d] active:scale-[0.96] transition-all duration-200 cursor-pointer",children:[E.jsx(cA,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:"Fit"})]}),E.jsx("div",{className:"w-px h-6 bg-[#2f3137] mx-0.5","aria-hidden":"true"}),E.jsxs("button",{type:"button",onClick:l,"aria-pressed":s,"aria-label":s?"Switch to 3D graph view":"Switch to accessible 2D list view",title:s?"3D View":"2D List",className:`min-h-[44px] px-3 rounded-full flex items-center gap-1.5 text-[12.5px] font-medium active:scale-[0.96] transition-all duration-200 cursor-pointer ${s?"bg-[#d6b88d] text-[#161719]":"text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1]"}`,children:[E.jsx(sA,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:s?"3D":"2D List"})]})]})}function LD({node:a,detail:e,loading:n,clusterChunkCount:s,onClose:l,onAskAbout:c,onQuizMe:d}){if(Re.useEffect(()=>{if(!a)return;const g=_=>{_.key==="Escape"&&l()};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[a,l]),!a)return null;const h=Xo(a.cluster_id),p=a.source_file||"Study Note",m=(e==null?void 0:e.text)||a.text||a.preview||"";return E.jsxs("aside",{"aria-label":"Concept inspector",className:"anim-rise fixed z-30 bottom-[78px] inset-x-3 min-[820px]:absolute min-[820px]:bottom-auto min-[820px]:inset-x-auto min-[820px]:top-4 min-[820px]:right-4 min-[820px]:w-[300px] bg-[#1f2024] border border-[#2f3137] rounded-[22px] shadow-warm-lg p-5 max-h-[60vh] min-[820px]:max-h-[calc(100%-96px)] flex flex-col gap-3.5",children:[E.jsxs("div",{className:"flex items-start justify-between gap-2",children:[E.jsxs("div",{className:"min-w-0",children:[E.jsx("h2",{className:"font-heading text-[18px] font-semibold text-[#f2ece1] leading-snug break-words",children:p}),E.jsxs("p",{className:"text-[12px] text-[#878073] mt-0.5",children:["Page ",a.page??1," · Chunk #",(a.chunk_index??0)+1]})]}),E.jsx("button",{type:"button",onClick:l,"aria-label":"Close inspector",className:"min-h-[44px] min-w-[44px] -mt-2 -mr-2 rounded-full flex items-center justify-center text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1] active:scale-[0.94] transition-all duration-200 cursor-pointer shrink-0",children:E.jsx(sd,{className:"w-4 h-4"})})]}),E.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[E.jsxs("span",{className:"inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111214] border border-[#2f3137] text-[#f2ece1] text-[11.5px] font-medium",children:[E.jsx("span",{className:"w-2 h-2 rounded-full",style:{backgroundColor:h},"aria-hidden":"true"}),E.jsx("span",{className:"truncate max-w-[160px]",children:a.cluster_label})]}),E.jsxs("span",{className:"inline-flex items-center px-2.5 py-1 rounded-full bg-[#2e2820] text-[#d6b88d] text-[11.5px] font-medium",children:[s," ",s===1?"chunk":"chunks"]})]}),E.jsx("div",{className:"flex-1 min-h-0 overflow-y-auto pr-1",children:n?E.jsxs("div",{className:"space-y-3 py-1",children:[E.jsx(rd,{size:"sm",label:"Reading passage..."}),E.jsx(mi,{count:3,className:"h-4"})]}):E.jsx("p",{className:"text-[13.5px] text-[#bdb4a4] leading-relaxed whitespace-pre-wrap",children:m})}),E.jsxs("div",{className:"flex items-center gap-2 pt-1",children:[E.jsxs("button",{type:"button",onClick:()=>c(a,m),className:"flex-1 min-h-[44px] px-3.5 py-2 rounded-full bg-[#d6b88d] text-[#161719] text-[12.5px] font-semibold flex items-center justify-center gap-1.5 hover:bg-[#e5cba4] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer",children:[E.jsx(Lg,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:"Ask about this"})]}),E.jsxs("button",{type:"button",onClick:()=>d(a.cluster_id),className:"min-h-[44px] px-3.5 py-2 rounded-full bg-[#2e2820] border border-[#d6b88d]/30 text-[#d6b88d] text-[12.5px] font-medium flex items-center justify-center gap-1.5 hover:bg-[#d6b88d]/20 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer",children:[E.jsx(ad,{className:"w-3.5 h-3.5"}),E.jsx("span",{children:"Quiz me"})]})]})]})}function OD(a,e){const n=document.createElement("canvas"),s=n.getContext("2d"),l=2,c='600 20px "Inter", system-ui, sans-serif';s.font=c;const d=20,h=Math.ceil(s.measureText(a).width),p=Math.max(100,h+d*2)*l,m=40*l;n.width=p,n.height=m,s.scale(l,l);const g=p/l,_=m/l;s.fillStyle="rgba(31, 32, 36, 0.92)",s.strokeStyle=e||"#d6b88d",s.lineWidth=2,s.beginPath(),s.roundRect(1.5,1.5,g-3,_-3,18),s.fill(),s.stroke(),s.font=c,s.fillStyle="#f2ece1",s.textAlign="center",s.textBaseline="middle",s.fillText(a,g/2,_/2+1);const y=new uD(n);y.minFilter=Ki;const b=new nE({map:y,transparent:!0,depthWrite:!1,opacity:0}),T=new rD(b),w=.025;return T.scale.set(g*w,_*w,1),T.renderOrder=10,T}function ID({mapData:a,loading:e,error:n,onRetry:s,searchQuery:l,selectedNode:c,selectedDetail:d,detailLoading:h,onSelectNode:p,onCloseInspector:m,onAskAbout:g,onQuizMe:_,onOpenUpload:y}){const b=Re.useRef(null),T=Re.useRef(null),[w,S]=Re.useState(null),[x,I]=Re.useState(null),[O,U]=Re.useState({x:0,y:0}),[Z,G]=Re.useState(!1),[z,W]=Re.useState(!1),D=(a==null?void 0:a.nodes)||[],N=(a==null?void 0:a.clusters)||[],k=(a==null?void 0:a.edges)||[],fe=Re.useMemo(()=>{const H=new Map;for(const F of N)H.set(F.id,F.chunk_count||1);return H},[N]),oe=Re.useMemo(()=>{const H=(l||"").trim().toLowerCase();return H?new Set(D.filter(F=>`${F.source_file} ${F.cluster_label} ${F.text||F.preview||""}`.toLowerCase().includes(H)).map(F=>F.chunk_id)):new Set},[D,l]);Re.useEffect(()=>{if(Z||z||D.length===0)return;const H=b.current;if(!H)return;const F=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let ue;try{ue=new iD({antialias:!0,powerPreference:"high-performance"})}catch{W(!0),G(!0);return}const be=Math.max(1,H.clientWidth),Ne=Math.max(1,H.clientHeight);ue.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),ue.setSize(be,Ne),H.innerHTML="",H.appendChild(ue.domElement);const Be=new aD;Be.background=new Rt("#161719");const Ke=new Di(50,be/Ne,.1,400);Ke.position.set(0,7,26);const R=new vD(Ke,ue.domElement);R.enableDamping=!F,R.dampingFactor=.08,R.minDistance=4,R.maxDistance=85,R.autoRotate=!F,R.autoRotateSpeed=.45;const X=()=>{R.autoRotate=!1};R.addEventListener("start",X);const ge=new pD(15920353,.9),de=new IS(14071949,1.15);de.position.set(14,24,18);const De=new IS(7316360,.75);De.position.set(-14,-8,-14),Be.add(ge,de,De);const Ue=140,He=new Float32Array(Ue*3);for(let ce=0;ce<Ue;ce+=1){const te=34+ce*19%45,he=ce*2.39996,ye=Math.acos(1-2*(ce+.5)/Ue);He[ce*3]=te*Math.sin(ye)*Math.cos(he),He[ce*3+1]=te*Math.cos(ye),He[ce*3+2]=te*Math.sin(ye)*Math.sin(he)}const Ce=new _i;Ce.setAttribute("position",new Oi(He,3));const Le=new sE({color:14071949,size:.22,transparent:!0,opacity:.28,sizeAttenuation:!0}),Et=new cD(Ce,Le);Be.add(Et);const Q=new hc;Be.add(Q);const en=new qg(.32,22,22),rt=new Map,et=[],Pe=new Map,pt=[];D.forEach((ce,te)=>{const he=Xo(ce.cluster_id),ye=new Rt(he),Oe=fe.get(ce.cluster_id)||1,Je=Math.min(1.55,.88+Math.sqrt(Oe)*.18),zt=new fD({color:ye,roughness:.42,metalness:.06,transparent:!0,opacity:F?.96:0}),Ut=new ma(en,zt);Ut.position.set(ce.x,ce.y,ce.z),Ut.scale.setScalar(F?Je:Je*.6),Ut.userData={node:ce,baseColor:ye,baseScale:Je,targetScale:Je,orderIndex:te},Q.add(Ut),rt.set(ce.chunk_id,Ut),et.push(Ut),Pe.set(ce.chunk_id,Ut.position);const gt=`${ce.source_file} · p.${ce.page??1}`,It=OD(gt,he);It.position.set(ce.x,ce.y+.85*Je,ce.z),It.userData={chunkId:ce.chunk_id,clusterId:ce.cluster_id},Q.add(It),pt.push(It)});let Ze=null,L=0;if(k.length>0){const ce=[];for(const te of k){const he=Pe.get(te.source),ye=Pe.get(te.target);!he||!ye||ce.push(he.x,he.y,he.z,ye.x,ye.y,ye.z)}if(ce.length>0){Ze=new _i,Ze.setAttribute("position",new gi(ce,3)),L=ce.length/3,F||Ze.setDrawRange(0,0);const te=new aE({color:4606032,transparent:!0,opacity:.58});Q.add(new lD(Ze,te))}}const C=new Lr;et.forEach(ce=>C.expandByPoint(ce.position));const re=C.getCenter(new ne),Se=C.getSize(new ne),Ee=Math.min(46,Math.max(12,Se.length()*1.1));R.target.copy(re),Ke.position.copy(re).add(new ne(0,Ee*.28,Ee)),R.update();const me=new mD,qe=new ct;let Ie=null,we=null;const mt=ce=>{Ie={x:ce.clientX,y:ce.clientY}},Te=ce=>{const te=ue.domElement.getBoundingClientRect();qe.x=(ce.clientX-te.left)/te.width*2-1,qe.y=-((ce.clientY-te.top)/te.height)*2+1,me.setFromCamera(qe,Ke);const he=me.intersectObjects(et,!1);if(he.length>0){const ye=he[0].object.userData.node;ue.domElement.style.cursor="pointer",we=ye.chunk_id,I(ye),U({x:Math.min(te.width-230,Math.max(12,ce.clientX-te.left+14)),y:Math.min(te.height-72,Math.max(12,ce.clientY-te.top+14))})}else ue.domElement.style.cursor="grab",we!==null&&(we=null,I(null))},je=ce=>{if(!Ie)return;const te=Math.hypot(ce.clientX-Ie.x,ce.clientY-Ie.y);if(Ie=null,te>5)return;const he=ue.domElement.getBoundingClientRect();qe.x=(ce.clientX-he.left)/he.width*2-1,qe.y=-((ce.clientY-he.top)/he.height)*2+1,me.setFromCamera(qe,Ke);const ye=me.intersectObjects(et,!1);ye.length>0&&p(ye[0].object.userData.node)};ue.domElement.addEventListener("pointerdown",mt),ue.domElement.addEventListener("pointermove",Te),ue.domElement.addEventListener("pointerup",je);const it=new ResizeObserver(()=>{const ce=Math.max(1,H.clientWidth),te=Math.max(1,H.clientHeight);Ke.aspect=ce/te,Ke.updateProjectionMatrix(),ue.setSize(ce,te)});it.observe(H);const st=performance.now(),Ge=L>0?450:0;let dt=0,ot=null,Mt=null;T.current={camera:Ke,controls:R,nodeMeshes:rt,labelSprites:pt,boxCenter:re,fitDist:Ee,hoveredIdRef:()=>we,flyTo:(ce,te)=>{if(F){R.target.copy(ce),te&&Ke.position.copy(te),R.update();return}ot=ce.clone(),Mt=te?te.clone():null}};const j=()=>{dt=requestAnimationFrame(j);const ce=performance.now()-st;if(F||(Et.rotation.y+=45e-5),ot&&(R.target.lerp(ot,.09),Mt&&Ke.position.lerp(Mt,.09),R.target.distanceTo(ot)<.06&&(!Mt||Ke.position.distanceTo(Mt)<.12)&&(ot=null,Mt=null)),!F&&Ze&&L>0){const ye=Math.min(1,ce/Ge),Oe=Math.floor(L/2*ye)*2;Ze.setDrawRange(0,Oe)}const he=Ke.position.distanceTo(R.target)<17;for(const ye of et){const Oe=ce-(Ge*.65+ye.userData.orderIndex*70),Je=!F&&ye.userData.isSelected?ye.userData.baseScale*(1.38+Math.sin(ce*.004)*.1):ye.userData.targetScale;if(!F&&Oe<320){const zt=Math.max(0,Math.min(1,Oe/320)),Ut=1-Math.pow(1-zt,3),gt=(.6+.4*Ut)*Je;ye.scale.setScalar(gt),ye.material.opacity=Ut*(ye.userData.targetOpacity??.96)}else ye.scale.setScalar(Je),ye.material.opacity=ye.userData.targetOpacity??.96}for(const ye of pt){const Je=ye.userData.chunkId===we||he;ye.material.opacity=Je?.95:0,ye.visible=Je}R.update(),ue.render(Be,Ke)};return j(),()=>{cancelAnimationFrame(dt),it.disconnect(),R.removeEventListener("start",X),ue.domElement.removeEventListener("pointerdown",mt),ue.domElement.removeEventListener("pointermove",Te),ue.domElement.removeEventListener("pointerup",je),en.dispose(),Ce.dispose(),Le.dispose(),ue.dispose(),T.current=null}},[D,k,Z,z,fe]),Re.useEffect(()=>{var ue,be;const H=T.current;if(!H)return;const F=!!(l&&l.trim());for(const[Ne,Be]of H.nodeMeshes.entries()){const Ke=Be.userData.node,R=(c==null?void 0:c.chunk_id)===Ne;Be.userData.isSelected=R;const X=oe.has(Ne),ge=w!==null&&Ke.cluster_id!==w;R?(Be.userData.targetScale=Be.userData.baseScale*1.45,Be.userData.targetOpacity=1):F?(Be.userData.targetScale=X?Be.userData.baseScale*1.25:Be.userData.baseScale*.72,Be.userData.targetOpacity=X?1:.16):ge?(Be.userData.targetScale=Be.userData.baseScale*.76,Be.userData.targetOpacity=.18):(Be.userData.targetScale=Be.userData.baseScale,Be.userData.targetOpacity=.96)}if(c){const Ne=H.nodeMeshes.get(c.chunk_id);if(Ne){const Be=H.camera.position.clone().sub(H.controls.target).normalize(),Ke=Ne.position.clone().add(Be.multiplyScalar(11));(ue=H.flyTo)==null||ue.call(H,Ne.position,Ke)}}else if(w!==null){const Ne=new Lr;let Be=0;for(const Ke of H.nodeMeshes.values())Ke.userData.node.cluster_id===w&&(Ne.expandByPoint(Ke.position),Be+=1);if(Be>0){const Ke=Ne.getCenter(new ne);(be=H.flyTo)==null||be.call(H,Ke,null)}}},[l,oe,w,c]);const xe=H=>{var Ne;const F=T.current;if(!F)return;const ue=F.camera.position.clone().sub(F.controls.target),be=Bb.clamp(ue.length()*H,4,80);ue.setLength(be),(Ne=F.flyTo)==null||Ne.call(F,F.controls.target,F.controls.target.clone().add(ue))},pe=()=>{var ue;const H=T.current;if(!H)return;const F=H.boxCenter.clone().add(new ne(0,H.fitDist*.28,H.fitDist));(ue=H.flyTo)==null||ue.call(H,H.boxCenter,F)},K=H=>{S(F=>F===H?null:H)};return e?E.jsxs("div",{className:"h-full w-full p-6 flex flex-col items-center justify-center gap-5 bg-[#161719]",children:[E.jsx(rd,{size:"lg",label:"Mapping 3D knowledge graph..."}),E.jsxs("div",{className:"w-full max-w-xl space-y-4",children:[E.jsx(mi,{className:"h-52 w-full rounded-[22px]"}),E.jsxs("div",{className:"flex justify-center gap-2",children:[E.jsx(mi,{className:"h-9 w-32 rounded-full"}),E.jsx(mi,{className:"h-9 w-32 rounded-full"})]})]})]}):n?E.jsx("div",{className:"h-full w-full p-6 flex items-center justify-center",children:E.jsx(el,{icon:E.jsx(Um,{className:"w-5 h-5"}),title:"Could not load knowledge map",description:n,ctaLabel:"Retry",onCta:s})}):D.length===0?E.jsx("div",{className:"h-full w-full p-6 flex items-center justify-center",children:E.jsx(el,{icon:E.jsx(Um,{className:"w-5 h-5"}),title:"Your knowledge map is empty",description:"Upload PDFs, Markdown, or text notes to cluster topics and explore semantic connections in 3D space.",ctaLabel:"Upload notes",onCta:y})}):E.jsxs("div",{className:"relative h-full w-full overflow-hidden bg-[#161719]",children:[Z?E.jsxs("div",{className:"h-full w-full overflow-y-auto p-6 pt-20 pb-24 max-w-4xl mx-auto",children:[E.jsx("div",{className:"bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-4 mb-5 shadow-warm",children:E.jsxs("svg",{viewBox:"0 0 600 180",className:"w-full h-[140px]",role:"img","aria-label":"2D topic connection overview",children:[k.slice(0,40).map((H,F)=>{const ue=D.findIndex(X=>X.chunk_id===H.source),be=D.findIndex(X=>X.chunk_id===H.target);if(ue<0||be<0)return null;const Ne=40+ue*79%520,Be=30+ue*47%120,Ke=40+be*79%520,R=30+be*47%120;return E.jsx("line",{x1:Ne,y1:Be,x2:Ke,y2:R,stroke:"#2f3137",strokeWidth:"1.5",className:"anim-edge",style:{"--dash-len":260}},`${H.source}-${H.target}-${F}`)}),D.map((H,F)=>{const ue=40+F*79%520,be=30+F*47%120,Ne=l&&!oe.has(H.chunk_id)||w!==null&&H.cluster_id!==w;return E.jsx("circle",{cx:ue,cy:be,r:"6",fill:Xo(H.cluster_id),opacity:Ne?.2:.95,className:"anim-pop cursor-pointer",style:{"--stagger":`${Math.min(F,15)*70}ms`},onClick:()=>p(H)},H.chunk_id)})]})}),E.jsx("div",{role:"list","aria-label":"Knowledge map nodes",className:"grid gap-3 sm:grid-cols-2",children:D.map((H,F)=>{const ue=l&&!oe.has(H.chunk_id)||w!==null&&H.cluster_id!==w,be=Xo(H.cluster_id),Ne=(c==null?void 0:c.chunk_id)===H.chunk_id;return E.jsxs("button",{type:"button",role:"listitem",onClick:()=>p(H),style:{"--stagger":`${Math.min(F,12)*70}ms`},className:`anim-pop card-3d-hover text-left bg-[#1f2024] border rounded-[16px] p-4 shadow-warm cursor-pointer min-h-[44px] ${Ne?"border-[#d6b88d] ring-2 ring-[#d6b88d]/25":"border-[#2f3137] hover:border-[#d6b88d]"} ${ue?"opacity-35":"opacity-100"}`,children:[E.jsxs("div",{className:"flex items-center justify-between gap-2 mb-1.5",children:[E.jsxs("span",{className:"inline-flex items-center gap-1.5 text-[12px] font-medium text-[#bdb4a4]",children:[E.jsx("span",{className:"w-2.5 h-2.5 rounded-full",style:{backgroundColor:be}}),H.cluster_label]}),E.jsxs("span",{className:"text-[11px] text-[#878073]",children:["p.",H.page??1]})]}),E.jsx("div",{className:"font-heading text-[15px] font-semibold text-[#f2ece1] mb-1 truncate",children:H.source_file}),E.jsx("p",{className:"text-[12.5px] text-[#bdb4a4] line-clamp-2",children:H.preview})]},H.chunk_id)})})]}):E.jsx("div",{ref:b,className:"h-full w-full","aria-label":"3D Knowledge Graph Canvas"}),E.jsxs("div",{className:"absolute top-4 left-4 z-10 flex items-center gap-2 flex-wrap",children:[E.jsxs("span",{className:"map-glass border border-[#2f3137] rounded-full px-3.5 py-1.5 text-[12px] font-medium text-[#f2ece1] flex items-center gap-2 shadow-warm",children:[E.jsx("span",{className:"w-2 h-2 rounded-full bg-[#6fa388]","aria-hidden":"true"}),"Ready · ",D.length," ",D.length===1?"node":"nodes"]}),(l==null?void 0:l.trim())&&E.jsxs("span",{className:"map-glass border border-[#2f3137] rounded-full px-3.5 py-1.5 text-[12px] font-medium text-[#d6b88d] shadow-warm",children:[oe.size," ",oe.size===1?"match":"matches"]})]}),x&&!Z&&E.jsxs("div",{role:"tooltip",style:{left:O.x,top:O.y},className:"absolute z-20 pointer-events-none bg-[#f2ece1] text-[#161719] rounded-full px-3.5 py-1.5 text-[12px] font-medium shadow-warm-lg flex items-center gap-2 max-w-[260px]",children:[E.jsx("span",{className:"truncate",children:x.source_file}),E.jsxs("span",{className:"text-[#5c564b] shrink-0",children:["· ",fe.get(x.cluster_id)||1," chunks"]})]}),E.jsx("div",{className:"absolute bottom-4 left-4 z-10",children:E.jsx(DD,{clusters:N,isolatedClusterId:w,onToggleCluster:K})}),E.jsx("div",{className:"absolute bottom-4 right-4 z-10",children:E.jsx(UD,{onZoomIn:()=>xe(.76),onZoomOut:()=>xe(1.3),onFit:pe,is2DMode:Z,onToggle2D:()=>G(H=>!H)})}),E.jsx(LD,{node:c,detail:d,loading:h,clusterChunkCount:c?fe.get(c.cluster_id)||1:0,onClose:m,onAskAbout:g,onQuizMe:_})]})}const PD=["A","B","C","D"];function zD({quiz:a,loading:e,error:n,onRetry:s,currentIndex:l,answersMap:c,feedbackMap:d,checking:h,submitting:p,completedAttempt:m,onSelectAnswer:g,onNextQuestion:_,onFinishQuiz:y,onStartNewQuiz:b}){const[T,w]=Re.useState("");if(e)return E.jsxs("div",{className:"bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-6 shadow-warm space-y-5",children:[E.jsx(rd,{size:"md",label:"Generating grounded quiz questions..."}),E.jsx(mi,{className:"h-3 w-full rounded-full"}),E.jsx(mi,{className:"h-9 w-4/5"}),E.jsx(mi,{count:4,className:"h-14"})]});if(n)return E.jsx("div",{className:"flex items-center justify-center",children:E.jsx(el,{icon:E.jsx(ad,{className:"w-5 h-5"}),title:"Could not generate quiz",description:n,ctaLabel:"Retry",onCta:s})});if(!a)return E.jsxs("div",{className:"bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-8 shadow-warm text-center",children:[E.jsx("h3",{className:"font-heading text-[22px] font-semibold text-[#f2ece1] mb-2",children:"Ready to practice"}),E.jsx("p",{className:"text-[14px] text-[#bdb4a4]",children:"Select a topic cluster on the left to generate a 5-question quiz grounded in your notes."})]});if(m)return E.jsxs("div",{className:"anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-7 shadow-warm text-center",children:[E.jsx("div",{className:"inline-flex items-center px-3 py-1 rounded-full bg-[#1c2a23] border border-[#6fa388]/30 text-[#6fa388] text-[12px] font-semibold mb-3",children:"Quiz saved"}),E.jsxs("h2",{className:"font-heading text-[32px] font-semibold text-[#f2ece1] mb-1",children:[m.score," of ",m.total," (",m.percentage,"%)"]}),E.jsxs("p",{className:"text-[14px] text-[#bdb4a4] mb-6",children:["Topic: ",m.cluster_label]}),E.jsx("button",{type:"button",onClick:b,className:"min-h-[44px] px-6 py-2.5 rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e5cba4] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer",children:"Practice another round"})]});const S=a.questions||[],x=S[l];if(!x)return null;const I=x.id,O=c[I],U=d[I],Z=!!U,G=Object.keys(d).length,z=Object.values(d).filter(D=>D.is_correct).length,W=l===S.length-1;return E.jsxs("div",{className:"anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-6 shadow-warm flex flex-col gap-5",style:{"--stagger":"120ms"},children:[E.jsxs("div",{className:"space-y-2",children:[E.jsx("div",{className:"grid gap-1.5",style:{gridTemplateColumns:`repeat(${S.length}, minmax(0, 1fr))`},children:S.map((D,N)=>{const k=!!d[D.id],fe=N===l;return E.jsx("div",{className:`h-1.5 rounded-full transition-colors duration-300 ${k?"bg-[#f2ece1]":fe?"bg-[#d6b88d]":"bg-[#111214]"}`},D.id)})}),E.jsx("div",{className:"flex items-center justify-between text-[12.5px] text-[#bdb4a4]",children:E.jsxs("span",{children:["Question ",l+1," of ",S.length," ·"," ",E.jsx("strong",{className:"font-medium text-[#f2ece1]",children:a.cluster_label})]})})]}),E.jsx("h3",{className:"font-heading text-[24px] min-[820px]:text-[26px] font-semibold text-[#f2ece1] leading-[1.3] whitespace-pre-wrap",children:x.question}),x.options&&x.options.length>0?E.jsx("div",{className:"space-y-2.5",children:x.options.map((D,N)=>{const k=PD[N]||String(N+1),fe=O===D,oe=U&&U.correct_answer===D,xe=Z&&fe&&!U.is_correct;let pe="border-[#2f3137] bg-[#161719]/60 text-[#f2ece1] hover:border-[#d6b88d] hover:bg-[#27292f] hover:translate-x-[3px] active:scale-[0.985]";return Z&&(oe?pe="border-[#6fa388] bg-[#1c2a23] text-[#f2ece1]":xe?pe="border-[#d47459] bg-[#301f1b] text-[#f2ece1]":pe="border-[#2f3137] bg-[#161719]/40 text-[#878073] opacity-70"),E.jsxs("button",{type:"button",disabled:Z||h,onClick:()=>g(I,D),style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`w-full text-left min-h-[52px] px-4 py-3 rounded-[16px] border flex items-center justify-between gap-3 transition-all duration-250 ${Z||h?"cursor-default":"cursor-pointer"} ${pe}`,children:[E.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[E.jsx("span",{className:`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-semibold shrink-0 ${Z&&oe?"bg-[#6fa388] text-[#161719]":xe?"bg-[#d47459] text-[#161719]":"bg-[#27292f] text-[#bdb4a4]"}`,children:k}),E.jsx("span",{className:"text-[14.5px] leading-snug",children:D})]}),Z&&oe&&E.jsx(bb,{className:"w-4 h-4 text-[#6fa388] shrink-0"}),xe&&E.jsx(sd,{className:"w-4 h-4 text-[#d47459] shrink-0"})]},D)})}):E.jsxs("form",{onSubmit:D=>{D.preventDefault(),T.trim()&&!Z&&g(I,T.trim())},className:"flex gap-2",children:[E.jsx("input",{type:"text",value:Z?O||"":T,onChange:D=>w(D.target.value),disabled:Z||h,placeholder:"Type your answer...",className:"flex-1 min-h-[44px] px-4 rounded-[16px] bg-[#111214] border border-[#2f3137] text-[14.5px] text-[#f2ece1] placeholder-[#878073]"}),!Z&&E.jsx("button",{type:"submit",disabled:!T.trim()||h,className:"min-h-[44px] px-5 rounded-full bg-[#d6b88d] text-[#161719] text-[13px] font-semibold hover:bg-[#e5cba4] active:scale-[0.96] transition-all duration-200 cursor-pointer",children:"Check"})]}),Z&&E.jsxs("div",{className:`anim-rise rounded-[16px] p-4 border text-[13.5px] leading-relaxed ${U.is_correct?"bg-[#1c2a23]/80 border-[#6fa388]/40 text-[#f2ece1]":"bg-[#301f1b]/80 border-[#d47459]/40 text-[#f2ece1]"}`,children:[E.jsx("div",{className:"font-semibold mb-1",children:U.is_correct?"Correct":`Correct answer: ${U.correct_answer}`}),U.explanation&&E.jsx("p",{className:"text-[#bdb4a4]",children:U.explanation}),U.source_ref&&E.jsxs("p",{className:"text-[12px] text-[#878073] mt-1.5",children:["Source: ",U.source_ref]})]}),E.jsxs("div",{className:"pt-2 flex items-center justify-between gap-3 flex-wrap border-t border-[#2f3137]",children:[E.jsxs("span",{className:"px-3.5 py-1.5 rounded-full bg-[#111214] border border-[#2f3137] text-[#f2ece1] text-[12.5px] font-medium",children:["Score ",z," of ",G," so far"]}),Z&&E.jsx("button",{type:"button",disabled:p,onClick:()=>{w(""),W?y():_()},className:"min-h-[44px] px-5 py-2 rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e5cba4] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer",children:p?"Saving...":W?"Finish & save score":"Next question"})]})]})}function kS(a){if(!a)return"";const e=new Date(a);return Number.isNaN(e.getTime())?"":e.toLocaleDateString(void 0,{month:"short"})}function BD({history:a=[]}){var c,d;const e=a.slice(-8),n=Array.from({length:8}).map((h,p)=>{const m=8-e.length,g=p>=m?e[p-m]:null;return{key:(g==null?void 0:g.id)||`empty-${p}`,pct:g?Math.max(8,Math.min(100,Number(g.percentage)||0)):0,rawPct:g?Math.round(Number(g.percentage)||0):null,label:g?g.cluster_label:null,createdAt:(g==null?void 0:g.created_at)||null}}),s=kS((c=e[0])==null?void 0:c.created_at)||new Date().toLocaleDateString(void 0,{month:"short"}),l=kS((d=e[e.length-1])==null?void 0:d.created_at)||s;return E.jsxs("div",{className:"anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm flex flex-col justify-between",style:{"--stagger":"180ms"},children:[E.jsxs("div",{className:"flex items-center justify-between mb-4",children:[E.jsx("h2",{className:"font-heading text-[18px] font-semibold text-[#f2ece1]",children:"Quiz scores"}),E.jsx("span",{className:"text-[12px] text-[#878073]",children:a.length===0?"No attempts yet":`Last ${e.length} quizzes`})]}),E.jsx("div",{className:"h-[190px] flex items-end gap-2.5 pt-4 pb-2 border-b border-[#2f3137]",children:n.map((h,p)=>{const m=h.rawPct!==null,g=h.rawPct>=75?"#6fa388":h.rawPct>=45?"#d9a84e":"#d47459";return E.jsxs("div",{className:"flex-1 h-full flex flex-col items-center justify-end gap-1.5",title:m?`${h.label}: ${h.rawPct}%`:"No quiz recorded",children:[m&&E.jsxs("span",{className:"text-[10.5px] font-medium text-[#bdb4a4]",children:[h.rawPct,"%"]}),E.jsx("div",{className:"anim-bar-y w-full rounded-t-[10px]",style:{height:m?`${h.pct}%`:"10%",backgroundColor:m?g:"#111214",border:m?"none":"1px solid #2f3137","--stagger":`${p*70}ms`}})]},h.key)})}),E.jsxs("div",{className:"flex items-center justify-between pt-2.5 text-[12px] text-[#878073]",children:[E.jsx("span",{children:s}),E.jsx("span",{children:l})]})]})}function Em({label:a,value:e,hint:n,staggerMs:s=0}){return E.jsxs("div",{style:{"--stagger":`${s}ms`},className:"anim-rise card-3d-hover bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm hover:border-[#d6b88d]/45",children:[E.jsx("div",{className:"text-[12.5px] font-medium text-[#bdb4a4]",children:a}),E.jsx("div",{className:"font-heading text-[32px] font-semibold text-[#f2ece1] leading-tight mt-1",children:e}),n&&E.jsx("div",{className:"text-[12px] text-[#878073] mt-1",children:n})]})}function FD({message:a,tone:e="dark"}){if(!a)return null;const n=e==="error";return E.jsx("div",{role:"status","aria-live":"polite",className:`anim-toast fixed bottom-20 md:bottom-6 left-1/2 z-50 px-5 py-2.5 rounded-full text-[13px] font-medium shadow-warm-lg pointer-events-none border ${n?"bg-[#301f1b] border-[#d47459] text-[#f2ece1]":"bg-[#f2ece1] border-[#d6b88d] text-[#161719]"}`,children:a})}const Mm=["uploading","chunking","embedding","clustering"];function HD({onFilesSelected:a,activeUpload:e}){const n=Re.useRef(null),[s,l]=Re.useState(!1),c=h=>{var p,m;h.preventDefault(),l(!1),(m=(p=h.dataTransfer)==null?void 0:p.files)!=null&&m.length&&a(Array.from(h.dataTransfer.files))},d=h=>{var p;(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),(p=n.current)==null||p.click())};return E.jsxs("div",{role:"button",tabIndex:0,"aria-label":"Upload PDF, Markdown, or text notes",onClick:()=>{var h;return!e&&((h=n.current)==null?void 0:h.click())},onKeyDown:d,onDragOver:h=>{h.preventDefault(),l(!0)},onDragLeave:()=>l(!1),onDrop:c,style:{transitionTimingFunction:"cubic-bezier(.2,.7,.2,1)"},className:`rounded-[16px] border-2 border-dashed p-5 text-center transition-all duration-250 ${e?"cursor-default":"cursor-pointer"} ${s?"border-[#d6b88d] bg-[#2e2820]":"border-[#2f3137] bg-[#161719]/60 hover:border-[#d6b88d] hover:bg-[#2e2820]/60"}`,children:[E.jsx("input",{ref:n,type:"file",accept:".pdf,.md,.txt",multiple:!0,className:"hidden",onChange:h=>{var p;(p=h.target.files)!=null&&p.length&&(a(Array.from(h.target.files)),h.target.value="")}}),e?E.jsxs("div",{className:"space-y-3 py-1",children:[E.jsx("div",{className:"text-[13.5px] font-semibold text-[#f2ece1] truncate",children:e.filename}),E.jsx("div",{className:"flex items-center justify-center gap-1.5 flex-wrap text-[11.5px]",children:Mm.map((h,p)=>{const m=Mm.indexOf(e.stage),g=e.stage==="done"||m>=0&&p<m,_=e.stage===h;return E.jsxs(Ug.Fragment,{children:[E.jsx("span",{className:`px-2.5 py-0.5 rounded-full font-medium capitalize transition-colors ${_?"bg-[#d6b88d] text-[#161719] font-semibold":g?"bg-[#1c2a23] text-[#6fa388]":"bg-[#111214] text-[#878073]"}`,children:h}),p<Mm.length-1&&E.jsx("span",{className:"text-[#878073]","aria-hidden":"true",children:"→"})]},h)})}),E.jsx("div",{className:"h-1.5 w-full rounded-full bg-[#111214] overflow-hidden",children:E.jsx("div",{className:"h-full rounded-full bg-[#d6b88d] transition-all duration-300",style:{width:`${e.progress||15}%`}})})]}):E.jsxs("div",{className:"flex flex-col items-center gap-1.5",children:[E.jsx("div",{className:"w-10 h-10 rounded-full bg-[#1f2024] border border-[#2f3137] flex items-center justify-center text-[#d6b88d]",children:E.jsx(eA,{className:"w-5 h-5"})}),E.jsx("p",{className:"text-[13.5px] font-medium text-[#f2ece1]",children:"Drop PDF, .md, or .txt files here"}),E.jsx("p",{className:"text-[12px] text-[#878073]",children:"or click to browse · auto-chunked & mapped"})]})]})}const Of={map:0,ask:1,quiz:2,library:3};function kD({activeTab:a,views:e}){const n=Re.useRef(a),[s,l]=Re.useState({current:a,outgoing:null,direction:1});return Re.useEffect(()=>{const c=n.current;if(c===a)return;const d=(Of[a]??0)>=(Of[c]??0)?1:-1;n.current=a,l({current:a,outgoing:c,direction:d});const h=setTimeout(()=>{l(p=>({...p,outgoing:null}))},460);return()=>clearTimeout(h)},[a]),E.jsx("div",{className:"relative flex-1 min-h-0 overflow-hidden",children:Object.entries(e).map(([c,d])=>{const h=c===s.current,p=c===s.outgoing,m=h||p;let g="translateX(0px)",_=h?1:0;return p?(g=`translateX(${s.direction*-40}px)`,_=0):h||(g=`translateX(${((Of[c]??0)>(Of[s.current]??0)?1:-1)*40}px)`,_=0),E.jsx("section",{"aria-hidden":!h,style:{visibility:m?"visible":"hidden",pointerEvents:h?"auto":"none",opacity:_,transform:g,transition:"opacity 450ms cubic-bezier(.2,.7,.2,1), transform 450ms cubic-bezier(.2,.7,.2,1)"},className:"absolute inset-0 overflow-y-auto",children:d},c)})})}async function ha(a,e={},n){const s=new Headers(e.headers||{});if(n){const c=await n();c&&s.set("Authorization",`Bearer ${c}`)}const l=await fetch(a,{...e,headers:s});if(!l.ok){let c=`Request failed (${l.status})`;try{const h=await l.json();h!=null&&h.detail&&(c=h.detail)}catch{}const d=new Error(c);throw d.status=l.status,d}return l.json()}function VD(a,e,n){return new Promise(async(s,l)=>{const c=e?await e():null,d=new XMLHttpRequest;let h=[];const p=()=>{h.forEach(g=>clearTimeout(g)),h=[]};d.open("POST","/api/upload"),c&&d.setRequestHeader("Authorization",`Bearer ${c}`),n==null||n("uploading",10),d.upload.addEventListener("progress",g=>{if(!g.lengthComputable)return;const _=Math.min(35,Math.round(g.loaded/g.total*35));n==null||n("uploading",_)}),d.upload.addEventListener("load",()=>{n==null||n("chunking",48),h.push(setTimeout(()=>n==null?void 0:n("embedding",68),450)),h.push(setTimeout(()=>n==null?void 0:n("clustering",88),1100))}),d.addEventListener("load",()=>{p();let g={};try{g=JSON.parse(d.responseText||"{}")}catch{g={}}d.status>=200&&d.status<300?(n==null||n("done",100),s(g)):l(new Error(g.detail||`Upload failed (${d.status})`))}),d.addEventListener("error",()=>{p(),l(new Error("Network error during upload."))});const m=new FormData;m.append("file",a),d.send(m)})}const GD=()=>{};var VS={};/**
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
 */const lE=function(a){const e=[];let n=0;for(let s=0;s<a.length;s++){let l=a.charCodeAt(s);l<128?e[n++]=l:l<2048?(e[n++]=l>>6|192,e[n++]=l&63|128):(l&64512)===55296&&s+1<a.length&&(a.charCodeAt(s+1)&64512)===56320?(l=65536+((l&1023)<<10)+(a.charCodeAt(++s)&1023),e[n++]=l>>18|240,e[n++]=l>>12&63|128,e[n++]=l>>6&63|128,e[n++]=l&63|128):(e[n++]=l>>12|224,e[n++]=l>>6&63|128,e[n++]=l&63|128)}return e},jD=function(a){const e=[];let n=0,s=0;for(;n<a.length;){const l=a[n++];if(l<128)e[s++]=String.fromCharCode(l);else if(l>191&&l<224){const c=a[n++];e[s++]=String.fromCharCode((l&31)<<6|c&63)}else if(l>239&&l<365){const c=a[n++],d=a[n++],h=a[n++],p=((l&7)<<18|(c&63)<<12|(d&63)<<6|h&63)-65536;e[s++]=String.fromCharCode(55296+(p>>10)),e[s++]=String.fromCharCode(56320+(p&1023))}else{const c=a[n++],d=a[n++];e[s++]=String.fromCharCode((l&15)<<12|(c&63)<<6|d&63)}}return e.join("")},cE={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(a,e){if(!Array.isArray(a))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let l=0;l<a.length;l+=3){const c=a[l],d=l+1<a.length,h=d?a[l+1]:0,p=l+2<a.length,m=p?a[l+2]:0,g=c>>2,_=(c&3)<<4|h>>4;let y=(h&15)<<2|m>>6,b=m&63;p||(b=64,d||(y=64)),s.push(n[g],n[_],n[y],n[b])}return s.join("")},encodeString(a,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(a):this.encodeByteArray(lE(a),e)},decodeString(a,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(a):jD(this.decodeStringToByteArray(a,e))},decodeStringToByteArray(a,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let l=0;l<a.length;){const c=n[a.charAt(l++)],h=l<a.length?n[a.charAt(l)]:0;++l;const m=l<a.length?n[a.charAt(l)]:64;++l;const _=l<a.length?n[a.charAt(l)]:64;if(++l,c==null||h==null||m==null||_==null)throw new XD;const y=c<<2|h>>4;if(s.push(y),m!==64){const b=h<<4&240|m>>2;if(s.push(b),_!==64){const T=m<<6&192|_;s.push(T)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let a=0;a<this.ENCODED_VALS.length;a++)this.byteToCharMap_[a]=this.ENCODED_VALS.charAt(a),this.charToByteMap_[this.byteToCharMap_[a]]=a,this.byteToCharMapWebSafe_[a]=this.ENCODED_VALS_WEBSAFE.charAt(a),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[a]]=a,a>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(a)]=a,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(a)]=a)}}};class XD extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const qD=function(a){const e=lE(a);return cE.encodeByteArray(e,!0)},uE=function(a){return qD(a).replace(/\./g,"")},fE=function(a){try{return cE.decodeString(a,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function WD(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const YD=()=>WD().__FIREBASE_DEFAULTS__,ZD=()=>{if(typeof process>"u"||typeof VS>"u")return;const a=VS.__FIREBASE_DEFAULTS__;if(a)return JSON.parse(a)},KD=()=>{if(typeof document>"u")return;let a;try{a=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=a&&fE(a[1]);return e&&JSON.parse(e)},Yg=()=>{try{return GD()||YD()||ZD()||KD()}catch(a){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${a}`);return}},QD=a=>{var e,n;return(n=(e=Yg())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[a]},dE=()=>{var a;return(a=Yg())===null||a===void 0?void 0:a.config},hE=a=>{var e;return(e=Yg())===null||e===void 0?void 0:e[`_${a}`]};/**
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
 */class JD{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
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
 */function fd(a){try{return(a.startsWith("http://")||a.startsWith("https://")?new URL(a).hostname:a).endsWith(".cloudworkstations.dev")}catch{return!1}}async function $D(a){return(await fetch(a,{credentials:"include"})).ok}const vc={};function eU(){const a={prod:[],emulator:[]};for(const e of Object.keys(vc))vc[e]?a.emulator.push(e):a.prod.push(e);return a}function tU(a){let e=document.getElementById(a),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",a),n=!0),{created:n,element:e}}let GS=!1;function nU(a,e){if(typeof window>"u"||typeof document>"u"||!fd(window.location.host)||vc[a]===e||vc[a]||GS)return;vc[a]=e;function n(y){return`__firebase__banner__${y}`}const s="__firebase__banner",c=eU().prod.length>0;function d(){const y=document.getElementById(s);y&&y.remove()}function h(y){y.style.display="flex",y.style.background="#7faaf0",y.style.position="fixed",y.style.bottom="5px",y.style.left="5px",y.style.padding=".5em",y.style.borderRadius="5px",y.style.alignItems="center"}function p(y,b){y.setAttribute("width","24"),y.setAttribute("id",b),y.setAttribute("height","24"),y.setAttribute("viewBox","0 0 24 24"),y.setAttribute("fill","none"),y.style.marginLeft="-6px"}function m(){const y=document.createElement("span");return y.style.cursor="pointer",y.style.marginLeft="16px",y.style.fontSize="24px",y.innerHTML=" &times;",y.onclick=()=>{GS=!0,d()},y}function g(y,b){y.setAttribute("id",b),y.innerText="Learn more",y.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",y.setAttribute("target","__blank"),y.style.paddingLeft="5px",y.style.textDecoration="underline"}function _(){const y=tU(s),b=n("text"),T=document.getElementById(b)||document.createElement("span"),w=n("learnmore"),S=document.getElementById(w)||document.createElement("a"),x=n("preprendIcon"),I=document.getElementById(x)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(y.created){const O=y.element;h(O),g(S,w);const U=m();p(I,x),O.append(I,T,S,U),document.body.appendChild(O)}c?(T.innerText="Preview backend disconnected.",I.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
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
</defs>`,T.innerText="Preview backend running in this workspace."),T.setAttribute("id",b)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",_):_()}/**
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
 */function Yn(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function iU(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Yn())}function aU(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function sU(){const a=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof a=="object"&&a.id!==void 0}function rU(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function oU(){const a=Yn();return a.indexOf("MSIE ")>=0||a.indexOf("Trident/")>=0}function lU(){try{return typeof indexedDB=="object"}catch{return!1}}function cU(){return new Promise((a,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",l=self.indexedDB.open(s);l.onsuccess=()=>{l.result.close(),n||self.indexedDB.deleteDatabase(s),a(!0)},l.onupgradeneeded=()=>{n=!1},l.onerror=()=>{var c;e(((c=l.error)===null||c===void 0?void 0:c.message)||"")}}catch(n){e(n)}})}/**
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
 */const uU="FirebaseError";class Ws extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=uU,Object.setPrototypeOf(this,Ws.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Nc.prototype.create)}}class Nc{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},l=`${this.service}/${e}`,c=this.errors[e],d=c?fU(c,s):"Error",h=`${this.serviceName}: ${d} (${l}).`;return new Ws(l,h,s)}}function fU(a,e){return a.replace(dU,(n,s)=>{const l=e[s];return l!=null?String(l):`<${s}?>`})}const dU=/\{\$([^}]+)}/g;function hU(a){for(const e in a)if(Object.prototype.hasOwnProperty.call(a,e))return!1;return!0}function ol(a,e){if(a===e)return!0;const n=Object.keys(a),s=Object.keys(e);for(const l of n){if(!s.includes(l))return!1;const c=a[l],d=e[l];if(jS(c)&&jS(d)){if(!ol(c,d))return!1}else if(c!==d)return!1}for(const l of s)if(!n.includes(l))return!1;return!0}function jS(a){return a!==null&&typeof a=="object"}/**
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
 */function Dc(a){const e=[];for(const[n,s]of Object.entries(a))Array.isArray(s)?s.forEach(l=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(l))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function pc(a){const e={};return a.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[l,c]=s.split("=");e[decodeURIComponent(l)]=decodeURIComponent(c)}}),e}function mc(a){const e=a.indexOf("?");if(!e)return"";const n=a.indexOf("#",e);return a.substring(e,n>0?n:void 0)}function pU(a,e){const n=new mU(a,e);return n.subscribe.bind(n)}class mU{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let l;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");gU(e,["next","error","complete"])?l=e:l={next:e,error:n,complete:s},l.next===void 0&&(l.next=Tm),l.error===void 0&&(l.error=Tm),l.complete===void 0&&(l.complete=Tm);const c=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?l.error(this.finalError):l.complete()}catch{}}),this.observers.push(l),c}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function gU(a,e){if(typeof a!="object"||a===null)return!1;for(const n of e)if(n in a&&typeof a[n]=="function")return!0;return!1}function Tm(){}/**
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
 */function va(a){return a&&a._delegate?a._delegate:a}class ll{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */class _U{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new JD;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const l=this.getOrInitializeService({instanceIdentifier:n});l&&s.resolve(l)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const s=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),l=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(c){if(l)return null;throw c}else{if(l)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(yU(e))try{this.getOrInitializeService({instanceIdentifier:Mr})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(n);try{const c=this.getOrInitializeService({instanceIdentifier:l});s.resolve(c)}catch{}}}}clearInstance(e=Mr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Mr){return this.instances.has(e)}getOptions(e=Mr){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const l=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[c,d]of this.instancesDeferred.entries()){const h=this.normalizeInstanceIdentifier(c);s===h&&d.resolve(l)}return l}onInit(e,n){var s;const l=this.normalizeInstanceIdentifier(n),c=(s=this.onInitCallbacks.get(l))!==null&&s!==void 0?s:new Set;c.add(e),this.onInitCallbacks.set(l,c);const d=this.instances.get(l);return d&&e(d,l),()=>{c.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const l of s)try{l(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:vU(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Mr){return this.component?this.component.multipleInstances?e:Mr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function vU(a){return a===Mr?void 0:a}function yU(a){return a.instantiationMode==="EAGER"}/**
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
 */class xU{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new _U(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Kt;(function(a){a[a.DEBUG=0]="DEBUG",a[a.VERBOSE=1]="VERBOSE",a[a.INFO=2]="INFO",a[a.WARN=3]="WARN",a[a.ERROR=4]="ERROR",a[a.SILENT=5]="SILENT"})(Kt||(Kt={}));const SU={debug:Kt.DEBUG,verbose:Kt.VERBOSE,info:Kt.INFO,warn:Kt.WARN,error:Kt.ERROR,silent:Kt.SILENT},bU=Kt.INFO,EU={[Kt.DEBUG]:"log",[Kt.VERBOSE]:"log",[Kt.INFO]:"info",[Kt.WARN]:"warn",[Kt.ERROR]:"error"},MU=(a,e,...n)=>{if(e<a.logLevel)return;const s=new Date().toISOString(),l=EU[e];if(l)console[l](`[${s}]  ${a.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class pE{constructor(e){this.name=e,this._logLevel=bU,this._logHandler=MU,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Kt))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?SU[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Kt.DEBUG,...e),this._logHandler(this,Kt.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Kt.VERBOSE,...e),this._logHandler(this,Kt.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Kt.INFO,...e),this._logHandler(this,Kt.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Kt.WARN,...e),this._logHandler(this,Kt.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Kt.ERROR,...e),this._logHandler(this,Kt.ERROR,...e)}}const TU=(a,e)=>e.some(n=>a instanceof n);let XS,qS;function AU(){return XS||(XS=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function wU(){return qS||(qS=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const mE=new WeakMap,bg=new WeakMap,gE=new WeakMap,Am=new WeakMap,Zg=new WeakMap;function CU(a){const e=new Promise((n,s)=>{const l=()=>{a.removeEventListener("success",c),a.removeEventListener("error",d)},c=()=>{n(Vs(a.result)),l()},d=()=>{s(a.error),l()};a.addEventListener("success",c),a.addEventListener("error",d)});return e.then(n=>{n instanceof IDBCursor&&mE.set(n,a)}).catch(()=>{}),Zg.set(e,a),e}function RU(a){if(bg.has(a))return;const e=new Promise((n,s)=>{const l=()=>{a.removeEventListener("complete",c),a.removeEventListener("error",d),a.removeEventListener("abort",d)},c=()=>{n(),l()},d=()=>{s(a.error||new DOMException("AbortError","AbortError")),l()};a.addEventListener("complete",c),a.addEventListener("error",d),a.addEventListener("abort",d)});bg.set(a,e)}let Eg={get(a,e,n){if(a instanceof IDBTransaction){if(e==="done")return bg.get(a);if(e==="objectStoreNames")return a.objectStoreNames||gE.get(a);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Vs(a[e])},set(a,e,n){return a[e]=n,!0},has(a,e){return a instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in a}};function NU(a){Eg=a(Eg)}function DU(a){return a===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=a.call(wm(this),e,...n);return gE.set(s,e.sort?e.sort():[e]),Vs(s)}:wU().includes(a)?function(...e){return a.apply(wm(this),e),Vs(mE.get(this))}:function(...e){return Vs(a.apply(wm(this),e))}}function UU(a){return typeof a=="function"?DU(a):(a instanceof IDBTransaction&&RU(a),TU(a,AU())?new Proxy(a,Eg):a)}function Vs(a){if(a instanceof IDBRequest)return CU(a);if(Am.has(a))return Am.get(a);const e=UU(a);return e!==a&&(Am.set(a,e),Zg.set(e,a)),e}const wm=a=>Zg.get(a);function LU(a,e,{blocked:n,upgrade:s,blocking:l,terminated:c}={}){const d=indexedDB.open(a,e),h=Vs(d);return s&&d.addEventListener("upgradeneeded",p=>{s(Vs(d.result),p.oldVersion,p.newVersion,Vs(d.transaction),p)}),n&&d.addEventListener("blocked",p=>n(p.oldVersion,p.newVersion,p)),h.then(p=>{c&&p.addEventListener("close",()=>c()),l&&p.addEventListener("versionchange",m=>l(m.oldVersion,m.newVersion,m))}).catch(()=>{}),h}const OU=["get","getKey","getAll","getAllKeys","count"],IU=["put","add","delete","clear"],Cm=new Map;function WS(a,e){if(!(a instanceof IDBDatabase&&!(e in a)&&typeof e=="string"))return;if(Cm.get(e))return Cm.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,l=IU.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(l||OU.includes(n)))return;const c=async function(d,...h){const p=this.transaction(d,l?"readwrite":"readonly");let m=p.store;return s&&(m=m.index(h.shift())),(await Promise.all([m[n](...h),l&&p.done]))[0]};return Cm.set(e,c),c}NU(a=>({...a,get:(e,n,s)=>WS(e,n)||a.get(e,n,s),has:(e,n)=>!!WS(e,n)||a.has(e,n)}));/**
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
 */class PU{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(zU(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function zU(a){const e=a.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Mg="@firebase/app",YS="0.13.2";/**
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
 */const Ka=new pE("@firebase/app"),BU="@firebase/app-compat",FU="@firebase/analytics-compat",HU="@firebase/analytics",kU="@firebase/app-check-compat",VU="@firebase/app-check",GU="@firebase/auth",jU="@firebase/auth-compat",XU="@firebase/database",qU="@firebase/data-connect",WU="@firebase/database-compat",YU="@firebase/functions",ZU="@firebase/functions-compat",KU="@firebase/installations",QU="@firebase/installations-compat",JU="@firebase/messaging",$U="@firebase/messaging-compat",eL="@firebase/performance",tL="@firebase/performance-compat",nL="@firebase/remote-config",iL="@firebase/remote-config-compat",aL="@firebase/storage",sL="@firebase/storage-compat",rL="@firebase/firestore",oL="@firebase/ai",lL="@firebase/firestore-compat",cL="firebase",uL="11.10.0";/**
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
 */const Tg="[DEFAULT]",fL={[Mg]:"fire-core",[BU]:"fire-core-compat",[HU]:"fire-analytics",[FU]:"fire-analytics-compat",[VU]:"fire-app-check",[kU]:"fire-app-check-compat",[GU]:"fire-auth",[jU]:"fire-auth-compat",[XU]:"fire-rtdb",[qU]:"fire-data-connect",[WU]:"fire-rtdb-compat",[YU]:"fire-fn",[ZU]:"fire-fn-compat",[KU]:"fire-iid",[QU]:"fire-iid-compat",[JU]:"fire-fcm",[$U]:"fire-fcm-compat",[eL]:"fire-perf",[tL]:"fire-perf-compat",[nL]:"fire-rc",[iL]:"fire-rc-compat",[aL]:"fire-gcs",[sL]:"fire-gcs-compat",[rL]:"fire-fst",[lL]:"fire-fst-compat",[oL]:"fire-vertex","fire-js":"fire-js",[cL]:"fire-js-all"};/**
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
 */const bc=new Map,dL=new Map,Ag=new Map;function ZS(a,e){try{a.container.addComponent(e)}catch(n){Ka.debug(`Component ${e.name} failed to register with FirebaseApp ${a.name}`,n)}}function Ec(a){const e=a.name;if(Ag.has(e))return Ka.debug(`There were multiple attempts to register component ${e}.`),!1;Ag.set(e,a);for(const n of bc.values())ZS(n,a);for(const n of dL.values())ZS(n,a);return!0}function _E(a,e){const n=a.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),a.container.getProvider(e)}function Li(a){return a==null?!1:a.settings!==void 0}/**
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
 */const hL={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Gs=new Nc("app","Firebase",hL);/**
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
 */class pL{constructor(e,n,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new ll("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Gs.create("app-deleted",{appName:this._name})}}/**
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
 */const Uc=uL;function vE(a,e={}){let n=a;typeof e!="object"&&(e={name:e});const s=Object.assign({name:Tg,automaticDataCollectionEnabled:!0},e),l=s.name;if(typeof l!="string"||!l)throw Gs.create("bad-app-name",{appName:String(l)});if(n||(n=dE()),!n)throw Gs.create("no-options");const c=bc.get(l);if(c){if(ol(n,c.options)&&ol(s,c.config))return c;throw Gs.create("duplicate-app",{appName:l})}const d=new xU(l);for(const p of Ag.values())d.addComponent(p);const h=new pL(n,s,d);return bc.set(l,h),h}function mL(a=Tg){const e=bc.get(a);if(!e&&a===Tg&&dE())return vE();if(!e)throw Gs.create("no-app",{appName:a});return e}function KS(){return Array.from(bc.values())}function Ko(a,e,n){var s;let l=(s=fL[a])!==null&&s!==void 0?s:a;n&&(l+=`-${n}`);const c=l.match(/\s|\//),d=e.match(/\s|\//);if(c||d){const h=[`Unable to register library "${l}" with version "${e}":`];c&&h.push(`library name "${l}" contains illegal characters (whitespace or "/")`),c&&d&&h.push("and"),d&&h.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Ka.warn(h.join(" "));return}Ec(new ll(`${l}-version`,()=>({library:l,version:e}),"VERSION"))}/**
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
 */const gL="firebase-heartbeat-database",_L=1,Mc="firebase-heartbeat-store";let Rm=null;function yE(){return Rm||(Rm=LU(gL,_L,{upgrade:(a,e)=>{switch(e){case 0:try{a.createObjectStore(Mc)}catch(n){console.warn(n)}}}}).catch(a=>{throw Gs.create("idb-open",{originalErrorMessage:a.message})})),Rm}async function vL(a){try{const n=(await yE()).transaction(Mc),s=await n.objectStore(Mc).get(xE(a));return await n.done,s}catch(e){if(e instanceof Ws)Ka.warn(e.message);else{const n=Gs.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Ka.warn(n.message)}}}async function QS(a,e){try{const s=(await yE()).transaction(Mc,"readwrite");await s.objectStore(Mc).put(e,xE(a)),await s.done}catch(n){if(n instanceof Ws)Ka.warn(n.message);else{const s=Gs.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});Ka.warn(s.message)}}}function xE(a){return`${a.name}!${a.options.appId}`}/**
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
 */const yL=1024,xL=30;class SL{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new EL(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const l=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),c=JS();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===c||this._heartbeatsCache.heartbeats.some(d=>d.date===c))return;if(this._heartbeatsCache.heartbeats.push({date:c,agent:l}),this._heartbeatsCache.heartbeats.length>xL){const d=ML(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(d,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){Ka.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=JS(),{heartbeatsToSend:s,unsentEntries:l}=bL(this._heartbeatsCache.heartbeats),c=uE(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,l.length>0?(this._heartbeatsCache.heartbeats=l,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),c}catch(n){return Ka.warn(n),""}}}function JS(){return new Date().toISOString().substring(0,10)}function bL(a,e=yL){const n=[];let s=a.slice();for(const l of a){const c=n.find(d=>d.agent===l.agent);if(c){if(c.dates.push(l.date),$S(n)>e){c.dates.pop();break}}else if(n.push({agent:l.agent,dates:[l.date]}),$S(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class EL{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return lU()?cU().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await vL(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const l=await this.read();return QS(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:l.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const l=await this.read();return QS(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:l.lastSentHeartbeatDate,heartbeats:[...l.heartbeats,...e.heartbeats]})}else return}}function $S(a){return uE(JSON.stringify({version:2,heartbeats:a})).length}function ML(a){if(a.length===0)return-1;let e=0,n=a[0].date;for(let s=1;s<a.length;s++)a[s].date<n&&(n=a[s].date,e=s);return e}/**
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
 */function TL(a){Ec(new ll("platform-logger",e=>new PU(e),"PRIVATE")),Ec(new ll("heartbeat",e=>new SL(e),"PRIVATE")),Ko(Mg,YS,a),Ko(Mg,YS,"esm2017"),Ko("fire-js","")}TL("");var AL="firebase",wL="11.10.0";/**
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
 */Ko(AL,wL,"app");function Kg(a,e){var n={};for(var s in a)Object.prototype.hasOwnProperty.call(a,s)&&e.indexOf(s)<0&&(n[s]=a[s]);if(a!=null&&typeof Object.getOwnPropertySymbols=="function")for(var l=0,s=Object.getOwnPropertySymbols(a);l<s.length;l++)e.indexOf(s[l])<0&&Object.prototype.propertyIsEnumerable.call(a,s[l])&&(n[s[l]]=a[s[l]]);return n}function SE(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const CL=SE,bE=new Nc("auth","Firebase",SE());/**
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
 */const Jf=new pE("@firebase/auth");function RL(a,...e){Jf.logLevel<=Kt.WARN&&Jf.warn(`Auth (${Uc}): ${a}`,...e)}function Gf(a,...e){Jf.logLevel<=Kt.ERROR&&Jf.error(`Auth (${Uc}): ${a}`,...e)}/**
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
 */function Ii(a,...e){throw Jg(a,...e)}function ea(a,...e){return Jg(a,...e)}function Qg(a,e,n){const s=Object.assign(Object.assign({},CL()),{[e]:n});return new Nc("auth","Firebase",s).create(e,{appName:a.name})}function Ya(a){return Qg(a,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function NL(a,e,n){const s=n;if(!(e instanceof s))throw s.name!==e.constructor.name&&Ii(a,"argument-error"),Qg(a,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Jg(a,...e){if(typeof a!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=a.name),a._errorFactory.create(n,...s)}return bE.create(a,...e)}function ut(a,e,...n){if(!a)throw Jg(e,...n)}function ja(a){const e="INTERNAL ASSERTION FAILED: "+a;throw Gf(e),new Error(e)}function Qa(a,e){a||ja(e)}/**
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
 */function wg(){var a;return typeof self<"u"&&((a=self.location)===null||a===void 0?void 0:a.href)||""}function DL(){return eb()==="http:"||eb()==="https:"}function eb(){var a;return typeof self<"u"&&((a=self.location)===null||a===void 0?void 0:a.protocol)||null}/**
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
 */function UL(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(DL()||sU()||"connection"in navigator)?navigator.onLine:!0}function LL(){if(typeof navigator>"u")return null;const a=navigator;return a.languages&&a.languages[0]||a.language||null}/**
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
 */class Lc{constructor(e,n){this.shortDelay=e,this.longDelay=n,Qa(n>e,"Short delay should be less than long delay!"),this.isMobile=iU()||rU()}get(){return UL()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function $g(a,e){Qa(a.emulator,"Emulator should always be set here");const{url:n}=a.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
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
 */class EE{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;ja("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;ja("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;ja("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const OL={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const IL=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],PL=new Lc(3e4,6e4);function Ys(a,e){return a.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:a.tenantId}):e}async function Ja(a,e,n,s,l={}){return ME(a,l,async()=>{let c={},d={};s&&(e==="GET"?d=s:c={body:JSON.stringify(s)});const h=Dc(Object.assign({key:a.config.apiKey},d)).slice(1),p=await a._getAdditionalHeaders();p["Content-Type"]="application/json",a.languageCode&&(p["X-Firebase-Locale"]=a.languageCode);const m=Object.assign({method:e,headers:p},c);return aU()||(m.referrerPolicy="no-referrer"),a.emulatorConfig&&fd(a.emulatorConfig.host)&&(m.credentials="include"),EE.fetch()(await TE(a,a.config.apiHost,n,h),m)})}async function ME(a,e,n){a._canInitEmulator=!1;const s=Object.assign(Object.assign({},OL),e);try{const l=new BL(a),c=await Promise.race([n(),l.promise]);l.clearNetworkTimeout();const d=await c.json();if("needConfirmation"in d)throw If(a,"account-exists-with-different-credential",d);if(c.ok&&!("errorMessage"in d))return d;{const h=c.ok?d.errorMessage:d.error.message,[p,m]=h.split(" : ");if(p==="FEDERATED_USER_ID_ALREADY_LINKED")throw If(a,"credential-already-in-use",d);if(p==="EMAIL_EXISTS")throw If(a,"email-already-in-use",d);if(p==="USER_DISABLED")throw If(a,"user-disabled",d);const g=s[p]||p.toLowerCase().replace(/[_\s]+/g,"-");if(m)throw Qg(a,g,m);Ii(a,g)}}catch(l){if(l instanceof Ws)throw l;Ii(a,"network-request-failed",{message:String(l)})}}async function Oc(a,e,n,s,l={}){const c=await Ja(a,e,n,s,l);return"mfaPendingCredential"in c&&Ii(a,"multi-factor-auth-required",{_serverResponse:c}),c}async function TE(a,e,n,s){const l=`${e}${n}?${s}`,c=a,d=c.config.emulator?$g(a.config,l):`${a.config.apiScheme}://${l}`;return IL.includes(n)&&(await c._persistenceManagerAvailable,c._getPersistenceType()==="COOKIE")?c._getPersistence()._getFinalTarget(d).toString():d}function zL(a){switch(a){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class BL{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(ea(this.auth,"network-request-failed")),PL.get())})}}function If(a,e,n){const s={appName:a.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const l=ea(a,e,s);return l.customData._tokenResponse=n,l}function tb(a){return a!==void 0&&a.enterprise!==void 0}class FL{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return zL(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function HL(a,e){return Ja(a,"GET","/v2/recaptchaConfig",Ys(a,e))}/**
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
 */async function kL(a,e){return Ja(a,"POST","/v1/accounts:delete",e)}async function $f(a,e){return Ja(a,"POST","/v1/accounts:lookup",e)}/**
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
 */function yc(a){if(a)try{const e=new Date(Number(a));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function VL(a,e=!1){const n=va(a),s=await n.getIdToken(e),l=e_(s);ut(l&&l.exp&&l.auth_time&&l.iat,n.auth,"internal-error");const c=typeof l.firebase=="object"?l.firebase:void 0,d=c==null?void 0:c.sign_in_provider;return{claims:l,token:s,authTime:yc(Nm(l.auth_time)),issuedAtTime:yc(Nm(l.iat)),expirationTime:yc(Nm(l.exp)),signInProvider:d||null,signInSecondFactor:(c==null?void 0:c.sign_in_second_factor)||null}}function Nm(a){return Number(a)*1e3}function e_(a){const[e,n,s]=a.split(".");if(e===void 0||n===void 0||s===void 0)return Gf("JWT malformed, contained fewer than 3 sections"),null;try{const l=fE(n);return l?JSON.parse(l):(Gf("Failed to decode base64 JWT payload"),null)}catch(l){return Gf("Caught error parsing JWT payload as JSON",l==null?void 0:l.toString()),null}}function nb(a){const e=e_(a);return ut(e,"internal-error"),ut(typeof e.exp<"u","internal-error"),ut(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function cl(a,e,n=!1){if(n)return e;try{return await e}catch(s){throw s instanceof Ws&&GL(s)&&a.auth.currentUser===a&&await a.auth.signOut(),s}}function GL({code:a}){return a==="auth/user-disabled"||a==="auth/user-token-expired"}/**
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
 */class jL{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const l=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,l)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class Cg{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=yc(this.lastLoginAt),this.creationTime=yc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function ed(a){var e;const n=a.auth,s=await a.getIdToken(),l=await cl(a,$f(n,{idToken:s}));ut(l==null?void 0:l.users.length,n,"internal-error");const c=l.users[0];a._notifyReloadListener(c);const d=!((e=c.providerUserInfo)===null||e===void 0)&&e.length?AE(c.providerUserInfo):[],h=qL(a.providerData,d),p=a.isAnonymous,m=!(a.email&&c.passwordHash)&&!(h!=null&&h.length),g=p?m:!1,_={uid:c.localId,displayName:c.displayName||null,photoURL:c.photoUrl||null,email:c.email||null,emailVerified:c.emailVerified||!1,phoneNumber:c.phoneNumber||null,tenantId:c.tenantId||null,providerData:h,metadata:new Cg(c.createdAt,c.lastLoginAt),isAnonymous:g};Object.assign(a,_)}async function XL(a){const e=va(a);await ed(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function qL(a,e){return[...a.filter(s=>!e.some(l=>l.providerId===s.providerId)),...e]}function AE(a){return a.map(e=>{var{providerId:n}=e,s=Kg(e,["providerId"]);return{providerId:n,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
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
 */async function WL(a,e){const n=await ME(a,{},async()=>{const s=Dc({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:l,apiKey:c}=a.config,d=await TE(a,l,"/v1/token",`key=${c}`),h=await a._getAdditionalHeaders();h["Content-Type"]="application/x-www-form-urlencoded";const p={method:"POST",headers:h,body:s};return a.emulatorConfig&&fd(a.emulatorConfig.host)&&(p.credentials="include"),EE.fetch()(d,p)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function YL(a,e){return Ja(a,"POST","/v2/accounts:revokeToken",Ys(a,e))}/**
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
 */class Qo{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ut(e.idToken,"internal-error"),ut(typeof e.idToken<"u","internal-error"),ut(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):nb(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){ut(e.length!==0,"internal-error");const n=nb(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(ut(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:l,expiresIn:c}=await WL(e,n);this.updateTokensAndExpiration(s,l,Number(c))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:l,expirationTime:c}=n,d=new Qo;return s&&(ut(typeof s=="string","internal-error",{appName:e}),d.refreshToken=s),l&&(ut(typeof l=="string","internal-error",{appName:e}),d.accessToken=l),c&&(ut(typeof c=="number","internal-error",{appName:e}),d.expirationTime=c),d}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Qo,this.toJSON())}_performRefresh(){return ja("not implemented")}}/**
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
 */function Os(a,e){ut(typeof a=="string"||typeof a>"u","internal-error",{appName:e})}class Ji{constructor(e){var{uid:n,auth:s,stsTokenManager:l}=e,c=Kg(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new jL(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=s,this.stsTokenManager=l,this.accessToken=l.accessToken,this.displayName=c.displayName||null,this.email=c.email||null,this.emailVerified=c.emailVerified||!1,this.phoneNumber=c.phoneNumber||null,this.photoURL=c.photoURL||null,this.isAnonymous=c.isAnonymous||!1,this.tenantId=c.tenantId||null,this.providerData=c.providerData?[...c.providerData]:[],this.metadata=new Cg(c.createdAt||void 0,c.lastLoginAt||void 0)}async getIdToken(e){const n=await cl(this,this.stsTokenManager.getToken(this.auth,e));return ut(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return VL(this,e)}reload(){return XL(this)}_assign(e){this!==e&&(ut(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new Ji(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){ut(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await ed(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Li(this.auth.app))return Promise.reject(Ya(this.auth));const e=await this.getIdToken();return await cl(this,kL(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var s,l,c,d,h,p,m,g;const _=(s=n.displayName)!==null&&s!==void 0?s:void 0,y=(l=n.email)!==null&&l!==void 0?l:void 0,b=(c=n.phoneNumber)!==null&&c!==void 0?c:void 0,T=(d=n.photoURL)!==null&&d!==void 0?d:void 0,w=(h=n.tenantId)!==null&&h!==void 0?h:void 0,S=(p=n._redirectEventId)!==null&&p!==void 0?p:void 0,x=(m=n.createdAt)!==null&&m!==void 0?m:void 0,I=(g=n.lastLoginAt)!==null&&g!==void 0?g:void 0,{uid:O,emailVerified:U,isAnonymous:Z,providerData:G,stsTokenManager:z}=n;ut(O&&z,e,"internal-error");const W=Qo.fromJSON(this.name,z);ut(typeof O=="string",e,"internal-error"),Os(_,e.name),Os(y,e.name),ut(typeof U=="boolean",e,"internal-error"),ut(typeof Z=="boolean",e,"internal-error"),Os(b,e.name),Os(T,e.name),Os(w,e.name),Os(S,e.name),Os(x,e.name),Os(I,e.name);const D=new Ji({uid:O,auth:e,email:y,emailVerified:U,displayName:_,isAnonymous:Z,photoURL:T,phoneNumber:b,tenantId:w,stsTokenManager:W,createdAt:x,lastLoginAt:I});return G&&Array.isArray(G)&&(D.providerData=G.map(N=>Object.assign({},N))),S&&(D._redirectEventId=S),D}static async _fromIdTokenResponse(e,n,s=!1){const l=new Qo;l.updateFromServerResponse(n);const c=new Ji({uid:n.localId,auth:e,stsTokenManager:l,isAnonymous:s});return await ed(c),c}static async _fromGetAccountInfoResponse(e,n,s){const l=n.users[0];ut(l.localId!==void 0,"internal-error");const c=l.providerUserInfo!==void 0?AE(l.providerUserInfo):[],d=!(l.email&&l.passwordHash)&&!(c!=null&&c.length),h=new Qo;h.updateFromIdToken(s);const p=new Ji({uid:l.localId,auth:e,stsTokenManager:h,isAnonymous:d}),m={uid:l.localId,displayName:l.displayName||null,photoURL:l.photoUrl||null,email:l.email||null,emailVerified:l.emailVerified||!1,phoneNumber:l.phoneNumber||null,tenantId:l.tenantId||null,providerData:c,metadata:new Cg(l.createdAt,l.lastLoginAt),isAnonymous:!(l.email&&l.passwordHash)&&!(c!=null&&c.length)};return Object.assign(p,m),p}}/**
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
 */const ib=new Map;function Xa(a){Qa(a instanceof Function,"Expected a class definition");let e=ib.get(a);return e?(Qa(e instanceof a,"Instance stored in cache mismatched with class"),e):(e=new a,ib.set(a,e),e)}/**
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
 */class wE{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}wE.type="NONE";const ab=wE;/**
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
 */function jf(a,e,n){return`firebase:${a}:${e}:${n}`}class Jo{constructor(e,n,s){this.persistence=e,this.auth=n,this.userKey=s;const{config:l,name:c}=this.auth;this.fullUserKey=jf(this.userKey,l.apiKey,c),this.fullPersistenceKey=jf("persistence",l.apiKey,c),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await $f(this.auth,{idToken:e}).catch(()=>{});return n?Ji._fromGetAccountInfoResponse(this.auth,n,e):null}return Ji._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,s="authUser"){if(!n.length)return new Jo(Xa(ab),e,s);const l=(await Promise.all(n.map(async m=>{if(await m._isAvailable())return m}))).filter(m=>m);let c=l[0]||Xa(ab);const d=jf(s,e.config.apiKey,e.name);let h=null;for(const m of n)try{const g=await m._get(d);if(g){let _;if(typeof g=="string"){const y=await $f(e,{idToken:g}).catch(()=>{});if(!y)break;_=await Ji._fromGetAccountInfoResponse(e,y,g)}else _=Ji._fromJSON(e,g);m!==c&&(h=_),c=m;break}}catch{}const p=l.filter(m=>m._shouldAllowMigration);return!c._shouldAllowMigration||!p.length?new Jo(c,e,s):(c=p[0],h&&await c._set(d,h.toJSON()),await Promise.all(n.map(async m=>{if(m!==c)try{await m._remove(d)}catch{}})),new Jo(c,e,s))}}/**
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
 */function sb(a){const e=a.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(DE(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(CE(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(LE(e))return"Blackberry";if(OE(e))return"Webos";if(RE(e))return"Safari";if((e.includes("chrome/")||NE(e))&&!e.includes("edge/"))return"Chrome";if(UE(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=a.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function CE(a=Yn()){return/firefox\//i.test(a)}function RE(a=Yn()){const e=a.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function NE(a=Yn()){return/crios\//i.test(a)}function DE(a=Yn()){return/iemobile/i.test(a)}function UE(a=Yn()){return/android/i.test(a)}function LE(a=Yn()){return/blackberry/i.test(a)}function OE(a=Yn()){return/webos/i.test(a)}function t_(a=Yn()){return/iphone|ipad|ipod/i.test(a)||/macintosh/i.test(a)&&/mobile/i.test(a)}function ZL(a=Yn()){var e;return t_(a)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function KL(){return oU()&&document.documentMode===10}function IE(a=Yn()){return t_(a)||UE(a)||OE(a)||LE(a)||/windows phone/i.test(a)||DE(a)}/**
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
 */function PE(a,e=[]){let n;switch(a){case"Browser":n=sb(Yn());break;case"Worker":n=`${sb(Yn())}-${a}`;break;default:n=a}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Uc}/${s}`}/**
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
 */class QL{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=c=>new Promise((d,h)=>{try{const p=e(c);d(p)}catch(p){h(p)}});s.onAbort=n,this.queue.push(s);const l=this.queue.length-1;return()=>{this.queue[l]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const l of n)try{l()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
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
 */async function JL(a,e={}){return Ja(a,"GET","/v2/passwordPolicy",Ys(a,e))}/**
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
 */const $L=6;class eO{constructor(e){var n,s,l,c;const d=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=d.minPasswordLength)!==null&&n!==void 0?n:$L,d.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=d.maxPasswordLength),d.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=d.containsLowercaseCharacter),d.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=d.containsUppercaseCharacter),d.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=d.containsNumericCharacter),d.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=d.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(l=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&l!==void 0?l:"",this.forceUpgradeOnSignin=(c=e.forceUpgradeOnSignin)!==null&&c!==void 0?c:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,s,l,c,d,h;const p={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,p),this.validatePasswordCharacterOptions(e,p),p.isValid&&(p.isValid=(n=p.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),p.isValid&&(p.isValid=(s=p.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),p.isValid&&(p.isValid=(l=p.containsLowercaseLetter)!==null&&l!==void 0?l:!0),p.isValid&&(p.isValid=(c=p.containsUppercaseLetter)!==null&&c!==void 0?c:!0),p.isValid&&(p.isValid=(d=p.containsNumericCharacter)!==null&&d!==void 0?d:!0),p.isValid&&(p.isValid=(h=p.containsNonAlphanumericCharacter)!==null&&h!==void 0?h:!0),p}validatePasswordLengthOptions(e,n){const s=this.customStrengthOptions.minPasswordLength,l=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=e.length>=s),l&&(n.meetsMaxPasswordLength=e.length<=l)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let l=0;l<e.length;l++)s=e.charAt(l),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,n,s,l,c){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=l)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=c))}}/**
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
 */class tO{constructor(e,n,s,l){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=l,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new rb(this),this.idTokenSubscription=new rb(this),this.beforeStateQueue=new QL(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=bE,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=l.sdkClientVersion,this._persistenceManagerAvailable=new Promise(c=>this._resolvePersistenceManagerAvailable=c)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Xa(n)),this._initializationPromise=this.queue(async()=>{var s,l,c;if(!this._deleted&&(this.persistenceManager=await Jo.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((l=this._popupRedirectResolver)===null||l===void 0)&&l._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((c=this.currentUser)===null||c===void 0?void 0:c.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await $f(this,{idToken:e}),s=await Ji._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(Li(this.app)){const d=this.app.settings.authIdToken;return d?new Promise(h=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(d).then(h,h))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let l=s,c=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const d=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,h=l==null?void 0:l._redirectEventId,p=await this.tryRedirectSignIn(e);(!d||d===h)&&(p!=null&&p.user)&&(l=p.user,c=!0)}if(!l)return this.directlySetCurrentUser(null);if(!l._redirectEventId){if(c)try{await this.beforeStateQueue.runMiddleware(l)}catch(d){l=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(d))}return l?this.reloadAndSetCurrentUserOrClear(l):this.directlySetCurrentUser(null)}return ut(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===l._redirectEventId?this.directlySetCurrentUser(l):this.reloadAndSetCurrentUserOrClear(l)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await ed(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=LL()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Li(this.app))return Promise.reject(Ya(this));const n=e?va(e):null;return n&&ut(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&ut(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Li(this.app)?Promise.reject(Ya(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Li(this.app)?Promise.reject(Ya(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Xa(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await JL(this),n=new eO(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Nc("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await YL(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Xa(e)||this._popupRedirectResolver;ut(n,this,"argument-error"),this.redirectPersistenceManager=await Jo.create(this,[Xa(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,l){if(this._deleted)return()=>{};const c=typeof n=="function"?n:n.next.bind(n);let d=!1;const h=this._isInitialized?Promise.resolve():this._initializationPromise;if(ut(h,this,"internal-error"),h.then(()=>{d||c(this.currentUser)}),typeof n=="function"){const p=e.addObserver(n,s,l);return()=>{d=!0,p()}}else{const p=e.addObserver(n);return()=>{d=!0,p()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ut(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=PE(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(n["X-Firebase-Client"]=s);const l=await this._getAppCheckToken();return l&&(n["X-Firebase-AppCheck"]=l),n}async _getAppCheckToken(){var e;if(Li(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n!=null&&n.error&&RL(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function Zs(a){return va(a)}class rb{constructor(e){this.auth=e,this.observer=null,this.addObserver=pU(n=>this.observer=n)}get next(){return ut(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let dd={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function nO(a){dd=a}function zE(a){return dd.loadJS(a)}function iO(){return dd.recaptchaEnterpriseScript}function aO(){return dd.gapiScript}function sO(a){return`__${a}${Math.floor(Math.random()*1e6)}`}class rO{constructor(){this.enterprise=new oO}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class oO{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const lO="recaptcha-enterprise",BE="NO_RECAPTCHA";class cO{constructor(e){this.type=lO,this.auth=Zs(e)}async verify(e="verify",n=!1){async function s(c){if(!n){if(c.tenantId==null&&c._agentRecaptchaConfig!=null)return c._agentRecaptchaConfig.siteKey;if(c.tenantId!=null&&c._tenantRecaptchaConfigs[c.tenantId]!==void 0)return c._tenantRecaptchaConfigs[c.tenantId].siteKey}return new Promise(async(d,h)=>{HL(c,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(p=>{if(p.recaptchaKey===void 0)h(new Error("recaptcha Enterprise site key undefined"));else{const m=new FL(p);return c.tenantId==null?c._agentRecaptchaConfig=m:c._tenantRecaptchaConfigs[c.tenantId]=m,d(m.siteKey)}}).catch(p=>{h(p)})})}function l(c,d,h){const p=window.grecaptcha;tb(p)?p.enterprise.ready(()=>{p.enterprise.execute(c,{action:e}).then(m=>{d(m)}).catch(()=>{d(BE)})}):h(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new rO().execute("siteKey",{action:"verify"}):new Promise((c,d)=>{s(this.auth).then(h=>{if(!n&&tb(window.grecaptcha))l(h,c,d);else{if(typeof window>"u"){d(new Error("RecaptchaVerifier is only supported in browser"));return}let p=iO();p.length!==0&&(p+=h),zE(p).then(()=>{l(h,c,d)}).catch(m=>{d(m)})}}).catch(h=>{d(h)})})}}async function ob(a,e,n,s=!1,l=!1){const c=new cO(a);let d;if(l)d=BE;else try{d=await c.verify(n)}catch{d=await c.verify(n,!0)}const h=Object.assign({},e);if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in h){const p=h.phoneEnrollmentInfo.phoneNumber,m=h.phoneEnrollmentInfo.recaptchaToken;Object.assign(h,{phoneEnrollmentInfo:{phoneNumber:p,recaptchaToken:m,captchaResponse:d,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in h){const p=h.phoneSignInInfo.recaptchaToken;Object.assign(h,{phoneSignInInfo:{recaptchaToken:p,captchaResponse:d,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return h}return s?Object.assign(h,{captchaResp:d}):Object.assign(h,{captchaResponse:d}),Object.assign(h,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(h,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),h}async function Rg(a,e,n,s,l){var c;if(!((c=a._getRecaptchaConfig())===null||c===void 0)&&c.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const d=await ob(a,e,n,n==="getOobCode");return s(a,d)}else return s(a,e).catch(async d=>{if(d.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const h=await ob(a,e,n,n==="getOobCode");return s(a,h)}else return Promise.reject(d)})}/**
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
 */function uO(a,e){const n=_E(a,"auth");if(n.isInitialized()){const l=n.getImmediate(),c=n.getOptions();if(ol(c,e??{}))return l;Ii(l,"already-initialized")}return n.initialize({options:e})}function fO(a,e){const n=(e==null?void 0:e.persistence)||[],s=(Array.isArray(n)?n:[n]).map(Xa);e!=null&&e.errorMap&&a._updateErrorMap(e.errorMap),a._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function dO(a,e,n){const s=Zs(a);ut(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const l=!1,c=FE(e),{host:d,port:h}=hO(e),p=h===null?"":`:${h}`,m={url:`${c}//${d}${p}/`},g=Object.freeze({host:d,port:h,protocol:c.replace(":",""),options:Object.freeze({disableWarnings:l})});if(!s._canInitEmulator){ut(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),ut(ol(m,s.config.emulator)&&ol(g,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=m,s.emulatorConfig=g,s.settings.appVerificationDisabledForTesting=!0,fd(d)?($D(`${c}//${d}${p}`),nU("Auth",!0)):pO()}function FE(a){const e=a.indexOf(":");return e<0?"":a.substr(0,e+1)}function hO(a){const e=FE(a),n=/(\/\/)?([^?#/]+)/.exec(a.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",l=/^(\[[^\]]+\])(:|$)/.exec(s);if(l){const c=l[1];return{host:c,port:lb(s.substr(c.length+1))}}else{const[c,d]=s.split(":");return{host:c,port:lb(d)}}}function lb(a){if(!a)return null;const e=Number(a);return isNaN(e)?null:e}function pO(){function a(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",a):a())}/**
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
 */class n_{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return ja("not implemented")}_getIdTokenResponse(e){return ja("not implemented")}_linkToIdToken(e,n){return ja("not implemented")}_getReauthenticationResolver(e){return ja("not implemented")}}async function mO(a,e){return Ja(a,"POST","/v1/accounts:signUp",e)}/**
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
 */async function gO(a,e){return Oc(a,"POST","/v1/accounts:signInWithPassword",Ys(a,e))}/**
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
 */async function _O(a,e){return Oc(a,"POST","/v1/accounts:signInWithEmailLink",Ys(a,e))}async function vO(a,e){return Oc(a,"POST","/v1/accounts:signInWithEmailLink",Ys(a,e))}/**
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
 */class Tc extends n_{constructor(e,n,s,l=null){super("password",s),this._email=e,this._password=n,this._tenantId=l}static _fromEmailAndPassword(e,n){return new Tc(e,n,"password")}static _fromEmailAndCode(e,n,s=null){return new Tc(e,n,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Rg(e,n,"signInWithPassword",gO);case"emailLink":return _O(e,{email:this._email,oobCode:this._password});default:Ii(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const s={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Rg(e,s,"signUpPassword",mO);case"emailLink":return vO(e,{idToken:n,email:this._email,oobCode:this._password});default:Ii(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function $o(a,e){return Oc(a,"POST","/v1/accounts:signInWithIdp",Ys(a,e))}/**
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
 */const yO="http://localhost";class Or extends n_{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Or(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Ii("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:l}=n,c=Kg(n,["providerId","signInMethod"]);if(!s||!l)return null;const d=new Or(s,l);return d.idToken=c.idToken||void 0,d.accessToken=c.accessToken||void 0,d.secret=c.secret,d.nonce=c.nonce,d.pendingToken=c.pendingToken||null,d}_getIdTokenResponse(e){const n=this.buildRequest();return $o(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,$o(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,$o(e,n)}buildRequest(){const e={requestUri:yO,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Dc(n)}return e}}/**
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
 */function xO(a){switch(a){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function SO(a){const e=pc(mc(a)).link,n=e?pc(mc(e)).deep_link_id:null,s=pc(mc(a)).deep_link_id;return(s?pc(mc(s)).link:null)||s||n||e||a}class i_{constructor(e){var n,s,l,c,d,h;const p=pc(mc(e)),m=(n=p.apiKey)!==null&&n!==void 0?n:null,g=(s=p.oobCode)!==null&&s!==void 0?s:null,_=xO((l=p.mode)!==null&&l!==void 0?l:null);ut(m&&g&&_,"argument-error"),this.apiKey=m,this.operation=_,this.code=g,this.continueUrl=(c=p.continueUrl)!==null&&c!==void 0?c:null,this.languageCode=(d=p.lang)!==null&&d!==void 0?d:null,this.tenantId=(h=p.tenantId)!==null&&h!==void 0?h:null}static parseLink(e){const n=SO(e);try{return new i_(n)}catch{return null}}}/**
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
 */class dl{constructor(){this.providerId=dl.PROVIDER_ID}static credential(e,n){return Tc._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const s=i_.parseLink(n);return ut(s,"argument-error"),Tc._fromEmailAndCode(e,s.code,s.tenantId)}}dl.PROVIDER_ID="password";dl.EMAIL_PASSWORD_SIGN_IN_METHOD="password";dl.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class Ic extends a_{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class zs extends Ic{constructor(){super("facebook.com")}static credential(e){return Or._fromParams({providerId:zs.PROVIDER_ID,signInMethod:zs.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return zs.credentialFromTaggedObject(e)}static credentialFromError(e){return zs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return zs.credential(e.oauthAccessToken)}catch{return null}}}zs.FACEBOOK_SIGN_IN_METHOD="facebook.com";zs.PROVIDER_ID="facebook.com";/**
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
 */class ka extends Ic{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Or._fromParams({providerId:ka.PROVIDER_ID,signInMethod:ka.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return ka.credentialFromTaggedObject(e)}static credentialFromError(e){return ka.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return ka.credential(n,s)}catch{return null}}}ka.GOOGLE_SIGN_IN_METHOD="google.com";ka.PROVIDER_ID="google.com";/**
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
 */class Bs extends Ic{constructor(){super("github.com")}static credential(e){return Or._fromParams({providerId:Bs.PROVIDER_ID,signInMethod:Bs.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Bs.credentialFromTaggedObject(e)}static credentialFromError(e){return Bs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Bs.credential(e.oauthAccessToken)}catch{return null}}}Bs.GITHUB_SIGN_IN_METHOD="github.com";Bs.PROVIDER_ID="github.com";/**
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
 */class Fs extends Ic{constructor(){super("twitter.com")}static credential(e,n){return Or._fromParams({providerId:Fs.PROVIDER_ID,signInMethod:Fs.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Fs.credentialFromTaggedObject(e)}static credentialFromError(e){return Fs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return Fs.credential(n,s)}catch{return null}}}Fs.TWITTER_SIGN_IN_METHOD="twitter.com";Fs.PROVIDER_ID="twitter.com";/**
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
 */async function bO(a,e){return Oc(a,"POST","/v1/accounts:signUp",Ys(a,e))}/**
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
 */class Ir{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,l=!1){const c=await Ji._fromIdTokenResponse(e,s,l),d=cb(s);return new Ir({user:c,providerId:d,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const l=cb(s);return new Ir({user:e,providerId:l,_tokenResponse:s,operationType:n})}}function cb(a){return a.providerId?a.providerId:"phoneNumber"in a?"phone":null}/**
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
 */class td extends Ws{constructor(e,n,s,l){var c;super(n.code,n.message),this.operationType=s,this.user=l,Object.setPrototypeOf(this,td.prototype),this.customData={appName:e.name,tenantId:(c=e.tenantId)!==null&&c!==void 0?c:void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,l){return new td(e,n,s,l)}}function HE(a,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(a):n._getIdTokenResponse(a)).catch(c=>{throw c.code==="auth/multi-factor-auth-required"?td._fromErrorAndOperation(a,c,e,s):c})}async function EO(a,e,n=!1){const s=await cl(a,e._linkToIdToken(a.auth,await a.getIdToken()),n);return Ir._forOperation(a,"link",s)}/**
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
 */async function MO(a,e,n=!1){const{auth:s}=a;if(Li(s.app))return Promise.reject(Ya(s));const l="reauthenticate";try{const c=await cl(a,HE(s,l,e,a),n);ut(c.idToken,s,"internal-error");const d=e_(c.idToken);ut(d,s,"internal-error");const{sub:h}=d;return ut(a.uid===h,s,"user-mismatch"),Ir._forOperation(a,l,c)}catch(c){throw(c==null?void 0:c.code)==="auth/user-not-found"&&Ii(s,"user-mismatch"),c}}/**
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
 */async function kE(a,e,n=!1){if(Li(a.app))return Promise.reject(Ya(a));const s="signIn",l=await HE(a,s,e),c=await Ir._fromIdTokenResponse(a,s,l);return n||await a._updateCurrentUser(c.user),c}async function TO(a,e){return kE(Zs(a),e)}/**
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
 */async function VE(a){const e=Zs(a);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function AO(a,e,n){if(Li(a.app))return Promise.reject(Ya(a));const s=Zs(a),d=await Rg(s,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",bO).catch(p=>{throw p.code==="auth/password-does-not-meet-requirements"&&VE(a),p}),h=await Ir._fromIdTokenResponse(s,"signIn",d);return await s._updateCurrentUser(h.user),h}function wO(a,e,n){return Li(a.app)?Promise.reject(Ya(a)):TO(va(a),dl.credential(e,n)).catch(async s=>{throw s.code==="auth/password-does-not-meet-requirements"&&VE(a),s})}/**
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
 */async function CO(a,e){return Ja(a,"POST","/v1/accounts:update",e)}/**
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
 */async function RO(a,{displayName:e,photoURL:n}){if(e===void 0&&n===void 0)return;const s=va(a),c={idToken:await s.getIdToken(),displayName:e,photoUrl:n,returnSecureToken:!0},d=await cl(s,CO(s.auth,c));s.displayName=d.displayName||null,s.photoURL=d.photoUrl||null;const h=s.providerData.find(({providerId:p})=>p==="password");h&&(h.displayName=s.displayName,h.photoURL=s.photoURL),await s._updateTokensIfNecessary(d)}function NO(a,e,n,s){return va(a).onIdTokenChanged(e,n,s)}function DO(a,e,n){return va(a).beforeAuthStateChanged(e,n)}function UO(a,e,n,s){return va(a).onAuthStateChanged(e,n,s)}function LO(a){return va(a).signOut()}const nd="__sak";/**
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
 */class GE{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(nd,"1"),this.storage.removeItem(nd),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const OO=1e3,IO=10;class jE extends GE{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=IE(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),l=this.localCache[n];s!==l&&e(n,l,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((d,h,p)=>{this.notifyListeners(d,p)});return}const s=e.key;n?this.detachListener():this.stopPolling();const l=()=>{const d=this.storage.getItem(s);!n&&this.localCache[s]===d||this.notifyListeners(s,d)},c=this.storage.getItem(s);KL()&&c!==e.newValue&&e.newValue!==e.oldValue?setTimeout(l,IO):l()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const l of Array.from(s))l(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},OO)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}jE.type="LOCAL";const PO=jE;/**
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
 */class XE extends GE{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}XE.type="SESSION";const qE=XE;/**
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
 */function zO(a){return Promise.all(a.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class hd{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(l=>l.isListeningto(e));if(n)return n;const s=new hd(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:l,data:c}=n.data,d=this.handlersMap[l];if(!(d!=null&&d.size))return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:l});const h=Array.from(d).map(async m=>m(n.origin,c)),p=await zO(h);n.ports[0].postMessage({status:"done",eventId:s,eventType:l,response:p})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}hd.receivers=[];/**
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
 */function s_(a="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return a+n}/**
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
 */class BO{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const l=typeof MessageChannel<"u"?new MessageChannel:null;if(!l)throw new Error("connection_unavailable");let c,d;return new Promise((h,p)=>{const m=s_("",20);l.port1.start();const g=setTimeout(()=>{p(new Error("unsupported_event"))},s);d={messageChannel:l,onMessage(_){const y=_;if(y.data.eventId===m)switch(y.data.status){case"ack":clearTimeout(g),c=setTimeout(()=>{p(new Error("timeout"))},3e3);break;case"done":clearTimeout(c),h(y.data.response);break;default:clearTimeout(g),clearTimeout(c),p(new Error("invalid_response"));break}}},this.handlers.add(d),l.port1.addEventListener("message",d.onMessage),this.target.postMessage({eventType:e,eventId:m,data:n},[l.port2])}).finally(()=>{d&&this.removeMessageHandler(d)})}}/**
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
 */function ga(){return window}function FO(a){ga().location.href=a}/**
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
 */function WE(){return typeof ga().WorkerGlobalScope<"u"&&typeof ga().importScripts=="function"}async function HO(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function kO(){var a;return((a=navigator==null?void 0:navigator.serviceWorker)===null||a===void 0?void 0:a.controller)||null}function VO(){return WE()?self:null}/**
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
 */const YE="firebaseLocalStorageDb",GO=1,id="firebaseLocalStorage",ZE="fbase_key";class Pc{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function pd(a,e){return a.transaction([id],e?"readwrite":"readonly").objectStore(id)}function jO(){const a=indexedDB.deleteDatabase(YE);return new Pc(a).toPromise()}function Ng(){const a=indexedDB.open(YE,GO);return new Promise((e,n)=>{a.addEventListener("error",()=>{n(a.error)}),a.addEventListener("upgradeneeded",()=>{const s=a.result;try{s.createObjectStore(id,{keyPath:ZE})}catch(l){n(l)}}),a.addEventListener("success",async()=>{const s=a.result;s.objectStoreNames.contains(id)?e(s):(s.close(),await jO(),e(await Ng()))})})}async function ub(a,e,n){const s=pd(a,!0).put({[ZE]:e,value:n});return new Pc(s).toPromise()}async function XO(a,e){const n=pd(a,!1).get(e),s=await new Pc(n).toPromise();return s===void 0?null:s.value}function fb(a,e){const n=pd(a,!0).delete(e);return new Pc(n).toPromise()}const qO=800,WO=3;class KE{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ng(),this.db)}async _withRetries(e){let n=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(n++>WO)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return WE()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=hd._getInstance(VO()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await HO(),!this.activeServiceWorker)return;this.sender=new BO(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((n=s[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||kO()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Ng();return await ub(e,nd,"1"),await fb(e,nd),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(s=>ub(s,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(s=>XO(s,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>fb(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(l=>{const c=pd(l,!1).getAll();return new Pc(c).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],s=new Set;if(e.length!==0)for(const{fbase_key:l,value:c}of e)s.add(l),JSON.stringify(this.localCache[l])!==JSON.stringify(c)&&(this.notifyListeners(l,c),n.push(l));for(const l of Object.keys(this.localCache))this.localCache[l]&&!s.has(l)&&(this.notifyListeners(l,null),n.push(l));return n}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const l of Array.from(s))l(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),qO)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}KE.type="LOCAL";const YO=KE;new Lc(3e4,6e4);/**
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
 */function QE(a,e){return e?Xa(e):(ut(a._popupRedirectResolver,a,"argument-error"),a._popupRedirectResolver)}/**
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
 */class r_ extends n_{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return $o(e,this._buildIdpRequest())}_linkToIdToken(e,n){return $o(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return $o(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function ZO(a){return kE(a.auth,new r_(a),a.bypassAuthState)}function KO(a){const{auth:e,user:n}=a;return ut(n,e,"internal-error"),MO(n,new r_(a),a.bypassAuthState)}async function QO(a){const{auth:e,user:n}=a;return ut(n,e,"internal-error"),EO(n,new r_(a),a.bypassAuthState)}/**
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
 */class JE{constructor(e,n,s,l,c=!1){this.auth=e,this.resolver=s,this.user=l,this.bypassAuthState=c,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:s,postBody:l,tenantId:c,error:d,type:h}=e;if(d){this.reject(d);return}const p={auth:this.auth,requestUri:n,sessionId:s,tenantId:c||void 0,postBody:l||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(h)(p))}catch(m){this.reject(m)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return ZO;case"linkViaPopup":case"linkViaRedirect":return QO;case"reauthViaPopup":case"reauthViaRedirect":return KO;default:Ii(this.auth,"internal-error")}}resolve(e){Qa(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Qa(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const JO=new Lc(2e3,1e4);async function $O(a,e,n){if(Li(a.app))return Promise.reject(ea(a,"operation-not-supported-in-this-environment"));const s=Zs(a);NL(a,e,a_);const l=QE(s,n);return new Rr(s,"signInViaPopup",e,l).executeNotNull()}class Rr extends JE{constructor(e,n,s,l,c){super(e,n,l,c),this.provider=s,this.authWindow=null,this.pollId=null,Rr.currentPopupAction&&Rr.currentPopupAction.cancel(),Rr.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ut(e,this.auth,"internal-error"),e}async onExecution(){Qa(this.filter.length===1,"Popup operations only handle one event");const e=s_();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(ea(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(ea(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Rr.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,s;if(!((s=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ea(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,JO.get())};e()}}Rr.currentPopupAction=null;/**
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
 */const eI="pendingRedirect",Xf=new Map;class tI extends JE{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=Xf.get(this.auth._key());if(!e){try{const s=await nI(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}Xf.set(this.auth._key(),e)}return this.bypassAuthState||Xf.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function nI(a,e){const n=sI(e),s=aI(a);if(!await s._isAvailable())return!1;const l=await s._get(n)==="true";return await s._remove(n),l}function iI(a,e){Xf.set(a._key(),e)}function aI(a){return Xa(a._redirectPersistence)}function sI(a){return jf(eI,a.config.apiKey,a.name)}async function rI(a,e,n=!1){if(Li(a.app))return Promise.reject(Ya(a));const s=Zs(a),l=QE(s,e),d=await new tI(s,l,n).execute();return d&&!n&&(delete d.user._redirectEventId,await s._persistUserIfCurrent(d.user),await s._setRedirectUser(null,e)),d}/**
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
 */const oI=600*1e3;class lI{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!cI(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!$E(e)){const l=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";n.onError(ea(this.auth,l))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=oI&&this.cachedEventUids.clear(),this.cachedEventUids.has(db(e))}saveEventToCache(e){this.cachedEventUids.add(db(e)),this.lastProcessedEventTime=Date.now()}}function db(a){return[a.type,a.eventId,a.sessionId,a.tenantId].filter(e=>e).join("-")}function $E({type:a,error:e}){return a==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function cI(a){switch(a.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return $E(a);default:return!1}}/**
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
 */async function uI(a,e={}){return Ja(a,"GET","/v1/projects",e)}/**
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
 */const fI=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,dI=/^https?/;async function hI(a){if(a.config.emulator)return;const{authorizedDomains:e}=await uI(a);for(const n of e)try{if(pI(n))return}catch{}Ii(a,"unauthorized-domain")}function pI(a){const e=wg(),{protocol:n,hostname:s}=new URL(e);if(a.startsWith("chrome-extension://")){const d=new URL(a);return d.hostname===""&&s===""?n==="chrome-extension:"&&a.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&d.hostname===s}if(!dI.test(n))return!1;if(fI.test(a))return s===a;const l=a.replace(/\./g,"\\.");return new RegExp("^(.+\\."+l+"|"+l+")$","i").test(s)}/**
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
 */const mI=new Lc(3e4,6e4);function hb(){const a=ga().___jsl;if(a!=null&&a.H){for(const e of Object.keys(a.H))if(a.H[e].r=a.H[e].r||[],a.H[e].L=a.H[e].L||[],a.H[e].r=[...a.H[e].L],a.CP)for(let n=0;n<a.CP.length;n++)a.CP[n]=null}}function gI(a){return new Promise((e,n)=>{var s,l,c;function d(){hb(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{hb(),n(ea(a,"network-request-failed"))},timeout:mI.get()})}if(!((l=(s=ga().gapi)===null||s===void 0?void 0:s.iframes)===null||l===void 0)&&l.Iframe)e(gapi.iframes.getContext());else if(!((c=ga().gapi)===null||c===void 0)&&c.load)d();else{const h=sO("iframefcb");return ga()[h]=()=>{gapi.load?d():n(ea(a,"network-request-failed"))},zE(`${aO()}?onload=${h}`).catch(p=>n(p))}}).catch(e=>{throw qf=null,e})}let qf=null;function _I(a){return qf=qf||gI(a),qf}/**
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
 */const vI=new Lc(5e3,15e3),yI="__/auth/iframe",xI="emulator/auth/iframe",SI={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},bI=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function EI(a){const e=a.config;ut(e.authDomain,a,"auth-domain-config-required");const n=e.emulator?$g(e,xI):`https://${a.config.authDomain}/${yI}`,s={apiKey:e.apiKey,appName:a.name,v:Uc},l=bI.get(a.config.apiHost);l&&(s.eid=l);const c=a._getFrameworks();return c.length&&(s.fw=c.join(",")),`${n}?${Dc(s).slice(1)}`}async function MI(a){const e=await _I(a),n=ga().gapi;return ut(n,a,"internal-error"),e.open({where:document.body,url:EI(a),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:SI,dontclear:!0},s=>new Promise(async(l,c)=>{await s.restyle({setHideOnLeave:!1});const d=ea(a,"network-request-failed"),h=ga().setTimeout(()=>{c(d)},vI.get());function p(){ga().clearTimeout(h),l(s)}s.ping(p).then(p,()=>{c(d)})}))}/**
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
 */const TI={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},AI=500,wI=600,CI="_blank",RI="http://localhost";class pb{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function NI(a,e,n,s=AI,l=wI){const c=Math.max((window.screen.availHeight-l)/2,0).toString(),d=Math.max((window.screen.availWidth-s)/2,0).toString();let h="";const p=Object.assign(Object.assign({},TI),{width:s.toString(),height:l.toString(),top:c,left:d}),m=Yn().toLowerCase();n&&(h=NE(m)?CI:n),CE(m)&&(e=e||RI,p.scrollbars="yes");const g=Object.entries(p).reduce((y,[b,T])=>`${y}${b}=${T},`,"");if(ZL(m)&&h!=="_self")return DI(e||"",h),new pb(null);const _=window.open(e||"",h,g);ut(_,a,"popup-blocked");try{_.focus()}catch{}return new pb(_)}function DI(a,e){const n=document.createElement("a");n.href=a,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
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
 */const UI="__/auth/handler",LI="emulator/auth/handler",OI=encodeURIComponent("fac");async function mb(a,e,n,s,l,c){ut(a.config.authDomain,a,"auth-domain-config-required"),ut(a.config.apiKey,a,"invalid-api-key");const d={apiKey:a.config.apiKey,appName:a.name,authType:n,redirectUrl:s,v:Uc,eventId:l};if(e instanceof a_){e.setDefaultLanguage(a.languageCode),d.providerId=e.providerId||"",hU(e.getCustomParameters())||(d.customParameters=JSON.stringify(e.getCustomParameters()));for(const[g,_]of Object.entries({}))d[g]=_}if(e instanceof Ic){const g=e.getScopes().filter(_=>_!=="");g.length>0&&(d.scopes=g.join(","))}a.tenantId&&(d.tid=a.tenantId);const h=d;for(const g of Object.keys(h))h[g]===void 0&&delete h[g];const p=await a._getAppCheckToken(),m=p?`#${OI}=${encodeURIComponent(p)}`:"";return`${II(a)}?${Dc(h).slice(1)}${m}`}function II({config:a}){return a.emulator?$g(a,LI):`https://${a.authDomain}/${UI}`}/**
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
 */const Dm="webStorageSupport";class PI{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=qE,this._completeRedirectFn=rI,this._overrideRedirectResult=iI}async _openPopup(e,n,s,l){var c;Qa((c=this.eventManagers[e._key()])===null||c===void 0?void 0:c.manager,"_initialize() not called before _openPopup()");const d=await mb(e,n,s,wg(),l);return NI(e,d,s_())}async _openRedirect(e,n,s,l){await this._originValidation(e);const c=await mb(e,n,s,wg(),l);return FO(c),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:l,promise:c}=this.eventManagers[n];return l?Promise.resolve(l):(Qa(c,"If manager is not set, promise should be"),c)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await MI(e),s=new lI(e);return n.register("authEvent",l=>(ut(l==null?void 0:l.authEvent,e,"invalid-auth-event"),{status:s.onEvent(l.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Dm,{type:Dm},l=>{var c;const d=(c=l==null?void 0:l[0])===null||c===void 0?void 0:c[Dm];d!==void 0&&n(!!d),Ii(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=hI(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return IE()||RE()||t_()}}const zI=PI;var gb="@firebase/auth",_b="1.10.8";/**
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
 */class BI{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){ut(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function FI(a){switch(a){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function HI(a){Ec(new ll("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),l=e.getProvider("heartbeat"),c=e.getProvider("app-check-internal"),{apiKey:d,authDomain:h}=s.options;ut(d&&!d.includes(":"),"invalid-api-key",{appName:s.name});const p={apiKey:d,authDomain:h,clientPlatform:a,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:PE(a)},m=new tO(s,l,c,p);return fO(m,n),m},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),Ec(new ll("auth-internal",e=>{const n=Zs(e.getProvider("auth").getImmediate());return(s=>new BI(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ko(gb,_b,FI(a)),Ko(gb,_b,"esm2017")}/**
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
 */const kI=300,VI=hE("authIdTokenMaxAge")||kI;let vb=null;const GI=a=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>VI)return;const l=n==null?void 0:n.token;vb!==l&&(vb=l,await fetch(a,{method:l?"POST":"DELETE",headers:l?{Authorization:`Bearer ${l}`}:{}}))};function jI(a=mL()){const e=_E(a,"auth");if(e.isInitialized())return e.getImmediate();const n=uO(a,{popupRedirectResolver:zI,persistence:[YO,PO,qE]}),s=hE("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const c=new URL(s,location.origin);if(location.origin===c.origin){const d=GI(c.toString());DO(n,d,()=>d(n.currentUser)),NO(n,h=>d(h))}}const l=QD("auth");return l&&dO(n,`http://${l}`),n}function XI(){var a,e;return(e=(a=document.getElementsByTagName("head"))===null||a===void 0?void 0:a[0])!==null&&e!==void 0?e:document}nO({loadJS(a){return new Promise((e,n)=>{const s=document.createElement("script");s.setAttribute("src",a),s.onload=e,s.onerror=l=>{const c=ea("internal-error");c.customData=l,n(c)},s.type="text/javascript",s.charset="UTF-8",XI().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});HI("Browser");let Pf=null;function qI(a){if(!a)return null;if(Pf)return Pf;if(typeof window<"u"&&window.location.hostname==="127.0.0.1"){const n=new URL(window.location.href);return n.hostname="localhost",window.location.replace(n.toString()),null}const e=KS().length>0?KS()[0]:vE(a);return Pf=jI(e),Pf}function WI(a,e){return a?UO(a,e):()=>{}}async function YI(a,e,n){return wO(a,e,n)}async function ZI(a,e,n,s){const l=await AO(a,n,s);return e&&await RO(l.user,{displayName:e}),l.user}async function KI(a){const e=new ka;return e.setCustomParameters({prompt:"select_account"}),$O(a,e)}async function QI(a){a&&await LO(a)}function yb(a){const e=(a==null?void 0:a.code)||"";return{"auth/invalid-credential":"Incorrect email or password.","auth/user-not-found":"No account found with that email.","auth/wrong-password":"Incorrect password.","auth/email-already-in-use":"An account with that email already exists.","auth/weak-password":"Password should be at least 6 characters.","auth/invalid-email":"Please enter a valid email address.","auth/popup-closed-by-user":"Google sign-in popup was closed before completing.","auth/unauthorized-domain":"This hostname is not authorized in Firebase Auth. Open localhost:8000 or your authorized domain."}[e]||(a==null?void 0:a.message)||"Authentication failed."}function JI(a,e){const n=new Set;for(const c of(a==null?void 0:a.documents)||[])c.last_studied_at&&n.add(c.last_studied_at.slice(0,10)),c.uploaded_at&&n.add(c.uploaded_at.slice(0,10));for(const c of(a==null?void 0:a.quiz_history)||[])c.created_at&&n.add(c.created_at.slice(0,10));for(const c of e||[])c.created_at&&n.add(c.created_at.slice(0,10));if(n.size===0)return 0;let s=0;const l=new Date;for(let c=0;c<60;c++){const d=l.toISOString().slice(0,10);if(n.has(d))s+=1,l.setUTCDate(l.getUTCDate()-1);else if(c===0)l.setUTCDate(l.getUTCDate()-1);else break}return s}function $I(){var Fi,es,Br,Ks;const[a,e]=Re.useState("map"),[n,s]=Re.useState(""),[l,c]=Re.useState(null),[d,h]=Re.useState(!1),[p,m]=Re.useState(!1),[g,_]=Re.useState(null),[y,b]=Re.useState(null),[T,w]=Re.useState(!1),[S,x]=Re.useState({nodes:[],clusters:[],edges:[]}),[I,O]=Re.useState(!1),[U,Z]=Re.useState(""),[G,z]=Re.useState(null),[W,D]=Re.useState(null),[N,k]=Re.useState(!1),[fe,oe]=Re.useState([]),[xe,pe]=Re.useState(!1),[K,H]=Re.useState(""),[F,ue]=Re.useState(""),[be,Ne]=Re.useState(5),[Be,Ke]=Re.useState(!1),[R,X]=Re.useState(!1),ge=Re.useRef(null),[de,De]=Re.useState([]),[Ue,He]=Re.useState(null),[Ce,Le]=Re.useState(null),[Et,Q]=Re.useState(!1),[en,rt]=Re.useState(""),[et,Pe]=Re.useState(0),[pt,Ze]=Re.useState({}),[L,C]=Re.useState({}),[re,Se]=Re.useState(!1),[Ee,me]=Re.useState(!1),[qe,Ie]=Re.useState(null),[we,mt]=Re.useState({summary:{},documents:[],quiz_history:[],clusters:[]}),[Te,je]=Re.useState(!1),[it,st]=Re.useState(""),[Ge,dt]=Re.useState(null),[ot,Mt]=Re.useState(null),j=Re.useRef(null),ce=Re.useCallback((Ae,M="dark")=>{c({message:Ae,tone:M,id:Date.now()})},[]);Re.useEffect(()=>{if(!l)return;const Ae=setTimeout(()=>c(null),2200);return()=>clearTimeout(Ae)},[l]);const te=Re.useCallback(async()=>!d||!(g!=null&&g.currentUser)?null:g.currentUser.getIdToken(),[d,g]),he=Re.useCallback(()=>{x({nodes:[],clusters:[],edges:[]}),z(null),D(null),oe([]),De([]),He(null),Le(null),Ie(null),mt({summary:{},documents:[],quiz_history:[],clusters:[]})},[]);Re.useEffect(()=>{let Ae=()=>{};return(async()=>{try{const M=await fetch("/api/auth/config"),B=M.ok?await M.json():{enabled:!1},$=!!(B.enabled&&B.firebase);if(h($),!$){m(!0);return}const ae=qI(B.firebase);_(ae),Ae=WI(ae,q=>{b(q),m(!0),q?w(!1):(he(),w(!0))})}catch{m(!0)}})(),()=>Ae()},[he]);const ye=Re.useCallback(async()=>{var ae,q,Me;if(!p||d&&!y)return;O(!0),pe(!0),je(!0),Z(""),H(""),st("");const[Ae,M,B,$]=await Promise.allSettled([ha("/api/map",{},te),ha("/api/notes",{},te),ha("/api/dashboard",{},te),ha("/api/quiz/clusters",{},te)]);if(Ae.status==="fulfilled"?x(Ae.value):Z(((ae=Ae.reason)==null?void 0:ae.message)||"Failed to load map."),O(!1),M.status==="fulfilled"){const ze=[...M.value.notes||[]].reverse();oe(ze)}else H(((q=M.reason)==null?void 0:q.message)||"Failed to load chat notes.");pe(!1),B.status==="fulfilled"?mt(B.value):st(((Me=B.reason)==null?void 0:Me.message)||"Failed to load library."),je(!1),$.status==="fulfilled"&&De($.value.clusters||[])},[p,d,y,te]);Re.useEffect(()=>{ye()},[ye]);const Oe=Re.useMemo(()=>{const Ae=new Map;for(const M of we.quiz_history||[]){const B=Number(M.cluster_id),$=Ae.get(B)||[];$.push(Number(M.percentage)||0),Ae.set(B,$)}return[...de].map(M=>{const B=Ae.get(Number(M.id))||[],$=B.length>0?B.reduce((ae,q)=>ae+q,0)/B.length:0;return{...M,masteryPct:$}}).sort((M,B)=>M.masteryPct!==B.masteryPct?M.masteryPct-B.masteryPct:(M.review_count||0)-(B.review_count||0))},[de,we.quiz_history]),Je=Re.useCallback(async Ae=>{if(d&&!y){w(!0);return}He(Ae),Q(!0),rt(""),Le(null),Pe(0),Ze({}),C({}),Ie(null);try{const M=await ha("/api/quiz/generate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cluster_id:Ae,num_questions:5})},te);Le(M)}catch(M){rt(M.message||"Failed to generate quiz.")}finally{Q(!1)}},[d,y,te]);Re.useEffect(()=>{a==="quiz"&&Oe.length>0&&Ue===null&&!Et&&Je(Oe[0].id)},[a,Oe,Ue,Et,Je]);const zt=Re.useCallback(async Ae=>{z(Ae),D(null),k(!0);try{const M=await ha(`/api/chunks/${encodeURIComponent(Ae.chunk_id)}`,{},te);D(M)}catch{}finally{k(!1)}},[te]),Ut=Re.useCallback(()=>{ge.current&&(clearInterval(ge.current),ge.current=null),X(!1),oe(Ae=>Ae.map(M=>M.isStreaming?{...M,isStreaming:!1}:M))},[]),gt=Re.useCallback(async Ae=>{const M=(Ae||"").trim();if(!M||Be)return;if(d&&!y){w(!0),ce("Sign in to ask StudyBuddy","error");return}Ut(),ue(""),Ke(!0);const B=`pending-${Date.now()}`;oe($=>[...$,{id:B,question:M,answer:"",displayedAnswer:"",citations:[],isPending:!0,isStreaming:!1}]);try{const $=await ha("/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:M,top_k:be})},te),ae=$.answer||"",q=ae.split(/(\s+)/),Me=$.note_id||B;Ke(!1),X(!0);let ze=0;oe(Ye=>Ye.map(Xe=>Xe.id===B?{id:Me,question:$.question,answer:ae,displayedAnswer:"",citations:$.citations||[],isPending:!1,isStreaming:!0}:Xe)),ge.current=setInterval(()=>{if(ze+=2,ze>=q.length)clearInterval(ge.current),ge.current=null,X(!1),oe(Ye=>Ye.map(Xe=>Xe.id===Me?{...Xe,displayedAnswer:ae,isStreaming:!1}:Xe)),ye();else{const Ye=q.slice(0,ze).join("");oe(Xe=>Xe.map(nt=>nt.id===Me?{...nt,displayedAnswer:Ye}:nt))}},38)}catch($){Ke(!1),oe(ae=>ae.filter(q=>q.id!==B)),ue(M),ce($.message||"Failed to send message","error")}},[Be,d,y,Ut,be,te,ce,ye]),It=async(Ae,M)=>{if(!(!Ce||re)){Ze(B=>({...B,[Ae]:M})),Se(!0);try{const B=await ha("/api/quiz/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({quiz_id:Ce.quiz_id,question_id:Ae,answer:M})},te);C($=>({...$,[Ae]:B}))}catch(B){ce(B.message||"Failed to check answer","error")}finally{Se(!1)}}},ln=async()=>{if(!(!Ce||Ee)){me(!0);try{const Ae=await ha("/api/quiz/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({quiz_id:Ce.quiz_id,answers:pt})},te);Ie(Ae),ce(`Saved quiz score: ${Ae.score}/${Ae.total}`),await ye()}catch(Ae){ce(Ae.message||"Failed to save score","error")}finally{me(!1)}}},pn=Re.useCallback(async Ae=>{if(!(!Ae||Ae.length===0)){if(d&&!y){w(!0),ce("Sign in to upload study notes","error");return}e("library");for(const M of Ae)try{await VD(M,te,(B,$)=>{dt({filename:M.name,stage:B,progress:$})}),ce(`Indexed ${M.name}`)}catch(B){ce(B.message||`Failed to upload ${M.name}`,"error")}dt(null),await ye()}},[d,y,te,ce,ye]),zr=async Ae=>{try{await ha(`/api/documents/${encodeURIComponent(Ae)}`,{method:"DELETE"},te),ce("Document removed"),await ye()}catch(M){ce(M.message||"Failed to remove document","error")}},Pi=Re.useMemo(()=>{const Ae=new Map;for(const $ of S.nodes||[]){const ae=Ae.get($.doc_id)||new Set;ae.add(Number($.cluster_id)),Ae.set($.doc_id,ae)}const M=new Map;for(const $ of Oe)$.review_count>0&&M.set(Number($.id),$.masteryPct);const B=new Map;for(const[$,ae]of Ae.entries()){const q=[...ae].map(Me=>M.get(Me)).filter(Me=>typeof Me=="number");q.length>0&&B.set($,q.reduce((Me,ze)=>Me+ze,0)/q.length)}return B},[S.nodes,Oe]),$a=Re.useMemo(()=>JI(we,fe),[we,fe]),ya=(Ae,M)=>{e("ask");const B=(M||"").slice(0,180).replace(/\s+/g," ").trim();gt(`Explain this concept from ${Ae.source_file}: "${B}"`)},ta=Ae=>{e("quiz"),Ae!=null&&Je(Number(Ae))},zi=Ae=>{Ae&&(Mt(Ae.doc_id||null),e("library"))},vi=Ae=>{if(!Ae)return;const M=(S.nodes||[]).find(B=>B.chunk_id===Ae.chunk_id);e("map"),M&&zt(M)},Bi={map:E.jsx(ID,{mapData:S,loading:I,error:U,onRetry:ye,searchQuery:n,selectedNode:G,selectedDetail:W,detailLoading:N,onSelectNode:zt,onCloseInspector:()=>{z(null),D(null)},onAskAbout:ya,onQuizMe:ta,onOpenUpload:()=>{var Ae;return(Ae=j.current)==null?void 0:Ae.click()}}),ask:E.jsx(zA,{messages:fe,loading:xe,error:K,onRetry:ye,hasDocuments:(we.documents||[]).length>0,inputValue:F,onInputChange:ue,topK:be,onTopKChange:Ne,isSending:Be,isStreaming:R,onSend:gt,onStopStreaming:Ut,onOpenUpload:()=>{var Ae;return(Ae=j.current)==null?void 0:Ae.click()},onOpenSource:zi,onShowOnMap:vi,onQuizCluster:ta,onCopySuccess:Ae=>ce(Ae)}),quiz:E.jsx("div",{className:"min-h-full p-5 min-[820px]:p-7 max-w-[1040px] mx-auto",children:de.length===0&&!Te?E.jsx("div",{className:"h-[65vh] flex items-center justify-center",children:E.jsx(el,{icon:E.jsx(ad,{className:"w-5 h-5"}),title:"No topic clusters to quiz yet",description:"Upload your notes first so StudyBuddy can group topics and generate 5-question practice checks.",ctaLabel:"Upload notes",onCta:()=>{var Ae;return(Ae=j.current)==null?void 0:Ae.click()}})}):E.jsxs("div",{className:"grid grid-cols-1 min-[820px]:grid-cols-[320px_1fr] gap-5 items-start",children:[E.jsx(BA,{clusters:Oe,selectedClusterId:Ue,onSelectCluster:Ae=>Je(Ae.id)}),E.jsx(zD,{quiz:Ce,loading:Et,error:en,onRetry:()=>Ue!==null&&Je(Ue),currentIndex:et,answersMap:pt,feedbackMap:L,checking:re,submitting:Ee,completedAttempt:qe,onSelectAnswer:It,onNextQuestion:()=>Pe(Ae=>Ae+1),onFinishQuiz:ln,onStartNewQuiz:()=>Ue!==null&&Je(Ue)})]})}),library:E.jsx("div",{className:"min-h-full p-5 min-[820px]:p-7 max-w-[1040px] mx-auto space-y-5",children:it?E.jsx("div",{className:"h-[60vh] flex items-center justify-center",children:E.jsx(el,{icon:E.jsx(Sb,{className:"w-5 h-5"}),title:"Could not load library",description:it,ctaLabel:"Retry",onCta:ye})}):Te?E.jsxs("div",{className:"space-y-5",children:[E.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[E.jsx(mi,{className:"h-28"}),E.jsx(mi,{className:"h-28"}),E.jsx(mi,{className:"h-28"})]}),E.jsxs("div",{className:"grid grid-cols-1 min-[820px]:grid-cols-2 gap-5",children:[E.jsx(mi,{className:"h-72"}),E.jsx(mi,{className:"h-72"})]})]}):E.jsxs(E.Fragment,{children:[E.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[E.jsx(Em,{label:"Files",value:((Fi=we.documents)==null?void 0:Fi.length)??0,hint:`${((es=we.summary)==null?void 0:es.total_chunks)??0} indexed chunks`,staggerMs:60}),E.jsx(Em,{label:"Average quiz score",value:((Br=we.summary)==null?void 0:Br.average_quiz_score)!=null?`${we.summary.average_quiz_score}%`:"—",hint:`${((Ks=we.summary)==null?void 0:Ks.total_quizzes)??0} quizzes completed`,staggerMs:120}),E.jsx(Em,{label:"Study streak",value:`${$a} ${$a===1?"day":"days"}`,hint:"Active notes & quiz days",staggerMs:180})]}),E.jsxs("div",{className:"grid grid-cols-1 min-[820px]:grid-cols-[1.15fr_1fr] gap-5 items-start",children:[E.jsxs("div",{style:{"--stagger":"120ms"},className:"anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm space-y-4",children:[E.jsxs("div",{className:"flex items-center justify-between",children:[E.jsx("h2",{className:"font-heading text-[18px] font-semibold text-[#f2ece1]",children:"Your notes"}),E.jsxs("span",{className:"text-[12px] text-[#878073]",children:[(we.documents||[]).length," files"]})]}),E.jsx(HD,{onFilesSelected:pn,activeUpload:Ge}),(we.documents||[]).length===0?E.jsx("p",{className:"text-[13px] text-[#878073] text-center py-3",children:"Upload your first PDF, Markdown, or text file above to get started."}):E.jsx("div",{className:"space-y-2.5",children:(we.documents||[]).map(Ae=>E.jsx(kA,{doc:Ae,scorePct:Pi.get(Ae.id),isHighlighted:ot===Ae.id,onDelete:zr},Ae.id))})]}),E.jsx(BD,{history:we.quiz_history||[]})]})]})})};return E.jsxs(E.Fragment,{children:[E.jsx("input",{ref:j,type:"file",accept:".pdf,.md,.txt",multiple:!0,className:"hidden",onChange:Ae=>{var M;(M=Ae.target.files)!=null&&M.length&&(pn(Array.from(Ae.target.files)),Ae.target.value="")}}),E.jsx(CA,{activeTab:a,onSelectTab:e,searchQuery:n,onSearchChange:Ae=>{s(Ae),Ae.trim()&&a!=="map"&&e("map")},onOpenUpload:()=>{var Ae;return(Ae=j.current)==null?void 0:Ae.click()},user:y,onOpenAuth:()=>w(!0),children:E.jsx(kD,{activeTab:a,views:Bi})}),E.jsx(RA,{isOpen:T,user:y,authEnabled:d,onClose:()=>w(!1),onGoogleSignIn:async()=>{try{await KI(g)}catch(Ae){throw new Error(yb(Ae))}},onEmailAuth:async({mode:Ae,name:M,email:B,password:$})=>{try{Ae==="register"?await ZI(g,M,B,$):await YI(g,B,$)}catch(ae){throw new Error(yb(ae))}},onSignOut:async()=>{await QI(g),ce("Signed out")}}),E.jsx(FD,{message:l==null?void 0:l.message,tone:l==null?void 0:l.tone})]})}XT.createRoot(document.getElementById("root")).render(E.jsx(Ug.StrictMode,{children:E.jsx($I,{})}));
